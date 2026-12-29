const START = new Date(2027,0,1,12,0,0);
const END = new Date(2027,3,10,12,0,0);
const HABITS = [
  "30 minutes of prayer","KJV Bible reading","Scripture journaling",
  "Healthy breakfast, lunch & dinner","Workout or planned recovery",
  "Stay within grocery budget","No unnecessary spending","Evening reflection & prayer"
];
const KEY = "discipline.pwa.data.v1";
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const fresh = () => ({completed:{},faith:{},growth:{},expenses:[]});
let data = load();
function load(){try{return {...fresh(),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return fresh()}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render();}

function dayNumber(){
  const now = new Date(); now.setHours(12,0,0,0);
  const start = new Date(START); start.setHours(12,0,0,0);
  const diff = Math.floor((now-start)/86400000)+1;
  return Math.max(0,Math.min(100,diff));
}
function weekStart(d=new Date()){
  const x=new Date(d); x.setHours(0,0,0,0);
  const day=(x.getDay()+6)%7; x.setDate(x.getDate()-day); return x;
}
function currentWeekExpenses(){
  const start=weekStart();
  return data.expenses.filter(e=>new Date(e.date)>=start).reduce((s,e)=>s+Number(e.amount),0);
}
function money(n){return "$"+Number(n).toFixed(2)}
function render(){
  const n=dayNumber();
  document.getElementById("todayDate").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  document.getElementById("dayLabel").textContent=n===0?"Challenge begins Jan 1, 2027":n===100?"Challenge complete":`Day ${n} of your journey`;
  document.getElementById("dayNumber").innerHTML=n===0?'Starts Jan 1 <small>of 100</small>':`Day ${n} <small>of 100</small>`;
  document.getElementById("percent").textContent=n+"%";
  document.getElementById("progressFill").style.width=n+"%";
  const marked=data.completed[todayKey()]||[];
  document.getElementById("habitCount").textContent=`${marked.length} / 8`;
  document.getElementById("habitList").innerHTML=HABITS.map((h,i)=>`<button class="habit ${marked.includes(i)?"done":""}" data-habit="${i}"><span class="check">${marked.includes(i)?"✓":""}</span><span class="habit-text">${h}</span>${marked.includes(i)?'<span class="tick">DONE</span>':""}</button>`).join("");
  document.querySelectorAll("[data-habit]").forEach(b=>b.addEventListener("click",()=>toggleHabit(Number(b.dataset.habit))));
  const f=data.faith[todayKey()]||{};
  ["scripture","gratitude","reflection"].forEach(id=>{const el=document.getElementById(id);if(document.activeElement!==el)el.value=f[id]||""});
  const g=data.growth[todayKey()]||{};
  ["workout","mealPrep","personalGrowth"].forEach(id=>{const el=document.getElementById(id);if(document.activeElement!==el)el.value=g[id]||""});
  const spent=currentWeekExpenses();
  document.getElementById("spent").textContent=money(spent);
  document.getElementById("remaining").textContent=money(Math.max(0,100-spent))+" remaining";
  document.getElementById("budgetFill").style.width=Math.min(100,spent)+"%";
  const ws=weekStart(); document.getElementById("weekRange").textContent=ws.toLocaleDateString(undefined,{month:"short",day:"numeric"})+" · WEEK";
  const expenses=[...data.expenses].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,12);
  document.getElementById("expenseList").innerHTML=expenses.length?expenses.map(e=>`<div class="expense"><div>${escapeHTML(e.title)}<small>${escapeHTML(e.category)} · ${new Date(e.date).toLocaleDateString()}</small></div><b>${money(e.amount)}</b></div>`).join(""):'<div class="empty">No purchases recorded yet.</div>';
}
function toggleHabit(i){const k=todayKey();const a=data.completed[k]||[];data.completed[k]=a.includes(i)?a.filter(x=>x!==i):[...a,i];save()}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100)}

document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===tab));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${tab.dataset.tab}`));
}));
document.getElementById("saveFaith").addEventListener("click",()=>{
  data.faith[todayKey()]={scripture:scripture.value,gratitude:gratitude.value,reflection:reflection.value};
  localStorage.setItem(KEY,JSON.stringify(data));document.getElementById("faithSaved").textContent="Saved on this device.";toast("Journal saved");
});
document.getElementById("saveGrowth").addEventListener("click",()=>{
  data.growth[todayKey()]={workout:workout.value,mealPrep:mealPrep.value,personalGrowth:personalGrowth.value};
  localStorage.setItem(KEY,JSON.stringify(data));document.getElementById("growthSaved").textContent="Saved on this device.";toast("Growth notes saved");
});
document.getElementById("addExpense").addEventListener("click",()=>{
  const title=expenseTitle.value.trim(),amount=Number(expenseAmount.value);
  if(!title||!Number.isFinite(amount)||amount<=0){toast("Enter a purchase and valid amount");return}
  data.expenses.push({title,amount,category:expenseCategory.value,date:new Date().toISOString()});
  expenseTitle.value="";expenseAmount.value="";save();toast("Purchase added");
});
function exportBackup(){
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="100-days-discipline-backup.json";a.click();URL.revokeObjectURL(url);toast("Backup exported");
}
document.getElementById("exportBtn").addEventListener("click",exportBackup);
document.getElementById("backupBtn").addEventListener("click",exportBackup);
document.getElementById("importBtn").addEventListener("click",()=>importFile.click());
document.getElementById("importFile").addEventListener("change",async e=>{
  const file=e.target.files[0];if(!file)return;
  try{const parsed=JSON.parse(await file.text());if(!parsed||typeof parsed!=="object")throw Error();data={...fresh(),...parsed};save();toast("Backup restored")}
  catch{toast("That backup file could not be read")}
  e.target.value="";
});
document.getElementById("resetDayBtn").addEventListener("click",()=>{
  if(confirm("Clear today's eight checkmarks? Your journal and other days will stay saved.")){delete data.completed[todayKey()];save();toast("Today's checkmarks reset")}
});
if("serviceWorker" in navigator && location.protocol!=="file:"){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
render();
