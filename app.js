// ============================================
// 📝 Registration Logic (app.js)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registration-form');
  const loading = document.getElementById('loading');

  // Toast notification
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icons = { success: '✅', error: '❌', warning: '⚠️' };
    toast.innerHTML = `<span>${icons[type] || ''}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  // Validate phone
  function isValidPhone(phone) {
    return /^[0-9]{10}$/.test(phone);
  }

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const teamName = document.getElementById('teamName').value.trim();
    const college = document.getElementById('college').value.trim();
    const year = document.getElementById('year').value;
    const department = document.getElementById('department').value.trim();
    const phone = document.getElementById('phone').value.trim();

    // Validation
    if (!teamName || !college || !year || !department || !phone) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    if (!isValidPhone(phone)) {
      showToast('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    // Show loading
    loading.classList.add('active');

    try {
      // Check for duplicate team name
      const snapshot = await db.collection('teams')
        .where('teamName', '==', teamName)
        .get();

      if (!snapshot.empty) {
        loading.classList.remove('active');
        showToast('Team name already taken! Choose another.', 'error');
        return;
      }

      // Save to Firestore
      const docRef = await db.collection('teams').add({
        teamName,
        college,
        year,
        department,
        phone,
        score: 0,
        totalQuestions: 30,
        tabSwitches: 0,
        status: 'registered',
        registeredAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      // Save team ID to session
      sessionStorage.setItem('teamId', docRef.id);
      sessionStorage.setItem('teamName', teamName);

      showToast('Registration successful! Starting quiz...', 'success');

      // Redirect to quiz after brief delay
      setTimeout(() => {
        window.location.href = 'quiz.html';
      }, 1500);

    } catch (error) {
      console.error('Registration error:', error);
      loading.classList.remove('active');
      showToast('Registration failed. Please try again.', 'error');
    }
  });

  // Phone input - numbers only
  document.getElementById('phone').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
  });

  // Animate form inputs on focus
  document.querySelectorAll('.form-group input, .form-group select').forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.style.transform = 'scale(1.01)';
    });
    input.addEventListener('blur', function() {
      this.parentElement.style.transform = 'scale(1)';
    });
  });
});
