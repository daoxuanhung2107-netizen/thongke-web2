//lay du lieu users voi user dang nhap gan day nhat
let users = JSON.parse(localStorage.getItem("users"));
const currentUser = localStorage.getItem("currentUser");

//lay table2
const table = document.querySelector(".table2");

//ve lai bang lien tuc
let capNhatBang = () => {
    //xoa het cac o
    while (table.rows.length > 1) {
        table.deleteRow(1);
    }
    //duyet mang users
    users.forEach((user, index) => {
        const tr = document.createElement("tr");
        const tdUser = document.createElement("td");
        const tdRole = document.createElement("td");
        const tdDate = document.createElement("td");
        const tdAction = document.createElement("td");

        //lay du lieu
        tdUser.textContent = user.username;
        tdRole.textContent = user.role;
        tdDate.textContent = user.creatAt;

        //neu la account dang dang nhap
        if (user.username === currentUser) {
            tdAction.textContent = "Đang đăng nhập";
        }
        else {
            //cho nut xoa
            const btnDel = document.createElement("button");
            btnDel.textContent = "Xóa";
            btnDel.className = "btn-delete";

            tdAction.appendChild(btnDel);

            btnDel.addEventListener("click", () => {
                //xoa user dang duyet
                users.splice(index, 1);
                //luu vao storage
                localStorage.setItem("users", JSON.stringify(users))
                //ve lai bang
                capNhatBang();
            })
        }

        tr.appendChild(tdUser);
        tr.appendChild(tdRole);
        tr.appendChild(tdDate);
        tr.appendChild(tdAction);
        table.appendChild(tr);

    })
}

//goi 1 lan khi load trang
capNhatBang();

const taotaikhoan = document.getElementById("taotaikhoan");
const msg = document.getElementById("msger");


taotaikhoan.addEventListener("click", () => {
    const u = document.getElementById("tentk").value;
    const p = document.getElementById("tenmk").value;
    const r = document.getElementById("role").value;
    const d = new Date().toLocaleString();
    // console.log(u, p, r)

    if (!u || !p) {
        msg.innerHTML = "<i style='color: yellow;'>Nhập đủ tên và mật khẩu</i>"
        return;
    }

    const trungTen = users.some(x => x.username === u);
    if (trungTen) {
        msg.innerHTML = "<i style='color: yellow;'>Username đã tồn tại</i>"
        return;
    }

    users.push({ username: u, password: p, role: r, creatAt: d });
    msg.innerHTML = "<i style='color: yellow;'>Tạo tài khoản thành công</i>"

    localStorage.setItem("users", JSON.stringify(users));

    capNhatBang();
})

const dangxuat = document.getElementById("dangxuat");
dangxuat.addEventListener("click", () => {
    window.location.href = "trang1.html";
    localStorage.setItem("daDangNhap", "false");
})