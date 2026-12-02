const assets={"box": "assets/box.webp", "orange": "assets/orange.webp", "blue": "assets/blue.webp", "item8": "assets/item8.webp", "item7": "assets/item7.webp", "item6": "assets/item6.webp", "item5": "assets/item5.webp", "item4": "assets/item4.webp", "item3": "assets/item3.webp", "item2": "assets/item2.webp", "item1": "assets/item1.webp", "item0": "assets/item0.webp", "rivalry": "assets/rivalry.webp", "finals": "assets/finals.webp", "fall": "assets/fall.webp"};
const teams=[
 {id:'usc',name:'USC Trojans',mark:'SC',colors:['#79242c','#ffce70'],game:'League of Legends',title:'Rivalry night against UCLA',status:'Up next',detail:'USC takes on UCLA in a best-of-three series. The campus watch party opens at 6:30 PM Pacific, ahead of the 7 PM match.'},
 {id:'uci',name:'UC Irvine Anteaters',mark:'UCI',colors:['#293e57','#ffce6a'],game:'Valorant',title:'Anteaters take the series 2–1',status:'Final',detail:'UC Irvine edged out UC San Diego on the deciding map after splitting the first two games.'},
 {id:'ucla',name:'UCLA Bruins',mark:'LA',colors:['#396689','#ffdf85'],game:'League of Legends',title:'Bruins announce their starting five',status:'Roster',detail:'UCLA will field its regular-season lineup against USC. Draft begins at 7 PM Pacific in the first game of the series.'},
 {id:'stan',name:'Stanford Cardinal',mark:'S',colors:['#7e252b','#fff2df'],game:'Rocket League',title:'Cardinal advance to the semifinals',status:'Result',detail:'Stanford secured a semifinal berth with a three-game sweep in the collegiate quarterfinal.'}];

const fixtures={
 usc:{teams:'USC vs. UCLA',game:'League of Legends',format:'Best of 3',short:'USC / UCLA',day:'Dec 3 · 7 PM PT',theme:'cardinal'},
 uci:{teams:'UC Irvine vs. UC San Diego',game:'Valorant',format:'Best of 3',short:'UCI / UCSD',day:'Dec 4 · 5 PM PT',theme:'teal'},
 stan:{teams:'Stanford vs. Cal',game:'Rocket League',format:'Best of 5',short:'STAN / CAL',day:'Dec 5 · 6 PM PT',theme:'violet'}
};
const markets=[
 ['usc','Series','Match winner','Who wins the series?',['USC','UCLA'],[64,36],'The team that wins two games takes the series.'],
 ['usc','Draft','Champion pick','Will Ahri be picked?',['Yes','No'],[42,58],'Yes if either team locks in Ahri during the Game 1 draft. Bans do not count.'],
 ['usc','Series','Exact score','How does the series finish?',['USC 2–0','USC 2–1','UCLA 2–1','UCLA 2–0'],[27,37,22,14],'Pick the winner and final game score of the best-of-three series.'],
 ['usc','Draft','Mid lane · Game 1','Who starts in mid for USC?',['Ahri','Orianna','Azir','Other'],[31,28,19,22],'Uses the starting mid laner’s assigned champion after draft swaps.'],
 ['usc','Objectives','First dragon · Game 1','Who secures the first dragon?',['USC','UCLA','No dragon'],[54,44,2],'The first credited dragon kill in Game 1 decides this pick.'],
 ['usc','Maps & games','Combined kills · Game 1','How many total kills?',['0–19','20–29','30 or more'],[24,48,28],'Add both teams’ final champion kills in Game 1.'],
 ['uci','Series','Match winner','Who takes the rematch?',['UC Irvine','UC San Diego'],[56,44],'The team that wins two maps wins the series.'],
 ['uci','Maps & games','Opening map','How close is Map 1?',['1–3 rounds','4–6 rounds','7+ rounds'],[38,41,21],'Use the absolute round differential at the end of Map 1, including overtime.'],
 ['uci','Objectives','Pistol round','Who wins the opening pistol?',['UC Irvine','UC San Diego'],[51,49],'Settles on the winner of round one on the opening map.'],
 ['uci','Draft','Agent select','Which sentinel does UCI field?',['Killjoy','Cypher','Other / none'],[46,35,19],'Uses Map 1. If both are selected, Killjoy takes precedence.'],
 ['stan','Series','Match winner','Who wins the Bay Area series?',['Stanford','Cal'],[59,41],'The first team to win three games wins the series.'],
 ['stan','Objectives','First goal · Game 1','Who finds the net first?',['Stanford','Cal'],[53,47],'Uses the credited scoring team, including an overtime goal.'],
 ['stan','Maps & games','Series length','How far does the series go?',['3 games','4 games','5 games'],[23,44,33],'Count all completed games in the best-of-five series.'],
 ['stan','Maps & games','Overtime · Game 1','Does the opener go to overtime?',['Yes','No'],[32,68],'Yes if the opening game is tied at the end of regulation.']
].map(([fixture,category,type,q,opts,odds,rule],i)=>({fixture,category,type,q,opts,odds,rule,i,context:fixtures[fixture].short+' · '+fixtures[fixture].game}));
const extraPicks={fall:[6,7,8,9],rivalry:[2,3,4,5],finals:[10,11,12,13]};
const pickXP={fall:90,rivalry:100,finals:70};
const lootNames={blue:'Blue Essence',orange:'Orange Essence',box:'Hextech Chest + Key'};
const cdn='https://raw.communitydragon.org/16.3/plugins/rcp-be-lol-game-data/global/default/v1/hextech-images/';
const lootURL={blue:cdn+'currency_champion.png',orange:cdn+'currency_cosmetic.png',box:cdn+'chest_key_bundle.png'};
const lootTracks={fall:[['blue',500,13180],['box',1,13420],['orange',150,13600]],rivalry:[['orange',100,650],['blue',750,790],['box',1,930]],finals:[['blue',350,490],['orange',200,590],['box',1,690]]};

