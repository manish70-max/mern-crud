const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userModel = require("./models/users");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection


mongoose
  .connect("mongodb://127.0.0.1:27017/CRUD")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));
//
app.get('/',(req,res)=>{
  userModel.find({})
  .then(users=>res.json(users))
  .catch(err=>res.json(err))


})

app.get('/getUser/:id',(req,res)=>{
  const id = req.params.id;
  userModel.findById({id})
   .then(users=>res.json(users))
  .catch(err=>res.json(err))

})

app.put('/updateUser/:id',(req,res)=>{
  const id = req.params.id;
  userModel.findByIdAndUpdate({_id:id},
    {name:req.body.name,
      email:req.body.email,
      age:req.body.age})
 
     .then(users=>res.json(users))
  .catch(err=>res.json(err))
})


app.delete('/deleteUser/:id',(req,res)=>{
     
    const id = req.params.id;
        userModel.findByIdAndDelete({_id:id})
       .then(users=>res.json(res))
  .catch(err=>res.json(err))
})







// Create User API
app.post("/createUser", async (req, res) => {
  try {
    const user = await userModel.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

/// create  user upi 



















// Server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});