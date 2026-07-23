const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const route = require("./route.js");
const { addUser, findUser, getRoomUsers, removeUser, getRooms } = require("./users.js");

const app = express();

app.use(cors({ origin: "*" }));
app.use(route);

const server = http.createServer(app);
const timestamp = new Date().getTime();

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    socket.on("join", ({ name, room }) => {
        let userMessage;

        socket.join(room);

        const { user, isExist } = addUser({ name, room });

        userMessage = isExist
            ? `${user.name} here you go again`
            : `Welcome to the chat ${user.name}`;

        const timestamp = new Date().getTime();

        socket.emit("message", {
            data: {
                user: { name: "Admin" },
                message: userMessage,
                timestamp
            }
        });

        socket.broadcast.to(user.room).emit("message", {
            data: {
                user: { name: "Admin" },
                message: `${user.name} has joined!`,
                timestamp
            }
        });

        io.to(user.room).emit("room", {
            data: {
                room: user.room,
                users: getRoomUsers(user.room)
            }
        });

        io.emit("roomsUpdate", {
            data: getRooms()
        });
    });

    socket.on("getRooms", () => {
        socket.emit("roomsUpdate", {
            data: getRooms()
        });
    });

    socket.on("sendMessage", ({ message, params }) => {
        const user = findUser(params);
        if (user) {
            const timestamp = new Date().getTime();
            io.to(user.room).emit("message", {
                data: { user, message, timestamp },
            });
        }
    });

    socket.on("leftRoom", ({ params }) => {
        const user = removeUser(params);

        if (user) {
            const { room, name } = user;
            const timestamp = new Date().getTime();

            io.to(room).emit("message", {
                data: {
                    user: { name: "Admin" },
                    message: `${name} has left`,
                    timestamp
                }
            });

            io.to(room).emit("room", {
                data: {
                    room,
                    users: getRoomUsers(room)
                }
            });

            io.emit("roomsUpdate", {
                data: getRooms()
            });
        }
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected", socket.id);
    });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});