const passes={
 fall:{name:'Fall 2026',name2:'Battlepass',color:'#eaa566',type:'Season pass',base:12720,art:'fall',pos:'center 42%',desc:'Follow the collegiate season and earn USC fan rewards.',levels:[11,12,13],thresholds:[11000,12000,13000],offset:0},
 rivalry:{name:'#BeatTheBruins',name2:'Rivalry pass',color:'#ed8581',type:'Rivalry event',base:180,art:'rivalry',pos:'right 50%',desc:'Make your call, join rivalry night, and back the Trojans.',levels:[1,2,3],thresholds:[100,300,550],offset:3},
 finals:{name:'Finals Season',name2:'Finals pass',color:'#bba1e5',type:'Finals event',base:70,art:'finals',pos:'center 30%',desc:'Catch up on the results and call the next draft.',levels:[1,2,3],thresholds:[50,180,400],offset:6}
};
const items=[
 ['Fan crest','Profile badge','Equip an amethyst crest in your GGU reward collection.'],
 ['Trojan rally emote','Chat cosmetic','A cardinal-and-gold “Fight On” emote for rivalry night.'],
 ['Campus boba voucher','Campus perk','A sample single-drink reward for the campus watch party.'],
 ['Rivalry scarf','Fan collectible','A cardinal-and-gold scarf from the rivalry collection.'],
 ['Victory shield','Profile badge','A gold shield celebrating the USC–UCLA rivalry.'],
 ['Varsity jacket','Team merchandise','The cardinal varsity jacket with cream sleeves from the rivalry pass.'],
 ['Midnight pin','Profile badge','A crescent-moon enamel pin from the Finals Season collection.'],
 ['Finals mug','Campus perk','A lavender study-break mug with a silver star.'],
 ['Overtime headset','Gear reward','Violet-and-gold audio gear from the Finals Season reward track.']
];
const missions={
 fall:[
  {id:'call',name:'Call the series',task:'Submit both rivalry predictions.',goal:2,xp:300,count:s=>[0,1].filter(i=>s.picks[i]!==undefined).length,action:'predict',label:'Make picks',per:true},
  {id:'news',name:'Campus correspondent',task:'Read two different team updates.',goal:2,xp:120,count:s=>s.read.length,action:'news',label:'Read updates'},
  {id:'party',name:'Show up for USC',task:'Check in at the rivalry watch party.',goal:1,xp:180,count:s=>+s.checked,action:'event',label:'Check in'}
 ],
 rivalry:[
  {id:'winner',name:'Pick a side',task:'Predict the USC–UCLA series winner.',goal:1,xp:150,count:s=>+(s.picks[0]!==undefined),action:'predict',label:'Make pick'},
  {id:'rsvp',name:'Save your seat',task:'RSVP to the rivalry watch party.',goal:1,xp:80,count:s=>+s.rsvp,action:'event',label:'RSVP'},
  {id:'door',name:'Rivalry roll call',task:'Check in after your RSVP.',goal:1,xp:170,count:s=>+s.checked,action:'event',label:'Check in'}
 ],
 finals:[
  {id:'recaps',name:'Catch the results',task:'Read the UCI and Stanford recaps.',goal:2,xp:120,count:s=>['uci','stan'].filter(id=>s.read.includes(id)).length,action:'recaps',label:'Read recaps'},
  {id:'quiz',name:'Recap check',task:'Answer a question about the UCI series.',goal:1,xp:160,count:s=>+s.quiz,action:'quiz',label:'Take quiz'},
  {id:'draft',name:'Read the draft',task:'Predict whether Ahri will be picked.',goal:1,xp:90,count:s=>+(s.picks[1]!==undefined),action:'predict',label:'Predict draft'}
 ]
};
// Keep each fan's shuffled loot order stable across sessions and claims.
function lootOrder(){
 const ids=Object.keys(lootTracks),key='ggu-loot-order-v1';
 try{
  const order=JSON.parse(localStorage.getItem(key));
  if(ids.every(id=>Array.isArray(order?.[id])&&order[id].slice().sort().join(',')==='0,1,2'))return order
 }catch{}
 const order={};
 for(const id of ids){
  const sequence=[0,1,2];
  for(let i=sequence.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[sequence[i],sequence[j]]=[sequence[j],sequence[i]]}
  order[id]=sequence
 }
 try{localStorage.setItem(key,JSON.stringify(order))}catch{}
 return order
}
const draw=lootOrder();
const rewardInfo=[];
for(const [id,p] of Object.entries(passes)){
 const original=[p.offset,p.offset+1,p.offset+2];
 p.ids=original.slice();
 original.forEach((item,j)=>rewardInfo[item]={id,tier:p.levels[j],need:p.thresholds[j],asset:'item'+item});
 for(const [slot,drawn] of draw[id].entries()){
  const [asset,qty]=lootTracks[id][drawn],need=lootTracks[id][slot][2];
  const n=items.length,tier=p.levels.at(-1)+1;
  items.push([qty>1?fmtQty(qty)+' '+lootNames[asset]:lootNames[asset],'League loot','A collectible demo reward on the '+p.name+' track. Claim it here when you reach '+fmtQty(need)+' pass XP.']);
  rewardInfo[n]={id,tier,need,asset};p.ids.push(n);p.levels.push(tier);p.thresholds.push(need)
 }
 const indices=extraPicks[id],per=pickXP[id];
 const match=fixtures[markets[indices[0]].fixture];
 missions[id].push({id:'slate',name:'Scout the slate',task:'Pick all four '+match.short+' bonus markets.',goal:4,xp:per*4,count:s=>indices.filter(i=>s.picks[i]!==undefined).length,action:'scout',label:'See markets',per:true})
}
function fmtQty(n){return n.toLocaleString('en-US')}

