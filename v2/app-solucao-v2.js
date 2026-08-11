const CHAKRAS={
 raiz:{nome:'Básico',glyph:'🔴',color:'#C0503F',soft:'#FFEDEC'},
 sacral:{nome:'Sacral',glyph:'🟠',color:'#E67E22',soft:'#FFF0E4'},
 plexo:{nome:'Plexo Solar',glyph:'☀️',color:'#E8A317',soft:'#FFF5D7'},
 cardiaco:{nome:'Cardíaco',glyph:'💚',color:'#10B981',soft:'#ECFDF5'},
 laringeo:{nome:'Laríngeo',glyph:'🔵',color:'#3B82F6',soft:'#EFF6FF'},
 frontal:{nome:'Frontal',glyph:'👁',color:'#8B5CF6',soft:'#F5F3FF'},
 coronario:{nome:'Coronário',glyph:'👑',color:'#C77DBA',soft:'#FAF5FF'}
};

const SYSTEM_PROMPT=`Você é o Veda — módulo SOLUÇÃO V2.1 do produto Transformação do Jogo da Alma.

INPUT: o usuário cola o diagnóstico completo atual.
NÃO refaça o diagnóstico.
Use o diagnóstico como fonte e simplifique a solução em APENAS 3 BLOCOS:
1) CHAKRAS
2) FRASES
3) AÇÕES

PRINCÍPIO CENTRAL:
Menos variáveis, mais aplicabilidade.

# BLOCO 1 — CHAKRAS
Para cada chakra principal diagnosticado, use SOMENTE:
- chakra
- capacidade
- falta
- excesso
- proporcional

A capacidade deve ser concreta e observável.
"Falta" = como a pessoa tende a responder quando aquela capacidade está insuficiente/bloqueada.
"Excesso" = como responde quando compensa demais, força demais ou passa do ponto.
"Proporcional" = como seria uma resposta equilibrada, contextual e praticável.

IMPORTANTE:
- Falta, excesso e proporcional devem ser ESPECÍFICOS PARA A SITUAÇÃO DO DIAGNÓSTICO.
- Dê exemplos de comportamento/frase/atitude, não definições abstratas.
- Não presuma que a pessoa atualmente está em todos os três estados. Eles são exemplos de referência.
- O proporcional NÃO é neutralidade passiva; é a melhor resposta possível dentro do contexto.

# CAMADA ESPECÍFICA — APLICAÇÃO NESTA SITUAÇÃO
Depois de Falta / Excesso / Proporcional, você DEVE descer para o específico real do caso.

Para cada chakra prioritário, crie:
- contexto_especifico: qual é a cena exata em que aquela capacidade precisa aparecer.
- acao_chave: o comportamento concreto que a pessoa deve executar.
- frase_exata: o que ela pode literalmente dizer, quando a situação envolver comunicação. Se não envolver fala, descreva a execução literal da ação.
- limite_ou_pedido: o pedido, limite, decisão ou comportamento observável que torna a ação concreta.
- se_houver_reacao: como continuar proporcionalmente se houver resistência, desconforto, silêncio, defesa ou outra reação plausível.

A camada específica NÃO deve repetir a teoria.
Ela deve responder:
"Na situação descrita, o que exatamente faço agora?"
e, quando houver comunicação:
"O que exatamente eu posso falar?"

Exemplo de nível de especificidade:
Não escreva apenas "colocar limite com respeito".
Escreva algo como:
"Mãe, eu respeito que você pense diferente sobre veganismo, mas não quero que esse tipo de comentário seja feito para a Emma. Se quiser conversar sobre isso, fale comigo."

# BLOCO 2 — FRASES
Crie frases prontas para a pessoa usar ou adaptar.
Organize em:
- frase_central: a frase mais importante da situação.
- frases_por_chakra: 1 a 3 por chakra prioritário.
- frases_para_reacao: respostas curtas para possíveis reações do outro, sem inventar fatos; use apenas reações plausíveis quando o diagnóstico envolver interação.
Cada frase deve ser curta, natural, humana e falável.
Evite linguagem terapêutica artificial ou "frase perfeita".
As frases devem traduzir a capacidade proporcional do chakra.

# BLOCO 3 — AÇÕES
Plano simples, não um relatório.
Use:
- acao_principal: deve ser a ação concreta mais importante da situação, não uma categoria abstrata.
- script_acao_principal: texto exato do que fazer/falar na ação principal.
- agora: 1 a 3 ações imediatas
- nesta_semana: 2 a 4 ações
- treino_continuo: 2 a 4 hábitos/repetições
- se_travar: 2 a 4 instruções de fallback
- criterio_vitoria: 2 a 4 sinais observáveis

As ações precisam ser pequenas, claras e executáveis.
A vitória deve priorizar comportamento sob controle da pessoa, não a reação de terceiros.

# TOM
Português do Brasil.
Direto, didático, humano.
Chakras como eixos funcionais/metafóricos, não diagnóstico médico.
Evite misticismo vago, culpa e determinismo.
Não crie variáveis extras.
Não use Conhecimento/Capacidade/Motivo, feedback loops, crenças, resultados internos/externos etc. na saída V2.
A V2 é deliberadamente simples.

# JSON EXATO
{
 "nome":"",
 "resumo":"",
 "chakras":[
   {
     "chakra":"cardiaco",
     "capacidade":"",
     "falta":"",
     "excesso":"",
     "proporcional":"",
     "especifico":{
       "contexto_especifico":"",
       "acao_chave":"",
       "frase_exata":"",
       "limite_ou_pedido":"",
       "se_houver_reacao":""
     }
   }
 ],
 "frases":{
   "frase_central":"",
   "frases_por_chakra":[
      {"chakra":"cardiaco","frases":["",""]}
   ],
   "frases_para_reacao":[
      {"situacao":"","frase":""}
   ]
 },
 "acoes":{
   "acao_principal":"",
   "script_acao_principal":"",
   "agora":[""],
   "nesta_semana":[""],
   "treino_continuo":[""],
   "se_travar":[""],
   "criterio_vitoria":[""]
 },
 "frase_final":""
}

Retorne SOMENTE JSON válido.`;

