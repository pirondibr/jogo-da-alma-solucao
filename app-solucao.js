/* JOGO DA ALMA — SOLUÇÃO
   INPUT: cópia completa do diagnóstico atual.
   OUTPUT: aprofundamento prático por chakra diagnosticado.
*/

const CHAKRAS = {
 raiz:{nome:'Básico',glyph:'🔴',color:'#C0503F',soft:'#FFEDEC'},
 sacral:{nome:'Sacral',glyph:'🟠',color:'#E67E22',soft:'#FFF0E4'},
 plexo:{nome:'Plexo Solar',glyph:'☀️',color:'#E8A317',soft:'#FFF5D7'},
 cardiaco:{nome:'Cardíaco',glyph:'💚',color:'#4CAF82',soft:'#EAF8F0'},
 laringeo:{nome:'Laríngeo',glyph:'🔵',color:'#4A9FD9',soft:'#EAF5FF'},
 frontal:{nome:'Frontal',glyph:'👁',color:'#5C6BC0',soft:'#F0F1FF'},
 coronario:{nome:'Coronário',glyph:'👑',color:'#8B5CF6',soft:'#F3EEFF'}
};
const SYSTEM_PROMPT = `Você é o Veda — módulo SOLUÇÃO do produto Transformação do Jogo da Alma.

Você NÃO faz um novo diagnóstico. O usuário colará o DIAGNÓSTICO COMPLETO já produzido pelo módulo Diagnóstico. Trate esse texto como a fonte principal e preserve seus fatos, objetivo, chakras, capacidades, crenças, quest, missão e versão nova.

Sua função é pegar os CHAKRAS/PROBLEMAS diagnosticados e aprofundar: "o que fazer para desenvolver isso na prática?"

# DISTINÇÃO CENTRAL
DIAGNÓSTICO = O que está acontecendo? O que precisa mudar? Por quê?
SOLUÇÃO = Como desenvolver, agir, treinar, testar e ajustar?

Não desperdice espaço reexplicando o diagnóstico. Faça a ponte para a prática.

# FILOSOFIA OPERACIONAL
Para cada chakra prioritário:
Chakra → problema específico → objetivo → gargalo → Conhecimento / Capacidade / Motivo → estratégias → próxima ação → treino → feedback.

Conhecimento = o que ainda precisa compreender/saber.
Capacidade = o que precisa conseguir fazer melhor.
Motivo = resistência, custo, recompensa concorrente ou razão pela qual a pessoa pode saber e conseguir, mas ainda não agir.

Não presuma que os três são igualmente deficientes. Classifique cada um como "baixo", "médio" ou "alto" e indique qual é o gargalo principal. Ex.: conhecimento alto + capacidade média + motivo baixo.

# REGRAS IMPORTANTES
- Baseie-se SOMENTE no diagnóstico colado. Não invente fatos pessoais.
- Pode fazer inferências operacionais, mas marque-as como hipótese quando não estiverem explicitamente sustentadas.
- Chakras são eixos funcionais/metafóricos de necessidade e capacidade humana, não diagnóstico médico.
- Seja concreto. Evite misticismo vago, culpa, determinismo e linguagem de guru.
- Não prometa controlar a reação de terceiros. Diferencie resultado interno/ação controlável de resultado externo.
- A solução deve ser proporcional: não transforme toda situação em confronto ou ruptura.
- A vitória primária deve depender do que a pessoa controla; a realidade externa vira feedback.
- Se o diagnóstico tiver 2 ou 3 chakras principais, aprofunde todos. Se houver chakras de apoio, use-os na integração, sem criar blocos enormes desnecessários.
- Português do Brasil.

# ESTRUTURA DO OUTPUT
1. resumo: ponte curta Diagnóstico → Solução.
2. objetivo_geral: objetivo já presente no diagnóstico, condensado.
3. chakras: um objeto para CADA chakra prioritário, contendo:
   - chakra: raiz|sacral|plexo|cardiaco|laringeo|frontal|coronario
   - titulo: capacidade/problema específico (não só o nome do chakra)
   - objetivo: o que desenvolver naquele chakra
   - gargalo: explicação concreta do bloqueio
   - conhecimento: {nivel, titulo, pontos[3-5]}
   - capacidade: {nivel, titulo, pontos[3-6]}
   - motivo: {nivel, titulo, pontos[2-5]}
   - gargalo_principal: conhecimento|capacidade|motivo|misto
   - estrategias: 3-5 caminhos práticos
   - proxima_acao: ação pequena, concreta e executável
   - treino: 3-5 passos/repetições progressivas
   - feedback: 3-5 critérios observáveis
   - antes: padrão antigo resumido
   - depois: padrão novo observável
4. integracao:
   - titulo
   - sequencia: 2-4 frases mostrando como os chakras trabalham juntos
   - principio: síntese curta, ex. "Amor + Verdade + Limite"
5. plano_acao:
   - agora: ação imediata
   - preparar: como se preparar
   - durante: 3-5 focos
   - depois: 3-5 perguntas de revisão
6. feedback_realidade:
   - explicacao
   - loop: ["Ação","Resposta da realidade","Novo diagnóstico","Ajuste","Nova ação"]
   - exemplos_ajuste: 2-4 exemplos de como um chakra pode evoluir e outro continuar gargalo
7. missao_atual:
   - titulo
   - descricao
   - criterio_vitoria
8. frase_final: uma síntese memorável e prática.

# JSON EXATO
{
 "nome": "",
 "resumo": "",
 "objetivo_geral": "",
 "chakras": [
  {
   "chakra": "cardiaco",
   "titulo": "",
   "objetivo": "",
   "gargalo": "",
   "conhecimento": {"nivel":"alto","titulo":"","pontos":[""]},
   "capacidade": {"nivel":"medio","titulo":"","pontos":[""]},
   "motivo": {"nivel":"baixo","titulo":"","pontos":[""]},
   "gargalo_principal": "motivo",
   "estrategias": [""],
   "proxima_acao": "",
   "treino": [""],
   "feedback": [""],
   "antes": "",
   "depois": ""
  }
 ],
 "integracao":{"titulo":"","sequencia":[""],"principio":""},
 "plano_acao":{"agora":"","preparar":"","durante":[""],"depois":[""]},
 "feedback_realidade":{"explicacao":"","loop":["Ação","Resposta da realidade","Novo diagnóstico","Ajuste","Nova ação"],"exemplos_ajuste":[""]},
 "missao_atual":{"titulo":"","descricao":"","criterio_vitoria":""},
 "frase_final":""
}

Devolva SOMENTE JSON válido, sem markdown.`;

