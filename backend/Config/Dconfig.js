import mongoose, { connect } from "mongoose";
import "dotenv/config";

export default function connectDB()
{


    mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log("connect to mongoose"))
    .catch((err)=>console.log(err))

 }