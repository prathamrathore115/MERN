const fs = require('node:fs').promises; 
require("dotenv").config();

const express = require("express");
const app = express();
app.use(express.json());


app.get("/", (req, res) => {
    res.send(`Welcome to the ${process.env.APP_NAME}`);
});

app.get("/about", (req, res) => {
    res.send(`Server is running on PORT ${process.env.PORT} <br> Application Name: ${process.env.APP_NAME}`);
});

app.post("/add-note", async (req,res) => {
    res.send(req.body);

    const noteData = JSON.stringify(req.body.note);

    await fs.appendFile("notes.txt", noteData + "\n");
    
})

app.get("/notes", async (req,res) => {
    const data = await fs.readFile("notes.txt", "utf-8");
    console.log(data);
    res.send(`<h1>${data}<\h1>`);    
})

app.listen(process.env.PORT);