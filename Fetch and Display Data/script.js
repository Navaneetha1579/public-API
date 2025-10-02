const userContainer = document.getElementById("user-container");
const errorMessage = document.getElementById("error-message");
const reloadBtn = document.getElementById("reload-btn");

async function fetchUsers() {
  userContainer.innerHTML = "";
  errorMessage.textContent = "";

  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Failed to fetch data. Status: " + response.status);
    }

    let users = await response.json();

    users.forEach(user => {
      let card = document.createElement("div");
      card.classList.add("user-card");
      card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Username:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}, ${user.address.zipcode}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank">${user.website}</a></p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      `;
      userContainer.appendChild(card);
    });

  } catch (error) {
    errorMessage.textContent = "⚠️ Error: " + error.message;
  }
}

// Load users initially
fetchUsers();

// Reload button event
reloadBtn.addEventListener("click", fetchUsers);
