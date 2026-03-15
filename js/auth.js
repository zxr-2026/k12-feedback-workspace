(function () {
  'use strict';

  var API_BASE = '/api';

  function showToast(msg) {
    var toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__fb_toast_timer__);
    window.__fb_toast_timer__ = setTimeout(function () {
      toast.classList.remove('show');
    }, 1600);
  }

  async function api(path, options) {
    var resp = await fetch(API_BASE + path, Object.assign({
      method: 'GET',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' }
    }, options || {}));

    var data = {};
    try { data = await resp.json(); } catch (_) { data = {}; }

    if (!resp.ok) {
      var err = new Error(data.message || '请求失败');
      err.status = resp.status;
      throw err;
    }
    return data;
  }

  async function getSession() {
    try {
      var data = await api('/me');
      return data.user || null;
    } catch (_) {
      return null;
    }
  }

  function isPasswordValid(pwd) {
    return typeof pwd === 'string' && pwd.length >= 6 && pwd.length <= 20;
  }

  async function requireLogin(loginPath) {
    var user = await getSession();
    if (!user) {
      window.location.href = loginPath || './login.html';
      return null;
    }
    return user;
  }

  async function logout(loginPath) {
    try { await api('/logout', { method: 'POST' }); } catch (_) {}
    window.location.href = loginPath || './login.html';
  }

  async function routeToTool() {
    var user = await getSession();
    window.location.href = user ? './feedback.html' : './login.html';
  }

  function setupIndexPage() {
    var enterBtn = document.getElementById('enterFeedbackBtn');
    if (!enterBtn) return;
    enterBtn.addEventListener('click', function () {
      routeToTool();
    });
  }

  function setupLoginPage() {
    var form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var account = String((document.getElementById('loginAccount') || {}).value || '').trim();
      var pwd = String((document.getElementById('loginPassword') || {}).value || '').trim();

      if (!account || !pwd) {
        showToast('请填写账号和密码');
        return;
      }

      try {
        await api('/login', {
          method: 'POST',
          body: JSON.stringify({ account: account, password: pwd })
        });
        showToast('登录成功，正在进入反馈工具');
        setTimeout(function () { window.location.href = './feedback.html'; }, 450);
      } catch (err) {
        showToast(err.message || '登录失败');
      }
    });
  }

  function setupRegisterPage() {
    var form = document.getElementById('registerForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      var account = String((document.getElementById('regAccount') || {}).value || '').trim();
      var pwd = String((document.getElementById('regPassword') || {}).value || '').trim();
      var confirmPwd = String((document.getElementById('regConfirmPassword') || {}).value || '').trim();

      if (!account) {
        showToast('请输入账号');
        return;
      }
      if (!isPasswordValid(pwd)) {
        showToast('密码长度需为6-20位');
        return;
      }
      if (pwd !== confirmPwd) {
        showToast('两次密码不一致');
        return;
      }

      try {
        await api('/register', {
          method: 'POST',
          body: JSON.stringify({ account: account, password: pwd, confirmPassword: confirmPwd })
        });
        showToast('注册成功，请登录');
        setTimeout(function () { window.location.href = './login.html'; }, 500);
      } catch (err) {
        showToast(err.message || '注册失败');
      }
    });
  }

  function setupFeedbackPage() {
    var accountEl = document.getElementById('currentAccount');
    var logoutBtn = document.getElementById('logoutBtn');
    if (!accountEl && !logoutBtn) return;

    requireLogin('./login.html').then(function (user) {
      if (!user) return;
      if (accountEl) accountEl.textContent = user.account || '教师';
    });

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        logout('./login.html');
      });
    }
  }

  window.Auth = {
    api: api,
    getSession: getSession,
    requireLogin: requireLogin,
    logout: logout,
    routeToTool: routeToTool
  };

  document.addEventListener('DOMContentLoaded', function () {
    setupIndexPage();
    setupLoginPage();
    setupRegisterPage();
    setupFeedbackPage();
  });
})();
