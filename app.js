"use strict";
/* ============================================================
   อยู่ดี (Yoodee) — self-contained interactive product demo.
   Ported from the DentWork design handoff. No external runtime.
   ============================================================ */

// ---------- state ----------
var STATE = {
  screen: 'home', stack: [], params: {},
  paid: false,
  autopay: true,
  payMethod: 'promptpay',
  slot: null,
  category: null,
  notif: { payment:true, maintenance:true, package:true, announce:true, community:false, promo:false },
  checklist: { a:true, b:true, c:false, d:false, e:false, f:false },
  moveTab: 'in',
  chat: [
    { from:'them', text:'สวัสดีค่ะ คุณณิชา สำนักงานนิติบุคคลยินดีให้บริการค่ะ มีอะไรให้ช่วยเหลือไหมคะ', time:'09:30' },
    { from:'me', text:'สอบถามเรื่องแอร์ห้องนอนที่แจ้งซ่อมไว้ครับ ตอนนี้ถึงขั้นตอนไหนแล้วครับ', time:'09:32' },
    { from:'them', text:'ช่างรับเรื่องแล้วค่ะ จะเข้าตรวจสอบพรุ่งนี้ช่วงบ่าย 13:00–15:00 นะคะ รบกวนอยู่รับด้วยค่ะ', time:'09:35' },
    { from:'me', text:'รับทราบครับ ขอบคุณครับ', time:'09:36' },
  ],
};

// ---------- router / setState ----------
function resetScroll(){ var el=document.getElementById('appscroll'); if(el) el.scrollTop=0; }
function chatBottom(){ var el=document.getElementById('chatscroll'); if(el) el.scrollTop=el.scrollHeight; }
function setState(patch, cb){ Object.assign(STATE, patch); render(); if(cb) cb(); }
function go(screen, id){ STATE.stack.push({screen:STATE.screen, params:STATE.params}); STATE.screen=screen; STATE.params = (id!==undefined&&id!==null) ? {id:id} : {}; render(); resetScroll(); }
function back(){ var p=STATE.stack.pop()||{screen:'home',params:{}}; STATE.screen=p.screen; STATE.params=p.params; render(); resetScroll(); }
function tab(screen){ STATE.screen=screen; STATE.params={}; STATE.stack=[]; render(); resetScroll(); }

// interaction handlers
function selectPay(id){ setState({payMethod:id}); }
function selectSlot(t){ setState({slot:t}); }
function selectCat(label){ setState({category:label}); }
function toggleAutopay(){ setState({autopay:!STATE.autopay}); }
function toggleNotif(k){ var n=Object.assign({},STATE.notif); n[k]=!n[k]; setState({notif:n}); }
function toggleChecklist(k){ var c=Object.assign({},STATE.checklist); c[k]=!c[k]; setState({checklist:c}); }
function setMoveTab(t){ setState({moveTab:t}); }
function confirmPay(){ STATE.paid=true; go('paySuccess'); }
function onChatKey(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendMsg(); } }
function sendMsg(){
  var el=document.getElementById('chatinput');
  if(!el||!el.value.trim()) return;
  var t=el.value.trim(); el.value='';
  STATE.chat=STATE.chat.concat([{from:'me',text:t,time:'ตอนนี้'}]); render(); chatBottom();
  setTimeout(function(){ STATE.chat=STATE.chat.concat([{from:'them',text:'รับเรื่องแล้วค่ะ เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุดนะคะ',time:'ตอนนี้'}]); render(); chatBottom(); }, 950);
}

// ---------- icon paths ----------
var WRENCH='M14.7 6.3a3.5 3.5 0 0 0-4.6 4.3L4 16.7V20h3.3l6.1-6.1a3.5 3.5 0 0 0 4.3-4.6l-2.3 2.3-2-2 2.3-2.3Z';
var AC='M3.5 5.5h17a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1ZM6.5 16c.6 1 .6 2 0 3M12 16c.6 1 .6 2 0 3M17.5 16c.6 1 .6 2 0 3';
var DROP='M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z';
var BOLT='M13 2 4 14h6l-1 8 9-12h-6l1-8Z';
var GYM='M6.5 6.5v11M4 9v6M17.5 6.5v11M20 9v6M6.5 12h11';
var POOL='M3 15.5c1.4-1.4 2.8-1.4 4.2 0s2.8 1.4 4.2 0 2.8-1.4 4.2 0 2.8 1.4 4.2 0M3 19.5c1.4-1.4 2.8-1.4 4.2 0s2.8 1.4 4.2 0 2.8-1.4 4.2 0 2.8 1.4 4.2 0M9 12.5V6a2 2 0 0 1 4 0';
var SOFA='M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M2.5 12.5a2 2 0 0 1 4 0V16h11v-3.5a2 2 0 0 1 4 0V19H2.5ZM6 19v1.5M18 19v1.5';
var PEOPLE='M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.2 20a6 6 0 0 1 11.6 0M16.5 5.4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6';
var CAR='M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v5a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-5ZM7 13h10';
var CARD='M3 8.4A2.4 2.4 0 0 1 5.4 6h13.2A2.4 2.4 0 0 1 21 8.4v7.2a2.4 2.4 0 0 1-2.4 2.4H5.4A2.4 2.4 0 0 1 3 15.6ZM3 10.4h18M6.5 14.4h4';
var BANK='M4 10h16M5 10 12 4l7 6M6 10v7M10 10v7M14 10v7M18 10v7M3.5 20h17';
var QR='M4 4h6v6H4ZM4 14h6v6H4ZM14 4h6v6h-6ZM14 14h3v3M20 20v-3M17 20h3';
var BELL='M6 9a6 6 0 1 1 12 0c0 4.5 1.8 5.6 1.8 5.6H4.2S6 13.5 6 9ZM10 20a2 2 0 0 0 4 0';
var BOX='M3.5 8 12 4l8.5 4-8.5 4-8.5-4ZM3.5 8v8L12 20l8.5-4V8M12 12v8';
var MEGA='M4 10v4h3l7 4V6l-7 4H4ZM18 9a3 3 0 0 1 0 6';
var HOME2='M3 10.9 12 3.4l9 7.5M5.6 9.3V20a1 1 0 0 0 1 1H10v-5.4h4V21h3.4a1 1 0 0 0 1-1V9.3';
var KEY='M15.5 8.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM12.6 11.4 6 18v0h3v-2h2v-2l1.6-1.6';
var DOC='M7 3h7l4 4v14H7ZM14 3v4h4';
var WIFI='M2.5 8.7a15 15 0 0 1 19 0M5.3 12a10.5 10.5 0 0 1 13.4 0M8.2 15.4a6 6 0 0 1 7.6 0M12 18.7h.01';
var DOTS='M6 12h.01M12 12h.01M18 12h.01';

// ---------- small view helpers ----------
function esc(s){ return String(s==null?'':s); }
// single-path outline icon
function ic(d, o){ o=o||{}; var w=o.w||24,h=o.h||24,sw=o.sw||1.8,f=o.fill||'none',st=o.stroke||'currentColor';
  return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 24 24" fill="'+f+'" stroke="'+(f!=='none'?'none':st)+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"></path></svg>'; }
var CHEV='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
var CHECK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
// sticky push header with back button
function pushHeader(title, right){
  right = right||'';
  return '<div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
    +'<button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
    +'<span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px;flex:1">'+esc(title)+'</span>'
    + right +'</div>';
}
function eyebrow(t){ return '<span style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472">'+esc(t)+'</span>'; }
function pill(label,bg,fg){ return '<span style="display:inline-flex;align-items:center;gap:5px;background:'+bg+';color:'+fg+';padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700">'+esc(label)+'</span>'; }