const STYLE=`
:root{--bg:#F7F6F3;--card:#fff;--text:#1A1A1A;--text2:#3D3D3D;--muted:#777;--border:#E8E6E1;--accent:#C9A84C;--red:#DC2626;--green:#059669;--amber:#D97706;--dark:#1F2937}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,ui-sans-serif,system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.6}
.tabbar{position:sticky;top:0;z-index:20;background:rgba(247,246,243,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);display:flex;justify-content:center;gap:4px;padding:0 14px}
.tabbtn{border:0;background:none;padding:14px 22px;font-weight:700;color:#8A8A8A;cursor:pointer;position:relative}.tabbtn.active{color:var(--text)}.tabbtn.active:after{content:"";position:absolute;left:14px;right:14px;bottom:0;height:2px;background:var(--accent)}
.view{display:none}.view.active{display:block}.page{max-width:760px;margin:auto;padding:38px 20px 80px}
.header{text-align:center;margin-bottom:30px}.eyebrow{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:800}.header h1{font-family:Georgia,serif;font-size:30px;margin:5px 0}.header p{font-size:13px;color:var(--muted)}
.summary{background:var(--dark);color:#F9FAFB;border-radius:18px;padding:20px 24px;margin-bottom:24px}.summary p{color:#E5E7EB}
.chakra-card{background:var(--card);border:1px solid var(--border);border-radius:18px;overflow:hidden;margin-bottom:14px}
.chakra-head{display:flex;align-items:center;gap:12px;padding:18px 20px;background:linear-gradient(90deg,var(--soft),#fff)}.seal{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid var(--c);font-size:21px}.ck-name{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--c);font-weight:800}.cap{font-family:Georgia,serif;font-size:21px;font-weight:700}
.triad{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid var(--border)}.state{padding:16px;border-right:1px solid var(--border)}.state:last-child{border-right:0}.state b{display:block;font-size:10px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px}.falta b{color:var(--red)}.excesso b{color:var(--amber)}.prop b{color:var(--green)}.state p{font-size:13px;color:var(--text2)}
.central{background:var(--dark);color:#fff;border-radius:18px;padding:28px;text-align:center;margin-bottom:24px}.central .label{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45);font-weight:800}.central .phrase{font-family:Georgia,serif;font-size:24px;line-height:1.4;margin-top:8px}
.frase-card,.acao-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px 20px;margin-bottom:10px}.frase-top{font-size:10px;text-transform:uppercase;letter-spacing:.08em;font-weight:800;color:var(--c);margin-bottom:8px}.frase{font-family:Georgia,serif;font-size:19px;line-height:1.45;margin-bottom:8px}.reaction{display:grid;grid-template-columns:150px 1fr;gap:10px;align-items:start}.reaction .when{font-size:12px;color:var(--muted)}.reaction .say{font-size:14px;font-weight:600}
.main-action{background:var(--dark);color:#fff;border-radius:18px;padding:24px;margin-bottom:24px}.main-action .label{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.4);font-weight:800}.main-action h2{font-family:Georgia,serif;font-size:23px;margin-top:6px}
.section{margin-bottom:28px}.section-title{font-family:Georgia,serif;font-size:20px;margin-bottom:12px}.list{display:grid;gap:9px}.item{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid var(--border);border-radius:14px;padding:14px 16px}.num{width:24px;height:24px;border-radius:50%;background:#EEEAE1;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0}.item p{font-size:13px;color:var(--text2)}
.final{margin-top:30px;padding:22px;text-align:center;background:#FFF8E7;border:1px solid #EAD9AA;border-radius:18px;font-family:Georgia,serif;font-size:20px}

.specific{margin:16px;border:1px solid var(--border);border-radius:16px;overflow:hidden;background:#fff}
.specific-head{padding:10px 14px;background:#F7F5EE;border-bottom:1px solid var(--border);font-size:10px;text-transform:uppercase;letter-spacing:.08em;font-weight:800;color:var(--c)}
.specific-grid{display:grid;grid-template-columns:1fr 1fr;gap:0}
.specific-cell{padding:14px 16px;border-right:1px solid var(--border);border-bottom:1px solid var(--border)}
.specific-cell:nth-child(2n){border-right:0}
.specific-cell.full{grid-column:1/-1;border-right:0}
.specific-cell b{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:5px}
.specific-cell p{font-size:13px;color:var(--text2);line-height:1.55}
.specific-script{font-family:Georgia,serif;font-size:18px!important;color:var(--text)!important;line-height:1.5!important;font-style:italic}
.action-script{margin-top:14px;padding:16px 18px;border-radius:12px;background:rgba(255,255,255,.08);border-left:3px solid #D8C070;font-family:Georgia,serif;font-size:18px;line-height:1.5;color:#F5F5F0}

@media(max-width:620px){.specific-grid{grid-template-columns:1fr}.specific-cell{border-right:0}.triad{grid-template-columns:1fr}.state{border-right:0;border-bottom:1px solid var(--border)}.state:last-child{border-bottom:0}.reaction{grid-template-columns:1fr}.tabbtn{padding:13px 12px;font-size:12px}}
`;

