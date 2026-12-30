import { useEffect, useState } from "react";
import styled from "styled-components";
import { useCsrf } from "../../contexts/CsrfContext";
import FormRow from "../FormRow";
import { useAuth } from "../../contexts/AuthContext";
import Spinner from "../Spinner/Spinner";
import { secondsToHours } from "../../helpers/secondsToHours";

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
  color: #fff;
`;

const CooldownTimer = styled.div`
  display: flex;
  justify-content: center;
`;

const CooldownContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const StyledP = styled.p`
  margin-bottom: 0;
`;

const StyledButton = styled.button`
  background-color: rgb(0, 0, 0);
  border: none;
  padding: 0.5rem;
  border-radius: 0.25rem;
  color: #fff;
  transition: all 0.3s ease;

  &:hover {
    background-color: rgb(2, 34, 61);
  }

  &:disabled {
    background: #cbd5e1;
    color: #64748b;
    cursor: not-allowed;
  }
`;

function ResetPasswordForm() {
  const {auth, loading, getUser} = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(null);
  
  const API_URL = import.meta.env.VITE_APP_URL;

  const csrfToken = useCsrf();

  function readFromLocalStorage() {
    const raw = localStorage.getItem("password_reset_cooldown_until");
    const parsed = raw ? Number(raw) : 0;
    if (!Number.isFinite(parsed) || parsed <= Date.now()) {
      localStorage.removeItem("password_reset_cooldown_until");
      return null;
    }
    return parsed;
  }

  const [cooldownUntil, setCooldownUntil] = useState(() => auth.isAuthenticated ? null : readFromLocalStorage());

  const [remainingSec, setRemainingSec] = useState(() => cooldownUntil ? Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000)) : 0);

  console.log("auth.isAuthenticated: ", auth.isAuthenticated);
  console.log("cooldownUntil: ", cooldownUntil);
  console.log("remainingSec: ", remainingSec);

  // Tick the visible counter while cooldownUntil is in the future:

  useEffect(() => {
    if (!cooldownUntil) {
      setRemainingSec(0);
      return;
    }

    const update = () => {
      const left = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));
      setRemainingSec(left);
      if (left === 0) {
        localStorage.removeItem("password_reset_cooldown_until");
        setCooldownUntil(null);
      }
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [cooldownUntil]);

  useEffect(() => {
      async function checkRemainingTime() {
        if (!auth.isAuthenticated) return;
        const result = await fetch(`${API_URL}/check-remaining-time`, { credentials: 'include' });
        const data = await result.json();
        if (data.remainingTime > 0) {
          console.log("data.remainingTime: ", data.remainingTime);
          setCooldown(data.remainingTime);
        }
      }

      checkRemainingTime();

    if (cooldown === 0) {
      console.log("entered this branch");
      checkRemainingTime();
    }

  }, [API_URL, cooldown, auth.isAuthenticated, csrfToken, email]);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  useEffect(() => {
    getUser();
  }, [getUser])


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await fetch(`${API_URL}/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ _csrf: csrfToken, email: email }),
      });

      console.log(result);

      if (!result.ok) {
        const errorData = await result.json();
        console.log("errorData:", errorData);
        setError(errorData.message);
        throw new Error(errorData.message || "Reset password failed!");
      }
      
      const data = await result.json();
      setCooldown(data.remainingTime);
      
      console.log("data in handleSubmit: ", data);

      if (!auth.isAuthenticated) {
        localStorage.setItem("password_reset_cooldown_until", data.cooldownUntil);
      }
      
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <div>
      <Spinner />
      </div>
  }

  if (!auth.isAuthenticated) {
    return <StyledForm onSubmit={(e) => handleSubmit(e)}>
      {error && <div>{error}</div>} 
      <input type="hidden" name="_csrf" value={csrfToken} />
      <div>
        {/* {cooldown > 0 ? <CooldownContainer><StyledP>You can reset your password again in: </StyledP><CooldownTimer>{secondsToHours(cooldown)}</CooldownTimer></CooldownContainer> : ""} */}
        {
          remainingSec > 0 && <div>{remainingSec}</div>
        }
      </div>
      {remainingSec === 0 && <FormRow label="Email" error={error}>
          <input
            type="email"
            name="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
      </FormRow>}
      <StyledButton type="submit" disabled={remainingSec > 0}>
        Get reset link</StyledButton>
    </StyledForm>
  }

  return (
    <StyledForm onSubmit={(e) => handleSubmit(e)}>
      {error && <div>{error}</div>} 
      <input type="hidden" name="_csrf" value={csrfToken} />
      <div>
        {cooldown > 0 ? <CooldownContainer><StyledP>You can reset your password again in: </StyledP><CooldownTimer>{secondsToHours(cooldown)}</CooldownTimer></CooldownContainer> : ""}
      </div>
      <StyledButton type="submit" disabled={cooldown > 0}>
        Get reset link</StyledButton>
    </StyledForm>
  );
}

export default ResetPasswordForm;
