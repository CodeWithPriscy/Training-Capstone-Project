// Dummy incidents
// Dummy incidents (only your 10 engineers with their real regions/areas)
const allIncidents = [
  { id: "e8f8c780-89a0-4be2-9e1a-7e52fae5c1d2", region: "Chennai", area: "Anna Nagar", severity: "High", status: "Pending", engineer: "Arun Kumar" },
  { id: "a3f0be72-931d-4a2c-9f6b-1e289fbeec71", region: "Chennai", area: "T.Nagar", severity: "Medium", status: "Pending", engineer: "Arun Kumar" },
  { id: "6edeedb6-c3ff-43c8-8109-78fd73d31af0", region: "Coimbatore", area: "Gandhipuram", severity: "Low", status: "Pending", engineer: "Priya Reddy" },
  { id: "f42b8143-06c9-420a-a019-dd72cf6f7a34", region: "Coimbatore", area: "Saibaba Colony", severity: "High", status: "Pending", engineer: "Priya Reddy" },
  { id: "a1d51bb9-d68d-43e7-87c9-363ee4fc5527", region: "Madurai", area: "Avaniyapuram", severity: "Medium", status: "Pending", engineer: "Karthik Sharma" },
  { id: "280a1e4e-b1ad-4718-bbfc-3fb9449d27d5", region: "Madurai", area: "Silaiman", severity: "Low", status: "Pending", engineer: "Karthik Sharma" },
  { id: "afd9c158-572b-4277-92dc-457e9fcac974", region: "Chennai", area: "Mylapore", severity: "High", status: "Pending", engineer: "Meena Iyer" },
  { id: "8e67d77c-95bf-4c78-8ac3-b22fb864c3b0", region: "Chennai", area: "Kovilambakkam", severity: "Medium", status: "Pending", engineer: "Meena Iyer" },
  { id: "80aa5b7f-7a10-4d98-9ed7-0f682a79ad69", region: "Coimbatore", area: "Racecourse", severity: "Low", status: "Pending", engineer: "Suresh Babu" },
  { id: "02ec23fe-2b66-4baa-9b7e-671b35778005", region: "Coimbatore", area: "Peelamedu", severity: "High", status: "Pending", engineer: "Suresh Babu" },
  { id: "f94447e5-723f-46ab-998a-d7649cd7e7d3", region: "Madurai", area: "Chinthamani", severity: "Medium", status: "Pending", engineer: "Anjali Menon" },
  { id: "8670f945-25bb-47fe-82ff-62274235fdbf", region: "Madurai", area: "Surya Nagar", severity: "Low", status: "Pending", engineer: "Anjali Menon" },
  { id: "123df573-1e3c-4539-841c-e9c3ec229cc1", region: "Chennai", area: "Chrompet", severity: "High", status: "Pending", engineer: "Ravi Teja" },
  { id: "1608e9dc-891f-4dc7-9bb0-114c9cd0ec19", region: "Chennai", area: "Keelkattalai", severity: "Medium", status: "Pending", engineer: "Ravi Teja" },
  { id: "6174a2c6-b855-4a9f-82e5-6b0ddb871acb", region: "Coimbatore", area: "Singanallur", severity: "Low", status: "Pending", engineer: "Divya Nair" },
  { id: "a89bb4de-3a81-4b06-8d7d-7352b7e8ae5c", region: "Coimbatore", area: "Kovaipudur", severity: "High", status: "Pending", engineer: "Divya Nair" },
  { id: "40f82d9a-e72b-40ec-be94-99d5aab2e3de", region: "Madurai", area: "Harveypatti", severity: "Medium", status: "Pending", engineer: "Vikram Singh" },
  { id: "0b6dad96-45a5-4f7c-b6d4-9ff1b6e8668b", region: "Madurai", area: "Peraiyur", severity: "High", status: "Pending", engineer: "Vikram Singh" },
  { id: "c4d0a536-88f0-4ef0-9e0d-4f39c45ecd9c", region: "Chennai", area: "Nanganallur", severity: "Low", status: "Pending", engineer: "Lakshmi Prasad" },
  { id: "7d2be863-4599-495b-90c0-e43852e78d8a", region: "Chennai", area: "Mount Road", severity: "High", status: "Pending", engineer: "Lakshmi Prasad" }
];



