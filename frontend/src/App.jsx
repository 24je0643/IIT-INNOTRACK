import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import FloatingShape from "./components/FloatingShape.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import EmailVerificationPage from "./pages/EmailVerificationPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore.js";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import ResetPasswordPage from "./pages/ResetPasswordPage.jsx";
import WelcomePage from "./pages/WelcomePage.jsx";
import PredictionPage from "./pages/PredictionPage.jsx";
import ParameterInputPage from "./pages/ParameterInputPage.jsx";

import HistoryPage from "./pages/HistoryPage.jsx";
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();
  const { isSignedIn } = useAuth();

  // Allow access if either auth method is valid
  if (!isAuthenticated && !isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  // Check verification only for regular auth users
  if (!isSignedIn && !user?.isVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  return children;
};

const RedirectAuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();
  const { isSignedIn } = useAuth();

  if ((isAuthenticated && user?.isVerified) || isSignedIn) {
    return <Navigate to="/predict" replace />;
  }
  return children;
};

function App() {
  const { isCheckingAuth, checkAuth, isAuthenticated, user } = useAuthStore();
  const { isLoaded: isClerkLoaded } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth || !isClerkLoaded) {
    return <LoadingSpinner />;
  }
  console.log("isAuthenticated", isAuthenticated);
  console.log("user", user);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex items-center justify-center relative overflow-hidden">
      <FloatingShape
        color="bg-green-500"
        size="w-64 h-64"
        top="-5%"
        left="10%"
        delay={0}
      />
      <FloatingShape
        color="bg-emerald-500"
        size="w-48 h-48"
        top="70%"
        left="80%"
        delay={5}
      />
      <FloatingShape
        color="bg-lime-500"
        size="w-32 h-32"
        top="40%"
        left="-10%"
        delay={2}
      />
      <ErrorBoundary>
        <Routes>
          <Route
            path="/"
            element={
              <RedirectAuthenticatedUser>
                <WelcomePage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/predict"
            element={
              <ProtectedRoute>
                <PredictionPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <HistoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/parameters"
            element={
              <ProtectedRoute>
                <ParameterInputPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route
            path="/login"
            element={
              <RedirectAuthenticatedUser>
                <LoginPage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/signup"
            element={
              <RedirectAuthenticatedUser>
                <SignUpPage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route path="/verify-email" element={<EmailVerificationPage />} />
          <Route
            path="/forgot-password"
            element={
              <RedirectAuthenticatedUser>
                <ForgotPasswordPage />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/reset-password/:token"
            element={
              <RedirectAuthenticatedUser>
                <ResetPasswordPage />
              </RedirectAuthenticatedUser>
            }
          />
        </Routes>
      </ErrorBoundary>
      <Toaster />
    </div>
  );
}

export default App;
