import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { NavLink, useNavigate } from "react-router-dom";
import Signpic from "../../assets/Signpic.svg";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import { app } from "../Firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import "../registered/Registerd.css"

const Registered = () => {
  const navigate = useNavigate();

  const [user, setuser] = useState({
    name: "",
    role: "",
    email: "",
    password: "",
    department: "",
    date: "",
  });

  const onchangeHandler = (e) => {
    setuser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const { email, password, role } = user;

    try {
      const auth = getAuth(app);

      // Check if the email already exists
      const getUserByEmail = async (auth, email) => {
        try {
          const methods = await fetchSignInMethodsForEmail(auth, email);
          return methods.length > 0; // Return true if methods are found (user exists)
        } catch (err) {
          if (err.code === "auth/user-not-found") {
            return false; // User not found
          }
          throw err; // Other errors
        }
      };
      

      const db = getFirestore(app);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      const userRef = collection(db, "users");
      const newUser = {
        ...user,
        uid: userCredential.user.uid,
        createdAt: serverTimestamp(),
      };

      await addDoc(userRef, newUser);
      console.log("User created successfully!");
      setuser({
        name: "",
        role: "",
        email: "",
        password: "",
        department: "",
        date: "",
      });

      // Show welcome message and navigate to home page
      alert("Welcome! You have successfully registered.");
      // Navigate to home page
      navigate('/SignIn');
    } catch (err) {
      console.error("Error creating user:", err);
      // Handle errors (e.g., display error message to user)
    }
  };

  // Function to get user by email
  const getUserByEmail = async (auth, email) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, "fakepassword"); // Use a fake password to check if the user exists
      return userCredential.user;
    } catch (err) {
      if (err.code === "auth/user-not-found") {
        return null; // User not found
      }
      throw err; // Other errors
    }
  };

  return (
    <>
      <div className="container mt-3">
        <section className="d-flex justify-content-between Register_top">
          <div className="Register_data mt-3 p-3" style={{ width: "100%" }}>
            <h3 className="text-center col-lg-6">Registered</h3>
            <Form onSubmit={onSubmitHandler}>
              <Form.Group className="mb-3 col-lg-6" controlId="formBasicName">
                <Form.Control
                  type="Text"
                  name="name"
                  onChange={onchangeHandler}
                  value={user.name}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required={true}
                />
              </Form.Group>

              <Form.Group className="mb-3 col-lg-6" controlId="formBasicRole">
                <Form.Control
                  as="select"
                  name="role"
                  onChange={onchangeHandler}
                  value={user.role}
                  placeholder="Your role"
                  autoComplete="role"
                  required={true}
                >
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="employee">Employee</option>
                </Form.Control>
              </Form.Group>

              <Form.Group className="mb-3 col-lg-6" controlId="formBasicEmail">
                <Form.Control
                  type="email"
                  name="email"
                  onChange={onchangeHandler}
                  value={user.email}
                  placeholder="Enter email"
                  autoComplete="email"
                  required={true}
                />
              </Form.Group>

              <Form.Group className="mb-3 col-lg-6" controlId="formBasicPassword">
                <Form.Control
                  type="password"
                  placeholder="Password"
                  name="password"
                  onChange={onchangeHandler}
                  value={user.password}
                  autoComplete="new-password"
                  required={true}
                />
              </Form.Group>

              <Form.Group className="mb-3 col-lg-6" controlId="formBasicDepartment">
                <Form.Control
                  type="Text"
                  name="department"
                  placeholder="Department"
                  onChange={onchangeHandler}
                  value={user.department}
                  autoComplete="organization-title"
                  required={true}
                />
              </Form.Group>

              <Form.Group className="mb-3 col-lg-6" controlId="formBasicDate">
                <Form.Control
                  type="date"
                  name="date"
                  value={user.date}
                  onChange={onchangeHandler}
                  autoComplete="bday"
                  required={true}
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                style={{ background: "rgb(67,185,127)", border: "none" }}
                className="col-lg-6"
              >
                Registered Now
              </Button>
            </Form>
            <p className="mt-3">
              Already Have an Account{" "}
              <span
                style={{
                  color: "blue",
                  textDecoration: "underline",
                  marginLeft: "5px",
                  fontSize: "20px",
                  fontStyle: "italic",
                }}
              >
                <NavLink to="/SignIn">SignIn</NavLink>
              </span>
            </p>
          </div>
          <div className="Right_Register mt-5" style={{ width: "100%" }}>
            <div className="Register-img mt-5">
              <img
                src={Signpic}
                alt="image not showing"
                style={{ maxWidth: 400 }}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Registered;
