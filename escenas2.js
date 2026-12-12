document.getElementById("svg-host").innerHTML = (window.SVG_P1 || "") + `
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
      <path id="s4-blink" d="M -23,-4 A 7,7 0 0 1 -9,-4 Z M 9,-4 A 7,7 0 0 1 23,-4 Z" fill="#dfb187" opacity="0"/>
      <path id="s4-mouth-smile" d="M -8,14 Q 0,20 8,14" fill="none" stroke="#6d4329" stroke-width="2.5" stroke-linecap="round"/><ellipse id="s4-mouth-open" cx="0" cy="17" rx="6" ry="9" fill="#4f1e1a" opacity="0"/>
    </g>
    <g id="s4-sheet-group" transform="translate(180, -160)">
      <line x1="-155" y1="-280" x2="-155" y2="-10" stroke="#ffffff" stroke-width="2.5" opacity="0.7"/><line x1="155" y1="-280" x2="155" y2="-10" stroke="#ffffff" stroke-width="2.5" opacity="0.7"/>
      <line x1="-90" y1="-280" x2="-90" y2="18" stroke="#ffffff" stroke-width="1.5" opacity="0.45"/><line x1="90" y1="-280" x2="90" y2="18" stroke="#ffffff" stroke-width="1.5" opacity="0.45"/>
      <path d="M -162,-14 Q 0,14 162,-14 L 138,72 Q 0,98 -138,72 Z" fill="url(#clothWhite)" stroke="#d0ccc4" stroke-width="2"/>
      <path id="s4-sheet-gold" d="M -162,-14 Q 0,14 162,-14 L 138,72 Q 0,98 -138,72 Z" fill="url(#clothGold)" filter="url(#glow-gold)" opacity="0"/>
      <g transform="translate(-105, 16)"><ellipse cx="0" cy="8" rx="18" ry="12" fill="#d9cebe"/><circle cx="-18" cy="10" r="6" fill="#ffffff"/><circle cx="12" cy="-2" r="11" fill="#d9cebe"/><ellipse cx="9" cy="-18" rx="4" ry="12" fill="#d9cebe"/><ellipse cx="15" cy="-18" rx="4" ry="12" fill="#cbbba6"/><circle cx="16" cy="-4" r="2" fill="#222"/></g>
      <g transform="translate(-52, 48)"><path d="M -28,6 Q -12,2 8,4 Q 24,5 32,0" fill="none" stroke="#3aa832" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="0" r="5" fill="#46bd3c"/><line x1="-4" y1="6" x2="-8" y2="14" stroke="#2d8726" stroke-width="2.5" stroke-linecap="round"/><line x1="16" y1="6" x2="20" y2="14" stroke="#2d8726" stroke-width="2.5" stroke-linecap="round"/></g>
      <g transform="translate(8, 20) scale(0.86)"><use href="#sym-pig"/></g>
      <g transform="translate(106, 16)"><ellipse cx="0" cy="6" rx="16" ry="12" fill="#3a92e0"/><path d="M 12,10 L 28,20 L 14,16 Z" fill="#2268a8"/><circle cx="-11" cy="-2" r="9" fill="#47a0ef"/><polygon points="-20,-2 -28,1 -19,4" fill="#f5b638"/><circle cx="-14" cy="-4" r="2" fill="#181818"/></g>
    </g>
    <text id="s4-mata" x="180" y="346" text-anchor="middle" fill="url(#gold3d)" stroke="#422603" stroke-width="6" paint-order="stroke" filter="url(#glow-gold)" font-size="34" font-weight="900" opacity="0">MATA Y COME</text>
    <text id="s4-nunca" x="180" y="346" text-anchor="middle" fill="url(#red3d)" stroke="#3b0602" stroke-width="6" paint-order="stroke" filter="url(#glow-red)" font-size="40" font-weight="900" opacity="0">¡NUNCA!</text>
    <g transform="translate(180, 344)">
      <g id="s4-c1" transform="translate(-54, 0)" opacity="0"><circle r="18" fill="#f6c149" stroke="#fff4cc" stroke-width="2"/><text y="7" text-anchor="middle" fill="#3d2403" font-size="20" font-weight="900">1</text></g>
      <g id="s4-c2" transform="translate(0, 0)" opacity="0"><circle r="18" fill="#f6c149" stroke="#fff4cc" stroke-width="2"/><text y="7" text-anchor="middle" fill="#3d2403" font-size="20" font-weight="900">2</text></g>
      <g id="s4-c3" transform="translate(54, 0)" opacity="0"><circle r="18" fill="#f6c149" stroke="#fff4cc" stroke-width="2"/><text y="7" text-anchor="middle" fill="#3d2403" font-size="20" font-weight="900">3</text></g>
    </g>
  </g>

  <g id="scene-5" opacity="0">
    <rect width="360" height="640" fill="url(#roomGlow)"/>
    <g filter="url(#dof-blur)" opacity="0.38" fill="#1b1109"><circle cx="88" cy="295" r="24"/><path d="M 45,390 C 45,330 130,330 130,390 Z"/><circle cx="272" cy="295" r="24"/><path d="M 230,390 C 230,330 315,330 315,390 Z"/></g>
    <g transform="translate(46, 355) scale(0.86)"><path d="M -52,65 C -52,14 52,14 52,65 Z" fill="#23488a"/><circle cx="0" cy="-22" r="30" fill="#d9a173"/><path d="M -29,-24 A 29,29 0 0 1 29,-24 Z" fill="#1a1718"/><circle cx="-10" cy="-20" r="3" fill="#201815"/><circle cx="10" cy="-20" r="3" fill="#201815"/><path d="M -28,-14 C -28,24 -12,35 0,35 C 12,35 28,24 28,-14 Z" fill="#221917"/></g>
    <g transform="translate(132, 355) scale(0.86)"><path d="M -52,65 C -52,14 52,14 52,65 Z" fill="#d8dbe0"/><circle cx="0" cy="-22" r="30" fill="#e5b994"/><circle cx="-10" cy="-20" r="3" fill="#201815"/><circle cx="10" cy="-20" r="3" fill="#201815"/><path d="M -28,-14 C -28,24 -12,35 0,35 C 12,35 28,24 28,-14 Z" fill="#f4f6f9"/></g>
    <g transform="translate(226, 355) scale(0.86)"><path d="M -52,65 C -52,14 52,14 52,65 Z" fill="#b83324"/><circle cx="0" cy="-22" r="30" fill="#d49e72"/><path d="M -30,-24 A 30,30 0 0 1 30,-24 Z" fill="#241914"/><circle cx="-10" cy="-20" r="3" fill="#201815"/><circle cx="10" cy="-20" r="3" fill="#201815"/><path id="s5-brows-3" d="M -16,-28 L -5,-24 M 16,-28 L 5,-24" stroke="#241914" stroke-width="2.6" stroke-linecap="round"/></g>
    <g transform="translate(314, 355) scale(0.86)"><path d="M -52,65 C -52,14 52,14 52,65 Z" fill="#246e46"/><path d="M -35,-18 C -35,-60 35,-60 35,-18 L 42,20 L -42,20 Z" fill="#f3e6c8"/><circle cx="0" cy="-20" r="26" fill="#dfb189"/><circle cx="-9" cy="-20" r="3" fill="#201815"/><circle cx="9" cy="-20" r="3" fill="#201815"/><path id="s5-brows-4" d="M -14,-28 L -4,-24 M 14,-28 L 4,-24" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/></g>
    <g id="s5-smiles" opacity="0" stroke="#5c3620" stroke-width="2" stroke-linecap="round" fill="none"><path d="M 220,350 Q 226,356 232,350"/><path d="M 308,350 Q 314,356 320,350"/></g>
    <rect x="0" y="405" width="360" height="235" fill="url(#woodTable)"/>
    <g id="s5-dinner" opacity="0"><ellipse cx="46" cy="422" rx="28" ry="8" fill="#eef1f5"/><ellipse cx="132" cy="422" rx="28" ry="8" fill="#eef1f5"/><ellipse cx="226" cy="422" rx="28" ry="8" fill="#eef1f5"/><ellipse cx="314" cy="422" rx="28" ry="8" fill="#eef1f5"/><g fill="#c9853b" stroke="#8f541a" stroke-width="1.2"><ellipse cx="160" cy="414" rx="14" ry="9"/><ellipse cx="180" cy="412" rx="16" ry="10"/><ellipse cx="200" cy="414" rx="14" ry="9"/></g></g>
    <g id="s5-barrier" filter="url(#glow-red)"><rect x="160" y="210" width="40" height="400" fill="url(#laser)"/><rect x="176" y="210" width="8" height="400" fill="#ffa88f" opacity="0.9"/></g>
    <path id="s5-crack" d="M 180,275 L 166,305 L 194,335 L 164,370 L 196,405 L 178,440" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    <g id="s5-scroll" transform="translate(180, 325) scale(0,1)" opacity="0"><rect x="-105" y="-32" width="210" height="64" rx="8" fill="#f3ddac" stroke="#b98a3b" stroke-width="3"/><rect x="-112" y="-38" width="12" height="76" rx="6" fill="#c79544"/><rect x="100" y="-38" width="12" height="76" rx="6" fill="#c79544"/><text x="0" y="9" text-anchor="middle" fill="#4f2907" font-size="24" font-weight="900">SIN CERDO</text></g>
  </g>

  <g id="scene-6" opacity="0">
    <rect width="360" height="640" fill="#1a0d05"/>
    <g filter="url(#dof-blur)" opacity="0.6"><path d="M 20,405 L 20,295 A 55,55 0 0 1 130,295 L 130,405 Z" fill="#523018"/><path d="M 230,405 L 230,295 A 55,55 0 0 1 340,295 L 340,405 Z" fill="#523018"/></g>
    <rect width="360" height="640" fill="url(#roomGlow)"/>
    <g transform="translate(82, 345)"><path d="M -70,70 C -70,12 70,12 70,70 Z" fill="#214280"/><circle cx="0" cy="-22" r="34" fill="#d9a173"/><path d="M -32,-26 A 32,32 0 0 1 32,-26 L 34,-34 Q 0,-46 -34,-34 Z" fill="#1a1718"/><path d="M -18,-48 Q 0,-58 18,-48 Z" fill="#1f4d9c" stroke="#85b5ff" stroke-width="1.3"/><ellipse cx="-11" cy="-20" rx="5.5" ry="6.5" fill="#fff"/><circle cx="-11" cy="-20" r="3" fill="#201815"/><ellipse cx="11" cy="-20" rx="5.5" ry="6.5" fill="#fff"/><circle cx="11" cy="-20" r="3" fill="#201815"/><path d="M -33,-16 C -35,24 -15,38 0,38 C 15,38 35,24 33,-16 Z" fill="#221917"/></g>
    <g transform="translate(278, 345)"><path d="M -70,70 C -70,12 70,12 70,70 Z" fill="#8b5a36"/><circle cx="0" cy="-22" r="34" fill="#dfb085"/><path d="M -33,-24 C -34,-54 34,-54 33,-24 C 22,-36 -22,-36 -33,-24 Z" fill="#5e3a20"/><ellipse cx="-11" cy="-20" rx="5" ry="6" fill="#fff"/><circle cx="-11" cy="-20" r="2.8" fill="#201815"/><ellipse cx="11" cy="-20" rx="5" ry="6" fill="#fff"/><circle cx="11" cy="-20" r="2.8" fill="#201815"/><path d="M -8,-6 Q 0,2 8,-6" fill="none" stroke="#5c3620" stroke-width="2.2" stroke-linecap="round"/></g>
    <rect x="0" y="396" width="360" height="244" fill="url(#woodTable)"/><ellipse cx="75" cy="414" rx="38" ry="10" fill="#e6e8ec"/><ellipse cx="285" cy="414" rx="38" ry="10" fill="#e6e8ec"/>
    <g id="s6-sheet" transform="translate(180, -140)"><line x1="-115" y1="-260" x2="-115" y2="-10" stroke="#ffe5a3" stroke-width="2" opacity="0.65"/><line x1="115" y1="-260" x2="115" y2="-10" stroke="#ffe5a3" stroke-width="2" opacity="0.65"/><path d="M -122,-12 Q 0,10 122,-12 L 96,52 Q 0,72 -96,52 Z" fill="url(#clothGold)" filter="url(#glow-gold)" opacity="0.92"/></g>
    <g transform="translate(180, 355)"><use href="#sym-book"/><text x="-4" y="42" text-anchor="middle" fill="#ffd25a" font-size="24" font-weight="900">BIBLIA</text></g>
    <text id="s6-dream" x="180" y="328" text-anchor="middle" fill="url(#gold3d)" stroke="#361c03" stroke-width="6" paint-order="stroke" filter="url(#glow-gold)" font-size="42" font-weight="900" opacity="0">UN SUEÑO</text>
    <g id="s6-pig-run" transform="translate(440, 465) scale(-1.1, 1.1)">
      <path d="M -52,-8 C -64,-12 -64,-24 -54,-22 C -46,-20 -52,-10 -60,-14" fill="none" stroke="#e47b91" stroke-width="3.5" stroke-linecap="round"/>
      <g id="s6-leg-a"><rect x="-38" y="18" width="11" height="26" rx="4" fill="#c75d73"/><rect x="18" y="18" width="11" height="26" rx="4" fill="#c75d73"/></g>
      <g id="s6-leg-b"><rect x="-22" y="20" width="11" height="24" rx="4" fill="#e67e94"/><rect x="30" y="18" width="11" height="26" rx="4" fill="#e67e94"/></g>
      <ellipse cx="0" cy="0" rx="52" ry="31" fill="url(#pigBody)"/><circle cx="44" cy="-10" r="24" fill="url(#pigBody)"/>
      <path d="M 30,-28 L 24,-42 L 40,-33 Z" fill="#dc6c83"/><path d="M 48,-29 L 58,-42 L 58,-25 Z" fill="#f393a7"/>
      <circle cx="51" cy="-16" r="3" fill="#231815"/><ellipse cx="66" cy="-7" rx="10" ry="8" fill="#f59eb0"/>
      <circle cx="64" cy="-8" r="1.8" fill="#6b2836"/><circle cx="69" cy="-8" r="1.8" fill="#6b2836"/>
    </g>
  </g>
</svg>`;