// ---------- data / derived values (ported from handoff) ----------
function computeVals(){
  var s=STATE.screen, P=STATE.params||{};
  var paid=STATE.paid;

  // payment methods
  var pmRaw=[{id:'promptpay',label:'พร้อมเพย์',detail:'081-234-••89',iconPath:QR},{id:'card',label:'บัตรเครดิต Visa',detail:'•••• 4471',iconPath:CARD},{id:'bank',label:'ธนาคารกสิกรไทย',detail:'ออมทรัพย์ ••2210',iconPath:BANK}];
  var payMethods=pmRaw.map(function(m){var sel=STATE.payMethod===m.id;return Object.assign({},m,{sel:sel,ring:sel?'#1f588e':'rgba(0,29,52,.1)',ringW:sel?'2px':'1px',tick:sel?'#1f588e':'transparent'});});
  var selPay=pmRaw.find(function(m){return m.id===STATE.payMethod;})||pmRaw[0];

  // maintenance
  var stM={pending:{label:'รอรับเรื่อง',bg:'#e4efff',fg:'#1f588e'},progress:{label:'กำลังดำเนินการ',bg:'#fef3c7',fg:'#b45309'},done:{label:'เสร็จสิ้น',bg:'#d1fae5',fg:'#047857'}};
  var maintRaw=[{id:'MR-2048',title:'แอร์ห้องนอนไม่เย็น',cat:'เครื่องปรับอากาศ',date:'12 ก.ค. 2569',status:'progress',step:3,iconPath:AC,detail:'แอร์ในห้องนอนเปิดแล้วลมไม่เย็น มีเสียงดังผิดปกติ รบกวนช่วยตรวจสอบด้วยครับ'},{id:'MR-2041',title:'ก๊อกน้ำห้องครัวรั่ว',cat:'ประปาและสุขภัณฑ์',date:'5 ก.ค. 2569',status:'done',step:5,iconPath:DROP,rated:5,detail:'ก๊อกน้ำอ่างล้างจานมีน้ำหยดตลอดเวลา'},{id:'MR-2033',title:'หลอดไฟทางเดินกระพริบ',cat:'ไฟฟ้าและแสงสว่าง',date:'28 มิ.ย. 2569',status:'pending',step:1,iconPath:BOLT,detail:'หลอดไฟบริเวณทางเดินหน้าห้องกระพริบ'}];
  var maint=maintRaw.map(function(m){return Object.assign({},m,{stLabel:stM[m.status].label,stBg:stM[m.status].bg,stFg:stM[m.status].fg});});
  var curMaint=maint.find(function(m){return m.id===P.id;})||maint[0];
  var stepNames=['แจ้งเรื่องซ่อม','นิติบุคคลรับเรื่อง','มอบหมายช่าง','ช่างเข้าดำเนินการ','เสร็จสิ้น'];
  var stepTimes=['12 ก.ค. 09:12','12 ก.ค. 10:40','เมื่อวาน 14:20','นัด พรุ่งนี้ 13:00',''];
  var timeline=stepNames.map(function(name,i){return {name:name,time:stepTimes[i],done:i<curMaint.step,active:i===curMaint.step-1,notLast:i<stepNames.length-1,dotBg:i<curMaint.step?'#1f588e':'#e0e7f2',dotFg:i<curMaint.step?'#fff':'#9aa4b2',line:i<curMaint.step-1?'#1f588e':'#e0e7f2',tcol:i<curMaint.step?'#001d34':'#9aa4b2',tw:i===curMaint.step-1?700:500};});
  var catRaw=[['เครื่องปรับอากาศ',AC],['ประปาและสุขภัณฑ์',DROP],['ไฟฟ้าและแสงสว่าง',BOLT],['เฟอร์นิเจอร์',SOFA],['กุญแจและประตู',KEY],['อินเทอร์เน็ต',WIFI],['อื่น ๆ',DOTS]];
  var categories=catRaw.map(function(a){var label=a[0],iconPath=a[1];var sel=STATE.category===label;return {label:label,iconPath:iconPath,sel:sel,bg:sel?'#1f588e':'#eef4ff',fg:sel?'#fff':'#1f588e',bd:sel?'#1f588e':'transparent',tcol:sel?'#1f588e':'#42474f',tw:sel?700:500};});

  // amenities
  var amenRaw=[{id:'gym',name:'ฟิตเนส',loc:'ชั้น 6',hours:'06:00–22:00',iconPath:GYM,sub:'ว่าง 4 เครื่อง',open2:true},{id:'pool',name:'สระว่ายน้ำ',loc:'ชั้น 7',hours:'06:00–20:00',iconPath:POOL,sub:'เปิดให้บริการ',open2:true},{id:'club',name:'ห้องจัดเลี้ยง',loc:'ชั้น 2',hours:'08:00–22:00',iconPath:SOFA,sub:'ต้องจองล่วงหน้า'},{id:'meeting',name:'ห้องประชุม / โคเวิร์ก',loc:'ชั้น 2',hours:'08:00–20:00',iconPath:PEOPLE,sub:'ความจุ 8 ที่นั่ง'},{id:'parking',name:'ที่จอดรถผู้มาเยือน',loc:'ชั้น G',hours:'24 ชม.',iconPath:CAR,sub:'ว่าง 6 ช่อง',open2:true}];
  var amenities=amenRaw.map(function(a){return Object.assign({},a,{stBg:a.open2?'#d1fae5':'#fef3c7',stFg:a.open2?'#047857':'#b45309'});});
  var curAmenity=amenRaw.find(function(a){return a.id===P.id;})||amenRaw[0];
  var slotTimes=['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'];
  var taken=['10:00','14:00','18:00'];
  var slots=slotTimes.map(function(t){var isTaken=taken.indexOf(t)>=0;var sel=STATE.slot===t;return {label:t,avail:!isTaken,taken:isTaken,sel:sel,bg:sel?'#1f588e':isTaken?'#eef1f6':'#fff',fg:sel?'#fff':isTaken?'#b8c0cf':'#001d34',bd:sel?'#1f588e':'rgba(0,29,52,.12)'};});
  var myBookings=[{name:'ฟิตเนส',loc:'ชั้น 6',date:'พฤ. 17 ก.ค.',time:'18:00–19:00',status:'ยืนยันแล้ว',bg:'#d1fae5',fg:'#047857',iconPath:GYM},{name:'ห้องจัดเลี้ยง',loc:'ชั้น 2',date:'ส. 26 ก.ค.',time:'17:00–21:00',status:'รอยืนยัน',bg:'#fef3c7',fg:'#b45309',iconPath:SOFA}];

  // payments history
  var transactions=[{label:'ค่าเช่า มิ.ย. 2569',sub:'พร้อมเพย์ · 1 มิ.ย.',amount:'฿19,700'},{label:'ค่าเช่า พ.ค. 2569',sub:'บัตรเครดิต · 1 พ.ค.',amount:'฿19,700'},{label:'ค่าปรับจอดรถผิดช่อง',sub:'พร้อมเพย์ · 22 เม.ย.',amount:'฿300'},{label:'ค่าเช่า เม.ย. 2569',sub:'พร้อมเพย์ · 1 เม.ย.',amount:'฿19,700'},{label:'ค่าเช่า มี.ค. 2569',sub:'บัตรเครดิต · 1 มี.ค.',amount:'฿19,700'}];
  var receipts=[{name:'ค่าเช่า มิ.ย. 2569',date:'ออกเมื่อ 1 มิ.ย. 2569',amount:'฿19,700'},{name:'ค่าเช่า พ.ค. 2569',date:'ออกเมื่อ 1 พ.ค. 2569',amount:'฿19,700'},{name:'ค่าเช่า เม.ย. 2569',date:'ออกเมื่อ 1 เม.ย. 2569',amount:'฿19,700'}];

  // packages
  var stP={arrived:{label:'รอรับ',bg:'#dbeafe',fg:'#1d4ed8'},picked:{label:'รับแล้ว',bg:'#eef1f6',fg:'#5b6472'}};
  var pkgRaw=[{id:'p1',from:'Kerry Express',kind:'พัสดุกล่อง',locker:'ล็อกเกอร์อัจฉริยะ B-12',code:'4471',time:'วันนี้ 09:24',status:'arrived'},{id:'p2',from:'Flash Express',kind:'ซองเอกสาร',locker:'เคาน์เตอร์นิติบุคคล',code:'—',time:'เมื่อวาน 16:10',status:'arrived'},{id:'p3',from:'Lazada',kind:'พัสดุกล่อง',locker:'—',code:'—',time:'10 ก.ค. 2569',status:'picked'}];
  var packages=pkgRaw.map(function(p){return Object.assign({},p,{stLabel:stP[p.status].label,stBg:stP[p.status].bg,stFg:stP[p.status].fg});});
  var curPkg=packages.find(function(p){return p.id===P.id;})||packages[0];

  // utilities
  var electBars=[{m:'ก.พ.',h:48},{m:'มี.ค.',h:56},{m:'เม.ย.',h:70},{m:'พ.ค.',h:64},{m:'มิ.ย.',h:78},{m:'ก.ค.',h:92}].map(function(b,i,a){return Object.assign({},b,{cur:i===a.length-1,bg:i===a.length-1?'#1f588e':'#cfe0f5'});});
  var waterBars=[{m:'ก.พ.',h:60},{m:'มี.ค.',h:52},{m:'เม.ย.',h:66},{m:'พ.ค.',h:58},{m:'มิ.ย.',h:70},{m:'ก.ค.',h:55}].map(function(b,i,a){return Object.assign({},b,{cur:i===a.length-1,bg:i===a.length-1?'#1d4ed8':'#cddcf5'});});

  // documents
  var documents=[{name:'สัญญาเช่าห้องพัก',meta:'PDF · 2.4 MB · 1 ก.ย. 2568',iconBg:'#dbeafe',iconFg:'#1d4ed8'},{name:'กฎระเบียบการอยู่อาศัย',meta:'PDF · 1.1 MB',iconBg:'#ede9fe',iconFg:'#6d28d9'},{name:'ใบเสร็จค่าเช่า มิ.ย. 2569',meta:'PDF · 220 KB',iconBg:'#d1fae5',iconFg:'#047857'},{name:'หนังสือรับรองการพักอาศัย',meta:'PDF · 180 KB',iconBg:'#fef3c7',iconFg:'#b45309'}];

  // announcements
  var annStyle={'สำคัญ':{bg:'#ffdad6',fg:'#ba1a1a'},'กิจกรรม':{bg:'#ede9fe',fg:'#6d28d9'},'ทั่วไป':{bg:'#e4efff',fg:'#1f588e'}};
  var annRaw=[{id:'a1',title:'แจ้งหยุดจ่ายน้ำชั่วคราว อาคาร A',body:'เพื่อทำความสะอาดและล้างถังเก็บน้ำประจำปี ระบบน้ำประปาจะหยุดจ่ายชั่วคราวตามช่วงเวลาดังกล่าว ขออภัยในความไม่สะดวก โปรดสำรองน้ำใช้ล่วงหน้า',date:'18 ก.ค. 2569',time:'10:00–14:00',tag:'สำคัญ',urgent:true},{id:'a2',title:'ซ้อมอพยพหนีไฟประจำปี 2569',body:'ขอเชิญผู้พักอาศัยทุกท่านร่วมซ้อมอพยพหนีไฟ ณ จุดรวมพลชั้น G เพื่อความปลอดภัยและความคุ้นเคยกับเส้นทางหนีไฟ',date:'25 ก.ค. 2569',time:'10:00 น.',tag:'กิจกรรม'},{id:'a3',title:'ปิดปรับปรุงลิฟต์โดยสาร B',body:'ระหว่างการปรับปรุงขอความร่วมมือใช้ลิฟต์ A และ C แทน คาดว่าจะแล้วเสร็จภายในวันที่ 20 ก.ค.',date:'ถึง 20 ก.ค.',time:'',tag:'ทั่วไป'}];
  var announcements=annRaw.map(function(a){return Object.assign({},a,{tagBg:annStyle[a.tag].bg,tagFg:annStyle[a.tag].fg,dot:a.urgent?'#ba1a1a':'#c2c7d1'});});
  var curAnnounce=announcements.find(function(a){return a.id===P.id;})||announcements[0];

  // community
  var community=[{user:'ห้อง B-0908',initial:'ต',bg:'#1f588e',text:'ขายโซฟา 2 ที่นั่ง สภาพดีมาก ใช้งาน 6 เดือน ราคา 2,500 บาท สนใจทักได้เลยครับ',time:'2 ชม.',tag:'ซื้อ-ขาย',tagBg:'#d1fae5',tagFg:'#047857',likes:8,replies:3},{user:'ห้อง A-1502',initial:'ก',bg:'#6d28d9',text:'หาเพื่อนวิ่งตอนเช้าแถวสวนลอยฟ้าชั้น 7 ครับ ปกติวิ่ง 6 โมงเช้า',time:'5 ชม.',tag:'พูดคุย',tagBg:'#ede9fe',tagFg:'#6d28d9',likes:12,replies:5},{user:'ห้อง A-0710',initial:'พ',bg:'#047857',text:'ฝากถามครับ แถวนี้มีร้านซักรีดส่งถึงห้องไหม รบกวนแนะนำหน่อยครับ',time:'เมื่อวาน',tag:'สอบถาม',tagBg:'#fef3c7',tagFg:'#b45309',likes:4,replies:7}];

  // notifications
  var notifsList=[{title:'ค่าเช่าครบกำหนดใน 17 วัน',body:'ยอด ฿19,700 กำหนดชำระ 1 ส.ค. 2569',time:'วันนี้ 08:00',bg:'#fef3c7',fg:'#b45309',iconPath:BELL,go:"go('pay')"},{title:'พัสดุมาถึงแล้ว',body:'Kerry Express · ล็อกเกอร์ B-12 · รหัส 4471',time:'วันนี้ 09:24',bg:'#dbeafe',fg:'#1d4ed8',iconPath:BOX,go:"go('packages')"},{title:'อัปเดตงานซ่อม MR-2048',body:'ช่างรับเรื่องแล้ว นัดเข้าตรวจพรุ่งนี้ 13:00',time:'เมื่อวาน 14:20',bg:'#e4efff',fg:'#1f588e',iconPath:WRENCH,go:"go('maintDetail','MR-2048')"},{title:'ประกาศ: แจ้งหยุดจ่ายน้ำ',body:'18 ก.ค. 10:00–14:00 อาคาร A',time:'เมื่อวาน 09:00',bg:'#ffdad6',fg:'#ba1a1a',iconPath:MEGA,go:"go('announceDetail','a1')"},{title:'ยินดีต้อนรับสู่ อยู่ดี',body:'บัญชีของคุณพร้อมใช้งานแล้ว',time:'10 ก.ค.',bg:'#eef1f6',fg:'#5b6472',iconPath:HOME2,go:"go('home')"}];

  // messages
  var threads=[{id:'t1',name:'สำนักงานนิติบุคคล',last:'ช่างจะเข้าตรวจสอบพรุ่งนี้ช่วงบ่าย 13:00–15:00 นะคะ',time:'09:35',unread:0,initial:'น',bg:'#1f588e'},{id:'t2',name:'ฝ่ายซ่อมบำรุง',last:'รับเรื่องแอร์ห้องนอนเรียบร้อยครับ',time:'เมื่อวาน',unread:1,initial:'ช',bg:'#047857'},{id:'t3',name:'ฝ่ายรักษาความปลอดภัย',last:'ลงทะเบียนรถผู้มาเยือนเรียบร้อยครับ',time:'12 ก.ค.',unread:0,initial:'ร',bg:'#6d28d9'}];
  var chat=STATE.chat.map(function(m){return Object.assign({},m,{mine:m.from==='me',bg:m.from==='me'?'#1f588e':'#ffffff',fg:m.from==='me'?'#ffffff':'#001d34',align:m.from==='me'?'flex-end':'flex-start',bd:m.from==='me'?'0':'1px solid rgba(0,29,52,.07)',radius:m.from==='me'?'16px 16px 5px 16px':'16px 16px 16px 5px'});});

  // profile
  var roommates=[{name:'ณิชา วัฒนโสภณ',role:'ผู้เช่าหลัก',initial:'ณ',me:true,bg:'#1f588e'},{name:'ปุณณภา สุขสวัสดิ์',role:'ผู้อยู่ร่วม',initial:'ป',bg:'#6d28d9'}];
  var npRaw=[['payment','การชำระเงินและใบแจ้งหนี้'],['maintenance','สถานะงานซ่อม'],['package','พัสดุและไปรษณีย์'],['announce','ประกาศจากอาคาร'],['community','กระดานชุมชน'],['promo','โปรโมชันและข่าวสาร']];
  var notifPrefs=npRaw.map(function(a){var k=a[0],label=a[1];var on=STATE.notif[k];return {k:k,label:label,on:on,swBg:on?'#1f588e':'#cbd3e0',swX:on?'20px':'2px'};});
  var ap=STATE.autopay;

  // checklist
  var clRaw=[['a','ตรวจรับสภาพห้องและเฟอร์นิเจอร์'],['b','จดเลขมิเตอร์น้ำและไฟฟ้า'],['c','รับกุญแจและคีย์การ์ด 2 ใบ'],['d','ลงทะเบียนรถยนต์ / จักรยานยนต์'],['e','ทดสอบอุปกรณ์ไฟฟ้าและประปา'],['f','เซ็นเอกสารส่งมอบห้อง']];
  var checklist=clRaw.map(function(a){var k=a[0],label=a[1];var c=STATE.checklist[k];return {k:k,label:label,checked:c,bg:c?'#1f588e':'#fff',bd:c?'#1f588e':'rgba(0,29,52,.2)',tick:c?'#fff':'transparent',tcol:c?'#8a94a6':'#001d34',deco:c?'line-through':'none'};});
  var clDone=clRaw.filter(function(a){return STATE.checklist[a[0]];}).length;
  var clTotal=clRaw.length;
  var clPct=Math.round(clDone/clTotal*100)+'%';

  // visitors
  var visRaw=[{id:'v1',name:'คุณสมชาย ใจดี',purpose:'เยี่ยมญาติ',date:'วันนี้ 14:00–18:00',plate:'กท 1234',code:'V-7781',status:'active',stLabel:'ใช้งานได้',stBg:'#d1fae5',stFg:'#047857'},{id:'v2',name:'พนักงานส่งของ Grab',purpose:'ส่งพัสดุ',date:'พรุ่งนี้ 10:00–11:00',plate:'—',code:'V-7782',status:'upcoming',stLabel:'กำลังจะถึง',stBg:'#e4efff',stFg:'#1f588e'}];
  var visitors=visRaw.map(function(v){return Object.assign({},v);});
  var curVisitor=visRaw.find(function(v){return v.id===P.id;})||visRaw[0];

  // QR (generated deterministic module grid)
  var N=21;var cells=[];
  function fnd(ox,oy){for(var y=0;y<7;y++)for(var x=0;x<7;x++){if(x===0||x===6||y===0||y===6||(x>=2&&x<=4&&y>=2&&y<=4))cells.push({x:ox+x,y:oy+y});}}
  fnd(0,0);fnd(N-7,0);fnd(0,N-7);
  var sd=29;function rb(){sd=(sd*1103515245+12345)&0x7fffffff;return (sd>>17)&1;}
  for(var y=0;y<N;y++)for(var x=0;x<N;x++){var inF=(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);if(inF)continue;if(rb())cells.push({x:x,y:y});}
  var qrCells=cells.map(function(c){return {x:c.x*5,y:c.y*5};});

  // bottom tabs
  var tabMap={home:'home',notifications:'home',payments:'payments',pay:'payments',paySuccess:'payments',history:'payments',receipts:'payments',autopaySetup:'payments',services:'services',maintList:'services',maintNew:'services',maintDetail:'services',amenities:'services',amenityBook:'services',myBookings:'services',visitors:'services',visitorNew:'services',visitorPass:'services',packages:'services',packageDetail:'services',utilities:'services',lease:'services',documents:'services',announce:'services',announceDetail:'services',community:'services',moveInOut:'services',messages:'messages',chatThread:'messages',profile:'profile',roommates:'profile',notifPrefs:'profile',paymentMethods:'profile',personalInfo:'profile',help:'profile'};
  var at=tabMap[s]||'home';
  function mkTab(key,label,ip,ip2){return {key:key,label:label,iconPath:ip,iconPath2:ip2||'',color:at===key?'#1f588e':'#9aa4b2',dot:at===key?'#1f588e':'transparent',weight:at===key?700:500,sw:at===key?2.2:1.8};}
  var tabs=[
    mkTab('home','หน้าหลัก','M3 10.9 12 3.4l9 7.5','M5.6 9.3V20a1 1 0 0 0 1 1H10v-5.4h4V21h3.4a1 1 0 0 0 1-1V9.3'),
    mkTab('payments','ชำระเงิน','M3.2 8.4A2.4 2.4 0 0 1 5.6 6h12.8a2.4 2.4 0 0 1 2.4 2.4v7.2a2.4 2.4 0 0 1-2.4 2.4H5.6a2.4 2.4 0 0 1-2.4-2.4Z','M3.4 10.4h17.2M15.5 14.4h2.2'),
    mkTab('services','บริการ','M4.6 4.6h5.4v5.4H4.6ZM14 4.6h5.4v5.4H14ZM4.6 14h5.4v5.4H4.6ZM14 14h5.4v5.4H14Z',''),
    mkTab('messages','ข้อความ','M4 5.6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9.6L5.5 19.4v-3.8H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z',''),
    mkTab('profile','โปรไฟล์','M12 12.2a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8Z','M5 20a7 7 0 0 1 14 0')
  ];

  return {
    paid:paid, notPaid:!paid,
    statusColor:(s==='home'||s==='payments'||s==='profile')?'#ffffff':'#0b1a2b',
    showTabBar:['home','payments','services','messages','profile'].indexOf(s)>=0,
    tabs:tabs,
    payMethods:payMethods, selPay:selPay,
    categories:categories, maint:maint, curMaint:curMaint, timeline:timeline, curMaintDone:curMaint.status==='done',
    amenities:amenities, curAmenity:curAmenity, slots:slots, myBookings:myBookings,
    transactions:transactions, receipts:receipts,
    packages:packages, curPkg:curPkg,
    visitors:visitors, curVisitor:curVisitor, qrCells:qrCells,
    electBars:electBars, waterBars:waterBars,
    documents:documents,
    announcements:announcements, curAnnounce:curAnnounce,
    community:community,
    notifsList:notifsList,
    threads:threads, chat:chat,
    roommates:roommates, notifPrefs:notifPrefs,
    autopayOn:ap, autopaySwBg:ap?'#1f588e':'#cbd3e0', autopaySwX:ap?'20px':'2px',
    checklist:checklist, clDone:clDone, clTotal:clTotal, clPct:clPct,
    moveTab:STATE.moveTab
  };
}