// Get logged engineer
const loggedEngineer = JSON.parse(localStorage.getItem("engineer"));

if (loggedEngineer) {
  document.getElementById("engName").innerText = loggedEngineer.name;
} else {
  window.location.href = "login.html";
}

// Assigned incidents
let engineerIncidents = allIncidents.filter(inc => inc.engineer === loggedEngineer.name);
let history = [];

// Show Assigned Work
function showAssigned() {
  if (engineerIncidents.length === 0) {
    document.getElementById("mainContent").innerHTML = "<h2>No assigned incidents</h2>";
    return;
  }

  let html = `
    <h2>Assigned Incidents</h2>
    <table>
      <tr>
        <th>ID</th>
        <th>Region</th>
        <th>Area</th>
        <th>Severity</th>
        <th>Status</th>
        <th>Actions</th>
        <th>Description</th>
      </tr>
  `;
  engineerIncidents.forEach((inc, index) => {
    html += `
      <tr>
        <td>${inc.id}</td>
        <td>${inc.region}</td>
        <td>${inc.area}</td>
        <td>${inc.severity}</td>
        <td id="status-${index}">${inc.status}</td>
        <td>
          <button class="action-btn accept-btn" onclick="acceptWork(${index})">Accept</button>
          <button class="action-btn complete-btn" id="complete-${index}" onclick="completeWork(${index})" disabled>Complete</button>
        </td>
        <td>
          <input type="text" id="desc-${index}" placeholder="Enter description" oninput="checkReady(${index})"/>
        </td>
      </tr>
    `;
  });
  html += `</table>`;
  document.getElementById("mainContent").innerHTML = html;
}

function acceptWork(index) {
  engineerIncidents[index].status = "In progess";
  document.getElementById(`status-${index}`).innerText = "In progress";
}

function checkReady(index) {
  let descInput = document.getElementById(`desc-${index}`);
  let completeBtn = document.getElementById(`complete-${index}`);

  if (descInput.value.trim() !== "") {
    completeBtn.disabled = false;
  } else {
    completeBtn.disabled = true;
  }
}

function completeWork(index) {
  let descInput = document.getElementById(`desc-${index}`);
  let description = descInput.value.trim();

  engineerIncidents[index].status = "Completed ✅";
  engineerIncidents[index].description = description;

  history.push(engineerIncidents[index]);
  engineerIncidents.splice(index, 1);

  alert("Incident Completed and moved to History!");
  showAssigned();
}


function showHistory() {
  if (history.length === 0) {
    document.getElementById("mainContent").innerHTML = "<h2>No completed work yet.</h2>";
    return;
  }

  let html = `
    <h2>Completed Work (History)</h2>
    <table>
      <tr>
        <th>ID</th>
        <th>Region</th>
        <th>Area</th>
        <th>Severity</th>
        <th>Status</th>
        <th>Description</th>
      </tr>
  `;
  history.forEach((inc) => {
    const isImage = /\.(jpg|jpeg|png|gif)$/i.test(inc.proof);
    html += `
      <tr>
        <td>${inc.id}</td>
        <td>${inc.region}</td>
        <td>${inc.area}</td>
        <td>${inc.severity}</td>
        <td class="tick">${inc.status}</td>
        <td>${inc.description}</td>
      </tr>
    `;
  });
  html += `</table>`;
  document.getElementById("mainContent").innerHTML = html;
}

function logout() {
  localStorage.removeItem("engineer");
  window.location.href = "login.html";
}
