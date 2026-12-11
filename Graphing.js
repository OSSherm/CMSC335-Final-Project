"use strict";

const path = require("path");
const fs = require("fs");
const mongoose = require("mongoose");

const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
const equationRouter = express.Router();
const portNumber = 3000;

app.use("/equations", equationRouter);


app.set("view engine", "ejs");
app.set("views", __dirname);

require("dotenv").config({
path: path.resolve(__dirname, ".env"),
});

//const { MongoClient, ServerApiVersion } = require("mongodb");
const math = require("mathjs");

const equationSchema = new mongoose.Schema({
    equation: String
});

const Equation = mongoose.model("Equation", equationSchema);

class Graphing{

    /* Variables. */

    /* Functions. */

    
        /* 
            Whatever x you input, you get y out.
            
              You must use x in the expression (string)
            you want to pass in.
        */

        /*
              NaN or Infinity (such as dividing by 0 or Math.sqrt(-1))
            Implement catch cases.

            Return error? Then try catch?
        */

        static doMath(x, expression){

                // Something to do all math.
                return math.evaluate(expression, { x: x });
        }

    /* Main function responsible for everything. */
    static async main(){

        // Allows me to use a seperate CSS file. (DO NOT REMOVE!)
        app.use(express.static("."));

        /* Assume for now that there's no arguments you have to worry about. */

        /* All gets and posts go inside of here. */
        await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
        console.log("Connected to MongoDB");

        equationRouter.get("/add", (req, res) => {
            res.render("Add_Equation", {
                message: null
            });
        });

        equationRouter.post("/add", async (req, res) => {
            const newEq = new Equation({
                equation: req.body.equation
            });
            await newEq.save();
            res.render("Add_Equation", {
                message: `${req.body.equation} was added successfully!`
            });
        });

        equationRouter.get("/delete", async (req, res) => {
            const equations = await Equation.find({});
            res.render("Delete_Equation", {
                equations: equations
            })
        });

        equationRouter.post("/delete", async (req, res) => {
            await Equation.findByIdAndDelete(req.body.id);
            res.redirect("/equations/delete");
        });

        app.get("/", async (req, res) => {
            const equations = await Equation.find({});
            res.render("Graph_Display", {
                equations: equations
            })
        });

        app.listen(portNumber, () => {
            console.log(`Server running on port ${portNumber}`);
        });

    }
}

/* End of class. */

/* Call this function to execute the rest of the code. */
Graphing.main();

/* NOTES: */