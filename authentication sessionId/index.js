import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./userModel.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { setUser } from "./authService.js";
import { Auth } from "./authMiddleware.js";
const app = express();

const port = 3000;
app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            res.json({ error: "fields are required" });
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.json({ error: "user are already exist" });
        }

        const user = await User.create({
            name,
            email,
            password
        });
        user.select("-password");
        const sessionId = uuidv4();
        setUser(sessionId, user);
        res.cookie("uid", sessionId);
        res.json({
            name,
            email,
            password
        });
    } catch (error) {
        console.log("error in signup", error);
    }
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            throw new Error("email and password are required");
        }
        const user = await User.findOne({ email }).select("-password");
        if (!user) {
            throw new Error("user doesn't exist,Pleas register");
        }

        const sessionId = uuidv4();
        setUser(sessionId, user);
        res.cookie("uid", sessionId);
        return res.json({ message: "user logged in successfully" });
    }
    catch (error) {
        console.log("error in login", error)
        return res.send("error in login");
    }
});

// authenticaton with token
app.get("/profile", Auth, async (req, res) => {
    res.json({ user: req.user });
})

async function connectDB() {
    try {
        const conn = await mongoose.connect(`mongodb+srv://fujelpatels123:fujel123@fujel06.nl3uf.mongodb.net/auth`);
        // console.log(conn)
    } catch (error) {
        console.log("error in connectdb", error)
        process.exit(1);
    }
}

connectDB()
    .then(() => {
        console.log("mongodb connected");
        app.listen(port, () => {
            console.log(`server running on ${port}`);
        })
    })
    .catch(error => console.log("error in connection", error));