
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
/* case study framework explorer */
if($('#fxd')){
const bs=[...document.querySelectorAll('.fxb')];
const show=k=>{bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));const t=document.querySelector(`template[data-k="${k}"]`);$('#fxd').innerHTML=t?t.innerHTML:''};
bs.forEach(b=>b.addEventListener('click',()=>show(b.dataset.k)));show('p3');}
/* lightbox */
if($('#lb')){
const lb=$('#lb');let last=null;
const close=()=>{lb.hidden=true;if(last)last.focus()};
document.querySelectorAll('.gimg').forEach(b=>b.addEventListener('click',()=>{last=b;$('#lbimg').src=b.dataset.src;$('#lbimg').alt=b.dataset.cap;$('#lbcap').textContent=b.dataset.cap;lb.hidden=false;$('#lbx').focus()}));
$('#lbx').addEventListener('click',close);lb.addEventListener('click',e=>{if(e.target===lb)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)close()});}
/* grouped menu */
if($('.menubtn')){
const mb=$('.menubtn'),mn=$('#mnav'),gs=[...document.querySelectorAll('.ngrp')];
mb.addEventListener('click',()=>{const o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'});
gs.forEach(g=>{const b=g.querySelector('.gbtn');b.addEventListener('click',e=>{if(matchMedia('(max-width:960px)').matches)return;const o=!g.classList.contains('open');gs.forEach(x=>{x.classList.remove('open');x.querySelector('.gbtn').setAttribute('aria-expanded','false')});if(o){g.classList.add('open');b.setAttribute('aria-expanded','true')}e.stopPropagation()})});
document.addEventListener('click',e=>{if(!e.target.closest('.ngrp'))gs.forEach(x=>{x.classList.remove('open');x.querySelector('.gbtn').setAttribute('aria-expanded','false')})});
addEventListener('keydown',e=>{if(e.key==='Escape'){gs.forEach(x=>x.classList.remove('open'))}});}
/* start path */
if($('#stPct')){
let d=store.get('c3-path',[]);const boxes=[...document.querySelectorAll('[data-s]')];
const tr=store.get('c3-track','');if(tr){const r=document.querySelector(`input[name=track][value=${tr}]`);if(r)r.checked=true;document.body.classList.add('track-'+tr)}
document.querySelectorAll('input[name=track]').forEach(r=>r.addEventListener('change',()=>{document.body.classList.remove('track-ml','track-oth');document.body.classList.add('track-'+r.value);store.set('c3-track',r.value)}));
const T=[...document.querySelectorAll('.step h3')].map(h=>h.textContent);
const ren=()=>{boxes.forEach(b=>{const n=+b.dataset.s;b.checked=d.includes(n);b.closest('.step').classList.toggle('done',b.checked)});const p=Math.round(d.length/10*100);$('#stPct').textContent=p;$('#stBar').style.width=p+'%';
 const nx=[1,2,3,4,5,6,7,8,9,10].find(n=>!d.includes(n));$('#stNext').innerHTML=nx?`Next: <a href="#step${nx}">Step ${nx}, ${T[nx-1].toLowerCase()}</a>`:'All ten steps done. Send your chapter to your supervisor.';store.set('c3-path',d)};
boxes.forEach(b=>b.addEventListener('change',()=>{const n=+b.dataset.s;d=b.checked?[...d,n]:d.filter(x=>x!==n);ren()}));
$('#stClear').addEventListener('click',()=>{d=[];ren()});ren();}
/* dataset scorecard */
if($('#scTbl')){
const CR=[...document.querySelectorAll('#scCrit span')].map(s=>s.textContent);
const blank=()=>({names:['Dataset A','Dataset B','Dataset C'],sc:[[3,3,3,3,3,3],[3,3,3,3,3,3],[3,3,3,3,3,3]],on:[1,1,1,1,1,1]});
let S=store.get('c3-sc',null)||blank();
const tot=r=>S.sc[r].reduce((a,v,i)=>a+(S.on[i]?+v:0),0),max=()=>S.on.filter(Boolean).length*5;
function draw(){document.querySelectorAll('#scCrit input').forEach(c=>c.checked=!!S.on[+c.dataset.ci]);
 const cols=CR.map((c,i)=>S.on[i]?i:-1).filter(i=>i>=0);
 const best=S.names.length?S.names.map((_,r)=>tot(r)).indexOf(Math.max(...S.names.map((_,r)=>tot(r)))):-1;
 $('#scTbl').innerHTML=`<thead><tr><th>Dataset</th>${cols.map(i=>`<th>${esc(CR[i])}</th>`).join('')}<th>Total</th><th></th></tr></thead><tbody>${S.names.map((n,r)=>`<tr${r===best?' class="best"':''}><td><input data-n="${r}" value="${esc(n)}" aria-label="Dataset ${r+1} name"></td>${cols.map(i=>`<td><select data-r="${r}" data-c="${i}" aria-label="${esc(CR[i])} score for dataset ${r+1}">${[1,2,3,4,5].map(v=>`<option${v==S.sc[r][i]?' selected':''}>${v}</option>`).join('')}</select></td>`).join('')}<td class="tot">${tot(r)}/${max()}</td><td><button class="rm" data-rm="${r}" aria-label="Remove dataset ${r+1}">×</button></td></tr>`).join('')}</tbody>`;
 $('#scRes').innerHTML=S.names.length?`<div class="result"><span class="small">Highest score</span><h4>${esc(S.names[best])} · ${tot(best)}/${max()}</h4><p class="small">A score supports your choice but does not replace your reasoning. In Chapter 3, explain each criterion and why the chosen dataset meets it.</p></div>`:'';
 store.set('c3-sc',S)}
$('#scTbl').addEventListener('change',e=>{const t=e.target;if(t.dataset.r){S.sc[+t.dataset.r][+t.dataset.c]=+t.value;draw()}});
$('#scTbl').addEventListener('input',e=>{const t=e.target;if(t.dataset.n){S.names[+t.dataset.n]=t.value;store.set('c3-sc',S)}});
$('#scTbl').addEventListener('focusout',e=>{if(e.target.dataset.n)draw()});
$('#scTbl').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){S.names.splice(+b.dataset.rm,1);S.sc.splice(+b.dataset.rm,1);draw()}});
$('#scCrit').addEventListener('change',e=>{S.on[+e.target.dataset.ci]=e.target.checked?1:0;draw()});
$('#scAdd').addEventListener('click',()=>{if(S.names.length>=5){$('#scMsg').textContent='Up to five datasets';return}S.names.push('Dataset '+String.fromCharCode(65+S.names.length));S.sc.push([3,3,3,3,3,3]);draw()});
$('#scReset').addEventListener('click',()=>{S=blank();draw()});
$('#scCopy').addEventListener('click',async()=>{const cols=CR.map((c,i)=>S.on[i]?i:-1).filter(i=>i>=0);const t=[['Dataset',...cols.map(i=>CR[i]),'Total'].join('\t'),...S.names.map((n,r)=>[n,...cols.map(i=>S.sc[r][i]),tot(r)+'/'+max()].join('\t'))].join('\n');try{await navigator.clipboard.writeText(t);$('#scMsg').textContent='Copied; paste into Word or Excel'}catch(x){$('#scMsg').textContent='Copy not allowed here'}setTimeout(()=>$('#scMsg').textContent='',3000)});
draw();}
/* dataset description generator */
if($('#dgForm')){
const F=[['name','Dataset name','CIC-IDS2017'],['ver','Version','1.0 (MachineLearningCSV files)'],['src','Source (URL or DOI)','Canadian Institute for Cybersecurity, University of New Brunswick'],['acc','Date accessed','March 2026'],['lic','Licence or terms','free for research use with citation'],['n','Number of instances','2,830,743'],['f','Number of features','78'],['cls','Target and classes','benign traffic and 14 attack types'],['dist','Class distribution','approximately 80% benign and 20% attack'],['coll','How it was collected','five days of network traffic generated in a controlled testbed with simulated user behaviour'],['span','Time span','July 2017'],['iss','Known quality issues','missing and infinite values, and duplicate records']];
const sample=Object.fromEntries(F.map(f=>[f[0],f[2]]));let v=Object.assign({},sample,store.get('c3-dg',{}));
$('#dgForm').innerHTML=F.map(([k,l])=>`<div class="fld"><label for="dg-${k}">${l}</label><input id="dg-${k}" data-k="${k}" value="${esc(v[k]||'')}"></div>`).join('')+'<p class="small" style="grid-column:1/-1;margin:0">Sample values describe a well-known public dataset; replace them with your own and check each fact against the dataset\'s documentation.</p>';
const para=()=>`This study used the ${v.name} dataset (version ${v.ver}), obtained from ${v.src} and accessed in ${v.acc}. The dataset is ${v.lic}. It contains ${v.n} instances described by ${v.f} features, with ${v.cls} as the target. The class distribution is ${v.dist}. The data was collected through ${v.coll}, covering ${v.span}. Known quality issues include ${v.iss}, which were addressed during pre-processing as described in Section 3.x.`;
const ren=()=>{$('#dgOut').innerHTML=`<h3 style="margin-top:20px">Table 3.x Dataset summary</h3><div class="tblwrap"><table class="tbl"><tbody>${F.map(([k,l])=>`<tr><td>${l}</td><td>${esc(v[k]||'—')}</td></tr>`).join('')}</tbody></table></div><h3 style="margin-top:20px">Paragraph</h3><div class="excerpt good"><p>${esc(para())}</p></div>`;store.set('c3-dg',v)};
$('#dgForm').addEventListener('input',e=>{if(e.target.dataset.k){v[e.target.dataset.k]=e.target.value;ren()}});
$('#dgReset').addEventListener('click',()=>{v=Object.assign({},sample);F.forEach(([k])=>$('#dg-'+k).value=v[k]);ren()});
$('#dgCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(para());$('#dgMsg').textContent='Copied'}catch(x){$('#dgMsg').textContent='Select the text to copy'}setTimeout(()=>$('#dgMsg').textContent='',2500)});ren();}
/* dataset readiness */
if($('#rdRes')){
const items=[...document.querySelectorAll('#ready .leakq li')];
const r=()=>{let y=0,a=0;const miss=[];items.forEach(li=>{const x=li.querySelector('input:checked');if(x){a++;if(x.value==='yes')y++;else miss.push(li.querySelector('p').textContent)}});
 const p=Math.round(y/items.length*100);const lvl=p>=90?['Ready for your supervisor','#1e8449']:p>=60?['Nearly there','#d35400']:['Needs work','#c0392b'];
 $('#rdRes').innerHTML=`<h4>${y} of ${items.length} · ${p}%</h4><p>${a?`<span class="lvl" style="background:${lvl[1]}">${lvl[0]}</span>`:''} ${a<items.length?`${items.length-a} question(s) left.`:''}</p>${miss.length?`<p><b>Add to your draft:</b></p><ul>${miss.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:''}`};
$('#ready').addEventListener('change',r);$('#rdClear').addEventListener('click',()=>{document.querySelectorAll('#ready input').forEach(x=>x.checked=false);r()});r();}
/* framework elements */
if($('#elList')){let d=store.get('c3-el',[]);const bx=[...document.querySelectorAll('#elList input')];
const r=()=>{bx.forEach(b=>b.checked=d.includes(+b.dataset.e));$('#elPct').textContent=`${d.length} of 7`;$('#elBar').style.width=(d.length/7*100)+'%';store.set('c3-el',d)};
$('#elList').addEventListener('change',e=>{const i=+e.target.dataset.e;d=e.target.checked?[...d,i]:d.filter(x=>x!==i);r()});r();}
/* quizzes (framework quiz, activity 6) */
document.querySelectorAll('.quizq').forEach(list=>{const res=list.parentElement.querySelector('.result');const items=[...list.children];
const r=()=>{let a=0,c=0;items.forEach(li=>{const x=li.querySelector('input:checked');const f=li.querySelector('.fix');if(!x){f.hidden=true;return}a++;const ok=x.value===li.dataset.a;if(ok)c++;f.hidden=false;f.classList.toggle('ok',ok);const lab=li.querySelector(`input[value="${li.dataset.a}"]`).nextElementSibling.textContent;f.textContent=(ok?'Correct. ':`Suggested answer: ${lab}. `)+f.dataset.why});
 res.innerHTML=`<h4>${a} of ${items.length} answered${a?` · ${c} correct`:''}</h4>${a===items.length?`<p>${c===items.length?'Excellent. You can tell them apart.':'Review the explanations above, then discuss any you disagree with.'}</p>`:''}`};
list.addEventListener('change',r);r();});
/* mapping template copy */
if($('#mapCopy')){$('#mapCopy').addEventListener('click',async()=>{const t=['Phase\tResearch question\tObjective\tActivities and methods\tDeliverable\tChapter',...[1,2,3,4,5].map(n=>`Phase ${n}: \t\t\t\t\t`)].join('\n');try{await navigator.clipboard.writeText(t);$('#mapMsg').textContent='Copied; paste into Word or Excel'}catch(e){$('#mapMsg').textContent='Copy not allowed here'}setTimeout(()=>$('#mapMsg').textContent='',3000)})}
/* V&V planner */
if($('#vvTbl')){
const VER=['Unit testing','Code review','Known-answer test on small data','Reproducibility check (same seed)','Requirements traceability','Not applicable'];
const VAL=['Statistical test','Comparison with state of the art','Cross-validation or external dataset','Ablation study','Expert review','User testing (SUS/UAT)','Case study or demonstration'];
const sample=[{o:'RO1: Data pre-processing module',ver:'Known-answer test on small data',val:'Comparison with state of the art',c:'Cleaned data has no missing values or duplicates; results comparable with published pre-processing'},{o:'RO2: Feature selection',ver:'Reproducibility check (same seed)',val:'Ablation study',c:'Selected features match or beat full features on F1 with fewer features'},{o:'RO3: Proposed classifier',ver:'Unit testing',val:'Statistical test',c:'Improvement over baselines significant at p < 0.05; S-CVI/Ave ≥ 0.90 from expert review'}];
let R=store.get('c3-vv',null)||JSON.parse(JSON.stringify(sample));
const opts=(L,v)=>L.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('');
function draw(){$('#vvTbl').innerHTML=`<thead><tr><th>Objective or module</th><th>Verification</th><th>Validation</th><th>Success criterion</th><th></th></tr></thead><tbody>${R.map((r,i)=>`<tr><td><input data-i="${i}" data-k="o" value="${esc(r.o)}" aria-label="Objective ${i+1}"></td><td><select data-i="${i}" data-k="ver" aria-label="Verification for row ${i+1}">${opts(VER,r.ver)}</select></td><td><select data-i="${i}" data-k="val" aria-label="Validation for row ${i+1}">${opts(VAL,r.val)}</select></td><td><textarea data-i="${i}" data-k="c" aria-label="Success criterion for row ${i+1}">${esc(r.c)}</textarea></td><td><button class="rm" data-rm="${i}" aria-label="Remove row ${i+1}">×</button></td></tr>`).join('')}</tbody>`;check()}
function check(){const vals=new Set(R.map(r=>r.val));const noC=R.filter(r=>!r.c.trim()).length;const tips=[];if(vals.size<2&&R.length>1)tips.push('Consider triangulation: use at least two different validation methods across the study.');if(noC)tips.push(`${noC} row(s) have no success criterion.`);if(R.some(r=>r.ver==='Not applicable'))tips.push('Explain in Chapter 3 why verification is not applicable for that row.');$('#vvRes').innerHTML=tips.length?`<div class="callout"><b>Check:</b><ul style="margin:6px 0 0">${tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:'<div class="callout"><b>Looks complete.</b> Every row has methods and a success criterion.</div>';store.set('c3-vv',R)}
$('#vvTbl').addEventListener('input',e=>{const t=e.target;if(t.dataset.k){R[+t.dataset.i][t.dataset.k]=t.value;check()}});
$('#vvTbl').addEventListener('change',e=>{const t=e.target;if(t.dataset.k){R[+t.dataset.i][t.dataset.k]=t.value;check()}});
$('#vvTbl').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){R.splice(+b.dataset.rm,1);draw()}});
$('#vvAdd').addEventListener('click',()=>{R.push({o:`RO${R.length+1}: `,ver:VER[0],val:VAL[0],c:''});draw()});
$('#vvReset').addEventListener('click',()=>{R=JSON.parse(JSON.stringify(sample));draw()});
$('#vvCopy').addEventListener('click',async()=>{const t=['Objective or module\tVerification\tValidation\tSuccess criterion',...R.map(r=>[r.o,r.ver,r.val,r.c].join('\t'))].join('\n');try{await navigator.clipboard.writeText(t);$('#vvMsg').textContent='Copied; paste into Word or Excel'}catch(e){$('#vvMsg').textContent='Copy not allowed here'}setTimeout(()=>$('#vvMsg').textContent='',3000)});
draw();}
/* CVI calculator */
if($('#cviTbl')){let C=store.get('c3-cvi',{n:3,items:[3,3,2,3,3]});
function draw(){$('#cviN').value=C.n;$('#cviTbl').innerHTML=`<thead><tr><th>Item</th><th>Experts rating 3 or 4</th><th>I-CVI</th><th></th></tr></thead><tbody>${C.items.map((v,i)=>{const c=Math.min(v,C.n)/C.n;return `<tr><td>Q${i+1}</td><td><input type="number" min="0" max="${C.n}" data-i="${i}" value="${v}" aria-label="Experts rating item ${i+1} relevant"></td><td class="tot">${c.toFixed(2)}</td><td><button class="rm" data-rm="${i}" aria-label="Remove item ${i+1}">×</button></td></tr>`}).join('')}</tbody>`;res()}
function res(){const ic=C.items.map(v=>Math.min(v,C.n)/C.n);const s=ic.length?ic.reduce((a,b)=>a+b,0)/ic.length:0;const th=C.n<=5?1:0.78;const low=ic.map((c,i)=>c<th?`Q${i+1}`:null).filter(Boolean);
 document.querySelectorAll('#cviTbl .tot').forEach((td,i)=>td.textContent=ic[i].toFixed(2));
 $('#cviRes').innerHTML=`<div class="result"><span class="small">Scale-level content validity</span><h4>S-CVI/Ave = ${s.toFixed(2)}</h4><p>${s>=0.9?'Meets the commonly recommended 0.90.':'Below the commonly recommended 0.90.'} ${low.length?`Items below the I-CVI threshold of ${th.toFixed(2)} for ${C.n} expert(s): ${low.join(', ')}. Revise or justify them.`:`All items meet the I-CVI threshold of ${th.toFixed(2)}.`}</p><p class="small">With five or fewer experts, every expert should agree (I-CVI = 1.00); with six or more, I-CVI ≥ 0.78 is acceptable (Lynn, 1986).</p></div>`;store.set('c3-cvi',C)}
$('#cviN').addEventListener('input',e=>{const n=Math.max(1,Math.min(20,+e.target.value||1));C.n=n;C.items=C.items.map(v=>Math.min(v,n));draw()});
$('#cviTbl').addEventListener('input',e=>{const t=e.target;if(t.dataset.i){C.items[+t.dataset.i]=Math.max(0,Math.min(C.n,+t.value||0));res()}});
$('#cviTbl').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){C.items.splice(+b.dataset.rm,1);draw()}});
$('#cviAdd').addEventListener('click',()=>{C.items.push(C.n);draw()});draw();}
/* poster button and countdown */
document.querySelectorAll('[data-open-poster]').forEach(b=>b.addEventListener('click',()=>{const g=document.querySelector('.poster .gimg');if(g)g.click()}));
if($('#cdown')){const el=$('#cdown'),st=new Date(el.dataset.start),en=new Date(el.dataset.end);
const tick=()=>{const n=new Date();if(n<st){let s=Math.floor((st-n)/1000);const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);
 el.innerHTML='<span>Starts in</span>'+[[d,'days'],[h,'hours'],[m,'min']].map(([v,l])=>`<span class="u"><b>${v}</b><small>${l}</small></span>`).join('')}
 else if(n<en){el.innerHTML='<span class="live">● Live now</span> <a class="btn zoom" href="https://bit.ly/4tWGgQm">Join on Zoom</a>'}
 else{el.innerHTML='The lecture has ended. Thank you for joining. Slides will be posted on the <a href="pages/materials.html" style="color:#fff">materials page</a>.'}};
