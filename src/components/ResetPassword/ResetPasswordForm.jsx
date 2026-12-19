import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useCsrf } from "../../contexts/CsrfContext";
import FormRow from "../FormRow";
import { useAuth } from "../../contexts/AuthContext";
import Spinner from "../Spinner/Spinner";

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
  color: #fff;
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

  

  useEffect(() => {
      async function checkRemainingTime() {
        const result = await fetch(`${API_URL}/check-remaining-time`, {credentials: 'include'});
        const data = await result.json(); 
        console.log("data in checkRemainingTime: ", data);
        setCooldown(data.remainingTime);
      }

      checkRemainingTime();

    if (cooldown === 0) {
      console.log("entered this branch");
      checkRemainingTime();
    }

  }, [API_URL, cooldown]);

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

  const csrfToken = useCsrf();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await fetch(`${API_URL}/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ _csrf: csrfToken }),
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
      console.log("data: ", data);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <div>
      <Spinner />
      </div>
  }

  return (
    <StyledForm onSubmit={(e) => handleSubmit(e)}>
      {error && <div>{error}</div>} 
      <input type="hidden" name="_csrf" value={csrfToken} />
      <div>
        {cooldown > 0 ? cooldown : ""}
      </div>
      <StyledButton type="submit" disabled={cooldown > 0}>
        Get reset link</StyledButton>
    </StyledForm>
  );
}

export default ResetPasswordForm;