// ---------- screens ----------
var SCREENS={};

SCREENS.home=function(V){ return ''
+'<div style="animation:fadeUp .4s ease both;padding-bottom:104px">'
+'  <div style="background:linear-gradient(135deg,#1f588e 0%,#3d71a8 100%);padding:64px 20px 78px;border-radius:0 0 30px 30px;color:#fff">'
+'    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">'
+'      <div>'
+'        <div style="font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;opacity:.72;font-family:\'Manrope\',sans-serif">ยินดีต้อนรับกลับ</div>'
+'        <div style="font-size:23px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;margin-top:3px">สวัสดี ณิชา</div>'
+'        <div style="display:inline-flex;align-items:center;gap:6px;margin-top:10px;background:rgba(255,255,255,.16);padding:5px 12px;border-radius:999px;font-size:12px;font-weight:600">'
+'          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="12" cy="10" r="2.4"></circle></svg>'
+'          ดิ แอสเซนต์ พหลโยธิน · ห้อง A-1204'
+'        </div>'
+'      </div>'
+'      <button onclick="go(\'notifications\')" style="position:relative;width:42px;height:42px;border-radius:14px;background:rgba(255,255,255,.16);border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff">'
+'        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 9a6 6 0 1 1 12 0c0 4.5 1.8 5.6 1.8 5.6H4.2S6 13.5 6 9Z" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10 20a2 2 0 0 0 4 0" stroke-linecap="round"></path></svg>'
+'        <span style="position:absolute;top:9px;right:10px;width:8px;height:8px;background:#ff5a5f;border-radius:50%;border:2px solid #2f66a0"></span>'
+'      </button>'
+'    </div>'
+'  </div>'
+'  <div style="padding:0 15px;margin-top:-60px">'
+'    <div style="background:#fff;border-radius:22px;padding:18px;box-shadow:0 18px 44px -10px rgba(0,29,52,.18)">'
+'      <div style="display:flex;align-items:center;justify-content:space-between">'
+'        <span style="font-size:12.5px;color:#5b6472;font-weight:500">ยอดที่ต้องชำระเดือนนี้</span>'
+'        '+pill('ครบกำหนดใน 17 วัน','#fef3c7','#b45309')
+'      </div>'
+'      <div style="display:flex;align-items:flex-end;gap:9px;margin-top:7px">'
+'        <span style="font-size:35px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34;line-height:1">฿19,700</span>'
+'        <span style="font-size:12px;color:#8a94a6;margin-bottom:6px">กำหนด 1 ส.ค. 2569</span>'
+'      </div>'
+'      <div style="display:flex;gap:22px;margin-top:13px;padding-top:13px;border-top:1px solid rgba(0,29,52,.07)">'
+'        <div><div style="font-size:11px;color:#8a94a6;margin-bottom:2px">ค่าเช่าห้อง</div><div style="font-size:14.5px;font-weight:700;font-family:\'Manrope\',sans-serif">฿18,500</div></div>'
+'        <div><div style="font-size:11px;color:#8a94a6;margin-bottom:2px">ค่าส่วนกลาง</div><div style="font-size:14.5px;font-weight:700;font-family:\'Manrope\',sans-serif">฿1,200</div></div>'
+'      </div>'
+(V.notPaid
? '      <button onclick="go(\'pay\')" style="margin-top:15px;width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:14px;border-radius:16px;box-shadow:0 8px 20px rgba(31,88,142,.28)">ชำระเงิน</button>'
: '      <div style="margin-top:15px;display:flex;align-items:center;justify-content:center;gap:8px;background:#d1fae5;color:#047857;font-weight:700;font-size:14.5px;padding:13px;border-radius:16px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>ชำระเรียบร้อยแล้ว</div>')
+'      <div style="display:flex;align-items:center;gap:6px;margin-top:11px;color:#8a94a6;font-size:11.5px">'
+'        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8M20 3v5h-5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16M4 21v-5h5" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
+'        เปิดตัดเงินอัตโนมัติทุกวันที่ 1 ของเดือน'
+'      </div>'
+'    </div>'
+'    <div style="display:flex;gap:9px;margin-top:15px">'
+     quickAction("go('maintNew')",'#eef4ff','#1f588e','<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="'+WRENCH+'" stroke-linecap="round" stroke-linejoin="round"></path></svg>','แจ้งซ่อม','')
+     quickAction("go('amenities')",'#eef4ff','#1f588e','<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"></rect><path d="M4 10h16M8 3.5v4M16 3.5v4" stroke-linecap="round"></path></svg>','จองส่วนกลาง','')
+     quickAction("go('visitors')",'#eef4ff','#1f588e','<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="15.5" cy="8.5" r="4"></circle><path d="M12.7 11.3 5 19v0h3v-2h2v-2l2.5-2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>','บัตรผู้มาเยือน','')
+     quickAction("go('packages')",'#eef4ff','#1f588e','<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4Z" stroke-linejoin="round"></path><path d="M3.5 8v8L12 20l8.5-4V8M12 12v8" stroke-linejoin="round"></path></svg>','พัสดุ','1')
+'    </div>'
+'    <div style="margin-top:22px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">'+eyebrow('การแจ้งเตือนล่าสุด')+'<button onclick="go(\'notifications\')" style="background:none;border:0;color:#1f588e;font-weight:600;font-size:12px;cursor:pointer">ดูทั้งหมด</button></div>'
+'      <button onclick="go(\'packages\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:13px;display:flex;align-items:center;gap:12px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:9px">'
+'        <span style="width:42px;height:42px;border-radius:12px;background:#dbeafe;color:#1d4ed8;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4Z" stroke-linejoin="round"></path><path d="M3.5 8v8L12 20l8.5-4V8M12 12v8" stroke-linejoin="round"></path></svg></span>'
+'        <span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">พัสดุมาถึงแล้ว 1 ชิ้น</span><span style="display:block;font-size:12px;color:#5b6472;margin-top:2px">Kerry Express · ล็อกเกอร์ B-12 · รหัส 4471</span></span>'+CHEV
+'      </button>'
+'      <button onclick="go(\'maintList\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:13px;display:flex;align-items:center;gap:12px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'        <span style="width:42px;height:42px;border-radius:12px;background:#fef3c7;color:#b45309;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="'+WRENCH+'" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+'        <span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">อัปเดตงานซ่อม MR-2048</span><span style="display:block;font-size:12px;color:#5b6472;margin-top:2px">ช่างรับเรื่องแล้ว · นัดเข้าตรวจพรุ่งนี้ 13:00</span></span>'+CHEV
+'      </button>'
+'    </div>'
+'    <div style="margin-top:22px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">'+eyebrow('ประกาศจากอาคาร')+'<button onclick="go(\'announce\')" style="background:none;border:0;color:#1f588e;font-weight:600;font-size:12px;cursor:pointer">ดูทั้งหมด</button></div>'
+'      <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'        <button onclick="go(\'announce\')" style="width:100%;text-align:left;background:none;border:0;padding:13px 14px;display:flex;align-items:flex-start;gap:11px;cursor:pointer;border-bottom:1px solid rgba(0,29,52,.06)"><span style="width:8px;height:8px;border-radius:50%;background:#ba1a1a;margin-top:5px;flex-shrink:0;animation:pulseDot 1.8s ease-in-out infinite"></span><span style="flex:1"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">แจ้งหยุดจ่ายน้ำชั่วคราว อาคาร A</span><span style="display:block;font-size:12px;color:#5b6472;margin-top:2px">18 ก.ค. เวลา 10:00–14:00 · เพื่อล้างถังเก็บน้ำ</span></span></button>'
+'        <button onclick="go(\'announce\')" style="width:100%;text-align:left;background:none;border:0;padding:13px 14px;display:flex;align-items:flex-start;gap:11px;cursor:pointer"><span style="width:8px;height:8px;border-radius:50%;background:#c2c7d1;margin-top:5px;flex-shrink:0"></span><span style="flex:1"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">ซ้อมอพยพหนีไฟประจำปี</span><span style="display:block;font-size:12px;color:#5b6472;margin-top:2px">25 ก.ค. 2569 · ขอความร่วมมือผู้พักอาศัยทุกท่าน</span></span></button>'
+'      </div>'
+'    </div>'
+'    <div style="margin-top:22px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">'+eyebrow('ค่าใช้จ่ายอื่นเดือนนี้')+'<button onclick="go(\'utilities\')" style="background:none;border:0;color:#1f588e;font-weight:600;font-size:12px;cursor:pointer">ดูการใช้งาน</button></div>'
+'      <div style="display:flex;gap:9px">'
+'        <button onclick="go(\'utilities\')" style="flex:1;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="display:flex;align-items:center;gap:7px;color:#b45309"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="'+BOLT+'"></path></svg><span style="font-size:12px;color:#5b6472;font-weight:600">ค่าไฟฟ้า</span></span><div style="font-size:20px;font-weight:800;font-family:\'Manrope\',sans-serif;margin-top:8px">฿1,458</div><div style="font-size:11px;color:#8a94a6;margin-top:1px">324 kWh · +8% จากเดือนก่อน</div></button>'
+'        <button onclick="go(\'utilities\')" style="flex:1;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="display:flex;align-items:center;gap:7px;color:#1d4ed8"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="'+DROP+'"></path></svg><span style="font-size:12px;color:#5b6472;font-weight:600">ค่าน้ำ</span></span><div style="font-size:20px;font-weight:800;font-family:\'Manrope\',sans-serif;margin-top:8px">฿280</div><div style="font-size:11px;color:#8a94a6;margin-top:1px">14 หน่วย · -3% จากเดือนก่อน</div></button>'
+'      </div>'
+'    </div>'
+'  </div>'
+'</div>'; };

function quickAction(onclick, ibg, ifg, svg, label, badge){
  var b = badge?'<span style="position:absolute;top:-3px;right:-2px;min-width:16px;height:16px;padding:0 4px;background:#ba1a1a;color:#fff;border-radius:999px;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;font-family:\'Manrope\',sans-serif">'+badge+'</span>':'';
  return '<button onclick="'+onclick+'" style="flex:1;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:13px 5px;display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="position:relative;width:40px;height:40px;border-radius:13px;background:'+ibg+';display:flex;align-items:center;justify-content:center;color:'+ifg+'">'+svg+b+'</span><span style="font-size:11px;font-weight:600;color:#42474f;text-align:center;line-height:1.2">'+label+'</span></button>';
}

SCREENS.payments=function(V){ return ''
+'<div style="animation:fadeUp .35s ease both;padding-bottom:104px">'
+'  <div style="background:linear-gradient(135deg,#1f588e 0%,#3d71a8 100%);padding:62px 20px 82px;border-radius:0 0 30px 30px;color:#fff">'
+'    <div style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:800;font-size:22px">การชำระเงิน</div>'
+'    <div style="font-size:12.5px;opacity:.78;margin-top:3px">ห้อง A-1204 · ดิ แอสเซนต์ พหลโยธิน</div>'
+'  </div>'
+'  <div style="padding:0 15px;margin-top:-64px">'
+'    <div style="background:#fff;border-radius:22px;padding:18px;box-shadow:0 18px 44px -10px rgba(0,29,52,.18)">'
+'      <div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:12.5px;color:#5b6472;font-weight:500">ยอดที่ต้องชำระเดือนนี้</span>'+pill('ครบกำหนดใน 17 วัน','#fef3c7','#b45309')+'</div>'
+'      <div style="display:flex;align-items:flex-end;gap:9px;margin-top:7px"><span style="font-size:34px;font-weight:800;font-family:\'Manrope\',sans-serif;line-height:1">฿19,700</span><span style="font-size:12px;color:#8a94a6;margin-bottom:6px">กำหนด 1 ส.ค. 2569</span></div>'
+'      <div style="display:flex;gap:22px;margin-top:13px;padding-top:13px;border-top:1px solid rgba(0,29,52,.07)"><div><div style="font-size:11px;color:#8a94a6;margin-bottom:2px">ค่าเช่าห้อง</div><div style="font-size:14.5px;font-weight:700;font-family:\'Manrope\',sans-serif">฿18,500</div></div><div><div style="font-size:11px;color:#8a94a6;margin-bottom:2px">ค่าส่วนกลาง</div><div style="font-size:14.5px;font-weight:700;font-family:\'Manrope\',sans-serif">฿1,200</div></div></div>'
+(V.notPaid
? '      <button onclick="go(\'pay\')" style="margin-top:15px;width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:14px;border-radius:16px;box-shadow:0 8px 20px rgba(31,88,142,.28)">ชำระเงิน</button>'
: '      <div style="margin-top:15px;display:flex;align-items:center;justify-content:center;gap:8px;background:#d1fae5;color:#047857;font-weight:700;font-size:14.5px;padding:13px;border-radius:16px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>ชำระเรียบร้อยแล้ว</div>')
+'    </div>'
+'    <div style="display:flex;gap:9px;margin-top:15px">'
+     quickAction("go('history')",'#eef4ff','#1f588e','<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2" stroke-linecap="round" stroke-linejoin="round"></path></svg>','ประวัติ','')
+     quickAction("go('receipts')",'#eef4ff','#1f588e','<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-2.5-1.5L13 21l-2.5-1.5L8 21l-2-1.5V3Z" stroke-linejoin="round"></path><path d="M9 8h6M9 12h5" stroke-linecap="round"></path></svg>','ใบเสร็จ','')
+     quickAction("go('autopaySetup')",'#eef4ff','#1f588e','<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8M20 3.5v4.5h-4.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16M4 20.5V16h4.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>','ตัดอัตโนมัติ','')
+     quickAction("go('paymentMethods')",'#eef4ff','#1f588e','<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="18" height="12" rx="2.4"></rect><path d="M3 10h18M6.5 14h4" stroke-linecap="round"></path></svg>','วิธีชำระ','')
+'    </div>'
+'    <div style="margin-top:22px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">'+eyebrow('การชำระล่าสุด')+'<button onclick="go(\'history\')" style="background:none;border:0;color:#1f588e;font-weight:600;font-size:12px;cursor:pointer">ดูทั้งหมด</button></div>'
+'      <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+       V.transactions.slice(0,3).map(function(tx){return '<div style="display:flex;align-items:center;gap:12px;padding:13px 14px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:38px;height:38px;border-radius:11px;background:#d1fae5;color:#047857;display:flex;align-items:center;justify-content:center;flex-shrink:0">'+CHECK+'</span><span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:600;color:#001d34">'+tx.label+'</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:1px">'+tx.sub+'</span></span><span style="font-size:14px;font-weight:700;font-family:\'Manrope\',sans-serif;color:#001d34">'+tx.amount+'</span></div>';}).join('')
+'      </div>'
+'    </div>'
+'  </div>'
+'</div>'; };

