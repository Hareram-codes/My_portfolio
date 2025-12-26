
/* ==========================================
FILE: script.js
========================================== */

// Particle background (lightweight canvas particles)
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const DPR = window.devicePixelRatio || 1;

function resizeCanvas(){
  canvas.width = window.innerWidth * DPR;
  canvas.height = window.innerHeight * DPR;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.scale(DPR, DPR);
}

window.addEventListener('resize', ()=>{ resizeCanvas(); initParticles(); });

function initParticles(){
  particles = [];
  const count = Math.round(Math.max(window.innerWidth, window.innerHeight) / 45);
  for(let i=0;i<count;i++){
    particles.push({
      x: Math.random()*window.innerWidth,
      y: Math.random()*window.innerHeight,
      r: Math.random()*2 + 0.6,
      vx: (Math.random()-0.5)*0.4,
      vy: (Math.random()-0.5)*0.4,
      hue: 180 + Math.random()*80
    });
  }
}

function drawParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let p of particles){
    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.hue},80%,60%,0.08)`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fill();
  }
  // lines
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      let a = particles[i], b = particles[j];
      let dx = a.x-b.x, dy=a.y-b.y, d = Math.sqrt(dx*dx+dy*dy);
      if(d<120){
        ctx.beginPath();
        ctx.strokeStyle = `hsla(${(a.hue+b.hue)/2},70%,60%,${1 - d/120} )`;
        ctx.lineWidth = 0.6; ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
  }
}

function updateParticles(){
  for(let p of particles){
    p.x += p.vx; p.y += p.vy;
    if(p.x < -20) p.x = window.innerWidth + 20;
    if(p.x > window.innerWidth + 20) p.x = -20;
    if(p.y < -20) p.y = window.innerHeight + 20;
    if(p.y > window.innerHeight + 20) p.y = -20;
  }
}

function loop(){ drawParticles(); updateParticles(); requestAnimationFrame(loop); }
resizeCanvas(); initParticles(); loop();

// Custom cursor
const cursor = document.querySelector('.cursor');
window.addEventListener('mousemove', (e)=>{
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Typing effect
const typingEl = document.querySelector('.typing-text');
const roles = ["MERN Stack Developer", "Frontend Engineer", "UI/UX Enthusiast"];
let r=0,ch=0,del=false;
function typeLoop(){
  const txt = roles[r];
  typingEl.textContent = txt.slice(0,ch);
  if(!del){ ch++; if(ch>txt.length){ del=true; setTimeout(typeLoop,1200); return; }} else { ch--; if(ch<0){ del=false; r=(r+1)%roles.length; setTimeout(typeLoop,400); return; }}
  setTimeout(typeLoop, del?40:90);
}
typeLoop();

// Smooth reveal — ScrollReveal used for heavier elements
ScrollReveal().reveal('.hero-left, .hero-right', {origin:'bottom', distance:'30px', duration:900, interval:80});
ScrollReveal().reveal('.about-text, .small-card, .skill-block, .timeline-item, .project', {origin:'bottom', distance:'30px', duration:900, interval:80});

// Theme toggle (simple class switch)
const themeSwitch = document.getElementById('themeSwitch');
themeSwitch.addEventListener('change', ()=>{
  document.body.classList.toggle('light');
  if(document.body.classList.contains('light')){
    document.documentElement.style.setProperty('--bg-1','#f7fafc');
    document.documentElement.style.setProperty('--bg-2','#eef2ff');
    document.documentElement.style.setProperty('--muted','#24303b');
    document.documentElement.style.setProperty('--glass','rgba(2,6,23,0.03)');
  } else {
    document.documentElement.style.removeProperty('--bg-1');
    document.documentElement.style.removeProperty('--bg-2');
    document.documentElement.style.removeProperty('--muted');
    document.documentElement.style.removeProperty('--glass');
  }
});

// // Modal preview
// function openPreview(btn){
//   const article = btn.closest('.project');
//   const data = JSON.parse(article.dataset.proj);
//   const modal = document.getElementById('modal');
//   const card = modal.querySelector('.modal-card');
//   card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div><h3 style=\"margin:0;color:var(--accent)\">${data.title}</h3><div style=\"color:var(--muted)\">${data.tech}</div></div><button class=\"btn ghost\" onclick=\"closeModal()\">Close</button></div><p style=\"color:var(--muted)\">${data.desc}</p><div style=\"margin-top:12px;display:flex;gap:8px\"><a class=\"btn primary\" href=\"https://expence-tracker-sooty.vercel.app\">Live Demo</a><a class=\"btn ghost\" href=\"https://github.com/Hareram-codes\">View Code</a></div>`;
//   modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
  
// }
// function closeModal(){ const modal = document.getElementById('modal'); modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
// document.getElementById('modal').addEventListener('click',(e)=>{ if(e.target.id==='modal') closeModal(); });


/* ==========================================
   EMAILJS - CONTACT FORM
========================================== */

emailjs.init("7YZYccTIq_iPEFaGj");

// Select form + status
const form = document.getElementById("contact-form");
const statusBox = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim()

  // Clear old status
  statusBox.textContent = "";
  statusBox.style.color = "var(--muted)";

  // Validation
  if (!name || !email || !message) {
    return showStatus("Please fill in all fields.", "error");
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return showStatus("Please enter a valid email address.", "error");
  }

  // Disable button + loading state
  const btn = form.querySelector("button");
  btn.disabled = true;
  btn.style.opacity = "0.6";
  btn.textContent = "Sending...";

  try {
    await emailjs.send("service_y1jvf3g", "template_zwzuwdx", {
      from_name: name,
      reply_to: email,
      message: message
    });

    showStatus("Message sent successfully!", "success");
    form.reset();

  } catch (error) {
    console.error("EmailJS Error:", error);
    showStatus("Something went wrong. Try again later.", "error");
  } finally {
    btn.disabled = false;
    btn.style.opacity = "1";
    btn.textContent = "Send Message";
  }
});

function showStatus(msg, type) {
  statusBox.textContent = msg;
  statusBox.style.color = type === "success" ? "#5ef0d3" : "#ff6b6b";

  statusBox.animate(
    [{ opacity: 0 }, { opacity: 1 }],
    { duration: 250, easing: "ease-out" }
  );
}

// Resume download — using actual PDF file
document.getElementById('downloadResume').addEventListener('click', () => {
  const resumeUrl = 'assets/Hareram_Patel_Resume.pdf'; // path to your PDF
  const a = document.createElement('a');
  a.href = resumeUrl;
  a.download = 'Hareram_Patel_Resume.pdf';
  a.click();
});



// Initialize after load
window.addEventListener('load', ()=>{ resizeCanvas(); initParticles(); });


/* ==========================================
END OF FILES
========================================== */
