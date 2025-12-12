const users = JSON.parse(localStorage.getItem("users")) || [];
const posts = JSON.parse(localStorage.getItem("posts")) || [];

const totalUsers = users.length;
const totalPosts = posts.length;
const publicPosts = posts.filter(p => p.visibility === "congkhai").length;

let totalLikes = 0;
let totalComments = 0;

posts.forEach(p => {
    totalLikes += p.likes.length;
    totalComments += p.comments.length;
});

// Gán ra HTML
document.getElementById("totalUsers").textContent = totalUsers;
document.getElementById("totalPosts").textContent = totalPosts;
document.getElementById("publicPosts").textContent = publicPosts;
document.getElementById("totalLikes").textContent = totalLikes;
document.getElementById("totalComments").textContent = totalComments;
