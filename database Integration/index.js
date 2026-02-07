import express from "express";
import dbConnect from "./db";
import User from "./model";

const app = express();
const PORT = 3000;

// create user
app.post("/users", async (req, res) => {
    const {name, email, password, age} = req.body;
    try{
        const user = new User({name, email, password, age});
        await user.save();
        return res.send(user);
    }catch(error){
        return res.send("error in create user");
    }
});

// get all users
app.get("/users", async (req, res) => {
    try{
        const users = await User.find();
        return res.send(users);
    }catch(error){
        return res.send("error to get user");
    }
});

// get user by property (like name ,email)
app.get("/user", async (req, res) => {
    const {email} = req.body;
    try{
        const user = await User.findOne({email});
        return res.send(user);
    }catch(error){
        return res.send("error to get user");
    }
});

// get user by id
app.get("/user/:id", async (req, res) => {
    const { id } = req.params;
    try{
        const user = await User.findById(id);
        return res.send(user);
    }catch(error){
        return res.send("error to get user");
    }
});

// update
app.patch("/user/:id", async (req, res) => {
    const { id } = req.params;
    const { email, name, age } = req.body;
    try{
        let user;
        if(id){
            user = await User.findByIdAndUpdate(id, {name, age}, {new : true});
        }else{
            user = await User.updateOne({ email }, {age, name});
        }
        return res.send(user);
    }catch(error){
        return res.send("error to update user");
    }
});

app.delete("/user", async (req, res) => {
    const { id } = req.params;
    const { email } = req.body;
    try{
        let user;
        if(id){
            user = await User.findByIdAndDelete(id);
        }else{
            user = await User.deleteOne({email});
        }
        return res.send(user);
    }catch(error){
        return res.send("error to delete user");
    }
});

dbConnect()
    .then(() => {
        console.log("mongodb connected")
        app.listen(PORT, () => {
            console.log(`server running on ${PORT}`);
        })
    })
    .catch(error => console.log("error in connection"));