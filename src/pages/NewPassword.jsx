import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { useCsrf } from "../contexts/CsrfContext";
import FormRow from "../components/FormRow";
import Spinner from "../components/Spinner/Spinner";

const StyledLogin = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 100px;
  height: 100%;
  display: flex;
  justify-content: center;
  padding-top: 100px;
  height: 100%;
  position: relative;
  background-image: linear-gradient(
    to top,
    rgb(10, 38, 71) 0%,
    rgb(32, 82, 149) 50%,
    rgb(44, 116, 179) 100%
  );

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.2);
    z-index: 1;
  }
`;

const Message = styled.h3`
  display: flex;

  position: relative;
  z-index: 2;
  color: #fff;
`;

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
`;

function NewPassword() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [statusLink, setStatusLink] = useState("checking");
  const API_URL = import.meta.env.VITE_APP_URL;
  const navigate = useNavigate();
  const { token } = useParams();

  const csrfToken = useCsrf();

  useEffect(() => {
    async function getLinkValidation() {
      try {
        const result = await fetch(`${API_URL}/reset/${token}`, {
          credentials: "include",
        });

        if (!result.ok) {
          const errorData = await result.json();
          setStatusLink("invalid");
          throw new Error(errorData.message || "Something went wrong!");
        }
        
        const data = await result.json();
        setStatusLink(data.valid ? "valid" : "invalid");
        
      } catch (err) {
        console.log(err);
      }
    }

    getLinkValidation();
  }, [token, API_URL]);

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await fetch(`${API_URL}/new-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password, token, _csrf: csrfToken }),
      });
      const data = await result.json();
      setError(data.errors ? data.errors.password.msg : "");

      if (!result.ok) throw new Error(data.message || "Password reset failed!");

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  if (statusLink === "checking") return <StyledLogin>
        <Spinner />
      </StyledLogin>;

  if (statusLink === "invalid")
    return (
      <StyledLogin>
        <Message>Invalid or expired token!</Message>
      </StyledLogin>
    );

  return (
    <StyledLogin>
      <StyledForm onSubmit={(e) => handleSubmit(e)}>
        <FormRow label="New Password" error={error}>
          <input
            type="password"
            name="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
      </FormRow>
        <input type="hidden" name="_csrf" value={csrfToken} />

        <StyledButton type="submit">Reset password</StyledButton>
      </StyledForm>
    </StyledLogin>
  );
}

export default NewPassword;
