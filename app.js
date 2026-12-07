/* 24 Scheme KTU portal logic. You should not need to edit this file.
   Public texts: content.js.  Firebase keys: firebase-config.js. */
(function () {
  "use strict";
  var P = window.PORTAL;
  var cfg = window.FIREBASE_CONFIG || {};
  var LEVEL = { mini: "Mini project", major: "Major project" };
  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------- public content ---------------- */
  function renderPublic() {
    $("#brandName").textContent = P.name;
    $("#heroEyebrow").textContent = P.hero.eyebrow;
    $("#heroTitle").textContent = P.hero.title;
    $("#heroText").textContent = P.hero.text;
    $("#footText").textContent = "© " + new Date().getFullYear() + " " + P.name;

    var y = P.youtube;
    $("#ytFrame").src = "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent("UU" + y.channelId.slice(2));
    $("#ytChannel").href = y.url;
    $("#ytChannel").textContent = "Open " + y.handle;
    $("#ytSubscribe").href = y.url + "?sub_confirmation=1";

    $("#cats").innerHTML = P.categories.map(function (c) {
      return '<article class="glass cat" id="cat-' + esc(c.id) + '"><h3>' + c.icon + " " + esc(c.name) + '</h3><p class="muted">' + esc(c.intro) + '</p><ul class="items">' +
        c.items.map(function (i) {
          return '<li><span class="badge ' + esc(i.level) + '">' + esc(LEVEL[i.level] || i.level) + "</span><div><strong>" + esc(i.title) + "</strong><p>" + esc(i.blurb) + "</p></div></li>";
        }).join("") + "</ul></article>";
    }).join("");

    $("#contactBox").innerHTML = '<p>Questions? Call or message us.</p><p><a href="tel:' + esc(P.contact.phone.replace(/[^\d+]/g, "")) + '">' + esc(P.contact.phone) + '</a></p>' +
      '<div class="btns"><a class="btn primary" href="https://wa.me/' + esc(P.contact.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a></div>';
  }

  /* ---------------- student area ---------------- */
  var box = $("#studentBox");
  var auth = null, db = null, recaptcha = null, confirmation = null;
  var pending = { reg: "", phone: "" };
  var busy = false;

  function msg(cls, text) { var n = $("#note"); if (n) n.innerHTML = '<p class="notice ' + cls + '">' + esc(text) + "</p>"; }

  function errText(e) {
    var c = (e && e.code) || "";
    var map = {
      "auth/invalid-phone-number": "That phone number is not valid.",
      "auth/too-many-requests": "Too many tries. Please wait a while and try again.",
      "auth/invalid-verification-code": "That code is wrong. Please check the SMS and try again.",
      "auth/code-expired": "That code has expired. Please request a new one.",
      "auth/captcha-check-failed": "Security check failed. Please refresh the page and try again.",
      "auth/operation-not-allowed": "Phone login is not switched on in Firebase yet.",
      "auth/unauthorized-domain": "This website address is not added to Firebase authorised domains yet.",
      "auth/quota-exceeded": "The SMS limit has been reached. Please try again later.",
      "auth/network-request-failed": "No internet connection. Please try again."
    };
    return map[c] || ("Something went wrong" + (c ? " (" + c + ")" : "") + ". Please try again.");
  }

  function viewSetup() {
    box.innerHTML = '<p>Student login is being set up. Please check back soon, or contact us on <a href="tel:' + esc(P.contact.phone.replace(/[^\d+]/g, "")) + '">' + esc(P.contact.phone) + "</a>.</p>";
  }

  function viewStep1() {
    box.innerHTML = '<form id="f1" novalidate>' +
      '<label for="reg">University registration number</label><input id="reg" type="text" autocomplete="off" autocapitalize="characters" maxlength="15" placeholder="e.g. MES24CE001">' +
      '<label for="ph">Mobile number</label><div class="phone-row"><span class="prefix">+91</span><input id="ph" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="10-digit number"></div>' +
      '<label class="check"><input id="ack" type="checkbox"><span>I understand this registration number will be linked to this mobile number permanently. Only the admin can change it later.</span></label>' +
      '<button class="btn primary" id="send" type="submit">Send OTP</button><div id="note" role="status"></div></form>';
    $("#f1").addEventListener("submit", sendOtp);
  }

  function viewStep2() {
    box.innerHTML = '<form id="f2" novalidate><p>We sent a 6-digit code to <strong>' + esc(pending.phone) + '</strong>.</p>' +
      '<label for="otp">Enter OTP</label><input id="otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6">' +
      '<button class="btn primary" id="verify" type="submit">Verify and log in</button> ' +
      '<button class="link-btn" id="back" type="button">Use a different number</button><div id="note" role="status"></div></form>';
    $("#f2").addEventListener("submit", verifyOtp);
    $("#back").addEventListener("click", function () { resetRecaptcha(); viewStep1(); });
    $("#otp").focus();
  }

  function resetRecaptcha() {
    try { if (recaptcha) recaptcha.clear(); } catch (e) { /* ignore */ }
    recaptcha = null; confirmation = null;
    $("#recaptcha-box").innerHTML = "";
  }

  function sendOtp(e) {
    e.preventDefault();
    var reg = $("#reg").value.replace(/\s+/g, "").toUpperCase();
    var digits = $("#ph").value.replace(/\D/g, "");
    if (!/^[A-Z0-9]{6,15}$/.test(reg)) return msg("bad", "Enter your registration number using letters and numbers only (6 to 15 characters).");
    if (!/^[6-9]\d{9}$/.test(digits)) return msg("bad", "Enter a valid 10-digit Indian mobile number.");
    if (!$("#ack").checked) return msg("bad", "Please tick the box to confirm the permanent link.");
    pending.reg = reg; pending.phone = "+91" + digits;
    var btn = $("#send"); btn.disabled = true; btn.textContent = "Sending...";
    resetRecaptcha();
    recaptcha = new firebase.auth.RecaptchaVerifier("recaptcha-box", { size: "invisible" });
    auth.signInWithPhoneNumber(pending.phone, recaptcha).then(function (c) {
      confirmation = c; viewStep2();
    }).catch(function (err) {
      resetRecaptcha(); btn.disabled = false; btn.textContent = "Send OTP"; msg("bad", errText(err));
    });
  }

  function verifyOtp(e) {
    e.preventDefault();
    var code = $("#otp").value.replace(/\D/g, "");
    if (code.length !== 6) return msg("bad", "Enter the 6-digit code.");
    var btn = $("#verify"); btn.disabled = true; btn.textContent = "Checking...";
    busy = true;
    confirmation.confirm(code).then(function (cred) {
      return pairAccount(pending.reg, cred.user.phoneNumber);
    }).then(function () {
      busy = false; refresh(auth.currentUser);
    }).catch(function (err) {
      busy = false;
      var text = err && err.pairing ? err.message : errText(err);
      auth.signOut().then(function () { resetRecaptcha(); viewStep1(); msg("bad", text); });
    });
  }

  /* One registration number <-> one phone number, forever (rules enforce it). */
  function pairAccount(reg, phone) {
    var regRef = db.collection("registrations").doc(reg);
    var phRef = db.collection("phones").doc(phone);
    function fail(text) { var e = new Error(text); e.pairing = true; return e; }
    return regRef.get().then(function (r) { return { r: r }; }, function (err) {
      if (err && err.code === "permission-denied") throw fail("This registration number is already linked to a different mobile number. Contact the admin on " + P.contact.phone + ".");
      throw err;
    }).then(function (x) {
      return phRef.get().then(function (p) {
        if (p.exists && p.data().regNo !== reg) throw fail("This mobile number is already linked to a different registration number. Contact the admin on " + P.contact.phone + ".");
        var ts = firebase.firestore.FieldValue.serverTimestamp();
        var batch = db.batch();
        if (!x.r.exists) batch.set(regRef, { phone: phone, createdAt: ts });
        if (!p.exists) batch.set(phRef, { regNo: reg, createdAt: ts });
        return batch.commit();
      });
    });
  }

  function refresh(user) {
    if (!user) { viewStep1(); return; }
    db.collection("phones").doc(user.phoneNumber).get().then(function (p) {
      if (!p.exists) { auth.signOut(); return; }
      viewUnlocked(user, p.data().regNo);
    }).catch(function () { auth.signOut(); viewStep1(); });
  }

  function viewUnlocked(user, reg) {
    var owner = user.phoneNumber === P.ownerPhone;
    box.innerHTML = '<div class="who"><span>Logged in as <strong>' + esc(reg) + "</strong> (" + esc(user.phoneNumber) + ')</span><button class="btn ghost" id="out" type="button">Log out</button></div>' +
      '<div id="plist"><p class="muted">Loading projects...</p></div><div id="note" role="status"></div>';
    $("#out").addEventListener("click", function () { auth.signOut().then(function () { resetRecaptcha(); viewStep1(); }); });
    db.collection("projects").get().then(function (snap) {
      var docs = []; snap.forEach(function (d) { docs.push(d.data()); });
      var list = $("#plist");
      if (!docs.length) {
        list.innerHTML = "<p>Full project details are coming soon.</p>" + (owner ? '<button class="btn primary" id="seed" type="button">Import starter projects</button>' : "");
        if (owner) $("#seed").addEventListener("click", importSeed);
        return;
      }
      list.innerHTML = P.categories.map(function (c) {
        var items = docs.filter(function (d) { return d.category === c.id; }).sort(function (a, b) { return a.title < b.title ? -1 : 1; });
        if (!items.length) return "";
        return '<div class="pgroup"><h3>' + c.icon + " " + esc(c.name) + '</h3><div class="pgrid">' + items.map(detail).join("") + "</div></div>";
      }).join("");
    }).catch(function () { $("#plist").innerHTML = '<p class="notice bad">Could not load the projects. Please refresh and try again.</p>'; });
  }

  function ul(arr) { return "<ul>" + (arr || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function detail(d) {
    return '<article class="glass pdetail"><span class="badge ' + esc(d.level) + '">' + esc(LEVEL[d.level] || d.level) + "</span><h3>" + esc(d.title) + "</h3><p>" + esc(d.overview) + "</p>" +
      "<h4>What you will need</h4>" + ul(d.components) + "<h4>What to measure or show</h4>" + ul(d.outcomes) + "</article>";
  }

  function importSeed() {
    var btn = $("#seed"); btn.disabled = true; btn.textContent = "Importing...";
    var batch = db.batch();
    P.seed.forEach(function (s) {
      var data = { category: s.category, level: s.level, title: s.title, overview: s.overview, components: s.components, outcomes: s.outcomes };
      batch.set(db.collection("projects").doc(s.id), data);
    });
    batch.commit().then(function () { refresh(auth.currentUser); }).catch(function (err) {
      btn.disabled = false; btn.textContent = "Import starter projects"; msg("bad", "Import failed: " + ((err && err.code) || "error") + ". Check your Firestore rules.");
    });
  }

  /* ---------------- start ---------------- */
  function start() {
    renderPublic();
    if (!cfg.apiKey || typeof firebase === "undefined") { viewSetup(); return; }
    firebase.initializeApp(cfg);
    auth = firebase.auth(); db = firebase.firestore();
    viewStep1();
    auth.onAuthStateChanged(function (user) { if (!busy && user) refresh(user); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
