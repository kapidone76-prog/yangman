/**
 * auth.js — Authentication & Session Management
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Auth = (() => {
  const SESSION_KEY = 'yangman_session';

  // ── Session ───────────────────────────────────────────────
  function getSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY)) || null;
    } catch { return null; }
  }

  function setSession(user) {
    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      branch_id: user.branch_id,
      avatar: user.avatar,
      phone: user.phone,
      loginTime: new Date().toISOString(),
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function isLoggedIn() {
    return getSession() !== null;
  }

  function currentUser() {
    return getSession();
  }

  function hasRole(role) {
    const s = getSession();
    return s && s.role === role;
  }

  function hasPermission(permission) {
    const s = getSession();
    if (!s) return false;
    if (s.role === 'admin') return true;
    const rolePerms = {
      staff:   ['orders','inventory','production','view_products'],
      cashier: ['pos','sales','receipts','view_products'],
      client:  ['browse','order','track','profile'],
    };
    return (rolePerms[s.role] || []).includes(permission);
  }

  // ── Login ─────────────────────────────────────────────────
  function login(email, password) {
    const user = DB.users.findByEmail(email);
    if (!user) return { success: false, message: 'No account found with that email address.' };
    if (user.password !== password) return { success: false, message: 'Incorrect password. Please try again.' };
    if (user.status !== 'active') return { success: false, message: 'Your account has been deactivated. Contact admin.' };

    const session = setSession(user);
    DB.auditLogs.log(user.id, user.name, 'LOGIN', 'Auth', `${user.name} logged in`);
    return { success: true, user: session };
  }

  // ── Register ──────────────────────────────────────────────
  function register(data) {
    const { name, email, password, phone, role = 'client' } = data;

    if (!name || !email || !password) return { success: false, message: 'Please fill in all required fields.' };
    if (password.length < 6) return { success: false, message: 'Password must be at least 6 characters.' };

    const existing = DB.users.findByEmail(email);
    if (existing) return { success: false, message: 'An account with this email already exists.' };

    // Only allow client self-registration; admin/staff/cashier created by admin
    const allowedRoles = ['client'];
    const finalRole = allowedRoles.includes(role) ? role : 'client';

    const user = DB.users.create({ name, email, password, phone: phone || '', role: finalRole, branch_id: null, status: 'active', avatar: null });
    DB.auditLogs.log(user.id, user.name, 'REGISTER', 'Auth', `New account registered: ${email}`);
    return { success: true, user };
  }

  // ── Logout ────────────────────────────────────────────────
  function logout() {
    const s = getSession();
    if (s) DB.auditLogs.log(s.id, s.name, 'LOGOUT', 'Auth', `${s.name} logged out`);
    clearSession();
  }

  // ── Password Reset (simulated) ────────────────────────────
  function requestPasswordReset(email) {
    const user = DB.users.findByEmail(email);
    if (!user) return { success: false, message: 'No account found with that email.' };
    // In production: send email with token. Here we simulate.
    const token = Math.random().toString(36).substring(2, 10).toUpperCase();
    localStorage.setItem('yangman_reset_' + email, JSON.stringify({ token, expires: Date.now() + 3600000 }));
    return { success: true, message: `Password reset code: ${token} (demo only — check console)`, token };
  }

  function resetPassword(email, token, newPassword) {
    const stored = JSON.parse(localStorage.getItem('yangman_reset_' + email) || 'null');
    if (!stored) return { success: false, message: 'No reset request found.' };
    if (stored.token !== token) return { success: false, message: 'Invalid reset code.' };
    if (Date.now() > stored.expires) return { success: false, message: 'Reset code has expired.' };
    if (newPassword.length < 6) return { success: false, message: 'Password must be at least 6 characters.' };

    const user = DB.users.findByEmail(email);
    if (!user) return { success: false, message: 'User not found.' };

    DB.users.update(user.id, { password: newPassword });
    localStorage.removeItem('yangman_reset_' + email);
    return { success: true, message: 'Password reset successfully. You can now log in.' };
  }

  // ── Change Password ───────────────────────────────────────
  function changePassword(userId, currentPassword, newPassword) {
    const user = DB.findById('users', userId);
    if (!user) return { success: false, message: 'User not found.' };
    if (user.password !== currentPassword) return { success: false, message: 'Current password is incorrect.' };
    if (newPassword.length < 6) return { success: false, message: 'New password must be at least 6 characters.' };
    DB.users.update(userId, { password: newPassword });
    return { success: true, message: 'Password changed successfully.' };
  }

  // ── Update Profile ────────────────────────────────────────
  function updateProfile(userId, data) {
    const updated = DB.users.update(userId, data);
    if (updated) {
      const session = getSession();
      if (session && session.id === userId) {
        setSession({ ...session, ...data });
      }
    }
    return updated;
  }

  return {
    login, register, logout,
    requestPasswordReset, resetPassword, changePassword,
    updateProfile,
    getSession, isLoggedIn, currentUser, hasRole, hasPermission,
  };
})();
