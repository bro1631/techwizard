// ============================================
// 🔐 Admin Dashboard Logic (admin.js)
// Real-time Leaderboard | Excel Export | QR
// ============================================

let teamsData = [];
let currentFilter = 'all';
let qrCodeInstance = null;
let unsubscribe = null;

// ── DOM Elements ────────────────────────────
const loginScreen = document.getElementById('login-screen');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('login-form');
const leaderboardBody = document.getElementById('leaderboard-body');
const activityList = document.getElementById('activity-list');

// ── Toast ───────────────────────────────────
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✅', error: '❌', warning: '⚠️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ── Login ───────────────────────────────────
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const password = document.getElementById('admin-password').value;

  if (password === ADMIN_PASSWORD) {
    loginScreen.style.display = 'none';
    dashboard.classList.add('active');
    initDashboard();
    showToast('Welcome, Proctor!', 'success');
  } else {
    showToast('Invalid password. Try again.', 'error');
    document.getElementById('admin-password').value = '';
  }
});

// ── Initialize Dashboard ────────────────────
function initDashboard() {
  startRealTimeListener();
  setupEventListeners();
  initQRCode();
}

// ── Real-time Firestore Listener ────────────
function startRealTimeListener() {
  unsubscribe = db.collection('teams')
    .orderBy('score', 'desc')
    .onSnapshot((snapshot) => {
      teamsData = [];
      snapshot.forEach((doc) => {
        teamsData.push({ id: doc.id, ...doc.data() });
      });

      // Sort: completed first by score desc, then by time asc
      teamsData.sort((a, b) => {
        if (a.status === 'completed' && b.status !== 'completed') return -1;
        if (a.status !== 'completed' && b.status === 'completed') return 1;
        if (a.score !== b.score) return b.score - a.score;
        return (a.timeSpent || 9999) - (b.timeSpent || 9999);
      });

      updateStats();
      updateLeaderboard();
      updateActivity();
    }, (error) => {
      console.error('Firestore listener error:', error);
      showToast('Error loading data. Check Firebase config.', 'error');
    });
}

// ── Update Stats ────────────────────────────
function updateStats() {
  const total = teamsData.length;
  const completed = teamsData.filter(t => t.status === 'completed');
  const active = teamsData.filter(t => t.status === 'in_progress');

  const scores = completed.map(t => t.score || 0);
  const avg = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 0;
  const top = scores.length > 0 ? Math.max(...scores) : 0;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-completed').textContent = completed.length;
  document.getElementById('stat-avg').textContent = avg;
  document.getElementById('stat-top').textContent = `${top}/30`;
  document.getElementById('stat-active').textContent = active.length;
}

