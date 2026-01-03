import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import TokenStorage from "./db/token.js";
import AuthService from "./service/auth.js";
import PostService from "./service/post.js";
import HttpClient from "./network/http.js";
import { AuthErrorEventBus, AuthProvider } from "./context/AuthContext.jsx";

const baseURL = import.meta.env.VITE_REACT_APP_BASE_URL;
const tokenStorage = new TokenStorage();
const authErrorEventBus = new AuthErrorEventBus();
const httpClient = new HttpClient(baseURL, authErrorEventBus);
const authService = new AuthService(httpClient, tokenStorage);
const postService = new PostService(httpClient, tokenStorage);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider
        authService={authService}
        authErrorEventBus={authErrorEventBus}
      >
        <App postService={postService} />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
