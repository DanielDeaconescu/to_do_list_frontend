import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AppLayout from "./components/AppLayout/AppLayout";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoutes from "./components/ProtectedRoutes";
import SignupPage from "./pages/SignupPage";
import ResetPassword from "./pages/ResetPassword";
import NewPassword from "./pages/NewPassword";
import MainPage from "./pages/MainPage";
import MyProgress from "./pages/MyProgress";
import PublicRoutes from "./components/PublicRoutes";

// color pallete:
// darker blue: rgb(10, 38, 71)
// dark blue: rgb(20, 66, 114)
// regular blue: rgb(32, 82, 149)
// light blue: rgb(44, 116, 179)
// comment: github test

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route element={<AppLayout />}>
            {/* Public pages */}
            <Route element={<PublicRoutes />}>
              <Route path="/login" default element={<LoginPage />} />
            </Route>
            <Route element={<PublicRoutes />}>
              <Route path="/signup" element={<SignupPage />} />
            </Route>
            <Route path="/reset" element={<ResetPassword />} />
            <Route path="/reset/:token" element={<NewPassword />} />
            
            <Route element={<ProtectedRoutes />}>
              <Route path="/progress" element={<MyProgress />} />
            </Route>


            <Route element={<ProtectedRoutes />}>
              <Route path="/" element={<MainPage />} />
            </Route>

            
          </Route>
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