SCREENS.pay=function(V){ return ''
+'<div style="animation:fadeUp .3s ease both;min-height:100%;display:flex;flex-direction:column">'
+ pushHeader('ชำระเงิน')
+'  <div style="flex:1;padding:16px 16px 8px">'
+'    <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);border-radius:20px;padding:20px;color:#fff;box-shadow:0 12px 30px -8px rgba(31,88,142,.4)">'
+'      <div style="font-size:12px;opacity:.8">ยอดชำระทั้งหมด</div>'
+'      <div style="font-size:36px;font-weight:800;font-family:\'Manrope\',sans-serif;margin-top:2px;line-height:1">฿19,700</div>'
+'      <div style="display:flex;justify-content:space-between;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.2);font-size:12.5px"><span style="opacity:.85">ค่าเช่าห้อง A-1204</span><span style="font-weight:600">฿18,500</span></div>'
+'      <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:12.5px"><span style="opacity:.85">ค่าส่วนกลาง</span><span style="font-weight:600">฿1,200</span></div>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px">เลือกวิธีการชำระเงิน</div>'
+     V.payMethods.map(function(m){return '<button onclick="selectPay(\''+m.id+'\')" style="width:100%;text-align:left;margin-bottom:10px;background:#fff;border:'+m.ringW+' solid '+m.ring+';border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:42px;height:42px;border-radius:12px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+m.iconPath+'"></path></svg></span><span style="flex:1;min-width:0"><span style="display:block;font-size:14px;font-weight:700;color:#001d34">'+m.label+'</span><span style="display:block;font-size:12px;color:#8a94a6;margin-top:1px">'+m.detail+'</span></span><span style="width:22px;height:22px;border-radius:50%;border:2px solid '+m.ring+';display:flex;align-items:center;justify-content:center;flex-shrink:0;color:'+m.tick+'"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></button>';}).join('')
+'    <div style="display:flex;align-items:center;gap:8px;margin-top:6px;color:#8a94a6;font-size:11.5px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="10" width="15" height="10" rx="2.4"></rect><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke-linecap="round"></path></svg>การชำระเงินปลอดภัยด้วยการเข้ารหัสมาตรฐานธนาคาร</div>'
+'  </div>'
+'  <div style="position:sticky;bottom:0;background:linear-gradient(to top,#f8f9ff 68%,rgba(248,249,255,0));padding:14px 16px 20px"><button onclick="confirmPay()" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:15px;border-radius:16px;box-shadow:0 10px 24px rgba(31,88,142,.32)">ยืนยันชำระเงิน · ฿19,700</button></div>'
+'</div>'; };

SCREENS.paySuccess=function(V){ return ''
+'<div style="min-height:100%;display:flex;flex-direction:column;background:linear-gradient(180deg,#eef4ff,#f8f9ff)">'
+'  <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 26px;text-align:center">'
+'    <div style="width:96px;height:96px;border-radius:50%;background:#d1fae5;display:flex;align-items:center;justify-content:center;animation:pop .45s cubic-bezier(.2,.9,.3,1.4) both"><div style="width:70px;height:70px;border-radius:50%;background:#047857;display:flex;align-items:center;justify-content:center;color:#fff"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg></div></div>'
+'    <div style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:800;font-size:23px;margin-top:22px;color:#001d34">ชำระเงินสำเร็จ</div>'
+'    <div style="font-size:38px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#1f588e;margin-top:6px">฿19,700</div>'
+'    <div style="font-size:13px;color:#5b6472;margin-top:6px">ค่าเช่าและค่าส่วนกลาง เดือน ส.ค. 2569</div>'
+'    <div style="width:100%;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:16px;margin-top:26px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:5px 0"><span style="color:#8a94a6">เลขที่อ้างอิง</span><span style="font-weight:600;font-family:\'Manrope\',sans-serif">PAY-25690715-8842</span></div>'
+'      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:5px 0"><span style="color:#8a94a6">วันที่</span><span style="font-weight:600">15 ก.ค. 2569 · 09:41</span></div>'
+'      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:5px 0"><span style="color:#8a94a6">วิธีการชำระ</span><span style="font-weight:600">'+V.selPay.label+'</span></div>'
+'    </div>'
+'  </div>'
+'  <div style="padding:14px 16px 26px;display:flex;flex-direction:column;gap:10px"><button onclick="go(\'receipts\')" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:15px;border-radius:16px;box-shadow:0 10px 24px rgba(31,88,142,.28)">ดูใบเสร็จรับเงิน</button><button onclick="tab(\'home\')" style="width:100%;border:0;cursor:pointer;background:#daeaff;color:#1f588e;font-weight:700;font-size:15px;padding:15px;border-radius:16px">กลับหน้าหลัก</button></div>'
+'</div>'; };


// ===== ported screens (workflow) =====
SCREENS.history=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">ประวัติการชำระเงิน</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="display:flex;gap:8px;margin-bottom:14px">'
+'      <span style="background:#1f588e;color:#fff;padding:7px 15px;border-radius:999px;font-size:12px;font-weight:600">ปี 2569</span>'
+'      <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:7px 15px;border-radius:999px;font-size:12px;font-weight:600">ปี 2568</span>'
+'      <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:7px 15px;border-radius:999px;font-size:12px;font-weight:600">ทั้งหมด</span>'
+'    </div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+     V.transactions.map(function(tx){ return ''
+'      <div style="display:flex;align-items:center;gap:12px;padding:14px;border-bottom:1px solid rgba(0,29,52,.05)">'
+'        <span style="width:40px;height:40px;border-radius:11px;background:#d1fae5;color:#047857;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+'        <span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:600;color:#001d34">'+tx.label+'</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:1px">'+tx.sub+'</span></span>'
+'        <span style="text-align:right"><span style="display:block;font-size:14px;font-weight:700;font-family:\'Manrope\',sans-serif">'+tx.amount+'</span><span style="display:inline-block;font-size:10px;color:#047857;font-weight:700;margin-top:2px">จ่ายแล้ว</span></span>'
+'      </div>'; }).join('')
+'    </div>'
+'  </div>'
+'</div>'; };

SCREENS.autopaySetup=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('ตัดเงินอัตโนมัติ')
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:18px;box-shadow:0 1px 2px rgba(0,29,52,.04);display:flex;align-items:center;gap:14px">'
+'      <span style="width:46px;height:46px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8M20 3.5v4.5h-4.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16M4 20.5V16h4.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+'      <span style="flex:1"><span style="display:block;font-size:15px;font-weight:700;color:#001d34">ตัดเงินอัตโนมัติ</span><span style="display:block;font-size:12px;color:#8a94a6;margin-top:2px">ชำระค่าเช่าให้อัตโนมัติทุกเดือน</span></span>'
+'      <button onclick="toggleAutopay()" style="width:48px;height:28px;border-radius:999px;border:0;cursor:pointer;padding:0;background:'+V.autopaySwBg+';position:relative;transition:background .2s;flex-shrink:0"><span style="position:absolute;top:3px;left:0;transform:translateX('+V.autopaySwX+');width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s"></span></button>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px">การตั้งค่า</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:13.5px;color:#42474f">วันที่ตัดเงิน</span><span style="font-size:13.5px;font-weight:700;color:#001d34">ทุกวันที่ 1 ของเดือน</span></div>'
+'      <button onclick="go(\'paymentMethods\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:13.5px;color:#42474f">วิธีการชำระ</span><span style="display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#001d34">'+V.selPay.label+'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></button>'
+'      <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 16px"><span style="font-size:13.5px;color:#42474f">แจ้งเตือนล่วงหน้า</span><span style="font-size:13.5px;font-weight:700;color:#001d34">3 วันก่อนตัดเงิน</span></div>'
+'    </div>'
+'    <div style="display:flex;gap:9px;background:#eef4ff;border-radius:14px;padding:13px;margin-top:16px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="1.9" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 7.5v.01" stroke-linecap="round"></path></svg><span style="font-size:12px;color:#42474f;line-height:1.5">ระบบจะตัดเงินจากบัญชีที่เลือกโดยอัตโนมัติในวันครบกำหนด หากยอดเงินไม่พอ ระบบจะแจ้งเตือนให้ชำระด้วยตนเอง</span></div>'
+'  </div>'
+'</div>'; };

SCREENS.receipts=function(V,P){ return '<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+pushHeader('ใบเสร็จรับเงิน')
+'  <div style="padding:16px">'
+V.receipts.map(function(r){ return '<div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;margin-bottom:10px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <span style="width:42px;height:42px;border-radius:12px;background:#dbeafe;color:#1d4ed8;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3h7l4 4v14H7Z" stroke-linejoin="round"></path><path d="M14 3v4h4" stroke-linejoin="round"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">'+r.name+'</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">'+r.date+' · '+r.amount+'</span></span>'
+'      <span style="width:38px;height:38px;border-radius:11px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 4v11M8 11l4 4 4-4M5 20h14" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+'    </div>'; }).join('')
+'  </div>'
+'</div>'; };

SCREENS.services=function(V,P){ return ''
+'<div style="animation:fadeUp .35s ease both;padding:58px 16px 104px">'
+'  <div style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:800;font-size:24px;color:#001d34">บริการทั้งหมด</div>'
+'  <div style="font-size:13px;color:#5b6472;margin-top:2px;margin-bottom:18px">ทุกเรื่องของห้อง A-1204 ในที่เดียว</div>'
+'  <div style="display:flex;flex-wrap:wrap;gap:10px">'
+'    <button onclick="go(\'maintList\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a3.5 3.5 0 0 0-4.6 4.3L4 16.7V20h3.3l6.1-6.1a3.5 3.5 0 0 0 4.3-4.6l-2.3 2.3-2-2 2.3-2.3Z" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">แจ้งซ่อม</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">รายงานปัญหาในห้อง</span></button>'
+'    <button onclick="go(\'amenities\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"></rect><path d="M4 10h16M8 3.5v4M16 3.5v4" stroke-linecap="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">จองส่วนกลาง</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">ฟิตเนส สระ ห้องจัดเลี้ยง</span></button>'
+'    <button onclick="go(\'visitors\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="15.5" cy="8.5" r="4"></circle><path d="M12.7 11.3 5 19v0h3v-2h2v-2l2.5-2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">บัตรผู้มาเยือน</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">สร้าง QR ให้แขก</span></button>'
+'    <button onclick="go(\'packages\')" style="width:calc(50% - 5px);position:relative;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4Z" stroke-linejoin="round"></path><path d="M3.5 8v8L12 20l8.5-4V8M12 12v8" stroke-linejoin="round"></path></svg></span><span style="position:absolute;top:14px;right:14px;min-width:20px;height:20px;padding:0 5px;background:#ba1a1a;color:#fff;border-radius:999px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;font-family:\'Manrope\',sans-serif">1</span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">พัสดุ</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">พัสดุและไปรษณีย์</span></button>'
+'    <button onclick="go(\'utilities\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" stroke-linejoin="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">ค่าน้ำ-ค่าไฟ</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">มิเตอร์และบิลรายเดือน</span></button>'
+'    <button onclick="go(\'lease\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3h7l4 4v14H7Z" stroke-linejoin="round"></path><path d="M14 3v4h4M9.5 12h5M9.5 15.5h5" stroke-linecap="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">สัญญาและเอกสาร</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">สัญญาเช่า กฎระเบียบ</span></button>'
+'    <button onclick="go(\'announce\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3l7 4V6l-7 4H4ZM18 9a3 3 0 0 1 0 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">ประกาศจากอาคาร</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">ข่าวสารและกิจกรรม</span></button>'
+'    <button onclick="go(\'community\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.2 20a6 6 0 0 1 11.6 0M16.5 5.4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">ชุมชนผู้พักอาศัย</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">กระดานพูดคุยเพื่อนบ้าน</span></button>'
+'    <button onclick="go(\'moveInOut\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 13l2-6a2 2 0 0 1 2-1h7v13H4a1 1 0 0 1-1-1ZM14 9h3l3 3.5V19a1 1 0 0 1-1 1h-5Z" stroke-linejoin="round"></path><circle cx="7.5" cy="20" r="1.6"></circle><circle cx="16.5" cy="20" r="1.6"></circle></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">ย้ายเข้า-ย้ายออก</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">เช็คลิสต์และการตรวจรับ</span></button>'
+'    <button onclick="go(\'messages\')" style="width:calc(50% - 5px);background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:15px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5.6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9.6L5.5 19.4v-3.8H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" stroke-linejoin="round"></path></svg></span><span style="display:block;font-size:14px;font-weight:700;color:#001d34;margin-top:11px">ติดต่อนิติบุคคล</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">แชทกับสำนักงาน</span></button>'
+'  </div>'
+'</div>'; };

SCREENS.maintList=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+  pushHeader('งานแจ้งซ่อม')
+'  <div style="padding:16px">'
+'    <button onclick="go(\'maintNew\')" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:14.5px;padding:14px;border-radius:16px;box-shadow:0 8px 20px rgba(31,88,142,.26);display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:16px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"></path></svg>แจ้งซ่อมใหม่</button>'
+'    <div style="display:flex;gap:8px;margin-bottom:14px">'
+'      <span style="background:#1f588e;color:#fff;padding:7px 15px;border-radius:999px;font-size:12px;font-weight:600">ทั้งหมด</span>'
+'      <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:7px 15px;border-radius:999px;font-size:12px;font-weight:600">กำลังดำเนินการ</span>'
+'      <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:7px 15px;border-radius:999px;font-size:12px;font-weight:600">เสร็จสิ้น</span>'
+'    </div>'
+    V.maint.map(function(m){ return ''
+'    <button onclick="go(\'maintDetail\',\''+m.id+'\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px">'
+'      <span style="width:44px;height:44px;border-radius:12px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+m.iconPath+'"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:flex;align-items:center;gap:7px"><span style="font-size:14px;font-weight:700;color:#001d34">'+m.title+'</span></span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:3px">'+m.id+' · '+m.cat+' · '+m.date+'</span></span>'
+'      <span style="display:inline-block;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:700;flex-shrink:0;background:'+m.stBg+';color:'+m.stFg+'">'+m.stLabel+'</span>'
+'    </button>'; }).join('')
+'  </div>'
+'</div>'; };

SCREENS.maintNew=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;min-height:100%;display:flex;flex-direction:column">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">แจ้งซ่อมใหม่</span>'
+'  </div>'
+'  <div style="flex:1;padding:16px">'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin-bottom:11px">เลือกหมวดหมู่</div>'
+'    <div style="display:flex;flex-wrap:wrap;gap:9px">'
+ V.categories.map(function(c){ return ''
+'      <button onclick="selectCat(\''+c.label+'\')" style="width:calc(33.333% - 6px);background:'+c.bg+';border:1.5px solid '+c.bd+';border-radius:14px;padding:13px 5px;display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer">'
+'        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="color:'+c.fg+'"><path d="'+c.iconPath+'"></path></svg>'
+'        <span style="font-size:10.5px;font-weight:'+c.tw+';color:'+c.tcol+';text-align:center;line-height:1.2">'+c.label+'</span>'
+'      </button>'; }).join('')
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 11px">รายละเอียดปัญหา</div>'
+'    <textarea placeholder="อธิบายปัญหาที่พบ เช่น แอร์เปิดแล้วไม่เย็น มีเสียงดังผิดปกติ..." style="width:100%;min-height:96px;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:13px;font-family:\'Inter\',\'Noto Sans Thai\',sans-serif;font-size:13.5px;color:#001d34;resize:none;outline:none;box-shadow:0 1px 2px rgba(0,29,52,.04)"></textarea>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 11px">แนบรูปภาพ</div>'
+'    <div style="display:flex;gap:10px">'
+'      <button style="width:80px;height:80px;border:1.6px dashed rgba(31,88,142,.4);border-radius:14px;background:#eef4ff;color:#1f588e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4Z" stroke-linejoin="round"></path><circle cx="12" cy="13" r="3.2"></circle></svg><span style="font-size:10px;font-weight:600">เพิ่มรูป</span></button>'
+'      <div style="position:relative;width:80px;height:80px;border-radius:14px;background:linear-gradient(135deg,#3d71a8,#1f588e);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.85)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4Z" stroke-linejoin="round"></path><circle cx="12" cy="13" r="3.2"></circle></svg><span style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;background:#ba1a1a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid #f8f9ff">×</span></div>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 11px">ช่วงเวลาที่สะดวกให้เข้าตรวจ</div>'
+'    <div style="display:flex;gap:9px">'
+'      <span style="flex:1;text-align:center;background:#1f588e;color:#fff;padding:11px;border-radius:13px;font-size:12.5px;font-weight:600">เช้า<br><span style="font-size:10.5px;opacity:.8;font-weight:400">08:00–12:00</span></span>'
+'      <span style="flex:1;text-align:center;background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:11px;border-radius:13px;font-size:12.5px;font-weight:600">บ่าย<br><span style="font-size:10.5px;color:#8a94a6;font-weight:400">13:00–17:00</span></span>'
+'      <span style="flex:1;text-align:center;background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:11px;border-radius:13px;font-size:12.5px;font-weight:600">เย็น<br><span style="font-size:10.5px;color:#8a94a6;font-weight:400">17:00–20:00</span></span>'
+'    </div>'
+'    <div style="display:flex;align-items:center;gap:10px;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:14px;padding:13px 14px;margin-top:16px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="1.8"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="12" cy="10" r="2.4"></circle></svg><span style="font-size:13px;color:#42474f">สถานที่ · <span style="font-weight:700;color:#001d34">ห้อง A-1204 อาคาร A</span></span></div>'
+'  </div>'
+'  <div style="position:sticky;bottom:0;background:linear-gradient(to top,#f8f9ff 68%,rgba(248,249,255,0));padding:14px 16px 20px">'
+'    <button onclick="go(\'maintList\')" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:15px;border-radius:16px;box-shadow:0 10px 24px rgba(31,88,142,.32)">ส่งเรื่องแจ้งซ่อม</button>'
+'  </div>'
+'</div>'; };

