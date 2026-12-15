/* Display-only Chinese localization. Game identifiers, loot keys and save data stay original. */
(()=>{
const dict=window.EF_ZH_DICT||{};
const escapeReg=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const phrases=Object.keys(dict).filter(k=>k.length>2||["Lv","XP","On"].includes(k)).sort((a,b)=>b.length-a.length);
// Partial substitutions for dynamically generated UI labels. Long narrative text not in dictionary is left intact.
const partial=phrases.filter(k=>k.length>4||['Lv','XP','On','Off','Map','Bag','Buy','Sell','Life','Mana','Gold','Tap','Sol','rank','Rank','Stat','stat','Move','Slay','You','Gate','Boss','pt','pts','gold','mana','life','left','hits','kills','Sell'].includes(k));
const matcher=new RegExp('(?<![A-Za-z])(?:'+partial.map(escapeReg).join('|')+')(?![A-Za-z])','g');
const cache=new Map();
window.EFzh=function(input){if(typeof input!=='string'||!/[a-zA-Z]/.test(input))return input;if(cache.has(input))return cache.get(input);const raw=input.trim();let result=dict[raw];if(result===undefined){let normalized=raw.replace(/\s+/g,' ');result=dict[normalized];if(result===undefined){if(raw.length>100&&!raw.includes('·'))return input;result=raw.replace(matcher,m=>dict[m]??m);result=result.replace(/\bLv\s*(\d+)/g,'等级 $1').replace(/\b(\d+)\s*pt\b/g,'$1点').replace(/\b(\d+(?:\.\d+)?)\s*s\b/g,'$1秒');}}
if(cache.size>7000)cache.clear();const out=input.replace(raw,result);cache.set(input,out);return out;};
const zh=window.EFzh;
const ignored='script,style,textarea,input,code,#heroName,.characterList strong,.gateName strong[dir=auto]';
function textNode(n){if(!n.parentElement||n.parentElement.closest(ignored)||!n.data.trim())return;const next=zh(n.data);if(next!==n.data)n.data=next;}
function attrs(e){if(e.matches('script,style,textarea,code,#heroName,.characterList strong'))return;for(const k of ['aria-label','title','placeholder','data-tip']){const x=e.getAttribute(k);if(x){const v=zh(x);if(v!==x)e.setAttribute(k,v)}}}
function visit(n){if(n.nodeType===3){textNode(n);return}if(n.nodeType!==1||n.matches('script,style,textarea,canvas'))return;attrs(n);const walk=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let x;while(x=walk.nextNode()){if(x.nodeType===3)textNode(x);else if(!x.matches('script,style,textarea,canvas'))attrs(x);}}
// Observe UI DOM; only change visible labels, never input values or data-key attributes.
const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')textNode(r.target);else if(r.type==='attributes')attrs(r.target);else for(const node of r.addedNodes)visit(node)}});
observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','data-tip']});
// Canvas text such as enemy names, loot labels and minimap labels shares the same dictionary.
const proto=CanvasRenderingContext2D.prototype;
for(const name of ['fillText','strokeText','measureText']){const fn=proto[name];if(typeof fn==='function')proto[name]=function(text,...args){const translated=zh(String(text));const orig=this.font;const cjk=/[\u3400-\u9fff]/.test(translated);if(cjk){try{this.font=orig.replace(/(?:monospace|serif|sans-serif)(?=\s*$)/,'"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif');}catch{}}try{return fn.call(this,translated,...args)}finally{if(cjk)this.font=orig}}}
})();
