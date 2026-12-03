/* ==========================================================================
   device-detail.js — หน้ารายละเอียดอุปกรณ์ (อ่าน id จาก query string)
   ========================================================================== */

(function () {
  "use strict";

  var root = App.qs("#device-root");
  if (!root) return;

  var actionRoot = App.qs("#action-root");
  var params = new URLSearchParams(window.location.search);
  var deviceId = params.get("id");
  var device = deviceId ? window.AppData.getDevice(deviceId) : null;

  /* ---------------- กรณีไม่พบอุปกรณ์ ---------------- */
  if (!device) {
    root.innerHTML =
      '<div class="card"><div class="empty">' +
      '<span class="empty-emoji" aria-hidden="true">🧭</span>' +
      "<strong>ไม่พบอุปกรณ์ที่ต้องการ</strong>" +
      '<p class="muted" style="margin-top:6px">ลิงก์อาจไม่ถูกต้อง หรืออุปกรณ์ถูกลบออกจากรายการแล้ว</p>' +
      "</div>" +
      '<a class="btn btn-primary btn-block" style="margin-top:16px" href="devices.html">กลับไปดูรายการอุปกรณ์</a>' +
      "</div>";
    if (actionRoot) actionRoot.hidden = true;
    return;
  }

  document.title = device.name + " | Repair Tracker";
  App.store.set("last-device", device.id);

  var available = device.status === "available" && device.stock > 0;

  /* ---------------- เนื้อหา ---------------- */
  root.innerHTML =
    '<section class="detail-hero tint-' +
    App.esc(device.tint) +
    '">' +
    '<span class="detail-emoji" aria-hidden="true">' +
    device.emoji +
    "</span>" +
    App.deviceBadge(device) +
    '<span class="hero-tag">' +
    App.esc(device.category) +
    "</span>" +
    "</section>" +
    // ----- หัวข้อ -----
    '<section class="detail-head">' +
    "<h1>" +
    App.esc(device.name) +
    "</h1>" +
    '<p class="muted">' +
    App.esc(device.brand + " · " + device.location) +
    "</p>" +
    '<p class="price-tag">มัดจำ <strong>' +
    App.formatMoney(device.deposit) +
    "</strong>" +
    (device.deposit > 0 ? " (คืนเต็มจำนวนเมื่อคืนครบ)" : " (ไม่มีเงินมัดจำ)") +
    "</p>" +
    "</section>" +
    // ----- สถิติ -----
    '<section class="stat-grid">' +
    '<div class="stat"><span class="stat-value">' +
    device.stock +
    "</span><span class=\"stat-label\">คงเหลือ (จาก " +
    device.total +
    ")</span></div>" +
    '<div class="stat"><span class="stat-value">' +
    device.maxDays +
    '</span><span class="stat-label">ยืมได้สูงสุด (วัน)</span></div>' +
    '<div class="stat"><span class="stat-value">' +
    App.formatMoney(device.deposit).replace(" บาท", "") +
    '</span><span class="stat-label">มัดจำ (บาท)</span></div>' +
    "</section>" +
    // ----- รายละเอียด -----
    '<section class="card">' +
    '<h2 class="section-title">รายละเอียด</h2>' +
    '<p class="muted" style="margin-top:6px">' +
    App.esc(device.summary) +
    "</p>" +
    '<p class="muted" style="margin-top:8px"><strong>สภาพ:</strong> ' +
    App.esc(device.condition) +
    "</p>" +
    "</section>" +
    // ----- สเปก -----
    '<section class="card">' +
    '<h2 class="section-title">ข้อมูลทางเทคนิค</h2>' +
    '<dl class="spec-list">' +
    device.specs
      .map(function (row) {
        return "<div><dt>" + App.esc(row[0]) + "</dt><dd>" + App.esc(row[1]) + "</dd></div>";
      })
      .join("") +
    "</dl>" +
    "</section>" +
    // ----- อุปกรณ์ในชุด -----
    '<section class="card">' +
    '<h2 class="section-title">อุปกรณ์ที่ได้รับ</h2>' +
    '<ul class="check-list">' +
    device.included
      .map(function (item) {
        return (
          '<li><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg><span>' +
          App.esc(item) +
          "</span></li>"
        );
      })
      .join("") +
    "</ul>" +
    "</section>" +
    // ----- เงื่อนไข -----
    '<section class="card">' +
    '<h2 class="section-title">เงื่อนไขการยืม</h2>' +
    '<ol class="rule-list">' +
    device.rules
      .map(function (rule) {
        return "<li><span>" + App.esc(rule) + "</span></li>";
      })
      .join("") +
    "</ol>" +
    "</section>" +
    // ----- จุดรับคืน -----
    '<section class="card card--flat">' +
    '<h2 class="section-title">จุดรับ–คืนอุปกรณ์</h2>' +
    '<dl class="spec-list">' +
    "<div><dt>สถานที่</dt><dd>" +
    App.esc(window.AppData.BRANCH.name) +
    "</dd></div>" +
    "<div><dt>ที่อยู่</dt><dd>" +
    App.esc(window.AppData.BRANCH.address) +
    "</dd></div>" +
    "<div><dt>เวลาทำการ</dt><dd>" +
    App.esc(window.AppData.BRANCH.hours) +
    "</dd></div>" +
    "</dl>" +
    '<p class="hint" style="margin-top:10px">กรุณานำบัตรประชาชนและใบรับซ่อมมาแสดงเพื่อรับอุปกรณ์</p>' +
    "</section>" +
    // ----- หมายเหตุต้นแบบ -----
    '<div class="notice notice--warning">' +
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17h.01"/></svg>' +
    "<div><strong>ข้อมูลตัวอย่าง</strong>ราคา จำนวนคงเหลือ และเงื่อนไขทั้งหมดเป็นข้อมูลจำลองเพื่อสาธิต UI</div>" +
    "</div>";

  /* ---------------- แถบปุ่มด้านล่าง ---------------- */
  if (actionRoot) {
    actionRoot.hidden = false;
    if (available) {
      actionRoot.innerHTML =
        '<a class="btn btn-primary btn-block" href="borrow.html?id=' +
        encodeURIComponent(device.id) +
        '">ขอยืมอุปกรณ์นี้</a>' +
        '<button class="btn btn-ghost" type="button" data-help aria-label="ติดต่อสาขา">' +
        '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M6 3h3l2 5-2.2 1.3a12 12 0 0 0 5.9 5.9L16 13l5 2v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4 6.2 2 2 0 0 1 6 3Z"/></svg>' +
        "</button>";

      App.qsa("[data-help]", actionRoot).forEach(function (btn) {
        btn.addEventListener("click", App.openHelp);
      });
    } else {
      actionRoot.innerHTML =
        '<button class="btn btn-ghost btn-block" type="button" disabled>' +
        (device.status === "maintenance" ? "อยู่ระหว่างซ่อมบำรุง" : "อุปกรณ์ถูกยืมอยู่ — ยังไม่ว่าง") +
        "</button>" +
        '<a class="btn btn-primary" href="devices.html" aria-label="ดูอุปกรณ์อื่น">' +
        '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 3.5l8 7"/><path d="M6.5 9.5V20h11V9.5"/></svg>' +
        "</a>";
    }
  }
})();
