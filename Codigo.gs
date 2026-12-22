// Script vinculado à planilha. Execute preparar uma vez antes da implantação.
const ITENS = ['pratos','tacas','panela','toalhas']
function preparar(){
  const db=SpreadsheetApp.getActiveSpreadsheet()
  PropertiesService.getScriptProperties().setProperty('BANCO',db.getId())
  const abas={
    RSVP:['Recebido em','Nome','Comparece','Nomes dos acompanhantes','Observação'],
    Reservas:['Recebido em','Item','Nome']
  }
  for(const nome in abas){
    const aba=db.getSheetByName(nome)||db.insertSheet(nome)
    if(!aba.getLastRow())aba.appendRow(abas[nome])
    aba.setFrozenRows(1)
  }
}
function aba_(nome){
 return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('BANCO')).getSheetByName(nome)
}
function resposta_(data){
 return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)
}
function ids_(){
 const a=aba_('Reservas'),n=a.getLastRow()-1
 return n>0?a.getRange(2,2,n,1).getValues().flat().filter(id=>ITENS.includes(id)):[]
}
function doGet(){
 return resposta_({ok:true,ids:ids_()})
}
function texto_(valor,limite){
 const s=String(valor||'').trim()
 if(s.length>limite)throw Error()
 return /^[=+@-]/.test(s)?"'"+s:s
}
function doPost(e){
 const lock=LockService.getScriptLock()
 try{
  const p=e.parameter,nome=texto_(p.nome,100)
  if(!nome||!lock.tryLock(10000))return resposta_({ok:false})
  if(p.acao==='reserva'&&ITENS.includes(p.id)){
    if(ids_().includes(p.id))return resposta_({ok:false,ocupado:true})
    aba_('Reservas').appendRow([new Date(),p.id,nome])
  }else if(p.acao==='rsvp'&&['Sim','Não'].includes(p.vai)){
    const n=p.vai==='Sim'?texto_(p.acompanhantes,400):''
    aba_('RSVP').appendRow([new Date(),nome,p.vai,n,texto_(p.obs,500)])
  }else return resposta_({ok:false})
  SpreadsheetApp.flush()
  return resposta_({ok:true})
 }catch(err){return resposta_({ok:false})}
 finally{if(lock.hasLock())lock.releaseLock()}
}
