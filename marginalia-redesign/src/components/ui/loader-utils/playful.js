// Custom black-metal top with moving reflections and subtle tip-centered precession.
const NS = 'http://www.w3.org/2000/svg';
export const BODY = 'M45 12C45 8 51 8 51 12L53 51C54 64 61 68 82 72C91 74 91 78 82 81C68 84 59 91 51 103Q48 108 45 103C37 91 28 84 14 81C5 78 5 74 14 72C35 68 42 64 43 51Z';
const el = (tag, attrs, parent) => {
 const node=document.createElementNS(NS,tag);
 for(const [key,value]of Object.entries(attrs))node.setAttribute(key,value);
 parent?.append(node);return node;
};
export function mount(host,ctx) {
 const id=`metal-${Math.random().toString(36).slice(2,10)}`;
 const svg=el('svg',{class:'sg-loader__art',viewBox:'0 0 96 112','aria-hidden':'true',focusable:'false'},host);
 const defs=el('defs',{},svg);
 const gradient=(name,attrs,stops)=>{
  const paint=el('linearGradient',{id:`${id}-${name}`,...attrs},defs);
  for(const [offset,tone,opacity=1]of stops)el('stop',{offset,'stop-color':`var(--sg-metal-${tone})`,'stop-opacity':opacity},paint);
  return `url(#${id}-${name})`;
 };
 const bodyPaint=gradient('body',{x1:'0%',y1:'0%',x2:'100%',y2:'0%'},[['0%','deep'],['12%','mid'],['24%','reflection'],['38%','mid'],['46%','black'],['49%','reflection'],['60%','mid'],['78%','reflection'],['90%','mid'],['100%','deep']]);
 const conePaint=gradient('cone',{x1:'12%',y1:'0%',x2:'87%',y2:'80%'},[['0%','reflection'],['28%','mid'],['56%','deep'],['73%','mid'],['100%','reflection']]);
 const rimPaint=gradient('rim',{x1:'0%',y1:'0%',x2:'100%',y2:'0%'},[['0%','mid'],['22%','reflection'],['46%','black'],['68%','glint'],['100%','mid']]);
 const shinePaint=gradient('shine',{x1:'0%',y1:'0%',x2:'100%',y2:'0%'},[['0%','glint',0],['44%','glint',0],['50%','glint',.65],['56%','glint',0],['100%','glint',0]]);
 el('path',{d:BODY},el('clipPath',{id:`${id}-clip`},defs));
 const shadow=el('ellipse',{cx:48,cy:107,rx:19,ry:2.5,fill:'var(--sg-metal-shadow)',opacity:'.19'},svg);
 const top=el('g',{},svg);top.style.transformOrigin='48px 105px';top.style.transformBox='view-box';
 el('path',{d:BODY,fill:bodyPaint,stroke:'var(--sg-metal-edge)','stroke-width':'.65','stroke-linejoin':'round'},top);
 el('path',{d:'M10 77Q48 87 86 77C68 85 59 92 51 103Q48 108 45 103C37 92 28 85 10 77Z',fill:conePaint},top);
 const sheen=el('g',{'clip-path':`url(#${id}-clip)`},top);
 const reflection=el('rect',{x:15,y:7,width:66,height:99,fill:shinePaint,opacity:'.8'},sheen);
 el('path',{d:'M8 75C14 83 82 83 88 75',fill:'none',stroke:rimPaint,'stroke-width':'1.2','stroke-linecap':'round'},top);
 // A rotating reflection follows the platter in its own shallow plane.
 // The solid top keeps its silhouette instead of flipping like a flat icon.
 const rimPlane=el('g',{transform:'translate(48 75) scale(1 .12)'},top);
 const rimSpin=el('g',{},rimPlane);rimSpin.style.transformOrigin='0px 0px';rimSpin.style.transformBox='view-box';
 el('path',{d:'M-34 0A34 34 0 0 1-17-29.45M34 0A34 34 0 0 1 17 29.45',fill:'none',stroke:'var(--sg-metal-glint)','stroke-opacity':'.85','stroke-width':'4','stroke-linecap':'round'},rimSpin);
 el('path',{d:'M48 12C48 33 48 53 43 64',fill:'none',stroke:'var(--sg-metal-glint)','stroke-opacity':'.85','stroke-width':'1.35','stroke-linecap':'round'},top);
 el('path',{d:'M45.5 15C46 36 44 56 39 64M16 73C27 73 35 69 39 65',fill:'none',stroke:'var(--sg-metal-reflection)','stroke-opacity':'.48','stroke-width':'.9','stroke-linecap':'round'},top);
 el('ellipse',{cx:48,cy:10.8,rx:2.3,ry:1,fill:'var(--sg-metal-reflection)',opacity:'.8'},top);
 let animations=[];
 return {
  update(){
   if(!animations.length&&ctx.motion!=='still')animations=[
    top.animate([{transform:'rotate(-7deg) scaleX(.98)'},{transform:'rotate(0deg) scaleX(1)'},{transform:'rotate(7deg) scaleX(.98)'}],{duration:450,iterations:Infinity,direction:'alternate',easing:'cubic-bezier(.45,0,.55,1)'}),
    reflection.animate([{transform:'translateX(-45px)',opacity:0},{transform:'translateX(0px)',opacity:.95},{transform:'translateX(45px)',opacity:0}],{duration:240,iterations:Infinity,easing:'linear'}),
    rimSpin.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:240,iterations:Infinity,easing:'linear'}),
    shadow.animate([{transform:'translateX(-2px) scaleX(.96)'},{transform:'translateX(2px) scaleX(1.04)'}],{duration:450,iterations:Infinity,direction:'alternate',easing:'cubic-bezier(.45,0,.55,1)'}),
   ];
   animations.forEach(animation=>ctx.visible?animation.play():animation.pause());
  },
  destroy(){animations.forEach(animation=>animation.cancel());svg.remove();},
 };
}
