let users = JSON.parse(localStorage.getItem("users"));

if (!users) {
    users = [
        { username: "admin", password: "123", role: "admin", creatAt: new Date().toLocaleString() }
    ];
    localStorage.setItem("users", JSON.stringify(users));
}

const tkhoan = document.getElementById("tenDangNhap");
const mkhau = document.getElementById("tenMatKhau");
const sbm = document.getElementById("loginBtn");
const msg = document.getElementById("msger");

tkhoan.addEventListener("input", () => tkhoan.style.border = "");
mkhau.addEventListener("input", () => mkhau.style.border = "");

sbm.addEventListener("click", () => {
    const u = tkhoan.value.trim();
    const p = mkhau.value;

    const users = JSON.parse(localStorage.getItem("users"));

    const user = users.find(x => x.username === u && x.password === p);

    if (user) {
        msg.innerHTML = "<i style='color: yellow;'>Đăng nhập thành công</i>";
        localStorage.setItem("daDangNhap", "true");
        localStorage.setItem("currentUser", JSON.stringify(user.username));

        if (user.role === "admin") {
            window.location.href = "trangAdmin.html"; // trang admin
        } else {
            window.location.href = "tranguser.html";  // tạo file này sau
        }
    } else {
        msg.innerHTML = "<i style='color: yellow;'>Sai tài khoản hoặc mật khẩu</i>";
        tkhoan.style.border = "0.5vmin solid red";
        mkhau.style.border = "0.5vmin solid red";
    }
});