tick();setInterval(tick,30000);}
/* site search */
if($('#srch')&&window.C3IDX){
const R=document.body.dataset.root||'',ov=$('#srch'),q=$('#srq'),list=$('#srr');let sel=0,last=null;
const open=()=>{last=document.activeElement;ov.hidden=false;q.value='';draw();q.focus()};const close=()=>{ov.hidden=true;if(last)last.focus()};
document.querySelectorAll('[data-search]').forEach(b=>b.addEventListener('click',open));
$('#srx').addEventListener('click',close);ov.addEventListener('click',e=>{if(e.target===ov)close()});
addEventListener('keydown',e=>{if((e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();open()}else if(!ov.hidden&&e.key==='Escape')close()});
const hi=(t,ws)=>{let s=esc(t);ws.forEach(w=>{if(w.length>1)s=s.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>')});return s};
function draw(){const v=q.value.trim().toLowerCase();const ws=v.split(/\s+/).filter(Boolean);
 if(!ws.length){list.innerHTML='<li class="empty">Try "leakage", "dataset", "CVI", "framework" or "viva".</li>';return}
 const r=C3IDX.map(e=>{const T=e.t.toLowerCase(),X=(e.x+' '+e.p).toLowerCase();let sc=0;for(const w of ws){if(T.includes(w))sc+=T.startsWith(w)?6:(new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(T)?5:4);else if(X.includes(w))sc+=1;else return null}if(T===v)sc+=10;if(e.p==='Glossary'||e.p==='Tool')sc+=1;return [sc-T.length/200,e]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,12);
 sel=0;list.innerHTML=r.length?r.map(([s,e],i)=>`<li><a href="${R}${e.u}"${i===0?' class="sel"':''}><span class="sp">${esc(e.p)}</span><b>${hi(e.t,ws)}</b>${e.x?`<span class="sx">${hi(e.x.slice(0,120),ws)}</span>`:''}</a></li>`).join(''):'<li class="empty">No results. Try a shorter word.</li>'}
q.addEventListener('input',draw);
q.addEventListener('keydown',e=>{const as=[...list.querySelectorAll('a')];if(!as.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();as[sel].classList.remove('sel');sel=(sel+(e.key==='ArrowDown'?1:-1)+as.length)%as.length;as[sel].classList.add('sel');as[sel].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){e.preventDefault();as[sel].click()}});
list.addEventListener('click',e=>{if(e.target.closest('a'))setTimeout(close,0)});}
/* QR codes */
document.querySelectorAll('[data-qr]').forEach(el=>{try{const R=document.body.dataset.root||'';const u=new URL(R||'./',location.href).href;if(window.qrcode){const q=qrcode(0,'M');q.addData(u);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});el.title=u}}catch(e){}});
/* print */
if($('#printBtn'))$('#printBtn').addEventListener('click',()=>{try{window.print()}catch(e){}});
/* live session */
if($('#cdown')&&$('#cdown').dataset.sched){const el=$('#cdown');const S=JSON.parse(el.dataset.sched);
const upd=()=>{const n=new Date(),st=new Date(el.dataset.start),en=new Date(el.dataset.end);if(n<st||n>=en)return;let cur=S[0];for(const s of S){if(new Date(`2026-12-17T${s[0]}:00+07:00`)<=n)cur=s}if(!el.querySelector('.now')){const p=document.createElement('span');p.className='now';el.appendChild(p)}el.querySelector('.now').textContent=`Now (${cur[0]} WIB): ${cur[1]}`};upd();setInterval(upd,30000);}
/* glossary filter */
if($('#glq')){const cs=[...document.querySelectorAll('.glc')];$('#glq').addEventListener('input',e=>{const v=e.target.value.trim().toLowerCase();let n=0;cs.forEach(c=>{const on=!v||c.dataset.t.includes(v);c.hidden=!on;if(on)n++});$('#glnone').hidden=n>0})}
/* My Chapter 3 */
if($('#myCards')){
const K=['c3-path','c3-track','c3-fw','c3-sel','c3-chk','c3-mlchk','c3-el','c3-sc','c3-dg','c3-vv','c3-cvi','c3-setup','c3-gt','c3-tl','c3-chch','c3-wf'];
const get=k=>store.get(k,null);const R=document.body.dataset.root||'';
const AP={exp:'Experimental research',dev:'System development research',dsr:'Design science research',emp:'Empirical research'};
function approach(){const a=get('c3-sel');if(!a)return null;const v=Object.values(a);if(v.length<3)return null;const c={};v.forEach(k=>c[k]=(c[k]||0)+1);return AP[Object.keys(c).sort((x,y)=>c[y]-c[x])[0]]}
function cards(){const path=get('c3-path')||[],fw=get('c3-fw'),chk=get('c3-chk')||[],ml=get('c3-mlchk')||[],el=get('c3-el')||[],sc=get('c3-sc'),dg=get('c3-dg'),vv=get('c3-vv'),cvi=get('c3-cvi'),su=get('c3-setup'),ap=approach();
 const C=[
 ['Start here path',path.length/10,`${path.length} of 10 steps done`,'start.html'],
 ['Research approach',ap?1:0,ap||'Not chosen yet','toolkit.html#t-sel'],
 ['Research framework',fw&&fw.length?Math.min(1,fw.filter(r=>r.o&&r.p&&r.m&&r.d).length/Math.max(fw.length,1)):0,fw?`${fw.length} objective(s) mapped`:'Not started','toolkit.html#t-fw'],
 ['Framework figure',el.length/7,`${el.length} of 7 elements`,'framework-guide.html#elements'],
 ['Dataset choice',sc?1:0,sc?`${sc.names.length} dataset(s) scored`:'Not started','dataset.html#scorecard'],
 ['Dataset description',dg?1:0,dg&&dg.name?dg.name:'Not started','dataset.html#describe'],
 ['Experimental setup',su?1:0,su?'Setup recorded':'Not started (ML studies)','ml/tools.html#ml-setup'],
 ['Validation plan',vv&&vv.length?vv.filter(r=>r.c).length/vv.length:0,vv?`${vv.length} row(s) planned`:'Not started','validation.html#planner'],
 ['Chapter 3 checklist',chk.length/16,`${chk.length} of 16 items`,'toolkit.html#t-chk'],
 ['ML checklist',ml.length/21,`${ml.length} of 21 items (ML studies)`,'ml/tools.html#ml-chk'],
 ['Golden thread',(()=>{const g=get('c3-gt');if(!g||!g.length)return 0;const f=g.reduce((a,r)=>a+['rq','ro','ph','me','r4','a5'].filter(k=>(r[k]||'').trim()).length,0);return f/(g.length*6)})(),(()=>{const g=get('c3-gt');return g?`${g.length} question(s) traced`:'Not started'})(),'workflow.html#thread'],
 ['Chapter checklists',(()=>{const c=get('c3-chch')||{};const n=Object.values(c).reduce((a,v)=>a+v.length,0);return n/28})(),(()=>{const c=get('c3-chch')||{};return `${Object.values(c).reduce((a,v)=>a+v.length,0)} items ticked`})(),'workflow.html#checklists']];
 return C}
function render(){const C=cards();const p=Math.round(C.reduce((a,c)=>a+Math.min(1,c[1]),0)/C.length*100);$('#myPct').textContent=p;$('#myBar').style.width=p+'%';
 const nx=C.find(c=>c[1]<1);$('#myHint').innerHTML=nx?`Next: <a href="${R}pages/${nx[3]}">${nx[0]}</a>`:'Everything is filled in. Export your outline below.';
 $('#myCards').innerHTML=C.map(([t,f,d,u])=>{const s=f>=1?['done','Done']:f>0?['part','In progress']:['none','Not started'];return `<div class="myc"><span class="st ${s[0]}">${s[1]}</span><h3>${t}</h3><p>${esc(d)}</p><div class="mini"><i style="width:${Math.round(Math.min(1,f)*100)}%"></i></div><a href="${R}pages/${u}">Open →</a></div>`}).join('');
 $('#myOut').textContent=outline()}
function outline(){const fw=get('c3-fw')||[],dg=get('c3-dg'),su=get('c3-setup'),vv=get('c3-vv')||[],ap=approach(),chk=get('c3-chk')||[];const L=[];
 L.push('# Chapter 3: Research Methodology','','## 3.1 Introduction','[Purpose of the chapter and how it links to the research objectives.]','');
 L.push('## 3.2 Research design',ap?`This study adopts ${ap.toLowerCase().replace('research','research')} because [justification].`:'[Name and justify your research approach.]','');
 L.push('## 3.3 Research framework','[Insert Figure 3.1: research framework.]','');
 if(fw.length){L.push('| Objective | Phase | Activities and methods | Deliverable |','|---|---|---|---|');fw.forEach(r=>L.push(`| ${r.o||''} | ${r.p||''} | ${(r.m||'').replace(/\n/g,' ')} | ${r.d||''} |`));L.push('')}
 L.push('## 3.4 Phase-by-phase description');(fw.length?fw:[{p:'Phase 1'}]).forEach((r,i)=>L.push(`### 3.4.${i+1} ${r.p||'Phase '+(i+1)}`,'[Purpose, activities, methods and deliverable.]'));L.push('');
 L.push('## 3.5 Dataset');if(dg&&dg.name)L.push(`This study used the ${dg.name} dataset (version ${dg.ver}), obtained from ${dg.src} and accessed in ${dg.acc}. The dataset is ${dg.lic}. It contains ${dg.n} instances described by ${dg.f} features, with ${dg.cls} as the target. The class distribution is ${dg.dist}.`);else L.push('[Dataset selection criteria, description, quality issues, pre-processing and splitting.]');L.push('');
 L.push('## 3.6 Proposed method or system','[Architecture, algorithm or development model, with justification.]','');
 L.push('## 3.7 Experimental setup');if(su)L.push(`All experiments were conducted on a workstation equipped with ${su.cpu}, ${su.ram} of RAM and ${su.gpu}, running ${su.os}. The models were implemented in ${su.lang} using ${su.libs}.`);else L.push('[Hardware, software, parameters, seeds and runs.]');L.push('');
 L.push('## 3.8 Evaluation, verification and validation');if(vv.length){L.push('| Objective or module | Verification | Validation | Success criterion |','|---|---|---|---|');vv.forEach(r=>L.push(`| ${r.o} | ${r.ver} | ${r.val} | ${r.c} |`))}else L.push('[Metrics, baselines, statistical tests, and the verification and validation plan.]');L.push('');
 L.push('## 3.9 Threats to validity and ethical considerations','[Internal, external, construct and conclusion validity; ethics approval and data protection.]','');
 L.push('## 3.10 Summary','[Recap and link to Chapter 4.]');
 const gt=get('c3-gt')||[];if(gt.length){L.push('','---','Golden thread (for your own checking):','| Research question | Objective | Chapter 3 phase | Method and metric | Result | Answer |','|---|---|---|---|---|---|');gt.forEach(r=>L.push(`| ${r.rq||''} | ${r.ro||''} | ${r.ph||''} | ${r.me||''} | ${r.r4||''} | ${r.a5||''} |`))}
 if(chk.length<16)L.push('','---',`Checklist: ${chk.length} of 16 items covered. Run the Chapter 3 checklist before sending this to your supervisor.`);
 return L.join('\n')}
const msg=(id,t)=>{$(id).textContent=t;setTimeout(()=>$(id).textContent='',3000)};
const dl=(name,text,type)=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove()}catch(e){}};
$('#myCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(outline());msg('#myMsg','Outline copied')}catch(e){msg('#myMsg','Select the text to copy')}});
$('#myDl').addEventListener('click',()=>{dl('chapter3-outline.md',outline(),'text/markdown');msg('#myMsg','If nothing downloaded, use Copy outline instead')});
const backup=()=>JSON.stringify({site:'chapter3-guest-lecture',saved:new Date().toISOString(),data:Object.fromEntries(K.map(k=>[k,get(k)]).filter(x=>x[1]!==null))});
$('#bkDl').addEventListener('click',()=>{dl('my-chapter3-backup.json',backup(),'application/json');msg('#bkMsg','If nothing downloaded, use Copy backup text instead')});
$('#bkCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(backup());msg('#bkMsg','Backup text copied; keep it somewhere safe')}catch(e){$('#bkText').value=backup();msg('#bkMsg','Copy the text from the box below')}});
const restore=t=>{try{const o=JSON.parse(t);if(!o.data)throw 0;Object.entries(o.data).forEach(([k,v])=>{if(K.includes(k))store.set(k,v)});render();msg('#bkMsg','Restored. Your tools now show the restored work.')}catch(e){msg('#bkMsg','That does not look like a valid backup.')}};
$('#bkRestore').addEventListener('click',()=>restore($('#bkText').value));
$('#bkFile').addEventListener('change',e=>{const f=e.target.files[0];if(f)f.text().then(restore)});
let armed=false;$('#bkClear').addEventListener('click',e=>{if(!armed){armed=true;e.target.textContent='Click again to confirm';setTimeout(()=>{armed=false;e.target.textContent='Clear all my work'},4000);return}K.forEach(k=>{try{localStorage.removeItem(k)}catch(x){}});armed=false;e.target.textContent='Clear all my work';render();msg('#bkMsg','All saved work cleared from this browser.')});
render();}
/* workflow */
if($('#chmap')){
const bs=[...document.querySelectorAll('.chb')];let six=store.get('c3-wf','5')==='6';
const radios=[...document.querySelectorAll('input[name=wfn]')];radios.forEach(r=>r.checked=(r.value==='6')===six);
const show=r=>{bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===r));const t=document.querySelector(`template[data-r="${r}"]`);$('#chd').innerHTML=t?t.innerHTML:''};
const num=()=>{let n=1;bs.forEach(b=>{const hide=b.dataset.six&&!six;b.hidden=!!hide;if(!hide){b.querySelector('.chn').textContent='Chapter '+n;n++}});document.querySelectorAll('.chkc[data-r="design"]').forEach(c=>c.hidden=!six);const cur=bs.find(b=>b.getAttribute('aria-pressed')==='true');if(!cur||cur.hidden)show('method')};
bs.forEach(b=>b.addEventListener('click',()=>show(b.dataset.r)));
radios.forEach(r=>r.addEventListener('change',()=>{six=r.value==='6';store.set('c3-wf',r.value);num()}));
show('method');num();
/* chapter checklists */
let C=store.get('c3-chch',{});
const upd=()=>{document.querySelectorAll('.chkn').forEach(s=>{const r=s.dataset.r;const tot=document.querySelectorAll(`.chkc[data-r="${r}"] input`).length;s.textContent=`${(C[r]||[]).length} of ${tot}`});store.set('c3-chch',C)};
document.querySelectorAll('#chkWrap input').forEach(i=>{i.checked=(C[i.dataset.r]||[]).includes(+i.dataset.i);i.addEventListener('change',()=>{const r=i.dataset.r,n=+i.dataset.i;C[r]=C[r]||[];C[r]=i.checked?[...new Set([...C[r],n])]:C[r].filter(x=>x!==n);upd()})});upd();}
/* golden thread */
if($('#gtTbl')){
const F=[['rq','Research question'],['ro','Objective'],['ph','Chapter 3 phase'],['me','Method and metric'],['r4','Result location (Ch 4)'],['a5','Answered in (Ch 5)']];
const sample=[{rq:'RQ1: Which features distinguish phishing URLs?',ro:'RO1: To identify discriminative features',ph:'Phase 1: Preliminary study',me:'SLR; feature analysis',r4:'Table 4.2',a5:'Section 5.2'},{rq:'RQ2: How can a hybrid model improve detection?',ro:'RO2: To develop a CNN-LSTM model',ph:'Phase 3: Model development',me:'CNN-LSTM; F1, MCC',r4:'Tables 4.5–4.7',a5:'Section 5.3'},{rq:'RQ3: Does it outperform existing approaches?',ro:'RO3: To evaluate against baselines',ph:'Phase 4: Evaluation',me:'Wilcoxon test vs 4 baselines',r4:'',a5:''}];
let R=store.get('c3-gt',null)||JSON.parse(JSON.stringify(sample));
const draw=()=>{$('#gtTbl').innerHTML=`<thead><tr>${F.map(f=>`<th>${f[1]}</th>`).join('')}<th></th></tr></thead><tbody>${R.map((r,i)=>`<tr>${F.map(([k,l])=>`<td data-l="${l}"><input data-i="${i}" data-k="${k}" value="${esc(r[k]||'')}" aria-label="${l}, row ${i+1}"${(r[k]||'').trim()?'':' class="empty"'}></td>`).join('')}<td><button class="rm" data-rm="${i}" aria-label="Remove row ${i+1}">×</button></td></tr>`).join('')}</tbody>`;pct()};
const pct=()=>{const tot=R.length*F.length,f=R.reduce((a,r)=>a+F.filter(([k])=>(r[k]||'').trim()).length,0);const p=tot?Math.round(f/tot*100):0;$('#gtBar').style.width=p+'%';$('#gtPct').textContent=tot?`${p}% aligned · ${tot-f} empty cell(s)`:'Add a research question to start.';store.set('c3-gt',R)};
$('#gtTbl').addEventListener('input',e=>{const t=e.target;if(t.dataset.k){R[+t.dataset.i][t.dataset.k]=t.value;t.classList.toggle('empty',!t.value.trim());pct()}});
$('#gtTbl').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){R.splice(+b.dataset.rm,1);draw()}});
$('#gtAdd').addEventListener('click',()=>{R.push({rq:`RQ${R.length+1}: `});draw()});
$('#gtReset').addEventListener('click',()=>{R=JSON.parse(JSON.stringify(sample));draw()});
const m=(t)=>{$('#gtMsg').textContent=t;setTimeout(()=>$('#gtMsg').textContent='',3000)};
$('#gtImport').addEventListener('click',()=>{const fw=store.get('c3-fw',null);if(!fw||!fw.length){m('Nothing saved in the framework builder yet');return}R=fw.map((r,i)=>({rq:(R[i]&&R[i].rq)||`RQ${i+1}: `,ro:r.o||'',ph:r.p||'',me:(r.m||'').replace(/\n/g,' '),r4:(R[i]&&R[i].r4)||'',a5:(R[i]&&R[i].a5)||''}));draw();m(`Imported ${fw.length} objective(s)`)});
$('#gtCopy').addEventListener('click',async()=>{const t=[F.map(f=>f[1]).join('\t'),...R.map(r=>F.map(([k])=>r[k]||'').join('\t'))].join('\n');try{await navigator.clipboard.writeText(t);m('Copied; paste into Word or Excel')}catch(e){m('Copy not allowed here')}});
draw();}
/* timeline planner */
if($('#tlOut')){
const ST=[['Draft Chapter 1',0,.08,0],['Write Chapter 2',.05,.25,0],['Chapter 3, proposal version',.2,.3,1],['Proposal defence',.3,.32,0],['Carry out the research',.32,.72,0],['Write the results chapter',.55,.78,0],['Chapter 3, final version',.75,.8,1],['Write the conclusion',.78,.85,0],['Rewrite Chapter 1 and abstract',.85,.9,0],['Supervisor review and revisions',.88,.98,0],['Submit',1,1,0]];
const ST_P=ST.map(s=>s[0]==='Carry out the research'?[s[0],.32,.75,0]:s).concat([['Publish at least one paper',.5,.85,0]]);
let v=store.get('c3-tl',{});const fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
if(!v.s){const t=new Date();v.s=iso(t);const e=new Date(t);e.setMonth(e.getMonth()+18);v.e=iso(e);v.l='m'}
$('#tlS').value=v.s;$('#tlE').value=v.e;$('#tlL').value=v.l;
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
let rows=[];
const ren=()=>{v={s:$('#tlS').value,e:$('#tlE').value,l:$('#tlL').value};store.set('c3-tl',v);$('#tlErr').textContent='';
 if(!v.s||!v.e){$('#tlErr').textContent='Enter both dates.';$('#tlOut').innerHTML='';return}
 const a=parse(v.s),b=parse(v.e),span=b-a;if(span<=0){$('#tlErr').textContent='The submission date must be after the start date.';$('#tlOut').innerHTML='';return}
 const L=(v.l==='p'?ST_P:ST).slice().sort((x,y)=>x[1]-y[1]);const at=f=>new Date(a.getTime()+span*f);
 rows=L.map(([t,s,e,m3])=>[t,at(s),at(e),m3,s,e]);
 const months=Math.round(span/2629800000);
 $('#tlOut').innerHTML=`<p class="small">${months} month(s) in total.${months<12&&v.l==='p'?' This is very short for a PhD; check with your supervisor.':''}</p>`+rows.map(([t,s,e,m3,fs,fe])=>`<div class="tlrow${m3?' m3':''}"><b>${t}</b><div class="tlbar"><i style="left:${fs*100}%;width:${Math.max(0.8,(fe-fs)*100)}%"></i></div><span class="d">${fs===fe?fmt(e):`${fmt(s)} – ${fmt(e)}`}</span></div>`).join('')};
['tlS','tlE','tlL'].forEach(id=>$('#'+id).addEventListener('change',ren));
$('#tlCopy').addEventListener('click',async()=>{const t=['Step\tStart\tEnd',...rows.map(([n,s,e])=>`${n}\t${fmt(s)}\t${fmt(e)}`)].join('\n');try{await navigator.clipboard.writeText(t);$('#tlMsg').textContent='Copied'}catch(e){$('#tlMsg').textContent='Copy not allowed here'}setTimeout(()=>$('#tlMsg').textContent='',2500)});
ren();}

