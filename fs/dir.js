import * as fs from "node:fs";

fs.mkdir("new-folder", (err) => {
    if(err) throw err;
    console.log("folder created successfully")
})