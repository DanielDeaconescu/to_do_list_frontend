import styled from "styled-components"
import { useAuth } from "../../contexts/AuthContext";

const StyledButton = styled.button`
  background-color: lightblue;
  padding: 0.25rem;
  color: #000;
  border-radius: 0.5rem;
`;

function LogoutButton({ className }) {

  const { logout } = useAuth();

  return (
    <StyledButton className={className} onClick={logout}>
      Log out
    </StyledButton>
  )
}

export default LogoutButton