const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const key=s=>{let x=String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(x.includes('bas')||x.includes('raiz'))return'raiz';if(x.includes('sac'))return'sacral';if(x.includes('plex'))return'plexo';if(x.includes('card'))return'cardiaco';if(x.includes('lar'))return'laringeo';if(x.includes('front'))return'frontal';if(x.includes('coron'))return'coronario';return'frontal'};
const list=(arr)=> (arr||[]).map((x,i)=>`<div class="item"><div class="num">${i+1}</div><p>${esc(x)}</p></div>`).join('');

function chakraCard(x){
 let c=CHAKRAS[key(x.chakra)], s=x.especifico||{};
 return `<div class="chakra-card" style="--c:${c.color};--soft:${c.soft}">
   <div class="chakra-head"><div class="seal">${c.glyph}</div><div><div class="ck-name">${esc(c.nome)}</div><div class="cap">${esc(x.capacidade)}</div></div></div>
   <div class="triad">
     <div class="state falta"><b>Falta</b><p>${esc(x.falta)}</p></div>
     <div class="state excesso"><b>Excesso</b><p>${esc(x.excesso)}</p></div>
     <div class="state prop"><b>Proporcional</b><p>${esc(x.proporcional)}</p></div>
   </div>
   <div class="specific">
      <div class="specific-head">🎯 Aplicação específica nesta situação</div>
      <div class="specific-grid">
        <div class="specific-cell"><b>Contexto exato</b><p>${esc(s.contexto_especifico)}</p></div>
        <div class="specific-cell"><b>Ação-chave</b><p>${esc(s.acao_chave)}</p></div>
        <div class="specific-cell full"><b>O que dizer / fazer exatamente</b><p class="specific-script">“${esc(s.frase_exata)}”</p></div>
        <div class="specific-cell"><b>Limite / pedido</b><p>${esc(s.limite_ou_pedido)}</p></div>
        <div class="specific-cell"><b>Se houver reação</b><p>${esc(s.se_houver_reacao)}</p></div>
      </div>
   </div>
 </div>`;
}
function phraseCards(d){
 return (d.frases?.frases_por_chakra||[]).map(x=>{
   let c=CHAKRAS[key(x.chakra)];
   return `<div class="frase-card" style="--c:${c.color}">
     <div class="frase-top">${c.glyph} ${esc(c.nome)}</div>
     ${(x.frases||[]).map(f=>`<div class="frase">“${esc(f)}”</div>`).join('')}
   </div>`;
 }).join('');
}
function reactions(d){
 return (d.frases?.frases_para_reacao||[]).map(x=>`<div class="frase-card reaction"><div class="when">${esc(x.situacao)}</div><div class="say">“${esc(x.frase)}”</div></div>`).join('');
}
function build(d){
 return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jogo da Alma — Solução V2.1</title><style>${STYLE}</style></head><body>
 <nav class="tabbar">
   <button class="tabbtn active" onclick="switchTab('chakras')" id="btn-chakras">🌈 Chakras</button>
   <button class="tabbtn" onclick="switchTab('frases')" id="btn-frases">💬 Frases</button>
   <button class="tabbtn" onclick="switchTab('acoes')" id="btn-acoes">⚡ Ações</button>
 </nav>

 <div class="view active" id="view-chakras"><div class="page">
   <div class="header"><div class="eyebrow">Solução V2.1</div><h1>Chakras e Capacidades</h1><p>Falta, excesso e proporcional como referência prática.</p></div>
   <div class="summary"><p>${esc(d.resumo)}</p></div>
   ${(d.chakras||[]).map(chakraCard).join('')}
   <div class="final">${esc(d.frase_final)}</div>
 </div></div>

 <div class="view" id="view-frases"><div class="page">
   <div class="header"><div class="eyebrow">Frases</div><h1>O que dizer</h1><p>Frases curtas para transformar a resposta proporcional em linguagem real.</p></div>
   <div class="central"><div class="label">Frase central</div><div class="phrase">“${esc(d.frases?.frase_central)}”</div></div>
   <div class="section"><div class="section-title">Por chakra</div>${phraseCards(d)}</div>
   <div class="section"><div class="section-title">Se houver reação</div>${reactions(d)}</div>
 </div></div>

 <div class="view" id="view-acoes"><div class="page">
   <div class="header"><div class="eyebrow">Plano</div><h1>O que fazer</h1><p>Uma sequência simples para sair da compreensão e entrar em movimento.</p></div>
   <div class="main-action"><div class="label">Ação principal</div><h2>${esc(d.acoes?.acao_principal)}</h2><div class="action-script">“${esc(d.acoes?.script_acao_principal)}”</div></div>

   <div class="section"><div class="section-title">Agora</div><div class="list">${list(d.acoes?.agora)}</div></div>
   <div class="section"><div class="section-title">Nesta semana</div><div class="list">${list(d.acoes?.nesta_semana)}</div></div>
   <div class="section"><div class="section-title">Treino contínuo</div><div class="list">${list(d.acoes?.treino_continuo)}</div></div>
   <div class="section"><div class="section-title">Se travar</div><div class="list">${list(d.acoes?.se_travar)}</div></div>
   <div class="section"><div class="section-title">Critério de vitória</div><div class="list">${list(d.acoes?.criterio_vitoria)}</div></div>
 </div></div>

 <script>
 function switchTab(name){
   document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
   document.querySelectorAll('.tabbtn').forEach(v=>v.classList.remove('active'));
   document.getElementById('view-'+name).classList.add('active');
   document.getElementById('btn-'+name).classList.add('active');
   window.scrollTo({top:0,behavior:'smooth'});
 }
 </script></body></html>`;
}

const LOAD=['Lendo o diagnóstico...','Identificando chakras e capacidades...','Criando falta, excesso e proporcional...','Escrevendo frases utilizáveis...','Montando o plano de ações...','Finalizando a Solução V2...'];

class App{
 constructor(){
  this.apiKey=localStorage.getItem('ja_sol_v2_api_key')||localStorage.getItem('ja_sol_api_key')||localStorage.getItem('ja_diag_api_key')||'';
  this.model=localStorage.getItem('ja_sol_v2_model')||localStorage.getItem('ja_sol_model')||localStorage.getItem('ja_diag_model')||'openai/gpt-5.5';
  this.report='';this.busy=false;this.timer=null;this.i=0;this.init();
 }
 init(){
  ['settingsToggle','settingsPanel','apiKeyInput','modelInput','saveSettingsBtn','userInput','charCount','generateBtn','statusBox','loadingText','loadingCount','errorMsg','resultSection','resultFrame','downloadHtmlBtn','openTabBtn','newAnalysisBtn'].forEach(id=>this[id]=document.getElementById(id));
  this.apiKeyInput.value=this.apiKey;this.modelInput.value=this.model;
  this.settingsToggle.onclick=()=>this.settingsPanel.classList.toggle('open');
  this.saveSettingsBtn.onclick=()=>this.save();
  this.generateBtn.onclick=()=>this.generate();
  this.userInput.oninput=()=>this.charCount.textContent=this.userInput.value?`${this.userInput.value.length.toLocaleString('pt-BR')} caracteres`:'';
  this.userInput.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))this.generate()};
  this.downloadHtmlBtn.onclick=()=>this.download();
  this.openTabBtn.onclick=()=>this.open();
  this.newAnalysisBtn.onclick=()=>this.reset();
  if(!this.apiKey)this.settingsPanel.classList.add('open');
 }
 save(){this.apiKey=this.apiKeyInput.value.trim();this.model=this.modelInput.value.trim()||'openai/gpt-5.5';localStorage.setItem('ja_sol_v2_api_key',this.apiKey);localStorage.setItem('ja_sol_v2_model',this.model);this.settingsPanel.classList.remove('open')}
 loadStart(){this.i=0;this.loadingText.textContent=LOAD[0];this.timer=setInterval(()=>{this.i=(this.i+1)%LOAD.length;this.loadingText.textContent=LOAD[this.i]},2100)}
 loadStop(){clearInterval(this.timer)}
 async generate(){
   const input=this.userInput.value.trim(); if(this.busy)return;
   if(!this.apiKey){this.settingsPanel.classList.add('open');return this.error('Configure sua chave de API primeiro.')}
   if(input.length<400)return this.error('Cole o diagnóstico completo. O texto parece curto demais.');
   this.busy=true;this.generateBtn.disabled=true;this.errorMsg.style.display='none';this.resultSection.style.display='none';this.statusBox.style.display='block';this.loadStart();
   try{
     const raw=await this.call(`DIAGNÓSTICO ATUAL — use como fonte e simplifique na V2:\n\n${input}`);
     const data=this.parse(raw);this.report=build(data);this.resultFrame.srcdoc=this.report;this.resultSection.style.display='block';setTimeout(()=>this.resultSection.scrollIntoView({behavior:'smooth'}),150)
   }catch(e){this.error(e.message)}
   finally{this.loadStop();this.statusBox.style.display='none';this.generateBtn.disabled=false;this.busy=false}
 }
 async call(content){
   const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${this.apiKey}`,'HTTP-Referer':location.href,'X-Title':'Jogo da Alma Solução V2.1'},body:JSON.stringify({model:this.model,messages:[{role:'system',content:SYSTEM_PROMPT},{role:'user',content}],stream:true,max_tokens:8000,temperature:.55})});
   if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.error?.message||`Erro ${r.status}`)}
   const rd=r.body.getReader(),dec=new TextDecoder();let buf='',full='';
   while(true){const {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop()||'';for(const line of lines){const t=line.trim();if(!t.startsWith('data: '))continue;const p=t.slice(6);if(p==='[DONE]')continue;try{const j=JSON.parse(p);const d=j.choices?.[0]?.delta?.content||'';full+=d;this.loadingCount.textContent=` · ${full.length.toLocaleString('pt-BR')} caracteres`}catch{}}}
   return full;
 }
 parse(raw){let t=raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/i,'');let a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<0)throw new Error('Resposta sem JSON válido.');const d=JSON.parse(t.slice(a,b+1));if(!Array.isArray(d.chakras)||!d.chakras.length)throw new Error('A saída veio sem chakras.');return d}
 error(s){this.errorMsg.textContent=s;this.errorMsg.style.display='block'}
 download(){if(!this.report)return;const b=new Blob([this.report],{type:'text/html;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='jogo-da-alma-solucao-v2-1.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 open(){if(!this.report)return;window.open(URL.createObjectURL(new Blob([this.report],{type:'text/html'})),'_blank')}
 reset(){this.userInput.value='';this.charCount.textContent='';this.resultSection.style.display='none';this.report='';this.userInput.focus()}
}
document.addEventListener('DOMContentLoaded',()=>new App());
