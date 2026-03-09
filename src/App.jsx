import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { StoriesProvider } from "./context/StoriesContext";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/home/HomePage";
import { AboutPage } from "./pages/about/AboutPage";
import { LoginPage } from "./pages/login/LoginPage";
import { SignupPage } from "./pages/login/SignupPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SharedStoryPage } from "./pages/shared/SharedStoryPage";

const RequireAuth = ({ children }) => {
  const token = window.localStorage.getItem("auth_token");
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <StoriesProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route
              path="/home"
              element={
                <RequireAuth>
                  <HomePage />
                </RequireAuth>
              }
            />
            <Route
              path="/about"
              element={
                <RequireAuth>
                  <AboutPage />
                </RequireAuth>
              }
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/shared/:shareId" element={<SharedStoryPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </StoriesProvider>
    </BrowserRouter>
  );
}

export default App;
