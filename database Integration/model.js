import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: string, require: true },
    email: { type: string, required: true},
    age: {type: Number},
    createdAt: { type: Date, default: Date.now()}
});

// populate (relation one to many);
const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User"}
});
const Post = mongoose.model("post", postSchema);
const posts = await Post.find().populate("author", "name email");

const User = mongoose.model("User", userSchema);
export default User;