/* Nueva Vida Bakery - shared engine. VINTAGE BADGE pack. */
(function(){
  "use strict";
  var NAP = {
    name:"Nueva Vida Bakery",
    phone:"(208) 466-9491",
    tel:"+12084669491",
    addr:"1424 2nd St S",
    city:"Nampa, ID 83651",
    maps:"https://www.google.com/maps/place/Nueva+Vida+Bakery/@43.576371,-116.557782,17z",
    fb:"https://www.facebook.com/people/Nueva-Vida-Bakery/",
    rating:"4.5", reviews:"306"
  };
  // hours: 0=Sun..6=Sat -> [openMin, closeMin] or null
  var HRS = {0:[540,900],1:[540,1200],2:[540,1200],3:[540,1200],4:[540,1200],5:[540,1200],6:[540,1020]};
  var DAYNAMES=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  var NAV = [
    {label:"Home", href:"index.html"},
    {label:"Our Counters", href:"menu.html"},
    {label:"Gallery", href:"index.html#gallery"},
    {label:"Our Story", href:"index.html#story"},
    {label:"Journal", href:"blog.html"}
  ];

  var REVIEWS = [
    {n:"Jose Torres", w:"Local Guide", d:"3 months ago", r:5, t:"Best place to buy sweet bread and tamales and fresh made flour tortillas and Tacos and burritos extra. The owners are awesome."},
    {n:"D Mark Bickmore", w:"Local Guide", d:"4 months ago", r:5, t:"The tacos were delicious! The lady who took our order was super friendly. Fuego!"},
    {n:"Lesley Eckles", w:"Local Guide", d:"a year ago", r:5, t:"Nueva Vida Bakery has the best tortillas! Delicious and fresh. Check out their sweet breads and cookies too. Products from Mexico. Cakes for Dia de Los Reyes, but you must order in advance."},
    {n:"Matthew Pfeiffer", w:"Local Guide", d:"3 years ago", r:5, t:"The tacos here are great, all the regular tacos are very good. The Adobada, Carnitas, Chorizo, Asada, and Pollo are all good. But they also have Chicharrones, and both Rojo and Verde! Their Chicharrones verde is great. And this is all coming from a little bakery and carniceria."},
    {n:"C.M. Grant", w:"Local Guide", d:"6 years ago", r:5, t:"This is by far my favorite place for Mexican food. Sopes, Tacos, Tortas, baked goods, you name it! I have tried most of their food and have never been let down. I will even get a few pounds of carne asada, pre cut, for camping trips."},
    {n:"Foothill Films", w:"Local Guide", d:"3 years ago", r:5, t:"Authentic tortillas made without any hydrogenated oils. Sweets made the old fashion way. When you crave authentic ingredients, head to Nueva Vida Bakery!"},
    {n:"Roberto Martinez", w:"Local Guide", d:"4 years ago", r:5, t:"The freshly made flour tortillas are one of the best in the treasure valley! We have bought tamales from them before and they were amazing."}
  ];

  var ICONS = {
    pin:'<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 18.9 6.1 22l1.2-6.5L2.5 9.4l6.6-.9z"/>',
    wheat:'<path d="M12 2v20M12 6c-2-2-5-2-5-2s0 3 2 5M12 6c2-2 5-2 5-2s0 3-2 5M12 12c-2-2-5-2-5-2s0 3 2 5M12 12c2-2 5-2 5-2s0 3-2 5M12 18c-2-2-5-2-5-2s0 3 2 5M12 18c2-2 5-2 5-2s0 3-2 5"/>',
    flame:'<path d="M12 2s5 4 5 9a5 5 0 0 1-10 0c0-1.5.6-2.8 1.3-3.8C9 9 9.5 10 11 10c0-3 1-6 1-8z"/>',
    knife:'<path d="M3 21l9-9M14 10l6-6a2.8 2.8 0 0 0-4-4l-6 6M14 10l-4-4"/>',
    leaf:'<path d="M11 20A7 7 0 0 1 9 6c4-3 9-3 12-3 0 3 0 8-3 12a7 7 0 0 1-7 2zM6 18C9 15 12 12 16 9"/>',
    bag:'<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    bread:'<path d="M5 11a4 4 0 0 1 4-4h6a4 4 0 0 1 0 14H9a4 4 0 0 1-4-4z"/><path d="M9 9v10M13 9v10"/>',
    cake:'<path d="M4 20h16v-7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3z"/><path d="M4 14c2 1.5 4 1.5 6 0s4-1.5 6 0 4 0 0 0"/><path d="M12 7V4"/>',
    taco:'<path d="M3 18a9 9 0 0 1 18 0z"/><path d="M3 18h18"/>',
    check:'<path d="M20 6L9 17l-5-5"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    quote:'<path d="M7 7h4v6H7zM5 13c0 3 2 4 2 4M13 7h4v6h-4zM11 13c0 3 2 4 2 4"/>'
  };
  function svg(name, cls){ return '<svg class="'+(cls||'ic')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>'; }

  function fmt(min){ var h=Math.floor(min/60), m=min%60; var ap=h>=12?"PM":"AM"; var hh=h%12; if(hh===0)hh=12; return hh+(m?(":"+(m<10?"0":"")+m):"")+" "+ap; }

  function liveStatus(){
    var now=new Date(); var day=now.getDay(); var cur=now.getHours()*60+now.getMinutes();
    var today=HRS[day]; var open=false, msg="", sub="";
    if(today && cur>=today[0] && cur<today[1]){
      open=true; var mins=today[1]-cur;
      msg="Open now"; sub="Closes "+fmt(today[1])+" · fresh pan dulce on the shelves";
      var hh=Math.floor(mins/60), mm=mins%60;
      return {open:true, headline:msg, sub:sub, count:"Closing in "+ (hh? hh+"h ":"")+mm+"m"};
    } else {
      // find next opening
      for(var i=0;i<8;i++){
        var d=(day+i)%7; var h=HRS[d]; if(!h) continue;
        if(i===0 && cur<h[0]){
          var diff=h[0]-cur; var hh=Math.floor(diff/60), mm=diff%60;
          return {open:false, headline:"Opens today", sub:"We open at "+fmt(h[0]), count:"Opens in "+(hh? hh+"h ":"")+mm+"m"};
        }
        if(i>0){
          var label=(i===1?"tomorrow":DAYNAMES[d]);
          return {open:false, headline:"Closed right now", sub:"Opens "+label+" at "+fmt(h[0]), count:"See you "+label};
        }
      }
    }
    return {open:false, headline:"Closed", sub:"", count:""};
  }

  function renderStatusPanel(el){
    if(!el) return;
    function paint(){
      var s=liveStatus();
      el.innerHTML =
        '<div class="nv-live__ring '+(s.open?"is-open":"is-closed")+'" aria-hidden="true"><span></span></div>'+
        '<div class="nv-live__body">'+
          '<div class="nv-live__tag">'+(s.open?"We are open":"Come back soon")+'</div>'+
          '<div class="nv-live__head">'+s.headline+'</div>'+
          '<div class="nv-live__sub">'+s.sub+'</div>'+
          '<div class="nv-live__count">'+s.count+'</div>'+
        '</div>';
      el.setAttribute("aria-label","Bakery status: "+s.headline+". "+s.sub);
    }
    paint();
    if(!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      el.classList.add("nv-anim");
    }
    setInterval(paint, 60000);
  }

  function stars(r){ var s=""; for(var i=0;i<5;i++){ s+='<svg class="st '+(i<r?"on":"off")+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+ICONS.star+'</svg>'; } return s; }

  function hoursRows(){
    var groups=[["Mon to Fri",HRS[1]],["Saturday",HRS[6]],["Sunday",HRS[0]]];
    return groups.map(function(g){ return '<div class="hr"><span>'+g[0]+'</span><span>'+fmt(g[1][0])+" to "+fmt(g[1][1])+'</span></div>'; }).join("");
  }

  function header(active){
    var links=NAV.map(function(n){
      var is=(n.label.toLowerCase()===(active||"").toLowerCase());
      return '<a href="'+n.href+'" class="nv-nl'+(is?" is-active":"")+'">'+n.label+'</a>';
    }).join("");
    return ''+
    '<div class="nv-ann">'+
      '<span>'+svg("pin","ic sm")+' '+NAP.addr+', '+NAP.city+'</span>'+
      '<span class="nv-ann__sep">·</span>'+
      '<span id="nv-ann-status">'+svg("clock","ic sm")+' Fresh daily</span>'+
      '<span class="nv-ann__sep">·</span>'+
      '<a href="tel:'+NAP.tel+'">'+svg("phone","ic sm")+' '+NAP.phone+'</a>'+
    '</div>'+
    '<header class="nv-hd">'+
      '<a href="index.html" class="nv-brand" aria-label="Nueva Vida Bakery home">'+
        '<span class="nv-brand__mark">NV</span>'+
        '<span class="nv-brand__txt"><span class="nv-brand__n">Nueva Vida</span><span class="nv-brand__s">Bakery · Nampa</span></span>'+
      '</a>'+
      '<nav class="nv-nav" aria-label="Primary">'+links+'</nav>'+
      '<div class="nv-hd__cta">'+
        '<a class="nv-btn nv-btn--ghost" href="tel:'+NAP.tel+'">'+svg("phone","ic sm")+' Call</a>'+
        '<a class="nv-btn nv-btn--solid" href="menu.html">See the Counters</a>'+
      '</div>'+
      '<button class="nv-burger" aria-label="Open menu" aria-expanded="false">'+
        '<span></span><span></span><span></span>'+
      '</button>'+
    '</header>'+
    '<div class="nv-mobile" hidden>'+
      links+
      '<a class="nv-btn nv-btn--solid" href="tel:'+NAP.tel+'">'+svg("phone","ic sm")+' Call '+NAP.phone+'</a>'+
    '</div>';
  }

  function footer(){
    return ''+
    '<footer class="nv-ft">'+
      '<div class="nv-ft__grid">'+
        '<div>'+
          '<div class="nv-ft__brand"><span class="nv-brand__mark">NV</span> Nueva Vida Bakery</div>'+
          '<p class="nv-ft__tag">Panaderia · Tortilleria · Taqueria · Carniceria. A family run corner of Nampa baking fresh pan dulce and pressing flour tortillas every single day.</p>'+
          '<div class="nv-badge-mini">'+stars(5)+'<span>'+NAP.rating+' · '+NAP.reviews+' Google reviews</span></div>'+
        '</div>'+
        '<div>'+
          '<h4>Visit the shop</h4>'+
          '<p><a href="'+NAP.maps+'" target="_blank" rel="noopener">'+NAP.addr+'<br>'+NAP.city+'</a></p>'+
          '<p><a href="tel:'+NAP.tel+'">'+NAP.phone+'</a></p>'+
          '<p><a href="'+NAP.fb+'" target="_blank" rel="noopener">Find us on Facebook</a></p>'+
        '</div>'+
        '<div>'+
          '<h4>Hours</h4>'+
          '<div class="nv-ft__hrs">'+hoursRows()+'</div>'+
        '</div>'+
        '<div>'+
          '<h4>Our counters</h4>'+
          '<a href="pasteleria.html">Pan Dulce &amp; Cakes</a>'+
          '<a href="tortilleria.html">Tortilleria</a>'+
          '<a href="taqueria.html">Taqueria</a>'+
          '<a href="carniceria.html">Carniceria</a>'+
          '<a href="tamales.html">Tamales &amp; Antojitos</a>'+
          '<a href="mercadito.html">Mexican Market</a>'+
        '</div>'+
      '</div>'+
      '<div class="nv-ft__base"><span>© '+(new Date().getFullYear())+' Nueva Vida Bakery, Nampa Idaho. All rights reserved.</span><span>Pan fresco todos los dias.</span></div>'+
    '</footer>';
  }

  function reviewCard(rv, cls){
    return '<figure class="'+(cls||"nv-rev")+'">'+
      '<div class="nv-rev__stars">'+stars(rv.r)+'</div>'+
      '<blockquote>'+rv.t+'</blockquote>'+
      '<figcaption><span class="nv-rev__n">'+rv.n+'</span><span class="nv-rev__m">'+rv.d+' · Google</span></figcaption>'+
    '</figure>';
  }

  function mount(){
    var h=document.querySelector("[data-nv-header]"); if(h) h.innerHTML=header(h.getAttribute("data-active"));
    var f=document.querySelector("[data-nv-footer]"); if(f) f.innerHTML=footer();

    // featured review grid
    var grid=document.querySelector("[data-nv-reviews-grid]");
    if(grid){ grid.innerHTML=REVIEWS.slice(0,6).map(function(r){return reviewCard(r,"nv-rev");}).join(""); }
    // carousel (duplicate for infinite)
    var car=document.querySelector("[data-nv-reviews-carousel]");
    if(car){ var seq=REVIEWS.concat(REVIEWS); car.innerHTML=seq.map(function(r){return reviewCard(r,"nv-rev nv-rev--mini");}).join(""); }
    // per-page 2 reviews
    var pair=document.querySelector("[data-nv-reviews-pair]");
    if(pair){ var a=parseInt(pair.getAttribute("data-a")||"0",10); pair.innerHTML=[REVIEWS[a%REVIEWS.length],REVIEWS[(a+1)%REVIEWS.length]].map(function(r){return reviewCard(r,"nv-rev");}).join(""); }
    // hours block
    var hb=document.querySelector("[data-nv-hours]"); if(hb) hb.innerHTML=hoursRows();
    // rating chip fills
    document.querySelectorAll("[data-nv-stars]").forEach(function(e){ e.innerHTML=stars(5); });
    // icons
    document.querySelectorAll("[data-ic]").forEach(function(e){ e.innerHTML=svg(e.getAttribute("data-ic"), e.getAttribute("data-ic-cls")||"ic"); });
    // live status feature
    renderStatusPanel(document.querySelector("[data-nv-live]"));
    // tiny annobar status
    var ann=document.getElementById("nv-ann-status");
    if(ann){ var s=liveStatus(); ann.innerHTML=svg("clock","ic sm")+" "+(s.open?("Open · "+s.headline.replace("Open now","til "+fmt(HRS[new Date().getDay()][1]))):s.headline); if(s.open) ann.innerHTML=svg("clock","ic sm")+" Open now"; }

    // mobile nav
    var burger=document.querySelector(".nv-burger"), mobile=document.querySelector(".nv-mobile");
    if(burger&&mobile){
      burger.addEventListener("click",function(){
        var open=mobile.hasAttribute("hidden")?false:true;
        if(open){ mobile.setAttribute("hidden",""); burger.setAttribute("aria-expanded","false"); burger.classList.remove("is-x"); }
        else { mobile.removeAttribute("hidden"); burger.setAttribute("aria-expanded","true"); burger.classList.add("is-x"); }
      });
      mobile.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){mobile.setAttribute("hidden","");burger.setAttribute("aria-expanded","false");burger.classList.remove("is-x");});});
    }
    // reveal on scroll
    if("IntersectionObserver" in window && !(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("nv-in");io.unobserve(e.target);}});},{threshold:0.12});
      document.querySelectorAll(".nv-rise").forEach(function(e){io.observe(e);});
    } else { document.querySelectorAll(".nv-rise").forEach(function(e){e.classList.add("nv-in");}); }
  }
  if(document.readyState!=="loading") mount(); else document.addEventListener("DOMContentLoaded",mount);
})();
