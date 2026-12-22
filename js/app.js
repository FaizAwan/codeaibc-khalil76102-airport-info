// Pakistan Airport Info — rendering, filtering and dialog logic
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Airport grid ----------
  const grid = $("#airport-grid");
  const airportEmpty = $("#airport-empty");
  const searchInput = $("#airport-search");

  function renderAirports(query) {
    const q = (query || "").trim().toLowerCase();
    const list = AIRPORTS.filter((a) =>
      !q || a.city.toLowerCase().includes(q) || a.code.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
    );
    grid.textContent = "";
    airportEmpty.hidden = list.length > 0;
    list.forEach((a) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "airport-card";
      card.setAttribute("aria-label", "Show details for " + a.name);
      card.innerHTML =
        '<span class="code">' + esc(a.code) + "</span>" +
        '<span class="name">' + esc(a.name) + "</span>" +
        '<span class="city">' + esc(a.city) + "</span>" +
        '<span class="meta">' + esc(a.terminals + " terminal" + (a.terminals > 1 ? "s" : "") + " · " + a.runways + " runway" + (a.runways > 1 ? "s" : "")) + "</span>";
      card.addEventListener("click", () => openAirport(a));
      grid.appendChild(card);
    });
  }

  // ---------- Flight board ----------
  let boardMode = "departures";
  const boardBody = $("#board-body");
  const boardEmpty = $("#board-empty");
  const boardFilter = $("#board-filter");

  function renderBoard() {
    const q = boardFilter.value.trim().toLowerCase();
    const rows = FLIGHTS.filter((f) =>
      f.mode === boardMode &&
      (!q || f.flight.toLowerCase().includes(q) || f.airline.toLowerCase().includes(q) ||
        f.from.toLowerCase().includes(q) || f.to.toLowerCase().includes(q))
    );
    boardBody.textContent = "";
    boardEmpty.hidden = rows.length > 0;
    rows.forEach((f) => {
      const row = document.createElement("div");
      row.className = "board-row";
      row.setAttribute("role", "row");
      row.innerHTML =
        '<span role="cell">' + esc(f.time) + "</span>" +
        '<span class="board-flight" role="cell">' + esc(f.flight) + "</span>" +
        '<span class="board-route" role="cell">' + esc(boardMode === "departures" ? f.from + " → " + f.to : f.from + " → " + f.to) + "</span>" +
        '<span role="cell">' + esc(f.airline) + "</span>" +
        '<span class="status status-' + esc(f.status.toLowerCase().replace(/\s+/g, "-")) + '" role="cell">' + esc(f.status) + "</span>";
      boardBody.appendChild(row);
    });
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      boardMode = tab.dataset.mode;
      renderBoard();
    });
  });

  // ---------- Airport dialog ----------
  const dialog = $("#airport-dialog");
  const dialogContent = $("#dialog-content");

  function openAirport(a) {
    dialogContent.innerHTML =
      "<h3 id=\"dialog-title\">" + esc(a.name) + "</h3>" +
      '<p class="code">' + esc(a.code) + " — " + esc(a.city) + "</p>" +
      "<dl>" +
      "<dt>Terminals</dt><dd>" + esc(a.terminals) + "</dd>" +
      "<dt>Runways</dt><dd>" + esc(a.runways) + "</dd>" +
      "<dt>Transport</dt><dd>" + esc(a.transport) + "</dd>" +
      "<dt>Airport phone</dt><dd>" + esc(a.phone) + "</dd>" +
      "</dl>";
    dialog.showModal();
  }

  $("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  // ---------- Init ----------
  searchInput.addEventListener("input", () => renderAirports(searchInput.value));
  boardFilter.addEventListener("input", renderBoard);
  $("#stat-airports").textContent = AIRPORTS.length;
  $("#stat-flights").textContent = FLIGHTS.length;
  renderAirports("");
  renderBoard();
})();