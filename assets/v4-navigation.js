(() => {
  if (document.getElementById("v4-menu-toggle")) return;
  const projects = [
    ["01","LeadMASTER","/showcase/leadmaster/"],
    ["02","PROCTORAVA","/showcase/proctorava/"],
    ["03","Jels Kitchenwares","/showcase/jels-kitchenwares/"],
    ["04","HR Information System","/showcase/hr-information-system/"],
    ["05","Master AI","/showcase/master-ai/"],
    ["06","Knowledge Center","/showcase/knowledge-center/"],
    ["07","BOLEKpad","/showcase/bolekpad/"],
    ["08","Online Printing Store","/showcase/online-printing-store/"],
    ["09","Developers Playground","/showcase/developers-playground/"]
  ];
  const toggle = document.createElement("button");
  toggle.id = "v4-menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label","Open site menu");
  toggle.setAttribute("aria-expanded","false");
  toggle.setAttribute("aria-controls","v4-menu-layer");
  toggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const layer = document.createElement("div");
  layer.id = "v4-menu-layer";
  layer.setAttribute("aria-hidden","true");
  layer.innerHTML = '<nav id="v4-menu-panel" aria-label="Portfolio navigation"><div class="v4-menu-top"><div><div class="v4-menu-brand">JELVAN RICOLCOL</div><div class="v4-menu-version">Portfolio · Version 4</div></div><button id="v4-menu-close" type="button" aria-label="Close site menu">×</button></div><p class="v4-menu-section-label">Explore</p><div class="v4-menu-links" id="v4-menu-projects"></div><div class="v4-menu-actions"><a class="v4-menu-action primary" href="/contact/">Contact</a><a class="v4-menu-action" href="/Jelvan_Ricolcol_Resume.pdf" target="_blank" rel="noopener">View résumé ↗</a><a class="v4-menu-action" href="/">Home</a></div><div class="v4-menu-social"><a href="https://github.com/DevJel" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://my.linkedin.com/in/jelvanricolcol" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:rjelvan.bdm@operavaglobal.com">Email ↗</a></div></nav>';
  const list = layer.querySelector("#v4-menu-projects");
  list.innerHTML = projects.map(([n,label,href]) => '<a class="v4-menu-link" href="'+href+'"><span>'+n+'</span>'+label+'</a>').join("");
  document.body.append(toggle,layer);
  const close = () => {
    layer.classList.remove("is-open");
    layer.setAttribute("aria-hidden","true");
    toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label","Open site menu");
    document.body.classList.remove("v4-menu-open");
  };
  const open = () => {
    layer.classList.add("is-open");
    layer.setAttribute("aria-hidden","false");
    toggle.setAttribute("aria-expanded","true");
    toggle.setAttribute("aria-label","Close site menu");
    document.body.classList.add("v4-menu-open");
    layer.querySelector("#v4-menu-close").focus();
  };
  toggle.addEventListener("click",() => layer.classList.contains("is-open") ? close() : open());
  layer.querySelector("#v4-menu-close").addEventListener("click",close);
  layer.addEventListener("click",event => { if(event.target === layer) close(); });
  layer.querySelectorAll("a").forEach(link => link.addEventListener("click",close));
  document.addEventListener("keydown",event => {
    if(event.key === "Escape" && layer.classList.contains("is-open")) { close(); toggle.focus(); }
  });
})();
