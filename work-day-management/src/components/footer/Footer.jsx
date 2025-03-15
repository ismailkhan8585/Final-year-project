import React from "react";

function Footer() {
  return (
    <footer className="text-center  footer bg-dark">
      <p
        style={{
          // position: "fixed",
          background: "#0C0C0C",
          color: "white",
          padding: "15px 0",
          bottom: 0,
          left: 0,
          width: "100%",
        }}
        className="mb-0"
      >
        &copy; 2024 Work Day Management for Office. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