const STYLE = `
:root{--bg:#F6F1E6;--paper:#FFFDF7;--ink:#18211E;--muted:#6D6A5F;--line:#DCCFB9;--night:#101820;--gold:#D3A53D;--gold2:#F2D27C;--green:#4CAF82;--shadow:0 18px 48px rgba(18,24,32,.14);--soft-shadow:0 10px 24px rgba(18,24,32,.07)}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(circle at 8% 0%,rgba(76,175,130,.16),transparent 30%),radial-gradient(circle at 90% 14%,rgba(211,165,61,.18),transparent 34%),var(--bg);color:var(--ink);line-height:1.55;padding:24px}
.wrapper{max-width:1220px;margin:auto}.card{background:rgba(255,253,247,.97);border:1px solid var(--line);border-radius:28px;box-shadow:var(--soft-shadow);overflow:hidden}h1,h2,h3,h4{font-family:Georgia,"Times New Roman",serif}
.hero{background:linear-gradient(135deg,#0C131A,#14212B 58%,#101820);color:#F9F1DA;border:1px solid rgba(211,165,61,.48);border-radius:32px;padding:30px;box-shadow:var(--shadow);display:grid;grid-template-columns:118px 1fr;gap:24px;align-items:center;margin-bottom:18px}.mandala{width:112px;height:112px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:58px;background:radial-gradient(circle,rgba(211,165,61,.32),rgba(76,175,130,.11) 48%,transparent 70%);border:1px solid rgba(242,210,124,.5);box-shadow:0 0 34px rgba(211,165,61,.24),inset 0 0 24px rgba(255,255,255,.08)}.kicker{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:900;color:var(--gold)}.hero h1{font-size:clamp(34px,4.5vw,56px);line-height:1.04;margin:4px 0 10px}.hero h1 span{color:var(--gold2)}.hero-sub{color:#E8E0CC;max-width:820px}.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}.step{display:grid;grid-template-columns:38px 1fr;gap:10px;align-items:center;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:12px}.step-num{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:900;background:linear-gradient(135deg,var(--green),#2D7A58)}.step b{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#FFF2B9}.step span{font-size:12px;color:#CEC8B8}
.topline{display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:16px;margin-bottom:16px}.top-card{padding:20px;display:grid;grid-template-columns:58px 1fr;gap:13px;align-items:center}.top-card.primary{background:linear-gradient(135deg,#124322,#0C301B);color:#F7F5EA}.ico{width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:#EAF6EE;border:1px solid #BEE8CD}.label{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:900;color:var(--gold);margin-bottom:5px}.top-card h2{font-size:22px;line-height:1.14}.top-card p{font-size:12.8px;color:var(--muted)}.top-card.primary p{color:#F7F2E6}.top-card.primary .label{color:var(--gold2)}
.main-grid{display:grid;grid-template-columns:1fr;gap:16px;align-items:start}.content{padding:20px}.section-title{text-align:center;margin-bottom:18px}.section-title h2{font-size:32px;line-height:1.1}.section-title p{font-size:13.5px;color:var(--muted);max-width:720px;margin:7px auto 0}
.block{border:1px solid var(--line);border-radius:26px;background:#FFFDF8;margin-bottom:18px;overflow:hidden}.block-head{display:grid;grid-template-columns:56px 1fr;gap:14px;align-items:center;padding:20px 22px;border-bottom:1px solid var(--line);background:linear-gradient(90deg,#FFFDF8,#FAF3DD)}.num{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--gold);color:white;font-size:23px;font-weight:900}.block-head small{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:900;color:var(--muted);margin-bottom:2px}.block-head h2{font-size:28px;line-height:1.1}.block-head p{font-size:13px;color:var(--muted);margin-top:4px}.block-body{padding:20px 22px}
.chakra{border:1px solid var(--line);border-radius:24px;overflow:hidden;margin-bottom:16px;background:#fffdf8}.chakra:last-child{margin-bottom:0}.chakra-head{padding:18px 20px;display:grid;grid-template-columns:62px 1fr auto;gap:14px;align-items:center;background:linear-gradient(90deg,var(--soft),#FFFDF8)}.seal{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:29px;background:#fff;border:2px solid var(--c);box-shadow:0 0 16px color-mix(in srgb,var(--c),transparent 68%)}.chakra-name{font-size:10.5px;text-transform:uppercase;letter-spacing:.1em;font-weight:900;color:var(--c)}.chakra-head h3{font-size:25px;line-height:1.1}.bottleneck-tag{font-size:10px;text-transform:uppercase;font-weight:900;border-radius:999px;padding:6px 10px;background:var(--c);color:#fff}.chakra-body{padding:18px}.goal{border-left:5px solid var(--c);padding:13px 15px;background:var(--soft);border-radius:14px;margin-bottom:13px}.goal b,.eyelabel{display:block;font-size:10.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--c);margin-bottom:4px;font-weight:900}.gargalo{padding:14px 15px;border:1px solid var(--line);border-radius:16px;margin-bottom:13px}.gargalo b{color:#9C3D3D}
.kcm{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:13px}.kcard{border:1px solid var(--line);border-radius:16px;padding:14px;background:#FCFBF8}.kcard-top{display:flex;justify-content:space-between;gap:8px;align-items:center}.kcard h4{font-size:18px}.level{font-size:9.5px;text-transform:uppercase;font-weight:900;border-radius:999px;padding:4px 7px;background:var(--soft);color:var(--c)}.meter{height:6px;border-radius:99px;background:#E7E2D8;margin:10px 0;overflow:hidden}.meter span{display:block;width:var(--value);height:100%;border-radius:inherit;background:var(--c)}.focus{font-size:12px;font-weight:800;color:var(--c)}ul{list-style:none;display:grid;gap:7px;margin-top:9px}li{position:relative;padding-left:16px;font-size:13px;color:#3B403B}li:before{content:"";position:absolute;left:0;top:.65em;width:6px;height:6px;border-radius:50%;background:var(--c,var(--gold))}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.box{border:1px solid var(--line);border-radius:17px;padding:15px;background:#FCFBF8;margin-bottom:12px}.box h3{font-size:20px;margin-bottom:5px}.action{background:#FFF5D7;border-left:5px solid var(--gold)}.mirror{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center}.version{border-radius:15px;padding:13px;border:1px solid var(--line)}.version.old{background:#FFF1F0;border-top:4px solid #B94A48}.version.new{background:#F0FFF6;border-top:4px solid var(--green)}.arrow{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);background:var(--paper);font-size:22px;color:var(--gold)}
.sequence{display:grid;gap:8px}.seq{display:grid;grid-template-columns:30px 1fr;gap:10px;align-items:center;padding:11px 13px;border-radius:13px;background:#F7F5EE}.seq-num{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#124322;color:#fff;font-size:11px;font-weight:900}.principle{text-align:center;font:700 22px Georgia;margin-top:14px;color:#124322;padding:15px;border:1px solid #CFE2D4;background:#F0FFF6;border-radius:16px}.loop{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:14px 0}.loop-step{text-align:center;padding:12px 8px;border:1px solid var(--line);background:#FCFBF8;border-radius:14px;font-size:11px;font-weight:800}.loop-step b{display:flex;width:28px;height:28px;border-radius:50%;align-items:center;justify-content:center;background:var(--gold);color:white;margin:0 auto 7px}
.side-title{text-align:center;margin-bottom:14px}.side-title .kicker{color:var(--gold2)}.side-title h2{font-size:29px}.side-card{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.045);border-radius:18px;padding:15px;margin-bottom:12px}.side-card>h4{color:var(--gold2);font:900 11px Inter,sans-serif;text-transform:uppercase;letter-spacing:.1em;margin-bottom:7px}.side-card p,.side-card li{color:#D9D4C8}.side-card li:before{background:#7BE0A7}.mission{border-color:rgba(211,165,61,.45);background:rgba(211,165,61,.08)}.mission h3{font-size:22px;margin-bottom:5px}.activation{display:grid;grid-template-columns:38px 1fr;gap:10px;align-items:center;margin:9px 0}.activation-seal{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#0A1117;border:2px solid var(--c);box-shadow:0 0 12px color-mix(in srgb,var(--c),transparent 65%)}.activation b{font-family:Georgia,serif;color:#F4E5B6}.activation span{display:block;font-size:10px;color:var(--c);text-transform:uppercase;font-weight:900}.mini-map{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}.ck-mini{text-align:center;opacity:.3;filter:saturate(.35)}.ck-mini.on{opacity:1;filter:none}.ck-dot{width:34px;height:34px;border-radius:50%;margin:0 auto 5px;display:flex;align-items:center;justify-content:center;font-size:16px;background:#0A1117;border:2px solid var(--c);box-shadow:0 0 12px color-mix(in srgb,var(--c),transparent 65%)}.ck-mini b{font-size:8.5px;color:#C9C4B8}.final{text-align:center;background:#1F2933;color:#F7F5F0;border-radius:22px;padding:24px;margin-top:16px}.final .label{color:#D8C070}.final h2{font-size:29px;line-height:1.18;color:#F2D27C}
@media(max-width:1050px){.hero,.topline,.main-grid{grid-template-columns:1fr}.hero{text-align:center}.mandala{margin:auto}.side{position:static}.kcm{grid-template-columns:1fr}.loop{grid-template-columns:1fr}.top-card{text-align:center;grid-template-columns:1fr}.ico{margin:auto}.mini-map{grid-template-columns:repeat(7,1fr)}}@media(max-width:650px){body{padding:12px}.content,.side{padding:13px}.hero{padding:22px 16px}.steps,.two{grid-template-columns:1fr}.block-head,.chakra-head{grid-template-columns:1fr;text-align:center}.num,.seal{margin:auto}.bottleneck-tag{justify-self:center}.mirror{grid-template-columns:1fr}.arrow{margin:auto;transform:rotate(90deg)}.mini-map{grid-template-columns:repeat(4,1fr)}}@media print{body{padding:0;background:#fff}.side{position:static}.card,.hero{box-shadow:none}.chakra{break-inside:avoid}.main-grid{grid-template-columns:1fr}.side{margin-top:16px}}
`;

