/* Draws the team page from assets/data/team.js.
   No need to edit this file to change photos or seasons. */
(function () {
  if (typeof TEAM === "undefined" || !TEAM.length) return;

  var i = 0;
  var hero = document.getElementById("team-hero");
  var seasonEl = document.getElementById("season");
  var badge = document.getElementById("season-badge");
  var list = document.getElementById("departments");
  var prev = document.getElementById("prev");
  var next = document.getElementById("next");

  function comingSoon() {
    var p = document.createElement("p");
    p.className = "muted";
    p.textContent = "Team photo coming soon.";
    return p;
  }

  function department(d) {
    var sec = document.createElement("section");
    sec.className = "dept";

    var head = document.createElement("div");
    head.className = "dept__head";
    var bar = document.createElement("span");
    bar.className = "dept__bar";
    var h = document.createElement("h3");
    h.textContent = d.name;
    head.appendChild(bar); head.appendChild(h);
    sec.appendChild(head);

    if (d.description) {
      var desc = document.createElement("p");
      desc.className = "dept__desc";
      desc.textContent = d.description;
      sec.appendChild(desc);
    }

    // Department group photo. If the file does not exist yet, a notice is shown.
    var media;
    if (d.photo) {
      var photo = document.createElement("img");
      photo.className = "dept__photo";
      photo.src = d.photo;
      photo.alt = d.name + " department, " + TEAM[i].season;
      photo.onerror = function () { photo.replaceWith(comingSoon()); };
      media = photo;
    } else {
      media = comingSoon();
    }

    // With "feature", the photo goes on the left and the text box on the right
    if (d.feature) {
      var row = document.createElement("div");
      row.className = "dept__feature";
      var box = document.createElement("div");
      box.className = "dept__box";
      if (d.feature.title) {
        var bt = document.createElement("h4");
        bt.textContent = d.feature.title;
        box.appendChild(bt);
      }
      if (d.feature.text) {
        var bp = document.createElement("p");
        bp.textContent = d.feature.text;
        box.appendChild(bp);
      }
      // With "people", large names with the role below
      if (d.feature.people) {
        box.classList.add("dept__box--people");
        d.feature.people.forEach(function (p) {
          var item = document.createElement("div");
          item.className = "dept__person";
          var pn = document.createElement("span");
          pn.className = "dept__person-name";
          pn.textContent = p.name;
          var pr = document.createElement("span");
          pr.className = "dept__person-role";
          pr.textContent = p.role;
          item.appendChild(pn); item.appendChild(pr);
          box.appendChild(item);
        });
      }
      row.appendChild(media); row.appendChild(box);
      sec.appendChild(row);
    } else {
      sec.appendChild(media);
    }
    return sec;
  }

  function render() {
    var s = TEAM[i];
    seasonEl.textContent = s.season;
    badge.style.visibility = i === 0 ? "visible" : "hidden";
    // While a season has no group photo, a photo of the boat is shown.
    var fallback = "images/boat/team-default.jpg";
    var pre = new Image();
    var shown = i;  // if the season changes while it loads, this photo is not applied
    // The photo goes into the --photo variable, which the CSS uses for the header
    pre.onload = function () {
      if (shown !== i) return;
      hero.style.setProperty("--photo", "url('" + pre.src + "')");
      hero.style.setProperty("--photo-pos", s.photoPosition || "45%");
    };
    pre.onerror = function () { if (pre.src.indexOf(fallback) === -1) pre.src = fallback; };
    pre.src = s.teamPhoto || fallback;
    list.innerHTML = "";
    s.departments.forEach(function (d) { list.appendChild(department(d)); });
    prev.disabled = i >= TEAM.length - 1;
    next.disabled = i <= 0;
  }

  prev.addEventListener("click", function () { if (i < TEAM.length - 1) { i++; render(); } });
  next.addEventListener("click", function () { if (i > 0) { i--; render(); } });
  render();
})();
