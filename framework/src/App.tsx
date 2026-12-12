import React from "react";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SocialAuthButtons from "./components/SocialAuthButtons";
import LoginForm from "./components/LoginForm";
import ToastContainer from "./components/ToastContainer";
import ConfettiEffect from "./components/ConfettiEffect";

const App: React.FC = () => {
  const { isAuthenticated, email, isSubmitting } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      console.log("User already authenticated");
    }
  }, [isAuthenticated]);

  return (
    <>
      <Header />
      <main className="page-main">
        <div className="login-card">
          <h2 className="card-title">Sign in</h2>
          <p className="card-subtitle">Stay updated on your professional world</p>
          <SocialAuthButtons />
          <LoginForm onSuccess={() => {}}/>
          <ToastContainer />
        </div>
      </main>
      <Footer />
      <ConfettiEffect />
    </>
  );
};
export default App;