SCREENS.maintDetail=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('รายละเอียดงานซ่อม')
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <div style="display:flex;align-items:flex-start;gap:13px">'
+'        <span style="width:48px;height:48px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+V.curMaint.iconPath+'"></path></svg></span>'
+'        <div style="flex:1"><div style="font-size:16px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;color:#001d34">'+V.curMaint.title+'</div><div style="font-size:12px;color:#8a94a6;margin-top:3px">'+V.curMaint.id+' · '+V.curMaint.cat+'</div></div>'
+'        <span style="display:inline-block;padding:5px 11px;border-radius:999px;font-size:11px;font-weight:700;flex-shrink:0;background:'+V.curMaint.stBg+';color:'+V.curMaint.stFg+'">'+V.curMaint.stLabel+'</span>'
+'      </div>'
+'      <div style="font-size:13px;color:#42474f;line-height:1.6;margin-top:14px;padding-top:14px;border-top:1px solid rgba(0,29,52,.06)">'+V.curMaint.detail+'</div>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 14px">สถานะการดำเนินการ</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:18px 16px 6px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+     V.timeline.map(function(t){ return ''
+'      <div style="display:flex;gap:13px">'
+'        <div style="display:flex;flex-direction:column;align-items:center">'
+'          <span style="width:26px;height:26px;border-radius:50%;background:'+t.dotBg+';color:'+t.dotFg+';display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+          (t.notLast?'<span style="width:2px;flex:1;min-height:26px;background:'+t.line+'"></span>':'')
+'        </div>'
+'        <div style="padding-bottom:16px;flex:1"><div style="font-size:13.5px;font-weight:'+t.tw+';color:'+t.tcol+'">'+t.name+'</div><div style="font-size:11.5px;color:#8a94a6;margin-top:2px">'+t.time+'</div></div>'
+'      </div>'; }).join('')
+'    </div>'
+     (V.curMaintDone?''
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-top:16px;text-align:center">'
+'      <div style="font-size:13.5px;font-weight:700;color:#001d34">คุณให้คะแนนงานซ่อมนี้</div>'
+'      <div style="display:flex;justify-content:center;gap:6px;margin-top:10px;color:#f5a623">'
+'        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.9 6.6 20l1-6.1L3.2 9.5l6.1-.9Z"></path></svg>'
+'        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.9 6.6 20l1-6.1L3.2 9.5l6.1-.9Z"></path></svg>'
+'        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.9 6.6 20l1-6.1L3.2 9.5l6.1-.9Z"></path></svg>'
+'        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.9 6.6 20l1-6.1L3.2 9.5l6.1-.9Z"></path></svg>'
+'        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.9 6.6 20l1-6.1L3.2 9.5l6.1-.9Z"></path></svg>'
+'      </div>'
+'    </div>':'')
+'    <button onclick="go(\'messages\')" style="width:100%;border:0;cursor:pointer;background:#daeaff;color:#1f588e;font-weight:700;font-size:14.5px;padding:14px;border-radius:16px;margin-top:16px;display:flex;align-items:center;justify-content:center;gap:8px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 5.6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9.6L5.5 19.4v-3.8H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" stroke-linejoin="round"></path></svg>สอบถามเจ้าหน้าที่</button>'
+'  </div>'
+'</div>'; };

SCREENS.amenities=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('จองส่วนกลาง','<button onclick="go(\'myBookings\')" style="background:none;border:0;color:#1f588e;font-weight:600;font-size:12.5px;cursor:pointer;padding:8px">การจองของฉัน</button>')
+'  <div style="padding:16px">'
+   V.amenities.map(function(a){ return '<button onclick="go(\'amenityBook\',\''+a.id+'\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px">'
+'      <span style="width:48px;height:48px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+a.iconPath+'"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:14.5px;font-weight:700;color:#001d34">'+a.name+'</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">'+a.loc+' · '+a.hours+'</span></span>'
+'      <span style="display:inline-block;padding:5px 10px;border-radius:999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:'+a.stBg+';color:'+a.stFg+'">'+a.sub+'</span>'
+'    </button>'; }).join('')
+'  </div>'
+'</div>'; };

SCREENS.amenityBook=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;min-height:100%;display:flex;flex-direction:column">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">จอง'+V.curAmenity.name+'</span>'
+'  </div>'
+'  <div style="flex:1;padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);display:flex;align-items:center;gap:14px">'
+'      <span style="width:52px;height:52px;border-radius:14px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+V.curAmenity.iconPath+'"></path></svg></span>'
+'      <div style="flex:1"><div style="font-size:16px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif">'+V.curAmenity.name+'</div><div style="font-size:12px;color:#8a94a6;margin-top:2px">'+V.curAmenity.loc+' · เปิด '+V.curAmenity.hours+'</div></div>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 11px">เลือกวันที่</div>'
+'    <div style="display:flex;gap:8px;overflow-x:auto" class="noscroll">'
+'      <span style="flex-shrink:0;width:52px;text-align:center;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:10px 0"><span style="display:block;font-size:11px;color:#8a94a6">จ.</span><span style="display:block;font-size:17px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34;margin-top:2px">14</span></span>'
+'      <span style="flex-shrink:0;width:52px;text-align:center;background:#1f588e;border:1px solid #1f588e;border-radius:14px;padding:10px 0;box-shadow:0 6px 16px rgba(31,88,142,.3)"><span style="display:block;font-size:11px;color:rgba(255,255,255,.8)">อ.</span><span style="display:block;font-size:17px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#fff;margin-top:2px">15</span></span>'
+'      <span style="flex-shrink:0;width:52px;text-align:center;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:10px 0"><span style="display:block;font-size:11px;color:#8a94a6">พ.</span><span style="display:block;font-size:17px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34;margin-top:2px">16</span></span>'
+'      <span style="flex-shrink:0;width:52px;text-align:center;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:10px 0"><span style="display:block;font-size:11px;color:#8a94a6">พฤ.</span><span style="display:block;font-size:17px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34;margin-top:2px">17</span></span>'
+'      <span style="flex-shrink:0;width:52px;text-align:center;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:10px 0"><span style="display:block;font-size:11px;color:#8a94a6">ศ.</span><span style="display:block;font-size:17px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34;margin-top:2px">18</span></span>'
+'      <span style="flex-shrink:0;width:52px;text-align:center;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:10px 0"><span style="display:block;font-size:11px;color:#8a94a6">ส.</span><span style="display:block;font-size:17px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34;margin-top:2px">19</span></span>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 11px">เลือกช่วงเวลา</div>'
+'    <div style="display:flex;flex-wrap:wrap;gap:9px">'
+      V.slots.map(function(sl){ return '<button onclick="selectSlot(\''+sl.label+'\')" style="width:calc(25% - 7px);background:'+sl.bg+';color:'+sl.fg+';border:1.5px solid '+sl.bd+';border-radius:12px;padding:11px 0;font-size:13px;font-weight:700;font-family:\'Manrope\',sans-serif;cursor:pointer">'+sl.label+'</button>'; }).join('')
+'    </div>'
+'    <div style="display:flex;align-items:center;gap:8px;margin-top:16px;color:#8a94a6;font-size:11.5px"><span style="width:12px;height:12px;border-radius:4px;background:#eef1f6;border:1px solid rgba(0,29,52,.12)"></span>ช่องสีเทาคือช่วงเวลาที่มีผู้จองแล้ว</div>'
+'  </div>'
+'  <div style="position:sticky;bottom:0;background:linear-gradient(to top,#f8f9ff 68%,rgba(248,249,255,0));padding:14px 16px 20px">'
+'    <button onclick="go(\'myBookings\')" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:15px;border-radius:16px;box-shadow:0 10px 24px rgba(31,88,142,.32)">ยืนยันการจอง</button>'
+'  </div>'
+'</div>'; };

SCREENS.myBookings=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">การจองของฉัน</span>'
+'  </div>'
+'  <div style="padding:16px">'
+     V.myBookings.map(function(b){return '<div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;margin-bottom:10px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <span style="width:48px;height:48px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+b.iconPath+'"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:14.5px;font-weight:700;color:#001d34">'+b.name+'</span><span style="display:block;font-size:12px;color:#42474f;margin-top:3px">'+b.date+' · '+b.time+'</span><span style="display:block;font-size:11px;color:#8a94a6;margin-top:1px">'+b.loc+'</span></span>'
+'      <span style="display:inline-block;padding:5px 10px;border-radius:999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:'+b.bg+';color:'+b.fg+'">'+b.status+'</span>'
+'    </div>';}).join('')
+'    <div style="display:flex;gap:9px;background:#eef4ff;border-radius:14px;padding:13px;margin-top:6px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="1.9" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 7.5v.01" stroke-linecap="round"></path></svg><span style="font-size:12px;color:#42474f;line-height:1.5">สามารถยกเลิกการจองได้ล่วงหน้าอย่างน้อย 2 ชั่วโมงก่อนเวลาที่จอง</span></div>'
+'  </div>'
+'</div>'; };

SCREENS.visitors=function(V){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('บัตรผู้มาเยือน')
+'  <div style="padding:16px">'
+'    <button onclick="go(\'visitorNew\')" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:14.5px;padding:14px;border-radius:16px;box-shadow:0 8px 20px rgba(31,88,142,.26);display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:18px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"></path></svg>สร้างบัตรผู้มาเยือนใหม่</button>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin-bottom:11px">บัตรที่ใช้งานได้</div>'
+     V.visitors.map(function(v){return '<button onclick="go(\'visitorPass\',\''+v.id+'\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px"><span style="width:46px;height:46px;border-radius:13px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.6"></circle><path d="M5.5 20a6.5 6.5 0 0 1 13 0" stroke-linecap="round"></path></svg></span><span style="flex:1;min-width:0"><span style="display:block;font-size:14px;font-weight:700;color:#001d34">'+v.name+'</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">'+v.purpose+' · '+v.date+'</span></span><span style="display:inline-block;padding:5px 10px;border-radius:999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:'+v.stBg+';color:'+v.stFg+'">'+v.stLabel+'</span></button>';}).join('')
+'  </div>'
+'</div>'; };

