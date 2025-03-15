const Task = ({ userRole }) => {
    return (
      <div>
        {userRole === "admin" && (
          // Render content for admin
          <AdminTaskComponent />
        )}
        {userRole === "employee" && (
          // Render content for employee
          <EmployeeTaskComponent />
        )}
      </div>
    );
  };
  
  export default Task;
  