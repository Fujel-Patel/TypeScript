import express from "express"
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const port = 3000;
app.use(cors({ origin: "http://localhost:5173" })); // allow React frontend
app.use(express.json());


app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Backend 👋" });
});
app.post("/form", async (req, res) => {
    const { form } = req.body;
    console.log(form)
    try{
        res.status(200).json({
            success: true,
            data: req.body,
            message: "form success"
        })
    }catch(err){
        console.log("error in login form", err);
        res.status(500).json({
            success: false,
            error: 'error in submiting form'
        })
    }
})

async function connectDB() {
    try{
        const conn = await mongoose.connect(`mongodb+srv://fujelpatels123:fujel123@fujel06.nl3uf.mongodb.net/connect_fr_bc`);
    }catch(err){
        console.log("error in connect db", err);
        process.exit(1);
    }
}

connectDB().then(() => {
    console.log(`mongodb connected`);
    app.listen(port, () => {
        console.log(`app running on localhost ${port}`)
    })
}).catch(err => console.log('error in connection', err));