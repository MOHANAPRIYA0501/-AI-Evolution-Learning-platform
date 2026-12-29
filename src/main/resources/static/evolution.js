'use strict';
(() => {
 const $ = id => document.getElementById(id);
 const getCompleted = () => { try { return new Set((JSON.parse(localStorage.getItem('aie-completed') || '[]')).map(Number)); } catch { return new Set(); } };
 const questions = [
  ['Which system follows explicitly written IF/ELSE rules?',['Rule-based AI','Deep learning','A transformer','An AI agent'],0,'Rule-based AI follows instructions written by a developer.'],
  ['What does supervised learning use?',['Only random numbers','Labelled examples','No data','A browser microphone'],1,'Supervised learning learns patterns from examples that include labels.'],
  ['What is a neuron in a neural network?',['A database table','A connected computational unit','A web server','A file format'],1,'A neuron combines inputs, weights and a bias, then applies an activation function.'],
  ['What is deep learning commonly built with?',['Multi-layer neural networks','Only keyword rules','Spreadsheets alone','HTML forms'],0,'Deep learning uses neural networks with multiple layers.'],
  ['What do transformers use to relate tokens?',['Attention','File compression','GPS','Sorting only'],0,'Attention helps a transformer weigh relationships between tokens.'],
  ['What is a prompt?',['A database password','An instruction or input given to an AI model','A computer monitor','A training label only'],1,'A prompt guides the task or response requested from a model.'],
  ['What is a token in an LLM?',['A unit of text processing','A network cable','A user account','A video frame only'],0,'Models process text as tokens, which may be words, parts of words or symbols.'],
  ['What does multimodal AI work with?',['Only numbers','Multiple data types such as text, image or audio','Only HTML','Only databases'],1,'Multimodal systems can process or combine more than one modality.'],
  ['What is a typical AI agent capability?',['Plan and use tools toward a goal','Only display a static page','Always act without limits','Replace all human review'],0,'An agent can interpret a goal, use tools and plan steps within constraints.'],
  ['Which is a responsible AI safeguard?',['Collect all personal data','Remove human oversight','Privacy protection and human review','Hide model limitations'],2,'Privacy, reliability, transparency and human oversight are important safeguards.']
 ];
 function refresh(){
  const done=getCompleted(), count=done.size, xp=Number(localStorage.getItem('aie-xp')||0);
  $('hubProgressBar').style.width=(count*10)+'%';
  $('hubProgressText').textContent=`${count} of 10 levels completed · ${xp} XP`;
  const achievements=[];
  if(count>=1)achievements.push('🌱 First Steps');
  if(count>=3)achievements.push('🧭 Curious Explorer');
  if(count>=5)achievements.push('🚀 AI Adventurer');
  if(count>=10)achievements.push('👑 AI Master');
  if(xp>=500)achievements.push('⭐ XP Collector');
  $('achievementList').textContent=achievements.length?achievements.join('  ·  '):'Complete a learning level to unlock your first achievement.';
  const passed=localStorage.getItem('aie-cert-passed')==='true';
  $('certRequirements').textContent=count===10?'All levels completed · Final assessment required':`${count}/10 levels completed · Complete all levels to unlock assessment`;
  $('startExam').disabled=count<10 || passed;
  if(passed) $('startExam').textContent='Assessment passed ✓';
  if(passed) showCertificate();
 }
 const answers=[];
 function renderExam(){
  const area=$('examArea'); area.hidden=false; area.innerHTML='';
  const form=document.createElement('form'); form.id='certExamForm';
  const title=document.createElement('h4'); title.textContent='Final assessment · 10 questions'; form.append(title);
  questions.forEach((q,i)=>{
   const field=document.createElement('fieldset'); const legend=document.createElement('legend'); legend.textContent=`${i+1}. ${q[0]}`; field.append(legend);
   q[1].forEach((option,j)=>{const label=document.createElement('label');label.className='exam-option';const radio=document.createElement('input');radio.type='radio';radio.name='q'+i;radio.value=j;radio.required=true;label.append(radio,document.createTextNode(' '+option));field.append(label);});
   form.append(field);
  });
  const submit=document.createElement('button');submit.type='submit';submit.className='primary-btn';submit.textContent='Submit assessment';form.append(submit);
  form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);let score=0;questions.forEach((q,i)=>{if(Number(data.get('q'+i))===q[2])score++;});const percent=score*10;
   const result=document.createElement('div');result.className='exam-result';result.textContent=`Your score: ${score}/10 (${percent}%). `+(percent>=80?'Congratulations! You passed.':'You need 80% to pass. Review the lessons and try again.');
   area.append(result);if(percent>=80){localStorage.setItem('aie-cert-passed','true');localStorage.setItem('aie-cert-score',String(percent));showCertificate();$('startExam').disabled=true;$('startExam').textContent='Assessment passed ✓';}
  });
  area.append(form);
 }
 function showCertificate(){
  const area=$('certificateArea');area.hidden=false;
  area.innerHTML=`<div class="certificate"><div class="cert-top">AI EVOLUTION · CERTIFICATE OF COMPLETION</div><div class="cert-stars">✦ ✧ ✦</div><h2>Certificate of Achievement</h2><p class="cert-awarded">This certificate is proudly presented to</p><input id="certName" class="cert-name-input" placeholder="Enter learner name" maxlength="70" aria-label="Learner name"><p>for successfully completing the</p><h3>AI Evolution Learning Programme</h3><p>covering ten learning levels from rule-based systems to emerging and advanced AI.</p><div class="cert-meta"><span>Assessment score: ${localStorage.getItem('aie-cert-score')||'80'}%</span><span>Issued: ${new Date().toLocaleDateString()}</span></div><div class="cert-number">Certificate ID: AIE-${new Date().getFullYear()}-${Math.abs([...getCompleted()].reduce((a,b)=>a*31+b,7)).toString(36).toUpperCase()}</div><p class="cert-sign">AI Evolution Learning Platform</p></div><button class="primary-btn" id="printCertificate">Print / Save as PDF</button><small>Enter the learner name, then choose “Save as PDF” in the print dialog.</small>`;
  $('printCertificate').addEventListener('click',()=>{const name=$('certName').value.trim();if(!name){alert('Please enter the learner name first.');$('certName').focus();return;}const cert=area.querySelector('.certificate');const old=cert.querySelector('.cert-name-input');const span=document.createElement('div');span.className='cert-name';span.textContent=name;old.replaceWith(span);window.print();});
 }
 const knowledge=[
  [/machine learning|knn|training data/i,'Machine learning finds patterns in examples. In this project, Level 2 demonstrates K-Nearest Neighbours: it compares a new message with labelled examples and uses the closest neighbours to predict a label.'],
  [/neural|neuron|weight|bias/i,'A neural network contains connected computational units. A neuron combines inputs with weights and a bias, then applies an activation function.'],
  [/transformer|attention|token/i,'Transformers process token sequences using attention. Attention helps the model weigh which other tokens are relevant when building a representation.'],
  [/generative|llm|large language/i,'Generative AI creates content such as text, images or audio. A large language model generates text by predicting likely next tokens from context.'],
  [/agent|tool/i,'An AI agent can interpret a goal, plan steps, observe tool results and adjust its plan. Real agents need permissions, safety limits and human oversight.'],
  [/multimodal|image|audio|speech/i,'Multimodal AI works with more than one kind of information, such as text, images and audio. This learning project demonstrates the idea with a simulation.'],
  [/certificate|exam|assessment/i,'To earn the AI Evolution course certificate, complete all ten levels and pass the final assessment with at least 80%.'],
  [/level|course|start/i,'Start with Level 1 and complete each hands-on activity. The next level unlocks after the previous one is completed. You can switch between Play, Learn and Code.']
 ];
 function askMilo(){
  const input=$('miloQuestion'), q=input.value.trim();if(!q)return;
  const chat=$('miloChat');const user=document.createElement('p');user.innerHTML='<b>You:</b> ';user.append(document.createTextNode(q));chat.append(user);
  const match=knowledge.find(([re])=>re.test(q));const reply=match?match[1]:'Good question! Try asking me about machine learning, neural networks, transformers, generative AI, multimodal AI, AI agents, the learning levels or your certificate. I am the built-in offline Milo guide; connect an LLM provider later for open-ended AI conversations.';
  const answer=document.createElement('p');answer.innerHTML='<b>Milo:</b> ';answer.append(document.createTextNode(reply));chat.append(answer);chat.scrollTop=chat.scrollHeight;input.value='';
 }
 $('miloAsk').addEventListener('click',askMilo);$('miloQuestion').addEventListener('keydown',e=>{if(e.key==='Enter')askMilo();});
 $('runPlayground').addEventListener('click',()=>{
  const task=$('playgroundTask').value.trim();if(!task){$('playgroundOutput').textContent='Enter a task first.';return;}
  const audience=$('playgroundAudience').value,format=$('playgroundFormat').value;
  const simulated=format==='Step-by-step guide'?'1. Define the problem. 2. Identify the relevant data or concept. 3. Test the result and review limitations.':format==='Code example'?'Example: // identify input → apply the method → inspect the output':'The key idea is to understand the problem, choose an appropriate method, and evaluate the result.';$('playgroundOutput').textContent=`PROMPT PREVIEW\nTask: ${task}\nAudience: ${audience}\nFormat: ${format}\n\nSIMULATED RESPONSE\n${task} — explained for a ${audience.toLowerCase()} audience. ${simulated}\n\nThis is a local prompt-design demonstration, not a response generated by a live AI model.`;let expl=$('playgroundExplanation');if(!expl){expl=document.createElement('div');expl.id='playgroundExplanation';expl.className='experiment-explanation';$('playgroundOutput').insertAdjacentElement('afterend',expl);}expl.innerHTML='';[['Your input',`Task: “${task}”. Audience: ${audience}. Format: ${format}.`],['What happened',`The local template created a ${format.toLowerCase()}-style example for a ${audience.toLowerCase()} audience.`],['Why it happened','The selected audience and format are used to shape the demonstration text. No external AI service was called.'],['What to learn','A well-designed prompt states the task, audience, context and desired output. This makes instructions clearer, but real model output still needs evaluation.']].forEach(([h,t])=>{const a=document.createElement('article');const b=document.createElement('b');b.textContent=h;const p=document.createElement('p');p.textContent=t;a.append(b,p);expl.append(a);});
 });
 $('startExam').addEventListener('click',()=>{if(getCompleted().size<10){alert('Complete all ten learning levels first.');return;}renderExam();});
 refresh();
 window.addEventListener('aie-progress-updated', refresh);
 localStorage.setItem('aie-theme','dark');
 $('jumpIntoLearning').addEventListener('click',e=>{e.preventDefault();$('play').scrollIntoView({behavior:'smooth',block:'start'});});
})();
