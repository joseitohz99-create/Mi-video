(() => {
  const DUR = 56.5;
  const frame = document.getElementById("frame"), stage = document.getElementById("stage");
  const fit = () => { stage.style.transform = `scale(${frame.clientWidth / 360})`; };
  new ResizeObserver(fit).observe(frame); fit();

  const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
  const lerp = (a,b,t) => a + (b-a)*clamp(t);
  const easeOut = t => 1 - Math.pow(1-clamp(t),3);
  const easeInOut = t => { const x=clamp(t); return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2; };
  const spring = e => e<=0?0:e>1.2?1:1-Math.exp(-9.5*e)*Math.cos(14*e);
  const el = id => document.getElementById(id);

  const CARDS = [
    { s:0.0,  e:1.3,  w:[["¿Por",0],["qué",0.25],["los",0.45],["judíos",0.65,1]] },
    { s:1.3,  e:2.85, w:[["no",1.3],["comen",1.45],["cerdo",1.65,2],["y",1.95],["los",2.1],["cristianos",2.25,1],["sí?",2.6]] },
    { s:2.85, e:4.15, w:[["Si",2.85],["los",3.05,1],["dos",3.25],["leen",3.45],["el",3.7],["mismo",3.85]] },
    { s:4.15, e:5.6,  w:[["libro:",4.15],["el",4.55],["Levítico.",4.8,2]] },
    { s:5.6,  e:7.35, w:[["Ahí",5.6],["Dios",5.9],["dice:",6.25],["coman",6.75,1]] },
    { s:7.35, e:9.4,  w:[["solo",7.35],["animales",7.65],["con",8.0],["la",8.15],["pezuña",8.35],["partida",8.8]] },
    { s:9.4,  e:10.9, w:[["y",9.4],["que",9.55],["rumien,",9.75,2],["como",10.3]] },
    { s:10.9, e:12.6, w:[["la",10.9],["vaca,",11.05],["que",11.3],["mastica",11.5],["dos",11.8],["veces",12.0],["lo",12.25],["que",12.35],["come.",12.45]] },
    { s:12.6, e:14.4, w:[["El",12.6],["cerdo",12.85,1],["tiene",13.15],["la",13.4],["pezuña",13.55]] },
    { s:14.4, e:15.5, w:[["partida,",14.4],["pero",14.7],["no",14.95],["rumia.",15.15,1]] },
    { s:15.5, e:17.5, w:[["Así",15.5],["que",15.75],["es",16.0],["impuro.",16.3,2]] },
    { s:17.5, e:19.7, w:[["Y",17.5],["los",17.65],["judíos",17.85],["lo",18.2],["siguen",18.4],["cumpliendo",18.75],["hasta",19.25],["hoy.",19.5]] },
    { s:19.7, e:22.4, w:[["¿Y",19.7],["los",19.9],["cristianos?",20.1,1],["Todo",20.7],["cambia",21.05],["con",21.45],["un",21.65],["sueño.",21.9]] },
    { s:22.4, e:25.8, w:[["Pedro",22.4],["sube",22.85],["a",23.1],["orar",23.25],["a",23.5],["una",23.7],["azotea,",23.95],["tiene",24.6],["hambre,",25.0,1]] },
    { s:25.8, e:29.8, w:[["y",25.8],["ve",26.0],["bajar",26.2],["del",26.6],["cielo",26.8],["un",27.2],["gran",27.4],["lienzo",27.7],["lleno",28.2],["de",28.6],["animales.",28.8,1]] },
    { s:29.8, e:33.4, w:[["Una",29.8],["voz",30.1],["le",30.4],["dice:",30.6],["«Levántate,",31.0],["Pedro,",31.7],["mata",32.2,1],["y",32.6],["come».",32.8,1]] },
    { s:33.4, e:36.8, w:[["Pedro",33.4],["se",33.8],["niega:",34.0],["«Nunca",34.5,1],["he",35.0],["comido",35.2],["nada",35.7],["impuro».",36.1,1]] },
    { s:36.8, e:39.7, w:[["Y",36.8],["la",37.0],["voz",37.2],["responde:",37.5],["«Lo",38.1],["que",38.35],["Dios",38.55],["ha",38.9],["purificado,",39.1,2]] },
    { s:39.7, e:42.3, w:[["tú",39.7],["no",39.9],["lo",40.1],["llames",40.3],["impuro».",40.7],["Tres",41.2,1],["veces.",41.6,1]] },
    { s:42.3, e:46.1, w:[["Pedro",42.3],["entendió",42.65],["que",43.1],["Dios",43.3],["ya",43.6],["no",43.8],["separaba",44.0,2],["a",44.55],["la",44.7],["gente",44.85],["por",45.2],["lo",45.4],["que",45.55],["comía,",45.75]] },
    { s:46.1, e:48.6, w:[["y",46.1],["la",46.3],["mayoría",46.5],["de",46.95],["los",47.1],["cristianos",47.25,1],["dejó",47.7],["atrás",47.95],["esa",48.25],["regla.",48.4]] },
    { s:48.6, e:52.5, w:[["Así",48.6],["que",48.9],["leen",49.1],["la",49.4],["misma",49.6],["Biblia...",50.0,1],["con",50.7],["un",50.95],["sueño",51.2],["de",51.6],["diferencia.",51.85,2]] },
    { s:52.5, e:56.5, w:[["Compártelo",52.5,2],["con",53.3],["alguien",53.55],["que",54.0],["necesita",54.25],["ver",54.75],["esto.",55.0,1],["Dios",55.45],["te",55.75],["bendiga.",55.95]] }
  ];

  let lastCard = -1, wSpans = [];
  function renderCaps(t) {
    const ci = CARDS.findIndex(c => t >= c.s && t < c.e);
    const box = el("caps");
    if (ci !== lastCard) {
      lastCard = ci;
      if (ci < 0) { box.innerHTML = ""; wSpans = []; return; }
      box.innerHTML = CARDS[ci].w.map(it => {
        const cls = it[2]===2 ? "w-item blue-box" : (it[2]===1 ? "w-item bold" : "w-item");
        const handles = it[2]===2 ? `<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><i class="tp"></i>` : "";
        return `<span class="${cls}">${it[0]}${handles}</span>`;
      }).join(" ");
      wSpans = Array.from(box.querySelectorAll(".w-item"));
    }
    if (ci >= 0) {
      const ws = CARDS[ci].w;
      ws.forEach((it, k) => {
        const nt = k+1<ws.length ? ws[k+1][1] : CARDS[ci].e;
        const d = wSpans[k]; if (!d) return;
        d.classList.remove("pre","cur","post");
        if (t < it[1]) d.classList.add("pre");
        else if (t < nt) d.classList.add("cur");
        else d.classList.add("post");
      });
    }
  }

  const RANGES = [[0,5.6],[5.6,17.5],[17.5,20.4],[20.4,42.3],[42.3,48.6],[48.6,56.5]];
  function sceneOpacity(i, t) {
    const [a, b] = RANGES[i], F = 0.22;
    if (t < a - F || t > b + F) return 0;
    const fi = i === 0 ? 1 : clamp((t - (a - F)) / (F * 2));
    const fo = i === 5 ? 1 : clamp(((b + F) - t) / (F * 2));
    return clamp(Math.min(fi, fo));
  }

  function renderFrame(t) {
    renderCaps(t);
    const blinkOp = (t % 3.5) > 3.36 ? 1 : 0;
    document.querySelectorAll(".blink").forEach(n => n.setAttribute("opacity", blinkOp));

    let activeIdx = 0;
    RANGES.forEach(([a,b], i) => {
      const op = sceneOpacity(i, t), g = el(`scene-${i+1}`);
      g.setAttribute("opacity", op);
      g.setAttribute("display", op > 0.01 ? "inline" : "none");
      if (t >= a && t < b) activeIdx = i;
    });
    document.querySelectorAll(".pill").forEach((p,i) => p.classList.toggle("on", i === activeIdx));

    if (t < 5.9) {
      const pf = t<2.85 ? 1 : 1-clamp((t-2.85)/0.3);
      el("s1-pig-wrap").setAttribute("transform", `translate(175, ${368+Math.sin(t*5)*3}) scale(${1.22*pf})`);
      el("s1-pig-wrap").setAttribute("opacity", pf);
      el("s1-bubbles").setAttribute("opacity", 0.3*pf);
      el("s1-cross").setAttribute("opacity", t>0.9&&t<2.9 ? spring(t-0.9) : 0);
      const bs = t>3.1 ? spring(t-3.1) : 0;
      el("s1-book").setAttribute("transform", `translate(180,355) scale(${bs})`);
      el("s1-book").setAttribute("opacity", t>3.1 ? 1 : 0);
      el("s1-book-title").setAttribute("opacity", t>4.2 ? easeOut((t-4.2)/0.3) : 0);
    }

    if (t >= 5.3 && t < 17.8) {
      const cHoof = t>=7.6 && t<9.4, pHoof = t>=13.4 && t<14.9;
      el("s2-hoof-cow").setAttribute("display", cHoof ? "inline" : "none");
      el("s2-hoof-pig").setAttribute("display", pHoof ? "inline" : "none");
      el("s2-world").setAttribute("display", (cHoof||pHoof) ? "none" : "inline");
      let fx=180, fy=340, z=1;
      if (t>=9.4 && t<12.6) {
        const k = easeInOut((t-9.4)/0.55) * (t>12.1 ? 1-easeInOut((t-12.1)/0.5) : 1);
        fx = lerp(180,92,k); fy = lerp(340,324,k); z = lerp(1,2.25,k);
      } else if (t>=14.9 && t<16.3) {
        const k = easeInOut((t-14.9)/0.45);
        fx = lerp(180,195,k); fy = lerp(340,405,k); z = lerp(1,2.05,k);
      } else if (t>=16.3) {
        const k = easeInOut((t-16.3)/0.45);
        fx = lerp(195,180,k); fy = lerp(405,340,k); z = lerp(2.05,1,k);
      }
      el("s2-world").setAttribute("transform", `translate(${180-fx*z},${340-fy*z}) scale(${z})`);
      el("s2-cow-head").setAttribute("transform", `translate(-84,${-38+(t>9.7&&t<12.6?Math.sin(t*14)*3:0)})`);
      el("s2-rumia-dot").setAttribute("opacity", t>10.2&&t<12.4 ? (0.55+0.45*Math.sin(t*12)) : 0);
      const pIn = t>12.5 ? easeOut((t-12.5)/0.65) : 0;
      el("s2-pig-wrap").setAttribute("transform", `translate(${lerp(440,250,pIn)},425) scale(1.15)`);
      el("s2-pig-wrap").setAttribute("opacity", t>12.5 ? 1 : 0);
      el("s2-pig-red").setAttribute("opacity", t>16.3 ? 0.68*easeOut((t-16.3)/0.35) : 0);
      el("s2-badge-hoof").setAttribute("opacity", (cHoof||pHoof) ? 1 : 0);
      el("s2-badge-rumia").setAttribute("opacity", t>10.4&&t<12.4 ? 1 : 0);
      el("s2-badge-norumia").setAttribute("opacity", t>15.0&&t<16.25 ? 1 : 0);
      const imS = t>16.4 ? spring(t-16.4) : 0;
      el("s2-badge-impuro").setAttribute("opacity", t>16.4 ? 1 : 0);
      el("s2-badge-impuro").setAttribute("transform", `translate(180,245) scale(${imS||0.01})`);
    }

    if (t >= 17.2 && t < 20.7) {
      el("s3-text").setAttribute("opacity", easeOut((t-17.8)/0.45));
      const f = 1 + Math.sin(t*18)*0.08;
      el("s3-flame-l").setAttribute("transform", `translate(34,344) scale(${f}) translate(-34,-344)`);
      el("s3-flame-r").setAttribute("transform", `translate(326,344) scale(${f}) translate(-326,-344)`);
    }

    if (t >= 20.1 && t < 42.6) {
      const dusk = clamp((t-22.8)/2.8);
      el("s4-sky-dusk").setAttribute("opacity", dusk);
      el("s4-rays").setAttribute("opacity", dusk);
      el("s4-sun").setAttribute("cy", lerp(145,195,dusk));
      el("s4-ripples").setAttribute("opacity", t>21&&t<23 ? clamp(Math.sin(((t-21)/2)*Math.PI)) : 0);
      el("s4-peter").setAttribute("transform", `translate(180,${lerp(492,535,clamp((t-23.2)/1.4))})`);
      el("s4-blink").setAttribute("opacity", blinkOp);
      const lu = clamp((t-24.0)/0.8);
      el("s4-pupil-l").setAttribute("cy", lerp(-5,-8.5,lu));
      el("s4-pupil-r").setAttribute("cy", lerp(-5,-8.5,lu));
      const hung = t>24.5&&t<25.9;
      el("s4-mouth-smile").setAttribute("opacity", hung?0:1);
      el("s4-mouth-open").setAttribute("opacity", hung?1:0);
      el("s4-sheet-group").setAttribute("transform", `translate(180,${lerp(-160,205,easeOut((t-26.2)/1.8))+Math.sin(t*2.5)*4})`);
      el("s4-sheet-gold").setAttribute("opacity", clamp((t-37.8)/0.8));
      el("s4-mata").setAttribute("opacity", t>31.1&&t<33.4 ? spring(t-31.1) : 0);
      el("s4-nunca").setAttribute("opacity", t>34.1&&t<36.7 ? spring(t-34.1) : 0);
      el("s4-c1").setAttribute("opacity", t>40.5 ? spring(t-40.5) : 0);
      el("s4-c2").setAttribute("opacity", t>41.0 ? spring(t-41.0) : 0);
      el("s4-c3").setAttribute("opacity", t>41.5 ? spring(t-41.5) : 0);
    }

    if (t >= 42.0 && t < 48.9) {
      el("s5-barrier").setAttribute("opacity", t<43.4 ? 1 : 1-clamp((t-43.4)/0.5));
      el("s5-crack").setAttribute("opacity", t>43.4&&t<44.1 ? 1 : 0);
      el("s5-dinner").setAttribute("opacity", t>44.2 ? easeOut((t-44.2)/0.5) : 0);
      const ang = t<43.8 ? 1 : 0;
      el("s5-brows-3").setAttribute("opacity", ang); el("s5-brows-4").setAttribute("opacity", ang);
      el("s5-smiles").setAttribute("opacity", 1-ang);
      const sc = t>46.2&&t<48.1 ? (t<47.6 ? spring(t-46.2) : 1-easeOut((t-47.6)/0.45)) : 0;
      el("s5-scroll").setAttribute("transform", `translate(180,325) scale(${Math.max(0,sc)},1)`);
      el("s5-scroll").setAttribute("opacity", sc>0.02 ? 1 : 0);
    }

    if (t >= 48.3) {
      el("s6-sheet").setAttribute("transform", `translate(180,${lerp(-140,200,easeOut((t-50.0)/1.2))})`);
      el("s6-dream").setAttribute("opacity", t>51.0&&t<54.0 ? easeOut((t-51.0)/0.4) : 0);
      const rp = clamp((t-53.7)/2.3), rx = lerp(435,-95,rp), bob = Math.abs(Math.sin(t*15))*-7;
      const la = Math.sin(t*18)*15;
      el("s6-leg-a").setAttribute("transform", `rotate(${la}, 0, 20)`);
      el("s6-leg-b").setAttribute("transform", `rotate(${-la}, 0, 20)`);
      el("s6-pig-run").setAttribute("transform", `translate(${rx},${465+bob}) scale(-1.1,1.1)`);
    }
  }

  let cur = 0, play = false, prev = null;
  const scrub = el("scrub"), tcur = el("tcur"), bplay = el("bplay");
  const fmt = s => `00:${String(Math.floor(s)).padStart(2,"0")}`;

  function seek(t) { cur = clamp(t, 0, DUR); scrub.value = cur; tcur.textContent = fmt(cur); renderFrame(cur); }
  function setPlay(s) {
    play = s; bplay.textContent = play ? "⏸ Pausa" : "▶ Reproducir";
    if (play) { if (cur >= DUR) seek(0); prev = performance.now(); requestAnimationFrame(tick); }
    else prev = null;
  }
  function tick(now) {
    if (!play) return;
    cur += (now - prev) / 1000; prev = now;
    if (cur >= DUR) { seek(DUR); setPlay(false); return; }
    scrub.value = cur; tcur.textContent = fmt(cur); renderFrame(cur); requestAnimationFrame(tick);
  }

  bplay.addEventListener("click", () => setPlay(!play));
  el("brest").addEventListener("click", () => { seek(0); setPlay(true); });
  scrub.addEventListener("input", e => seek(parseFloat(e.target.value)));
  document.querySelectorAll(".pill").forEach(b => b.addEventListener("click", () => { seek(parseFloat(b.dataset.t)); if (!play) setPlay(true); }));

  const q = new URLSearchParams(location.search);
  window.seekVideo = seek;
  seek(q.has("t") ? parseFloat(q.get("t")) : 0);
})();
