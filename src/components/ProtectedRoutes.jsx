import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Spinner from "./Spinner/Spinner";
import styled from "styled-components";

const StyledContainer = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

function ProtectedRoutes() {
  const { auth, loading } = useAuth();

  if (loading) {
    return <StyledContainer><Spinner /></StyledContainer>;
  }

  return auth.isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoutes;
