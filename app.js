'use strict'
const c=casamento, $=s=>document.querySelector(s), demo=!c.api
function el(tag,txt='',cls=''){
  const e=document.createElement(tag)
  e.textContent=txt
  e.className=cls
  return e
}
if(visual.capa)c.capa=visual.capa
for(const p of c.presentes)Object.assign(p,visual.itens[p.id]||{})
if(c.capa)$('.hero').style.background='linear-gradient(#fcfaf4da,#fcfaf49c 56%,#fcfaf410),center/cover url("'+c.capa+'")'
$('#pin').href=c.linkMaps
document.title=c.noivos.join(' & ')
document.querySelectorAll('.logo').forEach(a=>a.textContent=c.noivos.map(n=>n[0]).join(' & '))
$('h1').append(c.noivos[0],el('em',' & '),c.noivos[1])
$('#demo').hidden=!demo
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')&&$('nav').classList.contains('open'))$('#toggle').click()})
const date=new Date(c.data)
const fmt=o=>date.toLocaleString('pt-BR',{timeZone:c.fuso,...o})
$('#data').textContent=fmt({dateStyle:'long'})
$('#quando').textContent=fmt({dateStyle:'full'})+' às '+fmt({timeStyle:'short'})
for(const k of ['cidade','local','endereco']) $('#'+k).textContent=c[k]
$('#traje').textContent='Traje sugerido · '+c.traje
const destino=encodeURIComponent(c.coordenadas||c.endereco)
$('#maps').href='https://www.google.com/maps/dir/?api=1&destination='+destino
$('#waze').href='https://waze.com/ul?'+(c.coordenadas?'ll=':'q=')+destino+'&navigate=yes'
$('iframe').src=c.mapa||'https://www.google.com/maps?q='+destino+'&output=embed'
function tick(){
 const t=Math.floor((date-Date.now())/1000)
 if(t<=0){$('#faltam').textContent='Com carinho, '+document.title;$('#tempo').hidden=true;return}
 $('#tempo').replaceChildren(...[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((v,i)=>{
 const d=el('div',String(v).padStart(2,'0'));d.append(el('small',['Dias','Horas','Minutos','Segundos'][i]));return d}))
}
tick();setInterval(tick,1000)
const modal=$('dialog'), body=$('#conteudo')
function show(title,...nodes){
 $('dialog h3').textContent=title
 body.replaceChildren(...nodes)
 modal.showModal()
}
$('#fechar').onclick=()=>modal.close()
$('#pix').onclick=()=>{
 if(!c.pix||!c.titular)return show('Pix',el('p','A chave ainda não foi cadastrada.'))
 const copy=el('button','Copiar chave','btn'),msg=el('p')
 msg.setAttribute('role','status')
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(c.pix);msg.textContent='Chave copiada!'}
  catch{msg.textContent='Selecione a chave acima e copie manualmente.'}
 }
 show('Presentear via Pix',el('p','Confira o nome no aplicativo do banco antes de enviar o Pix para '+c.titular+'.'),el('strong',c.pix),el('p'),copy,msg)
}
let reserved=[],ready=demo
async function call(data){
 if(demo)return {ok:true,ids:reserved}
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000)
 try{
 const resp=await fetch(c.api+(data?'':'?t='+Date.now()),{signal:abort.signal,...(data?{method:'POST',body:new URLSearchParams(data)}:{})})
 if(!resp.ok)throw Error()
 return await resp.json()
 }finally{clearTimeout(timer)}
}
function loja(p){
 if(!p.loja.startsWith('https://'))return el('small','Link em breve')
 const a=el('a','Ver na loja ↗');a.href=p.loja;a.target='_blank';a.rel='noopener noreferrer';return a
}
function render(){
 $('#lista').replaceChildren(...c.presentes.map((p,i)=>{
  const a=el('article'),foto=el('div','','foto'),taken=reserved.includes(p.id)
  foto.style.backgroundPosition=(i%2*100)+'% '+(Math.floor(i/2)%2*100)+'%'
  if(p.foto)foto.style.background='center/cover url("'+p.foto+'")'
  const b=el('button',taken?'Já reservado':ready?'Reservar presente':'Aguardando lista','outline')
  b.disabled=taken||!ready
  b.onclick=()=>reserve(p)
  a.append(foto,el('h3',p.nome),el('p',p.descricao),el('strong',p.valor.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})),b)
  if(!taken)a.append(loja(p))
  return a
 }))
}
async function refresh(){
 if(demo)return
 $('#status').textContent='Consultando reservas…'
 try{
 const r=await call()
 if(!r.ok||!Array.isArray(r.ids))throw Error()
 reserved=r.ids;ready=true;$('#status').textContent=''
 }catch{
 ready=false
 const b=el('button','Tentar novamente','outline');b.onclick=refresh
 $('#status').replaceChildren('Lista indisponível. ',b)
 }
 render()
}
function reserve(p){
 const f=el('form')
 f.innerHTML='<label>Seu nome<input name="nome" required maxlength="100" pattern=".*\\S.*"></label><button class="btn">Confirmar reserva</button><span role="status"></span>'
 show(p.nome,el('p',demo?'Simulação de reserva.':'A reserva evita compras repetidas. Para cancelar, avise os noivos.'),f)
 f.onsubmit=async e=>{
  e.preventDefault()
  const b=f.querySelector('button'),m=f.querySelector('span')
  b.disabled=true;m.textContent='Reservando…'
  try{
   const r=await call({acao:'reserva',id:p.id,nome:f.nome.value})
   if(!r.ok&&!r.ocupado)throw Error()
   reserved.push(p.id);render()
   f.replaceChildren(el('p',r.ocupado?'Outra pessoa já reservou este item.':demo?'Reserva simulada nesta página.':'Reserva confirmada! A compra é feita separadamente.'))
   if(r.ok)f.append(loja(p))
  }catch{m.textContent='Não foi possível confirmar. Consulte os noivos antes de comprar.';refresh()}
 }
}
render();refresh()
const form=$('#rsvp')
function guests(){
 const no=form.vai.value!=='Sim'
 $('#acomp').hidden=no;form.acompanhantes.disabled=no
 if(no)form.acompanhantes.value=''
}
form.onchange=guests;guests()
form.onsubmit=async e=>{
 e.preventDefault()
 const b=form.querySelector('button'),m=form.querySelector('[role=status]')
 b.disabled=true;m.textContent='Enviando…'
 try{
 const r=await call({acao:'rsvp',...Object.fromEntries(new FormData(form))})
 if(!r.ok)throw Error()
 form.reset();guests()
 m.textContent=demo?'Resposta simulada. Nenhum dado foi enviado.':'Obrigado! Sua resposta foi registrada.'
 }catch{m.textContent='Não foi possível confirmar o envio. Confira com os noivos antes de reenviar.'}
 finally{b.disabled=false}
}
