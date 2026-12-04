(() => {
  const bissellStyle=document.createElement("style");bissellStyle.textContent=`:root{--navy:#061d3b;--blue:#075eb9;--sky:#e9f5ff;--cream:#fffaf0;--ink:#10243d;--yellow:#f6c945;--coral:#ef6c58}body{background:#fff;color:var(--ink)}.announcement{background:var(--navy);color:#fff;min-height:34px;display:flex;align-items:center;justify-content:center;font:700 10px/1 Inter;letter-spacing:.16em;text-transform:uppercase}.site-header{background:#fff;border-bottom:1px solid #dce8f2;box-shadow:0 3px 18px rgba(6,29,59,.05)}.header-inner{min-height:84px}.brand img{width:154px}.nav a{font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--navy)}.nav a:hover{color:var(--blue)}.btn-primary{background:var(--blue);border-radius:999px;box-shadow:0 8px 18px rgba(7,94,185,.18)}.hero{min-height:680px;background:#dceeff}.hero-slide:after{background:linear-gradient(90deg,rgba(6,29,59,.8),rgba(6,29,59,.2) 55%,rgba(6,29,59,.04))}.hero-copy h1{max-width:680px;font-size:clamp(42px,5.3vw,78px);letter-spacing:-.065em}.hero-copy p{max-width:480px;font-size:16px}.hero-controls{bottom:28px}.dots button{background:#fff;border-color:#fff}.dots button.active{background:var(--yellow);border-color:var(--yellow)}.section{padding:112px 0}.section:nth-of-type(even){background:var(--cream)}.section-head h2{letter-spacing:-.055em}.container-grid button{border-radius:20px;min-height:220px;box-shadow:0 14px 28px rgba(6,29,59,.12);transition:transform .25s ease,box-shadow .25s ease}.container-grid button:hover{transform:translateY(-5px);box-shadow:0 20px 36px rgba(6,29,59,.18)}.products{background:var(--sky)}.product{border-radius:18px;background:#fff;border:1px solid #d9e8f4;box-shadow:0 10px 25px rgba(6,29,59,.08)}.product-media{background:#f7fbff}.product:hover{box-shadow:0 18px 32px rgba(6,29,59,.14)}.product-tag{background:var(--yellow);color:var(--navy)}.finder{background:var(--navy);color:#fff}.finder h2,.finder .eyebrow{color:#fff}.about-art{background:var(--yellow);border-radius:0 26px 0 26px}.applications{background:#fff}.application-card{border-radius:18px;overflow:hidden}.quality{background:var(--sky)}.resources{background:var(--cream)}.quote{background:var(--blue);color:#fff}.footer{background:var(--navy);color:#dce8f2}.footer a{color:#fff}.footer a:hover{color:var(--yellow)}@media(max-width:720px){.announcement{font-size:8px;letter-spacing:.1em;padding:0 12px;text-align:center}.header-inner{min-height:70px}.brand img{width:126px}.hero{min-height:570px}.hero-copy h1{font-size:44px}.section{padding:76px 0}}`;document.head.append(bissellStyle);
  const referenceLayout=document.createElement("style");referenceLayout.textContent=`.site-header{position:absolute;top:34px;left:0;right:0;height:92px;padding-inline:max(38px,calc((100vw - 1520px)/2));background:linear-gradient(180deg,rgba(4,25,55,.72),rgba(4,25,55,0));border:0;box-shadow:none;color:#fff}.site-header nav a{color:#fff}.site-header nav a:after{background:#f6c945}.logo img{width:190px;filter:brightness(0) invert(1)}.quote-top{background:#075eb9}.menu{color:#fff}.hero{width:100%;max-width:none;margin:0;border-radius:0;height:min(820px,100vh);min-height:680px}.hero-slide:before{background:radial-gradient(circle at 78% 45%,#eff9ff 0 9%,#b7dbf4 36%,#4784b7 72%,#173d68)}.hero-slide:after{background:linear-gradient(90deg,rgba(4,25,55,.9),rgba(4,25,55,.54) 39%,rgba(4,25,55,.08) 72%,rgba(4,25,55,.14))}.slide-copy{padding-left:max(38px,calc((100vw - 1520px)/2));padding-right:4%;width:54%}.hero-main{right:max(5%,calc((100vw - 1520px)/2));width:47%;height:79%}.hero-secondary{right:38%;bottom:1%}.hero-proof{top:108px;right:max(38px,calc((100vw - 1520px)/2));border-radius:999px;background:#f6c945}.hero-controls{right:max(38px,calc((100vw - 1520px)/2))}@media(max-width:720px){.site-header{top:34px;height:76px;padding-inline:22px}.logo img{width:145px}.hero{height:700px;min-height:650px}.slide-copy{padding-left:28px;width:100%}.hero-proof{top:91px;right:22px}.hero-main{right:3%;width:80%;height:55%}.hero-controls{right:28px}}`;document.head.append(referenceLayout);
  const containerRail=document.createElement("style");containerRail.textContent=`body{background:#faf5ea}.container-section{background:#faf5ea;padding-top:125px;padding-bottom:125px;display:block}.container-section .section-intro{display:flex;align-items:end;justify-content:space-between;margin-bottom:38px}.container-section .section-intro>p:last-child{max-width:430px;margin:0}.container-grid{display:flex;gap:18px;overflow:hidden;border:0;margin:0}.container-grid button{flex:0 0 clamp(220px,18vw,285px);height:390px;min-height:0;padding:0 22px 25px;justify-content:end;align-items:flex-start;background-image:url('container-categories.png')!important;background-size:500% 100%!important;background-repeat:no-repeat;border:0;border-radius:22px;color:#fff;text-shadow:0 2px 10px rgba(4,25,55,.7)}.container-grid button:nth-child(1){background-position:0 0}.container-grid button:nth-child(2){background-position:25% 0}.container-grid button:nth-child(3){background-position:50% 0}.container-grid button:nth-child(4){background-position:75% 0}.container-grid button:nth-child(5){background-position:100% 0}.container-grid button:before{background:linear-gradient(180deg,transparent 45%,rgba(4,25,55,.8))}.container-grid button span,.container-grid button small{color:#fff!important}.container-grid button b{font-size:25px}.container-grid button i{color:#fff}.container-grid button:hover{transform:translateY(-7px)}@media(max-width:720px){.container-section{padding-top:80px;padding-bottom:80px}.container-section .section-intro{display:block}.container-grid{overflow-x:auto;padding-bottom:12px;scroll-snap-type:x mandatory}.container-grid button{flex-basis:245px;height:330px;scroll-snap-align:start}}`;document.head.append(containerRail);
  const editorialStyle=document.createElement("style");editorialStyle.textContent=`.container-section h2,.products h2,.finder h2,.about h2,.applications h2,.quality h2,.resources h2,.quote-section h2{font-family:Georgia,'Times New Roman',serif;font-weight:700;letter-spacing:-.045em}.products{background:#faf5ea;padding-top:112px}.product-window{width:min(1470px,calc(100% - 88px));margin-top:42px}.product{border:0;border-radius:20px;background:#fff;box-shadow:0 8px 24px rgba(6,29,59,.07);overflow:hidden}.product-image{height:360px;background:#fff}.product-copy{padding:22px 20px 24px}.product-copy h3{font-family:Georgia,'Times New Roman',serif;font-size:22px}.product-copy a{border-top:0;padding-top:10px}.product-image span{background:#ffd0b8;color:#9f402e;border-radius:999px}.finder{margin:0 5%;border-radius:26px;background:#fff;color:var(--navy);overflow:hidden;grid-template-columns:.8fr 1.2fr}.finder-art{background:#e5f3ff}.finder-copy{padding:78px}.finder-copy .eyebrow,.finder h2{color:var(--navy)}.finder-copy>p:not(.eyebrow){color:#5c7187}.finder-selects select{border:1px solid #d9e5ee;border-radius:4px}.finder .light{background:var(--blue);color:#fff;border-radius:999px}.finder-result{color:var(--blue)}.quality{background:#faf5ea}.quality-grid{background:#fff;border-radius:26px;overflow:hidden;padding:0 0 0 34px}.quality-visual{background:#e5f3ff}.resources{background:var(--navy)}.quote-section{background:#fff;border-radius:26px}.footer{width:100%;max-width:none;border-top:1px solid rgba(255,255,255,.12);padding:64px max(44px,calc((100vw - 1470px)/2)) 34px;background:var(--navy);color:#c5d5e5;grid-template-columns:1.3fr 1fr 1fr 1fr;align-items:start}.footer img{width:148px;filter:brightness(0) invert(1)}@media(max-width:720px){.finder{margin:0;border-radius:0}.finder-copy{padding:60px 28px}.quality-grid{padding:0;border-radius:0}.footer{grid-template-columns:1fr 1fr;padding:46px 22px 28px}.footer img{width:130px}}`;document.head.append(editorialStyle);
  const announcement=document.createElement("div");announcement.className="announcement";announcement.textContent="SGV FOILS  ·  ALUMINIUM FOIL LIDS  ·  INDUCTION SEALING WADS";document.body.prepend(announcement);
  const header=document.querySelector(".site-header");if(header){const search=document.createElement("form");search.className="header-search";search.setAttribute("role","search");search.innerHTML='<label class="sr-only" for="siteSearch">Search products</label><input id="siteSearch" type="search" placeholder="Search products, containers or applications"><button type="submit" aria-label="Search">⌕</button>';search.addEventListener("submit",e=>{e.preventDefault();document.querySelector("#products")?.scrollIntoView({behavior:"smooth"})});header.insertBefore(search,header.querySelector("nav"));}
  const hero=document.querySelector(".hero");if(hero){const trust=document.createElement("section");trust.className="trust-rail";trust.setAttribute("aria-label","SGV service advantages");trust.innerHTML='<strong>Sealing versatility.<br>Technical confidence.</strong><a href="#finder"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4h10l2 4v11H5V8l2-4Z"/><path d="M5 8h14M9 12h6"/></svg></span><b>Container compatibility</b></a><a href="#quality"><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></span><b>Quality-led manufacturing</b></a><a href="#quote"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h9l3 3v15H6V3Z"/><path d="M15 3v4h4M9 12h6M9 16h4"/></svg></span><b>Quote & sample support</b></a>';hero.insertAdjacentElement("afterend",trust)}
  const blackDeckerStyle=document.createElement("style");blackDeckerStyle.textContent=`.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.announcement{height:38px;background:#55c9dc;color:#08243f}.site-header{position:relative;top:auto;height:142px;padding:0 max(42px,calc((100vw - 1500px)/2));background:#fff;color:var(--navy);display:grid;grid-template-columns:220px minmax(320px,620px) auto;grid-template-rows:88px 54px;gap:0 34px;border-bottom:1px solid #e3e6e8}.logo{grid-column:1;grid-row:1;align-self:center}.logo img{width:205px;filter:none}.header-search{grid-column:2;grid-row:1;align-self:center;position:relative}.header-search input{width:100%;height:44px;border:1px solid #8c959c;border-radius:999px;padding:0 58px 0 20px;font:500 14px Inter;background:#fff}.header-search button{position:absolute;right:5px;top:5px;width:34px;height:34px;border:0;border-radius:50%;background:#075eb9;color:#fff;font-size:22px}.site-header nav{grid-column:1/4;grid-row:2;margin:0;border-top:1px solid #e4e7e9;display:flex;align-items:center;justify-content:center;gap:34px}.site-header nav a{color:var(--navy);font-size:13px}.quote-top{grid-column:3;grid-row:1;align-self:center;justify-self:end;border-radius:999px}.menu{grid-column:3;grid-row:1}.hero{height:690px;min-height:690px;background:#dce8ed}.hero-slide:before{top:230px;background:linear-gradient(120deg,#dbeaf3,#8fb9d4 48%,#234d76)}.hero-slide:after{top:230px;background:linear-gradient(90deg,rgba(5,27,53,.3),transparent 50%)}.slide-copy{left:0;right:0;top:0;bottom:auto;width:100%;height:230px;padding:38px max(42px,calc((100vw - 1500px)/2));display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-content:center;color:var(--navy);background:#fff}.slide-copy .eyebrow{grid-column:1;color:var(--navy);margin:0 0 5px;font-size:15px;letter-spacing:0}.slide-copy h1{grid-column:1;font:800 clamp(42px,4.2vw,68px)/.95 Manrope;letter-spacing:-.055em}.slide-copy h1 br{display:none}.slide-copy h1 em{font:inherit;color:inherit}.slide-copy>p:not(.eyebrow){display:none}.slide-copy .actions{grid-column:2;grid-row:1/3;align-self:center}.slide-copy .outline{display:none}.slide-copy .button{border-radius:999px;min-width:150px}.hero-slide>img{top:250px;height:420px;max-height:420px}.hero-main{width:45%;right:9%;transform:none}.hero-secondary{width:26%;right:46%;bottom:0;top:auto;height:260px}.slide-label{top:250px;color:#fff}.hero-proof{display:none}.hero-controls{left:max(42px,calc((100vw - 1500px)/2));right:auto;bottom:24px}.hero-controls button{border:0;border-radius:50%;background:#fff}.hero-foot{display:none}.trust-rail{min-height:116px;background:#edf0f1;display:grid;grid-template-columns:1.1fr repeat(3,1fr);align-items:center;gap:28px;padding:24px max(42px,calc((100vw - 1500px)/2));color:#111}.trust-rail strong{font:800 16px/1.05 Manrope}.trust-rail a{display:flex;align-items:center;gap:14px;font:700 13px Manrope}.trust-rail span{width:48px;height:48px;border:1px solid #6e7478;border-radius:50%;display:grid;place-items:center;font-size:20px}.trust-rail a:hover span{background:var(--blue);border-color:var(--blue);color:#fff}@media(max-width:1050px){.site-header{height:94px;display:flex;padding-inline:28px}.header-search{display:none}.site-header nav{position:absolute;top:94px;left:0;right:0;background:#fff;display:none!important;padding:24px}.site-header nav.open{display:flex!important}.logo img{width:175px}.hero{height:650px;min-height:650px}.slide-copy{height:210px}.hero-slide:before,.hero-slide:after{top:210px}.hero-slide>img{top:225px}.trust-rail{grid-template-columns:1fr 1fr}.trust-rail strong{grid-column:1/-1}}@media(max-width:720px){.announcement{height:34px}.site-header{top:auto;height:78px}.logo img{width:145px}.hero{height:670px;min-height:670px}.slide-copy{height:245px;padding:32px 24px;display:flex;align-items:flex-start}.slide-copy h1{font-size:40px}.slide-copy .actions{margin-top:18px}.hero-slide:before,.hero-slide:after{top:245px}.hero-slide>img{top:258px;height:330px}.hero-main{width:78%;right:3%}.hero-secondary{width:35%;right:58%;height:190px}.hero-controls{left:24px}.trust-rail{grid-template-columns:1fr;padding:28px 24px;gap:18px}.trust-rail strong{grid-column:auto}.trust-rail span{width:42px;height:42px}}`;document.head.append(blackDeckerStyle);
  const alignmentFix=document.createElement("style");alignmentFix.textContent=`:root{--blue:#1645a5}.announcement{background:#1645a5;color:#fff}.site-header{height:150px;grid-template-rows:92px 58px}.site-header nav{border-top:1px solid #e5e9ee;border-bottom:0;gap:clamp(28px,3vw,52px)}.site-header nav a{padding:19px 3px 17px;font:700 14px Inter;color:#132d50}.site-header nav a:after{bottom:10px}.header-search button,.quote-top,.button{background:#1645a5}.quote-top,.button{border-radius:999px;padding:14px 24px;box-shadow:0 8px 20px rgba(22,69,165,.2)}.quote-top:hover,.button:hover{background:#0d327e;box-shadow:0 12px 28px rgba(22,69,165,.28)}h1,h2,h3,.container-section h2,.section-head h2,.finder-copy h2,.about-copy h2,.quality-copy h2,.resource-grid h2,.quote-section h2,.product-copy h3,.application h3{font-family:Georgia,'Times New Roman',serif!important;letter-spacing:-.035em}.hero{height:650px;min-height:650px}.hero-slide:before{top:0}.hero-slide:after{top:0;background:linear-gradient(90deg,rgba(4,24,54,.88) 0%,rgba(4,24,54,.58) 42%,rgba(4,24,54,.08) 72%)}.slide-copy{top:0;bottom:0;height:100%;width:58%;padding:70px 6.5%;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;background:transparent;color:#fff}.slide-copy .eyebrow{color:#d4e6ff;margin-bottom:16px;font:700 13px Inter;letter-spacing:.12em}.slide-copy h1{font-size:clamp(46px,5vw,72px);line-height:.98;max-width:760px;color:#fff}.slide-copy h1 em{color:#fff}.slide-copy>p:not(.eyebrow){display:block;color:#e0eaf6;margin:22px 0 28px;max-width:470px}.slide-copy .actions{margin:0;align-self:auto}.hero-slide>img{top:4%;height:92%;max-height:none}.hero-main{width:47%;right:7%}.hero-secondary{width:25%;right:42%;bottom:-2%;top:auto;height:38%}.slide-label{top:28px;right:5%;color:#fff}.hero-controls{left:6.5%;bottom:24px}.hero-controls button{box-shadow:0 4px 15px rgba(4,24,54,.2)}.dots button.active{background:#1645a5;border-color:#1645a5}.eyebrow{color:#1645a5}.tabs button.active,.tabs button:hover,.finder .light{background:#1645a5;border-color:#1645a5}.product-copy a{color:#1645a5}.trust-rail span{color:#1645a5;border-color:#8796a8}@media(max-width:1050px){.site-header{height:94px}.site-header nav{top:94px;border-top:1px solid #e5e9ee}.slide-copy{width:68%;padding-left:5%}}@media(max-width:720px){.site-header{height:78px}.hero{height:670px;min-height:670px}.slide-copy{top:auto;bottom:0;height:58%;width:100%;padding:38px 24px 68px;justify-content:flex-end;background:linear-gradient(180deg,transparent,rgba(4,24,54,.92) 28%)}.slide-copy h1{font-size:39px}.slide-copy>p:not(.eyebrow){font-size:15px;margin:15px 0 20px}.hero-slide>img{top:0;height:50%}.hero-main{width:78%;right:2%}.hero-secondary{width:32%;right:63%;height:24%;bottom:48%}.slide-label{top:16px}.hero-controls{left:24px}}`;document.head.append(alignmentFix);
  const visualStyle=document.createElement("style");visualStyle.textContent=".container-grid button{background-size:cover;background-position:center;color:#fff;text-shadow:0 2px 8px #061c3c;position:relative;overflow:hidden}.container-grid button:before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,28,60,.08),rgba(6,28,60,.82));z-index:0}.container-grid button>*{position:relative;z-index:1}.container-grid button:nth-child(1){background-image:url('https://images.unsplash.com/photo-1633339409260-4d35e3e7a316?auto=format&fit=crop&w=900&q=80')}.container-grid button:nth-child(2){background-image:url('https://bottlesourcecorp.com/cdn/shop/articles/jars_and_bottles.png?v=1747286948')}.container-grid button:nth-child(3){background-image:url('https://sgvfoils.com/images/hdp-pro11.png')}.container-grid button:nth-child(4){background-image:url('https://sgvfoils.com/images/hdp-pro13.png')}.container-grid button:nth-child(5){background-image:url('https://sgvfoils.com/images/pp5.png')}.about{display:grid;grid-template-columns:1.08fr .92fr;gap:8%;align-items:center;padding:112px 0}.about-art{min-height:390px;background:#f8df6c;position:relative;overflow:hidden}.about-art img{position:absolute;object-fit:contain;filter:drop-shadow(15px 22px 12px rgba(6,48,91,.22))}.about-art img:first-child{width:72%;height:82%;left:1%;top:4%}.about-art img:last-child{width:45%;height:48%;right:2%;bottom:0}.about-copy h2{font:700 clamp(38px,4vw,56px)/1 Manrope;letter-spacing:-.06em;margin:0 0 18px}.about-copy>p:not(.eyebrow){color:#5c7187;max-width:420px}.verified-stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #c7dced;margin-top:32px}.verified-stats div{padding:18px 10px 0 0;border-right:1px solid #c7dced}.verified-stats div+div{padding-left:12px}.verified-stats b{display:block;font:800 34px Manrope;color:#075eb9}.verified-stats span{display:block;font:600 11px Manrope;color:#536b84;line-height:1.2}@media(max-width:1050px){.about{grid-template-columns:1fr;gap:35px}}@media(max-width:520px){.about{padding:75px 0}.about-art{min-height:280px}}";document.head.append(visualStyle);
  const applications=document.querySelector(".applications");if(applications){const about=document.createElement("section");about.className="about wrap";about.id="about";about.innerHTML='<div class="about-art"><img src="https://sgvfoils.com/images/alfoil-lids2.png" alt="Embossed aluminium foil lid"><img src="https://sgvfoils.com/images/hdp-pro19.png" alt="Flexible induction sealing wad"></div><div class="about-copy"><p class="eyebrow">ABOUT SGV</p><h2>A specialist in sealing solutions.</h2><p>SGV Foils Pvt. Ltd. manufactures aluminium foil lids and induction sealing wads for packaging applications.</p><div class="verified-stats"><div><b>2</b><span>Core solution families</span></div><div><b>5</b><span>Container materials</span></div><div><b>6</b><span>Industries served</span></div></div></div>';applications.parentNode.insertBefore(about,applications)}
  const style=document.createElement("style");style.textContent=".about{display:grid;grid-template-columns:1.1fr .9fr;gap:8%;align-items:center;padding:110px 0}.about-visual{min-height:360px;position:relative;background:#e5f3ff;overflow:hidden}.about-visual img{position:absolute;object-fit:contain;filter:drop-shadow(12px 20px 12px rgba(6,48,91,.2))}.about-visual img:first-child{width:72%;height:82%;left:2%;top:4%}.about-visual img:last-child{width:45%;height:46%;right:2%;bottom:0}.about-copy h2{font:700 clamp(38px,4vw,56px)/1 Manrope;letter-spacing:-.06em;margin:0 0 20px}.about-copy>p:not(.eyebrow){max-width:420px;color:#536b84}.verified-stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #c7dced;margin-top:34px}.verified-stats div{padding:20px 13px 0 0;border-right:1px solid #c7dced}.verified-stats div+div{padding-left:13px}.verified-stats b{display:block;font:700 34px Manrope;color:#075eb9}.verified-stats span{display:block;font:600 11px Manrope;color:#536b84;line-height:1.25}@media(max-width:1050px){.about{grid-template-columns:1fr;gap:35px}}@media(max-width:520px){.about{padding:75px 0}.about-visual{min-height:280px}}";document.head.append(style);
  const premiumHero=document.createElement("style");premiumHero.textContent=`.site-header nav a{font-size:16px;font-weight:800}.site-header nav a:before{content:none}.site-header nav a:after{content:'⌄';position:static;display:inline-block;width:auto;height:auto;margin-left:7px;background:none;color:#62758d;font-size:13px;transform:translateY(-1px);transition:transform .2s}.site-header nav a:hover:after{transform:translateY(1px)}.slide-copy{padding-left:max(42px,calc((100vw - 1500px)/2));padding-right:0;width:45%;z-index:6}.slide-copy h1{max-width:610px;text-wrap:balance}.slide-copy>p:not(.eyebrow){max-width:440px}.hero-slide:before{background:radial-gradient(ellipse at 74% 46%,rgba(255,255,255,.72) 0 12%,rgba(158,199,228,.5) 30%,transparent 55%),linear-gradient(120deg,#173557 0%,#315f85 48%,#8fc1df 100%)}.slide-2:before{background:radial-gradient(ellipse at 76% 45%,rgba(255,255,255,.85) 0 10%,rgba(194,224,241 Lynch 0) 45%),linear-gradient(120deg,#102b4b,#477da4 55%,#b2d9ee)}.slide-3:before{background:radial-gradient(ellipse at 75% 45%,rgba(255,255,255,.72),transparent 48%),linear-gradient(120deg,#142f51,#426f93 58%,#c1d9e8)}.slide-4:before{background:radial-gradient(ellipse at 76% 44%,rgba(255,255,255,.82),transparent 48%),linear-gradient(120deg,#102b4b,#3b6f99 56%,#b9d9ec)}.hero-slide:after{background:linear-gradient(90deg,rgba(4,24,54,.78) 0%,rgba(4,24,54,.5) 39%,rgba(4,24,54,.05) 58%,rgba(4,24,54,.12) 100%)}.hero-main{width:42%;right:max(42px,calc((100vw - 1500px)/2));height:78%;top:10%;object-position:center;filter:drop-shadow(0 30px 26px rgba(3,19,38,.34))}.hero-secondary{width:19%;right:39%;height:28%;bottom:7%;padding:12px;background:rgba(255,255,255,.9);border-radius:50%;box-shadow:0 24px 40px rgba(5,31,57,.2)}.slide-3 .hero-main,.slide-4 .hero-main{right:max(42px,calc((100vw - 1500px)/2));width:40%}.slide-copy .button{border:1px solid rgba(255,255,255,.2);box-shadow:0 12px 26px rgba(3,25,55,.28)}.trust-rail{padding-left:max(42px,calc((100vw - 1500px)/2));padding-right:max(42px,calc((100vw - 1500px)/2))}.trust-rail svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}@media(max-width:1050px){.site-header nav a{font-size:15px}.slide-copy{padding-left:5%;width:54%}.hero-main{right:3%;width:45%}.hero-secondary{right:39%}}@media(max-width commingsoon:720px){}`;premiumHero.textContent=premiumHero.textContent.replace('@media(max-width commingsoon:720px)','@media(max-width:720px)');document.head.append(premiumHero);
  const rail=document.querySelector(".trust-rail");if(rail){rail.innerHTML='<strong>Sealing versatility.<br>Technical confidence.</strong><a href="#finder"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4h10l2 4v11H5V8l2-4Z"/><path d="M5 8h14M9 12h6"/></svg></span><b>Container compatibility</b></a><a href="#quality"><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></span><b>Quality-led manufacturing</b></a><a href="#quote"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h9l3 3v15H6V3Z"/><path d="M15 3v4h4M9 12h6M9 16h4"/></svg></span><b>Quote & sample support</b></a>'}
  const slideTwoFix=document.createElement("style");slideTwoFix.textContent=`.slide-2:before{background:radial-gradient(ellipse at 76% 45%,rgba(255,255,255,.85) 0 10%,rgba(194,224,241,.35) 30%,transparent 52%),linear-gradient(120deg,#102b4b,#477da4 55%,#b2d9ee)}@media(max-width:720px){.slide-copy{padding-left:24px;width:100%}.hero-main{right:2%;width:76%}.hero-secondary{right:62%;width:30%;padding:6px}.site-header nav a{font-size:15px}}`;document.head.append(slideTwoFix);
  const packRailStyle=document.createElement("style");packRailStyle.textContent=`.container-section{width:100%;max-width:none;padding:105px max(42px,calc((100vw - 1500px)/2)) 112px}.container-section .section-intro{display:grid;grid-template-columns:1fr auto;align-items:end;margin-bottom:42px}.container-section .section-intro .eyebrow{grid-column:1;margin-bottom:10px}.container-section .section-intro h2{grid-column:1;font-size:clamp(42px,4vw,60px)}.container-section .section-intro>p:last-child{grid-column:2;grid-row:1/3;max-width:360px;margin:0 0 7px;color:#556a82}.container-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px;overflow:visible}.container-grid button{position:relative;display:block;min-width:0;width:100%;height:415px;padding:340px 12px 0;background:none!important;border:0;border-radius:0;box-shadow:none;color:var(--navy);text-align:center;text-shadow:none;overflow:visible}.container-grid button:before{content:'';position:absolute;z-index:0;left:0;right:0;top:0;height:315px;border-radius:22px;background-image:url('container-categories.png');background-size:500% 100%;background-repeat:no-repeat;box-shadow:none;transition:transform .28s ease,box-shadow .28s ease}.container-grid button:nth-child(1):before{background-position:0 0}.container-grid button:nth-child(2):before{background-position:25% 0}.container-grid button:nth-child(3):before{background-position:50% 0}.container-grid button:nth-child(4):before{background-position:75% 0}.container-grid button:nth-child(5):before{background-position:100% 0}.container-grid button:hover{transform:none;box-shadow:none;background:none!important;color:var(--navy)}.container-grid button:hover:before{transform:translateY(-5px);box-shadow:0 18px 32px rgba(7,43,76,.15)}.container-grid button span,.container-grid button i{display:none}.container-grid button b{display:inline;font:700 clamp(23px,1.7vw,29px)/1.15 Georgia,'Times New Roman',serif;color:var(--navy)}.container-grid button small{display:inline;margin-left:7px;color:var(--navy)!important;font:700 clamp(18px,1.35vw,23px)/1.15 Georgia,'Times New Roman',serif}.container-grid button:focus-visible:before{outline:3px solid var(--blue);outline-offset:4px}@media(max-width:1050px){.container-grid{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px}.container-grid button{flex:0 0 270px;height:405px;scroll-snap-align:start}.container-grid button:before{height:310px}.container-section .section-intro{display:block}.container-section .section-intro>p:last-child{margin-top:15px}}@media(max(max max-width:720px){}`;packRailStyle.textContent=packRailStyle.textContent.replace('@media(max-width:1050px)','@media(max-width:1050px)').replace('@media(max-width:720px){}','');document.head.append(packRailStyle);
  packRailStyle.textContent=packRailStyle.textContent.replace('@media(max(max max-width:720px){}','');
  const packRailFix=document.createElement("style");packRailFix.textContent=`.container-section{padding-top:76px;padding-bottom:88px}.container-section .section-intro{display:none!important}.container-grid{align-items:start}.container-grid button{height:auto;min-height:0;padding:calc((100% / .6) + 25px) 8px 0}.container-grid button:before{height:auto;aspect-ratio:.6;background-size:500% auto;background-position-y:top;border-radius:22px}.container-grid button b,.container-grid button small{display:inline;margin:0;font:700 22px/1.25 Georgia,'Times New Roman',serif;color:var(--navy)!important;letter-spacing:-.02em}.container-grid button small:before{content:' ';white-space:pre}.container-grid button:after{content:'';display:block;height:8px}@media(max-width:1200px){.container-grid button b,.container-grid button small{font-size:19px}}@media(max-width:1050px){.container-grid button{flex-basis:280px;padding-top:492px}.container-grid button:before{width:280px;height:467px;aspect-ratio:auto;background-size:1400px auto}.container-grid button:nth-child(1):before{background-position:0 0}.container-grid button:nth-child(2):before{background-position:-280px 0}.container-grid button:nth-child(3):before{background-position:-560px 0}.container-grid button:nth-child(4):before{background-position:-840px 0}.container-grid button:nth-child(5):before{background-position:-1120px 0}}`;document.head.append(packRailFix);
  const footer=document.querySelector("footer");if(footer){footer.className="site-footer";footer.innerHTML='<div class="footer-cta"><div><p>TECHNICAL SUPPORT</p><h2>Need help finding the right seal?</h2></div><a href="#finder">Open compatibility guide <span>→</span></a></div><div class="footer-links"><div class="footer-primary"><img src="SGV Foil Logo.png" alt="SGV Foils"><p>Aluminium foil lids and induction sealing wads for packaging applications.</p><a href="https://sgvfoils.com/contact.html">Request a Quote</a></div><div><h3>Solutions</h3><a href="#products">Aluminium Foil Lids</a><a href="#products">Induction Sealing Wads</a><a href="#finder">Compatibility Guide</a><a href="#quote">Request a Sample</a></div><div><h3>Applications</h3><a href="#industries">Dairy</a><a href="#industries">Food & Beverage</a><a href="#industries">Pharmaceutical</a><a href="#industries">Chemical & Cosmetic</a></div><div><h3>Company</h3><a href="#about">About SGV</a><a href="#quality">Quality & Manufacturing</a><a href="#resources">Technical Resources</a><a href="https://sgvfoils.com/e-brochure.pdf">E-brochure</a></div><div><h3>Contact</h3><a href="mailto:info@sgvfoils.com">info@sgvfoils.com</a><a href="tel:+911292205501">+91 129 220 5501</a><p>Faridabad, Haryana, India</p></div></div><div class="footer-family" aria-label="SGV product families"><span>ALUMINIUM FOIL LIDS</span><span>HDPE</span><span>PET</span><span>PP</span><span>GLASS</span><span>INDUCTION WADS</span></div><div class="footer-bottom"><span>© SGV Foils Pvt. Ltd.</span><span>ISO 9001:2015 Certified Company</span><a href="https://sgvfoils.com/contact.html">Contact SGV</a></div>'}
  const siteSystem=document.createElement("style");siteSystem.textContent=`body{background:#faf5ea}.container-section,.products,.finder,.about,.applications,.quality,.resources,.quote-section{width:min(1500px,calc(100% - 72px));margin-left:auto;margin-right:auto}.products,.quality,.resources{border-radius:28px;overflow:hidden}.products{padding-left:0;padding-right:0}.products .section-head,.quality .quality-grid,.resources .resource-grid{width:calc(100% - 96px);margin-left:auto;margin-right:auto}.product-window{width:calc(100% - 96px)}.finder{margin-top:70px;margin-bottom:70px}.about{padding-left:0;padding-right:0}.applications{padding-left:0;padding-right:0}.application-stage{border-radius:24px;overflow:hidden}.quality{padding-top:74px;padding-bottom:74px}.quality-grid{padding-left:0}.resources{padding-top:74px;padding-bottom:74px}.quote-section{margin-top:70px;margin-bottom:70px}.section-head h2,.about-copy h2,.quality-copy h2,.resource-grid h2,.quote-section h2{font-size:clamp(40px,4vw,58px);line-height:1.02}.site-footer{background:#052652;color:#fff;margin-top:80px;padding:0 max(42px,calc((100vw - 1500px)/2));font:15px/1.55 Inter}.footer-cta{min-height:170px;display:grid;grid-template-columns:1fr minmax(320px,600px);align-items:center;gap:60px;border-bottom:1px solid rgba(255,255,255,.16)}.footer-cta p{margin:0 0 7px;color:#a9c8eb;font-size:12px;font-weight:800;letter-spacing:.14em}.footer-cta h2{margin:0;font:700 clamp(30px,3vw,46px)/1.05 Georgia,'Times New Roman',serif}.footer-cta>a{height:54px;padding:0 20px;border:1px solid rgba(255,255,255,.45);border-radius:999px;display:flex;align-items:center;justify-content:space-between;font-weight:700}.footer-cta>a:hover{background:#fff;color:#052652}.footer-links{display:grid;grid-template-columns:1.4fr repeat(4,1fr);gap:55px;padding:70px 0 68px}.footer-links>div{display:flex;flex-direction:column;align-items:flex-start;gap:10px}.footer-links h3{font:700 19px Georgia,'Times New Roman',serif;margin:0 0 12px}.footer-links a,.footer-links p{color:#d3dfed;margin:0}.footer-links a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}.footer-primary img{width:180px;filter:brightness(0) invert(1);margin-bottom:14px}.footer-primary p{max-width:260px}.footer-primary>a{margin-top:12px;padding:11px 18px;background:#fff;color:#052652;border-radius:999px;font-weight:800}.footer-family{margin-inline:calc(-1 * max(42px,calc((100vw - 1500px)/2)));padding:33px max(42px,calc((100vw - 1500px)/2));border-top:1px solid rgba(255,255,255,.13);border-bottom:1px solid rgba(255,255,255,.13);display:flex;justify-content:space-between;align-items:center;gap:38px;overflow:hidden;color:#fff}.footer-family span{font:700 clamp(13px,1.2vw,18px) Georgia,'Times New Roman',serif;white-space:nowrap;opacity:.9}.footer-bottom{min-height:94px;display:flex;align-items:center;gap:42px;color:#aebfd3;font-size:13px}.footer-bottom a{margin-left:auto;color:#fff}@media(max-width:1050px){.container-section,.products,.finder,.about,.applications,.quality,.resources,.quote-section{width:calc(100% - 44px)}.footer-links{grid-template-columns:1.3fr 1fr 1fr}.footer-links>div:nth-last-child(-n+2){margin-top:15px}.footer-cta{grid-template-columns:1fr}.footer-cta>a{max-width:500px;margin-bottom:35px}}@media(max-width:720px){.container-section,.products,.finder,.about,.applications,.quality,.resources,.quote-section{width:100%;border-radius:0}.products .section-head,.quality .quality-grid,.resources .resource-grid,.product-window{width:calc(100% - 44px)}.site-footer{padding:0 22px}.footer-cta{padding:44px 0;gap:28px}.footer-cta>a{margin:0;min-width:0}.footer-links{grid-template-columns:1fr 1fr;gap:40px 24px;padding:52px 0}.footer-primary{grid-column:1/-1}.footer-family{margin-inline:-22px;padding-inline:22px;justify-content:flex-start;overflow-x:auto}.footer-bottom{align-items:flex-start;flex-direction:column;gap:8px;padding:26px 0}.footer-bottom a{margin-left:0}}`;document.head.append(siteSystem);
  const heroSlides=[...document.querySelectorAll(".hero-slide")];const heroDots=[...document.querySelectorAll(".dots button")];if(heroSlides.length>3){heroSlides.slice(3).forEach(x=>x.remove());heroDots.slice(3).forEach(x=>x.remove())}const heroTargets=['#products','#finder','#quote'];[...document.querySelectorAll('.hero-slide')].forEach((item,index)=>{item.style.setProperty('--campaign',`url("Stuff/banner_${index+1}.png")`);const link=document.createElement('a');link.className='campaign-link';link.href=heroTargets[index];link.setAttribute('aria-label',['Explore aluminium foil lids','Explore induction sealing wads','Discuss a custom sealing requirement'][index]);item.append(link)});
  const campaignStyle=document.createElement("style");campaignStyle.textContent=`.hero{height:auto;min-height:0;aspect-ratio:3/1;background:#0b4c96}.hero-slide:before{inset:0;background-image:var(--campaign)!important;background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important}.hero-slide:after,.hero-slide .slide-copy,.hero-slide>img,.hero-slide .slide-label{display:none!important}.campaign-link{position:absolute;inset:0;z-index:3}.hero-controls{z-index:7;bottom:20px}.hero-controls button{border:1px solid rgba(255,255,255,.75)}@media(max-width:900px){.hero{aspect-ratio:16/8;min-height:440px}.hero-slide:before{background-position:center}.campaign-link{inset:0}}@media(max-width:600px){.hero{aspect-ratio:auto;height:520px}.hero-slide:before{background-size:auto 100%!important;background-position:center!important}.hero-controls{left:20px;bottom:16px}}`;document.head.append(campaignStyle);
  const categoryHoverStyle=document.createElement("style");categoryHoverStyle.textContent=`.container-section{padding-top:82px;padding-bottom:96px}.container-grid{display:flex;gap:18px;overflow:hidden;align-items:stretch}.container-grid button{flex:0 0 calc((100% - 72px)/5);height:520px;padding:0 24px 27px;display:flex;flex-direction:row;flex-wrap:wrap;align-content:flex-end;justify-content:flex-start;column-gap:6px;background:none!important;border-radius:22px;overflow:hidden;color:#fff;text-align:left}.container-grid button:before{inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:22px;background-image:url('container-categories.png');background-size:500% auto;background-position-y:center;transition:transform .55s cubic-bezier(.2,.7,.2,1),filter .4s;transform:scale(1.01)}.container-grid button:nth-child(1):before{background-position-x:0}.container-grid button:nth-child(2):before{background-position-x:25%}.container-grid button:nth-child(3):before{background-position-x:50%}.container-grid button:nth-child(4):before{background-position-x:75%}.container-grid button:nth-child(5):before{background-position-x:100%}.container-grid button:after{content:'Explore category  →';position:absolute;left:24px;bottom:24px;z-index:2;padding:10px 15px;border:1px solid rgba(255,255,255,.82);border-radius:999px;color:#fff;background:rgba(4,29,57,.14);backdrop-filter:blur(5px);font:700 12px Inter;opacity:0;transform:translateY(12px);transition:.35s}.container-grid button b,.container-grid button small{position:relative;z-index:2;margin:0 0 0!important;color:#fff!important;font:700 23px/1.12 Georgia,'Times New Roman',serif;text-shadow:0 2px 12px rgba(3,20,39,.65);transition:transform .35s}.container-grid button small:before{content:''}.container-grid button span,.container-grid button i{display:none}.container-grid button:hover:before{transform:scale(1.075);filter:saturate(1.06)}.container-grid button:hover b,.container-grid button:hover small{transform:translateY(-54px)}.container-grid button:hover:after,.container-grid button:focus-visible:after{opacity:1;transform:translateY(0)}.container-grid button:hover{color:#fff}.container-grid button:focus-visible{outline:3px solid #1645a5;outline-offset:4px}.container-grid button:focus-visible:before{outline:0}.container-grid button:after{box-shadow:0 10px 25px rgba(3,20,39,.14)}@media(max-width:1200px){.container-grid button{flex-basis:calc((100% - 54px)/4);height:480px}.container-grid button b,.container-grid button small{font-size:21px}}@media(max-width:900px){.container-grid{overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 22px 18px;margin-inline:-22px}.container-grid button{flex:0 0 280px;height:430px;scroll-snap-align:start}.container-grid button:before{width:100%;height:100%;background-size:1400px auto}.container-grid button:nth-child(1):before{background-position-x:0}.container-grid button:nth-child(2):before{background-position-x:-280px}.container-grid button:nth-child(3):before{background-position-x:-560px}.container-grid button:nth-child(4):before{background-position-x:-840px}.container-grid button:nth-child(5):before{background-position-x:-1120px}}@media(max-width:520px){.container-grid button{flex-basis:82vw;height:440px}}`;document.head.append(categoryHoverStyle);
  const categoryExactFix=document.createElement("style");categoryExactFix.textContent=`.container-section{width:100%!important;max-width:none!important;margin:0!important;padding:88px clamp(28px,3.4vw,72px) 100px!important;background:#faf5ea}.container-grid{width:100%!important;display:flex!important;gap:18px!important;overflow:hidden!important;align-items:stretch!important}.container-grid button{position:relative!important;flex:0 0 calc((100% - 72px)/5)!important;width:auto!important;height:clamp(430px,29vw,560px)!important;min-height:430px!important;padding:0 24px 25px!important;display:flex!important;flex-direction:row!important;align-items:flex-end!important;align-content:flex-end!important;justify-content:flex-start!important;gap:6px!important;border:0!important;border-radius:22px!important;overflow:hidden!important;background:#102844!important;color:#fff!important;text-align:left!important;box-shadow:none!important;transform:none!important}.container-grid button:before{content:''!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;z-index:0!important;border-radius:0!important;background-image:url('container-categories.png')!important;background-size:500% auto!important;background-repeat:no-repeat!important;background-position-y:center!important;filter:brightness(.78)!important;transform:scale(1.01)!important;transition:transform .6s cubic-bezier(.2,.7,.2,1),filter	io .4s!important}.container-grid button:nth-child(1):before{background-position-x:0!important}.container-grid button:nth-child(2):before{background-position-x:25%!important}.container-grid button:nth-child(3):before{background-position-x:50%!important}.container-grid button:nth-child(4):before{background-position-x:75%!important}.container-grid button:nth-child(5):before{background-position-x:100%!important}.container-grid button:after{content:''!important;position:absolute!important;inset:34% 0 0!important;z-index:1!important;border:0!important;border-radius:0!important;background:linear-gradient(180deg,transparent,rgba(3,17,33,.84))!important;opacity:1!important;transform:none!important;backdrop-filter:none!important}.container-grid button b,.container-grid button small{position:relative!important;z-index:2!important;display:inline!important;margin:0!important;padding:0!important;color:#fff!important;font:700 clamp(20px,1.55vw,27px)/1.08 Georgia,'Times New Roman',serif!important;letter-spacing:-.025em!important;text-shadow:0 2px 12px rgba(0,0,0,.45)!important;transform:none!important}.container-grid button small:before{content:' '!important;white-space:pre!important}.container-grid button i{display:grid!important;position:absolute!important;z-index:3!important;right:20px!important;top:20px!important;width:42px!important;height:42px!important;place-items:center!important;border-radius:50%!important;background:#fff!important;color:#1645a5!important;font:700 17px Inter!important;opacity:0!important;transform:translateX(-8px)!important;transition:.35s!important}.container-grid button span{display:none!important}.container-grid button:hover:before{transform:scale(1.075)!important;filter:brightness(.67) saturate(1.07)!important}.container-grid button:hover i,.container-grid button:focus-visible i{opacity:1!important;transform:translateX(0)!important}.container-grid button:hover b,.container-grid button:hover small{transform:translateY(-2px)!important}@media(max-width:1100px){.container-grid{overflow-x:auto!important;scroll-snap-type:x mandatory!important;padding-bottom:12px}.container-grid button{flex:0 0 300px!important;height:480px!important;scroll-snap-align:start!important}.container-grid button:before{background-size:1500px auto!important}.container-grid button:nth-child(1):beforelkj:before{background-position-x:0!important}.container-grid button:nth-child(2):before{background-position-x:-300px!important}.container-grid button:nth-child(3):before{background-position-x:-600px!important}.container-grid button:nth-child(4):before{background-position-x:-900px!important}.container-grid button:nth-child(5):before{background-position-x:-1200px!important}}`;categoryExactFix.textContent=categoryExactFix.textContent.replace('filter\tio .4s','filter .4s').replace('.container}",:beforeRaised','.container-grid button:nth-child(1:before)').replace('.container-grid button:nth-child(1)lkj:before','.container-grid button:nth-child(1):before');document.head.append(categoryExactFix);
  // Dedicated source images keep each container category clean and independently framed.
  const categoryCards=document.createElement("style");
  categoryCards.textContent=`
    .container-section{width:100%!important;max-width:none!important;margin:0!important;padding:76px clamp(28px,3.4vw,72px) 90px!important;background:#faf5ea!important}
    .container-section .section-intro{display:none!important}
    .container-grid{width:100%!important;display:flex!important;gap:18px!important;align-items:stretch!important;overflow:hidden!important}
    .container-grid button{position:relative!important;isolation:isolate!important;flex:0 0 calc((100% - 72px)/5)!important;width:auto!important;height:420px!important;min-height:0!important;padding:0 20px 24px!important;display:flex!important;align-items:flex-end!important;justify-content:flex-start!important;gap:5px!important;overflow:hidden!important;border:0!important;border-radius:20px!important;background:#173557!important;color:#fff!important;text-align:left!important;box-shadow:none!important;transform:none!important}
    .container-grid button::before{content:''!important;position:absolute!important;inset:0!important;z-index:-2!important;background-repeat:no-repeat!important;background-size:cover!important;background-position:center!important;filter:brightness(.94) saturate(.94)!important;transform:scale(1.001)!important;transition:transform .55s cubic-bezier(.2,.7,.2,1),filter .35s ease!important}
    .container-grid button:nth-child(1)::before{background-image:url('category-ps.png')!important}
    .container-grid button:nth-child(2)::before{background-image:url('category-pp.png')!important}
    .container-grid button:nth-child(3)::before{background-image:url('category-hdpe.png')!important}
    .container-grid button:nth-child(4)::before{background-image:url('category-pet.png')!important}
    .container-grid button:nth-child(5)::before{background-image:url('category-glass.png')!important}
    .container-grid button::after{content:''!important;position:absolute!important;inset:44% 0 0!important;z-index:-1!important;border:0!important;border-radius:0!important;background:linear-gradient(180deg,rgba(3,15,28,0),rgba(3,15,28,.72))!important;opacity:1!important;transform:none!important;backdrop-filter:none!important}
    .container-grid button b,.container-grid button small{position:relative!important;z-index:2!important;display:inline!important;margin:0!important;padding:0!important;color:#fff!important;font:700 clamp(19px,1.35vw,25px)/1.06 Georgia,'Times New Roman',serif!important;letter-spacing:-.025em!important;text-shadow:0 2px 10px rgba(0,0,0,.38)!important;transform:none!important}
    .container-grid button small::before{content:' '!important;white-space:pre!important}
    .container-grid button span{display:none!important}
    .container-grid button i{display:grid!important;position:absolute!important;z-index:3!important;right:16px!important;top:16px!important;width:38px!important;height:38px!important;place-items:center!important;border-radius:50%!important;background:#fff!important;color:#1645a5!important;font:700 16px Inter!important;opacity:0!important;transform:translateX(-7px)!important;transition:opacity .25s ease,transform .25s ease!important}
    .container-grid button:hover::before{transform:scale(1.055)!important;filter:brightness(.78) saturate(1.04)!important}
    .container-grid button:hover i,.container-grid button:focus-visible i{opacity:1!important;transform:translateX(0)!important}
    @media(max-width:1100px){.container-grid{overflow-x:auto!important;scroll-snap-type:x mandatory!important;padding-bottom:12px!important}.container-grid button{flex:0 0 280px!important;height:360px!important;scroll-snap-align:start!important}}
    @media(max-width:620px){.container-section{padding:54px 20px 62px!important}.container-grid{gap:14px!important}.container-grid button{flex-basis:250px!important;height:330px!important;padding:0 16px 18px!important}}
  `;
  document.head.append(categoryCards);

  // Use real inline chevrons instead of a pseudo element shared with the old underline rule.
  document.querySelectorAll(".site-header nav a").forEach(link=>{
    if(!link.querySelector(".nav-chevron")){
      const chevron=document.createElement("span");
      chevron.className="nav-chevron";
      chevron.setAttribute("aria-hidden","true");
      chevron.textContent="⌄";
      link.append(chevron);
    }
  });
  const navChevronStyle=document.createElement("style");
  navChevronStyle.textContent=`
    .site-header nav a{display:inline-flex!important;align-items:center!important;gap:7px!important;white-space:nowrap!important}
    .site-header nav a::after{content:none!important}
    .site-header nav a .nav-chevron{display:inline-block!important;color:#61728a!important;font:800 15px/1 Inter,Arial,sans-serif!important;transform:translateY(-1px)!important;transition:transform .2s ease,color .2s ease!important}
    .site-header nav a:hover .nav-chevron,.site-header nav a:focus-visible .nav-chevron{color:#1645a5!important;transform:translateY(-1px) rotate(180deg)!important}
  `;
  document.head.append(navChevronStyle);

  // Product catalogue: a light, cutout-led presentation inspired by the reference, using SGV's own catalogue imagery.
  const productShowcase=document.createElement("style");
  productShowcase.textContent=`
    .products{padding:104px 0 94px!important;background:#fff!important;overflow:hidden!important}
    .products .section-head{width:min(1380px,calc(100% - 96px))!important;margin:0 auto!important;align-items:center!important}
    .products .section-head h2{font-size:clamp(36px,3.4vw,54px)!important;line-height:1!important}
    .products .section-head .eyebrow{margin-bottom:12px!important}
    .product-actions{gap:16px!important}
    .tabs{padding:5px!important;border:1px solid #d9e1eb!important;border-radius:999px!important;background:#fff!important;gap:2px!important}
    .tabs button{border:0!important;border-radius:999px!important;background:transparent!important;padding:10px 14px!important;color:#23415f!important;font-size:11px!important}
    .tabs button.active,.tabs button:hover{background:#1645a5!important;color:#fff!important}
    .slider-buttons{gap:9px!important}
    .slider-buttons button{width:44px!important;height:44px!important;border:1.5px solid #1645a5!important;border-radius:50%!important;background:#fff!important;color:#1645a5!important}
    .slider-buttons button:hover{background:#1645a5!important;color:#fff!important}
    .product-window{width:min(1380px,calc(100% - 96px))!important;margin:42px auto 0!important;overflow:hidden!important}
    .product-track{gap:18px!important;align-items:flex-start!important}
    .product{flex:0 0 calc((100% - 54px)/4)!important;min-width:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;background:transparent!important;border:0!important;box-shadow:none!important;overflow:visible!important}
    .product-image{width:100%!important;height:clamp(260px,21vw,350px)!important;display:grid!important;place-items:end center!important;overflow:visible!important;background:transparent!important}
    .product-image img{width:94%!important;height:94%!important;max-width:310px!important;object-fit:contain!important;object-position:center bottom!important;filter:drop-shadow(0 16px 14px rgba(7,36,73,.16))!important;transition:transform .35s ease,filter .35s ease!important}
    .product-image span{display:none!important}
    .product-copy{width:100%!important;padding:16px 8px 0!important;text-align:center!important}
    .product-copy small,.product-copy p,.product-copy a{display:none!important}
    .product-copy h3{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:49px!important;max-width:235px!important;margin:0!important;padding:11px 19px!important;border-radius:999px!important;background:#092f77!important;color:#fff!important;font:700 14px/1.15 Inter,Arial,sans-serif!important;letter-spacing:-.015em!important;box-shadow:0 7px 0 rgba(9,47,119,.08)!important}
    .product:hover .product-image img{transform:translateY(-7px) scale(1.035)!important;filter:drop-shadow(0 22px 17px rgba(7,36,73,.22))!important}
    .catalogue-link{display:flex!important;align-items:center!important;justify-content:center!important;width:max-content!important;margin:54px auto 0!important;padding:13px 24px!important;border:1.5px solid #1645a5!important;border-radius:999px!important;color:#1645a5!important;background:#fff!important;font:800 13px Inter,Arial,sans-serif!important;transition:background .2s ease,color .2s ease,transform .2s ease!important}
    .catalogue-link:hover{background:#1645a5!important;color:#fff!important;transform:translateY(-2px)!important}
    @media(max-width:1050px){.products .section-head,.product-window{width:calc(100% - 56px)!important}.product{flex-basis:calc((100% - 36px)/3)!important}.product-image{height:310px!important}}
    @media(max-width:720px){.products{padding:72px 0!important}.products .section-head{width:calc(100% - 44px)!important;display:block!important}.product-actions{margin-top:24px!important;justify-content:space-between!important}.tabs{max-width:calc(100vw - 145px)!important;overflow-x:auto!important}.tabs button{white-space:nowrap!important}.product-window{width:calc(100% - 44px)!important;margin-top:34px!important}.product{flex-basis:calc((100% - 18px)/2)!important}.product-image{height:250px!important}.product-copy h3{min-height:48px!important;padding:10px 14px!important;font-size:12px!important}.catalogue-link{margin-top:38px!important}}
    @media(max-width:460px){.product{flex-basis:100%!important}.product-image{height:310px!important}.product-copy h3{font-size:14px!important}}
  `;
  document.head.append(productShowcase);
  const productWindow=document.querySelector(".product-window");
  if(productWindow&&!document.querySelector(".catalogue-link")){
    const catalogueLink=document.createElement("a");
    catalogueLink.className="catalogue-link";
    catalogueLink.href="https://sgvfoils.com/products.html";
    catalogueLink.textContent="View complete product catalogue";
    productWindow.insertAdjacentElement("afterend",catalogueLink);
  }

  // One shared desktop container, with the cream canvas showing through the catalogue.
  const containerSystem=document.createElement("style");
  containerSystem.textContent=`
    :root{--max:1500px!important}
    body,.products{background:#faf5ea!important}
    .container-section,.products,.finder,.about,.applications,.quality,.resources,.quote-section{width:min(1500px,calc(100% - 80px))!important;margin-left:auto!important;margin-right:auto!important}
    .container-section{padding-left:0!important;padding-right:0!important}
    .products{padding-left:0!important;padding-right:0!important}
    .products .section-head,.product-window{width:min(1380px,calc(100% - 80px))!important}
    .container-grid button{background-image:none!important}
    .container-grid button::before{z-index:0!important}
    .container-grid button::after{inset:68% 0 0!important;z-index:1!important;background:linear-gradient(180deg,rgba(3,15,28,0),rgba(3,15,28,.78))!important}
    .container-grid button b,.container-grid button small,.container-grid button i{z-index:2!important}
    @media(min-width:761px){.container-grid{overflow:hidden!important}.container-grid button{flex:0 0 calc((100% - 72px)/5)!important;height:420px!important}}
    @media(max-width:760px){.container-section,.products,.finder,.about,.applications,.quality,.resources,.quote-section{width:calc(100% - 44px)!important}.products .section-head,.product-window{width:100%!important}.container-section{padding-left:0!important;padding-right:0!important}.container-grid{overflow-x:auto!important}.container-grid button{flex:0 0 250px!important;height:330px!important}}
  `;
  document.head.append(containerSystem);

  const rhythmAndFinder=document.createElement("style");
  rhythmAndFinder.textContent=`
    :root{--section-space:80px!important}
    .container-section,.products,.about,.applications,.quality,.resources,.quote-section{width:min(1500px,100%)!important;margin-left:auto!important;margin-right:auto!important;padding-left:0!important;padding-right:0!important}
    .container-section,.products,.about,.applications,.quality,.resources{padding-top:var(--section-space)!important;padding-bottom:var(--section-space)!important}
    .quote-section{margin-top:var(--section-space)!important;margin-bottom:var(--section-space)!important}
    .container-section h2,.section-head h2,.finder h2,.about-copy h2,.quality-copy h2,.resource-grid h2,.quote-section h2{font:700 clamp(38px,3.6vw,54px)/1.04 Georgia,'Times New Roman',serif!important;letter-spacing:-.035em!important}
    .products .section-head,.product-window{width:calc(100% - 80px)!important}
    .container-grid button::after{inset:0!important;background:linear-gradient(to top,rgba(3,15,28,.76) 0%,rgba(3,15,28,.38) 22%,rgba(3,15,28,.08) 43%,rgba(3,15,28,0) 62%)!important}
    .container-grid button b,.container-grid button small{padding-bottom:0!important}
    /* The guide deliberately spans the viewport; the content itself aligns to the 1500px site grid. */
    .finder{width:100%!important;max-width:none!important;margin:0!important;display:grid!important;grid-template-columns:minmax(0,42%) minmax(0,58%)!important;background:#1645a5!important;color:#fff!important;min-height:530px!important}
    .finder-copy{padding:clamp(64px,7vw,112px) clamp(42px,7vw,120px)!important;padding-left:max(42px,calc((100vw - 1500px)/2))!important;background:#1645a5!important}
    .finder-copy .eyebrow{color:#cfe4ff!important}
    .finder-copy>p:not(.eyebrow){color:#e4efff!important;max-width:410px!important}
    .finder-selects select{border:0!important;border-radius:0!important;background:#fff!important}
    .finder .light{background:#fff!important;color:#1645a5!important;border-color:#fff!important}
    .finder .light:hover{background:#0a347f!important;color:#fff!important;border-color:#0a347f!important}
    .finder-result{color:#d8eaff!important}
    .finder-art{min-height:530px!important;background:linear-gradient(135deg,#d8e6ed,#f7f8f3)!important;display:grid!important;place-items:center!important;padding:36px!important}
    .finder-art>img:first-child{width:min(70%,460px)!important;height:82%!important;margin:0!important;object-fit:contain!important;filter:drop-shadow(20px 27px 18px rgba(8,42,78,.24))!important}
    .finder-art .layer-card{display:none!important}
    @media(max-width:760px){.container-section,.products,.about,.applications,.quality,.resources,.quote-section{width:100%!important;padding-left:22px!important;padding-right:22px!important}.container-section,.products,.about,.applications,.quality,.resources{padding-top:64px!important;padding-bottom:64px!important}.products .section-head,.product-window{width:100%!important}.quote-section{width:calc(100% - 44px)!important;margin-top:64px!important;margin-bottom:64px!important}.finder{grid-template-columns:1fr!important;min-height:0!important}.finder-copy{padding:64px 22px!important}.finder-art{min-height:340px!important;order:-1!important;padding:26px!important}.finder-art>img:first-child{width:67%!important;height:280px!important}}
  `;
  document.head.append(rhythmAndFinder);

  const visibilityFix=document.createElement("style");
  visibilityFix.textContent=`
    .finder{min-height:450px!important}
    .finder-copy{padding-top:52px!important;padding-bottom:52px!important}
    .finder h2{color:#fff!important}
    .finder-copy .eyebrow{color:#d7e9ff!important}
    .finder-copy>p:not(.eyebrow),.finder-copy label,.finder-result{color:#fff!important}
    .finder-art{min-height:450px!important}
    .finder-art>img:first-child{height:72%!important;width:min(64%,410px)!important}
    @media(max-width:760px){.finder{min-height:0!important}.finder-copy{padding-top:48px!important;padding-bottom:48px!important}.finder-art{min-height:290px!important}.finder-art>img:first-child{height:230px!important}}
  `;
  document.head.append(visibilityFix);

  // The user asked to remove the About SGV block; remove both the static and injected versions.
  document.querySelectorAll(".about").forEach(section=>section.remove());

  // Use the supplied guide visual, keeping the compatibility feature to one focused image.
  const guideVisual=document.querySelector(".finder-art > img:first-child");
  if(guideVisual){
    guideVisual.src="Compatible guide.png";
    guideVisual.alt="SGV Foils compatibility guide visual";
  }

  const applicationCatalogue=document.createElement("style");
  applicationCatalogue.textContent=`
    .applications .section-head{width:calc(100% - 80px)!important;margin:0 auto 34px!important;align-items:center!important}
    .application-stage{width:calc(100% - 80px)!important;margin:0 auto!important;display:flex!important;grid-template-columns:none!important;grid-template-rows:none!important;gap:22px!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;scrollbar-width:none!important;padding:0 0 6px!important;border-radius:0!important}
    .application-stage::-webkit-scrollbar{display:none!important}
    .application{position:relative!important;display:grid!important;grid-template-rows:minmax(240px,300px) 124px!important;flex:0 0 calc((100% - 66px)/4)!important;min-width:0!important;height:424px!important;overflow:hidden!important;scroll-snap-align:start!important;background:#ef7045!important}
    .application:nth-child(2){background:#e7ac43!important}.application:nth-child(3){background:#9fc9bb!important}.application:nth-child(4){background:#9ec6db!important}.application:nth-child(5){background:#d89d9b!important}.application:nth-child(6){background:#d5b968!important}
    .application img{position:relative!important;right:auto!important;bottom:auto!important;width:100%!important;height:100%!important;padding:28px 22px 10px!important;object-fit:contain!important;filter:drop-shadow(12px 17px 12px rgba(5,28,55,.2))!important;transform:none!important;transition:transform .35s ease!important}
    .application:hover img{transform:scale(1.055)!important}
    .application div{position:relative!important;left:auto!important;top:auto!important;max-width:none!important;padding:23px 24px!important;display:flex!important;flex-direction:column!important;justify-content:center!important;background:rgba(255,255,255,.92)!important;color:#0b2d55!important}
    .application:nth-child(1) div{background:#ef7045!important}.application:nth-child(2) div{background:#e7ac43!important}.application:nth-child(3) div{background:#9fc9bb!important}.application:nth-child(4) div{background:#9ec6db!important}.application:nth-child(5) div{background:#d89d9b!important}.application:nth-child(6) div{background:#d5b968!important}
    .application small{color:#173e68!important;font:800 10px/1 Inter,Arial,sans-serif!important;letter-spacing:.12em!important}
    .application h3{margin:7px 0 0!important;color:#0b2d55!important;font:700 clamp(18px,1.4vw,23px)/1.04 Georgia,'Times New Roman',serif!important;letter-spacing:-.025em!important}
    .application-controls{display:flex!important;gap:9px!important}
    .application-controls button{width:42px!important;height:42px!important;border:1.5px solid #1645a5!important;border-radius:50%!important;background:transparent!important;color:#1645a5!important;font-size:18px!important;transition:.2s!important}
    .application-controls button:hover{background:#1645a5!important;color:#fff!important}
    @media(max-width:1000px){.application{flex-basis:calc((100% - 22px)/2)!important}}
    @media(max-width:760px){.applications .section-head,.application-stage{width:100%!important}.applications .section-head{display:flex!important;align-items:end!important}.application{flex-basis:78vw!important;height:390px!important;grid-template-rows:266px 124px!important}.application div{padding:20px!important}}
  `;
  document.head.append(applicationCatalogue);
  const applicationStage=document.querySelector(".application-stage");
  const applicationHead=document.querySelector(".applications .section-head");
  if(applicationStage&&applicationHead&&!applicationHead.querySelector(".application-controls")){
    const controls=document.createElement("div");
    controls.className="application-controls";
    controls.innerHTML='<button type="button" aria-label="Previous applications">←</button><button type="button" aria-label="Next applications">→</button>';
    const [previous,nextApplication]=controls.querySelectorAll("button");
    const scrollApplications=direction=>{
      const card=applicationStage.querySelector(".application");
      applicationStage.scrollBy({left:direction*(card?.getBoundingClientRect().width+22||320),behavior:"smooth"});
    };
    previous.addEventListener("click",()=>scrollApplications(-1));
    nextApplication.addEventListener("click",()=>scrollApplications(1));
    applicationHead.append(controls);
  }

  const splitAndApplicationRef=document.createElement("style");
  splitAndApplicationRef.textContent=`
    /* 50 / 50 guide: supplied image occupies its full left half; the technical form remains on the right. */
    .finder{grid-template-columns:1fr 1fr!important;min-height:460px!important;border-radius:0!important;overflow:hidden!important}
    .finder-art{min-height:460px!important;padding:0!important;display:block!important;background:#e5eef1!important}
    .finder-art>img:first-child{display:block!important;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;object-fit:cover!important;object-position:center!important;filter:none!important}
    .finder-copy{padding:58px clamp(48px,6vw,112px)!important;background:#1645a5!important}
    /* Application catalogue: four clear image-first cards, with warm restrained SGV colour panels. */
    .applications{width:min(1500px,100%)!important;margin:0 auto!important;padding:80px 0!important;background:#faf5ea!important}
    .applications .section-head{width:calc(100% - 80px)!important;margin:0 auto 34px!important}
    .applications .section-head h2{color:#0b2d55!important}
    .application-stage{width:calc(100% - 80px)!important;gap:22px!important;background:transparent!important}
    .application{height:430px!important;grid-template-rows:300px 130px!important;flex:0 0 calc((100% - 66px)/4)!important;background:transparent!important}
    .application img{padding:0!important;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center bottom!important;border-bottom-right-radius:92px!important;background:#f6e7d6!important;filter:drop-shadow(10px 15px 11px rgba(28,47,58,.18))!important}
    .application:nth-child(2) img{background:#f5e8cf!important}.application:nth-child(3) img{background:#e4eee5!important}.application:nth-child(4) img{background:#e1edf0!important}.application:nth-child(5) img{background:#f2e1dd!important}.application:nth-child(6) img{background:#f0e8cf!important}
    .application div{min-height:130px!important;padding:22px 24px!important;background:#df8d6c!important}
    .application:nth-child(2) div{background:#dfb569!important}.application:nth-child(3) div{background:#a7c7b2!important}.application:nth-child(4) div{background:#a7c4cf!important}.application:nth-child(5) div{background:#d9a9a2!important}.application:nth-child(6) div{background:#d9bd76!important}
    .application h3{font-size:22px!important;color:#102f4d!important}
    .application small{color:#30516a!important}
    .application-controls{display:none!important}
    @media(max-width:760px){.finder{grid-template-columns:1fr!important}.finder-art{min-height:300px!important}.finder-copy{padding:48px 22px!important}.applications{padding:64px 22px!important}.applications .section-head,.application-stage{width:100%!important}.application{flex-basis:78vw!important;height:390px!important;grid-template-rows:266px 124px!important}.application img{border-bottom-right-radius:74px!important}.application div{min-height:124px!important}}
  `;
  document.head.append(splitAndApplicationRef);

  const supportSections=document.createElement("style");
  supportSections.textContent=`
    .resources{width:min(1500px,100%)!important;margin:0 auto!important;padding:80px 0!important;background:#faf5ea!important;color:#0b2d55!important}
    .resource-grid{width:calc(100% - 80px)!important;margin:0 auto!important;display:grid!important;grid-template-columns:.82fr 1.18fr!important;gap:0!important;min-height:420px!important;background:#fff!important;border-radius:28px!important;overflow:hidden!important}
    .resource-grid>div:first-child{padding:72px 68px!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;background:#fff!important}
    .resource-grid>div:first-child>img{display:none!important}
    .resource-mark{width:45px!important;height:45px!important;margin-bottom:25px!important;display:grid!important;place-items:center!important;border:1px solid #b9c9dc!important;border-radius:50%!important;color:#1645a5!important;font:700 23px/1 Georgia,serif!important}
    .resource-grid .eyebrow{margin-bottom:14px!important;color:#1645a5!important}
    .resource-grid h2{margin:0!important;color:#0b2d55!important;font-size:clamp(38px,3.2vw,52px)!important}
    .resource-links{display:flex!important;flex-direction:column!important;justify-content:center!important;margin:0!important;padding:38px 68px!important;border-top:0!important;background:#fff!important}
    .resource-links a{grid-template-columns:1fr 26px!important;gap:18px!important;padding:24px 0!important;border-color:#dce7f1!important;color:#1645a5!important}
    .resource-links span,.resource-links i{display:none!important}
    .resource-links b{font:600 18px/1.25 Inter,Arial,sans-serif!important;color:#1645a5!important}
    .resource-links a::after{content:'→'!important;justify-self:end!important;font:400 24px/1 Inter,Arial,sans-serif!important}
    .resource-links a:hover b{text-decoration:underline!important;text-underline-offset:5px!important}
    .quote-section{width:min(1500px,100%)!important;margin:0 auto!important;padding:0!important;display:block!important;background:#faf5ea!important;border-radius:0!important}
    .quote-panel{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:50px!important;padding:78px 9%!important;text-align:center!important}
    .quote-option{display:flex!important;flex-direction:column!important;align-items:center!important;color:#0b2d55!important}
    .quote-icon{width:55px!important;height:55px!important;margin-bottom:23px!important;color:#1645a5!important}
    .quote-icon svg{width:100%!important;height:100%!important;fill:none!important;stroke:currentColor!important;stroke-width:1.7!important;stroke-linecap:round!important;stroke-linejoin:round!important}
    .quote-option h3{margin:0 0 12px!important;font:700 clamp(25px,2vw,32px)/1.06 Georgia,'Times New Roman',serif!important;letter-spacing:-.03em!important}
    .quote-option p{max-width:300px!important;margin:0 0 19px!important;color:#5b7188!important;font-size:15px!important}
    .quote-option a{color:#1645a5!important;font:800 13px Inter,Arial,sans-serif!important;text-decoration:underline!important;text-underline-offset:5px!important}
    @media(max-width:760px){.resources{padding:64px 22px!important}.resource-grid{width:100%!important;grid-template-columns:1fr!important;min-height:0!important;border-radius:20px!important}.resource-grid>div:first-child,.resource-links{padding:48px 28px!important}.resource-links a{padding:19px 0!important}.quote-section{width:100%!important}.quote-panel{grid-template-columns:1fr!important;gap:44px!important;padding:64px 28px!important}.quote-option p{max-width:340px!important}}
  `;
  document.head.append(supportSections);
  const resourceLead=document.querySelector(".resource-grid > div:first-child");
  if(resourceLead&&!resourceLead.querySelector(".resource-mark")){
    const mark=document.createElement("span");
    mark.className="resource-mark";
    mark.setAttribute("aria-hidden","true");
    mark.textContent="↗";
    resourceLead.prepend(mark);
  }
  const quoteSection=document.querySelector(".quote-section");
  if(quoteSection){
    quoteSection.innerHTML=`<div class="quote-panel">
      <article class="quote-option"><span class="quote-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z"/><path d="M16 4v4h4M8 12h8M8 16h5"/></svg></span><h3>Request a Quote</h3><p>Share your container, application, quantity and dimensions.</p><a href="https://sgvfoils.com/contact.html">Request a Quote →</a></article>
      <article class="quote-option"><span class="quote-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16v11H4z"/><path d="M7 7V4h10v3M8 12h8M12 10v4"/></svg></span><h3>Request a Sample</h3><p>Share your sample requirements to begin the conversation.</p><a href="https://sgvfoils.com/contact.html">Request a Sample →</a></article>
      <article class="quote-option"><span class="quote-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></span><h3>Find a Starting Point</h3><p>Use the Compatibility Guide to select a relevant seal family.</p><a href="#finder">Open Compatibility Guide →</a></article>
    </div>`;
  }

  const activiaGuideStyle=document.createElement("style");
  activiaGuideStyle.textContent=`
    .finder{position:relative!important;grid-template-columns:minmax(0,58%) minmax(360px,42%)!important;min-height:510px!important;background:#fff8e6!important;color:#0b2d55!important;overflow:hidden!important}
    .finder-art{position:relative!important;min-height:510px!important;background:#e8def7!important;overflow:hidden!important}
    .finder-art::after{content:''!important;position:absolute!important;z-index:1!important;right:-11%!important;bottom:-38%!important;width:68%!important;height:69%!important;border-radius:52% 48% 0 0!important;background:#fff8e6!important;opacity:1!important}
    .finder-art>img:first-child{position:relative!important;z-index:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;filter:none!important}
    .finder-copy{position:relative!important;z-index:2!important;padding:72px clamp(42px,5.2vw,100px)!important;background:#fff8e6!important;color:#0b2d55!important}
    .finder-copy .eyebrow{color:#1645a5!important;margin-bottom:14px!important}
    .finder h2{max-width:340px!important;color:#0b2d55!important;font-size:clamp(42px,4.2vw,61px)!important;line-height:.98!important}
    .finder-copy>p:not(.eyebrow){color:#395a72!important;font-size:16px!important;line-height:1.45!important}
    .finder-copy label{color:#0b2d55!important;font-weight:800!important}
    .finder-selects{gap:11px!important;margin:27px 0!important}
    .finder-selects select{border:1px solid #c5d4df!important;border-radius:0!important;background:#fff!important;color:#0b2d55!important}
    .finder .light{background:#1645a5!important;color:#fff!important;border-radius:999px!important;box-shadow:none!important}
    .finder .light:hover{background:#0b2d55!important;color:#fff!important}
    .finder-result{color:#1645a5!important}
    @media(max-width:900px){.finder{grid-template-columns:1fr 1fr!important}.finder-copy{padding:56px 40px!important}}
    @media(max-width:760px){.finder{grid-template-columns:1fr!important;min-height:0!important}.finder-art{min-height:300px!important}.finder-art::after{right:-20%!important;bottom:-46%!important;width:85%!important;height:62%!important}.finder-copy{padding:54px 22px 58px!important}.finder h2{font-size:42px!important}.finder-selects{grid-template-columns:1fr!important}}
  `;
  document.head.append(activiaGuideStyle);

  const qualitySection=document.querySelector(".quality");
  const qualityGrid=qualitySection?.querySelector(".quality-grid");
  if(qualityGrid){
    qualityGrid.innerHTML=`<div class="quality-intro">
      <p class="eyebrow">QUALITY &amp; MANUFACTURING</p>
      <h2>From requirement<br>to dispatch.</h2>
      <p>Quality is the keyword at SGV. Our process control is based on ISO 9001:2015.</p>
      <a href="#quote" class="quality-link">Discuss your requirement →</a>
    </div>
    <div class="quality-gallery" aria-label="Quality and manufacturing process">
      <figure><img src="https://sgvfoils.com/images/product-layes/HDPE_3.jpg" alt="HDPE sealing wad layer construction"><figcaption><span>01</span> Structure selection</figcaption></figure>
      <figure><img src="https://sgvfoils.com/images/product-layes/PET_3.jpg" alt="PET sealing wad layer construction"><figcaption><span>02</span> Layer construction</figcaption></figure>
      <figure><img src="https://sgvfoils.com/images/product-layes/HDPE_6.jpg" alt="HDPE sealing wad technical construction"><figcaption><span>03</span> Quality checks</figcaption></figure>
    </div>`;
  }
  const activiaQualityStyle=document.createElement("style");
  activiaQualityStyle.textContent=`
    .quality{width:min(1500px,100%)!important;margin:0 auto!important;padding:80px 0!important;background:#fff8e6!important}
    .quality-grid{width:calc(100% - 80px)!important;margin:0 auto!important;display:grid!important;grid-template-columns:27% 1fr!important;gap:54px!important;align-items:center!important;padding:0!important;background:transparent!important;overflow:visible!important}
    .quality-intro{display:flex!important;min-height:408px!important;flex-direction:column!important;justify-content:center!important;color:#0b2d55!important}
    .quality-intro .eyebrow{color:#1645a5!important;margin-bottom:16px!important}
    .quality-intro h2{margin:0!important;color:#0b2d55!important;font:700 clamp(38px,3.7vw,57px)/1.02 Georgia,'Times New Roman',serif!important;letter-spacing:-.04em!important}
    .quality-intro>p:not(.eyebrow){margin:20px 0 23px!important;color:#516b82!important;font-size:15px!important}
    .quality-link{width:max-content!important;padding:12px 18px!important;border:1.5px solid #1645a5!important;border-radius:999px!important;color:#1645a5!important;font:800 12px Inter,Arial,sans-serif!important;transition:.2s!important}
    .quality-link:hover{background:#1645a5!important;color:#fff!important}
    .quality-gallery{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:22px!important}
    .quality-gallery figure{position:relative!important;height:430px!important;margin:0!important;overflow:hidden!important;border-radius:25px!important;background:#e3edf0!important}
    .quality-gallery img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;transition:transform .4s ease!important}
    .quality-gallery figure:hover img{transform:scale(1.045)!important}
    .quality-gallery figcaption{position:absolute!important;left:0!important;right:0!important;bottom:0!important;padding:18px 19px!important;background:rgba(8,39,71,.82)!important;color:#fff!important;font:700 14px Inter,Arial,sans-serif!important}
    .quality-gallery figcaption span{margin-right:10px!important;color:#cfe4ff!important;font-size:10px!important;letter-spacing:.12em!important}
    @media(max-width:1000px){.quality-grid{grid-template-columns:1fr!important;gap:30px!important}.quality-intro{min-height:0!important;max-width:520px!important}.quality-gallery figure{height:360px!important}}
    @media(max-width:760px){.quality{padding:64px 22px!important}.quality-grid{width:100%!important}.quality-gallery{grid-template-columns:repeat(3,76vw)!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;padding-bottom:8px!important}.quality-gallery figure{height:365px!important;scroll-snap-align:start!important}}
  `;
  document.head.append(activiaQualityStyle);

  const clientLogoStrip=document.createElement("style");
  clientLogoStrip.textContent=`
    .footer-clients{margin-inline:calc(-1 * max(42px,calc((100vw - 1500px)/2)))!important;padding:28px max(42px,calc((100vw - 1500px)/2)) 32px!important;border-bottom:1px solid rgba(255,255,255,.13)!important;background:#052652!important}
    .footer-clients p{margin:0 0 20px!important;color:#a9c8eb!important;font:800 10px/1 Inter,Arial,sans-serif!important;letter-spacing:.16em!important;text-transform:uppercase!important}
    .client-logo-grid{display:grid!important;grid-template-columns:repeat(9,minmax(0,1fr))!important;gap:26px!important;align-items:center!important}
    .client-logo-grid img{display:block!important;width:100%!important;height:42px!important;object-fit:contain!important;filter:brightness(0) invert(1)!important;opacity:.88!important;transition:opacity .2s ease,transform .2s ease!important}
    .client-logo-grid img:hover{opacity:1!important;transform:translateY(-2px)!important}
    @media(max-width:900px){.client-logo-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:22px!important}.footer-clients{margin-inline:-22px!important;padding:28px 22px!important}}
    @media(max-width:520px){.client-logo-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:22px 18px!important}.client-logo-grid img{height:36px!important}}
  `;
  document.head.append(clientLogoStrip);
  if(footer&&!footer.querySelector(".footer-clients")){
    const clients=document.createElement("section");
    clients.className="footer-clients";
    clients.setAttribute("aria-label","Client logos");
    clients.innerHTML=`<p>Client logos</p><div class="client-logo-grid">
      <img src="Client%20logos/white/clavin-care.png" alt="CavinKare">
      <img src="Client%20logos/haldiraam.svg" alt="Haldiram's">
      <img src="Client%20logos/hatsun.png" alt="Hatsun">
      <img src="Client%20logos/heritage.webp" alt="Heritage">
      <img src="Client%20logos/mother-dairy.png" alt="Mother Dairy">
      <img src="Client%20logos/nilons.avif" alt="Nilon's">
      <img src="Client%20logos/patanjali.png" alt="Patanjali">
      <img src="Client%20logos/reckit.webp" alt="Reckitt">
      <img src="Client%20logos/white/vlcc.png" alt="VLCC">
    </div>`;
    footer.querySelector(".footer-family")?.insertAdjacentElement("afterend",clients);
  }

  // Clean technical cards: use SGV cutout visuals rather than the blue diagram backgrounds.
  document.querySelectorAll(".quality-gallery figure img").forEach((image,index)=>{
    const visuals=[
      ["https://sgvfoils.com/images/hdp-pro11.png","Induction sealing wad"],
      ["https://sgvfoils.com/images/hdp-pro13.png","PET sealing wad"],
      ["https://sgvfoils.com/images/hdp-pro19.png","Flexible induction sealing wad"],
    ][index];
    if(visuals){image.src=visuals[0];image.alt=visuals[1];}
  });
  const finalLayoutSystem=document.createElement("style");
  finalLayoutSystem.textContent=`
    .container-section,.products,.finder,.applications,.about,.quality,.resources,.quote-section{width:min(1500px,100%)!important;margin-left:auto!important;margin-right:auto!important;padding-left:0!important;padding-right:0!important}
    .products .section-head,.product-window,.applications .section-head,.application-stage,.quality-grid,.resource-grid{width:100%!important}
    .quality-gallery figure{background:#edf3f3!important}
    .quality-gallery img{padding:28px!important;object-fit:contain!important;background:transparent!important;filter:drop-shadow(10px 16px 11px rgba(28,47,58,.2))!important}
    .site-header nav .nav-chevron{display:none!important}
    @media(max-width:760px){.container-section,.products,.finder,.applications,.about,.quality,.resources,.quote-section{width:100%!important;padding-left:22px!important;padding-right:22px!important}.products .section-head,.product-window,.applications .section-head,.application-stage,.quality-grid,.resource-grid{width:100%!important}}
  `;
  document.head.append(finalLayoutSystem);
  document.querySelectorAll(".site-header nav .nav-chevron").forEach(icon=>icon.remove());

  const applicationsSection=document.querySelector(".applications");
  if(applicationsSection&&!document.querySelector(".about-stats")){
    const about=document.createElement("section");
    about.className="about about-stats";
    about.id="about";
    about.innerHTML=`<div class="about-stats-copy"><p class="eyebrow">ABOUT SGV</p><h2>A specialist in<br>sealing solutions.</h2><p>SGV Foils Pvt. Ltd. manufactures aluminium foil lids and induction sealing wads for packaging applications.</p><a href="#quote">Discuss your requirement →</a></div><div class="about-stats-visual"><img src="https://sgvfoils.com/images/ala.png" alt="Embossed aluminium foil lid"><div class="stat-grid"><div><b data-stat="2">0</b><span>Core solution families</span></div><div><b data-stat="5">0</b><span>Container materials</span></div><div><b data-stat="6">0</b><span>Industries served</span></div></div></div>`;
    applicationsSection.insertAdjacentElement("afterend",about);
    const counters=about.querySelectorAll("[data-stat]");
    const animateCounters=()=>counters.forEach(counter=>{
      const target=Number(counter.dataset.stat);const started=performance.now();
      const frame=now=>{const progress=Math.min(1,(now-started)/900);counter.textContent=Math.round(target*(1-Math.pow(1-progress,3)));if(progress<1)requestAnimationFrame(frame)};
      requestAnimationFrame(frame);
    });
    if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){animateCounters();observer.disconnect()}},{threshold:.45});observer.observe(about)}else{animateCounters()}
  }
  const aboutStatsStyle=document.createElement("style");
  aboutStatsStyle.textContent=`
    .about-stats{width:min(1500px,100%)!important;margin:0 auto!important;padding:80px 0!important;display:grid!important;grid-template-columns:.85fr 1.15fr!important;gap:72px!important;align-items:center!important;background:#f2e7d5!important}
    .about-stats-copy{padding-left:0!important;color:#0b2d55!important}
    .about-stats-copy .eyebrow{color:#1645a5!important}
    .about-stats-copy h2{margin:0!important;font:700 clamp(40px,4vw,58px)/1.02 Georgia,'Times New Roman',serif!important;letter-spacing:-.04em!important}
    .about-stats-copy>p:not(.eyebrow){max-width:410px!important;color:#526d83!important}
    .about-stats-copy a{display:inline-flex!important;margin-top:15px!important;padding:12px 18px!important;border:1.5px solid #1645a5!important;border-radius:999px!important;color:#1645a5!important;font:800 12px Inter,Arial,sans-serif!important}
    .about-stats-visual{min-height:360px!important;position:relative!important;display:grid!important;place-items:center!important;background:#dce8e7!important;overflow:hidden!important}
    .about-stats-visual>img{width:55%!important;height:64%!important;object-fit:contain!important;filter:drop-shadow(14px 22px 15px rgba(6,43,74,.24))!important}
    .stat-grid{position:absolute!important;left:0!important;right:0!important;bottom:0!important;display:grid!important;grid-template-columns:repeat(3,1fr)!important;background:#1645a5!important;color:#fff!important}
    .stat-grid div{min-height:104px!important;padding:20px!important;border-right:1px solid rgba(255,255,255,.22)!important}.stat-grid div:last-child{border:0!important}
    .stat-grid b{display:block!important;font:700 34px/1 Georgia,'Times New Roman',serif!important}.stat-grid span{display:block!important;margin-top:6px!important;font:700 10px/1.2 Inter,Arial,sans-serif!important;letter-spacing:.05em!important}
    @media(max-width:760px){.about-stats{width:100%!important;padding:64px 22px!important;grid-template-columns:1fr!important;gap:34px!important}.about-stats-visual{min-height:320px!important}.about-stats-copy{padding:0!important}}
  `;
  document.head.append(aboutStatsStyle);

  // Use the supplied Stuff assets consistently across campaign, category, guide and process visuals.
  const stuffVisuals=document.createElement("style");
  stuffVisuals.textContent=`
    .container-grid button:nth-child(1)::before{background-image:url('Stuff/category-ps-premium.png')!important}
    .container-grid button:nth-child(2)::before{background-image:url('Stuff/category-pp-premium.png')!important}
    .container-grid button:nth-child(3)::before{background-image:url('Stuff/category-hdpe-premium.png')!important}
    .container-grid button:nth-child(4)::before{background-image:url('Stuff/category-pet-premium.png')!important}
    .container-grid button:nth-child(5)::before{background-image:url('Stuff/category-glass-premium.png')!important}
    .footer-clients p,.footer-family{display:none!important}
    .quality,.about-stats,.finder{background:transparent!important}
    .quality-grid,.about-stats-visual,.quality-gallery figure,.finder-art,.finder-copy{background:transparent!important}
    .finder{width:100%!important;max-width:none!important;margin:0!important;border-radius:0!important;grid-template-columns:1fr 1fr!important}
    .finder-art::after{display:none!important}
    .finder-art>img:first-child{width:100%!important;height:100%!important;object-fit:cover!important}
    .quality-gallery img{background:transparent!important}
    @media(max-width:760px){.finder{grid-template-columns:1fr!important}.finder-copy{background:#faf5ea!important}}
  `;
  document.head.append(stuffVisuals);
  const finalGuideImage=document.querySelector(".finder-art > img:first-child");
  if(finalGuideImage){finalGuideImage.src="Stuff/Compatible guide.png";finalGuideImage.alt="SGV Foils compatibility guide visual";}
  document.querySelectorAll(".quality-gallery figure img").forEach((image,index)=>{
    const qualityVisuals=["Stuff/Structure selection.png","Stuff/layer construction.png","Stuff/Qaulity check.png"];
    image.src=qualityVisuals[index];
  });
  footer?.querySelector(".footer-family")?.remove();
  footer?.querySelector(".footer-clients p")?.remove();

  // Restore the high-contrast guide panel and fit the supplied process photography edge-to-edge.
  const guideAndQualityFinal=document.createElement("style");
  guideAndQualityFinal.textContent=`
    .finder-copy{background:#1645a5!important;color:#fff!important}
    .finder h2,.finder-copy>p:not(.eyebrow),.finder-copy label,.finder-result{color:#fff!important}
    .finder-copy .eyebrow{color:#d8e8ff!important}
    .finder-selects select{background:#fff!important;color:#0b2d55!important}
    .finder .light{background:#fff!important;color:#1645a5!important}
    .quality-gallery img{width:100%!important;height:100%!important;padding:0!important;object-fit:cover!important;object-position:center!important}
  `;
  document.head.append(guideAndQualityFinal);
  if(footer){
    const clientPaths=[
      "Client%20logos/clavin%20care.jpg","Client%20logos/haldiraam.svg","Client%20logos/hatsun.png",
      "Client%20logos/heritage.webp","Client%20logos/mother-dairy.png","Client%20logos/nilons.avif",
      "Client%20logos/patanjali.png","Client%20logos/reckit.webp","Client%20logos/VLCC.jpg"
    ];
    footer.querySelectorAll(".client-logo-grid img").forEach((image,index)=>{if(clientPaths[index])image.src=clientPaths[index]});
  }

  const aboutSection=document.querySelector(".about-stats");
  if(aboutSection){
    aboutSection.innerHTML=`<div class="about-fage-copy"><p class="eyebrow">ABOUT SGV</p><h2>A specialist in<br>sealing solutions.</h2><p>SGV Foils Pvt. Ltd. manufactures aluminium foil lids and induction sealing wads for packaging applications.</p><div class="about-fage-stats"><div><b data-fage-stat="2">0</b><span>Solution families</span></div><div><b data-fage-stat="5">0</b><span>Container materials</span></div><div><b data-fage-stat="6">0</b><span>Industries served</span></div></div></div><div class="about-fage-media"><figure><img src="Stuff/Structure selection.png" alt="Aluminium foil materials"></figure><figure><img src="Stuff/layer construction.png" alt="Layer construction"></figure><figure><img src="Stuff/Qaulity check.png" alt="Quality check process"></figure></div>`;
    const countUp=()=>aboutSection.querySelectorAll("[data-fage-stat]").forEach(counter=>{const target=Number(counter.dataset.fageStat);const start=performance.now();const frame=now=>{const p=Math.min(1,(now-start)/850);counter.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(frame)};requestAnimationFrame(frame)});
    if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){countUp();observer.disconnect()}},{threshold:.35});observer.observe(aboutSection)}else{countUp()}
  }
  const fageAboutStyle=document.createElement("style");
  fageAboutStyle.textContent=`
    .about-stats{width:min(1500px,100%)!important;margin:0 auto!important;padding:0!important;display:grid!important;grid-template-columns:30% 1fr!important;gap:0!important;background:transparent!important}
    .about-fage-copy{min-height:460px!important;padding:54px 42px!important;display:flex!important;flex-direction:column!important;justify-content:center!important;background:#062b4d!important;color:#fff!important}
    .about-fage-copy .eyebrow{color:#bcd8f3!important;margin-bottom:16px!important}.about-fage-copy h2{margin:0!important;color:#fff!important;font:700 clamp(35px,3.35vw,52px)/1.04 Georgia,'Times New Roman',serif!important;letter-spacing:-.035em!important}.about-fage-copy>p:not(.eyebrow){color:#d6e6f2!important;font-size:14px!important;line-height:1.5!important}
    .about-fage-stats{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important;margin-top:23px!important}.about-fage-stats b{display:block!important;color:#fff!important;font:700 29px/1 Georgia,'Times New Roman',serif!important}.about-fage-stats span{display:block!important;margin-top:5px!important;color:#c5dbed!important;font:700 9px/1.2 Inter,Arial,sans-serif!important;letter-spacing:.04em!important}
    .about-fage-media{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important;background:#f2e7d5!important}.about-fage-media figure{height:460px!important;margin:0!important;overflow:hidden!important;background:#eef1ed!important}.about-fage-media img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;transition:transform .4s ease!important}.about-fage-media figure:hover img{transform:scale(1.04)!important}
    @media(max-width:900px){.about-stats{grid-template-columns:1fr!important}.about-fage-copy{min-height:0!important}.about-fage-media figure{height:340px!important}}@media(max-width:600px){.about-fage-copy{padding:50px 24px!important}.about-fage-media{grid-template-columns:repeat(3,78vw)!important;overflow-x:auto!important}.about-fage-media figure{height:355px!important}}
  `;
  document.head.append(fageAboutStyle);

  // Footer client marks: keep them in the supplied root folder and place the strip in a guaranteed visible footer position.
  if(footer){
    let clients=footer.querySelector(".footer-clients");
    if(!clients){
      clients=document.createElement("section");
      clients.className="footer-clients";
      clients.setAttribute("aria-label","Client logos");
      clients.innerHTML='<div class="client-logo-grid"></div>';
    }
    const clientGrid=clients.querySelector(".client-logo-grid");
    if(clientGrid){clientGrid.innerHTML=`<img src="Client%20logos/clavin%20care.jpg" alt="CavinKare"><img src="Client%20logos/haldiraam.svg" alt="Haldiram's"><img src="Client%20logos/hatsun.png" alt="Hatsun"><img src="Client%20logos/heritage.webp" alt="Heritage"><img src="Client%20logos/mother-dairy.png" alt="Mother Dairy"><img src="Client%20logos/nilons.avif" alt="Nilon's"><img src="Client%20logos/patanjali.png" alt="Patanjali"><img src="Client%20logos/reckit.webp" alt="Reckitt"><img src="Client%20logos/VLCC.jpg" alt="VLCC">`}
    footer.querySelector(".footer-links")?.insertAdjacentElement("afterend",clients);
  }
  const finalContentFixes=document.createElement("style");
  finalContentFixes.textContent=`
    .footer-clients{display:block!important;margin:0!important;padding:30px 0!important;border-top:1px solid rgba(255,255,255,.13)!important;border-bottom:1px solid rgba(255,255,255,.13)!important;background:transparent!important}
    .footer-clients .client-logo-grid{display:grid!important;grid-template-columns:repeat(9,minmax(0,1fr))!important;align-items:center!important;gap:25px!important}.footer-clients .client-logo-grid img{display:block!important;width:100%!important;height:44px!important;object-fit:contain!important;filter:brightness(0) invert(1)!important;opacity:1!important}
    .container-section,.container-grid{background:transparent!important}
    .finder-copy{display:flex!important;min-height:510px!important;flex-direction:column!important;justify-content:center!important;padding-top:64px!important;padding-bottom:64px!important}
    .application img{object-fit:cover!important;object-position:center!important}
    @media(max-width:760px){.footer-clients .client-logo-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:22px!important}.finder-copy{min-height:0!important;padding-top:54px!important;padding-bottom:54px!important}}
  `;
  document.head.append(finalContentFixes);
  const applicationImages=["Stuff/Structure selection.png","Stuff/layer construction.png","Stuff/Qaulity check.png","Stuff/banner_1.png","Stuff/banner_2.png","Stuff/banner_3.png"];
  document.querySelectorAll(".application-stage .application img").forEach((image,index)=>{if(applicationImages[index])image.src=applicationImages[index]});

  if(aboutSection){
    aboutSection.innerHTML=`<div class="about-chobani-copy"><p class="eyebrow">ABOUT SGV</p><h2>Built around<br>the seal.</h2><p>SGV Foils Pvt. Ltd. manufactures aluminium foil lids and induction sealing wads for packaging applications.</p><a href="#quote">Discuss your requirement</a></div><div class="about-chobani-stage"><img class="about-stage-left" src="https://sgvfoils.com/images/alfoil-lids2.png" alt="Embossed aluminium foil lid"><img class="about-stage-main" src="https://sgvfoils.com/images/hdp-pro19.png" alt="Flexible induction sealing wad"><img class="about-stage-right" src="https://sgvfoils.com/images/alfoil-lids1.png" alt="Aluminium foil lid"><div class="about-chobani-stats"><div><b data-chobani-stat="2">0</b><span>Solution families</span></div><div><b data-chobani-stat="5">0</b><span>Container materials</span></div><div><b data-chobani-stat="6">0</b><span>Industries served</span></div></div></div>`;
    const animateAbout=()=>aboutSection.querySelectorAll("[data-chobani-stat]").forEach(counter=>{const target=Number(counter.dataset.chobaniStat);const started=performance.now();const frame=now=>{const progress=Math.min(1,(now-started)/850);counter.textContent=Math.round(target*(1-Math.pow(1-progress,3)));if(progress<1)requestAnimationFrame(frame)};requestAnimationFrame(frame)});
    if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){animateAbout();observer.disconnect()}},{threshold:.35});observer.observe(aboutSection)}else{animateAbout()}
  }
  const chobaniAboutStyle=document.createElement("style");
  chobaniAboutStyle.textContent=`
    .about-stats{width:100%!important;max-width:none!important;margin:0!important;padding:0!important;display:grid!important;grid-template-columns:30% 70%!important;gap:0!important;background:#062b4d!important}
    .about-chobani-copy{min-height:500px!important;padding:72px max(40px,calc((100vw - 1500px)/2)) 72px max(40px,calc((100vw - 1500px)/2))!important;display:flex!important;flex-direction:column!important;justify-content:center!important;background:#062b4d!important;color:#fff!important}
    .about-chobani-copy .eyebrow{color:#bcd8f3!important;margin-bottom:16px!important}.about-chobani-copy h2{margin:0!important;color:#fff!important;font:700 clamp(40px,3.8vw,60px)/1 Georgia,'Times New Roman',serif!important;letter-spacing:-.035em!important}.about-chobani-copy>p:not(.eyebrow){color:#d1e3ef!important;font-size:15px!important;line-height:1.5!important}.about-chobani-copy a{width:max-content!important;margin-top:18px!important;padding:12px 18px!important;border:1px solid rgba(255,255,255,.75)!important;border-radius:999px!important;color:#fff!important;font:800 12px Inter,Arial,sans-serif!important}
    .about-chobani-stage{position:relative!important;min-height:500px!important;overflow:hidden!important;background:radial-gradient(circle at 50% 28%,#195890,#062b4d 72%)!important}
    .about-chobani-stage>img{position:absolute!important;object-fit:contain!important;filter:drop-shadow(0 20px 18px rgba(0,0,0,.28))!important}.about-stage-left{width:34%!important;height:68%!important;left:-5%!important;bottom:-3%!important;transform:rotate(-8deg)!important}.about-stage-main{width:38%!important;height:67%!important;left:31%!important;bottom:3%!important}.about-stage-right{width:34%!important;height:67%!important;right:-5%!important;bottom:-2%!important;transform:rotate(9deg)!important}
    .about-chobani-stats{position:absolute!important;left:6%!important;right:6%!important;top:42px!important;display:flex!important;justify-content:center!important;gap:55px!important;color:#fff!important}.about-chobani-stats div{text-align:center!important}.about-chobani-stats b{display:block!important;font:700 34px/1 Georgia,'Times New Roman',serif!important}.about-chobani-stats span{display:block!important;margin-top:5px!important;color:#c7deed!important;font:700 10px/1.2 Inter,Arial,sans-serif!important;letter-spacing:.06em!important}
    @media(max-width:900px){.about-stats{grid-template-columns:1fr!important}.about-chobani-copy{min-height:0!important;padding:64px 42px!important}.about-chobani-stage{min-height:430px!important}}@media(max-width:600px){.about-chobani-copy{padding:56px 24px!important}.about-chobani-stage{min-height:370px!important}.about-chobani-stats{top:24px!important;gap:18px!important}.about-stage-left{width:42%!important}.about-stage-main{width:48%!important;left:27%!important}.about-stage-right{width:42%!important}}
  `;
  document.head.append(chobaniAboutStyle);

  // Final editorial layout: a blue, Yeo-inspired story panel with an overlapping card.
  // The image remains one of the supplied local Stuff assets, and the card stays blue rather than white.
  const finderHeading=document.querySelector(".finder h2");
  if(finderHeading) finderHeading.innerHTML="Find a relevant<br>seal family.";

  if(aboutSection){
    aboutSection.innerHTML=`<div class="about-yeo-media"><img src="Stuff/category-ps.png" alt="Aluminium foil lid on a sealed PS cup"></div><div class="about-yeo-card"><p class="eyebrow">ABOUT SGV</p><h2>Built around<br>the seal.</h2><p>SGV Foils Pvt. Ltd. develops aluminium foil lids and induction sealing wads for reliable packaging performance.</p><a href="#quote">Discuss your requirement <span>→</span></a><div class="about-yeo-stats"><div><b data-yeo-stat="2">0</b><span>Solution families</span></div><div><b data-yeo-stat="5">0</b><span>Container materials</span></div><div><b data-yeo-stat="6">0</b><span>Industries served</span></div></div></div>`;
    const animateYeo=()=>aboutSection.querySelectorAll("[data-yeo-stat]").forEach(counter=>{const target=Number(counter.dataset.yeoStat);const started=performance.now();const frame=now=>{const progress=Math.min(1,(now-started)/850);counter.textContent=Math.round(target*(1-Math.pow(1-progress,3)));if(progress<1)requestAnimationFrame(frame)};requestAnimationFrame(frame)});
    if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){animateYeo();observer.disconnect()}},{threshold:.35});observer.observe(aboutSection)}else{animateYeo()}
  }
  const yeoAboutStyle=document.createElement("style");
  yeoAboutStyle.textContent=`
    .finder h2{max-width:560px!important;white-space:nowrap!important}
    .about-stats{width:min(1500px,100%)!important;min-height:530px!important;margin:0 auto!important;padding:0!important;display:block!important;position:relative!important;overflow:hidden!important;background:#063b79!important}
    .about-yeo-media{width:61%!important;height:530px!important;overflow:hidden!important;background:#0b4a91!important}.about-yeo-media img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important}
    .about-yeo-card{position:absolute!important;z-index:2!important;top:50%!important;right:5.25%!important;width:43%!important;transform:translateY(-50%)!important;padding:50px 54px!important;background:#164fa3!important;color:#fff!important;box-shadow:0 20px 46px rgba(1,24,58,.27)!important}
    .about-yeo-card .eyebrow{margin:0 0 14px!important;color:#c8e2ff!important;font:800 11px/1 Inter,Arial,sans-serif!important;letter-spacing:.12em!important}.about-yeo-card h2{margin:0!important;color:#fff!important;font:700 clamp(38px,3.5vw,56px)/.98 Georgia,'Times New Roman',serif!important;letter-spacing:-.035em!important}.about-yeo-card>p:not(.eyebrow){max-width:470px!important;margin:20px 0 0!important;color:#e1efff!important;font:400 16px/1.55 Inter,Arial,sans-serif!important}.about-yeo-card a{display:inline-flex!important;align-items:center!important;gap:18px!important;margin-top:24px!important;padding:13px 18px!important;border:1px solid rgba(255,255,255,.72)!important;border-radius:999px!important;color:#fff!important;font:800 12px Inter,Arial,sans-serif!important}.about-yeo-card a span{font-size:17px!important;line-height:1!important}
    .about-yeo-stats{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:14px!important;margin-top:32px!important;padding-top:20px!important;border-top:1px solid rgba(255,255,255,.24)!important}.about-yeo-stats b{display:block!important;color:#fff!important;font:700 30px/1 Georgia,'Times New Roman',serif!important}.about-yeo-stats span{display:block!important;margin-top:5px!important;color:#cbe3ff!important;font:700 9px/1.25 Inter,Arial,sans-serif!important;letter-spacing:.045em!important}
    .site-footer .footer-clients{visibility:visible!important;opacity:1!important}.site-footer .footer-clients .client-logo-grid{min-height:44px!important}.site-footer .footer-clients .client-logo-grid img{position:relative!important;z-index:1!important}
    @media(max-width:900px){.about-stats{min-height:0!important;display:grid!important;grid-template-columns:1fr!important}.about-yeo-media{width:100%!important;height:420px!important}.about-yeo-card{position:relative!important;top:auto!important;right:auto!important;width:calc(100% - 48px)!important;transform:none!important;margin:-76px 24px 24px!important;padding:42px 36px!important}}@media(max-width:600px){.finder h2{white-space:normal!important}.about-yeo-media{height:330px!important}.about-yeo-card{width:calc(100% - 32px)!important;margin:-42px 16px 16px!important;padding:38px 25px!important}.about-yeo-stats{gap:9px!important}.about-yeo-stats b{font-size:26px!important}}
  `;
  document.head.append(yeoAboutStyle);

  // Category photography is deliberately unobstructed: no dark band or gradient layer over the images.
  const categoryVisualCleanup=document.createElement("style");
  categoryVisualCleanup.textContent=`
    .container-grid button::after{display:none!important;content:none!important;background:none!important}
    .container-grid button::before{filter:none!important}
    .container-grid button:hover::before{filter:saturate(1.03)!important}
    .container-grid button b,.container-grid button small{text-shadow:0 2px 10px rgba(2,22,42,.55)!important}
  `;
  document.head.append(categoryVisualCleanup);

  // Rebuild the client strip once at the end so it cannot be displaced by earlier footer transforms.
  if(footer){
    let clients=footer.querySelector(".footer-clients");
    if(!clients){clients=document.createElement("section");clients.className="footer-clients";}
    clients.setAttribute("aria-label","Client logos");
    clients.innerHTML=`<div class="client-logo-grid"><img src="Client logos/Clavin.webp" alt="CavinKare"><img src="Client logos/Haldriram.webp" alt="Haldiram's"><img src="Client logos/Hatsun.webp" alt="Hatsun"><img src="Client logos/heritage.webp" alt="Heritage"><img src="Client logos/mother dairy.webp" alt="Mother Dairy"><img src="Client logos/Nilons.webp" alt="Nilon's"><img src="Client logos/patanzali.webp" alt="Patanjali"><img src="Client logos/reckit.webp" alt="Reckitt"><img src="Client logos/VLCC.webp" alt="VLCC"></div>`;
    footer.querySelector(".footer-links")?.insertAdjacentElement("afterend",clients);
  }

  // Final brand pass: use the supplied LLP mark and show the requested company name.
  document.querySelectorAll('img[src="SGV Foil Logo.png"]').forEach(image=>{image.src="SGV LLP Logo.png";image.alt="SGV Packk LLP"});
  const companyWalker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(companyWalker.nextNode()) companyWalker.currentNode.nodeValue=companyWalker.currentNode.nodeValue.replace(/SGV Foils/gi,"SGV Packk LLP");
  document.title=document.title.replace(/SGV Foils/gi,"SGV Packk LLP");
  const slides=[...document.querySelectorAll(".hero-slide")],dots=[...document.querySelectorAll(".dots button")];let slide=0,timer;
  const show=n=>{slide=(n+slides.length)%slides.length;slides.forEach((x,i)=>x.classList.toggle("is-active",i===slide));dots.forEach((x,i)=>x.classList.toggle("active",i===slide))};
  const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(slide+1),6000)};document.querySelector("#heroPrev").onclick=()=>{show(slide-1);restart()};document.querySelector("#heroNext").onclick=()=>{show(slide+1);restart()};dots.forEach((x,i)=>x.onclick=()=>{show(i);restart()});let start=0;document.querySelector(".hero").addEventListener("touchstart",e=>start=e.changedTouches[0].clientX,{passive:true});document.querySelector(".hero").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>45)show(slide+(d<0?1:-1));restart()},{passive:true});restart();
  const track=document.querySelector("#productTrack"),prev=document.querySelector("#prevProduct"),next=document.querySelector("#nextProduct");let family="all",container="all",page=0;const visible=()=>[...track.querySelectorAll(".product:not([hidden])")],per=()=>innerWidth<460?1:innerWidth<720?2:innerWidth<1050?3:4;
  function render(){const a=visible(),max=Math.max(0,a.length-per());page=Math.min(page,max);const step=a[0]?a[0].getBoundingClientRect().width+18:0;track.style.transform=`translateX(${-page*step}px)`;prev.disabled=!page;next.disabled=page>=max}
  function apply(){[...track.children].forEach(c=>c.hidden=!((family==="all"||c.dataset.family===family)&&(container==="all"||c.dataset.container.split(" ").includes(container))));page=0;requestAnimationFrame(render)}
  document.querySelectorAll("[data-family]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-family]").forEach(x=>x.classList.remove("active"));b.classList.add("active");family=b.dataset.family;apply()});document.querySelectorAll("[data-filter-container]").forEach(b=>b.onclick=()=>{container=b.dataset.filterContainer;document.querySelector("#products").scrollIntoView({behavior:"smooth"});apply()});prev.onclick=()=>{page--;render()};next.onclick=()=>{page++;render()};addEventListener("resize",render);render();
  document.querySelector("#findSeal").onclick=()=>{const c=document.querySelector("#finderContainer").value,i=document.querySelector("#finderIndustry").value,f=(c==="ps"||c==="pp")?"Aluminium Foil Lids":"Induction Sealing Wads";document.querySelector("#finderResult").textContent=`${f} are a relevant starting family for ${c.toUpperCase()} in ${i}. Final selection requires technical validation.`};
  const menu=document.querySelector("#menu"),nav=document.querySelector("#nav");menu.onclick=()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)};
  // Keep the landing page in the approved information architecture.
  const mainEl=document.querySelector("main"),heroEl=document.querySelector(".hero"),containerEl=document.querySelector(".container-section"),aboutEl=document.querySelector(".about"),productsEl=document.querySelector(".products"),finderEl=document.querySelector(".finder"),applicationsEl=document.querySelector(".applications"),qualityEl=document.querySelector(".quality"),resourcesEl=document.querySelector(".resources"),quoteEl=document.querySelector(".quote-section");
  if(mainEl&&heroEl){
    containerEl?.setAttribute("hidden","");
    let trusted=document.querySelector(".trusted-brands");
    if(!trusted){trusted=document.createElement("section");trusted.className="trusted-brands wrap";trusted.setAttribute("aria-labelledby","trusted-title");trusted.innerHTML=`<div><p class="eyebrow">TRUSTED BY LEADING BRANDS</p><h2 id="trusted-title">Built for brands that<br>protect what matters.</h2></div><div class="trusted-logo-grid"><img src="Client logos/Clavin.webp" alt="CavinKare"><img src="Client logos/Haldriram.webp" alt="Haldiram's"><img src="Client logos/Hatsun.webp" alt="Hatsun"><img src="Client logos/heritage.webp" alt="Heritage"><img src="Client logos/mother dairy.webp" alt="Mother Dairy"><img src="Client logos/Nilons.webp" alt="Nilon's"><img src="Client logos/patanzali.webp" alt="Patanjali"><img src="Client logos/reckit.webp" alt="Reckitt"><img src="Client logos/VLCC.webp" alt="VLCC"></div>`;}
    let why=document.querySelector(".why-choose");
    if(!why){why=document.createElement("section");why.className="why-choose wrap";why.setAttribute("aria-labelledby","why-title");why.innerHTML=`<div class="section-head"><div><p class="eyebrow">WHY CHOOSE SGV</p><h2 id="why-title">A better seal, built around your business.</h2></div><p>From first sample to repeat supply, our team combines technical depth with dependable execution.</p></div><div class="why-grid"><article><strong>01</strong><h3>Customisation</h3><p>Structures, print and peelability matched to your container and application.</p></article><article><strong>02</strong><h3>Technical expertise</h3><p>Practical guidance for selecting the right seal family and material combination.</p></article><article><strong>03</strong><h3>Quality-led supply</h3><p>ISO 9001:2015 process control with responsive export and production support.</p></article></div>`;}
    const ordered=[heroEl,trusted,aboutEl,productsEl,finderEl,applicationsEl,why,qualityEl,resourcesEl,quoteEl].filter(Boolean);
    ordered.forEach(section=>mainEl.appendChild(section));
    const orderStyles=document.createElement("style");orderStyles.textContent=`.trusted-brands{display:grid;grid-template-columns:minmax(240px,.8fr) 1.6fr;gap:48px;align-items:center;padding-block:72px}.trusted-logo-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:24px;align-items:center}.trusted-logo-grid img{width:100%;max-height:42px;object-fit:contain;filter:grayscale(1);opacity:.82}.why-choose{padding-block:88px}.why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:42px}.why-grid article{padding:28px;background:#e9c978}.why-grid article:nth-child(2){background:#a9c7b8}.why-grid article:nth-child(3){background:#a9c4cf}.why-grid strong{font-size:12px;letter-spacing:.12em;color:#164b94}.why-grid h3{margin:26px 0 10px;font-size:25px}.why-grid p{margin:0;max-width:30ch}@media(max-width:760px){.trusted-brands{grid-template-columns:1fr;gap:28px;padding-block:52px}.trusted-logo-grid{grid-template-columns:repeat(3,1fr);gap:18px}.why-choose{padding-block:58px}.why-grid{grid-template-columns:1fr;margin-top:28px}}`;document.head.appendChild(orderStyles);
  }
})();
