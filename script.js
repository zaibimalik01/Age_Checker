const $=id=>document.getElementById(id);let timer,birth;
const fmt=n=>n.toLocaleString('en-US');
function calc(){
  const d=$('dob').value;if(!d){alert('Please select your date of birth');return}
  birth=new Date(d+'T'+($('tob').value||'00:00')+':00');
  if(birth>new Date()){alert('Date of birth cannot be in the future');return}
  $('result').hidden=false;clearInterval(timer);tick();timer=setInterval(tick,1000);
}
function tick(){
  const now=new Date();let y=now.getFullYear()-birth.getFullYear(),m=now.getMonth()-birth.getMonth(),dd=now.getDate()-birth.getDate();
  if(dd<0){m--;dd+=new Date(now.getFullYear(),now.getMonth(),0).getDate()} if(m<0){y--;m+=12}
  const ms=now-birth,sec=Math.floor(ms/1000),min=Math.floor(sec/60),hr=Math.floor(min/60),days=Math.floor(hr/24);
  $('years').textContent=y;
  $('grid').innerHTML=[['Months',y*12+m],['Days',days],['Hours',hr],['Minutes',min],['Seconds',sec],['Heartbeats','≈ '+fmt(Math.round(min*72))]]
    .map(([k,v])=>`<div class="cell"><b>${typeof v==='number'?fmt(v):v}</b><small>${k}</small></div>`).join('');
  let nb=new Date(now.getFullYear(),birth.getMonth(),birth.getDate());
  if(nb<=now)nb.setFullYear(now.getFullYear()+1);
  const left=Math.ceil((nb-now)/864e5);
  $('next').innerHTML=`🎉 Next birthday in <b>${left}</b> day${left>1?'s':''} — you will turn <b>${nb.getFullYear()-birth.getFullYear()}</b>`;
  const day=birth.toLocaleDateString('en-GB',{weekday:'long'});
  $('facts').innerHTML=`You were born on a <b>${day}</b>.<br>You have lived <b>${fmt(days)}</b> days and slept about <b>${fmt(Math.round(days/3))}</b> of them. 😴`;
}
$('calc').onclick=calc;
$('share').onclick=async()=>{const t=`I am ${$('years').textContent} years old! Check your exact age: https://zaibimalik01.github.io/Age_Checker/`;
  if(navigator.share)navigator.share({title:'Age Checker',text:t});else{navigator.clipboard.writeText(t);alert('Copied!')}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js');
