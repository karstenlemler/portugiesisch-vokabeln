const $ = id => document.getElementById(id);
const paths = {
  sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  bell:"M3 17q2-2 2-7a7 7 0 0 1 14 0q0 5 2 7ZM10 20q2 3 4 0M12 3V1",
  right:"M4 12h16m-7-7 7 7-7 7",
  chat:"M3 20l1-5a8 8 0 0 1 7-12h2a8 8 0 0 1 0 16h-3q-2 0-3-1zM8 9h8m-8 4h5",
  book:"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
  cards:"M4 7l1-4 14 2M2 9h20v12H2zM9 15h6",
  target:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 12h.1",
  fire:"M11 2q6 4 6 10l2-4c8 17-21 19-14 3 1 2 3 2 3 2s-1-5 3-11ZM12 14q-6 7 0 7t0-7",
  repeat:"M20 6v5h-5m5 0a8 8 0 1 0-2 7",
  mic:"M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4",
  sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14",
  star:"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"
};
const icon = name => '<i data-icon="'+name+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg></i>';
document.querySelectorAll("[data-icon]").forEach(el => el.outerHTML = icon(el.dataset.icon));

// Kleine, skalierbare Illustrationen für die Gesprächsauswahl.
const art = {
  nata: `<ellipse cx="80" cy="72" rx="66" ry="20" fill="#ffffef"/><ellipse cx="80" cy="71" rx="57" ry="15" stroke="#5486af"/><g fill="#e88a2a"><path d="M22 44l9 23q29 23 62-2l8-21z"/><path d="M29 56q34 25 65 0M32 63q28 23 58 0"/><ellipse cx="61" cy="43" rx="40" ry="20"/><ellipse cx="61" cy="43" rx="34" ry="15" fill="#ffda66"/></g><g fill="#b14e23" stroke="none"><path d="M34 42q12-19 28-8l-9 5zM72 50l10-15 6 9z"/><circle cx="60" cy="48" r="4"/></g>
  <g transform="translate(48 17) rotate(-5 61 43)"><path d="M22 44l9 23q29 23 62-2l8-21z" fill="#df7521"/><path d="M29 56q34 25 65 0M32 63q28 23 58 0"/><ellipse cx="61" cy="43" rx="40" ry="20" fill="#f1a446"/><ellipse cx="61" cy="43" rx="34" ry="15" fill="#ffdf72"/><path d="M32 43q12-18 25-9l-8 5zM71 48q1-17 18-8l-5 6zM46 51l14-6 7 6z" fill="#ac4822" stroke="none"/></g>`,
  plate: `<path d="M18 72h124l-13 9H31Z" fill="#477c87"/><circle cx="80" cy="17" r="6" fill="#ffba40"/><path d="M26 70a54 49 0 0 1 108 0z" fill="#fff9df"/><path d="M61 25q50-5 51 44h22q-5-59-73-44" fill="#a2caca" stroke="none"/><path d="M40 56q6-18 21-23M25 67h108" stroke-width="3"/><path d="M130 32l11-12m-5 21 13-3M29 32l-9-12m4 21-13-3" stroke="#bd572d" stroke-width="3"/>`,
  cup: `<ellipse cx="79" cy="76" rx="65" ry="15" fill="#fffbec"/><ellipse cx="79" cy="76" rx="55" ry="10" stroke="#39769b"/><path d="M111 43c35-21 39 22 0 23" stroke-width="9"/><path d="M111 43c35-21 39 22 0 23" stroke="#fff9ed" stroke-width="5"/><path d="M32 38q3 48 53 42 32-2 34-42" fill="#fff9ed"/><path d="M36 55q36 21 79 0l-4 10Q75 84 41 65Z" fill="#5292b8" stroke="none"/><ellipse cx="75" cy="38" rx="44" ry="13" fill="#fffdf3"/><ellipse cx="75" cy="40" rx="37" ry="9" fill="#a35230"/><path d="M54 39q6-6 20-4M66 21q-10-4 0-14M82 21q-9-6 0-17" stroke="#f8cb86" stroke-width="3"/>`,
  train: `<path d="M30 95l26-25m73 25-25-25M40 89h79M80 17 64 6h32z"/><rect x="36" y="15" width="88" height="66" rx="16" fill="#ffc140"/><rect x="42" y="24" width="76" height="31" rx="7" fill="#45747b"/><path d="M80 24v31M37 60h86"/><path d="M55 48l15-19m24 19 14-18" stroke="#add7da" stroke-width="4"/><circle cx="54" cy="70" r="5" fill="#fff"/><circle cx="106" cy="70" r="5" fill="#fff"/><path d="M71 68h18m-18 6h18"/>`,
  bed: `<path d="M19 84V23h9v39h104V45h9v39h-9V73H28v11Z" fill="#ecaa4a"/><rect x="29" y="38" width="32" height="23" rx="10" fill="white"/><path d="M60 62V35h61q11 0 11 12v15Z" fill="#78b8b2"/><path d="M75 35v27M45 31h9l-9-9h9m8-4h14L62 5h14"/>`,
  fruit: `<circle cx="57" cy="54" r="32" fill="#f3a332"/><circle cx="103" cy="60" r="28" fill="#ffbe47"/><path d="M57 23Q28 29 30 5q20-2 27 18M103 32q8-30 32-25-1 20-32 25" fill="#599669"/><path d="M36 49l7-9m47 17 7-9" stroke="#ffe0a6" stroke-width="5"/>`,
  map: `<path d="M12 41l45-17 43 14 43-16v51l-43 16-43-13-45 15Z" fill="#fbf8dc"/><path d="M57 24v52m43-38v51M20 72l24-19 21 10 63-9" stroke-dasharray="4"/><path d="M82 62Q36 8 82 6q46 2 0 56Z" fill="#e76d48"/><circle cx="82" cy="25" r="7" fill="white"/>`,
  bag: `<rect x="56" y="11" width="48" height="28" rx="9" stroke-width="6"/><rect x="27" y="25" rx="10" width="106" height="59" fill="#fcfbea"/><path d="M72 34h16v13h14v15H88v13H72V62H58V47h14Z" fill="#319068"/>`
};
function sceneCard(scene,i) {
  const b=document.createElement("button");
  b.className="scene";
  b.style.setProperty("--paper",["#fce9c7","#fbe0d5","#deeee5","#deeafa","#e5e8fb","#e7efd7","#feead1","#f4def0"][i]);
  b.innerHTML=`<svg class="picture" viewBox="0 0 160 100" aria-hidden="true" fill="none" stroke="#433e32" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="80" cy="85" rx="65" ry="9" fill="#35250a18" stroke="none"/>${art[scene.art]}</svg><b>${scene.title}</b><small lang="pt-PT">${scene.name}</small>${icon("right")}`;
  b.onclick=()=>beginSession(scene.lines,scene.title,scene);
  return b;
}

