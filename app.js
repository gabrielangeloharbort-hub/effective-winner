const KEY="personalExpenseTracker.v1";
const categories=["Food","Transportation","School Expenses","Other Expenses"];
const $=id=>document.getElementById(id);
let expenses=load();
$("expenseDate").value=new Date().toISOString().slice(0,10);
function load(){try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(x)?x.filter(e=>e&&typeof e.description==="string"&&categories.includes(e.category)&&Number(e.amount)>0&&typeof e.date==="string"):[]}catch{return []}}
function save(){localStorage.setItem(KEY,JSON.stringify(expenses))}
function peso(n){return new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP"}).format(n)}
function render(){
 const total=expenses.reduce((s,e)=>s+Number(e.amount),0);
 $("grandTotal").textContent=peso(total);
 $("expenseCount").textContent=`${expenses.length} expense${expenses.length===1?"":"s"} recorded`;
 const ids={"Food":"foodTotal","Transportation":"transportTotal","School Expenses":"schoolTotal","Other Expenses":"otherTotal"};
 for(const [cat,id] of Object.entries(ids)) $(""+id).textContent=peso(expenses.filter(e=>e.category===cat).reduce((s,e)=>s+Number(e.amount),0));
 const list=$("expenseList");list.replaceChildren();
 [...expenses].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).forEach(e=>{
  const tr=document.createElement("tr");
  [e.description,e.category,e.date,peso(Number(e.amount))].forEach((v,i)=>{const td=document.createElement("td");td.textContent=v;if(i===3)td.style.fontWeight="bold";tr.append(td)});
  const td=document.createElement("td"),btn=document.createElement("button");btn.textContent="Delete";btn.className="delete";btn.type="button";btn.onclick=()=>removeExpense(e.id);td.append(btn);tr.append(td);list.append(tr);
 });
 $("emptyState").hidden=expenses.length>0;$("expenseTable").hidden=expenses.length===0;$("clearAllButton").hidden=expenses.length===0;
}
$("expenseForm").addEventListener("submit",event=>{
 event.preventDefault();
 const description=$("description").value.trim(),category=$("category").value,amount=Number($("amount").value),date=$("expenseDate").value;
 if(!description||!categories.includes(category)||!Number.isFinite(amount)||amount<=0||!date){$("formMessage").textContent="Please enter valid expense details.";return}
 expenses.push({id:Date.now(),description,category,amount,date});save();render();event.target.reset();$("expenseDate").value=new Date().toISOString().slice(0,10);$("formMessage").textContent="Expense added successfully.";
});
function removeExpense(id){expenses=expenses.filter(e=>e.id!==id);save();render();$("formMessage").textContent="Expense deleted."}
$("clearAllButton").addEventListener("click",()=>{if(expenses.length&&confirm("Delete all recorded expenses? This cannot be undone.")){expenses=[];save();render();$("formMessage").textContent="All expenses cleared."}});
render();
