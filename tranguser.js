//đăng xuất
const dangxuat = document.getElementById("dangxuat");
dangxuat.addEventListener("click", () => {
    window.location.href = "trang1.html";
    localStorage.setItem("daDangNhap", "false");
});


//kiểm tra đăng nhập
const rawCurrentUser = localStorage.getItem("currentUser");
let currentUser = null;

try {
    currentUser = JSON.parse(rawCurrentUser);
} catch (e) {
    currentUser = rawCurrentUser;
}

if (typeof currentUser === "string") {
    currentUser = { username: currentUser };
} else if (currentUser && typeof currentUser === "object") {
    if (!currentUser.username && currentUser.user) currentUser.username = currentUser.user;
}

if (!currentUser) {
    alert("Bạn chưa đăng nhập!");
    window.location.href = "trang1.html";
}

const tieudeEl = document.getElementById("tieude");
const chudeEl = document.getElementById("chude");
const motaEl = document.getElementById("mota");
const statusEl = document.getElementById("status");
const contentEl = document.getElementById("content");

const btnLuu = document.getElementById("luunoidung");
const btnLamMoi = document.getElementById("lammoi");
const table2 = document.querySelector(".table2");


// Load posts và chuẩn hoá dữ liệu cũ
let posts = JSON.parse(localStorage.getItem("posts")) || [];
posts = posts.map(p => ({
    ...p,
    visibility: p.visibility || "congkhai",
    likes: Array.isArray(p.likes) ? p.likes : [],
    comments: Array.isArray(p.comments) ? p.comments : []
}));

localStorage.setItem("posts", JSON.stringify(posts));

let idDangSua = null;

const savePosts = () => {
    localStorage.setItem("posts", JSON.stringify(posts));
};

const resetForm = () => {
    idDangSua = null;
    tieudeEl.value = "";
    chudeEl.value = "";
    motaEl.value = "";
    statusEl.value = "congkhai";
    contentEl.value = "";
};
btnLamMoi.addEventListener("click", resetForm);


//thêm và sửa bài
btnLuu.addEventListener("click", () => {
    const title = tieudeEl.value.trim();
    const topic = chudeEl.value.trim();
    const shortDesc = motaEl.value.trim();
    const content = contentEl.value.trim();
    const visibility = statusEl.value;

    if (!title || !topic || !shortDesc || !content) {
        alert("Vui lòng nhập đủ nội dung");
        return;
    }

    if (idDangSua === null) {
        const newPost = {
            id: Date.now(),
            owner: currentUser.username,
            title,
            topic,
            shortDesc,
            content,
            visibility,
            creatAt: new Date().toLocaleString(),
            likes: [],
            comments: []
        };

        posts.push(newPost);

    } else {
        //chỉnh sửa bài
        const index = posts.findIndex(p => p.id === idDangSua);
        if (index === -1) return;

        const old = posts[index];

        //quyền sửa bài
        if (old.owner !== currentUser.username) {
            alert("Không có quyền sửa!");
            return;
        }

        posts[index] = {
            ...old,
            title,
            topic,
            shortDesc,
            content,
            visibility
        };
    }

    savePosts();
    resetForm();
    renderPosts();
});


//hiển thị bài viết
let renderPosts = () => {
    table2.innerHTML = "";

    if (posts.length === 0) {
        table2.innerHTML = `<tr><td>Chưa có bài viết nào.</td></tr>`;
        return;
    }

    posts.forEach((p) => {

        //chỉ hiện bài công khai và bài của mình
        if (p.owner !== currentUser.username && p.visibility !== "congkhai") return;

        const trangThaiText = p.visibility === "congkhai" ? "Công khai" : "Riêng tư";

        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.innerHTML = `
            <h3>${p.title}</h3>
            <p>${p.shortDesc}</p>
            <span>Chủ đề: ${p.topic}</span><br>
            <span>${p.creatAt}</span><br>
            <span>${trangThaiText}</span><br>

            <!-- LIKE -->
            <span class="likeBtn" data-id="${p.id}" 
                style="cursor:pointer; color:red; font-size:18px;">
                ❤️ ${(Array.isArray(p.likes) ? p.likes.length : 0)}
            </span>

            <!-- COMMENT -->
            <span class="cmtBtn" data-id="${p.id}" 
                style="cursor:pointer; margin-left:10px; font-size:18px;">
                💬 ${(Array.isArray(p.comments) ? p.comments.length : 0)}
            </span>

            <br>
        `;
        td.classList.add("suainner");

        //xem chi tiết
        const btnDetail = document.createElement("button");
        btnDetail.textContent = "Xem chi tiết";
        btnDetail.classList.add("suaBtnInner");
        btnDetail.onclick = () => {
            let binhluan = "=== Bình luận ===\n";

            if (!Array.isArray(p.comments) || p.comments.length === 0) {
                binhluan += "Chưa có bình luận nào.\n";
            } else {
                (p.comments || []).forEach(c => {
                    binhluan += `• ${c.user} (${c.time}): ${c.text}\n`;
                });
            }

            alert(
                `Tiêu đề: ${p.title}
Chủ đề: ${p.topic}
Trạng thái: ${trangThaiText}

${p.content}

${binhluan}`
            );
        };
        td.appendChild(btnDetail);


        //sửa và xóa (nếu là bài của mình)
        if (p.owner === currentUser.username) {
            const btnEdit = document.createElement("button");
            btnEdit.textContent = "Sửa";
            btnEdit.classList.add("suaBtnInner");
            btnEdit.style.marginLeft = "10px";
            btnEdit.onclick = () => {
                idDangSua = p.id;
                tieudeEl.value = p.title;
                chudeEl.value = p.topic;
                motaEl.value = p.shortDesc;
                statusEl.value = p.visibility;
                contentEl.value = p.content;

                window.scrollTo({ top: 0, behavior: "smooth" });
            };
            td.appendChild(btnEdit);

            const btnDelete = document.createElement("button");
            btnDelete.textContent = "Xóa";
            btnDelete.classList.add("suaBtnInner");
            btnDelete.style.marginLeft = "10px";
            btnDelete.onclick = () => {
                if (confirm("Bạn chắc muốn xóa?")) {
                    posts = posts.filter(post => post.id !== p.id);
                    savePosts();
                    renderPosts();
                }
            };
            td.appendChild(btnDelete);
        }


        //like bài
        const likeBtn = td.querySelector(".likeBtn");
        likeBtn.onclick = () => {

            if (p.owner === currentUser.username) {
                alert("Bạn không thể tự like bài của mình!");
                return;
            }

            const index = p.likes.indexOf(currentUser.username);

            if (index === -1) p.likes.push(currentUser.username);
            else p.likes.splice(index, 1);

            savePosts();
            renderPosts();
        };


        //bình luận bài
        const cmtBtn = td.querySelector(".cmtBtn");
        cmtBtn.onclick = () => {
            const text = prompt("Nhập bình luận:");

            if (!text || text.trim() === "") return;

            p.comments = Array.isArray(p.comments) ? p.comments : [];

            p.comments.push({
                user: currentUser.username,
                text: text.trim(),
                time: new Date().toLocaleString()
            });

            savePosts();
            renderPosts();
        };


        tr.appendChild(td);
        table2.appendChild(tr);
    });
};

renderPosts();