// ── Update Leaderboard ──────────────────────
function updateLeaderboard() {
  let filtered = teamsData;

  if (currentFilter !== 'all') {
    filtered = teamsData.filter(t => t.status === currentFilter);
  }

  if (filtered.length === 0) {
    leaderboardBody.innerHTML = `
      <tr><td colspan="9">
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <p>No teams found for this filter.</p>
        </div>
      </td></tr>`;
    return;
  }

  leaderboardBody.innerHTML = filtered.map((team, index) => {
    const rank = index + 1;
    const rankClass = rank <= 3 ? `rank-${rank}` : 'default';
    const score = team.score || 0;
    const scoreClass = score >= 20 ? 'score-high' : score >= 10 ? 'score-mid' : 'score-low';
    const violations = team.tabSwitches || 0;
    const violClass = violations === 0 ? 'violations-0' : violations < 3 ? 'violations-warn' : 'violations-bad';

    // Format time
    let timeStr = '-';
    if (team.timeSpent) {
      const mins = Math.floor(team.timeSpent / 60);
      const secs = team.timeSpent % 60;
      timeStr = `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Status text
    const statusMap = {
      completed: 'Completed',
      in_progress: 'In Progress',
      registered: 'Registered'
    };

    return `
      <tr>
        <td><span class="rank-badge ${rankClass}">${rank}</span></td>
        <td>
          <div class="team-info">
            <span class="team-name">${escapeHtml(team.teamName || 'Unknown')}</span>
            <span class="team-college">${escapeHtml(team.college || '')}</span>
          </div>
        </td>
        <td>${escapeHtml(team.department || '-')}</td>
        <td>${escapeHtml(team.year || '-')}</td>
        <td>${escapeHtml(team.phone || '-')}</td>
        <td><span class="score-display ${scoreClass}">${score}/30</span></td>
        <td>${timeStr}</td>
        <td><span class="violations ${violClass}">${violations}</span></td>
        <td><span class="status-badge status-${team.status}">${statusMap[team.status] || team.status}</span></td>
      </tr>
    `;
  }).join('');
}

// ── Update Activity Feed ────────────────────
function updateActivity() {
  const recent = [...teamsData]
    .filter(t => t.submittedAt || t.registeredAt)
    .sort((a, b) => {
      const aTime = a.submittedAt?.toDate?.() || a.registeredAt?.toDate?.() || new Date(0);
      const bTime = b.submittedAt?.toDate?.() || b.registeredAt?.toDate?.() || new Date(0);
      return bTime - aTime;
    })
    .slice(0, 10);

  if (recent.length === 0) {
    activityList.innerHTML = `
      <div class="empty-state" style="padding: 20px;">
        <p style="font-size: 0.85rem;">No activity yet</p>
      </div>`;
    return;
  }

  activityList.innerHTML = recent.map(team => {
    const time = team.submittedAt?.toDate?.() || team.registeredAt?.toDate?.();
    const timeStr = time ? formatTime(time) : '';

    return `
      <div class="activity-item">
        <div class="activity-dot ${team.status}"></div>
        <div class="activity-info">
          <div class="activity-name">${escapeHtml(team.teamName)}</div>
          <div class="activity-time">${timeStr} • ${team.status === 'completed' ? 'Submitted' : team.status === 'in_progress' ? 'In Progress' : 'Registered'}</div>
        </div>
        ${team.status === 'completed' ? `<div class="activity-score">${team.score}/30</div>` : ''}
      </div>
    `;
  }).join('');
}

// ── Event Listeners ─────────────────────────
function setupEventListeners() {
  // Refresh
  document.getElementById('refresh-btn').addEventListener('click', () => {
    showToast('Data refreshed!', 'success');
  });

  // Export
  document.getElementById('export-btn').addEventListener('click', exportToExcel);

  // Logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    if (unsubscribe) unsubscribe();
    dashboard.classList.remove('active');
    loginScreen.style.display = '';
    document.getElementById('admin-password').value = '';
    showToast('Logged out successfully', 'success');
  });

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      updateLeaderboard();
    });
  });
}

// ── QR Code ─────────────────────────────────
function initQRCode() {
  const qrInput = document.getElementById('qr-url-input');
  const generateBtn = document.getElementById('generate-qr-btn');

  // Default URL
  qrInput.value = window.location.origin + '/index.html';

  generateBtn.addEventListener('click', () => {
    const url = qrInput.value.trim();
    if (!url) {
      showToast('Please enter a URL', 'error');
      return;
    }
    generateQR(url);
  });

  // Auto-generate with current URL
  if (qrInput.value) {
    generateQR(qrInput.value);
  }
}

function generateQR(url) {
  const qrWrapper = document.getElementById('qr-wrapper');
  const qrDisplay = document.getElementById('qr-url-display');
  const qrContainer = document.getElementById('qr-code');

  // Clear previous
  qrContainer.innerHTML = '';

  try {
    qrCodeInstance = new QRCode(qrContainer, {
      text: url,
      width: 200,
      height: 200,
      colorDark: '#1a1a2e',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });

    qrWrapper.style.display = 'inline-block';
    qrDisplay.style.display = 'block';
    qrDisplay.textContent = url;
    showToast('QR Code generated!', 'success');
  } catch (error) {
    showToast('Failed to generate QR code', 'error');
    console.error('QR Error:', error);
  }
}

// ── Excel Export ────────────────────────────
function exportToExcel() {
  if (teamsData.length === 0) {
    showToast('No data to export', 'warning');
    return;
  }

  try {
    const exportData = teamsData.map((team, index) => ({
      'Rank': index + 1,
      'Team Name': team.teamName || '',
      'College': team.college || '',
      'Department': team.department || '',
      'Year': team.year || '',
      'Phone': team.phone || '',
      'Score': `${team.score || 0}/30`,
      'Percentage': `${((team.score || 0) / 30 * 100).toFixed(1)}%`,
      'Time Spent': team.timeSpent ? `${Math.floor(team.timeSpent / 60)}m ${team.timeSpent % 60}s` : '-',
      'Tab Switches': team.tabSwitches || 0,
      'Status': team.status || '-',
      'Auto Submitted': team.autoSubmitted ? 'Yes' : 'No',
      'Submitted At': team.submittedAt?.toDate?.()?.toLocaleString() || '-'
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);

    // Column widths
    ws['!cols'] = [
      { wch: 6 }, { wch: 20 }, { wch: 25 }, { wch: 15 },
      { wch: 10 }, { wch: 15 }, { wch: 8 }, { wch: 12 },
      { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 14 }, { wch: 22 }
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'Quiz Results');

    const now = new Date();
    const filename = `Quiz_Arena_Results_${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}.xlsx`;

    XLSX.writeFile(wb, filename);
    showToast('Excel file downloaded!', 'success');
  } catch (error) {
    console.error('Export error:', error);
    showToast('Export failed. Please try again.', 'error');
  }
}

// ── Utilities ───────────────────────────────
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatTime(date) {
  const now = new Date();
  const diff = (now - date) / 1000;

  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return date.toLocaleDateString();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (unsubscribe) unsubscribe();
});
