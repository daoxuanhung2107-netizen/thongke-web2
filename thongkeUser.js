const rawCurrentUser = localStorage.getItem("currentUser");
let currentUser = null;

try {
  currentUser = JSON.parse(rawCurrentUser);
} catch (e) {

  currentUser = rawCurrentUser;
}

if (!currentUser) {
  alert("Bạn chưa đăng nhập!");
  window.location.href = "trang1.html";
}

//Chuẩn hoá dữ liệu currentUser
if (typeof currentUser === "string") {
  currentUser = { username: currentUser };
} else if (typeof currentUser === "object" && currentUser !== null) {
  if (!currentUser.username && currentUser.user) currentUser.username = currentUser.user;
}

//Load posts và chuẩn hoá dữ liệu cũ
const posts = JSON.parse(localStorage.getItem("posts")) || [];

const normalizePost = (p) => {
  const visibility = (p && p.visibility) ? p.visibility : "congkhai";
  return {
    ...p,
    visibility,
    likes: Array.isArray(p?.likes) ? p.likes : [],
    comments: Array.isArray(p?.comments) ? p.comments : [],
    topic: (p?.topic ?? "").toString()
  };
};

const safePosts = posts.map(normalizePost);

localStorage.setItem("posts", JSON.stringify(safePosts));

const myPosts = safePosts.filter(p => p.owner === currentUser.username);

const totalMyPosts = myPosts.length;
const publicCount = myPosts.filter(p => (p.visibility || "congkhai") === "congkhai").length;

const privateCount = myPosts.filter(p => {
  const v = (p.visibility || "congkhai").toLowerCase();
  return v === "riengtu" || v === "private";
}).length;

let myLikes = 0;
let myComments = 0;
const topicStats = {};

myPosts.forEach(p => {
  myLikes += p.likes.length;
  myComments += p.comments.length;

  const t = (p.topic || "").trim() || "(Chưa có chủ đề)";
  topicStats[t] = (topicStats[t] || 0) + 1;
});


const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
};

setText("myTotalPosts", totalMyPosts);
setText("myPublic", publicCount);
setText("myPrivate", privateCount);
setText("myLikes", myLikes);
setText("myComments", myComments);

const topicList = document.getElementById("topicStats");
if (topicList) {
  topicList.innerHTML = "";
  const topics = Object.keys(topicStats).sort((a, b) => topicStats[b] - topicStats[a]);

  if (topics.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Chưa có bài viết nào.";
    topicList.appendChild(li);
  } else {
    topics.forEach(topic => {
      const li = document.createElement("li");
      li.textContent = `${topic}: ${topicStats[topic]} bài`;
      topicList.appendChild(li);
    });
  }
}
