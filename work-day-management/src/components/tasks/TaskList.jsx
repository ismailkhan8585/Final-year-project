import React, { useState, useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import { getFirestore, collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { app } from "../Firebase";
import TaskCard from "./TaskCard";
import Task from "./Task";
import { Link, useParams } from "react-router-dom";

const TaskList = () => {
  const {id} = useParams();
  console.log("idddddddddddddd:", id)
  const [userData, setUserData] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const db = getFirestore(app);
    const docRef = collection(db, "Task");
    const docSnap = await getDocs(docRef);
    const data = docSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })).filter((task) => task.projectId === id);
    console.log("filte...........:", data )
    setUserData(data);
  };

  const deleteData = async (id) => {
    const db = getFirestore(app);
    const dataRef = doc(db, "Task", id);
    try {
      await deleteDoc(dataRef);
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  return (
    <div className="Task-list-m">
      <div className="d-flex flex-column align-items-center">
        <h1 className="pt-3 pb-4">Task Management</h1>
        <Button variant="primary" onClick={handleShow}>
          Add Task
        </Button>
      </div>
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          {/* <Modal.Title>Add Task</Modal.Title> */}
        </Modal.Header>
        <Modal.Body>
          <Task showModal={showModal} setShowModal={setShowModal} />
        </Modal.Body>
      </Modal>
      <div className="row">
        {userData.map((task) => (
          <div key={task.id} className="col-md-4 px-5">
            <TaskCard task={task} onDelete={deleteData} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
