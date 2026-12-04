(() => {
 const search=document.getElementById('archiveSearch');
 const year=document.getElementById('yearFilter');
 const cards=[...document.querySelectorAll('.archive-card')];
 const count=document.getElementById('resultCount');
 const empty=document.getElementById('emptyState');
 if(!search||!year)return;
 function filter(){const q=search.value.trim().toLowerCase();const y=year.value;let shown=0;cards.forEach(card=>{const ok=card.dataset.title.includes(q)&&(y==='all'||card.dataset.year===y);card.hidden=!ok;if(ok)shown++;});count.textContent=`${shown} ${shown===1?'document':'documents'}`;empty.hidden=shown!==0;}
 search.addEventListener('input',filter);year.addEventListener('change',filter);
})();