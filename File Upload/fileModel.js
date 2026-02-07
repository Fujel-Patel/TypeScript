import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
    fileName: {
        type: String,
        required: true
    },
    contentType: {
        type: String
    },
    data: { type: Buffer}
}, {timestamps: true});

const File = mongoose.model("File", fileSchema);
export default File;