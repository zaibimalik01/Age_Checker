const $=id=>document.getElementById(id);let timer,birth;
const fmt=n=>n.toLocaleString('en-US');
function calc(){
  const d=$('dob').value;if(!d){alert('Please select your date of birth');return}
  birth=new Date(d+'T'+($('tob').value||'00:00')+':00');
  if(birth>new Date()){alert('Date of birth cannot be in the future');return}
  $('result').hidden=false;clearInterval(timer);tick();timer=setInterval(tick,100);showHijri();
}
function tick(){
  const now=new Date();let y=now.getFullYear()-birth.getFullYear(),m=now.getMonth()-birth.getMonth(),dd=now.getDate()-birth.getDate();
  if(dd<0){m--;dd+=new Date(now.getFullYear(),now.getMonth(),0).getDate()} if(m<0){y--;m+=12}
  const ms=now-birth,sec=Math.floor(ms/1000),min=Math.floor(sec/60),hr=Math.floor(min/60),days=Math.floor(hr/24);
  $('years').textContent=y;
  $('grid').innerHTML=[['Months',y*12+m],['Days',days],['Hours',hr],['Minutes',min],['Seconds',sec],['Heartbeats','≈ '+fmt(Math.floor(ms/1000*1.2))]]
    .map(([k,v])=>`<div class="cell"><b>${typeof v==='number'?fmt(v):v}</b><small>${k}</small></div>`).join('');
  let nb=new Date(now.getFullYear(),birth.getMonth(),birth.getDate());
  if(nb<=now)nb.setFullYear(now.getFullYear()+1);
  const left=Math.ceil((nb-now)/864e5);
  $('next').innerHTML=`🎉 Next birthday in <b>${left}</b> day${left>1?'s':''} — you will turn <b>${nb.getFullYear()-birth.getFullYear()}</b>`;
  const day=birth.toLocaleDateString('en-GB',{weekday:'long'});
  const Z=[['Capricorn ♑',19],['Aquarius ♒',18],['Pisces ♓',20],['Aries ♈',19],['Taurus ♉',20],['Gemini ♊',20],['Cancer ♋',22],['Leo ♌',22],['Virgo ♍',22],['Libra ♎',22],['Scorpio ♏',21],['Sagittarius ♐',21],['Capricorn ♑',31]];
  const zodiac=birth.getDate()<=Z[birth.getMonth()][1]?Z[birth.getMonth()][0]:Z[birth.getMonth()+1][0];
  const by=birth.getFullYear();
  const gen=by>=2013?'Generation Alpha':by>=1997?'Generation Z (Gen Z)':by>=1981?'Millennial (Gen Y)':by>=1965?'Generation X':by>=1946?'Baby Boomer':'Silent Generation';
  $('facts').innerHTML=`You were born on a <b>${day}</b>.<br>Zodiac Sign: <b>${zodiac}</b> &nbsp;•&nbsp; Generation: <b>${gen}</b><br>You have lived <b>${fmt(days)}</b> days and slept about <b>${fmt(Math.round(days/3))}</b> of them. 😴`;
}
$('calc').onclick=calc;
$('share').onclick=async()=>{const t=`I am ${$('years').textContent} years old! Check your exact age: https://zaibimalik01.github.io/Age_Checker/`;
  if(navigator.share)navigator.share({title:'Age Checker',text:t});else{navigator.clipboard.writeText(t);alert('Copied!')}};
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js',{scope:'./',updateViaCache:'none'}).then(r=>r.update()).catch(()=>{}));

const HMONTHS=['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Awwal','Jumada al-Thani','Rajab','Shaban','Ramadan','Shawwal','Dhul Qadah','Dhul Hijjah'];
function toHijri(date){
  let jd=Math.floor((date/86400000)+2440587.5)+1;
  let l=jd-1948440+10632, n=Math.floor((l-1)/10631); l=l-10631*n+354;
  let j=(Math.floor((10985-l)/5316))*(Math.floor((50*l)/17719))+(Math.floor(l/5670))*(Math.floor((43*l)/15238));
  l=l-(Math.floor((30-j)/15))*(Math.floor((17719*j)/50))-(Math.floor(j/16))*(Math.floor((15238*j)/43))+29;
  let m=Math.floor((24*l)/709), d=l-Math.floor((709*m)/24), y=30*n+j-30;
  return {d,m,y};
}
function hijriStr(date){const h=toHijri(date);return h.d+' '+HMONTHS[h.m-1]+' '+h.y+' AH'}
function showHijri(){
  const now=new Date();let html='🌙 <b>Islamic (Hijri) Date</b><br>Today: <b>'+hijriStr(now)+'</b>';
  if(birth){const b=toHijri(birth),n=toHijri(now);let hy=n.y-b.y,hm=n.m-b.m,hd=n.d-b.d;
    if(hd<0){hm--;hd+=30} if(hm<0){hy--;hm+=12}
    html+='<br>Born: <b>'+hijriStr(birth)+'</b> ('+birth.toLocaleDateString('en-GB',{weekday:'long'})+')<br>Hijri age: <b>'+hy+' years, '+hm+' months, '+hd+' days</b>';}
  $('hijri').innerHTML=html;
}
showHijri();setInterval(showHijri,60000);

const q=new URLSearchParams(location.search);if(q.get('dob')){$('dob').value=q.get('dob');calc()}

$('copy').onclick=async()=>{const link='https://zaibimalik01.github.io/Age_Checker/'+(birth?'?dob='+$('dob').value:'');try{await navigator.clipboard.writeText(link);$('copy').textContent='✅ Link Copied!'}catch(e){prompt('Copy this link:',link)}setTimeout(()=>$('copy').textContent='🔗 Copy Link',2000)};

document.getElementById('yr').textContent=new Date().getFullYear();

// Install App button: Chrome menu par depend na kare, site ke andar hi option mile.
(function(){
  var btn=$('install'),hint=$('install-hint');
  if(!btn)return;
  var standalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  if(standalone){btn.hidden=true;return}
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__installPrompt=e;btn.hidden=false});
  window.addEventListener('appinstalled',function(){btn.hidden=true;if(hint){hint.hidden=false;hint.textContent='✅ Age Checker install ho gaya hai. Ab app home screen se khulegi aur without internet bhi chalegi.'}});
  btn.onclick=async function(){
    var p=window.__installPrompt;
    if(p){p.prompt();var choice=await p.userChoice;window.__installPrompt=null;
      if(choice&&choice.outcome==='accepted'){btn.hidden=true}
      else if(hint){hint.hidden=false;hint.textContent='Install cancel ho gaya. Dobara install karne ke liye Chrome menu (⋮) mein "Install app" dabayein.'}
      return}
    if(hint){hint.hidden=false;
      hint.innerHTML='Chrome mein ye link kholein, phir menu (⋮) &gt; <b>Install app</b> dabayein.<br>Agar "Install app" na aaye to page refresh karke kuch seconds ruk kar dobara menu kholein. WhatsApp ke andar khula ho to pehle Chrome mein kholein.'}
  };
})();
