import { Server } from "socket.io";

const io = new Server(3000);

console.log("Chat Server is running op port 3000...");

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("message", (data: { user: string; text: string }) => {
    console.log(`${data.user}:${data.text}`);

    socket.broadcast.emit("message", data);
  });

  socket.on("disconnect", () => {
    console.log(`}User disconnected: ${socket.id}`);
  });
});
