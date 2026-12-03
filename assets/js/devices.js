/* ==========================================================================
   devices.js — หน้ารายการอุปกรณ์สำรอง (ค้นหา + กรองสถานะ)
   ========================================================================== */

(function () {
  "use strict";

  var listEl = App.qs("#device-list");
  if (!listEl) return;

  var countEl = App.qs("#device-count");
  var searchEl = App.qs("#device-search");
  var chips = App.qsa("[data-filter]");

  var state = { keyword: "", filter: "all" };

  /* จัดลำดับ: พร้อมให้ยืม → ถูกยืม → ซ่อมบำรุง */
  var ORDER = { available: 0, borrowed: 1, maintenance: 2 };

  function matchesFilter(device) {
    if (state.filter === "all") return true;
    if (state.filter === "available") {
      return device.status === "available" && device.stock > 0;
    }
    if (state.filter === "borrowed") {
      return (
        device.status === "borrowed" ||
        (device.status === "available" && device.stock <= 0)
      );
    }
    return device.status === state.filter;
  }

  function matchesKeyword(device) {
    if (!state.keyword) return true;
    var haystack = [device.name, device.brand, device.category, device.summary]
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(state.keyword.toLowerCase()) !== -1;
  }

  function deviceCard(device) {
    var available = device.status === "available" && device.stock > 0;
    var meta = available
      ? "มัดจำ " + App.formatMoney(device.deposit) + " · ยืมได้ " + device.maxDays + " วัน"
      : device.status === "maintenance"
      ? "อยู่ระหว่างตรวจเช็กสภาพ"
      : "จะพร้อมให้ยืมอีกครั้งหลังรับคืน";

    return (
      '<a class="device-card" href="device-detail.html?id=' +
      encodeURIComponent(device.id) +
      '">' +
      '<span class="thumb tint-' +
      App.esc(device.tint) +
      '" aria-hidden="true">' +
      device.emoji +
      "</span>" +
      '<span class="device-body">' +
      '<span class="device-top">' +
      App.deviceBadge(device) +
      '<span class="stock-pill">เหลือ ' +
      device.stock +
      "/" +
      device.total +
      "</span>" +
      "</span>" +
      '<span class="device-name">' +
      App.esc(device.name) +
      "</span>" +
      '<span class="device-sub">' +
      App.esc(device.brand + " · " + device.category) +
      "</span>" +
      '<span class="device-meta">' +
      App.esc(meta) +
      "</span>" +
      "</span>" +
      '<svg class="icon chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>' +
      "</a>"
    );
  }

  function render() {
    var list = window.AppData.DEVICES.filter(function (device) {
      return matchesFilter(device) && matchesKeyword(device);
    }).sort(function (a, b) {
      var diff = (ORDER[a.status] || 0) - (ORDER[b.status] || 0);
      return diff !== 0 ? diff : a.name.localeCompare(b.name, "th");
    });

    countEl.textContent = list.length + " รายการ";

    if (!list.length) {
      listEl.innerHTML =
        '<div class="card"><div class="empty">' +
        '<span class="empty-emoji" aria-hidden="true">📦</span>' +
        "<strong>ไม่พบอุปกรณ์ที่ตรงกับเงื่อนไข</strong>" +
        '<p class="muted" style="margin-top:6px">ลองล้างคำค้นหาหรือเลือกตัวกรอง “ทั้งหมด”</p>' +
        "</div></div>";
      return;
    }

    listEl.innerHTML = list.map(deviceCard).join("");
  }

  /* ---------------- ตัวกรอง ---------------- */
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      state.filter = chip.getAttribute("data-filter");
      chips.forEach(function (item) {
        item.setAttribute(
          "aria-pressed",
          item === chip ? "true" : "false"
        );
      });
      render();
    });
  });

  /* ---------------- ค้นหาแบบทันที ---------------- */
  var debounceTimer = null;
  searchEl.addEventListener("input", function () {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(function () {
      state.keyword = searchEl.value.trim();
      render();
    }, 140);
  });

  render();
})();
