
const USERS = [
  { username: "admin",   password: "admin123",   role: "admin",   name: "Admin User" },
  { username: "teacher", password: "teacher123", role: "teacher", name: "Teacher User" },
  { username: "student", password: "student123", role: "student", name: "Student User" },
];


const DASHBOARDS = {
  admin: "admin.html",
  teacher: "teacher.html",
  student: "student.html",
};

function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  if (!user) return false;
  localStorage.setItem("currentUser", JSON.stringify({ username: user.username, role: user.role, name: user.name }));
  window.location.href = DASHBOARDS[user.role]; // redirect based on role
  return true;
}

function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem("currentUser")); }
  catch { return null; }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}


function protectPage(requiredRole) {
  const user = getCurrentUser();
  if (!user) { window.location.href = "index.html"; return null; }
  if (user.role !== requiredRole) {
    alert("Access denied. Redirecting to your dashboard.");
    window.location.href = DASHBOARDS[user.role];
    return null;
  }
  document.getElementById("welcome").textContent = "Welcome, " + user.name + " (" + user.role + ")";
  return user;
}


function redirectIfLoggedIn() {
  const user = getCurrentUser();
  if (user) window.location.href = DASHBOARDS[user.role];
}
