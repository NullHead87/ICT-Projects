import { useState, useEffect } from "react";
import axios from "axios";
import "./app.css";

function Employee({employee}) {
  return (
    <div className="employee-card">
      <img src={employee.image} alt={employee.firstName} />
      <div className="employee-info">
        <h2>
          {employee.lastName} {employee.firstName}
        </h2>
        <p>{employee.title}</p>
        <p>{employee.department}</p>
        <p>{employee.email}</p>
        <p>{employee.phone}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [employees, setEmployees] = useState([]);

  async function fetchData() {
    try {
      const response = await axios.get("http://localhost:3001/employees");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="page">
      <h1>Employees</h1>
      <div className="employee-list">
        {employees.map((employee, index) => (
          <Employee key={index} employee={employee} />
        ))}
      </div>
    </div>
  );
}