import styled from "styled-components";
import { useAuth } from "../../contexts/AuthContext";
import { Link } from "react-router-dom";
import Avatar from "../Avatar/Avatar";
import Spinner from "../Spinner/Spinner";
import Logo from "../Logo/Logo";

const StyledNavbar = styled.div`
  display: flex;
  background-color: rgb(34, 79, 131);
  font-size: 0.9rem;
`;

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  width: 100%;
  margin: 0 5rem;
`;

const NavbarLinks = styled.ul`
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Loading = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;
`;

const StyledLink = styled(Link)`
  color: #fff;
  text-decoration: none;
  font-family: "Roboto", sans-serif;
  font-synthesis-weight: none;
  font-weight: 400;
`;

function Navbar() {
  const { auth, loading } = useAuth();

  if (loading) {
    return <StyledNavbar>
        <Spinner $size={24} />
    </StyledNavbar>
  }

  return (
    <StyledNavbar>
      <Container>
        <div>
          <Logo size={50} withLink={true} />
        </div>

        <NavbarLinks>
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
        </NavbarLinks>
        </Container>
    </StyledNavbar>
  );
}

export default Navbar;
