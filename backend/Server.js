import express from "express";
import cors from "cors";
import "dotenv/config";
import EmployeeRoute from "./Routes/EmployeeRoute.js"
import ConnectDB from "./Config/Dconfig.js";

const app = express()

app.use(cors())
app.use(express.json());

ConnectDB()

app.get("/", (req, res) => res.send("Hello By ChroneCore API"));
app.use("/api/employee",EmployeeRoute)


app.listen(process.env.PORT, (req, res) =>
    console.log("server is connected to port 5500"))

app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    `
    default-src 'self';
    font-src 'self' https://fonts.gstatic.com;
    style-src 'self' https://fonts.googleapis.com 'unsafe-inline';
    script-src 'self' 'unsafe-inline' 'unsafe-eval';
    connect-src 'self' http://localhost:5500;
  `
      .replace(/\s{2,}/g, " ")
      .trim()
  );
  next();
});
