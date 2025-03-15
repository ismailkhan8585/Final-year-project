import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import Header from "./components/navbar/Header.jsx";
// import Footer from "./components/footer/Footer.jsx";
import { ContextProvider } from "../context/UserContext.jsx";
import { BrowserRouter } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <>
      <ContextProvider>
        <BrowserRouter>
          <Header />
          <App />
        </BrowserRouter>
      </ContextProvider>
    </>
  </React.StrictMode>
);
