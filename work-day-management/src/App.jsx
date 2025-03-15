// App.jsx
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Createproject from "./components/createProject/Createproject";
import Task from "./components/tasks/Task";
import SignIn from "./components/sign/SignIn";
import Projects from "./components/Projects/Projects";
import Registered from "./components/registered/Registered";
import TaskList from "./components/tasks/TaskList";
import TaskCard from "./components/tasks/TaskCard";
import EditTask from "./components/tasks/EditTask";
import DeleteTask from "./components/tasks/DeleteTask";
import Home from "./components/Home/Home";
// import Setting from "./components/settings/Setting";
import Checkauth from "./components/Checkauth";

function App() {
  return (
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/task" element={<Checkauth><Task /></Checkauth>} />
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/Registered" element={<Registered />} />
        <Route path="/Createproject" element={<Checkauth><Createproject /></Checkauth>} />
        <Route path="/projects/:id" element={<Checkauth><Projects /></Checkauth>} />
        <Route path="/projects" element={<Checkauth><Projects /></Checkauth>} />
        <Route path="/TaskList/:id" element={<TaskList />} />
        <Route path="/taskcard/:id" element={<TaskCard />} />
        <Route path="/EditTask/:id" element={<EditTask />} />
        <Route path="/DeleteTask/:id" element={<DeleteTask />} />
      </Routes>
  
  );
}

export default App;
