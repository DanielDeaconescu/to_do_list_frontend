import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useCsrf } from "../../contexts/CsrfContext";
import FormRow from "../FormRow";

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

function ResetPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const csrfToken = useCsrf();

  const API_URL = import.meta.env.VITE_APP_URL;

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await fetch(`${API_URL}/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, _csrf: csrfToken }),
      });
      const data = await result.json();

      if (!result.ok) {
        setError(data.errors);
        throw new Error(data.message || "Reset password failed!");
      }

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <StyledForm onSubmit={(e) => handleSubmit(e)}>
      <FormRow label="Email" error={error?.email?.msg}>
        <input
          type="email"
          name="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </FormRow>
      <input type="hidden" name="_csrf" value={csrfToken} />

      <StyledButton type="submit">Reset password</StyledButton>
    </StyledForm>
  );
}

export default ResetPasswordForm;
