import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

const TaskCard = ({ task, onDelete }) => {
  const navigate = useNavigate();

  const handleUpdate = () => {
    navigate(`/EditTask/${task.id}`, { state: task });
  };

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{task.Usertitle}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {task.userDepartment}
        </Card.Subtitle>
        <Card.Text>{task.userDescription}</Card.Text>
        <Card.Text>Start Date: {task.todate}</Card.Text>
        <Card.Text>End Date: {task.formdate}</Card.Text>
        <div className="d-flex justify-content-between pt-3">
          <button className="btn btn-primary" onClick={handleUpdate}>
            Update Task
          </button>
          <button className="btn btn-primary" onClick={() => onDelete(task.id)}>
            Delete Task
          </button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TaskCard;
