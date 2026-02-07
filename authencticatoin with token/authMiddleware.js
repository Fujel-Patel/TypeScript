// import jwt from "jsonwebtoken";
// import User from "./userModel.js";
import { getUser } from "./authService.js";

// cookie based authentication
// export async function Auth(req, res, next) {
//     console.log(req.cookies?.token)
//     const token = req.cookies?.token;
//     if(!token) return res.json({ message: "don't have cookie"});
//     const user = getUser(token);
//     if(!user) return res.json({ error : "don't have user please login"});
//     req.user = user;
//     console.log("Error");
//     next();
// }

// header based authenctication
export async function Auth(req, res, next) {
    // 1 way
    // const authHeader = req.headers.authorization;
    // const token = authHeader && authHeader.startsWith('Bearer ')
    //     ? authHeader.substring(7)
    //     : null;
    // 2 way
    // const token = req.headers.authorization?.split(' ')[1];
    // 3 way
    // Method 3: One-liner with optional chaining
    const token = req.headers.authorization?.replace('Bearer ', '');
    console.log(token)
    const user = getUser(token);
    if (!user) return res.json({ error: "Unauthorized user" });
    req.user = user;
    next();
}