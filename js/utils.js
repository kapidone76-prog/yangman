/**
 * utils.js — Utility functions
 * Yangman Online Ordering & Shirt Canvasing with Inventory Management
 */

const Utils = (() => {

  // ── Formatting ────────────────────────────────────────────
  function formatCurrency(amount, symbol = '₱') {
    return `${symbol}${Number(amount || 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function formatDate(dateStr, options = {}) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-PH', {
      year: 'numeric', month: 'short', day: 'numeric',
      ...options
    });
  }

  function formatDateTime(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleString('en-PH', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  function timeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1)  return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24)  return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7)  return `${days}d ago`;
    return formatDate(dateStr);
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString('en-PH');
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function titleCase(str) {
    return (str || '').replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());
  }

  function truncate(str, len = 40) {
    if (!str) return '';
    return str.length > len ? str.slice(0, len) + '…' : str;
  }

  function initials(name) {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  // ── Validation ────────────────────────────────────────────
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /^(09|\+639)\d{9}$/.test(phone.replace(/\s/g, ''));
  }

  function isEmpty(val) {
    return val === null || val === undefined || val === '' || (Array.isArray(val) && val.length === 0);
  }

  function validateForm(fields) {
    const errors = {};
    fields.forEach(({ name, value, rules }) => {
      for (const rule of rules) {
        if (rule === 'required' && isEmpty(value)) {
          errors[name] = 'This field is required.'; break;
        }
        if (rule === 'email' && value && !isValidEmail(value)) {
          errors[name] = 'Enter a valid email address.'; break;
        }
        if (rule === 'phone' && value && !isValidPhone(value)) {
          errors[name] = 'Enter a valid PH phone number.'; break;
        }
        if (typeof rule === 'object' && rule.min && value && value.length < rule.min) {
          errors[name] = `Minimum ${rule.min} characters required.`; break;
        }
        if (typeof rule === 'object' && rule.max && value && value.length > rule.max) {
          errors[name] = `Maximum ${rule.max} characters allowed.`; break;
        }
        if (typeof rule === 'object' && rule.match && value !== rule.match) {
          errors[name] = rule.message || 'Values do not match.'; break;
        }
      }
    });
    return errors;
  }

  // ── DOM Helpers ───────────────────────────────────────────
  function $(selector, parent = document) {
    return parent.querySelector(selector);
  }

  function $$(selector, parent = document) {
    return [...parent.querySelectorAll(selector)];
  }

  function createElement(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    });
    children.forEach(c => {
      if (typeof c === 'string') el.insertAdjacentHTML('beforeend', c);
      else if (c) el.appendChild(c);
    });
    return el;
  }

  function setHTML(selector, html, parent = document) {
    const el = $(selector, parent);
    if (el) el.innerHTML = html;
  }

  function show(selector, parent = document) {
    const el = typeof selector === 'string' ? $(selector, parent) : selector;
    if (el) el.style.display = '';
  }

  function hide(selector, parent = document) {
    const el = typeof selector === 'string' ? $(selector, parent) : selector;
    if (el) el.style.display = 'none';
  }

  function toggle(selector, condition, parent = document) {
    condition ? show(selector, parent) : hide(selector, parent);
  }

  function addClass(el, ...classes) {
    if (typeof el === 'string') el = $(el);
    if (el) el.classList.add(...classes);
  }

  function removeClass(el, ...classes) {
    if (typeof el === 'string') el = $(el);
    if (el) el.classList.remove(...classes);
  }

  function toggleClass(el, cls, force) {
    if (typeof el === 'string') el = $(el);
    if (el) el.classList.toggle(cls, force);
  }

  function on(selector, event, handler, parent = document) {
    const el = typeof selector === 'string' ? $(selector, parent) : selector;
    if (el) el.addEventListener(event, handler);
    return el;
  }

  function delegate(parent, selector, event, handler) {
    const p = typeof parent === 'string' ? $(parent) : parent;
    if (!p) return;
    p.addEventListener(event, (e) => {
      const target = e.target.closest(selector);
      if (target && p.contains(target)) handler.call(target, e, target);
    });
  }

  // ── Toast Notifications ───────────────────────────────────
  function toast(message, type = 'info', title = '', duration = 4000) {
    const container = document.getElementById('toast-container') || document.body;
    container.className = 'toast-container top-right';

    const icons = { success: 'fa-check-circle', danger: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle', gold: 'fa-star' };
    const titles = { success: 'Success', danger: 'Error', warning: 'Warning', info: 'Info', gold: 'Notice' };

    const toastEl = document.createElement('div');
    toastEl.className = `toast ${type}`;
    toastEl.innerHTML = `
      <div class="toast-icon"><i class="fas ${icons[type] || icons.info}"></i></div>
      <div class="toast-content">
        <div class="toast-title">${title || titles[type] || 'Notice'}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close"><i class="fas fa-times"></i></button>
      <div class="toast-progress" style="animation-duration:${duration}ms; color:var(--${type === 'gold' ? 'gold' : type})"></div>
    `;

    container.appendChild(toastEl);

    const close = () => {
      toastEl.classList.add('removing');
      setTimeout(() => toastEl.remove(), 300);
    };

    toastEl.querySelector('.toast-close').addEventListener('click', close);
    setTimeout(close, duration);
    return toastEl;
  }

  // ── Modal ─────────────────────────────────────────────────
  function showModal(id) {
    const overlay = document.getElementById(id);
    if (overlay) {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function hideModal(id) {
    const overlay = typeof id === 'string' ? document.getElementById(id) : id;
    if (overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function createModal({ id, title, body, footer, size = 'modal-md', icon = '' }) {
    const existing = document.getElementById(id);
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = id;
    overlay.innerHTML = `
      <div class="modal ${size}">
        <div class="modal-header">
          <h3 class="modal-title">
            ${icon ? `<span class="modal-title-icon"><i class="fas ${icon}"></i></span>` : ''}
            ${title}
          </h3>
          <button class="modal-close" data-close="${id}"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">${body}</div>
        ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
      </div>
    `;

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) hideModal(id);
    });

    overlay.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => hideModal(id));
    });

    document.getElementById('modal-container').appendChild(overlay);
    setTimeout(() => showModal(id), 10);
    return overlay;
  }

  function confirmDialog({ title, message, type = 'danger', confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel }) {
    const id = 'confirm-modal-' + Date.now();
    const icons = { danger: 'fa-trash-alt', warning: 'fa-exclamation-triangle', info: 'fa-question-circle', success: 'fa-check-circle' };

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay confirm-modal';
    overlay.id = id;
    overlay.innerHTML = `
      <div class="modal modal-sm">
        <div class="modal-body">
          <div class="confirm-icon ${type}">
            <i class="fas ${icons[type] || icons.warning}"></i>
          </div>
          <div class="confirm-title">${title}</div>
          <p class="confirm-message">${message}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="${id}-cancel">${cancelText}</button>
          <button class="btn btn-${type}" id="${id}-confirm">${confirmText}</button>
        </div>
      </div>
    `;

    overlay.addEventListener('click', (e) => { if (e.target === overlay) hideModal(id); });
    document.getElementById('modal-container').appendChild(overlay);
    setTimeout(() => showModal(id), 10);

    document.getElementById(`${id}-cancel`).addEventListener('click', () => {
      hideModal(id);
      setTimeout(() => overlay.remove(), 300);
      if (onCancel) onCancel();
    });

    document.getElementById(`${id}-confirm`).addEventListener('click', () => {
      hideModal(id);
      setTimeout(() => overlay.remove(), 300);
      if (onConfirm) onConfirm();
    });
  }

  // ── Debounce / Throttle ───────────────────────────────────
  function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function throttle(fn, limit = 200) {
    let last = 0;
    return (...args) => {
      const now = Date.now();
      if (now - last >= limit) { last = now; fn(...args); }
    };
  }

  // ── Misc ──────────────────────────────────────────────────
  function generateId(prefix = '') {
    return prefix + Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function groupBy(arr, key) {
    return arr.reduce((acc, item) => {
      const k = typeof key === 'function' ? key(item) : item[key];
      (acc[k] = acc[k] || []).push(item);
      return acc;
    }, {});
  }

  function sortBy(arr, key, dir = 'asc') {
    return [...arr].sort((a, b) => {
      const va = typeof key === 'function' ? key(a) : a[key];
      const vb = typeof key === 'function' ? key(b) : b[key];
      if (va < vb) return dir === 'asc' ? -1 : 1;
      if (va > vb) return dir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  function paginate(arr, page, perPage) {
    const start = (page - 1) * perPage;
    return {
      data: arr.slice(start, start + perPage),
      total: arr.length,
      page,
      perPage,
      totalPages: Math.ceil(arr.length / perPage),
    };
  }

  function searchFilter(arr, query, fields) {
    if (!query) return arr;
    const q = query.toLowerCase();
    return arr.filter(item =>
      fields.some(f => String(item[f] || '').toLowerCase().includes(q))
    );
  }

  // ── Status helpers ────────────────────────────────────────
  const STATUS_LABELS = {
    pending:    { label: 'Pending',    class: 'warning' },
    processing: { label: 'Processing', class: 'info' },
    printing:   { label: 'Printing',   class: 'info' },
    ready:      { label: 'Ready',      class: 'success' },
    completed:  { label: 'Completed',  class: 'success' },
    cancelled:  { label: 'Cancelled',  class: 'danger' },
    active:     { label: 'Active',     class: 'success' },
    inactive:   { label: 'Inactive',   class: 'danger' },
    paid:       { label: 'Paid',       class: 'success' },
    unpaid:     { label: 'Unpaid',     class: 'danger' },
    low:        { label: 'Low Stock',  class: 'danger' },
    in_queue:   { label: 'In Queue',   class: 'warning' },
  };

  function statusBadge(status) {
    const s = STATUS_LABELS[status] || { label: capitalize(status), class: 'gray' };
    return `<span class="badge ${s.class}">${s.label}</span>`;
  }

  function paymentBadge(method) {
    const icons = { cash: 'fa-money-bill', gcash: 'fa-mobile-alt', card: 'fa-credit-card' };
    return `<span class="badge gold"><i class="fas ${icons[method] || 'fa-money-bill'} me-1"></i>${capitalize(method)}</span>`;
  }

  // ── Chart defaults ────────────────────────────────────────
  function getChartDefaults() {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: '#1A1A1A',
          borderColor: 'rgba(201,168,76,0.3)',
          borderWidth: 1,
          titleColor: '#FFFFFF',
          bodyColor: '#888888',
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => ` ${formatCurrency(ctx.parsed.y || ctx.parsed)}`,
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
          ticks: { color: '#888888', font: { size: 12 } },
          border: { display: false },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
          ticks: { color: '#888888', font: { size: 12 }, callback: (v) => '₱' + formatNumber(v) },
          border: { display: false },
        }
      }
    };
  }

  // ── Animate counter ───────────────────────────────────────
  function animateCounter(el, target, duration = 1200, prefix = '', suffix = '') {
    const start = 0;
    const startTime = performance.now();
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * eased);
      el.textContent = prefix + formatNumber(current) + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = prefix + formatNumber(target) + suffix;
    };
    requestAnimationFrame(update);
  }

  // ── Scroll to top ─────────────────────────────────────────
  function scrollToTop(el) {
    (el || window).scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Print ─────────────────────────────────────────────────
  function printElement(el) {
    const win = window.open('', '_blank');
    win.document.write(`
      <html><head><title>Print</title>
      <style>
        body { font-family: monospace; font-size: 12px; color: #000; background: #fff; }
        * { box-sizing: border-box; }
      </style>
      </head><body>${el.outerHTML}</body></html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  }

  // ── Export CSV ────────────────────────────────────────────
  function exportCSV(data, filename = 'export.csv') {
    if (!data.length) return;
    const headers = Object.keys(data[0]);
    const rows = data.map(row => headers.map(h => `"${String(row[h] || '').replace(/"/g, '""')}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  return {
    formatCurrency, formatDate, formatDateTime, timeAgo, formatNumber,
    capitalize, titleCase, truncate, initials,
    isValidEmail, isValidPhone, isEmpty, validateForm,
    $, $$, createElement, setHTML, show, hide, toggle,
    addClass, removeClass, toggleClass, on, delegate,
    toast, showModal, hideModal, createModal, confirmDialog,
    debounce, throttle, generateId, deepClone,
    groupBy, sortBy, paginate, searchFilter,
    statusBadge, paymentBadge,
    getChartDefaults, animateCounter,
    scrollToTop, printElement, exportCSV,
  };
})();
