(function () {
  const { esc } = window.Portal;
  const OPEN = Portal.openConfs, CLOSED = Portal.closedConfs;
  const $ = (id) => document.getElementById(id);
  Portal.fillRole();

  if (OPEN.length === 1) {
    const cf = OPEN[0];
    $("heroTitle").textContent = `Join the ${cf.short} committee.`;
    $("heroLede").textContent = `We invite professors, associate professors and PhD-holding academics to serve on the committee of ${cf.name}, held in ${cf.city}, ${cf.country} on ${cf.date}. The role is advisory and flexible.`;
    $("openTitle").textContent = `${cf.short} committee positions`;
    $("openIntro").innerHTML = `Positions, open seats and tracks. <a href="${cf.page}">Full conference details →</a>`;
  } else if (OPEN.length > 1) {
    $("heroTitle").textContent = "Serve on the committees of international conferences.";
    $("statConfsLabel").textContent = "Open calls";
    $("openEyebrow").textContent = "Open calls";
    $("openTitle").textContent = "Choose where you would like to serve";
    $("confCards").className = "grid grid-3";
  } else {
    $("heroTitle").textContent = "There are no open calls at the moment.";
    $("heroLede").textContent = "Please check back later for new calls for committee members.";
    document.querySelectorAll('a[href="apply.html"]').forEach((a) => (a.hidden = true));
    $("openEyebrow").parentElement.hidden = true;
  }
  $("statConfs").innerHTML = OPEN.map((c) => esc(c.short)).join("<br>") || "None";
  $("statDates").innerHTML = OPEN.map((c) => `${esc(c.date)} · ${esc(c.city)}, ${esc(c.country)}`).join("<br>") || "–";
  if (CLOSED.length) { $("closedWrap").hidden = false; $("closedList").innerHTML = Portal.closedList(CLOSED); }

  Portal.loadStats((stats) => {
    let total = 0, open = 0;
    OPEN.forEach((cf) => cf.positions.forEach((p) => {
      total += p.slots; open += Portal.open(stats, cf.id, p.role, p.slots).open;
    }));
    $("statTotal").textContent = total;
    $("statOpen").textContent = open;
    $("confCards").innerHTML = OPEN.length === 1
      ? Portal.confCard(OPEN[0], stats) + Portal.tracksCard(OPEN[0])
      : OPEN.map((cf) => Portal.confCard(cf, stats)).join("");
  });
})();
