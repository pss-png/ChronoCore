import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Formpage.css";

export default function FormPage() {
  async function HandleSubmit(e) {
    e.preventDefault();

    // Use FormData or refs instead of e.target[index]
    const formData = new FormData(e.target);
    let newemp = {
      EmployeeName: formData.get("EmployeeName"),
      EmployeeAge: formData.get("EmployeeAge"),
      EmployeeEmail: formData.get("EmployeeEmail"),
      EmployeeDep: formData.get("EmployeeDep"),
      EmployeeJobRole: formData.get("EmployeeJobRole"),
      EmployeeSalary: formData.get("EmployeeSalary"),
    };

    console.log(newemp);

    try {
      let res = await axios.post(
        "http://localhost:5500/api/employee/add",
        newemp
      );
      console.log(res.data);
      alert("Employee added successfully!");
      e.target.reset(); // Clear form
    } catch (error) {
      console.error("Error adding employee:", error);
      alert("Failed to add employee");
    }
  }

  return (
    <div>
      <center>
        <form onSubmit={HandleSubmit}>
          <input name="EmployeeName" type="text" placeholder="Name" required />
          <input name="EmployeeAge" type="number" placeholder="Age" required />
          <input
            name="EmployeeEmail"
            type="email"
            placeholder="Email"
            required
          />
          <input
            name="EmployeeDep"
            type="text"
            placeholder="Department"
            required
          />
          <input
            name="EmployeeJobRole"
            type="text"
            placeholder="Job Role"
            required
          />
          <input
            name="EmployeeSalary"
            type="number"
            placeholder="Salary"
            required
          />
          <button type="submit">Submit</button>
        </form>
      </center>
    </div>
  );
}
