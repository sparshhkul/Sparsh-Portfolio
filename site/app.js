const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
function toggle(open){
 $('#nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
 $('#menu').textContent=open?'Close':'Menu';
}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const cases={
 phish:['PhishGuard AI','The email classifier converts text to TF-IDF features. These give more weight to terms that stand out in a message compared with the training collection. Logistic regression then estimates which class fits the email.','Flask connects the saved model to the scan form and result screen. Separate URL and SMS screens use their own checks. The SMS rules highlight warning signs such as urgent requests.','A classification can be wrong. I treat it as a prompt to check the sender before acting.'],
 orders:['Logistics analytics','I used pandas to explore order items by shipping mode, region, customer and product. Of 172,765 records included in the delivery KPI, 98,977 were late (57.29%).','My linear regression baseline missed the actual shipping time by about 0.99 days on average. I also used MiniBatch K-Means to explore five groups of records.','The next question I would investigate is whether delays concentrate on particular routes after accounting for shipping mode.']
};
all('[data-case]').forEach(b=>b.onclick=()=>{
 const [title,...notes]=cases[b.dataset.case];
 $('#caseTitle').textContent=title;
 $('#detail').innerHTML=notes.map(n=>'<p>'+n+'</p>').join('')+(b.dataset.case==='orders'?'<a href="https://github.com/sparshhkul/Logistics_Analysis">View repository ></a>':'');
 $('dialog').showModal();
});
$('#close').onclick=()=>$('dialog').close();
$('#prime').onsubmit=e=>{
 e.preventDefault();
 const n=$('#prime input').valueAsNumber;
 let d=2;
 while(d*d<=n&&n%d!==0)d++;
 $('output').textContent=n<2?n+' is below 2, so it is not prime.':d*d<=n?n+' = '+d+' × '+n/d+' · Composite':n+' is prime.';
};
const msg=$('#message');
msg.querySelector('textarea').oninput=function(){this.setCustomValidity(this.value.trim()?'':'Please enter a message.')};
if(location.protocol==='file:'){
 $('#message button').textContent='Open email app ↗';

 msg.onsubmit=e=>{
 e.preventDefault();const f=new FormData(msg);
 location.href='mailto:sparshkul25@gmail.com?subject=Portfolio%20message&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+' · '+f.get('email'));
 };
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const {sin,cos}=Math;
// Static artwork keeps each project easy to scan.
all('.visual canvas').forEach((c,i)=>{
 c.width=1050;c.height=600;
 const g=c.getContext('2d');g.translate(525,300);
 const digits=Array.from({length:65},()=>[Math.random()*1050-525,Math.random()*690,Math.random()*110+40]);
 
 function paint(t){
  g.clearRect(-525,-300,1050,600);
  if(!i){
   g.font='17px Mono';
   for(const [x,y,s] of digits){
    for(let k=0;k<12;k++){
     g.fillStyle='rgba(100,255,203,'+(.44-k*.037)+')';
     g.fillText(Math.sin(x*k+Math.floor(t*3))>0?'1':'0',x,(y+t*s)%900-320-k*20)
    }
   }
   g.save();g.scale(.96+.03*sin(t),1);
   for(let j=0;j<52;j++){
    g.save();g.scale(1-j*.012,1-j*.012);g.rotate(.003*j*sin(t*1.2));
    g.strokeStyle='hsl('+(145+j*.9)+' 90% '+(58+32*cos(j*.23-t*2.7))+'%)';g.lineWidth=2.6;
    g.beginPath();g.moveTo(0,-220);g.lineTo(190,-142);g.bezierCurveTo(190,50,150,155,0,235);g.bezierCurveTo(-150,155,-190,50,-190,-142);g.closePath();
    if(!j){g.fillStyle='#031b19';g.fill()}
    g.stroke();g.restore()
   }
   g.strokeStyle='white';g.lineWidth=13;g.beginPath();g.moveTo(-42,0);g.lineTo(-10,30);g.lineTo(50,-40);g.stroke();g.restore()
  }else{
   for(let j=0;j<72;j++){
    g.beginPath();g.strokeStyle='hsl('+(178+j*1.5)+' 95% '+(63+17*sin(j*.22+t*2))+'%)';g.lineWidth=1.85;
    for(let a=-530;a<=530;a+=5){
     const y=67*sin(a*.009+j*.048+t*.87)+78*cos(a*.005-j*.052+t*.63)+j*3-95-a*.12;
     g.lineTo(a,y)
    }
    g.stroke()
   }
  }
 }
 paint(0);
});
