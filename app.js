(function(){
var S = window.STORE, INV = window.INVENTORY || [];
var $ = function(s,r){return (r||document).querySelector(s)}, $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---- fill store details from config ---- */
document.title = S.name + " | Rare Bourbon in Springfield, KY (Demo)";
$$("[data-store-name]").forEach(function(e){e.textContent=S.name});
$$("[data-call]").forEach(function(e){e.href="tel:"+S.phoneTel});
$$("[data-phone]").forEach(function(e){e.textContent=S.phoneDisplay});
$$("[data-address]").forEach(function(e){e.textContent=S.address});
$$("[data-directions]").forEach(function(e){e.href="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(S.address)});
$$("[data-rating]").forEach(function(e){e.textContent=S.rating});
$$("[data-reviews]").forEach(function(e){e.textContent=S.reviews});
$$("[data-fb]").forEach(function(e){e.href=S.facebook});
$("#map").src = "https://www.google.com/maps?q="+encodeURIComponent(S.address)+"&output=embed";
if(S.logo){ $$("[data-logo]").forEach(function(e){e.innerHTML='<img alt="'+S.name+' logo" src="'+S.logo+'">'; e.classList.add("has-logo");}); }
else { var ini = S.name.split(/\s+/).map(function(w){return w[0]}).slice(0,2).join(""); $$("[data-logo]").forEach(function(e){e.textContent=ini}); }

/* ---- hours ---- */
var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function fmt(h){ if(h===24||h===0) return "12 AM"; if(h===12) return "12 PM"; return (h>12? h-12 : h)+(h>=12?" PM":" AM"); }
function nowET(){ var p=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",hour12:false}).formatToParts(new Date()); var o={}; p.forEach(function(x){o[x.type]=x.value}); return {day:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday), hour:parseInt(o.hour,10)%24}; }
var n = nowET(), th = S.hours[n.day];
$("#today-hours").textContent = (n.hour>=th[0] && n.hour<th[1] ? "Open now" : "Closed now") + " \u00b7 " + fmt(th[0]) + " to " + fmt(th[1]);
$("#hours-table").innerHTML = DAYS.map(function(d,i){ var h=S.hours[i]; return '<tr class="'+(i===n.day?'today':'')+'"><td>'+d+'</td><td>'+fmt(h[0])+' - '+fmt(h[1])+'</td></tr>'; }).join("");

/* ---- age gate ---- */
var gate=$("#agegate");
try{ if(localStorage.getItem("ageOk21")!=="1"){ gate.hidden=false; document.body.classList.add("locked"); } }catch(e){ gate.hidden=false; document.body.classList.add("locked"); }
$("#age-yes").onclick=function(){ try{localStorage.setItem("ageOk21","1")}catch(e){} gate.hidden=true; document.body.classList.remove("locked"); };
$("#age-no").onclick=function(){ $("#age-denied").hidden=false; };

/* ---- inventory ----
   FUTURE: replace this with a fetch() of the published Google Sheet CSV (see inventory.js header). */
function loadInventory(){ return INV; }

function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]}); }
var ICON={"Bourbon & Whiskey":"\ud83e\udd43","Tequila":"\ud83c\udf35","Vodka":"\u2744\ufe0f","Rum":"\ud83c\udfdd\ufe0f","Gin":"\ud83c\udf3f","Wine":"\ud83c\udf77","Other":"\ud83e\udd43"};
function cardHTML(b, showRare){
  var pic = b.image ? '<img src="'+esc(b.image)+'" alt="'+esc(b.name)+' bottle" loading="lazy" onerror="this.parentNode.innerHTML=window.__tc(this.alt)">'
                    : textCard(b);
  return '<article class="card'+(b.in_stock?'':' sold')+'">'+(b.rare?'<span class="tag">Rare</span>':'')+
    '<div class="pic">'+pic+'</div>'+(b.in_stock?'':'<div class="sold-flag">Sold out</div>')+
    '<div class="nm">'+esc(b.name)+'</div></article>';
}
function textCard(b){ return '<div class="textcard"><span class="ico">'+(ICON[b.category]||"")+'</span><span class="tn">'+esc(b.name)+'</span><span class="tc">'+esc(b.subcategory||b.category)+'</span></div>'; }
window.__tc=function(alt){ return '<div class="textcard"><span class="tn">'+esc(alt.replace(/ bottle$/,""))+'</span></div>'; };

var ORDER=["Bourbon & Whiskey","Tequila","Vodka","Rum","Gin","Wine","Other"];
var TITLES={"Bourbon & Whiskey":"Bourbon & Whiskey","Tequila":"Tequila","Vodka":"Vodka","Rum":"Rum","Gin":"Gin","Wine":"Wine","Other":"Liqueurs, Moonshine & More"};
var SUBS=[["all","All"],["bourbon","Bourbon"],["rye","Rye"],["flavored","Flavored & Blended"]];
var state={q:"",sub:"all"};
var data=loadInventory();

function renderRare(){
  var r=data.filter(function(b){return b.rare});
  $("#rare-grid").innerHTML=r.map(function(b){return cardHTML(b)}).join("");
}
function renderSections(){
  var q=state.q.trim().toLowerCase(), html="", total=0;
  ORDER.forEach(function(cat){
    var items=data.filter(function(b){
      if(b.category!==cat) return false;
      if(cat==="Bourbon & Whiskey" && state.sub!=="all" && b.subcategory!==state.sub) return false;
      return !q || b.name.toLowerCase().indexOf(q)>-1 || (b.subcategory||"").indexOf(q)>-1;
    });
    if(!items.length) return;
    total+=items.length;
    var id="sec-"+cat.split(/\W/)[0].toLowerCase();
    html+='<section class="bsec" id="'+id+'"><h3>'+TITLES[cat]+' <small>'+items.length+' shown</small></h3>';
    if(cat==="Bourbon & Whiskey"){
      html+='<div class="subchips">'+SUBS.map(function(s){return '<button type="button" class="chip'+(state.sub===s[0]?' on':'')+'" data-sub="'+s[0]+'">'+s[1]+'</button>'}).join("")+'</div>';
    }
    html+='<div class="grid">'+items.map(function(b){return cardHTML(b)}).join("")+'</div></section>';
  });
  $("#sections").innerHTML=html;
  $("#none").hidden = total>0;
  $$(".subchips .chip").forEach(function(c){ c.onclick=function(){ state.sub=c.getAttribute("data-sub"); renderSections(); }; });
}
function renderChips(){
  var cats=ORDER.filter(function(c){return data.some(function(b){return b.category===c})});
  $("#chips").innerHTML=cats.map(function(c){var id="sec-"+c.split(/\W/)[0].toLowerCase(); return '<button type="button" class="chip" data-go="'+id+'">'+(c==="Other"?"More":c.split(" ")[0])+'</button>'}).join("");
  $$("#chips .chip").forEach(function(c){ c.onclick=function(){ var t=document.getElementById(c.getAttribute("data-go")); if(t) t.scrollIntoView({behavior:"smooth",block:"start"}); }; });
}
$("#q").addEventListener("input",function(e){ state.q=e.target.value; renderSections(); });
renderRare(); renderChips(); renderSections();

})();
