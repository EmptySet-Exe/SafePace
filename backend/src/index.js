// Package Import(s)
import express from "express";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

connectDB(); // Connect to MongoDB

//// Route (API Endpoints) ////

app.get("/api/test",(req,res) =>
    {
        res.send("Test Route!");
    }
);

//// Start App Listening on PORT ////

app.listen(port, () =>
    {
        console.log(`Server is running on PORT ${port}`);
    }
);