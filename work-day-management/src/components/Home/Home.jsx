import React from "react";
import "../../index.css";
import buildingImage from "../../assets/k-workday-photos-buildings-pleasanton-6110-int-11.jpg"; // Import the image
import { Row, Col, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import workharder from "../../assets/work-smarter-not-harder-business-260nw-1849422583.webp";
import fauxels from "../../assets/pexels-fauxels-3183150.jpg"
import Taskpic from "../../assets/1_pSOlCZGA6YqUJaB7Bg4Lxg.webp"
const Home = () => {
  return (
    <Container className="home px-5">
      <h2 className="text-center home-heading">
        Welcome to Workday Management Office
      </h2>
      <section>
        <Row className="mt-5">
          <Col md={6} sm={12} className="Home-wr-1">
            <p>
              At Workday Management Office, we understand the importance of
              efficient and organized workdays. Whether you're a small business
              or a large corporation, managing the day-to-day operations of your
              office can be a complex and time-consuming task. That's why we're
              here to simplify your work processes, so you can focus on what
              matters most achieving your business goals.
            </p>
          </Col>
          <Col md={6} sm={12} className="Home_1">
            <img
              src={buildingImage}
              alt="Project Image"
              className="img-fluid"
            />
          </Col>

          <Link
            to={"/Registered"}
            className="Home-button w-25 text-center text-decoration-none"
          >
            Get started
          </Link>
        </Row>
      </section>
      <section>
        <Row>
          <Col md={6} sm={12} className="Home-wr-2">
            <h1 className="text-black ">Effortless Scheduling</h1>
            <p className="text-white">
              Our platform provides a user-friendly scheduling interface that
              allows you to create, modify, and distribute schedules with ease.
              Say goodbye to the headache of coordinating shifts and managing
              employee availability. With Workday Management Office, you can
              optimize your workforce scheduling effortlessly.
            </p>
          </Col>
          <Col md={6} sm={12} className="Home_1">
            <img src={workharder} alt="Project Image" className="img-fluid" />
          </Col>
        </Row>
      </section>
      <section>
        <Row>
          <Col md={6} sm={12} className="Home-wr-2 mt-5">
            <h1 className="text-black ">Project Management</h1>
            <p className="fw-bold text-white">
              Manage projects seamlessly with our intuitive project management
              tools. Break down tasks, assign resources, and track progress
              efficiently, all in one place.
            </p>
          </Col>
          <Col md={6} sm={12} className="Home_2">
          <img src={fauxels} alt="Project Image" className="img-fluid" />
          </Col>
        </Row>
      </section>
      <section>
        <Row>
          <Col md={6} sm={12} className=" mt-5">
            <h2 className="text-black fw-bold ">Task Management Made Simple</h2>
            <p className="fw-bold fs-4 text-white ">
            Manage projects seamlessly with our intuitive project management
              tools. Break down tasks, assign resources, and track progress
              efficiently, all in one place.
            </p>
          </Col>
          <Col md={6} sm={12} className="Home_2">
          <img src={Taskpic} alt="Project Image" className="img-fluid" />
          </Col>
        </Row>
      </section>
    </Container>
  );
};

export default Home;
