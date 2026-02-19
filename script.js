async function getProfile() {
    const username = document.getElementById("username").value.trim();
    const profileCard = document.getElementById("profileCard");

    if (username === "") {
        alert("Please enter a username!");
        return;
    }

    profileCard.innerHTML = "Loading...";

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);

        const data = await response.json();

        // If user not found
        if (response.status === 404) {
            profileCard.innerHTML = `
                <p style="color:red;">❌ User not found!</p>
            `;
            return;
        }

        // If rate limit exceeded
        if (response.status === 403) {
            profileCard.innerHTML = `
                <p style="color:red;">
                ⚠ API rate limit exceeded.<br>
                Try again after some time.
                </p>
            `;
            return;
        }

        profileCard.innerHTML = `
            <div class="profile-card">
                <img src="${data.avatar_url}" alt="Avatar">
                <h2>${data.name || data.login}</h2>
                <p>${data.bio || "No bio available"}</p>
                <p>📍 ${data.location || "Not specified"}</p>
                <p>📦 Public Repos: ${data.public_repos}</p>
                <p>👥 Followers: ${data.followers}</p>
                <p>➡ Following: ${data.following}</p>
                <a href="${data.html_url}" target="_blank">View Profile</a>
            </div>
        `;

    } catch (error) {
        profileCard.innerHTML = `
            <p style="color:red;">⚠ Something went wrong. Check internet connection.</p>
        `;
    }
}
