const tkhoan = document.getElementById("tenDangKy");
const mkhau = document.getElementById("tenMatKhau");
const sbm = document.getElementById("dkyBtn");
const msg = document.getElementById("msger");
console.log(tkhoan, mkhau, sbm, msg);

sbm.addEventListener("click", () => {
    const u = tkhoan.value.trim();
    const p = mkhau.value;

    if (!u || !p) {
        msg.innerHTML = "<i style='color: yellow;'>Nhập đủ tài khoản và mật khẩu &nbsp &nbsp</i>"
        return;
    }

    const users = JSON.parse(localStorage.getItem("users"));

    const trungTen = users.some(x => x.username === u);
    if (trungTen) {
        msg.innerHTML = "<i style='color: yellow;'>Username đã tồn tại &nbsp &nbsp</i>";
        return;
    }


    users.push({ username: u, password: p, role: "guess", creatAt: new Date().toLocaleString() });
    localStorage.setItem("users", JSON.stringify(users));

    msg.innerHTML = "<i style='color: yellow;'>Đăng ký thành công &nbsp &nbsp</i>"
})