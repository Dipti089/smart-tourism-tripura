const AUTH = {
  mode: "demo",
  firebase: { apiKey: "AIzaSyAinnwtIh1GmNUUYxov7N3uyePWg8hh_MY", authDomain: "smart-tourism-tripura.firebaseapp.com", projectId: "smart-tourism-tripura", appId: "1:354436333003:web:2cd28285eaedad044c4a4e" }
};

const LOGIN_PAGES = ["plan"];            // add "trips", "fast", "feedback" here to lock them too
const OTP_VALID_MIN = 5, OTP_MAX_TRIES = 3, RESEND_SEC = 30;

const isOrganizerPC = () => ["localhost", "127.0.0.1", "[::1]", ""].includes(location.hostname);
function currentUser() { try { return JSON.parse(localStorage.getItem("stt_user")) || null; } catch (e) { return null; } }
function logout() { try { localStorage.removeItem("stt_user"); } catch (e) { /* ignore */ } state.plan = null; authBar(); location.hash = "#/"; }
const maskPhone = (p) => "+91 " + p.slice(0, 2) + "XXXXXX" + p.slice(-2);

let __login = { step: 1, phone: "", otp: "", exp: 0, tries: 0, sentAt: 0, conf: null, msg: "" };
let __next = "#/plan";

function guardRoute(page) {
  if (page === "admin" && !isOrganizerPC()) {
    return [() => `<div class="wrap section"><div class="empty"><b>The Admin page is only available on the organizer's computer.</b><br><a href="#/">Back to Home</a></div></div>`];
  }
  if (page === "login" || (LOGIN_PAGES.includes(page) && !currentUser())) {
    if (page !== "login") __next = location.hash;
    return [pageLogin, afterLogin];
  }
  return null;
}

function authBar() {
  const box = document.getElementById("authBox"); if (!box) return;
  const u = currentUser();
  box.innerHTML = u ? `<span class="muted">${esc(maskPhone(u.phone))}</span> <button class="btn sm ghost" type="button" id="logoutBtn">Log out</button>` : '<a class="btn sm" href="#/login">Log in</a>';
  const b = document.getElementById("logoutBtn"); if (b) b.addEventListener("click", logout);
}

function pageLogin() {
  const u = currentUser(), L = __login;
  if (u) return `<div class="pagehead"><div class="wrap"><h1>You are logged in</h1><p>${esc(maskPhone(u.phone))}</p></div></div><div class="wrap section"><div class="panel" style="max-width:460px"><a class="btn" href="#/plan">Plan a trip</a> <button class="btn ghost" type="button" id="logoutBtn2">Log out</button></div></div>`;
  const head = `<div class="pagehead"><div class="wrap"><h1>Log in to plan your trip</h1><p>You can browse all places without logging in. Planning a trip needs your mobile number.</p></div></div>`;
  if (L.step === 1) return `${head}<div class="wrap section"><form class="panel" id="phoneF" style="max-width:460px">
    <label class="f"><span>Mobile number</span><div class="phone"><span>+91</span><input id="phone" inputmode="numeric" maxlength="10" placeholder="10-digit number" value="${esc(L.phone)}" required autocomplete="tel-national"></div></label>
    ${L.msg ? `<p class="warn">${esc(L.msg)}</p>` : ""}
    <button class="btn" type="submit" id="sendBtn">Send OTP</button><div id="recap"></div>
    <p class="muted" style="font-size:.85rem">${AUTH.mode === "demo" ? "Demo mode: no SMS is sent, the OTP appears on the next screen." : "We will send a 6-digit OTP by SMS."}</p></form></div>`;
  const left = Math.max(0, RESEND_SEC - Math.floor((Date.now() - L.sentAt) / 1000));
  return `${head}<div class="wrap section"><form class="panel" id="otpF" style="max-width:460px">
    <p>Enter the 6-digit OTP sent to <b>${esc(maskPhone(L.phone))}</b>. <a href="#" id="chg">Change number</a></p>
    ${AUTH.mode === "demo" ? `<div class="demo-otp">Demo mode, no SMS sent. Your OTP is <b>${esc(L.otp)}</b></div>` : ""}
    <label class="f"><span>OTP</span><input id="otp" inputmode="numeric" maxlength="6" placeholder="6-digit OTP" required autocomplete="one-time-code"></label>
    ${L.msg ? `<p class="warn">${esc(L.msg)}</p>` : ""}
    <button class="btn" type="submit">Verify and continue</button>
    <button class="btn ghost" type="button" id="resend" ${left ? "disabled" : ""}>${left ? `Resend in ${left}s` : "Resend OTP"}</button></form></div>`;
}

