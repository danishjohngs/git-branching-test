const userEmailEl = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");
const statsContainer = document.getElementById("statsContainer");
const activityList = document.getElementById("activityList");
const refreshBtn = document.getElementById("refreshBtn");

function checkAuth() {
  const token = localStorage.getItem("auth_token");
  if (!token) {
    window.location.href = "/login.html";
    return null;
  }
  return token;
}

async function fetchDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { name: "Alex", email: "user@example.com" },
        stats: [
          { label: "Active Projects", value: Math.floor(Math.random() * 12) + 1 },
          { label: "Pending Tasks", value: Math.floor(Math.random() * 25) + 3 },
          { label: "Completion Rate", value: `${Math.floor(Math.random() * 30) + 70}%` },
        ],
        recentActivity: [
          "Updated profile settings",
          "Completed quarterly report",
          "Invited a new team member",
          "Exported analytics CSV",
        ],
      });
    }, 500);
  });
}

function renderStats(stats) {
  if (!statsContainer) return;
  statsContainer.innerHTML = stats
    .map(
      (item) => `
      <div class="stat-card">
        <h3>${item.value}</h3>
        <p>${item.label}</p>
      </div>
    `
    )
    .join("");
}

function renderActivity(items) {
  if (!activityList) return;
  activityList.innerHTML = items
    .map((activity) => `<li>${activity}</li>`)
    .join("");
}

async function initDashboard() {
  const token = checkAuth();
  if (!token) return;

  if (refreshBtn) refreshBtn.disabled = true;

  try {
    const data = await fetchDashboardData();
    if (userEmailEl) userEmailEl.textContent = data.user.email;
    renderStats(data.stats);
    renderActivity(data.recentActivity);
  } catch (error) {
    console.error("Failed to load dashboard:", error);
  } finally {
    if (refreshBtn) refreshBtn.disabled = false;
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("auth_token");
    window.location.href = "/login.html";
  });
}

if (refreshBtn) {
  refreshBtn.addEventListener("click", initDashboard);
}

document.addEventListener("DOMContentLoaded", initDashboard);
