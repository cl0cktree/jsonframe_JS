/* native-dom.js — dependency-free replacement for the jQuery subset used by move.js.
 * $ is a small native-DOM facade, not the jQuery library. It preserves the
 * original selector/chaining calls while using querySelectorAll, fetch,
 * classList, style, addEventListener and Web Animations internally.
 */
(function (global) {
'use strict';
const arr = v => v instanceof Q ? v.nodes : v == null ? [] : (v===global||v===document||v.nodeType) ? [v] : typeof v==='string' ? [...document.querySelectorAll(v)] : [...v];
const kebab = s => s.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());
class Q {
 constructor(nodes){this.nodes=nodes;this.length=nodes.length;nodes.forEach((n,i)=>this[i]=n);}
 each(fn){this.nodes.forEach((n,i)=>fn.call(n,i,n));return this;}
 ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn,{once:true});return this;}
 on(types,selector,fn){if(typeof selector==='function'){fn=selector;selector=null;}types.split(/\s+/).filter(Boolean).forEach(t=>this.each(function(){this.addEventListener(t,e=>{const target=selector?e.target.closest(selector):this;if(target&&(!selector||this===document||this.contains(target)))fn.call(target,e);});}));return this;}
 click(fn){return fn?this.on('click',fn):this.each(function(){this.click();});}
 mouseover(fn){return this.on('mouseover',fn);} mouseleave(fn){return this.on('mouseleave',fn);}
 resize(fn){return this.on('resize',fn);} scroll(fn){return this.on('scroll',fn);}
 find(s){return new Q(this.nodes.flatMap(n=>[...n.querySelectorAll(s)]));}
 children(s){return new Q(this.nodes.flatMap(n=>[...n.children]).filter(n=>!s||n.matches(s)));}
 parents(s){let a=[];this.each(function(){for(let n=this.parentElement;n;n=n.parentElement)if(!s||n.matches(s))a.push(n);});return new Q([...new Set(a)]);}
 siblings(s){let a=[];this.each(function(){a.push(...[...(this.parentElement?.children||[])].filter(n=>n!==this&&(!s||n.matches(s))));});return new Q([...new Set(a)]);}
 sibbling(s){return this.siblings(s);} // Original move.js contains this misspelling; keep it as a safe alias.
 next(){return new Q(this.nodes.map(n=>n.nextElementSibling).filter(Boolean));} prev(){return new Q(this.nodes.map(n=>n.previousElementSibling).filter(Boolean));}
 eq(i){return new Q([this.nodes[i<0?this.length+i:i]].filter(Boolean));}
 index(){let n=this.nodes[0];return n?[...n.parentElement.children].indexOf(n):-1;}
 is(s){return !!this.nodes[0]?.matches(s);}
 html(v){if(v===undefined)return this.nodes[0]?.innerHTML;return this.each(function(){this.innerHTML=v;});}
 text(v){if(v===undefined)return this.nodes[0]?.textContent;return this.each(function(){this.textContent=v;});}
 append(v){return this.each(function(){if(typeof v==='string')this.insertAdjacentHTML('beforeend',v);else arr(v).forEach(n=>this.append(n.cloneNode(true)));});}
 prepend(v){return this.each(function(){if(typeof v==='string')this.insertAdjacentHTML('afterbegin',v);else arr(v).forEach(n=>this.prepend(n.cloneNode(true)));});}
 remove(){return this.each(function(){this.remove();});}
 addClass(v){return this.each(function(){this.classList.add(...String(v).split(/\s+/));});}
 removeClass(v){return this.each(function(){this.classList.remove(...String(v).split(/\s+/));});}
 attr(k,v){if(typeof k==='object')return this.each(function(){Object.entries(k).forEach(([a,b])=>this.setAttribute(a,b));});if(v===undefined)return this.nodes[0]?.getAttribute(k);return this.each(function(){this.setAttribute(k,v);});}
 prop(k,v){if(v===undefined)return this.nodes[0]?.[k];return this.each(function(){this[k]=v;});}
 data(k,v){if(v===undefined)return this.nodes[0]?.dataset?.[k];return this.each(function(){this.dataset[k]=v;});}
 css(k,v){if(typeof k==='string'&&v===undefined){let n=this.nodes[0];return n?getComputedStyle(n).getPropertyValue(kebab(k))||n.style[k]:undefined;}let o=typeof k==='object'?k:{[k]:v};return this.each(function(){Object.entries(o).forEach(([a,b])=>this.style[a]=typeof b==='number'&&!['opacity','zIndex','fontWeight','lineHeight','flex','order'].includes(a)?b+'px':b);});}
 show(){return this.each(function(){this.hidden=false;this.style.display=this.dataset.prevDisplay||'';if(getComputedStyle(this).display==='none')this.style.display='block';});}
 hide(){return this.each(function(){if(this.style.display!=='none')this.dataset.prevDisplay=getComputedStyle(this).display;this.style.display='none';});}
 width(){let n=this.nodes[0];return n===global?innerWidth:n?.getBoundingClientRect().width;}
 height(){let n=this.nodes[0];return n===global?innerHeight:n?.getBoundingClientRect().height;}
 offset(){let r=this.nodes[0]?.getBoundingClientRect();return r?{top:r.top+scrollY,left:r.left+scrollX}:undefined;}
 scrollTop(v){if(v===undefined){let n=this.nodes[0];return n===global||n===document||n===document.body?scrollY:n?.scrollTop;}return this.each(function(){if(this===global||this===document||this===document.body)scrollTo(0,v);else this.scrollTop=v;});}
 focus(){this.nodes[0]?.focus();return this;}
 stop(){this.each(function(){this.getAnimations?.().forEach(a=>a.cancel());});return this;}
 animate(props,duration=400){return this.each(function(){let el=this,from={},to={};Object.entries(props).forEach(([k,v])=>{from[k]=getComputedStyle(el)[k];to[k]=typeof v==='number'&&!['opacity','zIndex'].includes(k)?v+'px':v;});if(el.animate)el.animate([from,to],{duration:+duration||0,fill:'forwards'}).onfinish=()=>Object.assign(el.style,to);else{el.style.transition=`all ${duration}ms`;requestAnimationFrame(()=>Object.assign(el.style,to));}});}
 fadeIn(d=200){return this.show().css('opacity',0).animate({opacity:1},d);} fadeOut(d=200){return this.animate({opacity:0},d);}
 load(url,callback){return this.each(async function(){try{let [path,sel]=url.split(/\s+(?=[.#[])/),r=await fetch(path);if(!r.ok)throw Error(r.status);let html=await r.text();if(sel){let doc=new DOMParser().parseFromString(html,'text/html'),el=doc.querySelector(sel);this.innerHTML=el?el.innerHTML:'';}else this.innerHTML=html;callback?.call(this,html,'success',r);}catch(e){callback?.call(this,'','error',e);}});}
}
function $(s,c){if(typeof s==='function'){new Q([document]).ready(s);return new Q([document]);}return new Q(typeof s==='string'?[...(c||document).querySelectorAll(s)]:arr(s));}
$.each=(items,fn)=>{if(Array.isArray(items)||typeof items.length==='number')Array.from(items).forEach((v,i)=>fn(i,v));else Object.entries(items||{}).forEach(([k,v])=>fn(k,v));};
$.getJSON=(url,cb)=>{const p=fetch(url).then(r=>{if(!r.ok)throw Error(`JSON 요청 실패: ${r.status} ${url}`);return r.json();});if(cb)p.then(cb);return p;};
global.$=global.DomQuery=$;
})(window);
