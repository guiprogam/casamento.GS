'use strict'
const c=casamento, $=s=>document.querySelector(s)
function el(tag,txt='',cls=''){
  const e=document.createElement(tag)
  e.textContent=txt
  e.className=cls
  return e
}
const token=new URLSearchParams(location.hash.slice(1)).get('convite')
async function call(data){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000)
 try{
 const resp=await fetch(c.api,{signal:abort.signal,method:'POST',body:new URLSearchParams({...data,token}),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
 if(!resp.ok)throw Error()
 const r=await resp.json()
 if(r.negado){$('#convite').hidden=true;$('#gate').hidden=false;$('#gate p').textContent='Convite inválido ou desativado. Fale com os noivos.';throw Error()}
 if(!r.ok&&!r.ocupado)throw Error()
 return r
 }finally{clearTimeout(timer)}
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#convite='))location.reload()})
async function abrir(){
 if(!token||!/^[a-f0-9]{64}$/.test(token))return
 $('#gate p').textContent='Abrindo seu convite…'
 if(!c.api){$('#gate p').textContent='Convite em configuração.';return}
 try{
 const r=await call({acao:'abrir'})
 Object.assign(c,r.info)
 iniciar(r)
 $('#gate').hidden=true;$('#convite').hidden=false
 }catch{if($('#gate p').textContent.startsWith('Abrindo')){$('#gate p').textContent='Não foi possível abrir o convite.';$('#gate button').hidden=false}}
}
abrir()
function iniciar(inicial){
 document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a){e.preventDefault();$(a.getAttribute('href'))?.scrollIntoView()}
 })
if(visual.capa)c.capa=visual.capa
for(const p of c.presentes)Object.assign(p,visual.itens[p.id]||{})
if(c.capa)$('#convite .hero').style.background='linear-gradient(#fcfaf4da,#fcfaf49c 56%,#fcfaf410),center/cover url("'+c.capa+'")'

document.title=c.noivos.join(' & ')
document.querySelectorAll('.logo').forEach(a=>a.textContent=c.noivos.map(n=>n[0]).join(' & '))
$('h1').append(c.noivos[0],el('em',' & '),c.noivos[1])

$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')&&$('nav').classList.contains('open'))$('#toggle').click()})
const date=new Date(c.data)
const fmt=o=>date.toLocaleString('pt-BR',{timeZone:c.fuso,...o})
$('#data').textContent=fmt({dateStyle:'long'})
$('#quando').textContent=fmt({dateStyle:'full'})+' às '+fmt({timeStyle:'short'})
$('#traje').textContent='Traje sugerido · '+c.traje
function atualizar(r){
 $('#situacao').textContent='Resposta atual: '+r.estado
 const l=r.destino
 $('.grid').hidden=$('details').hidden=!l
 $('#bloqueio').hidden=!!l
 $('#cidade').textContent=l?l.cidade:''
 for(const k of ['local','endereco'])$('#'+k).textContent=l?l[k]:''
 $('ol').replaceChildren(...(l?l.passos:[]).map(t=>el('li',t)))
 if(!l){
 $('iframe').removeAttribute('src')
 for(const k of ['pin','maps','waze'])$('#'+k).removeAttribute('href')
 return
 }
 $('#pin').href=l.linkMaps
const destino=encodeURIComponent(l.coordenadas||l.endereco)
$('#maps').href='https://www.google.com/maps/dir/?api=1&destination='+destino
$('#waze').href='https://waze.com/ul?'+(l.coordenadas?'ll=':'q=')+destino+'&navigate=yes'
$('iframe').src=l.mapa||'https://www.google.com/maps?q='+destino+'&output=embed'
}
atualizar(inicial)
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
let reserved=inicial.ids,ready=true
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

 $('#status').textContent='Consultando reservas…'
 try{
 const r=await call({acao:'abrir'})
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
 show(p.nome,el('p','A reserva evita compras repetidas. Para cancelar, avise os noivos.'),f)
 f.onsubmit=async e=>{
  e.preventDefault()
  const b=f.querySelector('button'),m=f.querySelector('span')
  b.disabled=true;m.textContent='Reservando…'
  try{
   const r=await call({acao:'reserva',id:p.id,nome:f.nome.value})
   if(!r.ok&&!r.ocupado)throw Error()
   reserved.push(p.id);render()
   f.replaceChildren(el('p',r.ocupado?'Outra pessoa já reservou este item.':'Reserva confirmada! A compra é feita separadamente.'))
   if(r.ok)f.append(loja(p))
  }catch{m.textContent='Não foi possível confirmar. Consulte os noivos antes de comprar.';refresh()}
 }
}
render()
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
 atualizar(r)
 m.textContent='Resposta registrada. '
 if(r.destino){const a=el('a','Ver localização e rotas →','btn');a.href='#dia';m.append(a);$('#dia').scrollIntoView()}
 }catch{m.textContent='Não foi possível confirmar o envio. Confira com os noivos antes de reenviar.'}
 finally{b.disabled=false}
}

}
