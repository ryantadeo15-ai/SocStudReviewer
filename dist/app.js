const lessons=[...early,...later];
const years=['First year','Second year','Third year','Fourth year'];
const themes=['Foundations of social studies','Society, place and change','Inquiry and teaching methods','Field study and internship'];

const page=document.querySelector('#page');
const dialog=document.querySelector('#lesson');
const safe=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const modules=[
  ['Handout Lesson 3 Part C','PDF','https://ap.wps.com/cms/docs/d/cbRaqtcpEJvF4qKo?sa=S3&st=0'],
  ['Urban Geography Module','DOCX','https://ap.wps.com/cms/docs/d/cbRaqnAtTkdM5JN5?sa=S3&st=0']
];
let records={};
try{records=JSON.parse(localStorage.getItem('aral-atlas-v1'))||{}}catch{}
const completed=l=>records[l.title]===true;
const yearLessons=y=>lessons.filter(l=>l.year===y);
const learned=list=>list.filter(completed).length;
const nav=(name,label)=>'<button data-view="'+name+'">'+label+'</button>';
document.querySelector('#yearnav').innerHTML=years.map((s,i)=>nav('year'+(i+1),s)).join('');
const courseRow=l=>'<button class="item" data-lesson="'+lessons.indexOf(l)+'"><span><small>'+safe(l.group)+'</small><strong>'+safe(l.title)+'</strong></span><span class="tag">'+(completed(l)?'Reviewed ✓':'Study')+'</span></button>';
const moduleRow=([name,type,url])=>'<a class="item" href="'+safe(url)+'" target="_blank" rel="noopener"><span><small>WPS Office · '+type+'</small><strong>'+name+'</strong></span><span class="tag">Open file</span></a>';
const basis='<div class="source"><p>These year groups are a suggested study sequence. Check your PSU prospectus for the subjects assigned to your cohort.</p><a href="https://pampangastateu.edu.ph/academics/dhvsu-campuses/main-campus/college-of-education-college-details" target="_blank" rel="noopener">PSU College of Education</a><a href="https://ched.gov.ph/wp-content/uploads/2017/11/CMO-No.-75-s.-2017.pdf" target="_blank" rel="noopener">CHED BSEd standards</a></div>';
function render(){
 const view=location.hash.slice(1)||'home';
 const y=/^year[1-4]$/.test(view)?Number(view.at(-1)):0;
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 let name='Dashboard';
 if(y){name=years[y-1];page.innerHTML='<section class="studyhead"><div class="kicker">'+name+'</div><h1>'+themes[y-1]+'</h1><p class="intro">'+yearLessons(y).length+' review topics · '+learned(yearLessons(y))+' reviewed</p></section><div class="items">'+yearLessons(y).map(courseRow).join('')+'</div>'+(y===2?'<div class="sectionhead"><h2>Related module</h2></div>'+moduleRow(modules[1]):'')+basis}
 else if(view==='library'){name='Module library';page.innerHTML='<section class="studyhead"><h1>Module library</h1></section><h2>Your materials</h2><p class="intro">Open your original class files in WPS. The study notes below are independently researched.</p><div class="items">'+modules.map(moduleRow).join('')+'</div><div class="sectionhead"><h2>Study notes</h2></div><input class="search" type="search" aria-label="Search study notes" placeholder="Search by subject, year or keyword"><div id="results" class="items"></div>';const input=page.querySelector('input');const filter=()=>{const term=input.value.trim().toLowerCase();const found=lessons.filter(l=>[l.title,l.group,years[l.year-1],'year '+l.year,...l.notes].join(' ').toLowerCase().includes(term));document.querySelector('#results').innerHTML=found.map(courseRow).join('')||'<p>No matching topics. Try a broader keyword.</p>'};input.oninput=filter;filter()}
 else if(view==='progress'){name='My progress';page.innerHTML='<section class="studyhead"><div class="kicker">Practice record</div><h1>My progress</h1><p class="intro">'+learned(lessons)+' of '+lessons.length+' topics reviewed. A correct practice answer marks a topic as reviewed on this browser.</p></section><div class="grid">'+years.map((s,i)=>{const list=yearLessons(i+1),n=learned(list);return '<button class="card" data-view="year'+(i+1)+'"><h3>'+s+'</h3><div class="meter"><i style="width:'+100*n/list.length+'%"></i></div>'+n+' / '+list.length+' reviewed</button>'}).join('')+'</div>'}
 else{const next=lessons.find(l=>!completed(l))||lessons[0];page.innerHTML='<section class="hero"><div class="copy"><div class="kicker">BSEd · Pampanga State University</div><h1>Social Studies Reviewer</h1><p>Study notes and practice questions for your four-year journey in Araling Panlipunan.</p><button class="primary" data-lesson="'+lessons.indexOf(next)+'">'+(learned(lessons)?'Continue studying':'Start studying')+'</button></div></section><div class="sectionhead"><h2>Browse by year</h2><span class="meta">'+lessons.length+' topics</span></div><div class="grid">'+years.map((s,i)=>'<button class="card" data-view="year'+(i+1)+'"><h3>'+s+'</h3><p>'+themes[i]+'</p><div class="cardfoot"><span>'+yearLessons(i+1).length+' topics</span><span class="meta">'+learned(yearLessons(i+1))+' reviewed</span></div></button>').join('')+'</div><div class="sectionhead"><h2>Your materials</h2></div><div class="items">'+modules.map(moduleRow).join('')+'</div>'+basis;}
 document.querySelector('#breadcrumb').textContent=name;document.title=name+' | socstud';
}
function openLesson(index){const l=lessons[index];const body=document.querySelector('#lessonBody');body.innerHTML='<div class="kicker">'+years[l.year-1]+' · '+safe(l.group)+'</div><h2 id="dialogTitle">'+safe(l.title)+'</h2>'+l.notes.map(n=>'<p class="note">'+safe(n)+'</p>').join('')+'<p class="source">Read further · <a href="'+safe(l.url)+'" target="_blank" rel="noopener">'+safe(l.source)+'</a></p><hr><h3>Check your understanding</h3><p>'+safe(l.question)+'</p><div class="answers">'+l.choices.map((c,i)=>'<button data-choice="'+i+'">'+safe(c)+'</button>').join('')+'</div><div class="feedback" role="status"></div><button class="secondary" id="continue" hidden>Next topic</button>';dialog.setAttribute('aria-labelledby','dialogTitle');if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 const buttons=[...body.querySelectorAll('[data-choice]')],feedback=body.querySelector('.feedback');buttons.forEach((b,i)=>b.onclick=()=>{b.disabled=true;if(i!==l.answer){feedback.textContent='Try again. Revisit the notes above and choose another answer.';return}buttons.forEach(btn=>btn.disabled=true);b.classList.add('correct');records[l.title]=true;let saved=true;try{localStorage.setItem('aral-atlas-v1',JSON.stringify(records))}catch{saved=false}feedback.textContent='Correct. '+l.why+(saved?'':' Progress is available for this session only.');const next=body.querySelector('#continue');next.hidden=false;next.textContent=index+1<lessons.length?'Next topic':'View my progress';next.onclick=()=>{if(index+1<lessons.length)openLesson(index+1);else{dialog.close();location.hash='progress'}}});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view],[data-lesson]');if(!b)return;if(b.dataset.view){location.hash=b.dataset.view;window.scrollTo(0,0)}else openLesson(Number(b.dataset.lesson))});
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.onclose=render;window.onhashchange=render;render();

