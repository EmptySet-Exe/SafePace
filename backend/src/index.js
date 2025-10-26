// Package Import(s)
import express from "express";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 8000;


//// Route (API Endpoints) ////

app.get("/api/test",(req,res) =>
    {
        res.send("Test Route!");
    }
);

//// Start App Listening on PORT ////

app.listen(port, () =>
    {
        connectDB(); // Connect to MongoDB
        console.log(`Server is running on PORT ${port}`);
    }
);