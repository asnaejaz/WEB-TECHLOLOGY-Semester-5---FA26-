document.addEventListener('DOMContentLoaded', () => {
  async function submitAuth(formId, endpoint, fields) {
    const form = document.getElementById(formId); if (!form) return;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const body = {}; fields.forEach(field => body[field] = document.getElementById(field).value.trim());
      const message = document.getElementById('auth-message');
      try {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Authentication failed.');
        message.className = 'text-success mt-3'; message.textContent = result.message;
        window.location.href = '/';
      } catch (error) { message.className = 'text-danger mt-3'; message.textContent = error.message; }
    });
  }
  submitAuth('register-form', '/api/auth/register', ['name', 'email', 'password']);
  submitAuth('login-form', '/api/auth/login', ['email', 'password']);
});
