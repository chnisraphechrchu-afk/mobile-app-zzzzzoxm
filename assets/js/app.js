/* ==========================================================================
   app.js — ฟังก์ชันที่ใช้ร่วมกันทุกหน้า
   (store / format / badge / toast / bottom sheet / nav / help)
   ========================================================================== */

window.App = (function () {
  "use strict";

  var PREFIX = "repairtrack:";

  /* ---------- localStorage wrapper (ข้อมูลตัวอย่างในเครื่องเท่านั้น) ---------- */
  var store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (err) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
      } catch (err) {
        return false;
      }
    },
    remove: function (key) {
      try {
        window.localStorage.removeItem(PREFIX + key);
      } catch (err) {
        /* ไม่ต้องทำอะไร */
      }
    }
  };

  /* ---------- DOM helpers ---------- */
  var qs = function (selector, root) {
    return (root || document).querySelector(selector);
  };
  var qsa = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  /* ---------- Escape HTML (กันข้อมูลแปลกปลอมหลุดเข้า DOM) ---------- */
  var ESCAPE_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(value) {
    return String(value === null || value === undefined ? "" : value).replace(
      /[&<>"']/g,
      function (ch) {
        return ESCAPE_MAP[ch];
      }
    );
  }

  /* ---------- วันที่ / ตัวเลข ---------- */
  var thDate = new Intl.DateTimeFormat("th-TH-u-ca-gregory", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  function toDate(iso) {
    if (!iso) return null;
    var normalized = iso.length === 10 ? iso + "T00:00:00" : iso;
    var d = new Date(normalized);
    return isNaN(d.getTime()) ? null : d;
  }

  function formatDate(iso) {
    var d = toDate(iso);
    return d ? thDate.format(d) : "-";
  }

  function formatMoney(value) {
    return new Intl.NumberFormat("th-TH").format(Number(value) || 0) + " บาท";
  }

  function toISODate(date) {
    var d = date instanceof Date ? date : new Date();
    var pad = function (n) {
      return n < 10 ? "0" + n : String(n);
    };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function addDays(iso, days) {
    var d = toDate(iso);
    if (!d) return "";
    d.setDate(d.getDate() + days);
    return toISODate(d);
  }

  function diffDays(startISO, endISO) {
    var a = toDate(startISO);
    var b = toDate(endISO);
    if (!a || !b) return 0;
    return Math.round((b - a) / 86400000);
  }

  /* ---------- ป้ายสถานะ (Badge) ---------- */
  function statusBadge(statusKey) {
    var conf = (window.AppData && window.AppData.STATUS[statusKey]) || {
      label: statusKey,
      tone: "info"
    };
    return (
      '<span class="badge badge--' +
      conf.tone +
      '"><span class="badge-dot"></span>' +
      esc(conf.label) +
      "</span>"
    );
  }

  function deviceBadge(device) {
    if (!device) {
      return '<span class="badge badge--muted"><span class="badge-dot"></span>ไม่พบข้อมูล</span>';
    }
    if (device.status === "maintenance") {
      return '<span class="badge badge--danger"><span class="badge-dot"></span>ซ่อมบำรุง</span>';
    }
    if (device.status === "borrowed" || device.stock <= 0) {
      return '<span class="badge badge--warning"><span class="badge-dot"></span>ถูกยืมอยู่</span>';
    }
    return '<span class="badge badge--success"><span class="badge-dot"></span>พร้อมให้ยืม</span>';
  }

  /* ---------- Toast (แจ้งเตือนสั้น ๆ) ---------- */
  function toast(message, tone) {
    var root = qs("#toast-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "toast-root";
      root.className = "toast-root";
      root.setAttribute("role", "status");
      root.setAttribute("aria-live", "polite");
      document.body.appendChild(root);
    }
    var el = document.createElement("div");
    el.className = "toast" + (tone === "warning" ? " toast--warning" : "");
    el.textContent = message;
    root.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity .2s ease";
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, 3200);
  }

  /* ---------- Bottom Sheet (ใช้แทน Modal บนมือถือ) ---------- */
  function showSheet(options) {
    var conf = options || {};
    var overlay = document.createElement("div");
    overlay.className = "sheet-overlay";
    overlay.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' +
      '<div class="sheet-handle" aria-hidden="true"></div>' +
      '<div class="sheet-head">' +
      "<div>" +
      '<h2 class="sheet-title" id="sheet-title">' +
      esc(conf.title || "") +
      "</h2>" +
      (conf.subtitle ? '<p class="muted">' + esc(conf.subtitle) + "</p>" : "") +
      "</div>" +
      '<button type="button" class="icon-btn" data-sheet-close aria-label="ปิดหน้าต่าง">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>' +
      "</button>" +
      "</div>" +
      '<div class="sheet-body">' +
      (conf.content || "") +
      "</div>" +
      "</div>";

    var body = qs(".sheet-body", overlay);
    var actions = conf.actions || [];
    if (actions.length) {
      var actionsEl = document.createElement("div");
      actionsEl.className = "sheet-actions";
      actions.forEach(function (action) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn " + (action.variant === "primary" ? "btn-primary" : "btn-ghost");
        btn.textContent = action.label;
        btn.addEventListener("click", function () {
          if (typeof action.onClick === "function") action.onClick();
          if (action.close !== false) close();
        });
        actionsEl.appendChild(btn);
      });
      body.appendChild(actionsEl);
    }

    function onKeydown(event) {
      if (event.key === "Escape") close();
    }

    function close() {
      overlay.classList.remove("is-open");
      document.body.classList.remove("has-sheet");
      document.removeEventListener("keydown", onKeydown);
      window.setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 240);
    }

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    qs("[data-sheet-close]", overlay).addEventListener("click", close);
    document.addEventListener("keydown", onKeydown);

    document.body.appendChild(overlay);
    document.body.classList.add("has-sheet");
    window.requestAnimationFrame(function () {
      overlay.classList.add("is-open");
      var first = qs("[data-sheet-close]", overlay);
      if (first) first.focus();
    });

    return { close: close, element: overlay };
  }

  /* ---------- Help Sheet ---------- */
  function openHelp() {
    var branch = window.AppData.BRANCH;
    showSheet({
      title: "ช่วยเหลือการยืมอุปกรณ์",
      subtitle: "ขั้นตอนโดยสรุป 5 ขั้น",
      content:
        '<ol class="help-steps">' +
        "<li>แจ้ง Tracking ID ของงานซ่อมที่ยังอยู่ระหว่างดำเนินการ</li>" +
        "<li>เลือกอุปกรณ์สำรองที่ต้องการจากหน้ารายการอุปกรณ์</li>" +
        "<li>กรอกข้อมูลผู้ยืม ระยะเวลา และยอมรับเงื่อนไข</li>" +
        "<li>รับการยืนยันจากเจ้าหน้าที่ที่สาขา แล้วรับอุปกรณ์พร้อม Serial Number</li>" +
        "<li>คืนอุปกรณ์ภายในวันที่กำหนด เพื่อรับเงินมัดจำคืน</li>" +
        "</ol>" +
        '<div class="notice notice--info">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>' +
        "<div><strong>โหมดต้นแบบ (Prototype)</strong>หน้านี้ใช้ข้อมูลจำลอง ไม่มีการบันทึกเข้าฐานข้อมูลจริง</div>" +
        "</div>" +
        '<dl class="spec-list">' +
        "<div><dt>สาขา</dt><dd>" +
        esc(branch.name) +
        "</dd></div>" +
        "<div><dt>โทรศัพท์</dt><dd>" +
        esc(branch.phone) +
        "</dd></div>" +
        "<div><dt>LINE</dt><dd>" +
        esc(branch.line) +
        "</dd></div>" +
        "<div><dt>เวลาทำการ</dt><dd>" +
        esc(branch.hours) +
        "</dd></div>" +
        "</dl>",
      actions: [{ label: "ปิด", variant: "primary" }]
    });
  }

  /* ---------- Navigation ---------- */
  function initNavigation() {
    var page = document.body.getAttribute("data-page");
    qsa("[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === page) {
        link.setAttribute("aria-current", "page");
      }
    });

    qsa("[data-help]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        openHelp();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", initNavigation);

  return {
    store: store,
    qs: qs,
    qsa: qsa,
    esc: esc,
    formatDate: formatDate,
    formatMoney: formatMoney,
    toISODate: toISODate,
    addDays: addDays,
    diffDays: diffDays,
    statusBadge: statusBadge,
    deviceBadge: deviceBadge,
    toast: toast,
    showSheet: showSheet,
    openHelp: openHelp
  };
})();