function readLocal(key,fallback) {
  try {return JSON.parse(localStorage.getItem(key)) || fallback;} catch {return fallback;}
}
function writeLocal(key,value) {
  try {localStorage.setItem(key,JSON.stringify(value));}
  catch {$("storageWarn").classList.add("show");}
}
let days = readLocal("pt-days", {});
let saved = new Set(readLocal("pt-saved",[]));
function dayKey(offset=0){
  const d=new Date();
  d.setDate(d.getDate()+offset);
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].join("-");
}
const goal=5;
function logAnswer(){
  const key=dayKey();
  days[key]=(days[key]||0)+1;
  writeLocal("pt-days",days);
}
function reviewItems(){
  const now=Date.now();
  return [...phrases,...vocab].filter(v=>!isMastered(v) && statusOf(v)!=="new" && isDue(v,now))
    .sort((a,b)=>Number(rec(b).lw)-Number(rec(a).lw)||rec(a).last-rec(b).last);
}
function showHome(){
  const hour=new Date().getHours();
  $("greet").textContent=hour<6||hour>=19?"Boa noite!":hour<12?"Bom dia!":"Boa tarde!";
  const count=days[dayKey()]||0;
  let streak=0;
  for(let i=count?0:1;days[dayKey(-i)];i++)streak++;
  $("nudge").textContent=count>=goal?"Muito bem! Tagesziel erreicht.":"Fünf Karten für dein Portugiesisch.";
  $("begin").innerHTML=(count>=goal?"Noch eine Runde":count?"Weiter üben":"Tagesrunde starten")+" "+icon("right");
  $("todayCount").textContent=count>goal ? count+" ✓" : count+" / "+goal;
  $("steps").innerHTML=Array.from({length:goal},(_,i)=>'<span class="'+(i<count?'lit':'')+'"></span>').join("");
  $("streak").textContent=streak+" "+(streak===1?"Tag":"Tage")+" in Folge";
  const l=scope.type==="lesson"?LESSON_BY_ID[scope.id]:null;
  $("lastLesson").textContent=l?l.title:scopeTitle();
  $("currentLevel").textContent=l?l.level+" · Lektion "+l.nr:"Deine Auswahl";
  $("lastBar").style.width=progressPct(filtered())+"%";
  const n=reviewItems().length;
  $("dueCount").textContent=n?n+(n===1?" Wiederholung fällig":" Wiederholungen fällig"):"Nichts fällig";
  $("review").disabled=!n;
}
function dailyRound(){
  const remaining=goal-(days[dayKey()]||0);
  const number=remaining>0?remaining:goal;
  const fresh=items=>shuffle(items.filter(v=>statusOf(v)==="new"));
  const travel=fresh(phrases);
  const queue=new Set([...reviewItems(),...travel.slice(0,2),...fresh(filtered()),...travel,...fresh(vocab)]);
  beginSession([...queue].slice(0,number),"Tagesrunde");
}
let session;
function beginSession(items,title,scene=null){
  session={items,title,scene,index:0,correct:0,missed:[]};
  switchMode("session");
  drawTurn();
}
function drawTurn(){
  const {items,title,scene,index,correct}=session;
  const v=items[index], el=$("turn");
  $("sessionName").textContent=title;
  $("sessionCount").textContent=v?(index+1)+" / "+items.length:"Fertig";
  $("sessionMeter").style.width=(items.length?index/items.length*100:100)+"%";
  if(!v){
    el.innerHTML='<div class="bubble"><h3>'+(items.length?"Runde geschafft!":"Alles wiederholt!")+'</h3><p>'+(items.length?correct+" von "+items.length+" gewusst.":"Gerade ist keine Karte fällig.")+'</p><button class="primary" data-go="home">Zur Startseite</button>'+(scene?'<button class="quiet" data-go="travel">Weitere Dialoge</button>':'')+'</div>';
    if(session.missed.length){
      const b=document.createElement("button");
      b.className="quiet";
      b.textContent="Unsichere Karten wiederholen ("+session.missed.length+")";
      b.onclick=()=>beginSession(session.missed,title,scene);
      el.firstElementChild.append(b);
    }
    return;
  }
  el.innerHTML=(scene?`<div class="bubble cue"><button class="circle" id="cueAudio" aria-label="Gegenüber anhören">${icon("sound")}</button><small>Dein Gegenüber</small><h3 lang="pt-PT">${v.cue}</h3><details><summary>Auf Deutsch</summary>${v.meaning}</details></div>`:"")+
    `<div class="bubble">
    <small>${scene?"Deine Antwort":v.scene||LESSON_BY_ID[v.lesson].title} · auf Portugiesisch</small>
    <h3>${v.de}</h3>
    <button class="reveal-hint-btn" id="showSolution">👁️ Übersetzung aufdecken</button>
    <div id="solution" hidden><h3 class="solution" lang="pt-PT">${v.pt}</h3>
    <div class="pair"><button id="sample">${icon("sound")} Anhören</button><button id="echo">${icon("mic")} Nachsprechen</button></div>
    <div class="learn-actions"><button class="learn-btn again" id="miss">Nochmal</button><button class="learn-btn good" id="hit">Gewusst ✓</button></div></div>
    <small style="margin-top:16px">${barState(v).text} richtig</small></div>`+
    (scene?'<div id="saveHere"></div><details><summary>Sprachtipp</summary>'+scene.hint+'</details>':"");
  if(scene){
    $("cueAudio").onclick=e=>speak(v.cue,e.currentTarget);
    $("saveHere").append(saveButton(v));
  }
  $("showSolution").onclick=()=>{
    $("showSolution").hidden=true;
    $("solution").hidden=false;
    speak(v.pt,$("sample"));
  };
  $("sample").onclick=e=>speak(v.pt,e.currentTarget);
  $("echo").onclick=()=>openCoach(v);
  function answer(ok){
    if(session.index!==index)return;
    if(window.speechSynthesis)speechSynthesis.cancel();
    gradeWord(v,ok);
    if(ok)session.correct++;else session.missed.push(v);
    session.index++;
    drawTurn();
    window.scrollTo(0,0);
  }
  $("miss").onclick=()=>answer(false);
  $("hit").onclick=()=>answer(true);
}
function saveButton(v){
  const b=document.createElement("button"), key=keyOf(v);
  b.className="quiet";
  function update(){
    b.classList.toggle("saved",saved.has(key));
    b.setAttribute("aria-pressed",saved.has(key));
    b.innerHTML=icon("star")+(saved.has(key)?"Gemerkt":"Satz merken");
  }
  b.onclick=()=>{
    if(saved.has(key))saved.delete(key);else saved.add(key);
    writeLocal("pt-saved",[...saved]);
    update();
    if($("travelTabs").children[2].classList.contains("active"))showPhrases();
  };
  update();
  return b;
}
function showPhrases(){
  const onlySaved=$("travelTabs").children[2].classList.contains("active");
  const box=$("found"), term=looseAns($("findPhrase").value);
  box.replaceChildren();
  for(const v of phrases){
    if(onlySaved&&!saved.has(keyOf(v)))continue;
    if(!looseAns([v.pt,v.de,v.scene,v.cue,v.meaning].join(" ")).includes(term))continue;
    const row=document.createElement("article");
    row.className="phrase";
    row.innerHTML=`<button class="circle" aria-label="Satz anhören">${icon("sound")}</button><small>${v.scene}</small><p><b lang="pt-PT">${v.pt}</b><br>${v.de}</p><details><summary>Dein Gegenüber</summary><button class="circle" aria-label="Gegenüber anhören">${icon("sound")}</button>${v.cue}<br>${v.meaning}</details><div class="pair"><button>${icon("mic")} Üben</button></div>`;
    row.querySelector(".circle").onclick=e=>speak(v.pt,e.currentTarget);
    row.querySelector("details button").onclick=e=>speak(v.cue,e.currentTarget);
    row.querySelector(".pair button").onclick=()=>openCoach(v);
    row.querySelector(".pair").append(saveButton(v));
    box.append(row);
  }
  if(!box.children.length)box.textContent=term?"Keine Treffer.":'Tippe im Dialog auf „Satz merken“, um ihn hier schnell wiederzufinden.';
}

