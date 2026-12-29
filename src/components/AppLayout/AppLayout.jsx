import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import styled from "styled-components";
import Credentials from "./Credentials";
import { useAuth } from "../../contexts/AuthContext";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
`;

const StyledMain = styled.main`
  background-image: linear-gradient(
    to bottom,
    rgb(196, 217, 242) 0%,
    rgb(138, 186, 250) 50%,
    rgb(67, 162, 245) 100%
  );
`;

function AppLayout() {
  const {auth, loading} = useAuth();

  return (
    <StyledAppLayout>
      <Navbar />
      <StyledMain>
        <Outlet />
        {!loading && !auth.isAuthenticated && <Credentials />}
      </StyledMain>
      <Footer />
    </StyledAppLayout>
  );
}

export default AppLayout;
