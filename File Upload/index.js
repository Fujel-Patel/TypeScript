import express from "express";
import multer from "multer";
import File from "./fileModel.js";
import mongoose from "mongoose";

const port = 3000;
const app = express();
app.use(express.json())
// upload on local
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         return cb(null, "./uploads");
//     },
//     filename: function (req, file, cb) {
//         return cb(null, `${Date.now()}-${file.originalname}`)
//     }
// })

// upload on db
// Multer config (store in memory as Buffer)
const storage = multer.memoryStorage();
const upload = multer({ storage })

app.post("/upload", upload.single("file"), async (req, res) => {
    try {
        console.log(req.file);
        if(!req.file){
            return res.status(400).json({ msg: "No file uploaded" });
        }

        // file upload
        const newFile = new File({
            fileName: req.file.originalname,
            contentType: req.file.mimetype,
            data: req.file.buffer
        });

        await newFile.save();
        res.status(201).json({
            success: true,
            message: "File Uploaded successfully",
            fileId: newFile.id,
            file: newFile
        });
    } catch (err) {
        console.log("error in file uploading", err);
         res.status(500).json({
            success: false,
            error: "server error",
        });
    }
});

app.get("/file/:id", async (req, res) => {
    const id = req.params.id;
    try{
        const file = await File.findById(id);    
        if(!file) return  res.status(404).json({
            success: false,
            message: "file not found"
        });

        res.set({
            "Content-Type": file.contentType,
            "Content-Disposition": `attachement, filename:${file.fileName}`
        });
        console.log("error")
        res.status(200).json({
            file: file,
            success: true,
            message: "file fetched successfully"
        });

        // download file from db
        // res.send(file.data);
    }catch(err){
        console.log("error in get file", err);
        res.status(500).json({
            success: false,
            error: "error in get file"
        })
    }
})

async function connectDB() {
    try {
        const conn = await mongoose.connect(`mongodb+srv://fujelpatels123:fujel123@fujel06.nl3uf.mongodb.net/File`);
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