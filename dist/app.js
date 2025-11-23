const welcomeUser = document.getElementById("welcomeUser");
const signedUpUser = JSON.parse(localStorage.getItem("obj"));



if (!signedUpUser) {
    window.location.replace("login/index.html");
} else {
    const p = document.createElement("p");
    p.className = "text-gray-700 font-medium";
    p.innerText = `Welcome, ${signedUpUser.firstName} ${signedUpUser.lastName}`;
    welcomeUser.appendChild(p);
}

const postContent = document.getElementById("postContent");
const postImage = document.getElementById("postImage");
const postContainer = document.getElementById("postContainer");
const searchPost = document.getElementById("searchPost");
const filterPosts = document.getElementById("filterPosts");

window.addPost = () => {
    const content = postContent.value;
    const imageUrl = postImage.value;

    if (!content && !imageUrl) return alert("Please enter content or image URL");

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.unshift({
        user: signedUpUser.firstName,
        content: content,
        image: imageUrl,
        date: new Date().toLocaleString(),
        likes: 0,
        likedBy: []
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    postContent.value = "ABc";
    postImage.value = "";

    displayPosts();
};

window.sortNewest = () => {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts(searchPost?.value);
};

window.sortOldest = () => {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.sort((a, b) => new Date(a.date) - new Date(b.date));
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts(searchPost?.value);
};

window.sortMostLiked = () => {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.sort((a, b) => b.likes - a.likes);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts(searchPost?.value);
};

window.editPost = (index) => {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    const post = posts[index];

    postContent.value = post.content;
    postImage.value = post.image;

    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
};

window.deletePost = (index) => {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
};

window.toggleLike = (index) => {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    const post = posts[index];

    if (!post.likedBy) post.likedBy = [];

    if (post.likedBy.includes(signedUpUser.firstName)) {
        post.likes -= 1;
        post.likedBy = post.likedBy.filter(u => u !== signedUpUser.firstName);
    } else {
        post.likes += 1;
        post.likedBy.push(signedUpUser.firstName);
    }

    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts(searchPost?.value);
};

function displayPosts(searchValue = "") {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts = posts.map(post => {
        if (!post.likedBy) post.likedBy = [];
        if (!post.likes) post.likes = post.likedBy.length;
        return post;
    });

    postContainer.innerHTML = "";

    posts.forEach((post, index) => {
        if (searchValue && !post.content.toLowerCase().includes(searchValue.toLowerCase())) return;

        const div = document.createElement("div");
        div.className = "border p-3 rounded bg-gray-50 shadow mb-4 relative";

        div.innerHTML = `
            ${post.user === signedUpUser.firstName ? `
            <div class="absolute top-2 right-2">
                <button onclick="toggleMenu(${index})" class="px-2 py-1 rounded hover:bg-gray-200">⋮</button>
                <div id="menu-${index}" class="origin-top-right absolute right-0 mt-2 w-28 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden z-50">
                    <div class="py-1">
                        <button onclick="editPost(${index})" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Edit</button>
                        <button onclick="deletePost(${index})" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Delete</button>
                    </div>
                </div>
            </div>` : ''}

            <p class="font-bold">${post.user} <span class="text-gray-500 text-sm">${post.date}</span></p>
            ${post.content ? `<p class="mt-1">${post.content}</p>` : ""}
            ${post.image ? `<img src="${post.image}" class="mt-2 max-h-64 w-full object-contain rounded">` : ""}

            <!-- Like section -->
            <div class="mt-2 flex items-center gap-1 cursor-pointer select-none" onclick="toggleLike(${index})">
                <svg class="w-6 h-6 ${post.likedBy.includes(signedUpUser.firstName) ? 'text-red-500 fill-current' : 'text-gray-400'}"
                     xmlns="http://www.w3.org/2000/svg"
                     fill="${post.likedBy.includes(signedUpUser.firstName) ? 'currentColor' : 'none'}"
                     viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.682l-7.682-7.682a4.5 4.5 0 010-6.364z"/>
                </svg>
                <span class="text-gray-700 font-medium">${post.likes}</span>
            </div>
        `;

        postContainer.appendChild(div);
    });

    localStorage.setItem("posts", JSON.stringify(posts));
}

window.toggleMenu = (index) => {
    const menu = document.getElementById(`menu-${index}`);
    if (menu.classList.contains("hidden")) {
        document.querySelectorAll('[id^="menu-"]').forEach(m => m.classList.add("hidden"));
        menu.classList.remove("hidden");
    } else {
        menu.classList.add("hidden");
    }
};

document.addEventListener("click", (e) => {
    if (!e.target.closest('[id^="menu-"]') && !e.target.closest('button')) {
        document.querySelectorAll('[id^="menu-"]').forEach(m => m.classList.add("hidden"));
    }
});

searchPost?.addEventListener("input", () => displayPosts(searchPost.value));

window.logout = () => {
    window.location.replace("login/index.html");
};

filterPosts?.addEventListener("change", () => {
    if (filterPosts.value === "newest") sortNewest();
    if (filterPosts.value === "oldest") sortOldest();
    if (filterPosts.value === "liked") sortMostLiked();
});

displayPosts();
