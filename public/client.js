const socket = io();

let tenCuaToi = "";
let nguoiNhan = "";

function thamGia(){

    tenCuaToi = document.getElementById("tenUser").value;

    if(tenCuaToi.trim() === ""){
        alert("Nhap ten");
        return;
    }

    socket.emit("thamGia", tenCuaToi);

    alert("Da tham gia chat");
}

socket.on("capNhatUsers", (danhSachUsers) => {

    const ul = document.getElementById("danhSachUsers");

    ul.innerHTML = "";

    for(let id in danhSachUsers){

        if(danhSachUsers[id] !== tenCuaToi){

            const li = document.createElement("li");

            li.innerText = danhSachUsers[id];

            li.onclick = () => {

                nguoiNhan = id;

                document.getElementById("nguoiDangChat").innerText =
                "Đang chat với: " + danhSachUsers[id];
            };

            ul.appendChild(li);
        }
    }

});

function guiTinNhan(){

    const noiDung = document.getElementById("noiDung").value;

    if(noiDung.trim() === ""){
        return;
    }

    if(nguoiNhan === ""){
        alert("Chon user de chat");
        return;
    }

    socket.emit("guiTinNhan", {
        nguoiNhan,
        noiDung
    });

    const khungChat = document.getElementById("khungChat");

    khungChat.innerHTML += `
        <div class="tinNhan toi">
            <b>Bạn</b><br>
            ${noiDung}<br>
            <small>${new Date().toLocaleTimeString()}</small>
        </div>
    `;

    document.getElementById("noiDung").value = "";

    khungChat.scrollTop = khungChat.scrollHeight;
}

socket.on("nhanTinNhan", (duLieu) => {

    const khungChat = document.getElementById("khungChat");

    khungChat.innerHTML += `
        <div class="tinNhan doiPhuong">
            <b>${duLieu.nguoiGui}</b><br>
            ${duLieu.noiDung}<br>
            <small>${duLieu.thoiGian}</small>
        </div>
    `;

    khungChat.scrollTop = khungChat.scrollHeight;
});

socket.on("thongBao", (noiDung) => {

    const khungChat = document.getElementById("khungChat");

    khungChat.innerHTML += `
        <div class="thongBao">
            ${noiDung}
        </div>
    `;

    khungChat.scrollTop = khungChat.scrollHeight;
});