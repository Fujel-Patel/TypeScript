import jwt from "jsonwebtoken"
const jwt_secret = "fujel@4$@$33"
function setUser(user) {
    try {
        return jwt.sign(user, jwt_secret, { expiresIn: "1h" });
    } catch (error) {
        console.error("Error creating token:", error);
        return null;
    }
}
function getUser(token){
    return jwt.verify(token, jwt_secret);
}

export {getUser, setUser};