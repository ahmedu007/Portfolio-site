(function(){
  "use strict";

  /* hello, console snooper */
  var accent = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent").trim() || "#ff7a59";
  console.log(
    "%c👋 Oh heyy! Nice to see you here.\n" +
    "%cAre you a fellow dev? A recruiter? Either way, welcome in.\n\n" +
    "%cWhilst you're here, why not check the Lighthouse score? 😄\n" +
    "%cLast I looked it was 100s across the board — Performance, Accessibility, Best Practices, SEO.\n" +
    "%cDon't take my word for it: https://pagespeed.web.dev/analysis?url=https://umair.dev\n\n" +
    "%cThis site is plain HTML, CSS and JavaScript. No framework, no build step.\n" +
    "%cTry ⌘K / Ctrl+K, or pick a different accent from the dots in the header.\n\n" +
    "%cSay hello: hello@umair.dev · github.com/ahmedu007",
    "font-size:16px;font-weight:800;color:" + accent,
    "font-size:13px;line-height:1.6",
    "font-size:13px;line-height:1.6",
    "font-size:13px;line-height:1.6;font-weight:600;color:" + accent,
    "font-size:12px;line-height:1.6;font-family:monospace;color:" + accent,
    "font-size:12px;line-height:1.6;opacity:.75",
    "font-size:12px;line-height:1.6;opacity:.75",
    "font-size:13px;line-height:1.6;font-weight:600"
  );

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* year */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* toast */
  var toast = document.getElementById("toast"), toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
  }

  /* copy email */
  function copyEmail(){
    var email = "hello@umair.dev";
    function done(){ showToast("Copied — " + email); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(email).then(done, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = email; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch(e){ showToast(email); }
      document.body.removeChild(ta);
    }
  }
  document.getElementById("copyEmail").addEventListener("click", copyEmail);
  document.querySelectorAll("[data-copy]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var text = btn.getAttribute("data-copy");
      function done(){ showToast("Copied — " + text); }
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done, function(){ showToast(text); });
      } else { showToast(text); }
    });
  });

  /* mobile menu */
  var menu = document.getElementById("mobileMenu");
  var menuOpenBtn = document.getElementById("menuOpen");
  var menuCloseBtn = document.getElementById("menuClose");
  function openMenu(){
    menu.hidden = false;
    requestAnimationFrame(function(){ menu.classList.add("open"); });
    menuOpenBtn.setAttribute("aria-expanded","true");
    document.body.style.overflow = "hidden";
    menuCloseBtn.focus();
  }
  function closeMenu(){
    menu.classList.remove("open");
    menuOpenBtn.setAttribute("aria-expanded","false");
    document.body.style.overflow = "";
    setTimeout(function(){ if(!menu.classList.contains("open")) menu.hidden = true; }, reduced ? 0 : 230);
    menuOpenBtn.focus();
  }
  menuOpenBtn.addEventListener("click", openMenu);
  menuCloseBtn.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){
      menu.classList.remove("open");
      menuOpenBtn.setAttribute("aria-expanded","false");
      document.body.style.overflow = "";
      menu.hidden = true;
    });
  });

  /* reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)){
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  }

  /* terminal line-by-line reveal */
  var termLines = document.querySelectorAll("#termBody .line");
  if (!reduced && "IntersectionObserver" in window){
    var termIO = new IntersectionObserver(function(entries){
      if (!entries[0].isIntersecting) return;
      termIO.disconnect();
      termLines.forEach(function(l, i){
        l.style.animation = "riseIn .35s ease " + (0.24 * i) + "s both";
      });
    }, { threshold: 0.35 });
    termIO.observe(document.getElementById("termBody"));
  }

  /* ---------- accent: one shared state for site + phone ----------
     The phone bug was two sources of truth: the preview read a private
     --demo-accent while the phone tabs/segments/slider (and the whole
     site) read --accent, so picking a colour in the phone left half the
     phone coral. Now --demo-accent is var(--accent) in CSS and every
     picker (header, mobile menu, phone, command palette) writes here. */
  var ACCENTS = {
    coral:  { name:"Coral",       hex:"#ff7a59" },
    lime:   { name:"Lime",        hex:"#c6f24e" },
    powder: { name:"Powder blue", hex:"#a9c6e4" },
    violet: { name:"Violet",      hex:"#b388ff" },
    amber:  { name:"Amber",       hex:"#ffb454" }
  };
  var currentAccent = document.documentElement.getAttribute("data-accent");
  if (!ACCENTS[currentAccent]) currentAccent = "coral";

  /* ---------- component playground demo ---------- */
  var demo = { radius:18, density:"comfortable", variant:"solid", theme:"dark" };
  var phoneScreen = document.getElementById("phoneScreen");
  var demoPreview = document.getElementById("demoPreview");
  var radiusRange = document.getElementById("radiusRange");
  var radiusOut = document.getElementById("radiusOut");
  function renderDemo(){
    var space = demo.density === "compact" ? 10 : 16;
    phoneScreen.style.setProperty("--demo-radius", demo.radius + "px");
    phoneScreen.style.setProperty("--demo-space", space + "px");
    demoPreview.setAttribute("data-theme", demo.theme);
    demoPreview.setAttribute("data-variant", demo.variant);
    radiusOut.textContent = demo.radius + "px";
    document.querySelectorAll("[data-accent-id]").forEach(function(sw){
      sw.setAttribute("aria-pressed", String(sw.getAttribute("data-accent-id") === currentAccent));
    });
    document.getElementById("accentOut").textContent = ACCENTS[currentAccent].name;
    document.querySelectorAll("[data-control]").forEach(function(group){
      var key = group.getAttribute("data-control");
      group.querySelectorAll("button").forEach(function(btn){
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-value") === demo[key]));
      });
    });
    document.getElementById("tokAccent").textContent = ACCENTS[currentAccent].hex;
    document.getElementById("tokRadius").textContent = demo.radius + "px";
    document.getElementById("tokSpace").textContent = space + "px";
    document.getElementById("tokVariant").textContent = demo.variant;
    document.getElementById("tokTheme").textContent = demo.theme;
  }
  var accentAnimTimer = null;
  function setAccent(id, persist){
    if (!ACCENTS[id]) return;
    currentAccent = id;
    if (!reduced){
      document.documentElement.classList.add("accent-animating");
      clearTimeout(accentAnimTimer);
      accentAnimTimer = setTimeout(function(){
        document.documentElement.classList.remove("accent-animating");
      }, 340);
    }
    document.documentElement.setAttribute("data-accent", id);
    if (persist){
      try { window.localStorage.setItem("umair.dev-accent", id); } catch (e) { /* sandboxed: choice lasts this visit */ }
    }
    var favicon = document.getElementById("favicon");
    if (favicon){
      favicon.href = "data:image/svg+xml," + encodeURIComponent(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>" +
        "<rect width='64' height='64' rx='14' fill='#0d0b0d'/>" +
        "<text x='30' y='44' font-family='Arial,sans-serif' font-size='38' font-weight='800' fill='#f4f4f0' text-anchor='middle'>u</text>" +
        "<circle cx='47' cy='42' r='5' fill='" + ACCENTS[id].hex + "'/></svg>");
    }
    renderDemo();
  }
  document.querySelectorAll("[data-accent-id]").forEach(function(sw){
    sw.addEventListener("click", function(){
      setAccent(sw.getAttribute("data-accent-id"), true);
    });
  });
  radiusRange.addEventListener("input", function(){
    demo.radius = parseInt(radiusRange.value, 10);
    renderDemo();
  });
  document.querySelectorAll("[data-control]").forEach(function(group){
    var key = group.getAttribute("data-control");
    group.querySelectorAll("button").forEach(function(btn){
      btn.addEventListener("click", function(){
        demo[key] = btn.getAttribute("data-value");
        renderDemo();
      });
    });
  });
  document.getElementById("previewBtn").addEventListener("click", function(){
    showToast("Preview button — " + demo.variant + " variant, " + ACCENTS[currentAccent].name.toLowerCase() + " accent.");
  });
  /* phone tabs: Controls / Tokens */
  var phoneTabs = Array.prototype.slice.call(document.querySelectorAll(".phone-tabs [role='tab']"));
  function selectPhoneTab(tab, focus){
    phoneTabs.forEach(function(t){
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  phoneTabs.forEach(function(tab, i){
    tab.addEventListener("click", function(){ selectPhoneTab(tab, false); });
    tab.addEventListener("keydown", function(ev){
      var next = null;
      if (ev.key === "ArrowRight") next = phoneTabs[(i + 1) % phoneTabs.length];
      if (ev.key === "ArrowLeft") next = phoneTabs[(i - 1 + phoneTabs.length) % phoneTabs.length];
      if (next){ ev.preventDefault(); selectPhoneTab(next, true); }
    });
  });
  /* live clock */
  function tickClock(){
    var now = new Date();
    var hh = String(now.getHours()).padStart(2,"0"), mm = String(now.getMinutes()).padStart(2,"0");
    document.getElementById("phoneClock").textContent = hh + ":" + mm;
  }
  tickClock(); setInterval(tickClock, 30000);
  setAccent(currentAccent, false);

  function openMailto(url){
    var a = document.createElement("a");
    a.href = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  /* ---------- contact form -> Web3Forms ---------- */
  var contactForm = document.getElementById("contactForm");
  var fStatus = document.getElementById("fStatus");
  var fSubmit = document.getElementById("fSubmit");
  var fSubmitLabel = fSubmit.innerHTML;
  contactForm.addEventListener("submit", function(ev){
    ev.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var email = document.getElementById("fEmail").value.trim();
    var subject = document.getElementById("fSubject").value.trim();
    var message = document.getElementById("fMessage").value.trim();
    if (!name || !subject || !message){
      fStatus.textContent = "Add your name, a subject and a message first.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      fStatus.textContent = "That email address doesn't look right — I need it to reply to you.";
      document.getElementById("fEmail").focus();
      return;
    }
    fSubmit.disabled = true;
    fSubmit.textContent = "Sending…";
    fStatus.textContent = "";
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: contactForm.querySelector("[name=access_key]").value,
        name: name,
        email: email,
        subject: subject,
        message: message,
        from_name: name + " via umair.dev",
        botcheck: contactForm.querySelector("[name=botcheck]").checked
      })
    }).then(function(res){ return res.json(); }).then(function(data){
      if (data && data.success){
        contactForm.reset();
        fStatus.textContent = "Sent — thanks, I'll get back to you soon.";
        showToast("Message sent");
      } else {
        throw new Error("Web3Forms rejected the submission");
      }
    }).catch(function(){
      fStatus.textContent = "That didn't go through. Email me directly at hello@umair.dev instead.";
    }).then(function(){
      fSubmit.disabled = false;
      fSubmit.innerHTML = fSubmitLabel;
    });
  });

  /* ---------- command palette ---------- */
  var backdrop = document.getElementById("paletteBackdrop");
  var pInput = document.getElementById("paletteInput");
  var pList = document.getElementById("paletteList");
  var commands = [
    { label:"Go to Work", hint:"#work", run:function(){ go("#work"); } },
    { label:"Go to Experience", hint:"#experience", run:function(){ go("#experience"); } },
    { label:"Go to Skills", hint:"#skills", run:function(){ go("#skills"); } },
    { label:"Go to About", hint:"#about", run:function(){ go("#about"); } },
    { label:"Go to Notes", hint:"#notes", run:function(){ go("#notes"); } },
    { label:"Go to Contact", hint:"#contact", run:function(){ go("#contact"); } },
    { label:"Back to top", hint:"#top", run:function(){ go("#top"); } },
    { label:"Copy email address", hint:"hello@umair.dev", run:copyEmail },
    { label:"Email Umair", hint:"mailto", run:function(){ openMailto("mailto:hello@umair.dev"); } },
    { label:"Open LinkedIn", hint:"/in/umair170", run:function(){ window.open("https://www.linkedin.com/in/umair170/","_blank","noopener"); } },
    { label:"Open GitHub", hint:"ahmedu007", run:function(){ window.open("https://github.com/ahmedu007","_blank","noopener"); } },
    { label:"Open X", hint:"@umair170", run:function(){ window.open("https://x.com/umair170","_blank","noopener"); } }
  ];
  Object.keys(ACCENTS).forEach(function(id){
    commands.push({
      label:"Accent: " + ACCENTS[id].name, hint:ACCENTS[id].hex,
      run:function(){ setAccent(id, true); showToast("Accent — " + ACCENTS[id].name); }
    });
  });
  var filtered = commands.slice(), activeIdx = 0, lastFocus = null;
  function go(hash){
    var el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    history.pushState(null, "", hash);
  }
  function renderPalette(){
    pList.innerHTML = "";
    if (!filtered.length){
      var empty = document.createElement("li");
      empty.className = "p-empty"; empty.textContent = "No matching commands.";
      pList.appendChild(empty); return;
    }
    filtered.forEach(function(cmd, i){
      var li = document.createElement("li");
      li.setAttribute("role","option");
      if (i === activeIdx) li.className = "active";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = "";
      var label = document.createElement("span"); label.textContent = cmd.label;
      var hint = document.createElement("span"); hint.className = "p-hint"; hint.textContent = cmd.hint;
      btn.appendChild(label); btn.appendChild(hint);
      btn.addEventListener("click", function(){ closePalette(); cmd.run(); });
      /* Hover only moves the highlight. Re-rendering here would destroy the
         button under the cursor and rebuild it, so the click never lands. */
      btn.addEventListener("mouseenter", function(){
        activeIdx = i;
        pList.querySelectorAll("li").forEach(function(item, j){
          item.classList.toggle("active", j === i);
        });
      });
      li.appendChild(btn);
      pList.appendChild(li);
    });
  }
  function openPalette(){
    lastFocus = document.activeElement;
    backdrop.classList.add("open");
    pInput.value = ""; filtered = commands.slice(); activeIdx = 0;
    renderPalette();
    document.body.style.overflow = "hidden";
    pInput.focus();
  }
  function closePalette(){
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.getElementById("paletteOpen").addEventListener("click", openPalette);
  backdrop.addEventListener("click", function(ev){ if (ev.target === backdrop) closePalette(); });
  pInput.addEventListener("input", function(){
    var q = pInput.value.trim().toLowerCase();
    filtered = commands.filter(function(c){
      return (c.label + " " + c.hint).toLowerCase().indexOf(q) !== -1;
    });
    activeIdx = 0; renderPalette();
  });
  pInput.addEventListener("keydown", function(ev){
    if (ev.key === "ArrowDown"){ ev.preventDefault(); activeIdx = Math.min(filtered.length - 1, activeIdx + 1); renderPalette(); }
    else if (ev.key === "ArrowUp"){ ev.preventDefault(); activeIdx = Math.max(0, activeIdx - 1); renderPalette(); }
    else if (ev.key === "Enter"){
      ev.preventDefault();
      if (filtered[activeIdx]){ var cmd = filtered[activeIdx]; closePalette(); cmd.run(); }
    }
  });
  document.addEventListener("keydown", function(ev){
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k"){
      ev.preventDefault();
      backdrop.classList.contains("open") ? closePalette() : openPalette();
    } else if (ev.key === "Escape"){
      if (backdrop.classList.contains("open")) closePalette();
      else if (menu.classList.contains("open")) closeMenu();
    }
  });
})();
