import jwt from "jsonwebtoken";
import User from "./userModel.js";
import { getUser } from "./authService.js";

export async function Auth(req, res, next) {
    const userUid = req.cookies?.uid;
    if(!userUid) return res.json({ message: "don't have cookie"});

    const user = getUser(userUid);
    if(!user) return res.json({ error : "don't have user please login"});
    req.user = user;
    next();
}