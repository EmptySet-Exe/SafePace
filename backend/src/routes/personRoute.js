import express from "express";
import mongoose from "mongoose";

import Person from "../model/person.js";

const router = express.Router();

// Routes

// CRUD


// CREATE
router.post("/api/register", async (req,res) => 
    {
        const person = req.body;

        // Logic to Verify proper datatypes

        const newPerson = new Person(person);

        try
        {
            await newPerson.save();
            res.status(201).json({success: true, data: newPerson});

            console.log("Successfully saved a person to the database!");
        }
        catch(err)
        {
            res.status(400).json({success: false, message: "Server Error"});

            console.log("Error: Failed to create person\n", err.message);
        }

        res.send("Successfully called the web server");
    }
);

// READ
router.get("/", async (req,res) => 
    {
        try
        {
            const people = await Person.find();
            res.send(200).json({success: true, data: person});
        }
        catch(err)
        {
            res.status(500).json({success: false, message: "Server Error"});
        }
    }
);
