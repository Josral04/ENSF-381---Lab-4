
const API_BASE_URL = "https://69a220f2be843d692bd0d848.mockapi.io/users_api";

const userGrid = document.getElementById("userGrid");
const viewToggleBtn = document.getElementById("viewToggleBtn");
const deleteIdInput = document.getElementById("deleteIdInput");
const deleteBtn = document.getElementById("deleteBtn");
const sortByGroupBtn = document.getElementById("sortByGroupBtn");
const sortByIdBtn = document.getElementById("sortByIdBtn");

let users = [];

function render(arr) {
  let html = "";

  arr.forEach(user => {
    
    const firstName = user.first_name ? user.first_name : "";
    const group = user.user_group !== undefined && user.user_group !== null ? user.user_group : "";
    const id = user.id ? user.id : "";

    html += `<article class="user-card">
      <h3>${firstName}</h3>
      <p>first_name: ${firstName}</p>
      <p>user_group: ${group}</p>
      <p>id: ${id}</p>
    </article>`;
  });

  userGrid.innerHTML = html;
}

async function retrieveData() {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        console.error("Error fetching users. Status:", response.status);
        return;
      }
      const data = await response.json();
      users = data;

      console.log(users);
  
      render(users);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
retrieveData();

viewToggleBtn.addEventListener("click", function () {
  if (userGrid.classList.contains("grid-view")) {
    userGrid.classList.remove("grid-view");
    userGrid.classList.add("list-view");
  } else if (userGrid.classList.contains("list-view")) {
    userGrid.classList.remove("list-view");
    userGrid.classList.add("grid-view");
  }
});

sortByGroupBtn.addEventListener("click", function () {
  users.sort(function (a, b) {
    return Number(a.user_group) - Number(b.user_group);
  });
  render(users);
});

sortByIdBtn.addEventListener("click", function () {
  users.sort(function (a, b) {
    return Number(a.id) - Number(b.id);
  });
  render(users);
});

deleteBtn.addEventListener("click", async function () {
  const idToDelete = deleteIdInput.value;

  if (!idToDelete) {
    console.error("Invalid ID.");
    return;
  }

  try {
    const deleteUrl = API_BASE_URL + "/" + idToDelete;

    const response = await fetch(deleteUrl, { method: "DELETE" });

    if (!response.ok) {
      console.error("Deletion request failed.");
      return;
    }

    const index = users.findIndex(function (u) {
      return String(u.id) === String(idToDelete);
    });

    if (index === -1) {
      console.error("No matching user exists.");
      return;
    }
    users.splice(index, 1);
    render(users);
  } catch (error) {
    console.error("Deletion request failed:", error);
  }
});