const defaults=()=>({picks:{},follow:['usc','uci','ucla'],read:[],claimed:[0],rsvp:false,checked:false,quiz:false});
const key='ggu-fan-mvp-v2';
function readState(){
 const s=defaults();
 try{
  const current=JSON.parse(localStorage.getItem(key)),old=current||JSON.parse(localStorage.getItem('ggu-season01-v1'));
  if(!old)return s;
  for(const m of markets){const pick=old.picks?.[m.i];if(Number.isInteger(pick)&&pick>=0&&pick<m.opts.length)s.picks[m.i]=pick}
  if(Array.isArray(old.follow))s.follow=teams.filter(t=>old.follow.includes(t.id)).map(t=>t.id);
  if(Array.isArray(old.claimed)){const ids=current?old.claimed:old.claimed.map(n=>n-11);s.claimed=[...new Set(ids.filter(n=>Number.isInteger(n)&&n>=0&&n<items.length))]}
  if(current){s.read=teams.filter(t=>current.read?.includes(t.id)).map(t=>t.id);s.rsvp=!!current.rsvp;s.checked=s.rsvp&&!!current.checked;s.quiz=!!current.quiz}
 }catch{}return s
}
let state=readState(),page='home',pid='fall',timer;
const names={home:'Fan dashboard',battlepass:'Battlepass',predictions:'Predictions',teams:'My teams',collection:'My rewards'};
const previousMeters=new Map();
function progress(m){return Math.min(m.goal,m.count(state))}
function total(id){return passes[id].base+missions[id].reduce((sum,m)=>sum+(m.per?progress(m)*m.xp/m.goal:progress(m)===m.goal?m.xp:0),0)}
function unlocked(i){const r=rewardInfo[i];return !!r&&total(r.id)>=r.need}
function passFor(i){return rewardInfo[i].id}
function notice(msg){const t=document.querySelector('.toast');t.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>t.textContent='',3800)}
function changed(update,msg){
 const before=Object.fromEntries(Object.keys(passes).map(id=>[id,total(id)]));update();
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 const gains=Object.keys(passes).filter(id=>total(id)>before[id]).map(id=>'+'+(total(id)-before[id])+' '+passes[id].name+' XP');
 render();notice([msg,...gains].join(' · '))
}
const fmt=n=>n.toLocaleString('en-US');
function bar(id,value,max,label){
 const to=Math.min(100,Math.max(0,max?100*value/max:0)),from=previousMeters.get(id)??to;
 previousMeters.set(id,to);
 return `<div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.min(max,value)}"><i style="--from:${from}%;--to:${to}%"></i></div>`
}
function passStatus(id){
 const p=passes[id],xp=total(id),next=p.thresholds.findIndex(t=>xp<t),idx=next<0?p.ids.length-1:Math.max(0,next-1);
 return {tier:p.levels[idx],next,base:next<=0?0:p.thresholds[next-1],target:next<0?p.thresholds.at(-1):p.thresholds[next],xp}
}
function passMeter(id){
 const s=passStatus(id),complete=s.next===-1;
 return `<div class="hero-meter"><div class="between"><span class="mini">Tier ${s.tier} · ${complete?'Track complete':fmt(s.target-s.xp)+' XP to next tier'}</span><small>${fmt(s.xp)} XP</small></div>${bar(id,complete?1:s.xp-s.base,complete?1:s.target-s.base,passes[id].name+' tier progress')}</div>`
}
const uri=(route,id)=>'#/'+route+(id?'/'+id:'');
const go=(route,id)=>{location.hash=uri(route,id)};
function action(txt,route,id,cls='link'){return `<a class="${cls}" href="${uri(route,id)}">${txt}</a>`}
function heading(title,link=''){return `<div class="heading between"><h2>${title}</h2>${link}</div>`}
function passTabs(){return '<div class="passtabs" aria-label="Active passes">'+Object.entries(passes).map(([id,p])=>`<a class="pass-tab" style="--t:${p.color}" aria-current="${pid===id}" href="${uri(page,id)}"><i class="pip"></i>${p.name}</a>`).join('')+'</div>'}
function artstyle(id){const p=passes[id];return `--art:url('${assets[p.art]}');--pos:${p.pos};--t:${p.color}`}
function itemArt(i){return `<span class="render">${lootImage(i)}</span>`}
function rewardState(i){return state.claimed.includes(i)?'Claimed':unlocked(i)?'Ready to claim':'Locked'}
function spotIndex(){const ids=passes[pid].ids;return ids.find(i=>unlocked(i)&&!state.claimed.includes(i))??ids.find(i=>!unlocked(i))??ids.at(-1)}
function hero(){
 const p=passes[pid],i=spotIndex();
 return `<div class="hero-grid"><section class="hero" style="${artstyle(pid)}"><div class="herobody"><div class="eyebrow">USC ESPORTS &nbsp; / &nbsp; ${p.type}</div><h2>${p.name}<br><span>${p.name2}</span></h2><p class="sub">${p.desc}</p><div class="actions">${action('Open battlepass &nbsp; →','battlepass',pid,'btn')}</div></div>${passMeter(pid)}</section>
 <section class="spot"><div class="between"><span class="mini">Reward spotlight</span><span class="flag">Tier ${rewardInfo[i].tier}</span></div>${itemArt(i)}<h3>${items[i][0]}</h3><small>${items[i][1]} · ${rewardState(i)}</small><button class="${unlocked(i)&&!state.claimed.includes(i)?'btn':'soft'}" data-item="${i}">${unlocked(i)&&!state.claimed.includes(i)?'Claim reward':'View reward'} &nbsp; →</button></section></div>`
}
function rewardCard(i){
 const p=passes[passFor(i)];
 return `<button class="reward" data-item="${i}">${itemArt(i)}<span class="rewardhead"><span class="rtype">Tier ${rewardInfo[i].tier}</span><span class="flag ${unlocked(i)&&!state.claimed.includes(i)?'ready':''}">${rewardState(i)}</span></span><strong>${items[i][0]}</strong><br><small>${items[i][1]}</small></button>`
}
function missionRow(m){
 const n=progress(m),done=n===m.goal;
 return `<div class="mission ${done?'done':''}"><span class="medal" aria-hidden="true">${done?'✓':'✧'}</span><div class="info"><strong>${m.name}</strong><small>${m.task}</small>${bar(pid+'-'+m.id,n,m.goal,m.name)}<span class="xp">${n}/${m.goal} · ${m.xp} XP${m.per?' ('+(m.xp/m.goal)+' per pick)':''}</span></div>${done?'<span class="flag">Complete</span>':`<button class="link" data-task="${m.action}">${m.label} →</button>`}</div>`
}
function missionPanel(){const ms=missions[pid];return `<section class="panel">${heading('Pass missions','<span class="meta">'+ms.filter(m=>progress(m)===m.goal).length+'/'+ms.length+' complete</span>')}<div class="missions">${ms.map(missionRow).join('')}</div></section>`}
const reelPositions={};
function lootImage(i){
 const a=rewardInfo[i].asset;
 if(!lootURL[a])return '<img alt="" src="'+assets[a]+'">';
 return '<img alt="" class="lootIcon" src="'+assets[a]+'" data-official="'+lootURL[a]+'">'
}
const officialIcons=new Map();
function loadIcons(){
 document.querySelectorAll('img[data-official]').forEach(el=>{
  const url=el.dataset.official;
  if(!officialIcons.has(url))officialIcons.set(url,new Promise(resolve=>{
   const probe=new Image();probe.onload=()=>resolve(true);probe.onerror=()=>resolve(false);probe.src=url
  }));
  officialIcons.get(url).then(ok=>{if(ok&&el.isConnected)el.src=url})
 })
}
function campaignHero(){
 const p=passes[pid],missionsDone=missions[pid].filter(m=>progress(m)===m.goal).length;
 if(pid==='fall')return `<section class="fallstage stage" style="${artstyle(pid)}"><div class="fallcopy"><div class="eyebrow">USC ESPORTS / SEASON 01</div><h2>FALL <em>2026</em></h2><div class="stageline">Collegiate battlepass</div>${passMeter(pid)}</div><div class="stagecaption"><span class="mini">League of Legends</span><b>True Damage</b></div></section>`;
 if(pid==='rivalry')return `<section class="arenastage stage"><div class="arenatop"><span class="mini">USC ESPORTS / RIVALRY EVENT</span><span class="mini">Best of 3</span></div><div class="arena"><div class="school usc"><b>SC</b><small>USC TROJANS</small></div><div class="arenacopy"><span class="mini">RIVALRY NIGHT</span><h2>#BeatTheBruins</h2><p>USC vs. UCLA · Dec 3, 7 PM PT</p></div><div class="school ucla"><b>LA</b><small>UCLA BRUINS</small></div></div><div class="scorefoot">${passMeter(pid)}${action('Match predictions ↗','predictions','usc','soft')}</div></section>`;
 return `<section class="nightstage stage"><div class="nightcopy"><span class="eyebrow">USC ESPORTS / FINALS EVENT</span><h2>Finals <em>Season</em></h2><p>Match recaps, draft calls, and late-night drops.</p>${passMeter(pid)}</div><div class="orbit"><div class="orbitring"></div><div class="orbitring cross"></div>${itemArt(8)}<span>OVERTIME HEADSET · TIER 03</span></div></section>`
}
function railCard(i){
 const r=rewardInfo[i],s=rewardState(i);
 return `<button class="railcard ${s==='Locked'?'unearned':s==='Claimed'?'owned':'claimable'}" data-item="${i}" aria-label="Tier ${r.tier}, ${items[i][0]}, ${s}"><div class="railmeta"><span>TIER ${String(r.tier).padStart(2,'0')}</span><span>${s==='Locked'?'⌑ Locked':s==='Claimed'?'✓ Claimed':'✦ Claim'}</span></div>${itemArt(i)}<div class="railtext"><strong>${items[i][0]}</strong><small>${fmt(r.need)} XP</small></div></button>`
}
function rewardReel(){
 const ids=passes[pid].ids,claimed=ids.filter(i=>state.claimed.includes(i)).length;
 return `<section class="railpanel" id="track"><div class="between heading"><div><span class="mini">Tier ${rewardInfo[ids[0]].tier} — ${rewardInfo[ids.at(-1)].tier}</span><h2>Reward track</h2></div><div class="railcontrol"><span class="meta">${claimed}/${ids.length} claimed</span><button class="railnav" data-slide="-1" aria-label="Previous rewards">‹</button><button class="railnav" data-slide="1" aria-label="Next rewards">›</button></div></div>
 <div class="reel" id="reel" tabindex="0" aria-label="Scrollable reward track">${ids.map(railCard).join('')}</div><input type="range" min="0" max="100" step="1" value="0" id="scrub" aria-label="Scroll through reward tiers"></section>`
}
function battlepass(){
 const theme={fall:'festival',rivalry:'stadium',finals:'afterhours'}[pid];
 return passTabs()+`<div class="season ${theme}" style="--accent:${passes[pid].color}">${campaignHero()}<div class="seasonbody">${rewardReel()}${missionPanel()}</div></div>`
}
function syncRail(){
 const reel=document.querySelector('#reel');if(!reel)return;
 const max=reel.scrollWidth-reel.clientWidth,pos=max>0?Math.min(100,Math.max(0,reel.scrollLeft/max*100)):0;
 reelPositions[pid]=pos;const scrub=document.querySelector('#scrub');scrub.value=pos;scrub.disabled=max<=1;
 document.querySelector('[data-slide="-1"]').disabled=pos<.5;
 document.querySelector('[data-slide="1"]').disabled=max<=1||pos>99.5
}
function restoreRail(){
 const el=document.querySelector('#reel');if(!el)return;
 el.scrollLeft=(el.scrollWidth-el.clientWidth)*(reelPositions[pid]||0)/100;syncRail()
}
document.addEventListener('scroll',e=>{if(e.target.id==='reel')syncRail()},true);
document.addEventListener('input',e=>{if(e.target.id==='scrub'){const r=document.querySelector('#reel');r.scrollLeft=(r.scrollWidth-r.clientWidth)*Number(e.target.value)/100}});
window.addEventListener('resize',()=>{if(page==='battlepass')syncRail()});

