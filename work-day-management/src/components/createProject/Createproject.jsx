import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import { Container, Row } from "react-bootstrap";
import proj from "../../assets/proj.jpg";
import "../createProject/Createproj.css";
import { collection, addDoc, getFirestore } from "firebase/firestore";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";
import Footer from "../footer/Footer";

const Createproject = () => {
  const [disable, setdisable] = useState(true);
  const [todate, setTodate] = useState("");
  const [formdate, setFormDate] = useState("");
  const [todateformat, setTodateformat] = useState(null);
  const [formdateformat, setFormdateformat] = useState(null);
  const [projectDocRef, setProjectDocRef] = useState(null);
  const navigate = useNavigate();

  const handletodate = (e) => {
    const gettodatevalue = e.target.value;
    const setdateformat = gettodatevalue.split("-");
    const settoyear = setdateformat[0];
    const settomonth = setdateformat[1];
    const settodate = setdateformat[2];
    const toDateObject = new Date(settoyear, settomonth - 1, settodate);
    setTodate(gettodatevalue);
    setTodateformat(toDateObject);
    setdisable(false);
  };

  const handleformdate = (e) => {
    const getfromdatavalue = e.target.value;
    const setfromformat = getfromdatavalue.split("-");
    const setfromyear = setfromformat[0];
    const setfrommonth = setfromformat[1];
    const setfromdate = setfromformat[2];
    const fromDateObject = new Date(setfromyear, setfrommonth - 1, setfromdate);
    setFormDate(getfromdatavalue);
    setFormdateformat(fromDateObject);
  };

  const [user, setuser] = useState({
    title: "",
    description: "",
    department: "",
  });

  const onchangeHandler = (e) => {
    setuser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    const { title, description, department } = user;

    const db = getFirestore(app);
    const projectRef = collection(db, "User"); // Change collection name if needed
    const docRef = await addDoc(projectRef, {
      Usertitle: title,
      userDescription: description,
      userDepartment: department,
      todate: todate,
      formdate: formdate,
    });
    setProjectDocRef(docRef);

    if (todateformat > formdateformat) {
      alert("Please select a valid date");
    } else {
      alert("Project created successfully");
      navigate(`/projects/${docRef.id}`); // Assuming a projects route for project details
    }

    setuser({
      title: "",
      description: "",
      department: "",
    });
  };

  return (
    <>
      <Container style={{ background: "#f5f5f5" }}>
  <Row>
    <Col md={6} className="custom-form-margin">
      <div>
        <h2 className="text-center">Project Management</h2>
      </div>
      <Form onSubmit={onsubmitHandler}>
        <Form.Group className="mb-3" controlId="formBasicTitle">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={user.title}
            required
            onChange={onchangeHandler}
            placeholder="Enter your title"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicDepartment">
          <Form.Label>Department</Form.Label>
          <Form.Control
            type="text"
            required
            value={user.department}
            name="department"
            onChange={onchangeHandler}
            placeholder="Enter your department"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            required
            defaultValue={user.description}
            name="description"
            onChange={onchangeHandler}
            rows={3}
            placeholder="Enter your Description"
          />
        </Form.Group>

     

        <Row>
          <Col md={6}>
            <div className="mb-4">
              <label htmlFor="todate" className="col-sm-2 col-form-label">
                Start date<span className="astriccolor d-flex">*</span>
              </label>
              <div className="col-sm-5">
                <input
                  type="date"
                  className="form-control"
                  id="todate"
                  onChange={(e) => {
                    handletodate(e);
                  }}
                  name="todate"
                  placeholder="dd-mm-yyyy"
                />
                <span className="text-danger"> </span>
              </div>
            </div>
          </Col>

          <Col md={6}>
            <div className="mb-4">
              <label htmlFor="fromdate" className="col-sm-2 col-form-label">
                End Date<span className="astriccolor d-flex">*</span>
              </label>
              <div className="col-sm-5">
                <input
                  type="date"
                  className="form-control"
                  id="fromdate"
                  onChange={(e) => {
                    handleformdate(e);
                  }}
                  disabled={disable}
                  name="fromdate"
                  placeholder="dd-mm-yyyy"
                />
              </div>
            </div>
          </Col>
        </Row>

        <Button variant="primary" type="submit">
          Add Project
        </Button>
      </Form>
    </Col>
    <Col md={6} className="custom-image-margin">
      <img src={proj} alt="Project" className="img-fluid" />
    </Col>
  </Row>
</Container>


      <Footer />
    </>
  );
};

export default Createproject;
