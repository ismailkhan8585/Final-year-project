import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Checkauth = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const isSignedIn = localStorage.getItem("isSign");
    if (!isSignedIn) {
      navigate("/SignIn");
    }
  }, [navigate]);

  return children;
};

export default Checkauth;
