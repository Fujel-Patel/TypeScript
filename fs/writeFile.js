import * as fs from "node:fs";

console.log("start");
// fs.writeFile("test.txt", "hey fuzail", (err) => {
//     if (err) throw err;
//     console.log("file saved successfully")
// })

// fs.writeFileSync("test.txt", "beta", {encoding: "utf-8"});

// fs.appendFile("test.txt", "appended", {encoding: "utf-8"}, (err) => {
//     if (err) throw err;
//     console.log("file appended successfully");
// })

const writeStream = fs.createWriteStream("test.txt");
writeStream.write("\nhello world")
writeStream.write("\n this is written using stream")

writeStream.end('\n final line')

writeStream.on('finish', () => {
    console.log("all data written into file")
})
console.log("end");