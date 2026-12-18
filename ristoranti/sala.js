const $=q=>document.querySelector(q), motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function animate(el,frames,duration=550){if(motion)el.animate(frames,{duration,easing:'cubic-bezier(.22,.75,.22,1)'})}
const watch=(selector,fn)=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=(selector==='#screen'?.75:.22)){fn(e.target) }else if(e.intersectionRatio===0){e.target.classList.remove('on','seated');if(selector==='#screen'){timers.forEach(clearTimeout);$('.typing').textContent='Messaggio　　 ＋'}}}),{threshold:[0,selector==='#screen'?.75:.22]});observer.observe($(selector))}
const euro=n=>new Intl.NumberFormat('it-IT',{maximumFractionDigits:2,useGrouping:'always'}).format(n)+' €'
const labels=['Spesa media (€)','Coperti extra a sera','Sere a settimana']
const inputs=labels.map((label,i)=>{
 const el=document.createElement('div')
 el.className='knob'
 el.innerHTML='<label for="n'+i+'">'+label+'</label><div><button aria-label="Riduci '+label+'">−</button><input type="number" inputmode="numeric" id="n'+i+'" min="1" max="'+[999,999,7][i]+'" value="'+[35,8,2][i]+'"><button aria-label="Aumenta '+label+'">+</button></div>'
 $('#knobs').append(el)
 const n=el.querySelector('input')
 n.oninput=update
 n.onchange=()=>{n.value=Math.min(+n.max,Math.max(1,Math.round(+n.value)));update()}
 el.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{j?n.stepUp():n.stepDown();update()})
 return n
})
function update(){
 const [s,c,d]=inputs.map(n=>+n.value)
 if(inputs.some(n=>!n.value||!n.validity.valid)){ $('#cash').textContent='Controlla i valori';return }
 const total=euro(s*c*d*4)
 const tables=Math.min(6,Math.max(3,Math.ceil(c/4)+1))
 $('#room').innerHTML=Array.from({length:tables},(_,i)=>'<div class="table">'+Array.from({length:4},(_,j)=>'<i class="'+(4*i+j<c?'full':'')+'" style="--n:'+(4*i+j)+'"></i>').join('')+'<b>'+(i===5&&c>24?'+'+(c-24):'0'+(i+1))+'</b></div>').join('')
 $('#conto h2').innerHTML='<span>'+total+'</span> in più in quattro settimane?'
 $('#calctext').textContent=c+' '+(c===1?'coperto extra':'coperti extra')+' da '+euro(s)+' per '+d+' '+(d===1?'sera':'sere')+' a settimana. Prova con i tuoi numeri.'
 $('#cash').textContent=total
 $('#lines').innerHTML=[['A persona',euro(s)],['A serata',euro(c*s)],['A settimana',euro(c*s*d)],['Coperti extra',c*d*4]].map(([l,v])=>'<div class="line">'+l+'<b>'+v+'</b></div>').join('')
 animate($('#cash'),[{transform:'translateY(-8px)',opacity:.3},{transform:'none',opacity:1}],340)
}
update()
watch('#room',el=>el.classList.add('seated'))
watch('.printer',()=>animate($('.receipt'),[{clipPath:'inset(0 0 95% 0)'},{clipPath:'inset(0 0 0 0)'}],1450))
watch('.feed',el=>el.classList.add('on'))
const texts=[['Tu','Giovedì cena romana dove abbiamo mangiato quella carbonara assurda!'],['Giulia','Oddio sì! A che ora?'],['Marco','Quanto viene?'],['Tu','Alle 20.30, 35 € a testa'],['Giulia','Noi ci siamo!'],['Marco','Anche noi due'],['Tu','Allora prenoto per 6']]
let timers=[]
function play(){
 timers.forEach(clearTimeout);timers=[]
 const screen=$('#screen')
 $('.who b').textContent='Trattoria da Te'
 $('.typing').textContent='Messaggio　　 ＋'
 screen.innerHTML='<div class="mail"><b>WhatsApp · Trattoria da Te</b><p>Giovedì si torna a Roma. A tavola, s’intende.</p>Carbonara, carciofi alla giudia e saltimbocca. Alle 20.30, 35 € a testa. Ti tengo un tavolo?</div>'
 const add=(fn,t)=>motion?timers.push(setTimeout(fn,t)):fn()
 texts.forEach(([name,msg],i)=>add(()=>{
 if(!i){screen.replaceChildren();$('.who b').textContent='Quelli della cena'}
 const el=document.createElement('div')
 el.className='bubble'+(name==='Tu'?' me':'')
 el.innerHTML='<b>'+name+'</b>'+msg+'<small>19:4'+(2+Math.floor(i/3))+(name==='Tu'?' ✓✓':'')+'</small>'
 screen.append(el);animate(el,[{opacity:0,transform:'translateY(15px) scale(.8)'},{opacity:1,transform:'none'}],340)
 },5400+i*1800))
 add(()=>{animate($('#book'),[{transform:'scale(.85)'},{transform:'scale(1.07)'},{transform:'none'}]);$('.typing').textContent='✓ Tavolo confermato per 6'},18000)
}
$('#play').onclick=()=>{$('.typing').textContent='Messaggio　　 ＋';play()}
watch('#screen',play)
const ideas=[
['Trattoria','Il martedì dei tortelli','Nel fine settimana non c’è tempo per tirare la sfoglia a mano? Dedica il martedì a due ripieni di stagione e lascia scegliere ai clienti quale tenere in carta.','Chi è venuto alle serate di pasta fresca.', 'TORTELLI'],
['Pizzeria','La pizza che torna per una sera','Riprendi tre pizze uscite dal menù e fai votare la preferita. Invita chi ha votato ad assaggiare la vincitrice il giovedì.','Chi ha scelto la pizza vincitrice.', 'PIZZA'],
['Steakhouse','Stesso taglio, tre frollature','Servi tre assaggi affiancati e svela i giorni di frollatura solo dopo che ogni tavolo ha scelto il preferito.','Chi ha partecipato alle degustazioni di carne.', 'GRIGLIA'],
['Pesce','Il giro degli antipasti','Per una sera proponi una cena intera di piccoli antipasti di mare, dai freddi ai caldi. Includi il prezzo del percorso nell’invito.','Chi ha già prenotato una cena di pesce.', 'MARE'],
['Enoteca','Bottiglie al buio','Copri le etichette di tre vini dello stesso vitigno. A ogni calice abbina un assaggio e a fine serata svela da dove arrivano.','Chi è già venuto a una degustazione.', 'VINO'],
['Agriturismo','Dall’orto alla tavola','Invita i clienti a raccogliere con te le verdure dell’orto prima di cena. A tavola ritroveranno gli ingredienti nei piatti.','Chi ha partecipato alle attività in fattoria.', 'ORTO']]
const drawings=[
'M-50 -40L-38 -45L-28 -38L-18 -45L-8 -38L2 -45L12 -38L22 -45L32 -38L45 -44L44 43L-43 43Z M-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0',
'M-60 -34Q0 -77 60 -34L0 60Z M-52 -22Q0 -55 52 -22 M-23 -10a8 8 0 1 0 16 0a8 8 0 1 0 -16 0 M11 -17a8 8 0 1 0 16 0a8 8 0 1 0 -16 0 M-7 16a7 7 0 1 0 14 0a7 7 0 1 0 -14 0',
'M-56 0C-66 -62 44 -67 51 -17S21 59 -17 42Q-55 36 -56 0Z M-24 -20l-8 43M0 -33L-11 34M21 -31L10 34M39 -14L32 18',
'M-61 0Q-16 -65 37 -9L64 -29V29L37 9Q-16 65 -61 0Z M-22 -23Q-6 0 -22 23M-37 -2l1 1',
'M-30 -54H30Q55 13 0 15Q-55 13 -30 -54Z M0 15V54M-24 54H24M-34 -21Q-13 -10 7 -22T35 -21',
'M-46 48Q-12 -14 9 -10T32 22Z M7 -8Q-12 -62 12 -52L21 -19Q31 -67 47 -44L33 -12Q72 -27 54 -4L30 5M-14 8l13 11']
function select(i){
 const [type,title,desc,who,word]=ideas[i]
 $('#types').querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 $('#poster').innerHTML='<svg viewBox="-110 -110 220 220" aria-hidden="true"><circle r="104" fill="#474329"/><circle r="97" fill="none" stroke="#f0e5db"/><circle r="70" fill="#f0e5db"/><path d="'+drawings[i]+'" stroke="#474329" fill="#fc75b4" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g fill="#f0e5db" text-anchor="middle" font-size="12" font-weight="bold" letter-spacing="2"><text y="-77">★ '+word+' ★</text><text y="86">N° 0'+(i+1)+'</text></g></svg>'
 $('#idea').innerHTML='<small>IDEA PER '+type.toUpperCase()+'</small><h3>'+title+'</h3><p>'+desc+'</p><b>Chi inviterei?</b> '+who+'<p><a href="#comanda">Voglio un’idea per il mio locale ↓</a></p>'
 animate($('#poster svg'),[{transform:'rotate(-100deg) scale(.7)'},{transform:'rotate(-9deg)'}])
 animate($('#idea'),[{opacity:0,transform:'translateX(10px)'},{opacity:1,transform:'none'}])
}
ideas.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);$('#types').append(b)})
select(0)
watch('#count',el=>{if(!motion)return;const start=performance.now();function tick(t){const f=Math.min(1,Math.max(0,(t-start)/1400));el.textContent=Math.round(288*(1-(1-f)**3));if(f<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)})
$('form').onsubmit=e=>{e.preventDefault();const body=[...new FormData(e.target)].map(([k,v])=>k+': '+v).join('\n');location.href='mailto:copy@eleonoravaiana.it?subject=Un%27idea%20per%20il%20mio%20ristorante&body='+encodeURIComponent(body)}


const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting){e.target.classList.remove('reenter');return}
 e.target.style.setProperty('--shift',e.boundingClientRect.top<innerHeight/2?'-25px':'25px')
 e.target.classList.add('reenter')
}))
document.querySelectorAll('section:not(.hero) h2, #prova li').forEach(el=>reveal.observe(el))


if(location.protocol==='file:')document.querySelector('track').src=URL.createObjectURL(new Blob(["WEBVTT\n\n00:00:00.000 --> 00:00:02.856\nDue tavoli da quattro, il marted\u00ec e il mercoled\u00ec.\n\n00:00:02.856 --> 00:00:05.650\nA 35 euro a testa, sai quanto fanno?\n\n00:00:05.650 --> 00:00:09.086\n2.240 euro in pi\u00f9, in quattro settimane!\n\n00:00:09.086 --> 00:00:11.007\nE i clienti, dove li trovi?\n\n00:00:11.007 --> 00:00:13.628\nPerch\u00e9 non cominci da chi ha gi\u00e0 mangiato da te?\n\n00:00:13.628 --> 00:00:16.040\nInsieme scegliamo le serate da riempire.\n\n00:00:16.040 --> 00:00:20.350\nInvito i tuoi clienti via email o su WhatsApp.\nFino a quattro campagne al mese.\n\n00:00:20.350 --> 00:00:22.580\nMi dici come si chiama il tuo ristorante?\n\n00:00:22.580 --> 00:00:25.150\nLa prima idea te la regalo io!\n\n"],{type:'text/vtt'}))
