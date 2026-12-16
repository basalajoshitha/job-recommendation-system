"use strict";
// Change this if your Tomcat context path is not /jobrec
const API = "/jobrec/api/";
const $ = (id) => document.getElementById(id);

function show(text, ok) {
  const m = $("msg");
  m.textContent = text;
  m.className = ok ? "ok" : "error";
}

// Escape user-supplied text before putting it in innerHTML (prevents XSS).
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function api(url, method = "GET", form = null) {
  const opts = { method };
  if (form) opts.body = new URLSearchParams(new FormData(form));
  const res = await fetch(url, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

function enterDashboard(user) {
  $("authView").hidden = true;
  $("dashView").hidden = false;
  $("logoutBtn").hidden = false;
  $("postCard").hidden = user.role !== "RECRUITER";
  $("recBtn").hidden = user.role !== "JOB_SEEKER";
  show("Welcome, " + user.name, true);
  loadJobs();
}

function render(jobs, withScore) {
  $("results").innerHTML = jobs.length ? jobs.map((j) => `
    <div class="card job">
      <div>
        <h3>${esc(j.title)} — ${esc(j.company)}</h3>
        <small>${esc(j.location)} · ${esc(j.salary)}</small>
        ${withScore
          ? `<small><span class="badge ${j.score >= 60 ? "rec" : "low"}">${esc(j.label)} (${j.score}%)</span>
             ${j.missing ? "Missing: " + esc(j.missing) : "You have every required skill"}</small>`
          : `<small>Skills: ${esc(j.requiredSkills)}</small>`}
      </div>
      <button data-apply="${j.jobId}">Apply</button>
    </div>`).join("") : '<div class="card">No jobs found.</div>';
}

async function loadJobs(form) {
  const q = form ? new URLSearchParams(new FormData(form)).toString() : "";
  try { render(await api(API + "jobs?" + q), false); }
  catch (e) { show(e.message, false); }
}

$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try { enterDashboard(await api(API + "login", "POST", e.target)); }
  catch (err) { show(err.message, false); }
});

$("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try { show((await api(API + "register", "POST", e.target)).message + " Please log in.", true); e.target.reset(); }
  catch (err) { show(err.message, false); }
});

$("postForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try { show((await api(API + "jobs", "POST", e.target)).message, true); e.target.reset(); loadJobs(); }
  catch (err) { show(err.message, false); }
});

$("searchForm").addEventListener("submit", (e) => { e.preventDefault(); loadJobs(e.target); });

$("recBtn").addEventListener("click", async () => {
  try { render(await api(API + "recommendations"), true); }
  catch (err) { show(err.message, false); }
});

$("results").addEventListener("click", async (e) => {
  const id = e.target.dataset.apply;
  if (!id) return;
  try {
    const body = new FormData(); body.append("jobId", id);
    const res = await fetch(API + "apply", { method: "POST", body: new URLSearchParams(body) });
    const data = await res.json();
    show(res.ok ? data.message : data.error, res.ok);
  } catch (err) { show("Request failed", false); }
});

$("logoutBtn").addEventListener("click", async () => {
  await api(API + "login", "DELETE").catch(() => {});
  location.reload();
});
