const signedUpUser = JSON.parse(localStorage.getItem("obj"));

if (!signedUpUser) {
    window.location.replace("../login/index.html");
}

const userName = document.getElementById("userName");
const totalPosts = document.getElementById("totalPosts");
const postContainer = document.getElementById("postContainer");

userName.innerText = `${signedUpUser.firstName} ${signedUpUser.lastName}`;

function loadUserPosts() {
    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const userPosts = posts.filter(post => post.user === signedUpUser.firstName);

    totalPosts.innerText = userPosts.length;

    postContainer.innerHTML = "";

    userPosts.forEach((post) => {
        const div = document.createElement("div");
        div.className = "border p-4 rounded-lg bg-white shadow";

        div.innerHTML = `
            <p class="font-bold">${post.user} 
                <span class="text-gray-500 text-sm">${post.date}</span>
            </p>

            ${post.content ? `<p class="mt-2 text-gray-700">${post.content}</p>` : ""}

            ${post.image ?
                `<img src="${post.image}" class="mt-3 max-h-64 w-full object-cover rounded-lg shadow">`
                : ""
            }

            <p class="mt-3 text-gray-700 font-semibold">❤️ ${post.likes} Likes</p>
        `;

        postContainer.appendChild(div);
    });
}

loadUserPosts();

function goHome() {
    window.location.replace("../index.html");
}