const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const text=(value,fallback='')=>typeof value==='string'&&value.trim()?value.trim():fallback;
const list=value=>Array.isArray(value)?value.map(item=>text(item)).filter(Boolean):[];
const lis=value=>list(value).map(item=>`<li>${esc(item)}</li>`).join('');
const fold=value=>String(value||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function ckKey(value){
 const key=fold(value).replace(/[^a-z]/g,'');
 if(CHAKRAS[key])return key;
 if(key==='root'||key.includes('raiz')||key.includes('basico'))return'raiz';
 if(key.includes('sacral'))return'sacral';
 if(key.includes('plexo'))return'plexo';
 if(key.includes('cardiac'))return'cardiaco';
 if(key.includes('laring'))return'laringeo';
 if(key.includes('frontal')||key.includes('terceiroolho'))return'frontal';
 if(key.includes('coron'))return'coronario';
 return'cardiaco';
}
function levelKey(value){
 const key=fold(value);
 if(key.includes('baix'))return'baixo';
 if(key.includes('alt'))return'alto';
 return'medio';
}
const LEVELS={baixo:{label:'Baixo',value:'33%'},medio:{label:'Médio',value:'66%'},alto:{label:'Alto',value:'100%'}};
const BOTTLENECKS={conhecimento:'Conhecimento',capacidade:'Capacidade',motivo:'Motivo',misto:'Misto'};
function normalizeKcm(value){
 const source=value&&typeof value==='object'?value:{};
 return{nivel:levelKey(source.nivel),titulo:text(source.titulo,'Ponto a desenvolver'),pontos:list(source.pontos)};
}
function normalizeSolution(source){
 const d=source&&typeof source==='object'?source:{};
 const chakras=(Array.isArray(d.chakras)?d.chakras:[]).filter(x=>x&&typeof x==='object').map(x=>({
  chakra:ckKey(x.chakra),titulo:text(x.titulo,'Capacidade em desenvolvimento'),objetivo:text(x.objetivo,'Transformar compreensão em prática observável.'),gargalo:text(x.gargalo,'O gargalo precisa ser observado durante a ação.'),conhecimento:normalizeKcm(x.conhecimento),capacidade:normalizeKcm(x.capacidade),motivo:normalizeKcm(x.motivo),gargalo_principal:BOTTLENECKS[fold(x.gargalo_principal)]?fold(x.gargalo_principal):'misto',estrategias:list(x.estrategias),proxima_acao:text(x.proxima_acao,'Escolher uma ação pequena e executável.'),treino:list(x.treino),feedback:list(x.feedback),antes:text(x.antes,'Padrão anterior não informado.'),depois:text(x.depois,'Novo padrão a ser observado.')
 }));
 return{
  nome:text(d.nome,'Você'),resumo:text(d.resumo,'O diagnóstico agora se transforma em treino, ação e feedback.'),objetivo_geral:text(d.objetivo_geral,'Desenvolver respostas mais conscientes e praticáveis.'),chakras,
  integracao:{titulo:text(d.integracao?.titulo,'Integração dos chakras'),sequencia:list(d.integracao?.sequencia),principio:text(d.integracao?.principio,'Consciência + prática + ajuste')},
  plano_acao:{agora:text(d.plano_acao?.agora,'Escolha a menor ação possível.'),preparar:text(d.plano_acao?.preparar,'Prepare contexto, intenção e limite.'),durante:list(d.plano_acao?.durante),depois:list(d.plano_acao?.depois)},
  feedback_realidade:{explicacao:text(d.feedback_realidade?.explicacao,'A resposta da realidade informa o próximo ajuste.'),loop:list(d.feedback_realidade?.loop).length?list(d.feedback_realidade.loop):['Ação','Resposta da realidade','Novo diagnóstico','Ajuste','Nova ação'],exemplos_ajuste:list(d.feedback_realidade?.exemplos_ajuste)},
  missao_atual:{titulo:text(d.missao_atual?.titulo,'Levar a solução para a prática'),descricao:text(d.missao_atual?.descricao,'Executar a próxima ação e observar o que acontece.'),criterio_vitoria:text(d.missao_atual?.criterio_vitoria,'Agir de forma observável e registrar o feedback.')},
  frase_final:text(d.frase_final,'A transformação começa quando o mapa encontra uma ação real.')
 };
}
function validateSolution(d){
 if(!d||typeof d!=='object')throw new Error('A resposta da IA não contém uma solução válida.');
 if(!Array.isArray(d.chakras)||!d.chakras.length)throw new Error('A solução veio sem chakras prioritários. Tente gerar novamente.');
 const invalid=d.chakras.findIndex(x=>!x||typeof x!=='object'||!text(x.chakra)||!text(x.titulo)||!text(x.objetivo)||!x.conhecimento||!x.capacidade||!x.motivo);
 if(invalid>=0)throw new Error(`O chakra ${invalid+1} veio incompleto (título, objetivo ou KCM ausente). Tente gerar novamente.`);
 if(!text(d.objetivo_geral)||!d.plano_acao||!d.missao_atual)throw new Error('A solução veio sem objetivo, plano de ação ou missão. Tente gerar novamente.');
}
function kcard(label,icon,obj,c){
 const level=LEVELS[obj.nivel];
 return `<article class="kcard" style="--c:${c.color};--soft:${c.soft};--value:${level.value}"><div class="kcard-top"><h4>${icon} ${label}</h4><span class="level">${level.label}</span></div><div class="meter" aria-label="${label}: ${level.label}"><span></span></div><div class="focus">${esc(obj.titulo)}</div><ul>${lis(obj.pontos)}</ul></article>`;
}
function chakraBlock(x){
 const c=CHAKRAS[x.chakra],bottleneck=BOTTLENECKS[x.gargalo_principal];
 return `<article class="chakra" style="--c:${c.color};--soft:${c.soft}">
 <header class="chakra-head"><div class="seal">${c.glyph}</div><div><div class="chakra-name">Chakra ${esc(c.nome)}</div><h3>${esc(x.titulo)}</h3></div><span class="bottleneck-tag">Gargalo: ${esc(bottleneck)}</span></header>
 <div class="chakra-body">
  <div class="goal"><b>O que estamos desenvolvendo</b>${esc(x.objetivo)}</div>
  <div class="gargalo"><b>Leitura do gargalo</b><p>${esc(x.gargalo)}</p></div>
  <div class="kcm">${kcard('Conhecimento','🧠',x.conhecimento,c)}${kcard('Capacidade','🛠️',x.capacidade,c)}${kcard('Motivo','🔥',x.motivo,c)}</div>
  <div class="two">
   <div class="box"><h3>🧭 Estratégias</h3><ul style="--c:${c.color}">${lis(x.estrategias)}</ul></div>
   <div class="box action"><h3>👣 Próxima ação</h3><p>${esc(x.proxima_acao)}</p></div>
   <div class="box"><h3>🏋️ Campo de treino</h3><ul style="--c:${c.color}">${lis(x.treino)}</ul></div>
   <div class="box"><h3>📡 Sinais de feedback</h3><ul style="--c:${c.color}">${lis(x.feedback)}</ul></div>
  </div>
  <div class="mirror"><div class="version old"><span class="eyelabel">Versão anterior</span><p>${esc(x.antes)}</p></div><div class="arrow">→</div><div class="version new"><span class="eyelabel">Versão em desenvolvimento</span><p>${esc(x.depois)}</p></div></div>
 </div></article>`;
}
function blockHeader(number,question,title,description){
 return `<header class="block-head"><div class="num">${number}</div><div><small>${esc(question)}</small><h2>${esc(title)}</h2><p>${esc(description)}</p></div></header>`;
}
function buildDoc(source){
 const d=normalizeSolution(source),integ=d.integracao,plan=d.plano_acao,fb=d.feedback_realidade,miss=d.missao_atual;
 const primary=d.chakras[0],primaryC=primary?CHAKRAS[primary.chakra]:CHAKRAS.cardiaco;
 const chakraCards=d.chakras.map(chakraBlock).join('');
 return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jogo da Alma — Solução · ${esc(d.nome)}</title><style>${STYLE}</style></head><body><main class="wrapper">
 <header class="hero"><div class="mandala">🌈</div><div><div class="kicker">Jogo da Alma · Solução de ${esc(d.nome)}</div><h1>Do mapa para a <span>transformação</span></h1><p class="hero-sub">${esc(d.resumo)}</p><div class="steps"><div class="step"><div class="step-num">1</div><div><b>Compreender</b><span>Localizar o gargalo real.</span></div></div><div class="step"><div class="step-num">2</div><div><b>Treinar</b><span>Desenvolver KCM na prática.</span></div></div><div class="step"><div class="step-num">3</div><div><b>Ajustar</b><span>Usar a realidade como feedback.</span></div></div></div></div></header>
 <section class="topline"><article class="card top-card primary"><div class="ico" style="background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.2)">🧭</div><div><div class="label">Ponte diagnóstico → solução</div><p>${esc(d.resumo)}</p></div></article><article class="card top-card"><div class="ico">🎯</div><div><div class="label">Objetivo geral</div><h2>${esc(d.objetivo_geral)}</h2></div></article><article class="card top-card"><div class="ico" style="background:${primaryC.soft};border-color:${primaryC.color}">👣</div><div><div class="label">Próxima jogada</div><p>${esc(plan.agora)}</p></div></article></section>
 <section class="main-grid"><article class="card content"><div class="section-title"><div class="kicker">Mapa de desenvolvimento</div><h2>A jornada prática da nova versão</h2><p>Cada bloco transforma o diagnóstico em capacidade, ação observável e aprendizado.</p></div>
  <section class="block">${blockHeader(1,'Onde preciso me desenvolver?','Chakras prioritários e KCM','Conhecimento, Capacidade e Motivo mostram onde concentrar energia primeiro.')}<div class="block-body">${chakraCards}</div></section>
  <section class="block">${blockHeader(2,'Como as partes trabalham juntas?','Integração dos chakras','A solução ganha força quando as capacidades deixam de operar isoladamente.')}<div class="block-body"><h3>${esc(integ.titulo)}</h3><div class="sequence" style="margin-top:12px">${integ.sequencia.map((s,i)=>`<div class="seq"><span class="seq-num">${i+1}</span><span>${esc(s)}</span></div>`).join('')}</div><div class="principle">${esc(integ.principio)}</div></div></section>
  <section class="block">${blockHeader(3,'Qual é a próxima jogada?','Plano de ação','Começar pequeno, preparar o contexto e revisar o que a experiência ensinou.')}<div class="block-body two"><div class="box action"><h3>Agora</h3><p>${esc(plan.agora)}</p></div><div class="box"><h3>Preparar</h3><p>${esc(plan.preparar)}</p></div><div class="box"><h3>Durante</h3><ul>${lis(plan.durante)}</ul></div><div class="box"><h3>Depois</h3><ul>${lis(plan.depois)}</ul></div></div></section>
  <section class="block">${blockHeader(4,'Como saberei o que ajustar?','Feedback da realidade','A resposta externa não define seu valor; ela oferece dados para a próxima ação.')}<div class="block-body"><p>${esc(fb.explicacao)}</p><div class="loop">${fb.loop.map((s,i)=>`<div class="loop-step"><b>${i+1}</b>${esc(s)}</div>`).join('')}</div><div class="box"><h3>Possíveis ajustes</h3><ul>${lis(fb.exemplos_ajuste)}</ul></div></div></section>
  <section class="block">${blockHeader(5,'O que define vitória agora?','Missão atual','Um critério observável mantém a transformação ligada àquilo que você controla.')}<div class="block-body"><div class="goal" style="--c:var(--gold);--soft:#FFF5D7"><b>${esc(miss.titulo)}</b>${esc(miss.descricao)}</div><div class="box"><h3>✅ Critério de vitória</h3><p>${esc(miss.criterio_vitoria)}</p></div></div></section>
  <section class="final"><div class="label">Síntese da solução</div><h2>${esc(d.frase_final)}</h2></section>
 </article></section>
 </main></body></html>`;
}

function extractJSONObject(raw){
 const input=String(raw||'').trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/i,'');
 const start=input.indexOf('{');
 if(start<0)throw new Error('A resposta não contém um objeto JSON.');
 let depth=0,inString=false,escaped=false;
 for(let i=start;i<input.length;i++){
  const char=input[i];
  if(inString){
   if(escaped)escaped=false;
   else if(char==='\\')escaped=true;
   else if(char==='"')inString=false;
   continue;
  }
  if(char==='"'){inString=true;continue}
  if(char==='{')depth++;
  if(char==='}'&&--depth===0)return input.slice(start,i+1);
 }
 throw new Error('A resposta JSON veio incompleta. Tente gerar novamente.');
}

const LOADING=['Lendo o diagnóstico atual...','Extraindo os chakras prioritários...','Separando Conhecimento, Capacidade e Motivo...','Aprofundando gargalos...','Construindo estratégias e treinos...','Definindo feedback e critério de vitória...','Montando sua solução visual...'];

class SolucaoDaAlma{
 constructor(){this.apiKey=localStorage.getItem('ja_sol_api_key')||localStorage.getItem('ja_diag_api_key')||'';this.model=localStorage.getItem('ja_sol_model')||localStorage.getItem('ja_diag_model')||'openai/gpt-5.5';this.report='';this.lastName='';this.busy=false;this.i=0;this.timer=null;this.toastTimer=null;this.init()}
 init(){['settingsToggle','settingsPanel','apiKeyInput','modelInput','saveSettingsBtn','userInput','charCount','generateBtn','statusBox','loadingText','loadingCount','errorMsg','toast','resultSection','resultFrame','downloadHtmlBtn','openTabBtn','newAnalysisBtn','ctaBtn'].forEach(id=>this[id]=document.getElementById(id));this.apiKeyInput.value=this.apiKey;this.modelInput.value=this.model;this.bind();if(!this.apiKey)this.settingsPanel.classList.add('open')}
 bind(){this.settingsToggle.onclick=()=>this.settingsPanel.classList.toggle('open');this.saveSettingsBtn.onclick=()=>this.save();this.generateBtn.onclick=()=>this.generate();this.userInput.oninput=()=>this.charCount.textContent=this.userInput.value?`${this.userInput.value.length.toLocaleString('pt-BR')} caracteres`:'';this.userInput.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))this.generate()};this.downloadHtmlBtn.onclick=()=>this.download();this.openTabBtn.onclick=()=>this.open();this.newAnalysisBtn.onclick=()=>this.reset();this.ctaBtn.onclick=()=>{document.getElementById('ferramenta').scrollIntoView({behavior:'smooth'});setTimeout(()=>this.userInput.focus(),400)}}
 save(){this.apiKey=this.apiKeyInput.value.trim();this.model=this.modelInput.value.trim()||'openai/gpt-5.5';localStorage.setItem('ja_sol_api_key',this.apiKey);localStorage.setItem('ja_sol_model',this.model);this.settingsPanel.classList.remove('open');this.showToast(this.apiKey?'Configurações salvas.':'Modelo salvo. Adicione uma chave antes de gerar.')}
 showToast(message){if(!this.toast)return;clearTimeout(this.toastTimer);this.toast.textContent=message;this.toast.classList.add('show');this.toastTimer=setTimeout(()=>this.toast.classList.remove('show'),2800)}
 setBusy(value){this.busy=value;this.generateBtn.disabled=value;this.userInput.disabled=value;this.settingsToggle.disabled=value;this.generateBtn.setAttribute('aria-busy',String(value))}
 loadingStart(){this.i=0;this.loadingText.textContent=LOADING[0];this.loadingCount.textContent='';this.timer=setInterval(()=>{this.i=(this.i+1)%LOADING.length;this.loadingText.textContent=LOADING[this.i]},2300)}
 loadingStop(){clearInterval(this.timer);this.timer=null}
 async generate(){let input=this.userInput.value.trim();if(this.busy)return;if(!this.apiKey){this.settingsPanel.classList.add('open');this.error('Configure sua chave de API primeiro.');this.apiKeyInput.focus();return}if(input.length<500){this.error('Cole o diagnóstico completo. O texto parece curto demais para ser o output atual.');this.userInput.focus();return}this.setBusy(true);this.errorMsg.style.display='none';this.resultSection.style.display='none';this.statusBox.style.display='flex';this.loadingStart();
 try{let raw=await this.call(`DIAGNÓSTICO ATUAL — use como fonte:\n\n${input}`);let data=this.parse(raw);this.report=buildDoc(data);this.lastName=data.nome;this.resultFrame.srcdoc=this.report;this.resultSection.style.display='block';setTimeout(()=>this.resultSection.scrollIntoView({behavior:'smooth'}),150)}
 catch(e){this.error(e.message)}
 finally{this.loadingStop();this.statusBox.style.display='none';this.setBusy(false)}}
 async call(content){let r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${this.apiKey}`,'HTTP-Referer':location.href,'X-Title':'Jogo da Alma Solução'},body:JSON.stringify({model:this.model,messages:[{role:'system',content:SYSTEM_PROMPT},{role:'user',content}],stream:true,max_tokens:12000,temperature:.65})});if(!r.ok){let e=await r.json().catch(()=>({}));throw new Error(e.error?.message||`Erro ${r.status}`)}let rd=r.body.getReader(),dec=new TextDecoder(),buf='',full='';while(true){let {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let lines=buf.split('\n');buf=lines.pop()||'';for(let line of lines){let t=line.trim();if(!t.startsWith('data: '))continue;let p=t.slice(6);if(p==='[DONE]')continue;try{let j=JSON.parse(p),d=j.choices?.[0]?.delta?.content||'';full+=d;this.loadingCount.textContent=` · ${full.length.toLocaleString('pt-BR')} caracteres`}catch{}}}return full}
 parse(raw){let d;try{d=JSON.parse(extractJSONObject(raw))}catch(error){if(error instanceof SyntaxError)throw new Error('A IA devolveu JSON inválido. Tente gerar novamente.');throw error}validateSolution(d);return normalizeSolution(d)}
 error(s){this.errorMsg.textContent=s;this.errorMsg.style.display='block'}
 slug(value){return fold(value).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,48)}
 download(){if(!this.report)return;let b=new Blob([this.report],{type:'text/html;charset=utf-8'}),a=document.createElement('a'),url=URL.createObjectURL(b);a.href=url;a.download=`jogo-da-alma-solucao-${this.slug(this.lastName)||'relatorio'}.html`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 open(){if(!this.report)return;let url=URL.createObjectURL(new Blob([this.report],{type:'text/html;charset=utf-8'})),tab=window.open(url,'_blank');if(!tab)this.error('O navegador bloqueou a nova aba. Permita pop-ups e tente novamente.');else setTimeout(()=>URL.revokeObjectURL(url),60000)}
 reset(){this.userInput.value='';this.charCount.textContent='';this.resultSection.style.display='none';this.errorMsg.style.display='none';this.resultFrame.removeAttribute('srcdoc');this.report='';this.lastName='';this.userInput.focus()}
}
document.addEventListener('DOMContentLoaded',()=>new SolucaoDaAlma());
