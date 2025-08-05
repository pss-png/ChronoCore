import React from "react";
import "./Manage.css"; 
import Popup from "reactjs-popup";
import Formpage from "./Formpage.jsx";
import Listofemploye from "../Manage/Listofemploye.jsx";

export default function Manage() {
  return (
    <section className="manage-section">
      <div className="container">
        <h1 className="manage-title">This is the Manage Page</h1>
        <p className="manage-description">
          Chrono Chore is used to manage the employee detail and data securely.
        </p>

        <section>
          <center>
            <Popup
              trigger={<button>Add Employee</button>}
              position={"right center"}
            >
              <Formpage />
            </Popup>
          </center>
        </section>

        <section>
          <Listofemploye />
        </section>
      </div>
    </section>
  );
}