SCREENS.visitorNew=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;min-height:100%;display:flex;flex-direction:column">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">สร้างบัตรผู้มาเยือน</span>'
+'  </div>'
+'  <div style="flex:1;padding:16px;display:flex;flex-direction:column;gap:16px">'
+'    <div><label style="display:block;font-size:12.5px;font-weight:600;color:#42474f;margin-bottom:7px">ชื่อผู้มาเยือน</label><input placeholder="เช่น คุณสมชาย ใจดี" style="width:100%;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:13px;font-family:\'Inter\',\'Noto Sans Thai\',sans-serif;font-size:13.5px;color:#001d34;outline:none;box-shadow:0 1px 2px rgba(0,29,52,.04)"></div>'
+'    <div><label style="display:block;font-size:12.5px;font-weight:600;color:#42474f;margin-bottom:7px">จุดประสงค์</label>'
+'      <div style="display:flex;gap:8px;flex-wrap:wrap">'
+'        <span style="background:#1f588e;color:#fff;padding:9px 15px;border-radius:999px;font-size:12.5px;font-weight:600">เยี่ยมญาติ</span>'
+'        <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:9px 15px;border-radius:999px;font-size:12.5px;font-weight:600">ส่งของ</span>'
+'        <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:9px 15px;border-radius:999px;font-size:12.5px;font-weight:600">ช่าง/บริการ</span>'
+'        <span style="background:#fff;color:#42474f;border:1px solid rgba(0,29,52,.1);padding:9px 15px;border-radius:999px;font-size:12.5px;font-weight:600">อื่น ๆ</span>'
+'      </div>'
+'    </div>'
+'    <div style="display:flex;gap:10px">'
+'      <div style="flex:1"><label style="display:block;font-size:12.5px;font-weight:600;color:#42474f;margin-bottom:7px">วันที่</label><div style="background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:13px;font-size:13.5px;color:#001d34;box-shadow:0 1px 2px rgba(0,29,52,.04)">15 ก.ค. 2569</div></div>'
+'      <div style="flex:1"><label style="display:block;font-size:12.5px;font-weight:600;color:#42474f;margin-bottom:7px">เวลา</label><div style="background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:13px;font-size:13.5px;color:#001d34;box-shadow:0 1px 2px rgba(0,29,52,.04)">14:00–18:00</div></div>'
+'    </div>'
+'    <div><label style="display:block;font-size:12.5px;font-weight:600;color:#42474f;margin-bottom:7px">ทะเบียนรถ (ถ้ามี)</label><input placeholder="เช่น กท 1234" style="width:100%;background:#fff;border:1px solid rgba(0,29,52,.1);border-radius:14px;padding:13px;font-family:\'Inter\',\'Noto Sans Thai\',sans-serif;font-size:13.5px;color:#001d34;outline:none;box-shadow:0 1px 2px rgba(0,29,52,.04)"></div>'
+'  </div>'
+'  <div style="position:sticky;bottom:0;background:linear-gradient(to top,#f8f9ff 68%,rgba(248,249,255,0));padding:14px 16px 20px">'
+'    <button onclick="go(\'visitorPass\')" style="width:100%;border:0;cursor:pointer;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;font-weight:700;font-size:15px;padding:15px;border-radius:16px;box-shadow:0 10px 24px rgba(31,88,142,.32)">สร้างบัตร QR</button>'
+'  </div>'
+'</div>'; };

SCREENS.visitorPass=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">บัตรผู้มาเยือน</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 18px 44px -12px rgba(0,29,52,.22);border:1px solid rgba(0,29,52,.06)">'
+'      <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);padding:20px;color:#fff">'
+'        <div style="font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;opacity:.75;font-family:\'Manrope\',sans-serif">บัตรผ่านผู้มาเยือน</div>'
+'        <div style="font-size:20px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;margin-top:4px">'+V.curVisitor.name+'</div>'
+'        <div style="font-size:12.5px;opacity:.85;margin-top:2px">'+V.curVisitor.purpose+' · ห้อง A-1204</div>'
+'      </div>'
+'      <div style="padding:24px;display:flex;flex-direction:column;align-items:center">'
+'        <div style="background:#fff;padding:12px;border-radius:16px;border:1px solid rgba(0,29,52,.08)">'
+'          <svg width="180" height="180" viewBox="0 0 105 105" style="display:block"><rect width="105" height="105" fill="#fff"></rect>'+V.qrCells.map(function(c){return '<rect x="'+c.x+'" y="'+c.y+'" width="5" height="5" fill="#001d34"></rect>';}).join('')+'</svg>'
+'        </div>'
+'        <div style="font-family:\'Manrope\',sans-serif;font-size:22px;font-weight:800;letter-spacing:.12em;color:#001d34;margin-top:16px">'+V.curVisitor.code+'</div>'
+'        <div style="font-size:12px;color:#8a94a6;margin-top:2px">แสดงรหัสนี้ที่ป้อมรักษาความปลอดภัย</div>'
+'      </div>'
+'      <div style="border-top:1px dashed rgba(0,29,52,.12);padding:16px 20px;display:flex;flex-direction:column;gap:10px">'
+'        <div style="display:flex;justify-content:space-between;font-size:13px"><span style="color:#8a94a6">วันและเวลา</span><span style="font-weight:600;color:#001d34">'+V.curVisitor.date+'</span></div>'
+'        <div style="display:flex;justify-content:space-between;font-size:13px"><span style="color:#8a94a6">ทะเบียนรถ</span><span style="font-weight:600;color:#001d34">'+V.curVisitor.plate+'</span></div>'
+'        <div style="display:flex;justify-content:space-between;font-size:13px"><span style="color:#8a94a6">สถานะ</span><span style="font-weight:700;color:#047857">'+V.curVisitor.stLabel+'</span></div>'
+'      </div>'
+'    </div>'
+'    <button style="width:100%;border:0;cursor:pointer;background:#daeaff;color:#1f588e;font-weight:700;font-size:14.5px;padding:14px;border-radius:16px;margin-top:16px;display:flex;align-items:center;justify-content:center;gap:8px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M8.5 13.5l7-4M8.5 10.5l7 4" stroke-linecap="round"></path><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="7" r="2.5"></circle><circle cx="18" cy="17" r="2.5"></circle></svg>แชร์บัตรให้ผู้มาเยือน</button>'
+'  </div>'
+'</div>'; };

SCREENS.packages=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">พัสดุและไปรษณีย์</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);border-radius:18px;padding:16px 18px;color:#fff;display:flex;align-items:center;gap:14px;margin-bottom:16px;box-shadow:0 12px 30px -10px rgba(31,88,142,.4)">'
+'      <span style="width:46px;height:46px;border-radius:13px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4ZM3.5 8v8L12 20l8.5-4V8M12 12v8" stroke-linejoin="round"></path></svg></span>'
+'      <div><div style="font-size:15px;font-weight:700">มีพัสดุรอรับ 2 ชิ้น</div><div style="font-size:12px;opacity:.85;margin-top:2px">กรุณามารับภายใน 7 วัน</div></div>'
+'    </div>'
+    V.packages.map(function(p){ return ''
+'    <button onclick="go(\'packageDetail\',\''+p.id+'\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px">'
+'      <span style="width:46px;height:46px;border-radius:13px;background:#dbeafe;color:#1d4ed8;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4ZM3.5 8v8L12 20l8.5-4V8M12 12v8" stroke-linejoin="round"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:14px;font-weight:700;color:#001d34">'+p.from+'</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:2px">'+p.kind+' · '+p.time+'</span></span>'
+'      <span style="display:inline-block;padding:5px 10px;border-radius:999px;font-size:10.5px;font-weight:700;flex-shrink:0;background:'+p.stBg+';color:'+p.stFg+'">'+p.stLabel+'</span>'
+'    </button>'; }).join('')
+'  </div>'
+'</div>'; };

SCREENS.packageDetail=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('รายละเอียดพัสดุ')
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:18px;box-shadow:0 1px 2px rgba(0,29,52,.04);text-align:center">'
+'      <span style="width:64px;height:64px;border-radius:18px;background:#dbeafe;color:#1d4ed8;display:inline-flex;align-items:center;justify-content:center"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3.5 8 12 4l8.5 4-8.5 4-8.5-4ZM3.5 8v8L12 20l8.5-4V8M12 12v8" stroke-linejoin="round"></path></svg></span>'
+'      <div style="font-size:18px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;margin-top:12px">'+V.curPkg.from+'</div>'
+'      <div style="font-size:12.5px;color:#8a94a6;margin-top:3px">'+V.curPkg.kind+' · มาถึง '+V.curPkg.time+'</div>'
+'    </div>'
+'    <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);border-radius:18px;padding:20px;margin-top:16px;color:#fff;text-align:center;box-shadow:0 12px 30px -10px rgba(31,88,142,.4)">'
+'      <div style="font-size:12px;opacity:.82">รหัสเปิดล็อกเกอร์</div>'
+'      <div style="font-size:44px;font-weight:800;font-family:\'Manrope\',sans-serif;letter-spacing:.14em;line-height:1.1;margin-top:4px">'+V.curPkg.code+'</div>'
+'      <div style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);padding:6px 14px;border-radius:999px;font-size:12.5px;font-weight:600;margin-top:12px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="12" cy="10" r="2.4"></circle></svg>'+V.curPkg.locker+'</div>'
+'    </div>'
+'    <div style="display:flex;gap:9px;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:14px;padding:14px;margin-top:16px;box-shadow:0 1px 2px rgba(0,29,52,.04)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="1.9" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 7.5v.01" stroke-linecap="round"></path></svg><span style="font-size:12.5px;color:#42474f;line-height:1.55">ไปที่ตู้ล็อกเกอร์อัจฉริยะบริเวณล็อบบี้ชั้น G กดรหัสด้านบนที่หน้าจอเพื่อเปิดช่องรับพัสดุ</span></div>'
+'  </div>'
+'</div>'; };

