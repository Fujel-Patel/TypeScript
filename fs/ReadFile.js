import * as fs from "node:fs";

console.log("start");
// 1. (Read File)

// async 
// fs.readFile('test.txt', "utf-8", (err, data) => {
//     if(err) {
//         console.error("Error reading file:", err.message);
//         return;
//     }
//     console.log("file content:", data);
// });

// syncrounous
// const data = fs.readFileSync("test.txt", "utf-8");
// console.log(data);

const data = fs.createReadStream("fs/test.txt", {encoding: "utf-8"});
data.on('data', chunk => console.log(chunk));

console.log("End");