import styled from "styled-components";
import ResetPasswordForm1 from "../components/ResetPassword/ResetPasswordForm1";

const StyledResetPassword = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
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

const Message = styled.h4`
  color: #fff;
  width: 350px;
  text-align: center;
`;

function ResetPassword() {
  return (
    <StyledResetPassword>
      <Message>We will send you an email with a link to reset your password.</Message>
      <ResetPasswordForm1 />
    </StyledResetPassword>
  );
}

export default ResetPassword;