/* slide viewer */
if($('#deck')){const dk=$('#deck'),N=+dk.dataset.n,src=dk.dataset.src,T=JSON.parse(dk.dataset.titles),img=$('#dImg'),th=[...dk.querySelectorAll('.dthumb')],sec=$('#dSec'),secs=[...sec.options].map(o=>+o.value);
const pad=i=>String(i+1).padStart(2,'0');let cur=0;
const go=(i,push=true)=>{i=Math.max(0,Math.min(N-1,i));cur=i;img.src=src+'slide-'+pad(i)+'.webp';img.alt='Slide '+(i+1)+': '+T[i];$('#dCount').textContent=(i+1)+' / '+N;$('#dTitle').textContent=T[i];$('#dPrev').disabled=i===0;$('#dNext').disabled=i===N-1;
th.forEach((b,k)=>b.setAttribute('aria-current',k===i));const b=th[i];if(b){const w=$('#dThumbs');w.scrollTo({left:b.offsetLeft-w.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}
let s=0;secs.forEach((v,k)=>{if(i>=v)s=k});sec.selectedIndex=s;
if(push)try{history.replaceState(null,'','#slide-'+(i+1))}catch(e){}
[i-1,i+1].forEach(j=>{if(j>=0&&j<N){const p=new Image();p.src=src+'slide-'+pad(j)+'.webp'}})};
$('#dPrev').onclick=()=>go(cur-1);$('#dNext').onclick=()=>go(cur+1);
th.forEach(b=>b.onclick=()=>go(+b.dataset.i));sec.onchange=()=>go(+sec.value);
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const r=dk.getBoundingClientRect();if(!document.fullscreenElement&&(r.bottom<0||r.top>innerHeight))return;
if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&document.fullscreenElement)){e.preventDefault();go(cur+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(cur-1)}else if(e.key==='Home'){go(0)}else if(e.key==='End'){go(N-1)}});
let x0=null;const st=dk.querySelector('.dstage');st.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});st.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(cur+(d<0?1:-1));x0=null});
const fb=$('#dFull');if(!dk.requestFullscreen)fb.hidden=true;else{fb.onclick=()=>{document.fullscreenElement?document.exitFullscreen():dk.requestFullscreen().catch(()=>{})};document.addEventListener('fullscreenchange',()=>{fb.textContent=document.fullscreenElement?'Exit full screen':'Full screen'})}
const m=location.hash.match(/^#slide-(\d+)$/);go(m?+m[1]-1:0,false);if(m)dk.scrollIntoView()}
}
