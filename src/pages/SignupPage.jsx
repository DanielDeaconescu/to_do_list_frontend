import styled from "styled-components";
import SignupForm from "../components/Signup/SignupForm";

const StyledSignupPage = styled.div`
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

function SignupPage() {
  return (
    <StyledSignupPage>
      <SignupForm />
    </StyledSignupPage>
  );
}

export default SignupPage;
