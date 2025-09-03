// ===== Overlay Sliding =====
const container = document.getElementById("container");
const sgninButton = document.getElementById("sgnin");
const sgnupButton = document.getElementById("sgnup");

sgninButton.addEventListener("click", () => {
  container.classList.remove("right-panel-active");  // show Engineer
});

sgnupButton.addEventListener("click", () => {
  container.classList.add("right-panel-active");  // show Admin
});

// =================== Hardcoded Engineers ===================
const engineers = [
  { id: 1, name: "Arun Kumar", region: "Chennai", areas: "T.Nagar,Anna Nagar,Porur", email: "arun.kumar@example.com", password: "ak123" },
  { id: 2, name: "Priya Reddy", region: "Coimbatore", areas: "Gandhipuram,R.S.Puram,Saibaba Colony", email: "priya.reddy@example.com", password: "pr123" },
  { id: 3, name: "Karthik Sharma", region: "Madurai", areas: "Avaniyapuram,Silaiman,Manthikulam", email: "karthik.sharma@example.com", password: "ks123" },
  { id: 4, name: "Meena Iyer", region: "Chennai", areas: "Mylapore,Nanmangalam,Kovilambakkam", email: "meena.iyer@example.com", password: "mi123" },
  { id: 5, name: "Suresh Babu", region: "Coimbatore", areas: "Peelamedu,Racecourse,Avinashi Road", email: "suresh.babu@example.com", password: "sb123" },
  { id: 6, name: "Anjali Menon", region: "Madurai", areas: "Thuvariman,Surya Nagar,Chinthamani", email: "anjali.menon@example.com", password: "am123" },
  { id: 7, name: "Ravi Teja", region: "Chennai", areas: "Medavakkam,Chrompet,Keelkattalai", email: "ravi.teja@example.com", password: "rt123" },
  { id: 8, name: "Divya Nair", region: "Coimbatore", areas: "Singanallur,Ettimadai,Kovaipudur", email: "divya.nair@example.com", password: "dn123" },
  { id: 9, name: "Vikram Singh", region: "Madurai", areas: "Harveypatti,Peraiyur,Achampattu", email: "vikram.singh@example.com", password: "vs123" },
  { id: 10, name: "Lakshmi Prasad", region: "Chennai", areas: "Madipakkam,Nanganallur,Mount Road", email: "lakshmi.prasad@example.com", password: "lp123" }
];

// =================== Engineer Login ===================
document.getElementById("engineerLoginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("engEmail").value;
  const password = document.getElementById("engPassword").value;

  const engineer = engineers.find(e => e.email === email && e.password === password);

  if (engineer) {
    localStorage.setItem("engineer", JSON.stringify(engineer));
    window.location.href = "engineer.html";
  } else {
    alert("Invalid engineer credentials ❌");
  }
});

// =================== Admin Login ===================
document.getElementById("adminLoginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("adminUsername").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  // Hardcoded admin account
  if ((username === "admin" || username === "admin@example.com") && password === "admin123") {
  localStorage.setItem("admin", JSON.stringify({ username }));
window.location.href = "http://localhost:3000/"; // Navigates to React Dashboard page
} else {
  alert("Admin - Invalid credentials ❌");
}
});


// =================== Reset Password ===================
function openPopup() {
  document.getElementById("resetPopup").style.display = "flex";
}

function closePopup() {
  document.getElementById("resetPopup").style.display = "none";
}

function resetPassword() {
  const resetEmail = document.getElementById("resetEmail").value;
  const newPass = document.getElementById("newPass").value;
  const msg = document.getElementById("resetMessage");

  let engineer = engineers.find(e => e.email === resetEmail);

  if (engineer) { 
    engineer.password = newPass; // ✅ update password
    msg.innerText = "Password reset successfully ✅";
    msg.style.color = "green";
  } else {
    msg.innerText = "Engineer not found ❌";
    msg.style.color = "red";
  }
}

// Forgot Password (fix)
document.getElementById("forgotLink").addEventListener("click", function (e) {
  e.preventDefault();  // stop button refresh
  document.getElementById("resetPopup").style.display = "flex"; // show popup
});

