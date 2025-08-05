import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import "./EmployeeList.css"; // Import the CSS file

export default function Listofemploye() {
  const [allEmployees, setallEmployees] = useState([]);
  const [updated, setupdated] = useState([]);

  useEffect(() => {
    async function getAllEmployees() {
      try {
        let res = await axios.get("http://localhost:5500/api/employee/list");
        console.log("API Response:", res.data); // Debug log
        setallEmployees(res.data || []);
      } catch (error) {
        console.error("Error fetching employees:", error);
        setallEmployees([]);
      }
    }
    getAllEmployees();
  }, []);

  async function updateEmp(emp) {
    let data = {
      EmployeeName: prompt("enter the new name", emp.EmployeeName),
      EmployeeAge: prompt("enter the new Age", emp.EmployeeAge),
      EmployeeEmail: prompt("enter the new Email", emp.EmployeeEmail),
      EmployeeJobRole: prompt("enter the new JobRole", emp.EmployeeJobRole),
      EmployeeDep: prompt("enter the new Dep", emp.EmployeeDep),
      EmployeeSalary: prompt("enter the new Salary", emp.EmployeeSalary),
    };

    let Res = await axios.put(
      `http://localhost:5500/api/employee/update ${emp._id}`,
      data
    );
    console.log(Res.data);
    setupdated(!updateEmp);
  }

  const deleteEmp = async (emp) => {
    // You likely want to delete, not update, so use axios.delete or the correct endpoint
    try {
      let res = await axios.delete(
        `http://localhost:5500/api/employee/delete/${emp._id}`
      );
      console.log(res.data);
    } catch (error) {
      console.error("Error deleting employee:", error);
      setupdated(!updateEmp);
    }
  };

  return (
    <div className="employee-list-container">
      <h2>Employee List</h2>
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Role</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Edit Details</th>
            <th>Delete Data</th>
          </tr>
        </thead>
        <tbody>
          {allEmployees.map((emp) => {
            return (
              <tr key={emp._id}>
                <td>{emp.EmployeeName}</td>
                <td>{emp.EmployeeAge}</td>
                <td>{emp.EmployeeEmail}</td>
                <td>{emp.EmployeeJobRole}</td>
                <td>{emp.EmployeeDep}</td>
                <td>{emp.EmployeeSalary}</td>
                <td>
                  <button className="edit-btn" onClick={() => updateEmp(emp)}>
                    Edit
                  </button>
                </td>
                <td>
                  <button className="delete-btn" onClick={() => deleteEmp(emp)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
