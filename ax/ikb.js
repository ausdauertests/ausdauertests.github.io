(function(){if(window.__ikb)return;window.__ikb=1;
var K='button,a,summary,label,[role=button],[role=tab],[role=menuitem]',IQ='svg,i.ic,img,i[class*=ic],.nvti';
var B={
 pop:[['scale(1)'],['scale(.8)',.25],['scale(1.16)',.6],['scale(1)']],
 dreh:[['rotate(0)'],['rotate(75deg)',.6],['rotate(60deg)']],
 plus:[['rotate(0) scale(1)'],['rotate(100deg) scale(1.1)',.65],['rotate(90deg) scale(1)']],
 glocke:[['rotate(0)'],['rotate(-17deg)',.2],['rotate(14deg)',.42],['rotate(-9deg)',.64],['rotate(5deg)',.82],['rotate(0)']],
 rechts:[['translateX(0)'],['translateX(4px)',.45],['translateX(0)']],
 links:[['translateX(0)'],['translateX(-4px)',.45],['translateX(0)']],
 ab:[['translateY(0)'],['translateY(3px)',.45],['translateY(0)']],
 hoch:[['translateY(0)'],['translateY(-4px)',.45],['translateY(0)']],
 herz:[['scale(1)'],['scale(1.2)',.2],['scale(.96)',.4],['scale(1.14)',.6],['scale(1)']],
 hantel:[['translateY(0) rotate(0)'],['translateY(-4px) rotate(-9deg)',.35],['translateY(1px) rotate(5deg)',.7],['translateY(0) rotate(0)']],
 lupe:[['translate(0,0)'],['translate(-2px,-2px) rotate(-10deg)',.3],['translate(2px,-1px) rotate(8deg)',.65],['translate(0,0)']],
 korb:[['rotate(0)'],['rotate(-10deg)',.25],['rotate(9deg)',.55],['rotate(-4deg)',.8],['rotate(0)']]};
var R=[[/bell|glock|\bgl\b/,'glocke'],[/gear|zahn|setting|réglage|einst|\bein\b/,'dreh'],[/plus|\bpl\b|neu\b|ajout|^add/,'plus'],[/close|fermer|schlie|\bx\b/,'plus'],[/search|recherch|such|lupe|\bsu\b/,'lupe'],[/trash|korb|l(ö|oe)sch|delete|supprim|\bdel\b/,'korb'],[/heart|herz|puls|ekg|\bher\b/,'herz'],[/dumb|hantel|kraft|training|\bhan\b/,'hantel'],[/share|partag|teil|upload|\btei\b/,'hoch'],[/back|retour|zur(ü|u)|\bl\b/,'links'],[/chev|pfeil|arrow|\br\b/,'rechts'],[/\bab\b|down/,'ab']];
function art(i,b,ix){var n='';if(ix)n=ix(i)||'';if(!n)n=[i.getAttribute('class')||'',i.getAttribute('src')||''].join(' ').toLowerCase()+' '+(getComputedStyle(i).getPropertyValue('--m')||'').slice(0,120).toLowerCase()+' '+(b.getAttribute('aria-label')||'').toLowerCase();
 for(var k=0;k<R.length;k++)if(R[k][0].test(n))return R[k][1];var t=(b.textContent||'').trim().toLowerCase();if(/^training|^kraft/.test(t))return 'hantel';return 'pop'}
function icon(b){var L=b.querySelectorAll(IQ),z=null;for(var k=0;k<L.length&&k<8;k++){var i=L[k];if(i.parentNode.closest('svg'))continue;if(i.tagName==='IMG'&&!/\/(ka|kraft|ausdauer|bdg)\//.test(i.src))continue;var r=i.getBoundingClientRect();if(r.width<10||r.height<10||r.width>72||r.height>72)continue;if(!z)z=i;break}return z}
function spiel(i,a){if(!i.animate)return;(i.getAnimations?i.getAnimations():[]).forEach(function(x){if(x.id==='ikb')x.cancel()});
 var F=B[a].map(function(f){var o={transform:f[0]};if(f[1]!=null)o.offset=f[1];return o}),o={duration:a==='glocke'||a==='korb'||a==='herz'?520:400,easing:'cubic-bezier(.3,.7,.3,1)',composite:'add',id:'ikb'};
 try{i.animate(F,o)}catch(e){delete o.composite;if(getComputedStyle(i).transform==='none')i.animate(F,o)}}
function sig(b){for(var k=0;k<b.attributes.length;k++){var a=b.attributes[k];if(/^data-|^id$/.test(a.name)&&a.value)return b.tagName+'['+a.name+'="'+(window.CSS&&CSS.escape?CSS.escape(a.value):a.value)+'"]'}return ''}
var bew=function(b,ix){var i=icon(b);if(!i)return;var a=art(i,b,ix),s=sig(b);
 requestAnimationFrame(function(){requestAnimationFrame(function(){if(i.isConnected&&i.getClientRects().length){spiel(i,a);return}var n=null;try{n=s&&document.querySelector(s)}catch(e){}n=n&&icon(n);if(n)spiel(n,a)})})};
var ruhe=matchMedia('(prefers-reduced-motion:reduce)');
document.addEventListener('click',function(e){if(ruhe.matches||!e.target.closest)return;var b=e.target.closest(K);if(!b||b.disabled||b.closest('[data-kein-ikb]'))return;try{bew(b,window.oxIkN)}catch(x){}},true)})();
