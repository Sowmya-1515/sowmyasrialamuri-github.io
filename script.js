(function(){
  const root=document.documentElement;
  const yearEl=document.getElementById("year");
  const navToggle=document.getElementById("navToggle");
  const navMenu=document.getElementById("navMenu");
  const themeToggle=document.getElementById("themeToggle");
  const themeIcon=document.getElementById("themeIcon");
  const form=document.getElementById("contactForm");
  const formNote=document.getElementById("formNote");
  const modal=document.getElementById("projectModal");
  const modalClose=document.getElementById("modalClose");
  const modalTitle=document.getElementById("modalTitle");
  const modalBody=document.getElementById("modalBody");
  const modalTags=document.getElementById("modalTags");

  // Resume-based social handle (edit to your exact URL if needed)
  const linkedinUrl="https://www.linkedin.com/in/sowmyasrialamuri";
  const linkedinLink=document.getElementById("linkedinLink");
  const linkedinLink2=document.getElementById("linkedinLink2");
  if(linkedinLink)linkedinLink.href=linkedinUrl;
  if(linkedinLink2)linkedinLink2.href=linkedinUrl;

  // Footer year
  if(yearEl)yearEl.textContent=new Date().getFullYear();

  // Mobile nav
  if(navToggle && navMenu){
    navToggle.addEventListener("click",()=>{
      const isOpen=navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded",String(isOpen));
    });
    navMenu.addEventListener("click",(e)=>{
      const t=e.target;
      if(t && t.classList && t.classList.contains("nav__link")){
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded","false");
      }
    });
    document.addEventListener("click",(e)=>{
      const insideNav=navMenu.contains(e.target) || navToggle.contains(e.target);
      if(!insideNav){
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded","false");
      }
    });
  }

  // Theme toggle with persistence
  const savedTheme=localStorage.getItem("theme");
  if(savedTheme==="light" || savedTheme==="dark"){
    setTheme(savedTheme);
  }else{
    // default: dark
    setTheme("dark");
  }

  function setTheme(mode){
    if(mode==="light"){
      root.setAttribute("data-theme","light");
      if(themeIcon)themeIcon.textContent="☀️";
    }else{
      root.removeAttribute("data-theme");
      if(themeIcon)themeIcon.textContent="🌙";
    }
    localStorage.setItem("theme",mode);
  }

  if(themeToggle){
    themeToggle.addEventListener("click",()=>{
      const isLight=root.getAttribute("data-theme")==="light";
      setTheme(isLight ? "dark" : "light");
    });
  }

  // Active nav link on scroll
  const sections=[...document.querySelectorAll("section[id]")];
  const navLinks=[...document.querySelectorAll(".nav__link")];

  const sectionObserver=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id=entry.target.getAttribute("id");
        navLinks.forEach(a=>{
          a.classList.toggle("active",a.getAttribute("href")==="#" + id);
        });
      }
    });
  },{root:null,threshold:0.45});

  sections.forEach(s=>sectionObserver.observe(s));

  // Reveal on scroll
  const revealEls=[...document.querySelectorAll(".reveal")];
  const revealObserver=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("isVisible");
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.15});
  revealEls.forEach(el=>revealObserver.observe(el));

  // Project modal
  function openModal({title,body,tags}){
    modalTitle.textContent=title;
    modalBody.textContent=body;
    modalTags.innerHTML="";
    tags.split(",").map(s=>s.trim()).filter(Boolean).forEach(t=>{
      const chip=document.createElement("span");
      chip.className="chip";
      chip.textContent=t;
      modalTags.appendChild(chip);
    });
    modal.classList.add("isOpen");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
  }
  function closeModal(){
    modal.classList.remove("isOpen");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow="";
  }

  document.querySelectorAll(".projectBtn").forEach(btn=>{
    btn.addEventListener("click",()=>{
      openModal({
        title:btn.dataset.title || "Project",
        body:btn.dataset.body || "",
        tags:btn.dataset.tags || ""
      });
    });
  });

  if(modalClose)modalClose.addEventListener("click",closeModal);
  if(modal){
    modal.addEventListener("click",(e)=>{
      if(e.target && e.target.dataset && e.target.dataset.close==="true"){
        closeModal();
      }
    });
  }
  document.addEventListener("keydown",(e)=>{
    if(e.key==="Escape" && modal.classList.contains("isOpen"))closeModal();
  });

  // Contact form (front-end only)
  if(form){
    form.addEventListener("submit",(e)=>{
      e.preventDefault();
      const fd=new FormData(form);
      const name=(fd.get("name")||"").toString().trim();
      const email=(fd.get("email")||"").toString().trim();
      const message=(fd.get("message")||"").toString().trim();

      if(!name || !email || !message){
        formNote.textContent="Please fill out all fields.";
        return;
      }

      // Simulated send
      form.reset();
      formNote.textContent="Message captured locally. Connect this to a backend (EmailJS/Formspree) to send for real.";
    });
  }
})();