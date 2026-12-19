import styled from "styled-components";
import { useAuth } from "../contexts/AuthContext";
import Spinner from "./Spinner/Spinner";
import { Navigate } from "react-router-dom";
import { Outlet } from "react-router-dom";

const StyledContainer = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

function PublicRoutes() {
    const { auth, loading } = useAuth();

  if (loading) {
    return <StyledContainer><Spinner /></StyledContainer>;
  }

  return auth.isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}

export default PublicRoutes