function crest(t){return `<span class="emblem" style="--bg:${t.colors[0]};--fg:${t.colors[1]}">${t.mark}</span>`}
function teamRow(t,manage=false){
 const followed=state.follow.includes(t.id);
 return `<div class="team"><button class="team" data-team="${t.id}">${crest(t)}<span class="info"><small>${t.name} · ${t.game}</small><strong>${t.title}</strong></span><span class="status">${state.read.includes(t.id)?'✓ Read':t.status}</span></button>${manage?`<button class="follow" data-follow="${t.id}" aria-pressed="${followed}">${followed?'Following':'+ Follow'}</button>`:''}</div>`
}
function feed(){return `<section class="panel">${heading('Team updates',action('My teams ↗','teams'))}${teams.filter(t=>state.follow.includes(t.id)).map(t=>teamRow(t)).join('')||'<p class="empty">Follow a team to see its updates.</p>'}</section>`}
let fixtureFilter='all',categoryFilter='All',pickFilter='All',slateOnly=false;
const splitColors=['#b9a2df','#d58d72','#68b4bd','#dfc175'];
function market(m,i){
 const selected=state.picks[i],fixture=fixtures[m.fixture],full=page==='predictions';
 const options=m.opts.map((v,k)=>`<button class="choice" data-pick="${i}-${k}" aria-pressed="${selected===k}" aria-label="${m.q} Pick ${v}, ${m.odds[k]} percent"><span>${selected===k?'✓ ':''}${v}</span><b>${m.odds[k]}%</b></button>`).join('');
 const band=m.odds.map((v,k)=>`<i style="width:${v}%;background:${splitColors[k]}"></i>`).join('');
 return `<article class="market ${full?'marketFull':''}"><div class="between"><span class="mini">${m.type}</span>${full?`<button class="infoDot" aria-label="Rules for ${m.q}" data-rule="${i}">i</button>`:''}</div><h3>${m.q}</h3><small>${fixture.short} · ${fixture.format}</small><div class="oddsband" aria-hidden="true">${band}</div><div class="choices">${options}</div><div class="state">${selected===undefined?(i<2?'150 Fall XP per first pick':'+'+pickXP[passForMarket(i)]+' '+passes[passForMarket(i)].name+' XP'):'Your pick · '+m.opts[selected]}</div></article>`
}
function passForMarket(i){return Object.keys(extraPicks).find(id=>extraPicks[id].includes(i))||'fall'}
function marketsPanel(){
 return `<section class="panel">${heading('Prediction highlights',action('All 14 markets ↗','predictions'))}<div class="markets">${markets.slice(0,2).map(market).join('')}</div></section>`
}
function predictions(){
 const saved=Object.keys(state.picks).length;
 const focus=Object.hasOwn(fixtures,fixtureFilter)?fixtureFilter:'usc',f=fixtures[focus];
 const docket=Object.entries(fixtures).map(([id,fixture])=>`<button class="fixtureTile ${fixture.theme}" aria-pressed="${fixtureFilter===id}" data-fixture="${id}"><span class="mini">${fixture.game}</span><strong>${fixture.short}</strong><small>${fixture.day}</small></button>`).join('');
 const base=markets.filter(m=>(fixtureFilter==='all'||fixtureFilter===m.fixture)&&(!slateOnly||extraPicks[passForMarket(m.i)].includes(m.i)));
 const found=base.filter(m=>(categoryFilter==='All'||categoryFilter===m.category)&&(pickFilter==='All'||state.picks[m.i]===undefined));
 const cats=['All',...new Set(base.map(m=>m.category))].map(c=>`<button data-category="${c}" aria-pressed="${categoryFilter===c}">${c}</button>`).join('');
 const savedRows=markets.filter(m=>state.picks[m.i]!==undefined).map(m=>`<button class="ticketRow" data-review="${m.i}"><span class="mini">${fixtures[m.fixture].short} · ${m.type}</span><strong>${m.opts[state.picks[m.i]]}<b>${m.odds[state.picks[m.i]]}%</b></strong></button>`).join('');
 return `<section class="desk"><div><span class="eyebrow">COLLEGIATE ESPORTS</span><h2>Market board</h2><p>${markets.length} open markets across three fixtures. Make a pick to earn pass XP.</p></div><div class="deskStats"><div><b>03</b><small>Fixtures</small></div><div><b>${String(saved).padStart(2,'0')}</b><small>Your picks</small></div></div></section>
 <div class="fixtures"><button class="fixtureTile allTile" data-fixture="all" aria-pressed="${fixtureFilter==='all'}"><span class="mini">Schedule</span><strong>All fixtures</strong><small>Dec 3–5 · Pacific</small></button>${docket}</div>
 <div class="boardlayout"><section class="panel marketboard"><div class="heading between"><div><div class="mini muted">${fixtureFilter==='all'?'All fixtures':f.teams} · Sample odds</div><h2>${slateOnly?'Bonus markets':'Open markets'} <span class="count">${found.length}</span></h2></div><button class="soft" data-unpicked aria-pressed="${pickFilter!=='All'}">${pickFilter==='All'?'Show unpicked':'✓ Unpicked only'}</button></div><div class="filters">${cats}</div>
 <div class="mkgrid">${found.map(m=>market(m,m.i)).join('')||'<div class="empty">No markets match these filters. <button class="link" data-clear>Show all markets →</button></div>'}</div></section>
 <aside class="panel pickbook">${heading('My picks','<span class="flag">'+saved+' saved</span>')}${savedRows||'<p class="muted">Choose an outcome on the board. Your picks appear here.</p>'}<div class="pickfoot">${action('Open battlepass →','battlepass',pid)}</div></aside></div>`
}

