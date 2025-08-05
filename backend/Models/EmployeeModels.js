import mongoose from "mongoose";

let EmployeeSchema = new mongoose.Schema({
  EmployeeName: {
    type: String,
    required: true,
  },
  EmployeeAge: {
    type: Number,
    required: true,
  },
  EmployeeEmail: {
    type: String,
    required: true,
  },
  EmployeeDep: {
    type: String,
    required: true,
  },
  EmployeeJobRole: {
    type: String,
    required: true,
  },
  EmployeeSalary: {
    type: Number,
    required: true,
  },
});

export default mongoose.model("EmployeeModel", EmployeeSchema);
