
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* tabs */
const tabs=[...document.querySelectorAll('.tabs button')];
function openTab(id){tabs.forEach(b=>{const on=b.dataset.t===id;b.setAttribute('aria-selected',on);document.getElementById(b.dataset.t).hidden=!on})}
tabs.forEach(b=>b.addEventListener('click',()=>{openTab(b.dataset.t);try{history.replaceState(null,'','#'+b.dataset.t)}catch(e){}}));
const fromHash=()=>{const id=location.hash.slice(1);if(tabs.some(b=>b.dataset.t===id))openTab(id)};
if(tabs.length){fromHash();addEventListener('hashchange',fromHash)}

/* structure */
if($('#structList')){
const struct=[
['3.1 Introduction','Purpose of the chapter and a roadmap of its sections.',['Restate the research objectives briefly','Explain how the chapter is organised']],
['3.2 Research design','The overall strategy and why it fits the research questions.',['Name the approach: experimental, design science, system development or empirical','Justify the choice against alternatives','State the research philosophy if your faculty expects it']],
['3.3 Research framework','The operational plan, usually as a diagram.',['Show phases, activities, methods and deliverables','Map every objective to at least one phase','Explain how outputs of one phase feed the next']],
['3.4 Phase-by-phase description','One subsection per phase.',['Activities carried out and why','Methods, techniques and tools used','Expected output of the phase']],
['3.5 Data collection or dataset','Where the data comes from and how it is prepared.',['Source, size, attributes and licence','Sampling or data-splitting strategy','Pre-processing and cleaning steps','Ethics approval and consent where people are involved']],
['3.6 Proposed method or system development','How the artefact, model or system is built.',['Architecture, algorithm or model design','Development model such as Agile or Waterfall, with justification','Requirements and design artefacts']],
['3.7 Experimental setup','What is needed to repeat your study.',['Hardware and software environment','Parameter settings and configurations','Baselines and comparison methods']],
['3.8 Evaluation and validation','How you will know whether it works.',['Metrics with definitions or formulas','Statistical tests or validation approach','User testing or expert evaluation where relevant','Threats to validity and how you reduce them']],
['3.9 Summary','A short recap that leads into Chapter 4.',['Summarise the plan in a few sentences','Point to where the results will be reported']]];
$('#structList').innerHTML=struct.map(([h,d,l])=>`<details class="sec"><summary>${h}</summary><div>${d}<ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div></details>`).join('');

}
/* framework builder */
if($('#fwRows')){
const sample=[
{o:'RO1: To identify features that distinguish phishing URLs',p:'Phase 1: Preliminary study',m:'Systematic literature review; feature analysis',d:'List of candidate features and research gap'},
{o:'RO2: To develop a hybrid deep learning model for phishing detection',p:'Phase 2: Model design and development',m:'Data pre-processing; CNN-LSTM in Python with TensorFlow',d:'Trained detection model'},
{o:'RO3: To evaluate the model against existing approaches',p:'Phase 3: Evaluation',m:'10-fold cross-validation; accuracy, precision, recall, F1; paired t-test',d:'Performance comparison and validated results'}];
let fw=store.get('c3-fw',null)||JSON.parse(JSON.stringify(sample));
const F=[['o','Objective'],['p','Phase'],['m','Activities and methods'],['d','Deliverable']];
function renderRows(){
  $('#fwRows').innerHTML=fw.map((r,i)=>`<div class="fwrow">${F.map(([k,l])=>`<div><label for="fw-${i}-${k}">${l}</label><textarea id="fw-${i}-${k}" data-i="${i}" data-k="${k}">${esc(r[k])}</textarea></div>`).join('')}<button class="del" data-del="${i}" aria-label="Remove objective ${i+1}">×</button></div>`).join('');
  renderOut();
}
function renderOut(){
  $('#fwOut').innerHTML=fw.length?`<div class="fwline fwhead">${F.map(([,l])=>`<div>${l}</div>`).join('')}</div>`+fw.map(r=>`<div class="fwline">${F.map(([k,l])=>`<div data-l="${l}">${esc(r[k]||'—')}</div>`).join('')}</div>`).join(''):'<p class="small">Add an objective to start your framework.</p>';
  store.set('c3-fw',fw);
}
$('#fwRows').addEventListener('input',e=>{const t=e.target;if(t.dataset.k){fw[+t.dataset.i][t.dataset.k]=t.value;renderOut()}});
$('#fwRows').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){fw.splice(+b.dataset.del,1);renderRows()}});
$('#fwAdd').addEventListener('click',()=>{fw.push({o:`RO${fw.length+1}: `,p:`Phase ${fw.length+1}: `,m:'',d:''});renderRows()});
$('#fwReset').addEventListener('click',()=>{fw=JSON.parse(JSON.stringify(sample));renderRows();msg('Sample loaded')});
function msg(t){$('#fwMsg').textContent=t;setTimeout(()=>$('#fwMsg').textContent='',2500)}
$('#fwCopy').addEventListener('click',async()=>{const txt=fw.map(r=>`${r.o}\n  Phase: ${r.p}\n  Methods: ${r.m}\n  Deliverable: ${r.d}`).join('\n\n');try{await navigator.clipboard.writeText(txt);msg('Copied')}catch(e){msg('Copy not allowed here')}});
renderRows();

}
/* selector */
if($('#selQs')){
const A={
exp:{n:'Experimental research',d:'Suits studies that propose or improve an algorithm or model and measure its performance against baselines under controlled conditions.',s:'Dataset, pre-processing, proposed method, experimental setup, metrics, statistical tests',r:'Wohlin et al. (2012); Zobel (2014)'},
dev:{n:'System development research',d:'Suits studies whose main contribution is a working system or application that solves a practical problem, evaluated through testing and user acceptance.',s:'Requirements, development model (Agile, Waterfall), design, implementation, testing, usability evaluation',r:'Dawson (2015); Oates et al. (2022)'},
dsr:{n:'Design science research',d:'Suits studies that build and evaluate an artefact (model, framework, method or system) in a real problem context and contribute design knowledge.',s:'Problem identification, objectives of a solution, design and development, demonstration, evaluation, communication',r:'Hevner et al. (2004); Peffers et al. (2007)'},
emp:{n:'Empirical research (survey, case study, interviews)',d:'Suits studies that explain or understand how people, organisations or practices use technology, using quantitative or qualitative data.',s:'Population and sampling, instrument design, pilot test, data collection, statistical or thematic analysis, validity and reliability',r:'Creswell and Creswell; Oates et al. (2022)'}};
const Q=[
['What is the main contribution of your study?',[['exp','A new or improved algorithm or model'],['dev','A working system or application'],['dsr','An artefact plus knowledge about its design'],['emp','An understanding of users, practice or adoption']]],
['How will you evaluate it?',[['exp','Benchmarks and performance metrics'],['dev','Functional and user acceptance testing'],['dsr','Demonstration and evaluation in a real context'],['emp','Statistical or thematic analysis of responses']]],
['Where does your data come from?',[['exp','Public or collected datasets'],['dev','Requirements from stakeholders and users'],['dsr','An organisation or problem setting'],['emp','Survey respondents or interview participants']]]];
let ans=store.get('c3-sel',{});
$('#selQs').innerHTML=Q.map(([q,o],i)=>`<fieldset class="q" style="border:0;padding:0;margin:0 0 20px"><p>${i+1}. ${q}</p><div class="opts">${o.map(([k,t])=>`<label><input type="radio" name="q${i}" value="${k}" ${ans[i]===k?'checked':''}><span>${t}</span></label>`).join('')}</div></fieldset>`).join('');
function renderSel(){
  const v=Object.values(ans);if(v.length<Q.length){$('#selRes').innerHTML=`<p class="small">${Q.length-v.length} question(s) left.</p>`;return}
  const c={};v.forEach(k=>c[k]=(c[k]||0)+1);const top=Object.keys(c).sort((a,b)=>c[b]-c[a]);const r=A[top[0]];
  const mix=c[top[0]]<2?'<p class="small">Your answers point in different directions, so a combined design may fit. Discuss it with your supervisor.</p>':'';
  $('#selRes').innerHTML=`<div class="result"><span class="small">Suggested approach</span><h4>${r.n}</h4><p>${r.d}</p><p><b>Typical Chapter 3 sections:</b> ${r.s}</p><p class="small"><b>Start reading:</b> ${r.r}</p>${mix}</div>`;
}
$('#selQs').addEventListener('change',e=>{ans[+e.target.name.slice(1)]=e.target.value;store.set('c3-sel',ans);renderSel()});
renderSel();

}
/* checklist */
if($('#chkList')){
const C=[['Structure',['The chapter opens by linking back to the research objectives','The research design is named and justified against alternatives','A research framework diagram is included','Every objective maps to a phase, method and deliverable','Each phase describes its activities and outputs']],
['Data and development',['Data sources, size and characteristics are described','Pre-processing and cleaning steps are explained','The development model or proposed method is justified','Ethical considerations such as consent and data privacy are addressed']],
['Evaluation',['The hardware and software environment is specified','Baselines or comparison methods are identified','Evaluation metrics are defined, with formulas where relevant','The statistical test or validation strategy is stated','Threats to validity and limitations are discussed']],
['Writing',['The tense is correct: future for a proposal, past for the thesis','The chapter ends with a summary that leads into Chapter 4']]];
let done=store.get('c3-chk',[]);const total=C.reduce((n,g)=>n+g[1].length,0);
let idx=0;$('#chkList').innerHTML=C.map(([g,items])=>`<p class="grp">${g}</p><ul class="chk">${items.map(t=>{const i=idx++;return `<li><label><input type="checkbox" data-c="${i}" ${done.includes(i)?'checked':''}><span>${t}</span></label></li>`}).join('')}</ul>`).join('');
function renderChk(){const p=Math.round(done.length/total*100);$('#chkPct').textContent=`${done.length} of ${total} · ${p}%`;$('#chkBar').style.width=p+'%';store.set('c3-chk',done)}
$('#chkList').addEventListener('change',e=>{const i=+e.target.dataset.c;done=e.target.checked?[...done,i]:done.filter(x=>x!==i);renderChk()});
$('#chkClear').addEventListener('click',()=>{done=[];document.querySelectorAll('#chkList input').forEach(x=>x.checked=false);renderChk()});
renderChk();

}
/* phrases */
if($('#phrList')){
const P=[['Introducing the chapter',['This chapter describes the methodology used to achieve the objectives stated in Chapter 1.','The chapter is organised as follows: Section 3.2 presents the research design, Section 3.3 the research framework, and Section 3.4 the phases of the study.']],
['Research design',['This study adopts a [quantitative experimental] research design to [evaluate the performance of the proposed model].','A [design science] approach was chosen because the study aims to [build and evaluate an artefact that addresses a real organisational problem].','Compared with [alternative approach], this design allows [controlled comparison against existing methods].']],
['Research framework',['The research framework consists of [four] phases, each aligned with a specific research objective, as shown in Figure 3.1.','The output of Phase [1] serves as the input to Phase [2], ensuring that each stage builds on the previous one.']],
['Data and setup',['The dataset was obtained from [source] and contains [N] instances described by [M] attributes.','Prior to training, the data was [normalised, cleaned of duplicates and split into 70% training and 30% testing sets].','All experiments were conducted on [hardware specification] using [software and version].']],
['Evaluation and validity',['The performance of the proposed [model] was measured using [accuracy, precision, recall and F1-score].','A [paired t-test] at a significance level of [0.05] was used to determine whether the differences were statistically significant.','To reduce threats to [internal] validity, [the same data splits and parameter settings were applied to all methods].']]];
$('#phrList').innerHTML=P.map(([g,l])=>`<p class="grp">${g}</p><div class="phr">${l.map(t=>`<div><span>${esc(t)}</span><button data-p="${esc(t)}">Copy</button></div>`).join('')}</div>`).join('');
$('#phrList').addEventListener('click',async e=>{const b=e.target.closest('[data-p]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.p);b.textContent='Copied'}catch(x){b.textContent='Select the text'}setTimeout(()=>b.textContent='Copy',1800)});

}
/* activity 2 */
if($('#revealBtn')){
$('#revealBtn').addEventListener('click',e=>{const a=$('#ans');a.hidden=!a.hidden;e.target.setAttribute('aria-expanded',!a.hidden);e.target.textContent=a.hidden?'Reveal answers':'Hide answers'});

}
/* references */
if($('#refList')){
const R=[['Writing','Zobel, J. (2014). Writing for Computer Science (3rd ed.). Springer.','Writing for Computer Science Zobel'],
['Methods textbook','Oates, B. J., Griffiths, M., & McLean, R. (2022). Researching Information Systems and Computing (2nd ed.). SAGE.','Researching Information Systems and Computing Oates'],
['Student guide','Dawson, C. W. (2015). Projects in Computing and Information Systems: A Student\'s Guide (3rd ed.). Pearson.','Projects in Computing and Information Systems Dawson'],
['Research design','Creswell, J. W., & Creswell, J. D. Research Design: Qualitative, Quantitative, and Mixed Methods Approaches. SAGE.','Creswell Research Design Qualitative Quantitative Mixed Methods'],
['Design science','Hevner, A. R., March, S. T., Park, J., & Ram, S. (2004). Design science in information systems research. MIS Quarterly, 28(1), 75–105.','Hevner 2004 Design science in information systems research'],
['Design science','Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A design science research methodology for information systems research. Journal of Management Information Systems, 24(3), 45–77.','Peffers 2007 design science research methodology'],
['Experiments','Wohlin, C., Runeson, P., Höst, M., Ohlsson, M. C., Regnell, B., & Wesslén, A. (2012). Experimentation in Software Engineering. Springer.','Wohlin Experimentation in Software Engineering'],
['Literature review','Kitchenham, B., & Charters, S. (2007). Guidelines for performing systematic literature reviews in software engineering. EBSE Technical Report.','Kitchenham Charters 2007 guidelines systematic literature reviews software engineering']];
$('#refList').innerHTML=R.map(([k,c,q])=>`<li><span class="k">${k}</span><p>${esc(c)}</p><a href="https://scholar.google.com/scholar?q=${encodeURIComponent(q)}">Find on Google Scholar</a></li>`).join('');
}

/* prompt list copy */
if($('#promptList')){$('#promptList').addEventListener('click',async e=>{const b=e.target.closest('[data-p]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.p);b.textContent='Copied'}catch(x){b.textContent='Select the text'}setTimeout(()=>b.textContent='Copy',1800)})}
/* prompt builder */
if($('#pbForm')){
const v=id=>$('#'+id).value.trim();
const req=['pbTitle','pbTask'];
$('#pbForm').addEventListener('submit',e=>{e.preventDefault();
  const miss=req.filter(id=>!v(id));req.forEach(id=>$('#'+id).classList.toggle('bad',!v(id)));
  if(miss.length){$('#pbErr').textContent='Please complete the research title and specific task.';return}
  $('#pbErr').textContent='';
  const L=[`Act as a ${v('pbRole').toLowerCase()} in Computer Science.`,`I am working on Chapter 3 (Research Methodology) of my ${v('pbDoc')}, specifically the section "${v('pbSec')}".`,'',`Research title: ${v('pbTitle')}`];
  if(v('pbObj'))L.push(`Research objectives: ${v('pbObj')}`);
  if(v('pbMeth'))L.push(`Research design or methodology: ${v('pbMeth')}`);
  L.push('',`Action: ${v('pbAct')}.`,`Specific task: ${v('pbTask')}`);
  if(v('pbSrc'))L.push('','Material:','"""',v('pbSrc'),'"""','Rely only on the material above for specific facts and references. Do not invent citations, data or results.');
  else L.push('','Do not invent citations, data or results. Flag anything I should verify.');
  L.push('',`Write in ${v('pbLang')}, with a tone that is ${v('pbTone').toLowerCase()}.`,`Format: ${v('pbFmt')}.`,`Length: ${v('pbLen')}.`);
  if(v('pbAdd'))L.push(`Additional requirements: ${v('pbAdd')}`);
  L.push('','End with a short list of assumptions you made and points I should check with my supervisor.');
  $('#pbOut').textContent=L.join('\n');
});
$('#pbClear').addEventListener('click',()=>{$('#pbForm').reset();$('#pbOut').textContent='Your prompt will appear here.';$('#pbErr').textContent='';document.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'))});
$('#pbCopy').addEventListener('click',async()=>{const t=$('#pbOut').textContent;const m=$('#pbMsg');if(t.startsWith('Your prompt')){m.textContent='Generate a prompt first';return}try{await navigator.clipboard.writeText(t);m.textContent='Prompt copied successfully'}catch(e){m.textContent='Select the text to copy'}setTimeout(()=>m.textContent='',2500)});
}
/* ML metric selector */
if($('#mres')){
const g=n=>{const x=document.querySelector(`input[name=${n}]:checked`);return x?x.value:''};
const show=()=>{const t=g('mtask');const c=t==='bin'||t==='multi';document.querySelectorAll('.q.cls').forEach(q=>q.hidden=!c);document.querySelectorAll('.q.clu').forEach(q=>q.hidden=t!=='clu')};
const T={
bin:{bal:['Accuracy','F1-score','ROC-AUC'],imb:['F1-score (positive class)','PR-AUC','Matthews correlation coefficient (MCC)','Balanced accuracy']},
multi:{bal:['Accuracy','Macro-F1','Per-class precision and recall'],imb:['Macro-F1','Weighted-F1','Per-class recall','MCC (multi-class)','Balanced accuracy']},
reg:['MAE','RMSE','R²'],det:['mAP@0.5','mAP@[0.5:0.95]','Precision and recall at a stated IoU threshold'],seg:['IoU (Jaccard index)','Dice coefficient','Pixel accuracy (secondary)'],gen:['ROUGE (summarisation) or BLEU (translation)','BERTScore','Human evaluation of a sample']};
const S={'one-test':['McNemar\'s test','Uses the predictions of both models on the same test set.'],'one-cv':['Corrected resampled t-test or 5×2cv paired t-test','A standard paired t-test on overlapping CV folds is too optimistic (Nadeau &amp; Bengio, 2003; Dietterich, 1998).'],'multi-ds':['Wilcoxon signed-rank test','Non-parametric test across datasets (Demšar, 2006).'],'many':['Friedman test with Nemenyi or Holm post-hoc test','Present ranks with a critical difference diagram (Demšar, 2006).']};
function render(){show();const t=g('mtask'),cmp=g('mcmp');if(!t){$('#mres').innerHTML='';return}
let prim=[],sec=[],avoid=[],tips=[];
if(t==='bin'||t==='multi'){const b=g('mbal')||'bal';prim=T[t][b].slice();sec=['Confusion matrix'];
 if(b==='imb'){avoid.push('Accuracy on its own');tips.push('Evaluate on the original test distribution, never on resampled data.')}
 const cost=g('mcost');if(cost==='fn'){prim.unshift('Recall (sensitivity)');tips.push('Report recall at your chosen operating threshold, and how the threshold was chosen on validation data.')}
 if(cost==='fp'){prim.unshift('Precision');sec.push('Specificity');tips.push('Report precision at your operating threshold and the false positive rate.')}
 if(t==='multi')tips.push('State whether averages are macro, weighted or micro.');if(t==='bin'&&b==='bal')sec.push('Precision and recall');}
else if(t==='clu'){prim=g('mlab')==='y'?['Adjusted Rand Index (ARI)','Normalised Mutual Information (NMI)']:['Silhouette score','Davies–Bouldin index','Calinski–Harabasz index'];tips.push('Justify the number of clusters, e.g. with the elbow method or silhouette analysis.')}
else{prim=T[t].slice();if(t==='reg'){sec=['MAPE (only if no target is zero)','Residual plots'];tips.push('RMSE penalises large errors more than MAE; report both.')}
 if(t==='det'){sec=['Inference speed (FPS) if real-time'];tips.push('State the IoU threshold and dataset protocol, e.g. COCO-style evaluation.')}
 if(t==='gen'){avoid.push('Relying only on automatic metrics');tips.push('Describe the human evaluation protocol: raters, criteria and agreement.')}}
tips.push('Repeat experiments with several seeds and report mean ± standard deviation.');
const st=cmp?`<p><b>Statistical test:</b> ${S[cmp][0]}. <span class="small">${S[cmp][1]}</span></p>`:'<p class="small">Answer question 4 to get a statistical test.</p>';
$('#mres').innerHTML=`<div class="result"><span class="small">Suggested for your study</span><h4>${prim.join(', ')}</h4>${sec.length?`<p><b>Also report:</b> ${sec.join(', ')}</p>`:''}${avoid.length?`<p><b>Avoid:</b> ${avoid.join(', ')}</p>`:''}${st}<p><b>Tips:</b></p><ul>${tips.map(x=>`<li>${x}</li>`).join('')}</ul><p class="small">See the <a href="evaluation.html">evaluation page</a> for formulas.</p></div>`}
$('#ml-metric').addEventListener('change',render);render();}

/* leakage checker */
if($('#lres')){
const fixes=['Split first, then fit scalers and imputers on training data only (use a pipeline).','Apply SMOTE or oversampling to the training fold only, inside cross-validation.','Run feature selection inside each training fold.','Use group k-fold or split by entity so no group appears on both sides.','Remove exact duplicates before splitting and check for near-duplicates.','Use a forward-chaining, time-based split and build features from past data only.','Tune on validation data or inner folds; evaluate on the test set once.','Remove features that are not available at prediction time (target leakage).','Augment training data only, after splitting.','Keep the test set locked until the final evaluation.'];
const items=[...document.querySelectorAll('.leakq li')];
function r(){let ans=0,risk=0,unsure=0;items.forEach((li,i)=>{const x=li.querySelector('input:checked');const f=li.querySelector('.fix');if(!x){f.hidden=true;return}ans++;const bad=x.value===li.dataset.risk;const ns=x.value==='ns';if(bad)risk++;if(ns)unsure++;f.hidden=!(bad||ns);f.textContent=(bad?'Risk: ':'Check this: ')+fixes[i]});
 let lvl='—',col='var(--mut)';if(ans){if(risk>=2){lvl='High risk';col='#c0392b'}else if(risk===1||unsure>=2){lvl='Moderate risk';col='#d35400'}else{lvl='Low risk';col='#1e8449'}}
 $('#lres').innerHTML=`<h4>${ans} of ${items.length} answered</h4><p><span class="lvl" style="background:${col}">${lvl}</span> ${risk} risk(s) found, ${unsure} item(s) to check.</p><p class="small">${ans<items.length?'Answer all questions for a complete assessment.':'Describe how you prevented each risk in the data splitting section of Chapter 3.'}</p>`}
$('#ml-leak').addEventListener('change',r);$('#lclear').addEventListener('click',()=>{document.querySelectorAll('.leakq input').forEach(x=>x.checked=false);r()});r();}

/* ML checklist */
if($('#mlList')){
const C=[['Problem and data',['The ML task, target variable and success criteria are defined','Dataset source, version, licence and access date are stated','Dataset size, features and class distribution are reported','Ethics approval and data protection are addressed where people\'s data is used']],
['Splitting and pre-processing',['The split strategy is justified, with exact ratios or folds','All pre-processing is fitted on training data only','Imbalance handling is described and applied to training data only','Duplicates and group or temporal leakage have been checked']],
['Models and experiments',['The proposed model architecture or algorithm is described in enough detail to implement','Trivial, classical and state-of-the-art baselines are included and re-run','Hyperparameter search space, method and budget are reported','Tuning uses validation data or inner folds only','An ablation study is planned for each key component']],
['Evaluation',['Metrics are defined with formulas and justified for the task','Results will be reported as mean ± SD over several runs','A suitable statistical test and significance level are stated','The test set is used only once, for the final evaluation']],
['Reproducibility',['Hardware, software and library versions are listed','Random seeds and number of runs are stated','Code and configuration will be shared or archived','Threats to validity are discussed with mitigations']]];
let d=store.get('c3-mlchk',[]);let n=0;const tot=C.reduce((a,g)=>a+g[1].length,0);
$('#mlList').innerHTML=C.map(([g,it])=>`<p class="grp">${g}</p><ul class="chk">${it.map(t=>{const i=n++;return `<li><label><input type="checkbox" data-c="${i}" ${d.includes(i)?'checked':''}><span>${t}</span></label></li>`}).join('')}</ul>`).join('');
const rr=()=>{const p=Math.round(d.length/tot*100);$('#mlPct').textContent=`${d.length} of ${tot} · ${p}%`;$('#mlBar').style.width=p+'%';store.set('c3-mlchk',d)};
$('#mlList').addEventListener('change',e=>{const i=+e.target.dataset.c;d=e.target.checked?[...d,i]:d.filter(x=>x!==i);rr()});
$('#mlClear').addEventListener('click',()=>{d=[];document.querySelectorAll('#mlList input').forEach(x=>x.checked=false);rr()});rr();}

/* setup generator */
if($('#sForm')){
const F=[['cpu','CPU','Intel Core i9-13900K'],['gpu','GPU','NVIDIA GeForce RTX 4090 (24 GB)'],['ram','RAM','64 GB'],['os','Operating system','Ubuntu 22.04 LTS'],['lang','Language and version','Python 3.11'],['libs','Main libraries and versions','TensorFlow 2.15, scikit-learn 1.4, Optuna 3.6'],['data','Dataset','PhishTank URL dataset (100,000 instances)'],['split','Data split','stratified 10-fold cross-validation'],['runs','Runs and seeds','5 runs with random seeds 0 to 4'],['tune','Tuning method','Bayesian optimisation with Optuna (50 trials) on inner validation folds'],['opt','Optimiser and learning rate','Adam with a learning rate of 0.001'],['batch','Batch size','64'],['ep','Epochs and stopping','a maximum of 100 epochs with early stopping (patience of 10 epochs)']];
const sample=Object.fromEntries(F.map(f=>[f[0],f[2]]));let v=Object.assign({},sample,store.get('c3-setup',{}));
$('#sForm').innerHTML=F.map(([k,l])=>`<div class="fld"><label for="s-${k}">${l}</label><input id="s-${k}" data-k="${k}" value="${esc(v[k]||'')}"></div>`).join('');
const para=()=>`All experiments were conducted on a workstation equipped with ${v.cpu}, ${v.ram} of RAM and ${v.gpu}, running ${v.os}. The models were implemented in ${v.lang} using ${v.libs}. The ${v.data} was evaluated using ${v.split}. Hyperparameters were tuned using ${v.tune}. The models were trained using ${v.opt}, a batch size of ${v.batch} and ${v.ep}. Each experiment was repeated over ${v.runs}, and results are reported as the mean and standard deviation.`;
const ren=()=>{$('#sOut').innerHTML=`<h3 style="margin-top:20px">Table 3.x Experimental setup</h3><div class="tblwrap"><table class="tbl"><tbody>${F.map(([k,l])=>`<tr><td>${l}</td><td>${esc(v[k]||'—')}</td></tr>`).join('')}</tbody></table></div><h3 style="margin-top:20px">Paragraph</h3><div class="excerpt good"><p id="sPara">${esc(para())}</p></div>`;store.set('c3-setup',v)};
$('#sForm').addEventListener('input',e=>{if(e.target.dataset.k){v[e.target.dataset.k]=e.target.value;ren()}});
$('#sReset').addEventListener('click',()=>{v=Object.assign({},sample);F.forEach(([k])=>$('#s-'+k).value=v[k]);ren()});
$('#sCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(para());$('#sMsg').textContent='Copied'}catch(e){$('#sMsg').textContent='Select the text to copy'}setTimeout(()=>$('#sMsg').textContent='',2500)});ren();}
/* alumni filter */
if(document.querySelector('[data-chip]')){
const chips=[...document.querySelectorAll('[data-chip]')],cards=[...document.querySelectorAll('.acard')];
function apply(k){chips.forEach(c=>c.setAttribute('aria-pressed',c.dataset.chip===k));let n=0;cards.forEach(c=>{const on=k==='all'||c.dataset.f.split(' ').includes(k);c.hidden=!on;if(on)n++});
document.querySelectorAll('.grouph').forEach(h=>{const grid=h.nextElementSibling;const any=[...grid.children].some(c=>!c.hidden);h.hidden=!any;grid.hidden=!any});$('#anone').hidden=n>0}
chips.forEach(c=>c.addEventListener('click',()=>{apply(c.dataset.chip);try{history.replaceState(null,'','#'+c.dataset.chip)}catch(e){}}));
const h0=location.hash.slice(1);apply(chips.some(c=>c.dataset.chip===h0)?h0:'all');}
}
