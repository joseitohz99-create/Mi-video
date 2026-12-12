document.getElementById("svg-host").innerHTML = `
<svg id="v4" viewBox="0 0 360 640" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="dof-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="soft-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="watercolor-clouds" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="3" seed="8" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.42 -0.08" in="n"/>
    </filter>
    <filter id="glow-gold" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="6.5" flood-color="#ffb830" flood-opacity="0.92"/></filter>
    <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#ff381f" flood-opacity="0.95"/></filter>
    <filter id="glow-green" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="#48ff6a" flood-opacity="0.98"/></filter>
    <radialGradient id="roomGlow" cx="50%" cy="44%" r="58%">
      <stop offset="0%" stop-color="#f5b164" stop-opacity="0.82"/><stop offset="44%" stop-color="#874f24" stop-opacity="0.58"/><stop offset="100%" stop-color="#190c04" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="woodTable" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8f5b31"/><stop offset="14%" stop-color="#70431f"/><stop offset="100%" stop-color="#361c0a"/></linearGradient>
    <radialGradient id="pigBody" cx="40%" cy="35%" r="68%"><stop offset="0%" stop-color="#ffdae3"/><stop offset="56%" stop-color="#f297ab"/><stop offset="100%" stop-color="#c4566e"/></radialGradient>
    <radialGradient id="pigRed" cx="45%" cy="40%" r="68%"><stop offset="0%" stop-color="#ff6e5e"/><stop offset="100%" stop-color="#a81006"/></radialGradient>
    <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#68b0e3"/><stop offset="100%" stop-color="#d8effb"/></linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#70a84c"/><stop offset="100%" stop-color="#396320"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2e56a4"/><stop offset="100%" stop-color="#162b5c"/></linearGradient>
    <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffffff" stop-opacity="1"/><stop offset="32%" stop-color="#fff4bf" stop-opacity="0.8"/><stop offset="100%" stop-color="#fff4bf" stop-opacity="0"/></radialGradient>
    <linearGradient id="clothWhite" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#d8d5ce"/><stop offset="22%" stop-color="#ffffff"/><stop offset="52%" stop-color="#eae7e0"/><stop offset="80%" stop-color="#ffffff"/><stop offset="100%" stop-color="#d1cec5"/></linearGradient>
    <linearGradient id="clothGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff2ad"/><stop offset="65%" stop-color="#f7c852"/><stop offset="100%" stop-color="#cf8a17"/></linearGradient>
    <linearGradient id="leather" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6e3614"/><stop offset="100%" stop-color="#260e01"/></linearGradient>
    <linearGradient id="gold3d" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff3a8"/><stop offset="55%" stop-color="#f7b731"/><stop offset="100%" stop-color="#c46b08"/></linearGradient>
    <linearGradient id="red3d" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff8366"/><stop offset="50%" stop-color="#ef2d1a"/><stop offset="100%" stop-color="#870a02"/></linearGradient>
    <linearGradient id="laser" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ff3b1f" stop-opacity="0"/><stop offset="50%" stop-color="#ff5e3a" stop-opacity="1"/><stop offset="100%" stop-color="#ff3b1f" stop-opacity="0"/></linearGradient>
    <clipPath id="clip-pig"><ellipse cx="0" cy="0" rx="52" ry="31"/></clipPath>
    <clipPath id="clip-robe"><path d="M -70,70 C -70,12 70,12 70,70 Z"/></clipPath>
    <g id="sym-pig">
      <path d="M -52,-8 C -64,-12 -64,-24 -54,-22 C -46,-20 -52,-10 -60,-14" fill="none" stroke="#e47b91" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="-41" y="18" width="11" height="26" rx="4" fill="#c75d73"/><rect x="-25" y="20" width="11" height="24" rx="4" fill="#e67e94"/>
      <rect x="14" y="20" width="11" height="24" rx="4" fill="#c75d73"/><rect x="28" y="18" width="11" height="26" rx="4" fill="#e67e94"/>
      <path d="M-41,40 h11 v5 h-11 z M-25,40 h11 v5 h-11 z M14,40 h11 v5 h-11 z M28,40 h11 v5 h-11 z" fill="#4f2b1c"/>
      <ellipse cx="0" cy="0" rx="52" ry="31" fill="url(#pigBody)"/>
      <g clip-path="url(#clip-pig)">
        <rect x="-56" y="-34" width="112" height="68" filter="url(#watercolor-clouds)" opacity="0.72"/>
        <g filter="url(#soft-blur)" opacity="0.52"><ellipse cx="-18" cy="-12" rx="22" ry="13" fill="#ffffff"/><ellipse cx="16" cy="-6" rx="18" ry="12" fill="#ffe6ec"/><ellipse cx="-6" cy="14" rx="26" ry="11" fill="#d4637a"/></g>
      </g>
      <ellipse cx="38" cy="-8" rx="12" ry="18" fill="#a84359" opacity="0.26" filter="url(#soft-blur)"/>
      <circle cx="44" cy="-10" r="24" fill="url(#pigBody)"/>
      <path d="M 30,-28 L 24,-42 L 40,-33 Z" fill="#dc6c83"/><path d="M 48,-29 L 58,-42 L 58,-25 Z" fill="#f393a7"/>
      <circle cx="51" cy="-16" r="3" fill="#231815"/><circle cx="52" cy="-17" r="1.1" fill="#ffffff"/>
      <ellipse cx="66" cy="-7" rx="10" ry="8" fill="#f59eb0" stroke="#cf5d76" stroke-width="1.2"/>
      <circle cx="64" cy="-8" r="1.8" fill="#6b2836"/><circle cx="69" cy="-8" r="1.8" fill="#6b2836"/>
      <path d="M 55,-1 Q 61,4 66,0" fill="none" stroke="#7d2f3f" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g id="sym-book">
      <rect x="-64" y="-82" width="128" height="164" rx="8" fill="#f5dc99"/>
      <rect x="-68" y="-86" width="128" height="164" rx="8" fill="url(#leather)" stroke="#f7cb6d" stroke-width="3"/>
      <rect x="-62" y="-80" width="116" height="152" rx="6" fill="none" stroke="#c9933b" stroke-width="1" opacity="0.6"/>
      <line x1="-53" y1="-84" x2="-53" y2="76" stroke="#965d2d" stroke-width="2"/>
      <path d="M -22,-22 C -22,-8 12,-4 22,-18 C 12,-28 -12,-30 -22,-22 Z" fill="#f7c844" filter="url(#glow-gold)"/>
      <path d="M -22,-20 C -28,-22 -30,-14 -20,-12" fill="none" stroke="#f7c844" stroke-width="3" stroke-linecap="round"/>
      <path d="M 24,-22 C 21,-32 27,-40 27,-40 C 27,-40 32,-32 29,-22 Z" fill="#fff0a6"/>
    </g>
  </defs>

  <g id="scene-1" opacity="0">
    <rect width="360" height="640" fill="#1a0d05"/>
    <g filter="url(#dof-blur)" opacity="0.6"><path d="M 20,405 L 20,295 A 55,55 0 0 1 130,295 L 130,405 Z" fill="#523018"/><path d="M 230,405 L 230,295 A 55,55 0 0 1 340,295 L 340,405 Z" fill="#523018"/></g>
    <rect width="360" height="640" fill="url(#roomGlow)"/>
    <g transform="translate(82, 345)">
      <path d="M -70,70 C -70,12 70,12 70,70 Z" fill="#214280"/>
      <g clip-path="url(#clip-robe)"><rect x="-70" y="10" width="140" height="65" filter="url(#watercolor-clouds)" opacity="0.55"/><ellipse cx="-24" cy="40" rx="28" ry="20" fill="#4f82de" filter="url(#soft-blur)" opacity="0.4"/></g>
      <ellipse cx="0" cy="14" rx="24" ry="8" fill="#122345" opacity="0.6" filter="url(#soft-blur)"/>
      <circle cx="-33" cy="-20" r="6" fill="#c98e61"/><circle cx="33" cy="-20" r="6" fill="#c98e61"/><circle cx="0" cy="-22" r="34" fill="#d9a173"/>
      <path d="M -32,-26 A 32,32 0 0 1 32,-26 L 34,-34 Q 0,-46 -34,-34 Z" fill="#1a1718"/>
      <path d="M -18,-48 Q 0,-58 18,-48 Q 0,-43 -18,-48 Z" fill="#1f4d9c" stroke="#85b5ff" stroke-width="1.3"/>
      <ellipse cx="-11" cy="-20" rx="5.5" ry="6.5" fill="#fff"/><circle cx="-11" cy="-20" r="3" fill="#201815"/><ellipse cx="11" cy="-20" rx="5.5" ry="6.5" fill="#fff"/><circle cx="11" cy="-20" r="3" fill="#201815"/>
      <path class="blink" d="M -17,-20 A 6,6 0 0 1 -5,-20 Z M 5,-20 A 6,6 0 0 1 17,-20 Z" fill="#d9a173" opacity="0"/>
      <path d="M -33,-16 C -35,24 -15,38 0,38 C 15,38 35,24 33,-16 C 22,-4 10,-6 0,-2 C -10,-6 -22,-4 -33,-16 Z" fill="#221917"/>
      <path d="M -8,-4 Q 0,2 8,-4" fill="none" stroke="#d9a173" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g transform="translate(278, 345)">
      <path d="M -70,70 C -70,12 70,12 70,70 Z" fill="#8b5a36"/>
      <g clip-path="url(#clip-robe)"><rect x="-70" y="10" width="140" height="65" filter="url(#watercolor-clouds)" opacity="0.55"/><ellipse cx="-24" cy="40" rx="28" ry="20" fill="#cf8f5b" filter="url(#soft-blur)" opacity="0.38"/></g>
      <ellipse cx="0" cy="14" rx="22" ry="7" fill="#4f2f18" opacity="0.5" filter="url(#soft-blur)"/>
      <circle cx="-33" cy="-20" r="6" fill="#cf9c70"/><circle cx="33" cy="-20" r="6" fill="#cf9c70"/><circle cx="0" cy="-22" r="34" fill="#dfb085"/>
      <path d="M -33,-24 C -34,-54 34,-54 33,-24 C 22,-36 -22,-36 -33,-24 Z" fill="#5e3a20"/>
      <ellipse cx="-11" cy="-20" rx="5" ry="6" fill="#fff"/><circle cx="-11" cy="-20" r="2.8" fill="#201815"/><ellipse cx="11" cy="-20" rx="5" ry="6" fill="#fff"/><circle cx="11" cy="-20" r="2.8" fill="#201815"/>
      <path class="blink" d="M -16,-20 A 5.5,5.5 0 0 1 -6,-20 Z M 6,-20 A 5.5,5.5 0 0 1 16,-20 Z" fill="#dfb085" opacity="0"/>
      <path d="M -8,-6 Q 0,2 8,-6" fill="none" stroke="#5c3620" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    <rect x="0" y="396" width="360" height="244" fill="url(#woodTable)"/>
    <ellipse cx="95" cy="414" rx="40" ry="11" fill="#e6e8ec" stroke="#b9c0cc" stroke-width="2"/><ellipse cx="95" cy="413" rx="28" ry="6" fill="#ffffff"/>
    <ellipse cx="265" cy="414" rx="40" ry="11" fill="#e6e8ec" stroke="#b9c0cc" stroke-width="2"/><ellipse cx="265" cy="413" rx="28" ry="6" fill="#ffffff"/>
    <g id="s1-bubbles" opacity="0.3" fill="#ffffff"><circle cx="144" cy="415" r="13"/><circle cx="162" cy="416" r="13"/><circle cx="180" cy="416" r="13"/><circle cx="198" cy="416" r="13"/><circle cx="216" cy="415" r="13"/></g>
    <g id="s1-pig-wrap" transform="translate(175, 368) scale(1.22)"><use href="#sym-pig"/></g>
    <g id="s1-cross" transform="translate(86, 520)" opacity="0"><path d="M -22,-22 L 22,22 M 22,-22 L -22,22" stroke="#1f0a06" stroke-width="15" stroke-linecap="round"/><path d="M -22,-22 L 22,22 M 22,-22 L -22,22" stroke="#ef3b23" stroke-width="10" stroke-linecap="round"/></g>
    <g id="s1-book" transform="translate(180, 355) scale(0)" opacity="0"><use href="#sym-book"/><text id="s1-book-title" x="-4" y="42" text-anchor="middle" fill="#ffd25a" font-size="22" font-weight="900" opacity="0">LEVÍTICO</text></g>
  </g>

  <g id="scene-2" opacity="0">
    <g id="s2-world">
      <rect x="-150" y="-150" width="660" height="580" fill="url(#skyDay)"/>
      <g filter="url(#dof-blur)" opacity="0.28" fill="#ffffff"><polygon points="180,-40 -40,420 65,420"/><polygon points="180,-40 120,420 235,420"/><polygon points="180,-40 285,420 390,420"/></g>
      <circle cx="245" cy="135" r="95" fill="url(#sunHalo)" opacity="0.6"/><rect x="-150" y="385" width="660" height="420" fill="url(#grass)"/>
      <g stroke="#396320" stroke-width="3" stroke-linecap="round"><line x1="34" y1="450" x2="31" y2="435"/><line x1="78" y1="510" x2="82" y2="494"/><line x1="160" y1="490" x2="158" y2="474"/><line x1="255" y1="535" x2="260" y2="518"/><line x1="312" y1="465" x2="315" y2="450"/><line x1="115" y1="575" x2="110" y2="558"/></g>
      <g transform="translate(168, 360)">
        <ellipse cx="0" cy="100" rx="95" ry="12" fill="rgba(0,0,0,0.22)"/>
        <path d="M 88,-28 Q 108,-18 104,22" fill="none" stroke="#e8e8e8" stroke-width="5" stroke-linecap="round"/><ellipse cx="104" cy="26" rx="5" ry="8" fill="#242424"/>
        <ellipse cx="32" cy="40" rx="18" ry="14" fill="#f7b2c4"/>
        <rect x="-56" y="24" width="16" height="62" fill="#e6e6e6"/><rect x="-32" y="28" width="16" height="58" fill="#ffffff"/><rect x="44" y="28" width="16" height="58" fill="#e6e6e6"/><rect x="64" y="24" width="16" height="62" fill="#ffffff"/>
        <path d="M-56,86 h16 v9 h-16 z M-32,86 h16 v9 h-16 z M44,86 h16 v9 h-16 z M64,86 h16 v9 h-16 z" fill="#4f3524"/>
        <rect x="-66" y="-44" width="158" height="82" rx="34" fill="#f7f7f7"/>
        <ellipse cx="-18" cy="-12" rx="22" ry="18" fill="#1e1e1e"/><ellipse cx="42" cy="-24" rx="26" ry="16" fill="#1e1e1e"/><ellipse cx="52" cy="14" rx="18" ry="14" fill="#1e1e1e"/>
        <g id="s2-cow-head" transform="translate(-84, -38)">
          <path d="M -8,-38 Q -16,-56 -4,-52 Q 2,-45 2,-35 Z" fill="#f5d489"/><path d="M 16,-38 Q 24,-56 12,-52 Q 6,-45 6,-35 Z" fill="#f5d489"/>
          <circle cx="8" cy="-12" r="32" fill="#ffffff"/><path d="M -14,-34 Q 4,-44 18,-26 Q 6,-12 -14,-18 Z" fill="#1e1e1e"/>
          <circle cx="-4" cy="-16" r="4.2" fill="#1c1c1c"/><circle cx="-3" cy="-17.5" r="1.4" fill="#fff"/>
          <ellipse cx="-24" cy="-2" rx="18" ry="14" fill="#f6b3be"/><circle cx="-30" cy="-4" r="2.2" fill="#82404d"/><circle cx="-20" cy="-4" r="2.2" fill="#82404d"/>
          <circle id="s2-rumia-dot" cx="8" cy="12" r="8" fill="#47e061" filter="url(#glow-green)" opacity="0"/>
        </g>
      </g>
      <g id="s2-pig-wrap" transform="translate(460, 425) scale(1.15)" opacity="0">
        <ellipse cx="0" cy="46" rx="52" ry="8" fill="rgba(0,0,0,0.22)"/>
        <g transform="scale(-1, 1)"><use href="#sym-pig"/><ellipse id="s2-pig-red" cx="6" cy="-4" rx="68" ry="42" fill="url(#pigRed)" filter="url(#glow-red)" opacity="0"/></g>
      </g>
    </g>
    <g id="s2-hoof-cow" display="none">
      <rect width="360" height="640" fill="url(#grass)"/><ellipse cx="180" cy="398" rx="75" ry="18" fill="rgba(0,0,0,0.25)"/>
      <path d="M 140,175 L 220,175 L 236,348 L 124,348 Z" fill="#f5f4f0"/><path d="M 122,348 Q 120,398 176,400 L 176,348 Z" fill="#634028"/><path d="M 184,348 L 184,400 Q 240,398 238,348 Z" fill="#7d5235"/>
      <rect x="176" y="348" width="8" height="52" fill="#ffe575" filter="url(#glow-gold)"/>
    </g>
    <g id="s2-hoof-pig" display="none">
      <rect width="360" height="640" fill="url(#grass)"/><ellipse cx="180" cy="398" rx="75" ry="18" fill="rgba(0,0,0,0.25)"/>
      <path d="M 136,175 L 224,175 L 238,348 L 122,348 Z" fill="#f598ac"/><path d="M 120,348 Q 118,398 176,400 L 176,348 Z" fill="#613d26"/><path d="M 184,348 L 184,400 Q 242,398 240,348 Z" fill="#784d31"/>
      <rect x="176" y="348" width="8" height="52" fill="#29160a"/>
    </g>
    <g id="s2-badge-hoof" transform="translate(180, 442)" opacity="0"><rect x="-94" y="-18" width="188" height="36" rx="7" fill="#3a2f15" stroke="#f7cf54" stroke-width="2.2"/><text x="0" y="6" text-anchor="middle" fill="#ffe177" font-size="16" font-weight="900">PEZUÑA PARTIDA</text></g>
    <g id="s2-badge-rumia" transform="translate(232, 290)" opacity="0"><rect x="-46" y="-28" width="92" height="34" rx="17" fill="#182419" stroke="#53e669" stroke-width="2"/><text x="0" y="-5" text-anchor="middle" fill="#68ff7c" font-size="19" font-weight="900">×2</text><rect x="-42" y="10" width="84" height="26" rx="6" fill="#182419" stroke="#9be8a6" stroke-width="1.5"/><text x="0" y="28" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">RUMIA</text></g>
    <g id="s2-badge-norumia" transform="translate(155, 290)" opacity="0"><path d="M -22,-32 L 22,12 M 22,-32 L -22,12" stroke="#1f0906" stroke-width="14" stroke-linecap="round"/><path d="M -22,-32 L 22,12 M 22,-32 L -22,12" stroke="#ff3824" stroke-width="9" stroke-linecap="round"/><rect x="-56" y="22" width="112" height="28" rx="6" fill="#2c1210" stroke="#ff5c4d" stroke-width="1.8"/><text x="0" y="41" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">NO RUMIA</text></g>
    <g id="s2-badge-impuro" transform="translate(180, 245)" opacity="0" filter="url(#glow-red)"><text x="0" y="0" text-anchor="middle" fill="url(#red3d)" stroke="#420a03" stroke-width="5.5" paint-order="stroke" font-size="44" font-weight="900">IMPURO</text></g>
  </g>

  <g id="scene-3" opacity="0">
    <rect width="360" height="640" fill="url(#roomGlow)"/>
    <text id="s3-text" x="180" y="286" text-anchor="middle" fill="url(#gold3d)" filter="url(#glow-gold)" font-size="42" font-weight="900" opacity="0">HASTA HOY</text>
    <g transform="translate(105, 340)"><path d="M -68,75 C -68,14 68,14 68,75 Z" fill="#eceef2"/><rect x="-34" y="22" width="14" height="53" fill="#2b59b5"/><rect x="20" y="22" width="14" height="53" fill="#2b59b5"/><circle cx="0" cy="-24" r="36" fill="#e5b994"/><path d="M -22,-54 Q 0,-64 22,-54 Z" fill="#ffffff"/><circle cx="-11" cy="-24" r="3.5" fill="#261d19"/><circle cx="11" cy="-24" r="3.5" fill="#261d19"/><path d="M -35,-18 C -36,30 -16,46 0,46 C 16,46 36,30 35,-18 C 20,-4 10,-6 0,-2 C -10,-6 -20,-4 -35,-18 Z" fill="#f7f8fa"/></g>
    <g transform="translate(262, 355)"><path d="M -56,60 C -56,12 56,12 56,60 Z" fill="#244a96"/><circle cx="0" cy="-20" r="28" fill="#dfb088"/><path d="M -28,-22 A 28,28 0 0 1 28,-22 Z" fill="#1e1816"/><path d="M -14,-44 Q 0,-52 14,-44 Z" fill="#1d4491"/><circle cx="-9" cy="-18" r="3" fill="#201815"/><circle cx="9" cy="-18" r="3" fill="#201815"/><path d="M -7,-6 Q 0,0 7,-6" fill="none" stroke="#613922" stroke-width="2" stroke-linecap="round"/></g>
    <rect x="0" y="405" width="360" height="235" fill="url(#woodTable)"/><ellipse cx="180" cy="422" rx="68" ry="14" fill="#d8cfc0"/>
    <g fill="#c9853b" stroke="#8f541a" stroke-width="1.5"><ellipse cx="145" cy="414" rx="18" ry="11"/><ellipse cx="168" cy="412" rx="20" ry="12"/><ellipse cx="192" cy="412" rx="20" ry="12"/><ellipse cx="215" cy="414" rx="18" ry="11"/></g>
    <rect x="28" y="346" width="12" height="65" rx="3" fill="#f9f5e8"/><circle cx="34" cy="332" r="24" fill="#ffd95a" opacity="0.4" filter="url(#soft-blur)"/><path id="s3-flame-l" d="M 34,344 C 28,330 34,320 34,320 C 34,320 40,330 34,344 Z" fill="#ffe57d"/>
    <rect x="320" y="346" width="12" height="65" rx="3" fill="#f9f5e8"/><circle cx="326" cy="332" r="24" fill="#ffd95a" opacity="0.4" filter="url(#soft-blur)"/><path id="s3-flame-r" d="M 326,344 C 320,330 326,320 326,320 C 326,320 332,330 326,344 Z" fill="#ffe57d"/>
  </g>

  <g id="scene-4" opacity="0">
    <rect width="360" height="430" fill="#75b6e6"/><rect id="s4-sky-dusk" width="360" height="430" fill="#5b4078" opacity="0"/>
    <g id="s4-rays" opacity="0" filter="url(#dof-blur)"><polygon points="180,140 -60,-20 60,-20" fill="#ffffff" opacity="0.18"/><polygon points="180,140 120,-20 240,-20" fill="#ffffff" opacity="0.22"/><polygon points="180,140 300,-20 420,-20" fill="#ffffff" opacity="0.18"/></g>
    <circle id="s4-sun" cx="180" cy="145" r="105" fill="url(#sunHalo)"/><rect x="0" y="365" width="360" height="75" fill="url(#sea)"/>
    <rect x="0" y="430" width="360" height="210" fill="#8f6c47"/><rect x="0" y="430" width="360" height="20" fill="#b48d61" stroke="#6c4d2d" stroke-width="2"/>
    <g id="s4-ripples" stroke="#ffffff" fill="none" stroke-width="2" opacity="0"><ellipse cx="180" cy="495" rx="95" ry="26"/><ellipse cx="180" cy="495" rx="135" ry="38" opacity="0.7"/><ellipse cx="180" cy="495" rx="175" ry="50" opacity="0.4"/></g>
    <g id="s4-peter" transform="translate(180, 492)">
      <path d="M -82,155 C -82,45 82,45 82,155 Z" fill="#465833"/><circle cx="0" cy="-2" r="46" fill="#dfb187"/><ellipse cx="-44" cy="-6" rx="8" ry="18" fill="#a8acb5"/><ellipse cx="44" cy="-6" rx="8" ry="18" fill="#a8acb5"/>
      <path d="M -42,8 C -42,68 -20,86 0,86 C 20,86 42,68 42,8 C 28,24 14,18 0,24 C -14,18 -28,24 -42,8 Z" fill="#a8acb5"/>
      <ellipse cx="-16" cy="-4" rx="7" ry="8" fill="#fff"/><circle id="s4-pupil-l" cx="-16" cy="-5" r="3.6" fill="#1e1815"/>
      <ellipse cx="16" cy="-4" rx="7" ry="8" fill="#fff"/><circle id="s4-pupil-r" cx="16" cy="-5" r="3.6" fill="#1e1815"/>
      <path id="s4-blink" d="M -23,-4 A 7,7 0 0 1 -9,-4 Z M 9,-4 A 7,7 0 0 1 23,-4 Z" fill
