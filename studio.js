const $ = selector => document.querySelector(selector);
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const logo = name => '<span class="icon">'+icon(name)+'</span>';
const apps = [
  {
    key:'go', name:'Go Life', desc:'Der inverse Kalorienzähler. Jetzt sagt dir eine App schon vorher, was du bereust.',
    headline:'Servus, Horst!', screen:'<span class="ring"><strong>650</strong>kcal übrig</span>',
    intro:'Vorräte, Meal Prep und Kalorien in einer App. Dein Kühlschrank hat noch einen halben Karfiol. Die Blackbox hat einen Plan.',
    demo() {
      const meals = [
        ['Gemüseomelett','Die Route wurde berechnet. An der nächsten Kreuzung bitte den Karfiol verbrauchen.'],
        ['Döner mit allem','Ziel erreicht. Du befindest dich jetzt auf der roten Couch.'],
        ['Drei Döner','Der Algorithmus hat „Gruppenarbeit“ erkannt und die Rechnung durch drei geteilt.']
      ];
      let i = 0;
      const render = () => {
        $('.demo').innerHTML = '<div class="panel" aria-live="polite"><strong>'+meals[i][0]+'</strong><p>'+meals[i][1]+'</p></div><button class="pill dark next">Route neu berechnen</button>';
        $('.next').onclick = () => { i = (i+1)%meals.length; render(); $('.next').focus(); };
      };
      render();
    }
  },
  {
    key:'finance', name:'Only Finance', wordmark:'<img class="finance-logo" src="Only-Finance.png" alt="Only Finance" width="2172" height="724">', desc:'Zeig uns deine Belege. Für alles andere ist FinanzOnline zuständig.',
    headline:'Deine Ausgaben', screen:'<span class="balance">Studienkosten<b>1.068,00 €</b></span><span class="expense">Fachliteratur <b>49,00 €</b></span>',
    intro:'Der Steuerausgleich für Studierende. Wähl die Belege für deinen Autobericht aus. Keine Sorge, das Finanzamt liest hier nicht mit.',
    demo:financeDemo
  },
  {
    key:'pick', name:'You Pick', desc:'<b>Fuck your Desicion</b><br>Swipe zu zweit bis zum Essensmatch.',
    headline:icon('pick')+'You Pick', screen:'<span class="mini-profile">Margherita, 28 cm</span><span class="mini-actions">'+icon('close')+icon('heart')+'</span>',
    demo:pickDemo
  }
];
const modal = $('dialog');
const content = $('.content');
const show = (html,theme='') => {
  content.className = 'content '+theme;
  content.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
};
$('.close').onclick = () => modal.close();
modal.onclick = e => {
  if(e.target!==modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
};
let previous=-1;
function openApp(i) {
  previous=i;
  const app = apps[i];
  if (app.key === 'pick') return app.demo();
  show((app.wordmark ? '' : logo(app.key))+'<h2 id="dialog-title">'+(app.wordmark || app.name)+'</h2><p>'+app.intro+'</p><div class="demo"></div>', app.key);
  app.demo();
}
apps.forEach((app,i) => {
  const button = document.createElement('button');
  button.className = 'card '+app.key;
  button.setAttribute('aria-label',app.name+' ausprobieren');
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML = '<span class="app-name">'+(app.wordmark || (logo(app.key)+app.name))+'<span class="more"></span></span>'+
    '<span class="desc">'+app.desc+'</span>'+
    '<span class="device" aria-hidden="true"><span class="status">9:41'+icon('status')+'</span><span class="screenhead">'+app.headline+
    '</span><span class="screenbody">'+app.screen+'</span></span>';
  button.onclick = () => openApp(i);
  $('.products').append(button);
});
$('#random').onclick = () => {
  const choices = apps.map((_,i)=>i).filter(i=>i!==previous);
  openApp(choices[Math.floor(Math.random()*choices.length)]);
};
const slides = [
  ['Das Problem.','„Was essen wir?“ – „Mir egal.“ – „Pizza?“ – „Na.“ Genau hier beginnt unser Geschäftsmodell.'],
  ['You Pick.','Zwei Leute swipen unabhängig voneinander nach rechts. Beide wollen Pizza. Das erste einvernehmliche Ergebnis seit Gründung der Projektgruppe.'],
  ['Go Life.','Die Blackbox schaut in die Speis und schlägt Karfiol vor. Wir tragen die Pizza ein. Die Blackbox berechnet die Route neu.'],
  ['Only Finance.','Wir scannen die Rechnung und schreiben „Projektbesprechung“ drauf. Unser Steuerassistent hätte gern eine zweite Meinung.']
];
function pitch(i=0){
  show('<small>MODUS PONENS &nbsp; / &nbsp; '+(i+1)+' VON '+slides.length+'</small><h2 id="dialog-title">'+slides[i][0]+'</h2><p>'+slides[i][1]+'</p><button class="pill light next">'+(i===slides.length-1?'Apps ansehen':'Weiter')+'</button>'+(i?'<button class="back">Zurück</button>':''),'pitch-view');
  $('.next').onclick = () => {
    if(i===slides.length-1){modal.close();location.hash='apps';$('#apps').scrollIntoView();return;}
    pitch(i+1);
  };
  if(i) $('.back').onclick=()=>pitch(i-1);
  $('.next').focus({preventScroll:true});
}
$('#pitch').onclick=()=>pitch();
$('.seal').onclick=()=>{
  show('<h2 id="dialog-title">100% seriös.</h2><p>Dieses Gütesiegel wurde von Modus Ponens entwickelt, geprüft und an Modus Ponens verliehen.</p><div class="panel"><strong>Prüfung bestanden</strong><p>Die Weihnachtsmütze sitzt. Beide Laptops sind aufgeklappt. Niemand schaut in die Kamera.</p></div><button class="pill dark proof">Beweisfoto öffnen</button>','go');
  $('.proof').onclick=openPhoto;
};
function openPhoto(){
  show('<h2 id="dialog-title">Der Vorstand</h2><img src="vorstand.png" alt="Das Team auf der roten Couch"><p>Einziger Tagesordnungspunkt war die Frage, ob die Maus auf der Armlehne funktioniert.</p>');
}
$('#photo').onclick=openPhoto;
function setMenu(open){
  $('#nav').classList.toggle('open',open);
  $('.menu').setAttribute('aria-expanded',String(open));
  $('.menu').setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');
}
$('.menu').onclick=()=>setMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#nav').classList.contains('open')){setMenu(false);$('.menu').focus()}});

function financeDemo(){
  const receipts = [
    ['Laptop',999,'EDV · 17 offene Tabs, einer davon fürs Studium.'],
    ['Fachliteratur',49,'Bücher · Die Folien gab’s gratis.'],
    ['Drei Döner',20,'Ungeklärt · „Mit alles“ ist keine Kostenstelle.']
  ];
  const euros = n => new Intl.NumberFormat('de-AT',{style:'currency',currency:'EUR'}).format(n);
  const target=$('.demo');
  let chosen = new Set([0,1,2]);
  const list=()=>{
    target.innerHTML='<div class="panel receipts">'+receipts.map(([label,price],i)=>
      '<label><input type="checkbox" value="'+i+'" '+(chosen.has(i)?'checked':'')+'>'+label+'<b>'+euros(price)+'</b></label>').join('')+
      '<output></output></div><button class="pill dark report">Autobericht erstellen</button>';
    const total=()=>{
      chosen=new Set(Array.from(target.querySelectorAll('input:checked'),el=>+el.value));
      $('output').textContent='Summe '+euros([...chosen].reduce((sum,i)=>sum+receipts[i][1],0));
      $('.report').disabled=!chosen.size;
    };
    target.querySelector('.receipts').onchange=total;
    total();
    $('.report').onclick=()=>{
      const amount=$('output').textContent;
      target.innerHTML='<div class="panel report-view"><strong>'+amount+'</strong>'+
        [...chosen].map(i=>'<p><b>'+receipts[i][0]+'</b><br>'+receipts[i][2]+'</p>').join('')+
        '</div><p class="note">Beispieldaten · Keine Steuerberatung oder Übermittlung an FinanzOnline.</p>'+
        '<button class="pill dark again">Autobericht noch mal anfordern</button><button class="edit">Belege ändern</button>';
      $('.again').focus({preventScroll:true});
      $('.again').onclick=()=>{
        $('.again').outerHTML='<p class="reply" role="status">„hob i doch gschriebn du sack“</p>';
        $('.edit').focus({preventScroll:true});
      };
      $('.edit').onclick=()=>{list();target.querySelector('input').focus({preventScroll:true})};
    };
  };
  list();
}

const dishes=[
  {file:'pizza', name:'Margherita', size:'28 cm', text:'Bin für was Ernstes offen. Außer Ananas.'},
  {file:'burger', name:'Cheeseburger', size:'180 g', text:'Hab viele Schichten. Die meisten sind Käse.'},
  {file:'sushi', name:'Sushi', size:'12 Stück', text:'Komme mit Stäbchen. Bindung nur mit Reis.'}
];
function pickDemo(){
  let player=1, current=0, firstLikes=[], resolved=false;
  show('<div class="pick-logo">'+icon('pick')+'<h2 id="dialog-title">You Pick</h2></div><p class="tagline">Fuck your Desicion</p><div class="demo" aria-live="polite"></div>', 'pick match-app');
  const target=$('.demo');
  function transition(title,message,action,callback,dish){
    target.innerHTML=(dish?'<img class="matched" src="'+dish.file+'.jpg" alt="'+dish.name+'">':logo('pick'))+
      '<h3>'+title+'</h3><p>'+message+'</p><button class="pill proceed">'+action+'</button>';
    const button=target.querySelector('.proceed');
    button.onclick=callback;
    button.focus({preventScroll:true});
    modal.scrollTop=0;
  }
  function next(like){
    if(resolved) return;
    if(player===1)firstLikes.push(like);
    else if(like && firstLikes[current]){
      resolved=true;
      const dish=dishes[current];
      return transition('It’s a Match!', 'Ihr wollt beide '+dish.name+'. Bitte jetzt bestellen, bevor jemand „oder doch …“ sagt.', 'Neue Runde',pickDemo,dish);
    }
    if(++current<dishes.length)return card();
    if(player===1){
      return transition('Handy weitergeben.', 'Person 2 ist dran. Die erste Auswahl bleibt geheim. Kein „Was hast du genommen?“', 'Ich bin Person 2',()=>{
        player=2;
        current=0;
        card();
      });
    }
    resolved=true;
    transition('Kein Match.', 'Statistisch maximale Überschneidung bei null. Der Vorstand empfiehlt drei Döner und eine kurze Beziehungspause.', 'Noch mal swipen',pickDemo);
  }
  function card(){
    const dish=dishes[current];
    target.innerHTML='<div class="round">Person '+player+' von 2 <span>'+ (current+1)+' / '+dishes.length+'</span></div>'+
      '<div class="swipe-stage"><div class="profile" tabindex="0" role="group" aria-label="'+dish.name+'. Mit Pfeiltasten auswählen.">'+
      '<img draggable="false" alt="" src="'+dish.file+'.jpg"><div class="profile-copy"><h3>'+dish.name+' <span>'+dish.size+'</span></h3><p>'+dish.text+'</p></div>'+
      '<strong class="stamp"></strong></div></div>'+
      '<div class="picks"><button class="no" aria-label="Nein zu '+dish.name+'">'+icon('close')+'</button><button class="yes" aria-label="Ja zu '+dish.name+'">'+icon('heart')+'</button></div>'+
      '<p class="hint">Links ablehnen · Rechts liken</p>';
    const profile=target.querySelector('.profile');
    const stamp=target.querySelector('.stamp');
    let busy=false, startX=null, delta=0;
    function move(x){
      profile.style.transform='translateX('+x+'px) rotate('+x/18+'deg)';
      stamp.className='stamp '+(x>0?'like':'nope');
      stamp.textContent=x>0?'LIKE':'NOPE';
      stamp.style.opacity=String(Math.min(Math.abs(x)/55,1));
    }
    function choose(yes){
      if(busy)return;
      busy=true;
      profile.classList.remove('dragging');
      move((yes?1:-1)*profile.offsetWidth*1.35);
      const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:215;
      setTimeout(()=>{if(modal.open && profile.isConnected)next(yes)},delay);
    }
    target.querySelector('.yes').onclick=()=>choose(true);
    target.querySelector('.no').onclick=()=>choose(false);
    target.onkeydown=e=>{
      if(!profile.isConnected)return;
      if(['ArrowRight','ArrowLeft'].includes(e.key)){
        e.preventDefault();
        if(!e.repeat) choose(e.key==='ArrowRight');
      }
    };
    profile.onpointerdown=e=>{
      if(busy||!e.isPrimary||e.button!==0)return;
      startX=e.clientX;
      delta=0;
      profile.setPointerCapture(e.pointerId);
      profile.classList.add('dragging');
    };
    profile.onpointermove=e=>{
      if(startX===null||busy||!e.isPrimary)return;
      delta=e.clientX-startX;
      move(delta);
    };
    profile.onlostpointercapture=profile.onpointercancel=profile.onpointerup=e=>{
      if(startX===null||!e.isPrimary)return;
      startX=null;
      profile.classList.remove('dragging');
      if(busy)return;
      if(e.type==='pointerup' && Math.abs(delta)>profile.offsetWidth*.18)choose(delta>0);
      else move(0);
    };
    profile.focus({preventScroll:true});
    modal.scrollTop=0;
  }
  card();
}
