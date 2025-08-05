import { Router } from "express";
import EmployeeModels from "../Models/EmployeeModels.js";

const router = Router()

router.get("/list", async (req, res) => {
  try {
    let allEmployee = await EmployeeModels.find();
    console.log("Found employees:", allEmployee); // Add this to debug
    return res.json(allEmployee);
  } catch (error) {
    console.error("Database error:", error);
    return res.status(500).json({ error: "Failed to fetch employees" });
  }
});

router.post("/add", async (req, res) => {
  try {
    console.log("Received data:", req.body);
    const newEmployee = new EmployeeModels(req.body);
    const result = await newEmployee.save();
    console.log("Saved employee:", result);

    return res.json({
      message: "Employee Added Successfully",
    });
  } catch (error) {
    console.error("❌ Save error:", error.message);
    console.error("🔍 Full error:", error);
    return res.status(500).json({
      error: "Failed to save employee",
      details: error.message,
    });
  }
});


router.put("/update/:id", async (req, res) => {

  let id = req.params.id;

  let employee = await EmployeeModels.findByIdAndUpdate(id,req.body);


   return res.json({
     message: "Employee updated Successfully",
   });

})

router.delete("/delete/:id", async (req, res) => {
  let id = req.params.id;

  await EmployeeModels.findByIdAndDelete(id);

  return res.json({
    message: "Employee Deleted Successfully",
  });
});

export default router