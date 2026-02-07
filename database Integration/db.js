import mongoose from "mongoose";

async function dbConnect(){
    try{
        const conn = await mongoose.connect("mongodb://127.0.0.1:27017/mydb",
            {
                useNewUrlParser: true,
                useUnifiedTopology: true
            }
        );
        console.log(`mongodb connected: ${conn.connection.host}`);
    }catch(err){
        console.log("mongodb connection error: ", err);
        process.exit(1);
    }
}

export default dbConnect
