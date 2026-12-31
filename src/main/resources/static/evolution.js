'use strict';
(() => {
 const $ = id => document.getElementById(id);
 const getCompleted = () => { try { return new Set((JSON.parse(localStorage.getItem('aie-completed') || '[]')).map(Number)); } catch { return new Set(); } };
 function refresh(){
  if($('donePill'))$('donePill').textContent=`✓ ${getCompleted().size}/10 done`;
  if(!$('hubProgressBar'))return;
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
  $('startExam').disabled=count<10 && !passed;
  $('startExam').textContent=passed?'View certificate':'Start final assessment';
 }
 const knowledge=[
  [/\bml\b|mach\w*\s+le[a-z]*ing|knn|training data/i,'Machine learning finds patterns in examples. In this project, Level 2 demonstrates K-Nearest Neighbours: it compares a new message with labelled examples and uses the closest neighbours to predict a label.'],
  [/neural|neuron|weight|bias/i,'A neural network contains connected computational units. A neuron combines inputs with weights and a bias, then applies an activation function.'],
  [/transformer|attention|token/i,'Transformers process token sequences using attention. Attention helps the model weigh which other tokens are relevant when building a representation.'],
  [/generative|llm|large language/i,'Generative AI creates content such as text, images or audio. A large language model generates text by predicting likely next tokens from context.'],
  [/agent|tool/i,'An AI agent can interpret a goal, plan steps, observe tool results and adjust its plan. Real agents need permissions, safety limits and human oversight.'],
  [/multimodal|image|audio|speech/i,'Multimodal AI works with more than one kind of information, such as text, images and audio. This learning project demonstrates the idea with a simulation.'],
  [/certificate|exam|assessment/i,'To earn the AI Evolution course certificate, complete all ten levels and pass the final assessment with at least 80%.'],
  [/level|course|start/i,'Start with Level 1 and complete each hands-on activity. The next level unlocks after the previous one is completed. You can switch between Play, Learn and Code.']
 ];
 const names=['Rule-Based AI','Machine Learning','Neural Networks','Deep Learning','Transformers','Generative AI','Large Language Models','Multimodal AI','AI Agents','Emerging & Advanced AI'];
 const level=Number(new URLSearchParams(location.search).get('level'));
 const topic=names[level-1]?`Level ${level}: ${names[level-1]}`:'';
 if(topic&&$('miloIntro'))$('miloIntro').textContent=`Ask me your doubts about ${topic}.`;
 async function askMilo(){
  const input=$('miloQuestion'), button=$('miloAsk'), q=input.value.trim();if(!q||button.disabled)return;
  const chat=$('miloChat');const add=(who,text)=>{const p=document.createElement('p'),b=document.createElement('b'),t=document.createTextNode(text);b.textContent=who+': ';p.append(b,t);chat.append(p);chat.scrollTop=chat.scrollHeight;return t;};
  add('You',q);input.value='';button.disabled=true;const answer=add('Milo','Thinking…');
  try{
   const res=await fetch('/api/milo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:topic?`(${topic}) ${q}`:q})});
   if(!res.ok)throw new Error('error '+res.status);
   answer.textContent=(await res.json()).answer;
  }catch(err){
   const match=knowledge.find(([re])=>re.test(q));
   answer.textContent=(match?match[1]+' ':'')+`(Offline mode: Milo AI could not be reached, ${err.message}.)`;
  }
  button.disabled=false;chat.scrollTop=chat.scrollHeight;
 }
 $('miloAsk')?.addEventListener('click',askMilo);$('miloQuestion')?.addEventListener('keydown',e=>{if(e.key==='Enter')askMilo();});
 $('runPlayground')?.addEventListener('click',()=>{
  const task=$('playgroundTask').value.trim();if(!task){$('playgroundOutput').textContent='Enter a task first.';return;}
  const audience=$('playgroundAudience').value,format=$('playgroundFormat').value;
  const simulated=format==='Step-by-step guide'?'1. Define the problem. 2. Identify the relevant data or concept. 3. Test the result and review limitations.':format==='Code example'?'Example: // identify input → apply the method → inspect the output':'The key idea is to understand the problem, choose an appropriate method, and evaluate the result.';$('playgroundOutput').textContent=`PROMPT PREVIEW\nTask: ${task}\nAudience: ${audience}\nFormat: ${format}\n\nSIMULATED RESPONSE\n${task} — explained for a ${audience.toLowerCase()} audience. ${simulated}\n\nThis is a local prompt-design demonstration, not a response generated by a live AI model.`;let expl=$('playgroundExplanation');if(!expl){expl=document.createElement('div');expl.id='playgroundExplanation';expl.className='experiment-explanation';$('playgroundOutput').insertAdjacentElement('afterend',expl);}expl.innerHTML='';[['Your input',`Task: “${task}”. Audience: ${audience}. Format: ${format}.`],['What happened',`The local template created a ${format.toLowerCase()}-style example for a ${audience.toLowerCase()} audience.`],['Why it happened','The selected audience and format are used to shape the demonstration text. No external AI service was called.'],['What to learn','A well-designed prompt states the task, audience, context and desired output. This makes instructions clearer, but real model output still needs evaluation.']].forEach(([h,t])=>{const a=document.createElement('article');const b=document.createElement('b');b.textContent=h;const p=document.createElement('p');p.textContent=t;a.append(b,p);expl.append(a);});
 });
 $('startExam')?.addEventListener('click',()=>{if(localStorage.getItem('aie-cert-passed')==='true'){location.href='certificate.html';return;}if(getCompleted().size<10){alert('Complete all ten learning levels first.');return;}location.href='assessment.html';});
 window.addEventListener('pageshow', refresh);
 refresh();
 window.addEventListener('aie-progress-updated', refresh);
 localStorage.setItem('aie-theme','dark');
 $('jumpIntoLearning')?.addEventListener('click',e=>{e.preventDefault();$('play').scrollIntoView({behavior:'smooth',block:'start'});});
})();
