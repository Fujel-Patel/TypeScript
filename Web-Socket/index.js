import express from "express";
import { createServer } from "http";
import path from "path";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
  socket.on('chat-message', (msg) => {
    console.log('message: ' + msg);
    io.emit("chat-message", msg);
  });
});

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
  return res.sendFile("/public/index.html");
});

server.listen(3000, () => {
    console.log(`server running on locahost 3000`)
})