SCREENS.utilities=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('ค่าน้ำ-ค่าไฟ','<span style="display:flex;align-items:center;gap:6px;background:#fff;border:1px solid rgba(0,29,52,.1);padding:7px 13px;border-radius:999px;font-size:12px;font-weight:600;color:#001d34">ก.ค. 2569<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8a94a6" stroke-width="2.4"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>')
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <div style="display:flex;align-items:center;justify-content:space-between">'
+'        <span style="display:flex;align-items:center;gap:9px"><span style="width:38px;height:38px;border-radius:11px;background:#fef3c7;color:#b45309;display:flex;align-items:center;justify-content:center"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"></path></svg></span><span style="font-size:14px;font-weight:700;color:#001d34">ค่าไฟฟ้า</span></span>'
+'        <span style="text-align:right"><span style="display:block;font-size:20px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34">฿1,458</span><span style="display:block;font-size:11px;color:#b45309;font-weight:600">324 kWh · +8%</span></span>'
+'      </div>'
+'      <div style="display:flex;align-items:flex-end;gap:7px;height:100px;margin-top:16px">'
+       V.electBars.map(function(b){ return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;justify-content:flex-end;height:100%"><div style="width:100%;border-radius:6px 6px 0 0;background:'+b.bg+';height:'+b.h+'px"></div><span style="font-size:9.5px;color:#8a94a6">'+b.m+'</span></div>'; }).join('')
+'      </div>'
+'    </div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-top:14px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between">'
+'        <span style="display:flex;align-items:center;gap:9px"><span style="width:38px;height:38px;border-radius:11px;background:#dbeafe;color:#1d4ed8;display:flex;align-items:center;justify-content:center"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"></path></svg></span><span style="font-size:14px;font-weight:700;color:#001d34">ค่าน้ำ</span></span>'
+'        <span style="text-align:right"><span style="display:block;font-size:20px;font-weight:800;font-family:\'Manrope\',sans-serif;color:#001d34">฿280</span><span style="display:block;font-size:11px;color:#047857;font-weight:600">14 หน่วย · -3%</span></span>'
+'      </div>'
+'      <div style="display:flex;align-items:flex-end;gap:7px;height:100px;margin-top:16px">'
+       V.waterBars.map(function(b){ return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;justify-content:flex-end;height:100%"><div style="width:100%;border-radius:6px 6px 0 0;background:'+b.bg+';height:'+b.h+'px"></div><span style="font-size:9.5px;color:#8a94a6">'+b.m+'</span></div>'; }).join('')
+'      </div>'
+'    </div>'
+'    <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);border-radius:18px;padding:18px;margin-top:14px;color:#fff;display:flex;align-items:center;justify-content:space-between;box-shadow:0 12px 30px -10px rgba(31,88,142,.4)">'
+'      <div><div style="font-size:12.5px;opacity:.85">รวมค่าสาธารณูปโภคเดือนนี้</div><div style="font-size:12px;opacity:.7;margin-top:2px">จะรวมในรอบชำระ 1 ส.ค.</div></div>'
+'      <div style="font-size:26px;font-weight:800;font-family:\'Manrope\',sans-serif">฿1,738</div>'
+'    </div>'
+'  </div>'
+'</div>'; };

SCREENS.lease=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">สัญญาและเอกสาร</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:18px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">'
+'        <span style="font-size:16px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;color:#001d34">สัญญาเช่าห้อง A-1204</span>'
+'        <span style="background:#d1fae5;color:#047857;padding:5px 11px;border-radius:999px;font-size:11px;font-weight:700">มีผลบังคับใช้</span>'
+'      </div>'
+'      <div style="display:flex;justify-content:space-between;font-size:13px;padding:10px 0;border-top:1px solid rgba(0,29,52,.06)"><span style="color:#8a94a6">ระยะเวลาสัญญา</span><span style="font-weight:600;color:#001d34">1 ก.ย. 2568 – 31 ส.ค. 2569</span></div>'
+'      <div style="display:flex;justify-content:space-between;font-size:13px;padding:10px 0;border-top:1px solid rgba(0,29,52,.06)"><span style="color:#8a94a6">ค่าเช่าต่อเดือน</span><span style="font-weight:700;color:#001d34;font-family:\'Manrope\',sans-serif">฿18,500</span></div>'
+'      <div style="display:flex;justify-content:space-between;font-size:13px;padding:10px 0;border-top:1px solid rgba(0,29,52,.06)"><span style="color:#8a94a6">เงินประกัน</span><span style="font-weight:700;color:#001d34;font-family:\'Manrope\',sans-serif">฿37,000</span></div>'
+'      <div style="display:flex;justify-content:space-between;font-size:13px;padding:10px 0;border-top:1px solid rgba(0,29,52,.06)"><span style="color:#8a94a6">ผู้ให้เช่า</span><span style="font-weight:600;color:#001d34">ดิ แอสเซนต์ พร็อพเพอร์ตี้</span></div>'
+'    </div>'
+'    <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);border-radius:18px;padding:18px;margin-top:14px;color:#fff;box-shadow:0 12px 30px -10px rgba(31,88,142,.4)">'
+'      <div style="display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85;font-family:\'Manrope\',sans-serif"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5V12l3 2" stroke-linecap="round" stroke-linejoin="round"></path></svg>ใกล้ครบกำหนด</div>'
+'      <div style="font-size:16px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;margin-top:8px">สัญญาจะหมดอายุในอีก 47 วัน</div>'
+'      <div style="font-size:12.5px;opacity:.85;margin-top:4px">ต่อสัญญาล่วงหน้าเพื่อคงอัตราค่าเช่าเดิม</div>'
+'      <button style="width:100%;border:0;cursor:pointer;background:#fff;color:#1f588e;font-weight:700;font-size:14.5px;padding:13px;border-radius:14px;margin-top:14px">ยื่นเรื่องต่อสัญญา</button>'
+'    </div>'
+'    <button onclick="go(\'documents\')" style="width:100%;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:15px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-top:14px;text-align:left">'
+'      <span style="width:42px;height:42px;border-radius:12px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3h7l4 4v14H7Z" stroke-linejoin="round"></path><path d="M14 3v4h4" stroke-linejoin="round"></path></svg></span>'
+'      <span style="flex:1"><span style="display:block;font-size:14px;font-weight:700;color:#001d34">เอกสารทั้งหมด</span><span style="display:block;font-size:11.5px;color:#8a94a6;margin-top:1px">สัญญา กฎระเบียบ ใบเสร็จ</span></span>'
+'      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
+'    </button>'
+'  </div>'
+'</div>'; };

SCREENS.documents=function(V,P){ return ''
+ '<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('เอกสาร')
+   '<div style="padding:16px">'
+     V.documents.map(function(d){return '<div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;margin-bottom:10px;box-shadow:0 1px 2px rgba(0,29,52,.04)"><span style="width:44px;height:44px;border-radius:12px;background:'+d.iconBg+';color:'+d.iconFg+';display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3h7l4 4v14H7Z" stroke-linejoin="round"></path><path d="M14 3v4h4" stroke-linejoin="round"></path></svg></span><span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">'+d.name+'</span><span style="display:block;font-size:11px;color:#8a94a6;margin-top:2px">'+d.meta+'</span></span><span style="width:38px;height:38px;border-radius:11px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 4v11M8 11l4 4 4-4M5 20h14" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></div>';}).join('')
+   '</div>'
+ '</div>'; };

SCREENS.announce=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">ประกาศจากอาคาร</span>'
+'  </div>'
+'  <div style="padding:16px">'
+   V.announcements.map(function(a){ return ''
+'    <button onclick="go(\'announceDetail\',\''+a.id+'\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:15px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">'
+'        <span style="display:inline-block;padding:4px 11px;border-radius:999px;font-size:10.5px;font-weight:700;background:'+a.tagBg+';color:'+a.tagFg+'">'+a.tag+'</span>'
+'        <span style="font-size:11.5px;color:#8a94a6">'+a.date+'</span>'
+'      </div>'
+'      <div style="font-size:14.5px;font-weight:700;color:#001d34;line-height:1.35">'+a.title+'</div>'
+'      <div style="font-size:12.5px;color:#5b6472;line-height:1.5;margin-top:5px">'+a.body+'</div>'
+'    </button>'; }).join('')
+'  </div>'
+'</div>'; };

SCREENS.announceDetail=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+ pushHeader('ประกาศ')
+'  <div style="padding:16px">'
+'    <span style="display:inline-block;padding:5px 12px;border-radius:999px;font-size:11px;font-weight:700;background:'+V.curAnnounce.tagBg+';color:'+V.curAnnounce.tagFg+'">'+V.curAnnounce.tag+'</span>'
+'    <h2 style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:800;font-size:22px;line-height:1.3;color:#001d34;margin:12px 0 8px">'+V.curAnnounce.title+'</h2>'
+'    <div style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:#8a94a6;margin-bottom:16px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"></rect><path d="M4 10h16M8 3.5v4M16 3.5v4" stroke-linecap="round"></path></svg>'+V.curAnnounce.date+' · '+V.curAnnounce.time+'</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);font-size:14px;color:#42474f;line-height:1.7">'+V.curAnnounce.body+'</div>'
+'    <div style="display:flex;gap:9px;background:#eef4ff;border-radius:14px;padding:13px;margin-top:14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="1.9" style="flex-shrink:0;margin-top:1px"><path d="M4 5.6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9.6L5.5 19.4v-3.8H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" stroke-linejoin="round"></path></svg><span style="font-size:12px;color:#42474f;line-height:1.5">หากมีข้อสงสัยเพิ่มเติม ติดต่อสำนักงานนิติบุคคล ชั้น G หรือโทร 02-123-4567</span></div>'
+'  </div>'
+'</div>'; };

SCREENS.community=function(V,P){ return ''
+ '<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+   '<div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+     '<button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+     '<span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">ชุมชนผู้พักอาศัย</span>'
+   '</div>'
+   '<div style="padding:16px">'
+     '<div style="display:flex;align-items:center;gap:10px;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:12px 14px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:14px">'
+       '<span style="width:36px;height:36px;border-radius:50%;background:#1f588e;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-family:\'Manrope\',sans-serif;flex-shrink:0">ณ</span>'
+       '<span style="flex:1;color:#8a94a6;font-size:13px">แบ่งปันหรือสอบถามเพื่อนบ้าน...</span>'
+       '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="2.2"><path d="M12 5v14M5 12h14" stroke-linecap="round"></path></svg>'
+     '</div>'
+     V.community.map(function(c){ return ''
+     '<div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:15px;margin-bottom:10px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+       '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
+         '<span style="width:38px;height:38px;border-radius:50%;background:'+c.bg+';color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-family:\'Manrope\',sans-serif;flex-shrink:0">'+c.initial+'</span>'
+         '<span style="flex:1;min-width:0"><span style="display:block;font-size:13px;font-weight:700;color:#001d34">'+c.user+'</span><span style="display:block;font-size:11px;color:#8a94a6">'+c.time+'</span></span>'
+         '<span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:10px;font-weight:700;background:'+c.tagBg+';color:'+c.tagFg+'">'+c.tag+'</span>'
+       '</div>'
+       '<div style="font-size:13.5px;color:#42474f;line-height:1.55">'+c.text+'</div>'
+       '<div style="display:flex;gap:18px;margin-top:12px;color:#8a94a6">'
+         '<span style="display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" stroke-linejoin="round"></path></svg>'+c.likes+'</span>'
+         '<span style="display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5.6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9.6L5.5 19.4v-3.8H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" stroke-linejoin="round"></path></svg>'+c.replies+'</span>'
+       '</div>'
+     '</div>'; }).join('')
+   '</div>'
+ '</div>'; };

SCREENS.moveInOut = function(V,P){ return '<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">ย้ายเข้า-ย้ายออก</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="display:flex;gap:6px;background:#e4efff;border-radius:14px;padding:5px;margin-bottom:16px">'
+'      <span style="flex:1;text-align:center;background:#fff;color:#1f588e;font-weight:700;font-size:13px;padding:9px;border-radius:10px;box-shadow:0 1px 3px rgba(0,29,52,.08)">ย้ายเข้า</span>'
+'      <span style="flex:1;text-align:center;color:#5b6472;font-weight:600;font-size:13px;padding:9px">ย้ายออก</span>'
+'    </div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:16px">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><span style="font-size:14px;font-weight:700;color:#001d34">เช็คลิสต์การย้ายเข้า</span><span style="font-size:13px;font-weight:700;color:#1f588e;font-family:\'Manrope\',sans-serif">'+V.clDone+'/'+V.clTotal+'</span></div>'
+'      <div style="height:8px;background:#eef1f6;border-radius:999px;overflow:hidden"><div style="height:100%;background:linear-gradient(90deg,#1f588e,#3d71a8);border-radius:999px;width:'+V.clPct+'"></div></div>'
+'    </div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      '+V.checklist.map(function(c){ return '<button onclick="toggleChecklist(\''+c.k+'\')" style="width:100%;text-align:left;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:12px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)">'
+'        <span style="width:24px;height:24px;border-radius:8px;background:'+c.bg+';border:2px solid '+c.bd+';display:flex;align-items:center;justify-content:center;flex-shrink:0;color:'+c.tick+'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+'        <span style="font-size:13.5px;color:'+c.tcol+';text-decoration:'+c.deco+'">'+c.label+'</span>'
+'      </button>'; }).join('')
+'    </div>'
+'    <div style="display:flex;gap:9px;background:#eef4ff;border-radius:14px;padding:13px;margin-top:14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f588e" stroke-width="1.9" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 7.5v.01" stroke-linecap="round"></path></svg><span style="font-size:12px;color:#42474f;line-height:1.5">เมื่อตรวจครบทุกข้อ กรุณาติดต่อนิติบุคคลเพื่อรับกุญแจและเซ็นเอกสารส่งมอบห้อง</span></div>'
+'  </div>'
+'</div>'; };

SCREENS.messages=function(V,P){ return ''
+'<div style="animation:fadeUp .35s ease both;padding:58px 0 104px">'
+'  <div style="padding:0 16px 14px"><div style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:800;font-size:24px;color:#001d34">ข้อความ</div><div style="font-size:13px;color:#5b6472;margin-top:2px">ติดต่อทีมงานอาคารได้โดยตรง</div></div>'
+ V.threads.map(function(t){ return ''
+'  <button onclick="go(\'chatThread\',\''+t.id+'\')" style="width:100%;text-align:left;background:none;border:0;border-bottom:1px solid rgba(0,29,52,.06);cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 16px">'
+'    <span style="width:50px;height:50px;border-radius:50%;background:'+t.bg+';color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;font-family:\'Manrope\',sans-serif;flex-shrink:0">'+t.initial+'</span>'
+'    <span style="flex:1;min-width:0"><span style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:14.5px;font-weight:700;color:#001d34">'+t.name+'</span><span style="font-size:11px;color:#8a94a6;flex-shrink:0;margin-left:8px">'+t.time+'</span></span><span style="display:block;font-size:12.5px;color:#5b6472;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+t.last+'</span></span>'
+'  </button>'; }).join('')
+'</div>'; };

SCREENS.chatThread=function(V,P){ return ''
+ '<div style="height:100%;display:flex;flex-direction:column">'
+   '<div style="flex:none;background:rgba(248,249,255,.95);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 11px;display:flex;align-items:center;gap:8px;border-bottom:1px solid rgba(0,29,52,.06);z-index:10">'
+     '<button onclick="back()" style="width:36px;height:36px;border-radius:11px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+     '<span style="width:40px;height:40px;border-radius:50%;background:#1f588e;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-family:\'Manrope\',sans-serif;flex-shrink:0">น</span>'
+     '<span style="flex:1;min-width:0"><span style="display:block;font-size:15px;font-weight:700;color:#001d34">สำนักงานนิติบุคคล</span><span style="display:flex;align-items:center;gap:5px;font-size:11.5px;color:#047857"><span style="width:7px;height:7px;border-radius:50%;background:#047857"></span>ออนไลน์</span></span>'
+   '</div>'
+   '<div id="chatscroll" class="noscroll" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#eef2f9">'
+     '<div style="text-align:center;font-size:11px;color:#8a94a6;margin-bottom:4px">วันนี้</div>'
+     V.chat.map(function(m){ return ''
+     '<div style="display:flex;justify-content:'+m.align+'">'
+       '<div style="max-width:80%;background:'+m.bg+';color:'+m.fg+';border:'+m.bd+';border-radius:'+m.radius+';padding:10px 13px;font-size:13.5px;line-height:1.5;box-shadow:0 1px 2px rgba(0,29,52,.06)">'+m.text+'<span style="display:block;font-size:9.5px;opacity:.65;margin-top:4px;text-align:right">'+m.time+'</span></div>'
+     '</div>';
     }).join('')
+   '</div>'
+   '<div style="flex:none;padding:10px 12px 20px;background:#fff;border-top:1px solid rgba(0,29,52,.07);display:flex;align-items:center;gap:9px">'
+     '<input id="chatinput" onkeydown="onChatKey(event)" placeholder="พิมพ์ข้อความ..." style="flex:1;background:#eef1f6;border:0;border-radius:999px;padding:12px 16px;font-family:\'Inter\',\'Noto Sans Thai\',sans-serif;font-size:13.5px;outline:none;color:#001d34">'
+     '<button onclick="sendMsg()" style="width:44px;height:44px;border-radius:50%;border:0;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4.5 11.5 20 4l-7 16-2.8-6.6L4.5 11.5Z" stroke-linejoin="round"></path></svg></button>'
+   '</div>'
+ '</div>'; };

SCREENS.notifications=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">การแจ้งเตือน</span>'
+'  </div>'
+'  <div style="padding:16px">'
+     V.notifsList.map(function(n){ return ''
+'    <button onclick="'+n.go+'" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:flex-start;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px">'
+'      <span style="width:42px;height:42px;border-radius:12px;background:'+n.bg+';color:'+n.fg+';display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+n.iconPath+'"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:13.5px;font-weight:700;color:#001d34">'+n.title+'</span><span style="display:block;font-size:12px;color:#5b6472;margin-top:2px;line-height:1.45">'+n.body+'</span><span style="display:block;font-size:11px;color:#8a94a6;margin-top:4px">'+n.time+'</span></span>'
+'    </button>'; }).join('')
+'  </div>'
+'</div>'; };

