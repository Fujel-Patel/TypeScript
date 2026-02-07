import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
const app = express();

// built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(process.cwd(), "public"));

// Third party middleware
app.use(morgan());  //logging
app.use(cors()); //enable cors
app.use(helmet());

// custom logger middleware
// function logger (req, res, next) {
//     console.log(`${req.method} ${req.url} at ${new DataTransfer().toISOString()}`);
//     next();
// }
// app.use(logger);  //apply middleware globally

app.get("/", (req, res) => {
    res.send("hello with third-party middleware");
})
app.post("/data", (req, res) => {
    res.send(`you just: ${JSON.stringify(req.body)}`)
});


// resonses methods
app.get("/text", (req, res) => {
    res.send("Hello World!"); // send plain text or HTML
});

app.get("/json", (req, res) => {
    res.json({ message: "Hello JSON!" }); // send JSON
});

app.get("/status", (req, res) => {
    res.status(404).send("Not Found"); // set status code
});

app.get("/redirect", (req, res) => {
    res.redirect("/text"); // redirect to another route
});

app.get("/download", (req, res) => {
    res.download("file.txt"); // trigger file download
});

app.get("/file", (req, res) => {
    res.sendFile("/absolute/path/to/file.txt"); // send file
});

app.listen(3000, () => {
    console.log("server running on port 3000");
})