// Nachsprechen: lokale Aufnahme und optionale Spracherkennung sind getrennte Aktionen.
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
const canRecord=!!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
let example="", recording, player, recognition, generation=0, stopTimer;
function haltAudio(){
  if(window.speechSynthesis)speechSynthesis.cancel();
  if(player)player.pause();
}
function cleanAudio(){
  generation++;
  haltAudio();
  clearTimeout(stopTimer);
  if(player)URL.revokeObjectURL(player.src);
  player=null;
  if(recording){
    recording.stream.getTracks().forEach(t=>t.stop());
    recording=null;
  }
  if(recognition){recognition.abort();recognition=null;}
}
function coachButtons(mode=""){
  for(const id of ["listen","slow","playback","record","recognize"]){
    $(id).disabled=mode?!(mode==="record"&&id==="record"):id==="playback"?!player:id==="record"?!canRecord:id==="recognize"?!Recognition:false;
  }
  $("record").classList.toggle("live",mode==="record");
  $("record").innerHTML=mode==="record"?"■ Stopp":icon("mic")+" Aufnehmen";
  $("recognize").textContent=mode==="check"?"Ich höre zu …":"Gesprochenes prüfen";
}
function openCoach(v){
  cleanAudio();
  example=v.pt.split(" / ")[0];
  $("model").textContent=example;
  $("translation").textContent=v.de;
  $("heard").textContent="";
  $("variants").replaceChildren();
  if(v.pt.includes(" / "))v.pt.split(" / ").forEach((a,i)=>{
    const b=document.createElement("button");
    b.textContent="Variante "+(i+1);
    b.setAttribute("aria-pressed",i===0);
    b.onclick=()=>{
      cleanAudio();coachButtons();
      example=a;
      $("model").textContent=a;
      $("heard").textContent="";
      for(const other of $("variants").children)other.setAttribute("aria-pressed",other===b);
    };
    $("variants").append(b);
  });
  coachButtons();
  if(!canRecord)$("recordInfo").textContent="Dieser Browser bietet keine Aufnahme an. Sprich nach dem Anhören laut mit.";
  if(!Recognition)$("privacy").textContent="Die Worterkennung ist in diesem Browser nicht verfügbar. Vergleiche dein Sprechen selbst mit dem Vorbild.";
  $("coach").showModal();
}
$("coach").addEventListener("close",cleanAudio);
window.addEventListener("pagehide",()=>{if($("coach").open)$("coach").close();cleanAudio();});
$("listen").onclick=e=>{haltAudio();speak(example,e.currentTarget);};
$("slow").onclick=e=>{haltAudio();speak(example,e.currentTarget,0.64);};
$("playback").onclick=()=>{
  haltAudio();player.currentTime=0;
  player.play().catch(()=>$("heard").textContent="Wiedergabe fehlgeschlagen. Bitte erneut aufnehmen.");
};
$("record").onclick=async()=>{
  if(recording){
    if(recording.state==="recording")recording.stop();
    return;
  }
  haltAudio();
  const gen=++generation;
  const output=$("heard");
  output.textContent="Warte auf das Mikrofon …";
  coachButtons("pending");
  let stream;
  try {
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const release=()=>stream.getTracks().forEach(t=>t.stop());
    if(gen!==generation){release();return;}
    const r=recording=new MediaRecorder(stream);
    const chunks=[];
    r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    r.onstop=()=>{
      release();
      if(gen!==generation)return;
      clearTimeout(stopTimer);
      recording=null;
      if(player)URL.revokeObjectURL(player.src);
      player=chunks.length?new Audio(URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}))):null;
      output.textContent=player?"Vergleiche „Mich anhören“ mit dem Vorbild.":"Keine Aufnahme. Bitte erneut versuchen.";
      coachButtons();
    };
    r.start();
    coachButtons("record");
    output.textContent="Sprich jetzt. Die Aufnahme endet nach spätestens 15 Sekunden.";
    stopTimer=setTimeout(()=>{if(r.state==="recording")r.stop();},15000);
  }catch{
    if(stream)stream.getTracks().forEach(t=>t.stop());
    if(gen!==generation)return;
    recording=null;
    output.textContent="Aufnahme nicht möglich. Prüfe bitte die Mikrofonfreigabe für diese Seite.";
    coachButtons();
  }
};
function wordList(s){
  return looseAns(s).replace(/[.,!?;:…„“"()]/g," ").split(/\s+/).filter(Boolean);
}
// Längste gemeinsame Wortfolge. Ausgelassene Wörter verschieben die übrige Zuordnung nicht.
function matchingWords(a,b){
  const grid=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
    grid[i][j]=a[i-1]===b[j-1]?1+grid[i-1][j-1]:Math.max(grid[i-1][j],grid[i][j-1]);
  const match=new Set();
  let i=a.length,j=b.length;
  while(i&&j){
    if(a[i-1]===b[j-1]){match.add(--i);j--;}
    else if(grid[i-1][j]>=grid[i][j-1])i--;else j--;
  }
  return match;
}
function compareSpeech(transcript){
  const output=$("heard"), target=wordList(example);
  const actual=wordList(transcript.replace(/\b\d+\b/g,num=>{
    if(num==="2"&&target.includes("duas"))return "duas";
    if(num==="1"&&target.includes("uma"))return "uma";
    return Number(num)<=100?ptNumber(Number(num)):num;
  }));
  const match=matchingWords(target,actual);
  output.textContent="Gehört: „"+transcript+"“";
  const line=document.createElement("p");
  const original=example.split(/[\s.,!?;:…„“"()\-]+/).filter(Boolean);
  const missing=original.filter((w,i)=>!match.has(i));
  if(missing.length){
    line.textContent=match.size+" von "+target.length+" Wörtern erkannt. Übe noch einmal: ";
    const mark=document.createElement("mark");
    mark.textContent=missing.join(" · ");
    line.append(mark);
  }else line.textContent=target.length===actual.length?"Muito bem! Alle Wörter in der richtigen Reihenfolge erkannt.":"Alle Zielwörter erkannt, dazu weitere Wörter.";
  output.append(line);
}
$("recognize").onclick=()=>{
  haltAudio();
  const gen=++generation,output=$("heard");
  let done=false;
  coachButtons("check");
  output.textContent="Sprich den portugiesischen Text jetzt nach.";
  const finish=message=>{
    if(gen!==generation||done)return;
    done=true;
    clearTimeout(stopTimer);
    recognition=null;
    if(message)output.textContent=message;
    coachButtons();
  };
  try{
    const r=recognition=new Recognition();
    r.lang="pt-PT";r.continuous=false;
    r.onresult=e=>{
      if(gen!==generation||done)return;
      compareSpeech(e.results[0][0].transcript);
      finish();
    };
    r.onend=()=>finish("Nichts verstanden. Versuche es in ruhiger Umgebung noch einmal.");
    r.onerror=e=>finish(({network:"Sprachdienst nicht erreichbar. Prüfe deine Verbindung.","not-allowed":"Bitte erlaube dem Browser Mikrofon und Spracherkennung.","no-speech":"Keine Sprache erkannt. Bitte erneut versuchen."})[e.error]||"Spracherkennung nicht möglich. Versuche die lokale Aufnahme.");
    r.start();
    stopTimer=setTimeout(()=>{finish("Zeit abgelaufen. Bitte erneut versuchen.");r.abort();},16000);
  }catch{finish("Die Worterkennung ist gerade nicht verfügbar.");}
};

// Täglicher Termin mit lokaler Uhrzeit (auch auf Reisen).
function calendarText(at){
  const iso=d=>d.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const local=d=>iso(new Date(d.getTime()-d.getTimezoneOffset()*MIN)).slice(0,-1);
  const link="https://karstenlemler.github.io/portugiesisch-vokabeln/#runde";
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Portugues//PT-DE//DE","BEGIN:VEVENT",
    "UID:pt-tagesrunde@karstenlemler.github.io","DTSTAMP:"+iso(new Date()),
    "DTSTART:"+local(at),"DURATION:PT5M","RRULE:FREQ=DAILY","SUMMARY:Portugiesisch üben",
    "URL:"+link,"DESCRIPTION:"+link,"BEGIN:VALARM","TRIGGER:PT0S","ACTION:DISPLAY",
    "DESCRIPTION:Fünf Minuten Portugiesisch","END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n");
}
$("remind").onclick=()=>{
  $("calendarInfo").replaceChildren();
  $("reminder").showModal();
};
let icsUrl;
$("calendar").onclick=()=>{
  if(!$("time").reportValidity())return;
  const at=new Date();
  const [hours,minutes]=$("time").value.split(":").map(Number);
  at.setHours(hours,minutes,0,0);
  if(at<=new Date())at.setDate(at.getDate()+1);
  const file=new File([calendarText(at)],"Portugiesisch.ics",{type:"text/calendar;charset=utf-8"});
  if(icsUrl)URL.revokeObjectURL(icsUrl);
  const a=document.createElement("a");
  a.href=icsUrl=URL.createObjectURL(file);a.download=file.name;a.className="textAction";
  a.textContent="Portugiesisch.ics öffnen";
  $("calendarInfo").replaceChildren(a);
  if(navigator.canShare?.({files:[file]})){
    const b=document.createElement("button");
    b.className="textAction";b.textContent="Datei teilen";
    b.onclick=()=>navigator.share({files:[file]}).catch(()=>{});
    $("calendarInfo").append(b);
  }
  a.click();
};

function setupTravel(){
  scenes.forEach((s,i)=>{
    if(i<4)$("featured").append(sceneCard(s,i));
    $("allScenes").append(sceneCard(s,i));
  });
  $("begin").onclick=dailyRound;
  $("review").onclick=()=>beginSession(reviewItems().slice(0,goal),"Wiederholen");
  $("leaveSession").onclick=()=>switchMode(session.scene?"travel":"home");
  $("findPhrase").oninput=showPhrases;
  Array.from($("travelTabs").children).forEach((button,i)=>button.onclick=()=>{
    for(const tab of $("travelTabs").children)tab.classList.toggle("active",tab===button);
    $("allScenes").hidden=i!==0;
    $("phraseBook").hidden=i===0;
    $("findPhrase").value="";
    if(i)showPhrases();
  });
  document.addEventListener("click",e=>{
    const nav=e.target.closest("[data-go]");
    if(nav)switchMode(nav.dataset.go);
    if(e.target.closest("[data-close]"))e.target.closest("dialog").close();
  });
  document.addEventListener("visibilitychange",()=>{
    if(!document.hidden&&$("panel-home").classList.contains("active"))showHome();
  });
  // Ein Kalenderlink kann die App in einem zweiten Tab öffnen.
  window.addEventListener("storage",event=>{
    if(event.key===STORE_KEY)progress=loadProgress();
    if(event.key==="pt-days")days=readLocal("pt-days",{});
    if(event.key==="pt-saved")saved=new Set(readLocal("pt-saved",[]));
    if($("panel-home").classList.contains("active"))showHome();
  });
  function calendarRound(){
    if(location.hash!=="#runde")return;
    dailyRound();
    history.replaceState(null,"",location.pathname+location.search);
  }
  window.addEventListener("hashchange",calendarRound);
  calendarRound();
  if(window.isSecureContext && location.protocol!=="file:" && "serviceWorker" in navigator){
    navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{
      $("offlineInfo").textContent="Wörter und Dialoge sind offline verfügbar. Für Audio kann Internet nötig sein.";
    }).catch(()=>{$("offlineInfo").textContent="Offline-Speicherung ist in diesem Browser nicht verfügbar.";});
  }
}
