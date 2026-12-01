const form = document.getElementById("profileForm");
const profileCard = document.getElementById("profileCard");
const message = document.getElementById("message");
const generateBtn = document.getElementById("generateBtn");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const image = document.getElementById("image").value.trim();

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    try {
        const response = await fetch("/generate-profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                bio: bio,
                image: image
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }

        const img = document.createElement("img");
        img.src = result.image;
        img.alt = "Profile picture";

        img.onerror = function() {
            img.remove();
            message.textContent = "Profile created, but the image URL could not be loaded.";
            message.style.color = "orange";
        };

        const heading = document.createElement("h3");
        heading.textContent = result.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = result.bio;

        profileCard.replaceChildren(img, heading, paragraph);

        message.textContent = "✓ Profile generated successfully!";
        message.style.color = "green";

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = "Generate Profile";
    }
});