function collection(){return `<section class="panel">${heading('Claimed rewards','<span class="meta">'+state.claimed.length+' items</span>')}<div class="rewards">${state.claimed.map(rewardCard).join('')}</div>${state.claimed.length?'':'<p class="empty">Claim a reward from any active pass to add it here.</p>'}</section>`}
function render(){
 document.title='GGU · '+names[page];
 document.querySelector('nav').innerHTML=[['home','Overview'],['battlepass','Battlepass'],['teams','Teams'],['predictions','Predictions'],['collection','Rewards']].map(([k,label])=>`<a ${page===k?'aria-current="page"':''} href="${uri(k,k==='battlepass'?pid:null)}">${label}</a>`).join('');
 document.querySelector('#balance').textContent='✦ '+fmt(Object.keys(passes).reduce((s,id)=>s+total(id),0))+' XP';
 const screens={home:()=>passTabs()+hero()+'<div class="cols">'+feed()+marketsPanel(true)+'</div>',battlepass,teams:()=>'<section class="panel">'+heading('Team directory')+'<p class="muted">Follow a team to add its updates to your dashboard.</p>'+teams.map(t=>teamRow(t,true)).join('')+'</section>',predictions,collection};
 document.querySelector('#app').innerHTML=`<div class="between intro"><h1 tabindex="-1">${names[page]}</h1><span class="tag">Demo season · Dec 2026</span></div>${screens[page]()}`
 loadIcons();if(page==='battlepass')restoreRail();
}
const dialog=document.getElementById('dialog');
let opener;
function showDialog(content){
 if(!dialog.open)opener=document.activeElement;
 document.querySelector('#modal').innerHTML='<button class="close" aria-label="Close dialog" data-close>×</button>'+content;
 loadIcons();if(!dialog.open)dialog.showModal()
}
function dismiss(){if(dialog.open)dialog.close()}
dialog.addEventListener('close',()=>{if(opener?.isConnected)opener.focus()});
function route(){
 dismiss();
 const [,name,id]=location.hash.split('/');
 page=Object.hasOwn(names,name)?name:'home';
 if(page==='predictions'){
  const [fix,mode]=(id||'all').split('~');fixtureFilter=Object.hasOwn(fixtures,fix)?fix:'all';slateOnly=mode==='bonus';
  categoryFilter='All';pickFilter='All'
 }if(Object.hasOwn(passes,id))pid=id;
 render();
 const app=document.querySelector('#app');app.classList.remove('enter');void app.offsetWidth;app.classList.add('enter');
 if(name==='battlepass'&&id==='rewards')document.getElementById('track').scrollIntoView();else window.scrollTo(0,0)
}
function spark(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(let i=0;i<18;i++){const s=document.createElement('i');s.className='burst';s.style.setProperty('--x',(Math.random()-.5)*340+'px');s.style.setProperty('--y',-140+Math.random()*240+'px');s.style.setProperty('--c',['#e5bc82','#bd98db','#e88c74'][i%3]);document.body.append(s);setTimeout(()=>s.remove(),950)}
}
function itemDialog(i){
 const p=passes[passFor(i)],claimed=state.claimed.includes(i),ready=unlocked(i);
 showDialog(`${itemArt(i)}<div class="mini rarity">${p.name} · Tier ${rewardInfo[i].tier}</div><h2 id="modalTitle">${items[i][0]}</h2><p>${items[i][2]}</p><small>${claimed?'In your collection':ready?'Unlocked and ready to claim':fmt(rewardInfo[i].need-total(passFor(i)))+' more pass XP to unlock'}</small><br>
 ${claimed?'<button class="soft" data-close>Done</button>':ready?`<button class="btn" data-claim="${i}">Claim reward</button>`:`<button class="soft" data-pass="${passFor(i)}">View pass missions →</button>`}`)
}
function eventDialog(){
 const status=state.checked?'Checked in':state.rsvp?'Seat reserved':'RSVP open';
 showDialog(`<span class="eyebrow">Rivalry night · Demo event</span><h2 id="modalTitle">USC watch party</h2><p>Watch USC take on UCLA at the campus esports lounge. Doors open at 6:30 PM Pacific.</p><div class="pickrow between"><strong>${status}</strong><span class="flag">Campus check-in</span></div>
 ${state.checked?'<button class="soft" data-close>Done</button>':state.rsvp?'<button class="btn" data-check>Simulate event check-in</button>':'<button class="btn" data-rsvp>Reserve my seat</button>'}`)
}
function quizDialog(hint=''){
 showDialog(`<span class="eyebrow">Finals Season · Recap check</span><h2 id="modalTitle">What was UCI’s series score?</h2><p>UC Irvine and UC San Diego split the opening two games. UCI won the deciding map.</p><div class="answers"><button class="soft" data-answer="wrong">2–0</button><button class="soft" data-answer="right">2–1</button><button class="soft" data-answer="wrong">3–2</button></div><div class="state" role="status">${hint}</div>`)
}
function dispatchTask(id){
 dismiss();
 if(id==='predict')return go('predictions','usc');
 if(id==='scout')return go('predictions',markets[extraPicks[pid][0]].fixture+'~bonus');
 if(id==='news')return go('teams');
 if(id==='event')return eventDialog();
 if(id==='quiz')return quizDialog();
 if(id==='recaps')showDialog('<span class="eyebrow">Finals Season</span><h2 id="modalTitle">Match recaps</h2>'+['uci','stan'].map(id=>teamRow(teams.find(t=>t.id===id))).join(''))
}
document.addEventListener('click',event=>{
 if(event.target===dialog){dismiss();return}
 const b=event.target.closest('button');if(!b)return;const d=b.dataset;
 if('close' in d)return dismiss();
 if(d.fixture){if(location.hash===uri('predictions',d.fixture)){fixtureFilter=d.fixture;slateOnly=false;categoryFilter='All';pickFilter='All';render()}else go('predictions',d.fixture);return}
 if(d.category){categoryFilter=d.category;render();return}
 if('unpicked' in d){pickFilter=pickFilter==='All'?'Unpicked':'All';render();return}
 if('clear' in d){fixtureFilter='all';categoryFilter='All';pickFilter='All';slateOnly=false;if(location.hash!=='#/predictions/all')go('predictions','all');else render();return}
 if(d.slide){const el=document.querySelector('#reel');el.scrollBy({left:Number(d.slide)*el.clientWidth*.82,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
 if('rule' in d||'review' in d){
  const m=markets[Number(d.rule??d.review)],f=fixtures[m.fixture];
  showDialog(`<div class="mini rarity">${f.teams} · ${m.type}</div><h2 id="modalTitle">${m.q}</h2><p>${m.rule}</p><div class="choices">${m.opts.map((v,k)=>`<button class="choice" aria-pressed="${state.picks[m.i]===k}" data-modalpick="${m.i}-${k}"><span>${state.picks[m.i]===k?'✓ ':''}${v}</span><b>${m.odds[k]}%</b></button>`).join('')}</div><small>Sample probabilities · Picks remain editable in this demo.</small>`);return
 }
 if(d.modalpick){dismiss();const [i,k]=d.modalpick.split('-').map(Number);if(state.picks[i]!==k)changed(()=>state.picks[i]=k,'Pick saved');return}

 if('item' in d)return itemDialog(Number(d.item));
 if('claim' in d){
  const i=Number(d.claim);if(!unlocked(i)||state.claimed.includes(i))return;
  dismiss();changed(()=>state.claimed.push(i),items[i][0]+' added to My rewards');spark();return
 }
 if(d.pass){dismiss();go('battlepass',d.pass);return}
 if(d.task)return dispatchTask(d.task);
 if('rsvp' in d&&!state.rsvp){changed(()=>state.rsvp=true,'Seat reserved');eventDialog();return}
 if('check' in d&&state.rsvp&&!state.checked){dismiss();changed(()=>state.checked=true,'Watch-party check-in complete');spark();return}
 if(d.answer){if(d.answer==='wrong')return quizDialog('Try again. Count the two games UCI won.');dismiss();if(!state.quiz){changed(()=>state.quiz=true,'Recap check complete');spark()}return}
 if(d.team){
  const t=teams.find(t=>t.id===d.team);
  if(!state.read.includes(t.id))changed(()=>state.read.push(t.id),'Team update read');
  showDialog(`<span class="eyebrow">${t.name} · ${t.game}</span><h2 id="modalTitle">${t.title}</h2><p>${t.detail}</p><button class="soft" data-close>Done</button>`);return
 }
 if(d.follow){changed(()=>state.follow=state.follow.includes(d.follow)?state.follow.filter(id=>id!==d.follow):[...state.follow,d.follow],'Team feed updated');return}
 if(d.pick){const [i,k]=d.pick.split('-').map(Number);if(state.picks[i]===k)return;changed(()=>state.picks[i]=k,'Pick saved')}
});
window.addEventListener('hashchange',route);route();
