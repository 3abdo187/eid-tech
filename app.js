(function () {
  "use strict";
  var menuButton = document.querySelector(".menu-btn");
  var nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "فتح القائمة");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav a[href^='#']"));
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
// Hide floating WhatsApp near footer so it never covers footer links.
(function(){var f=document.querySelector('.wa-float'),ft=document.querySelector('.footer');if(!f||!ft||!('IntersectionObserver' in window))return;new IntersectionObserver(function(e){f.classList.toggle('is-hidden',e[0].isIntersecting)},{threshold:.08}).observe(ft);})();

/* Eid Tech Cinematic interactions: lightweight, desktop-rich, mobile-light. */
(function(){
  "use strict";
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var intro=document.getElementById("cine-intro");
  if(intro){
    var seen=false;
    try{seen=sessionStorage.getItem("eidtech-intro")==="1";}catch(e){}
    var close=function(){intro.classList.add("is-done");try{sessionStorage.setItem("eidtech-intro","1");}catch(e){}setTimeout(function(){intro.remove();},650);};
    if(seen||reduced){intro.remove();}
    else{
      intro.querySelector(".cine-skip").addEventListener("click",close);
      setTimeout(close,window.innerWidth<821?1250:1900);
    }
  }
  var bar=document.querySelector(".scroll-progress i"),ticking=false;
  function progress(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    if(bar)bar.style.transform="scaleX("+(max>0?Math.min(1,h.scrollTop/max):0)+")";
    ticking=false;
  }
  document.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(progress);}},{passive:true});
  progress();

  var tabs=document.querySelectorAll("[data-showcase]");
  tabs.forEach(function(tab){
    tab.addEventListener("click",function(){
      tabs.forEach(function(t){t.setAttribute("aria-selected",String(t===tab));});
      document.querySelectorAll("[data-panel]").forEach(function(panel){
        var active=panel.getAttribute("data-panel")===tab.getAttribute("data-showcase");
        panel.hidden=!active;panel.classList.toggle("is-active",active);
      });
    });
  });

  if(reduced||!window.matchMedia("(min-width:1025px) and (pointer:fine)").matches)return;
  document.querySelectorAll(".product-card,.feature-card,.reason,.shot-card").forEach(function(card){
    card.addEventListener("pointermove",function(e){
      var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform="perspective(1000px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave",function(){card.style.transform="";});
  });
  document.querySelectorAll(".btn").forEach(function(btn){
    btn.addEventListener("pointermove",function(e){
      var r=btn.getBoundingClientRect();
      btn.style.transform="translate("+((e.clientX-r.left-r.width/2)*.08)+"px,"+((e.clientY-r.top-r.height/2)*.14)+"px)";
    });
    btn.addEventListener("pointerleave",function(){btn.style.transform="";});
  });
})();