SCREENS.profile=function(V,P){ return ''
+'<div style="animation:fadeUp .35s ease both;padding-bottom:104px">'
+'  <div style="background:linear-gradient(135deg,#1f588e,#3d71a8);padding:62px 20px 20px;color:#fff">'
+'    <div style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:800;font-size:22px">โปรไฟล์</div>'
+'  </div>'
+'  <div style="padding:0 15px;margin-top:-2px">'
+'    <button onclick="go(\'personalInfo\')" style="width:100%;text-align:left;background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:18px;padding:16px;display:flex;align-items:center;gap:14px;cursor:pointer;box-shadow:0 8px 24px -12px rgba(0,29,52,.22);margin-top:-42px;position:relative">'
+'      <span style="width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:24px;font-family:\'Manrope\',sans-serif;flex-shrink:0;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,29,52,.2)">ณ</span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:16px;font-weight:800;font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;color:#001d34">ณิชา วัฒนโสภณ</span><span style="display:block;font-size:12.5px;color:#8a94a6;margin-top:2px">ห้อง A-1204 · ผู้เช่าหลัก</span></span>'
+'      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
+'    </button>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px 4px">บัญชีและห้องพัก</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      <button onclick="go(\'personalInfo\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.6"></circle><path d="M5.5 20a6.5 6.5 0 0 1 13 0" stroke-linecap="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">ข้อมูลส่วนตัว</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'      <button onclick="go(\'roommates\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.2 20a6 6 0 0 1 11.6 0M16.5 5.4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">ผู้อยู่ร่วม</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'      <button onclick="go(\'lease\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 3h7l4 4v14H7Z" stroke-linejoin="round"></path><path d="M14 3v4h4" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">สัญญาและเอกสาร</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px 4px">การชำระเงิน</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      <button onclick="go(\'paymentMethods\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="18" height="12" rx="2.4"></rect><path d="M3 10h18M6.5 14h4" stroke-linecap="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">วิธีการชำระเงิน</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'      <button onclick="go(\'autopaySetup\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8M20 3.5v4.5h-4.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16M4 20.5V16h4.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">ตัดเงินอัตโนมัติ</span><span style="font-size:12px;color:#047857;font-weight:700;margin-right:4px">เปิด</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'      <button onclick="go(\'history\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">ประวัติการชำระเงิน</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px 4px">การตั้งค่า</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      <button onclick="go(\'notifPrefs\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9a6 6 0 1 1 12 0c0 4.5 1.8 5.6 1.8 5.6H4.2S6 13.5 6 9ZM10 20a2 2 0 0 0 4 0" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">การแจ้งเตือน</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'      <button onclick="go(\'help\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9.5a2.5 2.5 0 0 1 4 2c0 1.6-2.5 2-2.5 3.5M12 17.5v.01" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">ความช่วยเหลือ</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    </div>'
+'    <button style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;padding:16px;margin-top:16px;color:#ba1a1a;font-weight:700;font-size:14px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h9" stroke-linecap="round" stroke-linejoin="round"></path></svg>ออกจากระบบ</button>'
+'    <div style="text-align:center;font-size:11px;color:#b8c0cf;margin-top:6px">อยู่ดี เวอร์ชัน 2.4.0</div>'
+'  </div>'
+'</div>'; };

SCREENS.roommates=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+pushHeader('ผู้อยู่ร่วม')
+'  <div style="padding:16px">'
+V.roommates.map(function(r){ return ''
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;padding:14px;display:flex;align-items:center;gap:13px;margin-bottom:10px;box-shadow:0 1px 2px rgba(0,29,52,.04)">'
+'      <span style="width:46px;height:46px;border-radius:50%;background:'+r.bg+';color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;font-family:\'Manrope\',sans-serif;flex-shrink:0">'+r.initial+'</span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:14.5px;font-weight:700;color:#001d34">'+r.name+'</span><span style="display:block;font-size:12px;color:#8a94a6;margin-top:2px">'+r.role+'</span></span>'
+'    </div>'; }).join('')
+'    <button style="width:100%;border:1.6px dashed rgba(31,88,142,.4);background:#eef4ff;color:#1f588e;border-radius:16px;padding:14px;font-weight:700;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14" stroke-linecap="round"></path></svg>เพิ่มผู้อยู่ร่วม</button>'
+'  </div>'
+'</div>'; };

SCREENS.notifPrefs=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">การแจ้งเตือน</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+      V.notifPrefs.map(function(p){ return ''
+'      <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)">'
+'        <span style="font-size:13.5px;font-weight:500;color:#001d34">'+p.label+'</span>'
+'        <button onclick="toggleNotif(\''+p.k+'\')" style="width:48px;height:28px;border-radius:999px;border:0;cursor:pointer;padding:0;background:'+p.swBg+';position:relative;transition:background .2s;flex-shrink:0"><span style="position:absolute;top:3px;left:0;transform:translateX('+p.swX+');width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s"></span></button>'
+'      </div>'; }).join('')
+'    </div>'
+'  </div>'
+'</div>'; };

SCREENS.paymentMethods=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">วิธีการชำระเงิน</span>'
+'  </div>'
+'  <div style="padding:16px">'
+     V.payMethods.map(function(m){return '<button onclick="selectPay(\''+m.id+'\')" style="width:100%;text-align:left;background:#fff;border:'+m.ringW+' solid '+m.ring+';border-radius:16px;padding:15px;display:flex;align-items:center;gap:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,29,52,.04);margin-bottom:10px">'
+'      <span style="width:44px;height:44px;border-radius:12px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+m.iconPath+'"></path></svg></span>'
+'      <span style="flex:1;min-width:0"><span style="display:block;font-size:14px;font-weight:700;color:#001d34">'+m.label+'</span><span style="display:block;font-size:12px;color:#8a94a6;margin-top:1px">'+m.detail+'</span></span>'
+'      <span style="width:22px;height:22px;border-radius:50%;border:2px solid '+m.ring+';display:flex;align-items:center;justify-content:center;flex-shrink:0;color:'+m.tick+'"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M5 12.5l4.2 4.2L19 7" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
+'    </button>';}).join('')
+'    <button style="width:100%;border:1.6px dashed rgba(31,88,142,.4);background:#eef4ff;color:#1f588e;border-radius:16px;padding:14px;font-weight:700;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14" stroke-linecap="round"></path></svg>เพิ่มวิธีการชำระเงิน</button>'
+'  </div>'
+'</div>'; };

SCREENS.personalInfo = function(V, P){ return '<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'+
  '<div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'+
    '<button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'+
    '<span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">ข้อมูลส่วนตัว</span>'+
  '</div>'+
  '<div style="padding:16px">'+
    '<div style="display:flex;flex-direction:column;align-items:center;margin-bottom:8px">'+
      '<span style="width:76px;height:76px;border-radius:50%;background:linear-gradient(135deg,#1f588e,#3d71a8);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:32px;font-family:\'Manrope\',sans-serif">ณ</span>'+
      '<button style="background:none;border:0;color:#1f588e;font-weight:600;font-size:13px;cursor:pointer;margin-top:10px">เปลี่ยนรูปโปรไฟล์</button>'+
    '</div>'+
    '<div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:12.5px;color:#8a94a6">ชื่อ-นามสกุล</span><span style="font-size:13.5px;font-weight:600;color:#001d34">ณิชา วัฒนโสภณ</span></div>'+
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:12.5px;color:#8a94a6">เบอร์โทรศัพท์</span><span style="font-size:13.5px;font-weight:600;color:#001d34">081-234-5689</span></div>'+
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:12.5px;color:#8a94a6">อีเมล</span><span style="font-size:13.5px;font-weight:600;color:#001d34">nicha.w@email.com</span></div>'+
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:12.5px;color:#8a94a6">ห้องพัก</span><span style="font-size:13.5px;font-weight:600;color:#001d34">A-1204 · อาคาร A</span></div>'+
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:15px 16px"><span style="font-size:12.5px;color:#8a94a6">เลขบัตรประชาชน</span><span style="font-size:13.5px;font-weight:600;color:#001d34">1-2345-•••••-42-1</span></div>'+
    '</div>'+
    '<button style="width:100%;border:0;cursor:pointer;background:#daeaff;color:#1f588e;font-weight:700;font-size:14.5px;padding:14px;border-radius:16px;margin-top:16px;display:flex;align-items:center;justify-content:center;gap:8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M15 5l4 4L8 20H4v-4L15 5Z" stroke-linejoin="round"></path></svg>แก้ไขข้อมูล</button>'+
  '</div>'+
'</div>'; };

SCREENS.help=function(V,P){ return ''
+'<div style="animation:fadeUp .3s ease both;padding-bottom:24px">'
+'  <div style="position:sticky;top:0;z-index:20;background:rgba(248,249,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:58px 12px 12px;display:flex;align-items:center;gap:4px;border-bottom:1px solid rgba(0,29,52,.06)">'
+'    <button onclick="back()" style="width:38px;height:38px;border-radius:12px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#001d34"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'    <span style="font-family:\'Manrope\',\'Noto Sans Thai\',sans-serif;font-weight:700;font-size:18px">ความช่วยเหลือ</span>'
+'  </div>'
+'  <div style="padding:16px">'
+'    <div style="background:linear-gradient(135deg,#ba1a1a,#d64545);border-radius:18px;padding:16px 18px;color:#fff;display:flex;align-items:center;gap:14px;box-shadow:0 12px 30px -12px rgba(186,26,26,.5)">'
+'      <span style="width:46px;height:46px;border-radius:13px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 5a2 2 0 0 1 2-2h2.6a1 1 0 0 1 1 .8l1 4a1 1 0 0 1-.3.9L7.8 10.5a12 12 0 0 0 5.7 5.7l1.7-1.5a1 1 0 0 1 1-.3l4 1a1 1 0 0 1 .8 1V19a2 2 0 0 1-2 2h-1A16 16 0 0 1 3 6Z" stroke-linejoin="round"></path></svg></span>'
+'      <div style="flex:1"><div style="font-size:15px;font-weight:700">เหตุฉุกเฉิน 24 ชม.</div><div style="font-size:12px;opacity:.9;margin-top:2px">รปภ. · 02-123-4599</div></div>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px 4px">ติดต่อเรา</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      <button onclick="go(\'messages\')" style="width:100%;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5.6h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9.6L5.5 19.4v-3.8H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" stroke-linejoin="round"></path></svg></span><span style="flex:1;text-align:left;font-size:14px;font-weight:600;color:#001d34">แชทกับนิติบุคคล</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c7d1" stroke-width="2.2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>'
+'      <div style="display:flex;align-items:center;gap:13px;padding:14px 15px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5a2 2 0 0 1 2-2h2.6a1 1 0 0 1 1 .8l1 4a1 1 0 0 1-.3.9L7.8 10.5a12 12 0 0 0 5.7 5.7l1.7-1.5a1 1 0 0 1 1-.3l4 1a1 1 0 0 1 .8 1V19a2 2 0 0 1-2 2h-1A16 16 0 0 1 3 6Z" stroke-linejoin="round"></path></svg></span><span style="flex:1;font-size:14px;font-weight:600;color:#001d34">โทรสำนักงาน</span><span style="font-size:12.5px;color:#8a94a6">02-123-4567</span></div>'
+'      <div style="display:flex;align-items:center;gap:13px;padding:14px 15px"><span style="width:36px;height:36px;border-radius:10px;background:#eef4ff;color:#1f588e;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M4 6l8 6 8-6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="flex:1;font-size:14px;font-weight:600;color:#001d34">อีเมล</span><span style="font-size:12.5px;color:#8a94a6">info@theascent.co.th</span></div>'
+'    </div>'
+'    <div style="font-family:\'Manrope\',sans-serif;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b6472;margin:22px 0 10px 4px">คำถามที่พบบ่อย</div>'
+'    <div style="background:#fff;border:1px solid rgba(0,29,52,.06);border-radius:16px;box-shadow:0 1px 2px rgba(0,29,52,.04);overflow:hidden">'
+'      <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:13.5px;color:#001d34">ชำระค่าเช่าล่าช้าได้กี่วัน?</span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8a94a6" stroke-width="2.4"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>'
+'      <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 16px;border-bottom:1px solid rgba(0,29,52,.05)"><span style="font-size:13.5px;color:#001d34">แจ้งซ่อมแล้วช่างเข้าเมื่อไหร่?</span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8a94a6" stroke-width="2.4"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>'
+'      <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 16px"><span style="font-size:13.5px;color:#001d34">ขั้นตอนการต่อสัญญาเช่า</span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8a94a6" stroke-width="2.4"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>'
+'    </div>'
+'  </div>'
+'</div>'; };

// ===== end ported screens =====

// Fallback for not-yet-implemented screens (replaced as screens are added)
function fallback(name){ return '<div style="padding:120px 30px;text-align:center;color:#8a94a6">'
  +'<div style="font-family:\'Manrope\',sans-serif;font-size:16px;font-weight:700;color:#42474f">'+name+'</div>'
  +'<div style="margin-top:8px;font-size:13px">หน้านี้กำลังจัดทำ</div>'
  +'<button onclick="back()" style="margin-top:20px;background:#daeaff;color:#1f588e;border:0;border-radius:12px;padding:10px 20px;font-weight:700;cursor:pointer">ย้อนกลับ</button></div>'; }

// ---------- bottom tab bar ----------
function renderTabBar(V){
  var el=document.getElementById('tabbar');
  if(!V.showTabBar){ el.innerHTML=''; return; }
  el.innerHTML='<div style="position:absolute;left:0;right:0;bottom:0;height:86px;background:rgba(255,255,255,.88);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-top:1px solid rgba(0,29,52,.06);border-radius:26px 26px 0 0;display:flex;align-items:flex-start;justify-content:space-around;padding:0 4px;z-index:25">'
  + V.tabs.map(function(t){return '<button onclick="tab(\''+t.key+'\')" style="flex:1;background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0 2px;cursor:pointer;color:'+t.color+'"><span style="width:30px;height:3px;border-radius:0 0 3px 3px;background:'+t.dot+'"></span><span style="margin-top:6px"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+t.sw+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+t.iconPath+'"></path>'+(t.iconPath2?'<path d="'+t.iconPath2+'"></path>':'')+'</svg></span><span style="font-size:10.5px;font-weight:'+t.weight+';letter-spacing:.01em">'+t.label+'</span></button>';}).join('')
  +'</div>';
}

// ---------- render ----------
function render(){
  var V=computeVals();
  window.V=V;
  var fn=SCREENS[STATE.screen];
  var html = fn ? fn(V, STATE.params||{}) : fallback(STATE.screen);
  document.getElementById('appscroll').innerHTML=html;
  document.getElementById('statusbar').style.color=V.statusColor;
  renderTabBar(V);
}

// Scale the phone frame down to fit smaller desktop viewports (never up). Mobile (<=440px) uses full-screen mode via CSS.
function fitPhone(){
  var ph=document.querySelector('.phone');
  if(!ph) return;
  if(window.innerWidth<=440){ ph.style.transform=''; return; }
  var s=Math.min(1, (window.innerHeight-32)/840, (window.innerWidth-20)/420);
  ph.style.transformOrigin='center center';
  ph.style.transform = s<1 ? 'scale('+s+')' : '';
}
window.addEventListener('resize', fitPhone);

function boot(){ try{ render(); fitPhone(); }catch(e){ var el=document.getElementById('appscroll'); if(el){ el.innerHTML='<pre id="booterr" style="padding:70px 14px 14px;margin:0;font-size:11px;color:#b00020;white-space:pre-wrap;font-family:monospace">'+String(e&&e.stack||e)+'</pre>'; } } }
document.addEventListener('DOMContentLoaded', boot);
boot();
