const sidebar=document.querySelector("#sidebar");
const menu=document.querySelector("#mobile-menu");
const modal=document.querySelector("#modal-backdrop");
menu?.addEventListener("click",()=>{const open=sidebar.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".side-nav button").forEach(button=>button.addEventListener("click",()=>{document.querySelector(".side-nav .active")?.classList.remove("active");button.classList.add("active");}));
function setModal(open){modal.hidden=!open;if(open)modal.querySelector("input")?.focus();}
document.querySelector("#add-opportunity")?.addEventListener("click",()=>setModal(true));
document.querySelector("#close-modal")?.addEventListener("click",()=>setModal(false));
document.querySelector("#cancel-modal")?.addEventListener("click",()=>setModal(false));
modal?.addEventListener("click",event=>{if(event.target===modal)setModal(false)});
document.addEventListener("keydown",event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();document.querySelector("#global-search")?.focus()}if(event.key==="Escape")setModal(false)});
function filterRows(query){const value=query.trim().toLowerCase();let shown=0;document.querySelectorAll("#opportunities-body tr").forEach(row=>{const match=!value||(row.dataset.search||"").includes(value)||row.textContent.toLowerCase().includes(value);row.hidden=!match;if(match)shown++});const count=document.querySelector("#table-count");if(count)count.textContent=value?`Showing ${shown} matching opportunities`:"Showing 4 of 30 opportunities";}
document.querySelector("#table-search")?.addEventListener("input",event=>filterRows(event.target.value));
document.querySelector("#global-search")?.addEventListener("input",event=>filterRows(event.target.value));

document.querySelector("#opportunity-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const account=String(data.get("account"));
  const opportunity=String(data.get("opportunity"));
  const stage=String(data.get("stage"));
  const value=Number(data.get("value")||0);
  const stageClass=stage.toLowerCase();
  const initials=account.split(/\s+/).slice(0,2).map(word=>word[0]).join("").toUpperCase();
  const row=document.createElement("tr");
  row.dataset.search=`${account} ${opportunity}`.toLowerCase();
  function cell(){return document.createElement("td")}
  function strong(text){const element=document.createElement("strong");element.textContent=text;return element}
  function small(text){const element=document.createElement("small");element.textContent=text;return element}

  const accountCell=cell();
  const accountWrap=document.createElement("div");accountWrap.className="account";
  const logo=document.createElement("span");logo.className="vra";logo.textContent=initials;
  const accountText=document.createElement("div");accountText.append(strong(account),small("New account"));
  accountWrap.append(logo,accountText);accountCell.append(accountWrap);row.append(accountCell);

  const opportunityCell=cell();opportunityCell.textContent=opportunity;row.append(opportunityCell);

  const stageCell=cell();
  const stageLabel=document.createElement("span");stageLabel.className=`stage ${stageClass}`;stageLabel.textContent=stage;
  stageCell.append(stageLabel);row.append(stageCell);

  const valueCell=cell();valueCell.append(strong(`GH₵ ${value.toLocaleString()}`));row.append(valueCell);

  const probabilityCell=cell();
  const probability=document.createElement("div");probability.className="probability";
  const track=document.createElement("span");const fill=document.createElement("i");fill.style.width="50%";track.append(fill);
  const percent=document.createElement("b");percent.textContent="50%";probability.append(track,percent);probabilityCell.append(probability);row.append(probabilityCell);

  const nextCell=cell();
  const next=document.createElement("div");next.className="next";
  next.append(strong("Not scheduled"),small("Add next action"));nextCell.append(next);row.append(nextCell);

  const menuCell=cell();
  const menuButton=document.createElement("button");menuButton.className="row-menu";menuButton.type="button";menuButton.textContent="•••";
  menuCell.append(menuButton);row.append(menuCell);

  document.querySelector("#opportunities-body").prepend(row);
  event.currentTarget.reset();
  modal.hidden=true;
  filterRows(document.querySelector("#table-search")?.value||"");
});
