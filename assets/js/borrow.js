/* ==========================================================================
   borrow.js — ฟอร์มขอยืมอุปกรณ์ (Validation + ลายเซ็นดิจิทัล)
   --------------------------------------------------------------------------
   IMPORTANT: หน้านี้ไม่มี Backend
   - ปุ่ม submit ทำหน้าที่ "ตรวจสอบข้อมูล" เท่านั้น
   - ไม่มีการแสดงข้อความ "บันทึกสำเร็จ" ใด ๆ
   - ข้อมูลตัวอย่างเก็บใน localStorage ของเบราว์เซอร์ผู้ใช้ และแจ้งให้ผู้ใช้ทราบชัดเจน
   ========================================================================== */

(function () {
  "use strict";

  var form = App.qs("#borrow-form");
  if (!form) return;

  /* ---------------------------------------------------------------
     0. เตรียมข้อมูลอุปกรณ์
     --------------------------------------------------------------- */
  var params = new URLSearchParams(window.location.search);
  var deviceId = params.get("id") || App.store.get("last-device", null);
  var device = deviceId ? window.AppData.getDevice(deviceId) : null;
  var summaryRoot = App.qs("#summary-root");
  var draftRoot = App.qs("#draft-root");
  var submitBtn = form.querySelector('button[type="submit"]');

  if (!device) {
    summaryRoot.innerHTML =
      '<div style="width:100%"><div class="notice notice--warning">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg>' +
      "<div><strong>ยังไม่ได้เลือกอุปกรณ์</strong>กรุณาเลือกอุปกรณ์จากรายการก่อนทำรายการยืม</div>" +
      "</div>" +
      '<a class="btn btn-primary btn-block" style="margin-top:12px" href="devices.html">ไปที่รายการอุปกรณ์</a></div>';
    form.hidden = true;
    return;
  }

  var available = device.status === "available" && device.stock > 0;

  summaryRoot.innerHTML =
    '<span class="thumb tint-' +
    App.esc(device.tint) +
    '" aria-hidden="true">' +
    device.emoji +
    "</span>" +
    '<span class="summary-meta">' +
    "<strong>" +
    App.esc(device.name) +
    "</strong>" +
    '<small class="muted">' +
    App.esc(device.brand + " · " + device.category) +
    "</small>" +
    '<small class="muted">มัดจำ ' +
    App.formatMoney(device.deposit) +
    " · ยืมได้สูงสุด " +
    device.maxDays +
    " วัน</small>" +
    "</span>" +
    '<a class="link" href="device-detail.html?id=' +
    encodeURIComponent(device.id) +
    '">เปลี่ยน</a>';

  if (!available) {
    submitBtn.disabled = true;
    submitBtn.textContent = "อุปกรณ์นี้ยังไม่พร้อมให้ยืม";
    summaryRoot.classList.add("summary-card--stack");
    summaryRoot.insertAdjacentHTML(
      "beforeend",
      '<div class="notice notice--danger" style="width:100%;margin-top:12px">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg>' +
        "<div><strong>ไม่สามารถส่งคำขอได้</strong>อุปกรณ์นี้ถูกยืมอยู่หรืออยู่ระหว่างซ่อมบำรุง</div></div>"
    );
  }

  /* ---------------------------------------------------------------
     1. อ้างอิงฟิลด์
     --------------------------------------------------------------- */
  var fields = {
    fullname: App.qs("#fullname"),
    phone: App.qs("#phone"),
    email: App.qs("#email"),
    tracking: App.qs("#tracking"),
    qty: App.qs("#qty"),
    startDate: App.qs("#startDate"),
    endDate: App.qs("#endDate"),
    purpose: App.qs("#purpose"),
    terms: App.qs("#terms"),
    pdpa: App.qs("#pdpa")
  };

  var FIELD_ORDER = [
    "fullname",
    "phone",
    "email",
    "tracking",
    "qty",
    "startDate",
    "endDate",
    "purpose",
    "terms",
    "pdpa",
    "signature"
  ];

  var depositEl = App.qs("#deposit-amount");
  var totalEl = App.qs("#total-amount");
  var durationHint = App.qs("#duration-hint");
  var purposeCounter = App.qs("#purpose-counter");

  /* ---------------------------------------------------------------
     2. วันที่เริ่มต้น + ข้อจำกัดช่วงวันที่
     --------------------------------------------------------------- */
  var todayISO = App.toISODate(new Date());

  fields.qty.max = String(Math.max(1, device.stock));
  fields.startDate.min = todayISO;
  fields.startDate.value = todayISO;
  fields.endDate.value = App.addDays(todayISO, Math.min(3, device.maxDays));

  function syncDateLimits() {
    var start = fields.startDate.value || todayISO;
    fields.endDate.min = App.addDays(start, 1);
    fields.endDate.max = App.addDays(start, device.maxDays);

    var end = fields.endDate.value;
    if (end) {
      if (end <= start) {
        end = App.addDays(start, 1);
      }
      if (App.diffDays(start, end) > device.maxDays) {
        end = App.addDays(start, device.maxDays);
      }
      if (end !== fields.endDate.value) fields.endDate.value = end;
    }
    updateDuration();
  }

  function updateDuration() {
    var days = App.diffDays(fields.startDate.value, fields.endDate.value);
    if (!fields.startDate.value || !fields.endDate.value || days <= 0) {
      durationHint.textContent = "ระยะเวลายืม: –";
      return;
    }
    durationHint.textContent =
      "ระยะเวลายืม: " + days + " วัน (สูงสุด " + device.maxDays + " วัน)";
  }

  function updateCost() {
    var qty = Math.max(1, Number(fields.qty.value) || 1);
    var deposit = device.deposit * qty;
    depositEl.textContent = App.formatMoney(deposit);
    totalEl.textContent = App.formatMoney(deposit);
  }

  syncDateLimits();
  updateCost();

  /* ---------------------------------------------------------------
     3. ลายเซ็นดิจิทัล (Canvas)
     --------------------------------------------------------------- */
  var pad = App.qs("#sig-pad");
  var canvas = App.qs("#sig-canvas");
  var clearBtn = App.qs("#sig-clear");
  var ctx = null;
  var drawing = false;
  var lastX = 0;
  var lastY = 0;
  var hasInk = false;

  function fitCanvas(preserve) {
    var width = pad.clientWidth || 300;
    var height = 160;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var snapshot = preserve && hasInk ? canvas.toDataURL("image/png") : null;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0f1b2d";

    if (snapshot) {
      var img = new Image();
      img.onload = function () {
        ctx.drawImage(img, 0, 0, width, height);
      };
      img.src = snapshot;
    }
  }

  function pointerPos(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  function markInk() {
    if (hasInk) return;
    hasInk = true;
    pad.classList.add("has-ink");
    setFieldError("signature", "");
  }

  fitCanvas(false);

  canvas.addEventListener("pointerdown", function (event) {
    if (!ctx) return;
    event.preventDefault();
    drawing = true;
    try {
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
    } catch (err) {
      /* บางเบราว์เซอร์ไม่รองรับ pointer capture — วาดต่อได้ปกติ */
    }
    var pos = pointerPos(event);
    lastX = pos.x;
    lastY = pos.y;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineTo(pos.x + 0.2, pos.y);
    ctx.stroke();
    markInk();
  });

  canvas.addEventListener("pointermove", function (event) {
    if (!drawing || !ctx) return;
    event.preventDefault();
    var pos = pointerPos(event);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastX = pos.x;
    lastY = pos.y;
  });

  function endStroke() {
    drawing = false;
  }
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
  canvas.addEventListener("pointerleave", endStroke);

  clearBtn.addEventListener("click", function () {
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    hasInk = false;
    pad.classList.remove("has-ink");
    setFieldError("signature", "");
  });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      fitCanvas(true);
    }, 160);
  });

  /* ---------------------------------------------------------------
     4. Validation
     --------------------------------------------------------------- */
  function setFieldError(name, message) {
    var input = fields[name];
    var errorEl = document.getElementById(name + "-error");
    if (errorEl) errorEl.textContent = message || "";

    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    if (name === "signature") {
      pad.classList.toggle("has-error", Boolean(message));
      if (message) canvas.setAttribute("aria-invalid", "true");
      else canvas.removeAttribute("aria-invalid");
    }
  }

  function validateField(name) {
    var value;
    var message = "";

    switch (name) {
      case "fullname":
        value = fields.fullname.value.trim();
        if (!value) message = "กรุณากรอกชื่อ–นามสกุล";
        else if (value.length < 2) message = "กรุณากรอกอย่างน้อย 2 ตัวอักษร";
        else if (/\d/.test(value)) message = "ชื่อ–นามสกุลไม่ควรมีตัวเลข";
        break;

      case "phone":
        value = fields.phone.value.replace(/[\s-]/g, "");
        if (!value) message = "กรุณากรอกเบอร์โทรศัพท์";
        else if (!/^0\d{8,9}$/.test(value))
          message = "เบอร์โทรต้องขึ้นต้นด้วย 0 และมี 9–10 หลัก";
        break;

      case "email":
        value = fields.email.value.trim();
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
          message = "รูปแบบอีเมลไม่ถูกต้อง (เช่น name@example.com)";
        break;

      case "tracking":
        value = fields.tracking.value.trim().toUpperCase();
        if (!value) message = "กรุณากรอก Tracking ID";
        else if (!/^REP-\d{4}-\d{4}$/.test(value))
          message = "รูปแบบต้องเป็น REP-ปี-เลข 4 หลัก เช่น REP-2026-0891";
        break;

      case "qty":
        value = Number(fields.qty.value);
        if (!fields.qty.value) message = "กรุณาระบุจำนวน";
        else if (!Number.isInteger(value) || value < 1)
          message = "จำนวนต้องเป็นเลขเต็มตั้งแต่ 1 ขึ้นไป";
        else if (value > device.stock)
          message = "อุปกรณ์คงเหลือ " + device.stock + " ชิ้น";
        break;

      case "startDate":
        value = fields.startDate.value;
        if (!value) message = "กรุณาเลือกวันที่รับอุปกรณ์";
        else if (value < todayISO) message = "วันที่รับต้องไม่เป็นวันในอดีต";
        break;

      case "endDate":
        value = fields.endDate.value;
        var start = fields.startDate.value;
        if (!value) message = "กรุณาเลือกวันที่คืนอุปกรณ์";
        else if (start && value <= start)
          message = "วันที่คืนต้องหลังวันที่รับอย่างน้อย 1 วัน";
        else if (start && App.diffDays(start, value) > device.maxDays)
          message = "ยืมได้ไม่เกิน " + device.maxDays + " วัน";
        break;

      case "purpose":
        value = fields.purpose.value.trim();
        if (!value) message = "กรุณาระบุเหตุผลการยืม";
        else if (value.length < 10)
          message = "กรุณาระบุอย่างน้อย 10 ตัวอักษร เพื่อให้เจ้าหน้าที่พิจารณา";
        break;

      case "terms":
        if (!fields.terms.checked) message = "กรุณายอมรับเงื่อนไขการยืมอุปกรณ์";
        break;

      case "pdpa":
        if (!fields.pdpa.checked) message = "กรุณายินยอมการเก็บและใช้ข้อมูลตาม PDPA";
        break;

      case "signature":
        if (!hasInk) message = "กรุณาลงนามในช่องลายเซ็น";
        break;
    }

    setFieldError(name, message);
    return !message;
  }

  /* ---------------- ผูกเหตุการณ์แบบ real-time ---------------- */
  ["fullname", "phone", "email", "tracking", "qty", "purpose"].forEach(function (name) {
    var el = fields[name];
    el.addEventListener("blur", function () {
      validateField(name);
    });
    el.addEventListener("input", function () {
      if (el.getAttribute("aria-invalid") === "true") validateField(name);
    });
  });

  fields.tracking.addEventListener("input", function () {
    var pos = fields.tracking.selectionStart;
    var upper = fields.tracking.value.toUpperCase();
    if (upper !== fields.tracking.value) {
      fields.tracking.value = upper;
      if (typeof pos === "number") fields.tracking.setSelectionRange(pos, pos);
    }
  });

  fields.qty.addEventListener("input", updateCost);
  fields.qty.addEventListener("change", updateCost);

  [fields.startDate, fields.endDate].forEach(function (el) {
    el.addEventListener("change", function () {
      syncDateLimits();
      validateField("startDate");
      validateField("endDate");
    });
  });

  fields.terms.addEventListener("change", function () {
    validateField("terms");
  });
  fields.pdpa.addEventListener("change", function () {
    validateField("pdpa");
  });

  fields.purpose.addEventListener("input", function () {
    purposeCounter.textContent = fields.purpose.value.length + " / 200";
    purposeCounter.classList.toggle("is-over", fields.purpose.value.length >= 200);
  });

  /* ---------------------------------------------------------------
     5. รวมข้อมูล + แสดงผลลัพธ์ (ยังไม่บันทึกจริง)
     --------------------------------------------------------------- */
  function collectPayload() {
    return {
      requestId: "DRAFT-" + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      status: "pending-review",
      device: {
        id: device.id,
        name: device.name
      },
      customer: {
        fullname: fields.fullname.value.trim(),
        phone: fields.phone.value.replace(/[\s-]/g, ""),
        email: fields.email.value.trim() || null
      },
      repairTrackingId: fields.tracking.value.trim().toUpperCase(),
      qty: Number(fields.qty.value),
      startDate: fields.startDate.value,
      endDate: fields.endDate.value,
      totalDays: App.diffDays(fields.startDate.value, fields.endDate.value),
      purpose: fields.purpose.value.trim(),
      deposit: device.deposit * Number(fields.qty.value || 1),
      consents: {
        termsAccepted: fields.terms.checked,
        pdpaAccepted: fields.pdpa.checked,
        signatureProvided: hasInk
      },
      note: "ข้อมูลตัวอย่างจาก Frontend Prototype — ยังไม่ถูกส่งไปยังเซิร์ฟเวอร์"
    };
  }

  function row(label, value) {
    return (
      "<div><dt>" + App.esc(label) + "</dt><dd>" + App.esc(value) + "</dd></div>"
    );
  }

  function openConfirm() {
    var payload = collectPayload();

    var content =
      '<div class="notice notice--warning">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg>' +
      "<div><strong>ยังไม่มี Backend — ไม่มีการบันทึกข้อมูล</strong>" +
      "ระบบตรวจสอบรูปแบบข้อมูลครบถ้วนแล้ว แต่ยังไม่สามารถส่งคำขอเข้าฐานข้อมูลได้ " +
      "ต้องเชื่อมต่อ API ก่อนใช้งานจริง</div>" +
      "</div>" +
      '<dl class="spec-list">' +
      row("อุปกรณ์", device.name) +
      row("จำนวน", payload.qty + " ชิ้น") +
      row("ผู้ยืม", payload.customer.fullname) +
      row("เบอร์โทรศัพท์", payload.customer.phone) +
      row("Tracking ID", payload.repairTrackingId) +
      row("วันที่รับ–คืน", App.formatDate(payload.startDate) + " – " + App.formatDate(payload.endDate)) +
      row("ระยะเวลา", payload.totalDays + " วัน") +
      row("เงินมัดจำ", App.formatMoney(payload.deposit)) +
      "</dl>" +
      "<details><summary>ดูข้อมูลที่จะส่งไปยัง API (JSON)</summary>" +
      '<pre class="json-pre">' +
      App.esc(JSON.stringify(payload, null, 2)) +
      "</pre></details>" +
      '<p class="hint">หมายเหตุ: ไม่มีการจัดเก็บภาพลายเซ็นในต้นแบบนี้ เพื่อความเป็นส่วนตัว</p>';

    App.showSheet({
      title: "ตรวจสอบข้อมูลผ่านแล้ว",
      subtitle: "แต่ยังไม่ได้บันทึกเข้าสู่ระบบ",
      content: content,
      actions: [
        { label: "ปิด", variant: "ghost" },
        {
          label: "เก็บตัวอย่างในเบราว์เซอร์",
          variant: "primary",
          onClick: function () {
            saveDraft(payload);
          }
        }
      ]
    });
  }

  /* ---------------------------------------------------------------
     6. ตัวอย่างคำขอใน localStorage (ไม่ใช่ฐานข้อมูล)
     --------------------------------------------------------------- */
  function saveDraft(payload) {
    var drafts = App.store.get("loan-drafts", []);
    if (!Array.isArray(drafts)) drafts = [];
    drafts.unshift(payload);
    var saved = App.store.set("loan-drafts", drafts.slice(0, 5));

    renderDrafts();
    App.toast(
      saved
        ? "เก็บตัวอย่างไว้ในเบราว์เซอร์นี้แล้ว — ไม่ใช่การบันทึกเข้าฐานข้อมูล"
        : "เบราว์เซอร์ไม่อนุญาตให้จัดเก็บข้อมูล (โหมดส่วนตัว)",
      "warning"
    );
  }

  function renderDrafts() {
    var drafts = App.store.get("loan-drafts", []);
    if (!Array.isArray(drafts) || !drafts.length) {
      draftRoot.hidden = true;
      draftRoot.innerHTML = "";
      return;
    }

    draftRoot.hidden = false;
    draftRoot.innerHTML =
      '<div class="section-head">' +
      '<h2 class="section-title" style="font-size:13.5px">ตัวอย่างคำขอในเครื่องนี้</h2>' +
      '<span class="badge badge--muted">Prototype</span>' +
      "</div>" +
      '<p class="hint" style="margin-bottom:6px">เก็บใน localStorage ของเบราว์เซอร์คุณเท่านั้น ล้างข้อมูลเมื่อใดก็ได้</p>' +
      drafts
        .map(function (draft, index) {
          return (
            '<div class="draft-item">' +
            '<div class="draft-main">' +
            "<strong>" +
            App.esc(draft.device.name) +
            "</strong>" +
            "<small>" +
            App.esc(draft.customer.fullname) +
            " · " +
            App.esc(draft.repairTrackingId) +
            "</small>" +
            "<small>" +
            App.esc(
              App.formatDate(draft.startDate) + " – " + App.formatDate(draft.endDate)
            ) +
            " · " +
            draft.qty +
            " ชิ้น</small>" +
            '<small><span class="badge badge--warning" style="margin-top:4px">รอตรวจสอบ (ตัวอย่าง)</span></small>' +
            "</div>" +
            '<button class="btn btn-ghost btn-sm" type="button" data-remove="' +
            index +
            '">ลบ</button>' +
            "</div>"
          );
        })
        .join("") +
      '<button class="btn btn-danger-ghost btn-sm btn-block" type="button" id="clear-drafts" style="margin-top:12px">ล้างตัวอย่างทั้งหมด</button>';

    App.qsa("[data-remove]", draftRoot).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var index = Number(btn.getAttribute("data-remove"));
        var list = App.store.get("loan-drafts", []);
        list.splice(index, 1);
        App.store.set("loan-drafts", list);
        renderDrafts();
      });
    });

    var clearAll = App.qs("#clear-drafts", draftRoot);
    if (clearAll) {
      clearAll.addEventListener("click", function () {
        App.store.remove("loan-drafts");
        renderDrafts();
      });
    }
  }

  /* ---------------------------------------------------------------
     7. Submit
     --------------------------------------------------------------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!available) {
      App.toast("อุปกรณ์นี้ไม่พร้อมให้ยืมในขณะนี้", "warning");
      return;
    }

    var firstInvalid = null;

    FIELD_ORDER.forEach(function (name) {
      var ok = validateField(name);
      if (!ok && !firstInvalid) firstInvalid = name;
    });

    if (firstInvalid) {
      var target = firstInvalid === "signature" ? pad : fields[firstInvalid];
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (fields[firstInvalid] && fields[firstInvalid].focus) {
        fields[firstInvalid].focus({ preventScroll: true });
      }
      App.toast("กรุณาตรวจสอบช่องที่ทำเครื่องหมายสีแดง", "warning");
      return;
    }

    openConfirm();
  });

  /* ---------------------------------------------------------------
     8. เริ่มต้นหน้า
     --------------------------------------------------------------- */
  renderDrafts();
})();
