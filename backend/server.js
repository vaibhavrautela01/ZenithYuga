const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");


const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/Testimonial')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));



const userSchema=new mongoose.Schema({
    firstname:String,
    lastname:String,
    email:String,
    designation:String,
    companyname:String,
    phonenumber:String,
    title:String,
    feedback:String,
    file:Object,
    status: { type: String, default: "pending" },
    rating: Number
});

const User=mongoose.model("User",userSchema);






app.post("/profile", async (req, res) => {
  
try {

        const newUser = new User(req.body);
        await newUser.save();
    } 
    catch (err) 
    {
        console.error(err);
    }
});




app.get("/data", async (req, res) => {
  try {
    const users = await User.find();   
    res.json(users);                   
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching profiles" });
  }
});






app.get("/data/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user", error: err });
  }
});




app.patch("/data/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/accepted", async (req, res) => {
  try {
    const acceptedUsers = await User.find({ status: "Accepted" });
    res.json(acceptedUsers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch accepted users" });
  }
});




app.delete("/data/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);  // ✅ use User instead of FeedbackModel
    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});




app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});