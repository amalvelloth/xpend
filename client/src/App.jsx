import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from './context/AuthContext';
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import SpendAnalysis from "./pages/SpendAnalysis";
import WalletDetails from "./pages/WalletDetails";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <SpendAnalysis />
            </ProtectedRoute>
          }
          ></Route>
          <Route
            path="/wallet/:category"
            element={
              <ProtectedRoute>
                <WalletDetails />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App;