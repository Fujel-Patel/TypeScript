import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./userModel.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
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

        const token = setUser(user.toJSON());
        res.cookie("token", token);
        res.json({
            token,
            user: user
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
        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            throw new Error("user doesn't exist,Pleas register");
        }

        const isValidPassword = await User.comparePassword(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }
        const userResponse = await User.findOne({email});
        const token = setUser(userResponse.toJSON());
        // cookie based authentication
        // res.cookie("token", token);

        return res.json({
            token, // header based authenctication ,set cookie as response
            user: userResponse,
            message: "user logged in successfully"
        });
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
        const conn = await mongoose.connect(`mongodb+srv://fujelpatels123:fujel123@fujel06.nl3uf.mongodb.net/jwtToken`);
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