function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load Firebase. Check your internet.")); document.head.appendChild(s); }); }
async function sendOtp(phone) {
  const L = __login;
  if (AUTH.mode === "firebase") {
    if (!window.firebase) { await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"); await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"); }
    if (!firebase.apps.length) firebase.initializeApp(AUTH.firebase);
    if (window.__rv) { try { window.__rv.clear(); } catch (e) { /* ignore */ } }
    window.__rv = new firebase.auth.RecaptchaVerifier("recap", { size: "invisible" });
    L.conf = await firebase.auth().signInWithPhoneNumber("+91" + phone, window.__rv);
  } else {
    L.otp = String(Math.floor(100000 + Math.random() * 900000));
  }
  L.phone = phone; L.exp = Date.now() + OTP_VALID_MIN * 60000; L.tries = 0; L.sentAt = Date.now(); L.step = 2; L.msg = "";
}
function afterLogin() {
  const L = __login, lo = document.getElementById("logoutBtn2"); if (lo) lo.addEventListener("click", logout);
  const pf = document.getElementById("phoneF");
  if (pf) pf.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ph = document.getElementById("phone").value.trim(), btn = document.getElementById("sendBtn");
    if (!/^[6-9]\d{9}$/.test(ph)) { L.phone = ph; L.msg = "Enter a valid 10-digit Indian mobile number."; render(true); return; }
    btn.disabled = true; btn.textContent = "Sending...";
    try { await sendOtp(ph); } catch (err) { L.phone = ph; L.msg = err.message || "Could not send OTP. Try again."; }
    render(true);
  });
  const of = document.getElementById("otpF");
  if (of) {
    const tick = setInterval(() => { const b = document.getElementById("resend"); if (!b) return clearInterval(tick); const left = Math.max(0, RESEND_SEC - Math.floor((Date.now() - L.sentAt) / 1000)); b.disabled = left > 0; b.textContent = left ? `Resend in ${left}s` : "Resend OTP"; }, 1000);
    document.getElementById("chg").addEventListener("click", (e) => { e.preventDefault(); L.step = 1; L.msg = ""; render(true); });
    document.getElementById("resend").addEventListener("click", async () => { try { await sendOtp(L.phone); } catch (err) { L.msg = err.message; } render(true); });
    of.addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = document.getElementById("otp").value.trim();
      if (Date.now() > L.exp) { L.msg = "This OTP has expired. Tap Resend OTP."; render(true); return; }
      let ok = false;
      if (AUTH.mode === "firebase") { try { await L.conf.confirm(code); ok = true; } catch (err) { ok = false; } } else ok = code === L.otp;
      if (!ok) {
        L.tries++;
        if (L.tries >= OTP_MAX_TRIES) { L.step = 1; L.msg = "Too many wrong attempts. Please start again."; } else L.msg = `Wrong OTP. ${OTP_MAX_TRIES - L.tries} attempt(s) left.`;
        render(true); return;
      }
      try { localStorage.setItem("stt_user", JSON.stringify({ phone: L.phone, ts: Date.now() })); } catch (err) { /* ignore */ }
      __login = { step: 1, phone: "", otp: "", exp: 0, tries: 0, sentAt: 0, conf: null, msg: "" };
      authBar(); toast("Logged in");
      const to = __next && __next !== "#/login" ? __next : "#/plan";
      if (location.hash === to) render(); else location.hash = to;
    });
  }
}