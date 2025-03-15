import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import Signpic from "../../assets/Signpic.svg";
import "../sign/Sign.css";

// Connect to Firebase
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';


import { app } from "../Firebase";

const SignIn = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState(""); // State for error message
  const navigate = useNavigate();

  const onchangeHandler = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
    // console.log(user);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    localStorage.setItem("isSign", true);

    const { email, password } = user; // Destructuring email and password from user state

    const auth = getAuth(app);

    try {
      const userData = await signInWithEmailAndPassword(auth, email, password);

      // Get UID from user object
      const uid = userData.user.uid;
      console.log("User signed in with UID:", uid);

      // Fetch user data from Firestore using UID (optional)
      getUserData(uid).then(userDoc => {
        if (userDoc) {
          console.log("User data:", userDoc);
          // Update state or display user data (e.g., name, role)
        } else {
          console.log("No user data found");
        }
      });

      navigate("/"); // Navigate to home page
    } catch (err) {
      console.error(err);
      if (err.code === "auth/user-not-found") {
        setErrorMessage("User not registered. Please create an account.");
      } else {
        setErrorMessage("please Enter correct email or not Registered .");
      }
    }

    setUser({
      email: "",
      password: "",
    });
  };

  // Function to fetch user data from Firestore (optional)
  const getUserData = async (uid) => {
    const db = getFirestore(app);
    const userRef = collection(db, "users"); // Update collection name if needed
    const q = query(userRef, where("uid", "==", uid));

    try {
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        console.log("No matching documents found");
        return null;
      }

      const userDoc = querySnapshot.docs[0].data(); // Get data from the first document (assuming UID is unique)
      return userDoc;
    } catch (error) {
      console.error("Error fetching user data:", error);
      return null;
    }
  };
  return (
    <div className=" signtop container mt-3 ">
      <section className=" row">
        <div className="col-lg-6 ">
          <div className="left_data mt-3 p-3 text-center ">
            <h3 className="text-center">Sign In</h3>
            <Form onSubmit={onSubmitHandler} >
              <Form.Group className="mb-3 form-field" controlId="formBasicEmail">
                <Form.Control
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={onchangeHandler}
                  placeholder="Enter email"
                  autoComplete="email"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3 form-field" controlId="formBasicPassword">
                <Form.Control
                  type="password"
                  name="password"
                  value={user.password}
                  onChange={onchangeHandler}
                  placeholder="Password"
                  autoComplete="new-password"
                  required
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                style={{ background: "rgb(67,185,127)", border: "none" }}
                className="col-lg-6"
              >
                Sign In
              </Button>
            </Form>
            {errorMessage && (
              <p className="text-danger mt-3">{errorMessage}</p>
            )}
            <p className="mt-3 pb-3 pt-2 ">
              Create Account{" "}
              <span
                style={{
                  color: "blue",
                  textDecoration: "underline",
                  marginLeft: "5px",
                  fontSize: "20px",
                  fontStyle: "italic",
                }}
              >
                <NavLink to="/Registered">Registered</NavLink>
              </span>
            </p>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="sign-img mt-5">
            <img
              src={Signpic}
              alt="image not showing"
              style={{ maxWidth: "100%" }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default SignIn;
