import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // allow frontend requests
app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Backend 👋" });
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
