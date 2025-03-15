import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import { Container,Row } from "react-bootstrap";
import {
  collection,
  addDoc,
  getFirestore,
  doc,
  updateDoc,
} from "firebase/firestore";
import { app } from "../Firebase";
import { useNavigate, useParams } from "react-router-dom";

const Task = () => {
  const { id } = useParams(); // Extracting projectId from URL
  const [disable, setDisable] = useState(true);
  const [todate, setTodate] = useState("");
  const [formdate, setFormDate] = useState("");
  const [todateformat, setTodateformat] = useState(null);
  const [formdateformat, setFormdateformat] = useState(null);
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
    setDisable(false);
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
    const { name, value } = e.target;
    setuser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    const { title, description, department } = user;

    const db = getFirestore(app);
    const docRef = await addDoc(collection(db, "Task"), {
      Usertitle: title,
      userDescription: description,
      userDepartment: department,
      todate: todate,
      formdate: formdate,
      projectId: id, // Using projectId received from URL
    });

    // Add the project ID to Firestore with a custom name
    const taskRef = doc(db, "Task", docRef.id);
    await updateDoc(taskRef, {
      projectIDInFirestore: id, // Store the project ID with a custom name
    });

    if (todateformat > formdateformat) {
      alert("Please select a valid date");
    } else {
      alert("Task created successfully");
      navigate(`/taskList/${docRef.id}`);
    }

    setuser({
      title: "",
      description: "",
      department: "",
    });
  };

  return (
    <Container
      className=" "
      style={{
        width: "70vw",
        height: "80vh",
        maxWidth: "800px",
        maxHeight: "600px",
      }}
    >
      <Col md={8} className="">
        <div>
          <h2 className="pb-2 ">Task Management</h2>
        </div>
        <Form onSubmit={onsubmitHandler}>
        <Row>
          <Col md={5}>
            <Form.Group className="mb-3" controlId="formBasicTitle">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={user.title}
                required={true}
                onChange={onchangeHandler}
                placeholder="Enter your title"
              />
            </Form.Group>
          </Col>
          <Col md={5}>
            <Form.Group className="mb-3" controlId="formBasicDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                required={true}
                value={user.description}
                name="description"
                onChange={onchangeHandler}
                placeholder="Enter your Description"
              />
            </Form.Group>
          </Col>
          </Row>
          <Row>
          <Col md={4}>
            <Form.Group className="mb-3" controlId="formBasicDepartment">
              <Form.Label>Department</Form.Label>
              <Form.Control
                type="text"
                required={true}
                value={user.department}
                name="department"
                onChange={onchangeHandler}
                placeholder="Enter your department"
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3" controlId="formBasicStartDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                required={true}
                value={todate}
                onChange={handletodate}
                name="todate"
                placeholder="Enter Start Date"
              />
            </Form.Group>
          </Col>
          </Row>
          <Col md={4}>
            <Form.Group className="mb-3" controlId="formBasicEndDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                required={true}
                value={formdate}
                onChange={handleformdate}
                disabled={disable}
                name="formdate"
                placeholder="Enter End Date"
              />
            </Form.Group>
          </Col>

          <Button variant="primary" type="submit">
            Add Task
          </Button>
        </Form>
      </Col>
    </Container>
  );
};

export default Task;
