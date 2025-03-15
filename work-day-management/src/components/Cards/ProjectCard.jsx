import React, { useState } from "react";
import { Card, Button, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../../index.css";

const ProjectCard = ({ user }) => {
  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);

  return (
    <div>
      <Card className="fw-bold Card-Top" style={{ width: "15rem", height: "23rem", background: "#c2c2c2" }}>
        <Card.Body>
          <Card.Title>{user.Usertitle}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">{user.userDepartment}</Card.Subtitle>
          {/* <Card.Text>{user.userDescription}</Card.Text> */}
          <Card.Text>Start Date: {user.todate}</Card.Text>
          <Card.Text>End Date: {user.formdate}</Card.Text>
        </Card.Body>

        <div className="pb-2">
          <Button as={Link} to={`/TaskList/${user.id}`} className="card-link" style={{ marginRight: "8px", background: "" }}>Tasks</Button>
          <Button className="card-link" onClick={handleShowModal}>Project Detailed</Button>
        </div>
      </Card>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Project Description</Modal.Title>
        </Modal.Header>
        <Modal.Body>{user.userDescription}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ProjectCard;
