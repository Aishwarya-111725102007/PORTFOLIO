const express = require('express');
const path = require('path');
const app = express();
app.use(express.static('public'));
app.listen(5000, () => {
    console.log('Server running on port 5000');
});
{
  title: "RideSync",
  description: "Smart riding wristband",
  github: "link",
  image: "imageurl"
}
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/portfolio");
const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  github: String
});
app.get("/projects", async(req,res)=>{
   const projects = await Project.find();
   res.json(projects);
});
fetch("http://localhost:5000/projects")
.then(res=>res.json())
.then(data=>console.log(data))
app.post("/contact",(req,res)=>{
   console.log(req.body);
   res.send("Message received");
});