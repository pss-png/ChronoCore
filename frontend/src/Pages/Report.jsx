import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import "./Report.css";

export default function Report() {
  let [Data, setData] = useState([]);

  useEffect(() => {
    async function GetData() {
      let Res = await axios.get("http://localhost:5500/api/employee/list");
      setData(Res.data);
    }

    GetData();
  }, []);

  return (
    <div className="report-page">
      <main>
        <section>
          <h2>Employee Reports</h2>
        </section>

        <div className="cards-container">
          <section>
            {Data.map((item) => (
              <div key={item._id} className="employee-card">
                <h3>{item.EmployeeName}</h3>
                <p>Age: {item.EmployeeAge}</p>
                <p>Department: {item.EmployeeDep}</p>
                <p>Job Role: {item.EmployeeJobRole}</p>
                <p>Salary: {item.EmployeeSalary}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
