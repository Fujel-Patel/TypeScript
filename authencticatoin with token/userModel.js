import mongoose from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    }
}, { timestamps: true })

userSchema.pre('save', async function (next) {
    if(!this.isModified('password')){
        return next();
    }
    try{
        const saltRound = 12;
        this.password = await bcrypt.hash(this.password, saltRound)
        next();
    }catch(err){
        next(err);
    }
});

userSchema.statics.comparePassword = async function (candidatePassword, hashedPassword) {
    try{
        return await bcrypt.compare(candidatePassword, hashedPassword);
    }catch(err){
        next(err);
    }
}

const User = mongoose.model("User", userSchema);
export default User;