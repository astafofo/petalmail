(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const canvas = $("#bouquet");
  const ctx = canvas.getContext("2d");
  const giftCanvas = $("#gift-canvas");
  const flowers = [
    ["rose","Garden rose","#b96c70",7],["tulip","Parrot tulip","#de9576",6],["lily","White lily","#f1dfb6",6],
    ["daisy","Field daisy","#f2d879",8],["sunflower","Sunflower","#d99639",12],["peony","Coral peony","#d88f91",9],
    ["ranunculus","Buttercup ranunculus","#e9b08c",9],["anemone","Poppy anemone","#bd5156",7],["cosmos","Cosmos","#c49ab7",8],
    ["lavender","Lavender","#8c80a6",14],["iris","Blue iris","#7287a8",6],["hydrangea","Blue hydrangea","#879eb3",16]
  ].map(([id,name,color,petals])=>({id,name,color,petals}));
  const paperColors = {linen:"#ded3bc",rose:"#c99591",sage:"#a5ae95",news:"#d6cbb8"};
  const state = { blooms:[], wrap:"linen", ribbon:"silk", note:"", sender:"", recipient:"", selected:"rose", quantity:1 };
  const announce = (message) => { $("#status").textContent=message; };
  const clamp = (n,min,max) => Math.max(min,Math.min(max,n));

  function drawFlower(target,x,y,size,flower,rotation=0,withStem=true) {
    const color=flower.color, count=flower.petals, radius=size*.25;
    target.save();target.translate(x,y);target.rotate(rotation);
    if(withStem){
      target.strokeStyle="#657a5a";target.lineWidth=Math.max(2,size*.045);target.lineCap="round";
      target.beginPath();target.moveTo(0,size*.05);target.quadraticCurveTo(-size*.1,size*.55,0,size*1.35);target.stroke();
      target.fillStyle="#778d62";target.beginPath();target.ellipse(-size*.12,size*.63,size*.15,size*.06,-.6,0,Math.PI*2);target.ellipse(size*.11,size*.9,size*.14,size*.055,.65,0,Math.PI*2);target.fill();
    }
    if(flower.id==="lavender"){
      target.strokeStyle="#69805d";target.lineWidth=Math.max(1,size*.035);target.beginPath();target.moveTo(0,size*.15);target.lineTo(0,-size*.7);target.stroke();
      for(let i=0;i<8;i++){const yy=-size*.65+i*size*.1;target.fillStyle=i%2?"#9889b4":"#77678f";target.beginPath();target.ellipse((i%2?1:-1)*size*.055,yy,size*.075,size*.04,(i%2?-.5:.5),0,Math.PI*2);target.fill();}
    }else if(flower.id==="tulip"){
      target.fillStyle=color;target.beginPath();target.moveTo(-size*.26,size*.13);target.quadraticCurveTo(-size*.36,-size*.42,-size*.22,-size*.46);target.quadraticCurveTo(-size*.08,-size*.17,0,-size*.47);target.quadraticCurveTo(size*.1,-size*.17,size*.24,-size*.45);target.quadraticCurveTo(size*.4,-size*.2,size*.25,size*.14);target.quadraticCurveTo(0,size*.34,-size*.26,size*.13);target.fill();
      target.strokeStyle="#f6c2a8";target.lineWidth=size*.025;target.beginPath();target.moveTo(0,-size*.34);target.lineTo(size*.04,size*.07);target.stroke();
    }else if(flower.id==="lily"||flower.id==="iris"){
      for(let i=0;i<6;i++){target.save();target.rotate(i*Math.PI/3);target.fillStyle=i%2?color:flower.id==="iris"?"#8797b5":"#f4e8cc";target.beginPath();target.moveTo(0,0);target.bezierCurveTo(-size*.13,-size*.1,-size*.17,-size*.47,0,-size*.58);target.bezierCurveTo(size*.18,-size*.38,size*.13,-size*.1,0,0);target.fill();target.restore();}
      target.strokeStyle="#d6aa59";target.lineWidth=size*.025;for(let i=0;i<4;i++){target.beginPath();target.moveTo(0,0);target.lineTo((i-1.5)*size*.045,-size*.28);target.stroke();target.fillStyle="#b47b49";target.beginPath();target.arc((i-1.5)*size*.045,-size*.28,size*.035,0,Math.PI*2);target.fill();}
    }else if(flower.id==="rose"||flower.id==="ranunculus"){
      for(let ring=3;ring>=0;ring--){const petals=ring===0?4:6+ring;for(let i=0;i<petals;i++){const a=i*Math.PI*2/petals+ring*.24,dist=size*(.025+ring*.075),r=size*(.13-ring*.019);target.save();target.translate(Math.cos(a)*dist,Math.sin(a)*dist);target.rotate(a+.4);target.fillStyle=ring%2?color:flower.id==="rose"?"#c9837d":"#f0c39a";target.beginPath();target.ellipse(0,-r*.55,r*.62,r,0,0,Math.PI*2);target.fill();target.restore();}}
      target.strokeStyle="#98545a";target.lineWidth=size*.027;target.beginPath();target.arc(0,0,size*.055,0,Math.PI*2);target.stroke();
    }else{
      const petals=count;
      for(let i=0;i<petals;i++){const a=i*Math.PI*2/petals;target.save();target.rotate(a);target.fillStyle=(flower.id==="sunflower"||flower.id==="daisy")?(i%2?"#f0cf69":"#e9b641"):i%3===0?color:flower.id==="cosmos"?"#d4add0":color;target.beginPath();target.ellipse(0,-size*.22,size*.075,size*.21,0,0,Math.PI*2);target.fill();target.restore();}
      if(flower.id==="peony"){for(let i=0;i<10;i++){target.save();target.rotate(i*Math.PI/5);target.fillStyle=i%2?"#e6a1a0":"#cf7c81";target.beginPath();target.ellipse(0,-size*.1,size*.08,size*.16,0,0,Math.PI*2);target.fill();target.restore();}}
      if(flower.id==="hydrangea"){for(let i=0;i<5;i++){const a=i*Math.PI*2/5;target.fillStyle=i%2?"#9eacc2":"#7f92b1";target.beginPath();target.arc(Math.cos(a)*size*.11,Math.sin(a)*size*.11,size*.11,0,Math.PI*2);target.fill();}}
      target.fillStyle=flower.id==="anemone"?"#313a36":flower.id==="sunflower"?"#6a4c34":flower.id==="hydrangea"?"#ded8bd":"#d6a64f";target.beginPath();target.arc(0,0,flower.id==="anemone"?size*.105:radius*.43,0,Math.PI*2);target.fill();
      if(flower.id==="sunflower"){target.fillStyle="#4a3a2a";for(let i=0;i<12;i++){const a=i*2.4,r=size*(.02+i*.006);target.beginPath();target.arc(Math.cos(a)*r,Math.sin(a)*r,size*.014,0,Math.PI*2);target.fill();}}
    }
    target.restore();
  }
  function drawArrangement(target, blooms=state.blooms, wrap=state.wrap, ribbon=state.ribbon, includeTag=false) {
    const w=target.width,h=target.height;target.clearRect(0,0,w,h);
    target.fillStyle="#f7f2e7";target.fillRect(0,0,w,h);
    target.fillStyle="#e9e2d1";target.fillRect(0,h*.82,w,h*.18);
    target.strokeStyle="#d6cdb9";target.lineWidth=2;target.beginPath();target.moveTo(0,h*.82);target.lineTo(w,h*.82);target.stroke();
    target.fillStyle="#ded4c0";target.beginPath();target.ellipse(w*.5,h*.83,w*.36,h*.042,0,0,Math.PI*2);target.fill();
    const paper=paperColors[wrap]||paperColors.linen;
    target.fillStyle=paper;target.beginPath();target.moveTo(w*.28,h*.61);target.lineTo(w*.72,h*.61);target.lineTo(w*.61,h*.96);target.lineTo(w*.39,h*.96);target.closePath();target.fill();
    target.strokeStyle="#fff9ed";target.lineWidth=5;target.beginPath();target.moveTo(w*.3,h*.62);target.lineTo(w*.43,h*.88);target.lineTo(w*.5,h*.65);target.lineTo(w*.57,h*.88);target.lineTo(w*.7,h*.62);target.stroke();
    const positions=blooms.length?blooms:[];
    positions.forEach((b,index)=>{
      const flower=flowers.find(f=>f.id===b.kind)||flowers[0];
      const x=w*(.5+b.x*.36), y=h*(.41+b.y*.27), size=w*(.12+(.02*(index%3)));
      drawFlower(target,x,y,size,flower,b.rotation,true);
    });
    const ribbonColor=ribbon==="twine"?"#9d8764":ribbon==="velvet"?"#7c5057":"#ad7376";
    target.fillStyle=ribbonColor;target.beginPath();target.moveTo(w*.44,h*.8);target.lineTo(w*.56,h*.8);target.lineTo(w*.54,h*.91);target.lineTo(w*.46,h*.91);target.closePath();target.fill();
    target.strokeStyle=ribbonColor;target.lineWidth=5;target.beginPath();target.ellipse(w*.47,h*.79,w*.05,h*.025,-.35,0,Math.PI*2);target.ellipse(w*.53,h*.79,w*.05,h*.025,.35,0,Math.PI*2);target.moveTo(w*.48,h*.81);target.lineTo(w*.43,h*.92);target.moveTo(w*.52,h*.81);target.lineTo(w*.58,h*.91);target.stroke();
    if(includeTag){target.fillStyle="#ede1ca";target.save();target.translate(w*.65,h*.86);target.rotate(.13);target.fillRect(-w*.1,-h*.025,w*.2,h*.05);target.fillStyle="#746b56";target.font=`${Math.round(w*.015)}px Georgia`;target.textAlign="center";target.fillText("FOR YOU",0,h*.005);target.restore();}
  }
  function redraw(){drawArrangement(ctx);drawArrangement(giftCanvas.getContext("2d"));$("#stem-count").textContent=state.blooms.length;$("#canvas-hint").hidden=state.blooms.length>0;$("#selected-name").textContent=flowers.find(f=>f.id===state.selected).name;$("#quantity").textContent=state.quantity;}
  function addFlower(){
    for(let i=0;i<state.quantity&&state.blooms.length<12;i++){const index=state.blooms.length,angle=(index*2.399)%6.28,radius=index===0?0:.13+((index%3)*.035);state.blooms.push({kind:state.selected,x:Math.cos(angle)*radius,y:Math.sin(angle)*radius,rotation:(Math.random()-.5)*.24});}
    if(state.blooms.length>=12)announce("A bouquet can hold twelve stems. Start another bunch to add more.");
    else announce(`${state.quantity} ${state.quantity===1?"stem":"stems"} of ${flowers.find(f=>f.id===state.selected).name} added.`);
    $("#arrangement-id").textContent=`NO. ${String(state.blooms.length).padStart(3,"0")}`;redraw();
  }
  function encode(value){const bytes=new TextEncoder().encode(JSON.stringify(value));let binary="";bytes.forEach(byte=>binary+=String.fromCharCode(byte));return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
  function decode(value){if(value.length>2600)throw new Error("This flower note is too long to open.");const normalized=value.replace(/-/g,"+").replace(/_/g,"/");const binary=atob(normalized+"=".repeat((4-normalized.length%4)%4));const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(bytes));}
  function safeGift(input){
    if(!input||!Array.isArray(input.b)||input.b.length>12)throw new Error("This bouquet link isn't in the right shape.");
    const blooms=input.b.map(item=>{if(!item||typeof item!=="object"||!flowers.some(f=>f.id===item.k))throw new Error("This bouquet includes an unknown flower.");return{kind:item.k,x:clamp(Number(item.x)||0,-1,1),y:clamp(Number(item.y)||0,-1,1),rotation:clamp(Number(item.r)||0,-1,1)};});
    return{blooms,wrap:paperColors[input.w]?input.w:"linen",ribbon:["silk","twine","velvet"].includes(input.r)?input.r:"silk",note:typeof input.n==="string"?input.n.slice(0,160):"",sender:typeof input.s==="string"?input.s.slice(0,32):"",recipient:typeof input.t==="string"?input.t.slice(0,32):""};
  }
  async function share(){
    if(!state.blooms.length){announce("Choose and add at least one flower before sending.");return;}
    const data={b:state.blooms.map(b=>({k:b.kind,x:+b.x.toFixed(2),y:+b.y.toFixed(2),r:+b.rotation.toFixed(2)})),w:state.wrap,r:state.ribbon,n:state.note.slice(0,160),s:state.sender.slice(0,32),t:state.recipient.slice(0,32)};
    const local=location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";
    const base=local?"https://astafofo.github.io/petalmail/":location.href.split("#")[0];
    const url=`${base}#gift=${encode(data)}`;
    if(url.length>3000){announce("This bouquet link is too large. Remove a few flowers or shorten the note.");return;}
    if(navigator.share){try{await navigator.share({title:"A bouquet for you",text:"A small flower-shop delivery.",url});announce("Your bouquet is ready to share.");return;}catch(error){if(error.name==="AbortError")return;}}
    try{await navigator.clipboard.writeText(url);announce("Bouquet link copied. Anyone with it can open this gift.");}
    catch{const helper=document.createElement("textarea");helper.value=url;helper.style.position="fixed";helper.style.opacity="0";document.body.append(helper);helper.select();const copied=document.execCommand("copy");helper.remove();if(copied)announce("Bouquet link copied. Anyone with it can open this gift.");else{window.prompt("Copy this bouquet link",url);announce("Your bouquet link is ready to copy.");}}
  }
  function recipientMode(gift){
    $("#studio").hidden=true;$(".masthead").hidden=true;$("#recipient").hidden=false;
    const giftCtx=giftCanvas.getContext("2d");drawArrangement(giftCtx,gift.blooms,gift.wrap,gift.ribbon,true);
    $("#delivery-to").textContent=gift.recipient?`Carefully addressed to ${gift.recipient}`:"Carefully addressed to someone dear";
    $("#unwrap").addEventListener("click",()=>{$(".wrapped-bouquet").classList.add("unwrapped");$("#unwrap").hidden=true;$("#revealed-gift").hidden=false;$("#gift-note").textContent=gift.note;$("#gift-signature").textContent=gift.sender?`With affection, ${gift.sender}`:"With affection";dropPetals();});
  }
  function dropPetals(){const layer=$("#petal-layer");for(let i=0;i<22;i++){const petal=document.createElement("i");petal.className="petal";petal.style.left=`${Math.random()*100}%`;petal.style.setProperty("--drift",`${Math.random()*140-70}px`);petal.style.animationDelay=`${Math.random()*1.7}s`;layer.append(petal);setTimeout(()=>petal.remove(),5800);}}
  function makeFlowerButton(flower){const button=document.createElement("button");button.type="button";button.className="flower-choice";button.dataset.id=flower.id;button.setAttribute("aria-pressed","false");const thumb=document.createElement("canvas");thumb.width=78;thumb.height=90;const label=document.createElement("span");label.append(document.createTextNode(flower.name));const small=document.createElement("small");small.textContent="FRESH CUT";label.append(small);button.append(thumb,label);drawFlower(thumb.getContext("2d"),39,39,39,flower,0,false);button.addEventListener("click",()=>{state.selected=flower.id;document.querySelectorAll(".flower-choice").forEach(item=>{const active=item===button;item.classList.toggle("selected",active);item.setAttribute("aria-pressed",String(active));});redraw();});return button;}
  flowers.forEach(flower=>$("#flower-shelf").append(makeFlowerButton(flower)));
  $("#flower-shelf .flower-choice").classList.add("selected");$("#flower-shelf .flower-choice").setAttribute("aria-pressed","true");
  $("#quantity-down").addEventListener("click",()=>{state.quantity=clamp(state.quantity-1,1,6);redraw();});
  $("#quantity-up").addEventListener("click",()=>{state.quantity=clamp(state.quantity+1,1,6);redraw();});
  $("#add-flower").addEventListener("click",addFlower);
  document.querySelectorAll(".wrap-swatch").forEach(button=>button.addEventListener("click",()=>{state.wrap=button.dataset.wrap;document.querySelectorAll(".wrap-swatch").forEach(item=>{const on=item===button;item.classList.toggle("selected",on);item.setAttribute("aria-pressed",String(on));});redraw();}));
  document.querySelectorAll(".ribbon-choice").forEach(button=>button.addEventListener("click",()=>{state.ribbon=button.dataset.ribbon;document.querySelectorAll(".ribbon-choice").forEach(item=>{const on=item===button;item.classList.toggle("selected",on);item.setAttribute("aria-pressed",String(on));});redraw();}));
  $("#note").addEventListener("input",event=>{state.note=event.currentTarget.value;$("#note-count").textContent=`${state.note.length} / 160`;});
  $("#sender").addEventListener("input",event=>state.sender=event.currentTarget.value);
  $("#recipient-name").addEventListener("input",event=>state.recipient=event.currentTarget.value);
  $("#clear").addEventListener("click",()=>{if(!state.blooms.length)return;state.blooms=[];redraw();announce("The worktable is clear. Choose a new stem.");});
  $("#download").addEventListener("click",()=>{if(!state.blooms.length){announce("Add a flower before saving the arrangement.");return;}const link=document.createElement("a");link.download="petalmail-bouquet.png";link.href=canvas.toDataURL("image/png");link.click();announce("Your bouquet PNG is ready.");});
  $("#share").addEventListener("click",share);
  $("#privacy-open").addEventListener("click",()=>$("#privacy-dialog").showModal());$("#privacy-close").addEventListener("click",()=>$("#privacy-dialog").close());$("#privacy-done").addEventListener("click",()=>$("#privacy-dialog").close());
  $("#make-one").addEventListener("click",()=>{location.hash="";location.reload();});
  redraw();
  const match=location.hash.match(/^#gift=([A-Za-z0-9_-]+)$/);
  if(match){try{recipientMode(safeGift(decode(match[1])));}catch(error){announce(error.message);}}
  else if(location.hash.startsWith("#gift=")){announce("This bouquet link is incomplete. You can still make a new bouquet here.");}
})();
