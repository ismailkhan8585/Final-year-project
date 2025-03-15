import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Navbar, Nav, Image, Button } from "react-bootstrap";
import Logo from "../../assets/Logo.png";
import "../../index.css";
import { getAuth, signOut } from "firebase/auth";


function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const auth = getAuth();
    auth.onAuthStateChanged(user => {
      if (user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    });
  }, []);

  const logout = () => {
    const auth = getAuth();
    signOut(auth).then(() => {
      localStorage.removeItem("userRole");
      localStorage.removeItem("isSign");
      window.location.href = "/SignIn"; // Redirect to sign-in page after logout
    });
}
  return (
    <div>
      <Navbar
        expand="lg"
        fixed="top"
        className="bg-body-tertiary"
        variant="dark"
        data-bs-theme="dark"
      >
        <Container>
          <Navbar.Brand as={Link} to="/">
            <Image src={Logo} width={30} height={30} />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto text-uppercase">
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>

              <Nav.Link as={Link} to="/Createproject">
                Create Project
              </Nav.Link>

              <Nav.Link as={Link} to="/projects">
                Projects
              </Nav.Link>
            </Nav>

            <Nav className="ml-auto d-flex flex-column flex-sm-row">
            {!isLoggedIn && (
              <Nav.Link as={Link} to="/SignIn" className="mb-2 mb-sm-0 mr-sm-2">
                <Button variant="outline-light">Sign In</Button>
              </Nav.Link>
            )}

            {!isLoggedIn && (
              <Nav.Link
                as={Link}
                to="/Registered"
                className="mb-2 mb-sm-0 mr-sm-2"
              >
                <Button variant="outline-light">Try free</Button>
              </Nav.Link>
            )}

            {isLoggedIn && (
              <Nav.Link className="ms-sm-2">
                <Button variant="outline-light" onClick={logout}>
                  Logout
                </Button>
              </Nav.Link>
            )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default Header;

//   const [user, setUser] = useState()
// useEffect(()=>{

// const GetUser = localStorage.getItem("user")
// setUser(GetUser)
// }, [])
// console.log(user);
