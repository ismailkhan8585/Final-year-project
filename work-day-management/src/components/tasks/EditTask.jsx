import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import { Container } from "react-bootstrap";
import { collection, addDoc, getFirestore, doc, updateDoc } from "firebase/firestore";
import { app } from "../Firebase";
import { useNavigate, useParams, useLocation } from "react-router-dom";

const Task = () => {
  const { id } = useParams(); // Extracting projectId from URL
  const [disable, setDisable] = useState(true);
  const [todate, setTodate] = useState("");
  const [formdate, setFormDate] = useState("");
  const [todateformat, setTodateformat] = useState(null);
  const [formdateformat, setFormdateformat] = useState(null);
  const [task, setTask] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state) {
      setTask(location.state);
      setTodate(location.state.todate);
      setFormDate(location.state.formdate);
      setDisable(false);
    }
  }, [location.state]);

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

  const onchangeHandler = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    const { Usertitle, userDescription, userDepartment } = task;

    const db = getFirestore(app);
    const taskRef = doc(db, "Task", id);
    

    await updateDoc(taskRef, {
      Usertitle,
      userDescription,
      userDepartment,
      todate,
      formdate,
    });

   

    if (todateformat > formdateformat) {
      alert("Please select a valid date");
    } else {
      alert("Updated Data successfully");
      navigate(`/taskList/${id}`);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ width: '80vw', height: '100vh' }}>
      <Col md={8} className="custom-form-margin ">
        <div>
          <h2 className="pb-2 ">Task Management</h2>
        </div>
        {task && (
          <Form onSubmit={onsubmitHandler}>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="formBasicTitle">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  name="Usertitle"
                  value={task.Usertitle}
                  required={true}
                  onChange={onchangeHandler}
                  placeholder="Enter your title"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3" controlId="formBasicDescription">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  type="text"
                  required={true}
                  value={task.userDescription}
                  name="userDescription"
                  onChange={onchangeHandler}
                  placeholder="Enter your Description"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3" controlId="formBasicDepartment">
                <Form.Label>Department</Form.Label>
                <Form.Control
                  type="text"
                  required={true}
                  value={task.userDepartment}
                  name="userDepartment"
                  onChange={onchangeHandler}
                  placeholder="Enter your department"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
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
            <Col md={6}>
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
              Update Task
            </Button>
          </Form>
        )}
      </Col>
    </Container>
  );
};

export default Task;
