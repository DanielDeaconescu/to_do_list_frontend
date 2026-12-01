import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import ResetPasswordButton from "./ResetPasswordButton";
import {useEffect} from 'react';
import FormRow from "../FormRow";
import { Link } from "react-router-dom";
import Signup from "./Signup";

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
  color: #fff;
`;

const ErrorText = styled.div`
  font-weight: 500;
  color: rgb(255, 83, 83);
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

function LoginForm() {
  const API_URL = import.meta.env.VITE_APP_URL;

  const { login, error, validationError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    async function getStatus() {
      await fetch(`${API_URL}/status`);
    }

    getStatus();
  }, [API_URL]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email: email, password: password });
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <StyledForm onSubmit={(e) => handleSubmit(e)} noValidate>
      {error && <ErrorText>{error}</ErrorText>}
        <FormRow label="Email" error={validationError.email?.msg}>
          <input
            type="email"
            name="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
      </FormRow>
      <FormRow label="Password" error={validationError.password?.msg}>
          <input
            type="password"
            name="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
        />
      </FormRow>
      <StyledButton type="submit">Log In</StyledButton>
      <ResetPasswordButton />
      <Signup />
    </StyledForm>
  );
}

export default LoginForm;
