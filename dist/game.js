let round = null;
function startRound(pool, first) {
  const cards = pool.filter(topic => topic !== first);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  if (first) cards.unshift(first);
  round = {cards: cards.slice(0,5), answers: [], turn: 0, streak: 0, best: 0};
  if (location.hash === '#game') render();
  else location.hash = 'game';
}
function gameView() {
  page.innerHTML = '<section class="studyhead"><div class="kicker">Review game</div><h1>Recall Rally</h1></section><section class="rally"></section>';
  const arena = page.querySelector('.rally');
  if (!round) {
    arena.innerHTML = '<h2>Play a five-question round</h2><p>Build a streak with consecutive correct answers. After each round you can replay your missed questions.</p><label for="pool">Choose your topics</label><select id="pool"><option value="0">All years</option>' +
      years.map((y,i)=>'<option value="'+(i+1)+'">'+y+'</option>').join('')+'</select><button class="primary" id="play">Start round</button>';
    arena.querySelector('#play').onclick = () => {
      const y = Number(arena.querySelector('select').value);
      startRound(y ? yearLessons(y) : lessons);
    };
    return;
  }
  const {cards, answers, turn} = round;
  if (turn === cards.length) {
    const missed=cards.filter((l,i)=>l.answer!==answers[i]);
    arena.innerHTML='<div class="kicker">Round complete</div><h2>'+ (cards.length-missed.length)+' of '+cards.length+' correct</h2><p>Best streak · '+round.best+'</p>'+
      (missed.length?'<h3>Practice again</h3><ul>'+missed.map(l=>'<li>'+safe(l.title)+'</li>').join('')+'</ul><button class="primary" id="retry">Replay missed questions</button> ':'')+
      '<button class="secondary" id="again">Choose a new round</button>';
    if (missed.length) arena.querySelector('#retry').onclick=()=>startRound(missed);
    arena.querySelector('#again').onclick=()=>{round=null;gameView()};
    return;
  }
  const topic=cards[turn], answered=answers.length>turn;
  arena.innerHTML='<div class="row"><span class="kicker">Question '+(turn+1)+' of '+cards.length+'</span><span class="meta">Streak · '+round.streak+'</span></div><progress aria-label="Questions answered" max="'+cards.length+'" value="'+answers.length+'"></progress><small>'+safe(topic.group)+'</small><h2>'+safe(topic.question)+'</h2><div class="answers">'+
    topic.choices.map((c,i)=>'<button data-pick="'+i+'" '+(answered?'disabled':'')+' class="'+(answered&&i===topic.answer?'correct':'')+'">'+safe(c)+'</button>').join('')+'</div>'+
    (answered?'<p class="outcome" role="status"><strong>'+(answers[turn]===topic.answer?'Correct!':'Correct answer · '+safe(topic.choices[topic.answer]))+'</strong><br>'+safe(topic.why)+'</p><button class="primary" id="advance">'+(turn+1===cards.length?'Show results':'Next question')+'</button>':'');
  arena.querySelectorAll('[data-pick]').forEach(button=>button.onclick=()=>{
    if (answers.length>turn) return;
    const choice=Number(button.dataset.pick);
    answers.push(choice);
    round.streak=choice===topic.answer?round.streak+1:0;
    round.best=Math.max(round.best,round.streak);
    gameView();page.querySelector('#advance').focus();
  });
  if(answered) arena.querySelector('#advance').onclick=()=>{
    round.turn++;gameView();
    const heading=page.querySelector('.rally h2');
    heading.tabIndex=-1;heading.focus();
  };
}
