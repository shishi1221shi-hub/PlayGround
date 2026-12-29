const $=s=>document.querySelector(s);
const scenes={
start:{speaker:"ELENA VALE",text:"The city looks different from here. Smaller. Almost innocent.",location:"THE LAST TRAIN",chapter:"CHAPTER I",next:"ticket"},
ticket:{speaker:"ELENA VALE",text:"Someone left this ticket on the seat beside me. No name. No destination. Just tomorrow's date.",location:"THE LAST TRAIN",chapter:"CHAPTER I",next:"rumor"},
rumor:{speaker:"STRANGER",text:"‘You’re looking at it too hard,’ he says. His reflection in the window is clearer than his face.",location:"THE LAST TRAIN",chapter:"CHAPTER I",choices:[{text:"Ask who he is",next:"who"},{text:"Ask what the ticket means",next:"ticketmeaning"}]},
who:{speaker:"THE STRANGER",text:"‘Names are for people who intend to arrive somewhere.’ He smiles, but his eyes stay on the rain.",location:"THE LAST TRAIN",chapter:"CHAPTER I",next:"memory",trust:1},
ticketmeaning:{speaker:"THE STRANGER",text:"‘It means the conductor knows you missed your stop. The first time. There may not be a second.’",location:"THE LAST TRAIN",chapter:"CHAPTER I",next:"memory",trust:-1},
memory:{speaker:"ELENA VALE",text:"A flash: silver platforms, red signals, a woman calling my name. Then it vanishes before I can catch it.",location:"THE LAST TRAIN",chapter:"CHAPTER II",next:"signal"},
signal:{speaker:"CONDUCTOR",text:"‘Tickets out. Final station is not listed for a reason.’ His lantern casts no light.",location:"THE HOLLOW LINE",chapter:"CHAPTER II",choices:[{text:"Show him the ticket",next:"show"},{text:"Hide the ticket and press for answers",next:"hide"}]},
show:{speaker:"ELENA VALE",text:"The conductor takes the ticket. His expression changes. ‘You shouldn’t have brought this aboard.’",location:"THE HOLLOW LINE",chapter:"CHAPTER II",next:"warning",truth:1},
hide:{speaker:"ELENA VALE",text:"I fold the ticket inside my glove. ‘I lost it.’ The conductor laughs without making a sound.",location:"THE HOLLOW LINE",chapter:"CHAPTER II",next:"warning",truth:-1},
warning:{speaker:"CONDUCTOR",text:"‘At the next light, choose the door that opens. Or don’t. The train always gets what it came for.’",location:"THE HOLLOW LINE",chapter:"CHAPTER II",next:"platform"},
platform:{speaker:"ELENA VALE",text:"Outside, the station is flooded with pale blue light. The stranger watches me from across the aisle.",location:"STATION ZERO",chapter:"CHAPTER III",choices:[{text:"Follow the stranger",next:"follow"},{text:"Trust the conductor",next:"conductor"}]},
follow:{speaker:"STRANGER",text:"‘We haven’t much time,’ he whispers. ‘Before the ending remembers us.’ He offers me his hand.",location:"STATION ZERO",chapter:"CHAPTER III",next:"ending_good",ending:"good"},
conductor:{speaker:"CONDUCTOR",text:"His lantern opens like a door. Beyond it is a platform I remember too clearly.",location:"STATION ZERO",chapter:"CHAPTER III",next:"ending_bad",ending:"bad"},
ending_good:{speaker:"ELENA VALE",text:"I take his hand. The train dissolves. At home, my clock reads 11:59. The ticket is gone. The stranger remains.",location:"BEFORE DAWN",chapter:"EPILOGUE",choices:[{text:"Play again",next:"start",reset:true}]},
ending_bad:{speaker:"ELENA VALE",text:"The lantern goes dark. A voice says, ‘Second stop missed.’ The train pulls away—and I am alone on the platform.",location:"BEFORE DAWN",chapter:"EPILOGUE",choices:[{text:"Play again",next:"start",reset:true}]}
};
let state={id:"start",trust:0,truth:0,log:[],auto:false,typing:false};
const saved=localStorage.getItem("midnight-save");
function render(){
 const s=scenes[state.id];
 $("#chapterNum").textContent=s.chapter;$("#locationName").textContent=s.location;
 $("#speaker").textContent=s.speaker;$("#choices").innerHTML="";
 if(s.trust)state.trust+=s.trust;if(s.truth)state.truth+=s.truth;
 $("#character").classList.toggle("alt",state.truth<0); 
 typeText(s.text);
 if(!state.log.find(x=>x.id===state.id))state.log.push({id:state.id,speaker:s.speaker,text:s.text});
}
function typeText(text){
 const el=$("#text");clearTimeout(typeText.timer);el.textContent="";state.typing=true;let i=0;
 function tick(){if(i<text.length){el.textContent+=text[i++];typeText.timer=setTimeout(tick,20)}else{state.typing=false;if(state.auto)setTimeout(()=>advance(),1200)}}tick();
}
function advance(){
 const s=scenes[state.id];
 if(state.typing){clearTimeout(typeText.timer);$("#text").textContent=s.text;state.typing=false;return}
 if(s.choices){showChoices(s.choices);return}
 if(s.next)go(s.next);
}
function showChoices(choices){const box=$("#choices");box.innerHTML="";choices.forEach(c=>{const b=document.createElement("button");b.className="choice";b.textContent=c.text;b.onclick=()=>go(c.next,c.reset);box.appendChild(b)})}
function go(id,reset=false){if(reset){state={id:"start",trust:0,truth:0,log:[],auto:false,typing:false}}else state.id=id;render()}
$("#nextBtn").onclick=advance;$("#scene").onclick=e=>{if(!e.target.closest("button")&&window.innerWidth<700)advance()};
window.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter")advance();if(e.key==="Escape")closePanel()});
function openPanel(title,html){$("#panelTitle").textContent=title;$("#panelContent").innerHTML=html;$("#panel").classList.add("open");$("#panel").setAttribute("aria-hidden","false")}
function closePanel(){ $("#panel").classList.remove("open");$("#panel").setAttribute("aria-hidden","true") }
$("#closePanel").onclick=closePanel;
$("#historyBtn").onclick=()=>openPanel("Scene Log",state.log.map(x=>`<div class="log-item"><b>${x.speaker}</b>${x.text}</div>`).join(""));
$("#settingsBtn").onclick=()=>openPanel("Settings",`<div class="setting-row"><span>Typewriter speed</span><button class="toggle on" id="speedToggle"><i></i></button></div><div class="setting-row"><span>Atmosphere</span><button class="toggle on"><i></i></button></div><button class="choice" id="resetSave">Erase save</button>`+"");
$("#saveBtn").onclick=()=>{localStorage.setItem("midnight-save",JSON.stringify(state));openPanel("Saved","<div class='log-item'><b>CHECKPOINT</b>Your place on the train has been saved.</div>")};
$("#autoBtn").onclick=e=>{state.auto=!state.auto;e.currentTarget.style.color=state.auto?"#c9ad79":""};
$("#backBtn").onclick=()=>{if(state.log.length>1){state.log.pop();const prev=state.log[state.log.length-1];if(prev)go(prev.id)}};
document.addEventListener("click",e=>{if(e.target.id==="resetSave"){localStorage.removeItem("midnight-save");closePanel()} });
render();
