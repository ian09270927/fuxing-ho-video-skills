import {content} from './content.js';
import {DUR} from './timeline.js';
const brand=await fetch('./brand-tokens.json').then(r=>r.json());
const canvas=document.getElementById('stage'),ctx=canvas.getContext('2d');
const query=new URLSearchParams(location.search),W=Number(query.get('w')||1920),H=Number(query.get('h')||1080);
canvas.width=W;canvas.height=H;
const c=brand.colors,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-clamp(x),3);
const font='"Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif';
function text(s,x,y,size,color,weight=700){ctx.font=weight+' '+size+'px '+font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(s,x,y)}
window.DUR=DUR;
window.render=t=>{t=Math.max(0,Math.min(t,6.2));ctx.save();ctx.scale(W/1920,H/1080);ctx.fillStyle=c.deep;ctx.fillRect(0,0,1920,1080);ctx.fillStyle=c.primary;ctx.beginPath();ctx.arc(1750,100,600,0,Math.PI*2);ctx.fill();ctx.fillStyle=c.gold;ctx.fillRect(130,120,80,7);text(brand.brand,960,200,37,c.gold);const p=ease(t/.9);ctx.globalAlpha=p;text(content.headline,960,360+45*(1-p),100,c.paper,850);text(content.subline,960,480,32,c.mutedOnDark,500);ctx.globalAlpha=1;for(let i=0;i<3;i++){const a=ease((t-.8-i*.5)/.7),x=460+i*500;ctx.globalAlpha=a;ctx.fillStyle=i===2?c.gold:c.primary;ctx.beginPath();ctx.roundRect(x-180,600+(1-a)*35,360,150,24);ctx.fill();text(content.steps[i],x,675+(1-a)*35,43,i===2?c.deep:c.paper,800);if(i<2){ctx.strokeStyle=c.gold;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+200,675);ctx.lineTo(x+200+100*ease((t-1.3-i*.5)/.6),675);ctx.stroke()}}ctx.globalAlpha=ease((t-3)/1);text(content.footer,960,888,33,c.gold);ctx.restore()};
await document.fonts.ready;window.render(0);window.READY=true;
