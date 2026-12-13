(()=>{const $=s=>document.querySelector(s),D=window.JSH||[];
const j=$('#jump');if(j){D.forEach(p=>{const o=document.createElement('option');o.value='proyectos/'+p.id+'.html';o.textContent=p.t+' ('+p.y+')';j.appendChild(o)});
 const go=()=>{if(j.value)location.href=j.value};$('#jumpgo').onclick=go;j.onchange=go}
const n=$('#wkcount');if(n&&window.JSH_WIKI)n.textContent=Object.keys(window.JSH_WIKI).length;
document.querySelectorAll('.tabbed .tabs button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.tabbed .tabs button').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('.tabbed .feed').forEach(f=>f.classList.toggle('on',f.id===b.dataset.t))});
})();
