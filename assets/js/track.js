/* ==========================================================================
   track.js — หน้าแรก: ค้นหาและแสดงสถานะงานซ่อม
   --------------------------------------------------------------------------
   ทำงานกับข้อมูลจำลองใน data.js ทั้งหมด (ไม่มีการเรียก API)
   ========================================================================== */

(function () {
  "use strict";

  var form = App.qs("#track-form");
  if (!form) return;

  var input = App.qs("#track-input");
  var errorEl = App.qs("#track-error");
  var resultRoot = App.qs("#result-root");
  var recentRoot = App.qs("#recent-root");
  var RECENT_KEY = "recent-searches";
  var recentStore = App.store;

  /* ---------------- Recent searches ---------------- */
  function getRecent() {
    var list = recentStore.get(RECENT_KEY, []);
    return Array.isArray(list) ? list.slice(0, 5) : [];
  }

  function addRecent(value) {
    var list = getRecent().filter(function (item) {
      return item.toLowerCase() !== value.toLowerCase();
    });
    list.unshift(value);
    recentStore.set(RECENT_KEY, list.slice(0, 5));
  }

  function renderRecent() {
    if (!recentRoot) return;
    var list = getRecent();

    if (!list.length) {
      recentRoot.innerHTML =
        '<div class="card card--flat"><p class="muted" style="font-size:13px">' +
        "ยังไม่มีประวัติการค้นหา — ลองพิมพ์ <strong>REP-2026-0891</strong> หรือ <strong>0812345678</strong>" +
        "</p></div>";
      return;
    }

    recentRoot.innerHTML =
      '<div class="section-head">' +
      '<h2 class="section-title">ค้นหาล่าสุด</h2>' +
      '<button class="link" type="button" id="clear-recent" style="background:none;border:0;cursor:pointer;font-family:inherit">ล้างประวัติ</button>' +
      "</div>" +
      '<div class="quick-links">' +
      list
        .map(function (value) {
          return (
            '<button class="quick-link" type="button" data-recent="' +
            App.esc(value) +
            '">' +
            App.esc(value) +
            "</button>"
          );
        })
        .join("") +
      "</div>";

    App.qsa("[data-recent]", recentRoot).forEach(function (btn) {
      btn.addEventListener("click", function () {
        input.value = btn.getAttribute("data-recent");
        submitSearch();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    var clearBtn = App.qs("#clear-recent", recentRoot);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        recentStore.remove(RECENT_KEY);
        renderRecent();
      });
    }
  }

  /* ---------------- แสดงผล ---------------- */
  function iconCheck() {
    return (
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" style="width:12px;height:12px;stroke-width:3">' +
      '<path d="m4 12.5 5 5L20 6.5"/></svg>'
    );
  }

  function renderStepper(job) {
    var steps = window.AppData.REPAIR_STEPS;
    var currentIndex = -1;
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].key === job.status) {
        currentIndex = i;
        break;
      }
    }
    if (currentIndex === -1) currentIndex = 0;

    var html = '<ol class="stepper" aria-label="ขั้นตอนการซ่อม">';
    steps.forEach(function (step, index) {
      var state = "is-pending";
      if (index < currentIndex || job.status === "picked_up") state = "is-done";
      else if (index === currentIndex) state = "is-active";

      var log = job.history && job.history[step.key];
      var sub = "";
      if (log) {
        sub = App.formatDate(log.date) + " · " + log.time + " น.";
      } else if (index === currentIndex) {
        sub = "กำลังดำเนินการ";
      }

      html +=
        '<li class="step ' +
        state +
        '">' +
        '<span class="step-dot" aria-hidden="true">' +
        (state === "is-done" ? iconCheck() : String(index + 1)) +
        "</span>" +
        "<div>" +
        '<p class="step-title">' +
        App.esc(step.label) +
        "</p>" +
        (sub ? '<p class="step-sub">' + App.esc(sub) + "</p>" : "") +
        "</div>" +
        "</li>";
    });
    html += "</ol>";
    return html;
  }

  function renderQuotation(job) {
    if (!job.quotation || !job.quotation.length) return "";

    var total = job.quotation.reduce(function (sum, item) {
      return sum + Number(item.price || 0);
    }, 0);

    var statusBadge =
      job.quotationStatus === "approved"
        ? '<span class="badge badge--success"><span class="badge-dot"></span>อนุมัติแล้ว</span>'
        : job.quotationStatus === "rejected"
        ? '<span class="badge badge--danger"><span class="badge-dot"></span>ปฏิเสธแล้ว</span>'
        : '<span class="badge badge--warning"><span class="badge-dot"></span>รออนุมัติ</span>';

    var actions =
      job.quotationStatus === "pending"
        ? '<div class="btn-row">' +
          '<button class="btn btn-ghost" type="button" data-quote="reject">ปฏิเสธ</button>' +
          '<button class="btn btn-primary" type="button" data-quote="approve">อนุมัติการซ่อม</button>' +
          "</div>"
        : "";

    return (
      '<section class="quote">' +
      '<div class="section-head" style="margin-bottom:2px">' +
      '<h3 class="section-title" style="font-size:13.5px">สรุปการประเมินราคา</h3>' +
      statusBadge +
      "</div>" +
      '<ul class="quote-list">' +
      job.quotation
        .map(function (item) {
          return (
            "<li><span>" +
            App.esc(item.label) +
            "</span><span>" +
            App.formatMoney(item.price) +
            "</span></li>"
          );
        })
        .join("") +
      "</ul>" +
      '<div class="quote-total"><span>ยอดรวมทั้งสิ้น</span><span>' +
      App.formatMoney(total) +
      "</span></div>" +
      actions +
      "</section>"
    );
  }

  function renderLoan(job) {
    if (!job.loan || !job.loan.eligible) return "";
    var device = window.AppData.getDevice(job.loan.deviceId);

    return (
      '<section class="quote" style="border-top:1px dashed var(--border);padding-top:12px">' +
      '<div class="section-head" style="margin-bottom:4px">' +
      '<h3 class="section-title" style="font-size:13.5px">สิทธิ์การยืมอุปกรณ์สำรอง</h3>' +
      '<span class="badge badge--accent">ได้รับสิทธิ์</span>' +
      "</div>" +
      '<p class="muted" style="font-size:12.5px;margin-bottom:12px">' +
      App.esc(job.loan.reason) +
      (device ? ' — แนะนำ: <strong>' + App.esc(device.name) + "</strong>" : "") +
      "</p>" +
      '<a class="btn btn-primary btn-block" href="' +
      (device ? "device-detail.html?id=" + encodeURIComponent(device.id) : "devices.html") +
      '">ขอยืมอุปกรณ์สำรอง</a>' +
      "</section>"
    );
  }

  function renderJob(job) {
    var received = App.formatDate(job.receivedAt);

    return (
      '<article class="card job-card">' +
      '<div class="job-head">' +
      "<div>" +
      '<p class="job-label">รหัสงานซ่อม</p>' +
      '<h2 class="job-id">' +
      App.esc(job.id) +
      "</h2>" +
      "</div>" +
      App.statusBadge(job.status) +
      "</div>" +
      '<dl class="kv">' +
      "<div><dt>อุปกรณ์</dt><dd>" +
      App.esc(job.device) +
      "</dd></div>" +
      "<div><dt>วันที่รับซ่อม</dt><dd>" +
      App.esc(received) +
      "</dd></div>" +
      "<div><dt>อาการเสีย</dt><dd>" +
      App.esc(job.issue) +
      "</dd></div>" +
      "<div><dt>ภาพถ่ายสภาพเครื่อง</dt><dd>" +
      job.photos +
      " รูป</dd></div>" +
      "</dl>" +
      renderStepper(job) +
      renderQuotation(job) +
      renderLoan(job) +
      "</article>"
    );
  }

  function normalizePhone(value) {
    return String(value).replace(/[^0-9]/g, "");
  }

  function maskPhone(phone) {
    var digits = normalizePhone(phone);
    if (digits.length < 9) return digits;
    return digits.slice(0, 3) + "-XXX-" + digits.slice(-4);
  }

  function showResult(query) {
    var found = window.AppData.findJobs(query);

    if (!found.jobs.length) {
      errorEl.textContent =
        "ไม่พบงานซ่อมที่ตรงกับ “" + query + "” กรุณาตรวจสอบรหัสหรือเบอร์โทรศัพท์อีกครั้ง";
      resultRoot.innerHTML =
        '<div class="card"><div class="empty">' +
        '<span class="empty-emoji" aria-hidden="true">🔍</span>' +
        "<strong>ไม่พบข้อมูลงานซ่อม</strong>" +
        '<p class="muted" style="margin-top:6px">ลองใช้รหัสตัวอย่าง REP-2026-0891 หรือเบอร์ 0812345678</p>' +
        "</div></div>";
      return;
    }

    errorEl.textContent = "";
    addRecent(query);

    var header =
      '<div class="result-head">' +
      '<h2 class="section-title">ผลการค้นหา</h2>' +
      '<span class="badge badge--muted">' +
      found.jobs.length +
      " รายการ</span>" +
      "</div>";

    var note = "";
    if (found.reason === "phone") {
      note =
        '<div class="notice notice--info" style="margin-bottom:12px">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>' +
        "<div>พบงานซ่อมที่ผูกกับเบอร์ " +
        App.esc(maskPhone(query)) +
        " — แสดงเฉพาะข้อมูลที่จำเป็นตามหลัก PDPA</div>" +
        "</div>";
    }

    resultRoot.innerHTML =
      header +
      note +
      found.jobs
        .map(function (job) {
          return renderJob(job);
        })
        .join("");

    bindQuoteActions();
    renderRecent();
  }

  function bindQuoteActions() {
    App.qsa("[data-quote]", resultRoot).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var isApprove = btn.getAttribute("data-quote") === "approve";
        App.showSheet({
          title: isApprove ? "ยืนยันการอนุมัติการซ่อม" : "ยืนยันการปฏิเสธใบเสนอราคา",
          content:
            '<div class="notice notice--warning">' +
            '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg>' +
            "<div><strong>โหมดต้นแบบ — ยังไม่มี Backend</strong>" +
            "ระบบยังไม่สามารถบันทึกผลการอนุมัติได้จริง ต้องเชื่อมต่อ API และระบบยืนยันตัวตนก่อน</div>" +
            "</div>" +
            '<p class="muted" style="margin-top:12px">ในระบบจริง ผลการกดจะถูกส่งไปยังเซิร์ฟเวอร์ ' +
            "และแจ้งเตือนช่างผ่าน LINE Official Account</p>",
          actions: [{ label: "รับทราบ", variant: "primary" }]
        });
      });
    });
  }

  /* ---------------- Submit ---------------- */
  function submitSearch() {
    var value = input.value.trim();

    if (!value) {
      errorEl.textContent = "กรุณากรอก Tracking ID หรือเบอร์โทรศัพท์";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }

    input.removeAttribute("aria-invalid");
    var compact = value.replace(/[^A-Za-z0-9-]/g, "");
    showResult(compact || value);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitSearch();
  });

  input.addEventListener("input", function () {
    if (errorEl.textContent) {
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  });

  /* ---------------- ปุ่มสแกน QR (จำลอง) ---------------- */
  var scanBtn = App.qs("#scan-btn");
  if (scanBtn) {
    scanBtn.addEventListener("click", function () {
      App.showSheet({
        title: "สแกน QR Code",
        subtitle: "จำลองการทำงานของกล้อง",
        content:
          '<div class="notice notice--info">' +
          '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>' +
          "<div><strong>โหมดต้นแบบ</strong>การสแกนต้องใช้กล้องและไลบรารีอ่าน QR " +
          "(เช่น BarcodeDetector / html5-qrcode) ซึ่งจะเพิ่มในขั้นตอนเชื่อมต่อ Backend</div>" +
          "</div>" +
          '<p class="muted" style="margin-top:12px">กดปุ่มด้านล่างเพื่อใช้รหัสตัวอย่างแทนการสแกน</p>',
        actions: [
          {
            label: "ใช้รหัสตัวอย่าง",
            variant: "primary",
            onClick: function () {
              input.value = "REP-2026-0891";
              submitSearch();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }
        ]
      });
    });
  }

  /* ---------------- เริ่มต้น ---------------- */
  renderRecent();
})();
