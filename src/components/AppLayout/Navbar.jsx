import styled from "styled-components";
import { useAuth } from "../../contexts/AuthContext";
import { Link } from "react-router-dom";
import Avatar from "../Avatar/Avatar";

const StyledUl = styled.ul`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0.75rem;
  background-color: rgb(34, 79, 131);
  list-style: none;
  gap: 0.5rem;
  margin: 0;
  font-size: 0.9rem;
`;

const StyledLink = styled(Link)`
  color: #fff;
  text-decoration: none;
`;

function Navbar() {
  const { auth } = useAuth();

  return (
    <StyledUl>
    
      {auth.isAuthenticated && (
        <li>
          <StyledLink to="/">Tasks</StyledLink>
        </li>
      )}

      {auth.isAuthenticated && <li>
          <StyledLink to="/progress">My Progress</StyledLink>
        </li>}

      {!auth.isAuthenticated && (
        <li>
          <StyledLink to="/login">Log in</StyledLink>
        </li>
      )}
      {!auth.isAuthenticated && (
        <li>
          <StyledLink to="/signup">Sign up</StyledLink>
        </li>
      )}
      {auth.isAuthenticated && <Avatar />}      
    </StyledUl>
  );
}

export default Navbar;
