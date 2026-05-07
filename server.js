const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let danhSachUser = {};

io.on("connection", (socket) => {

    socket.on("thamGia", (tenUser) => {

        danhSachUser[socket.id] = tenUser;

        io.emit("capNhatUsers", danhSachUser);

        io.emit("thongBao", `${tenUser} đã online`);
    });

    socket.on("guiTinNhan", (duLieu) => {

        io.to(duLieu.nguoiNhan).emit("nhanTinNhan", {
            nguoiGui: danhSachUser[socket.id],
            noiDung: duLieu.noiDung,
            thoiGian: new Date().toLocaleTimeString()
        });

    });

    socket.on("disconnect", () => {

        const tenUser = danhSachUser[socket.id];

        io.emit("thongBao", `${tenUser} đã offline - Mất kết nối`);

        delete danhSachUser[socket.id];

        io.emit("capNhatUsers", danhSachUser);
    });

});

server.listen(3000, () => {
    console.log("http://localhost:3000");
});