import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { getCsrfToken } from "../../helpers/getCsrfToken";

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
  color: #fff;
`;

const ErrorText = styled.div`
  font-weight: 500;
  color: red;
  margin-top: 0.25rem;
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

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationError, setValidationError] = useState("");
  
  const API_URL = import.meta.env.VITE_APP_URL;

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const csrfToken = await getCsrfToken();
      const result = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
          _csrf: csrfToken,
        }),
      });

      const data = await result.json();
      setValidationError(data.errors);

      if (!result.ok) throw new Error(data.message || "Signup failed!");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <StyledForm onSubmit={(e) => handleSubmit(e)} noValidate>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Name
        </label>
        <input
          type="text"
          name="name"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        {validationError && <ErrorText>{validationError.email?.msg}</ErrorText>}
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {validationError && <ErrorText>{validationError.email?.msg}</ErrorText>}
      </div>
      <div className="mb-3">
        <label htmlFor="password" className="form-label">
          Password
        </label>
        <input
          type="password"
          name="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {validationError && (
          <ErrorText>{validationError.password?.msg}</ErrorText>
        )}
      </div>
      <div className="mb-3">
        <label htmlFor="passwordConfirm" className="form-label">
          Confirm Password
        </label>
        <input
          type="password"
          name="confirmPassword"
          className="form-control"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {validationError && (
          <ErrorText>{validationError.confirmPassword?.msg}</ErrorText>
        )}
      </div>
      <StyledButton type="submit">Sign Up</StyledButton>
    </StyledForm>
  );
}

export default SignupForm;
