window.__ModuleLoader__.load({id:"dsh-sidenote",factory:function(require){var module={exports:{}};(function(module,exports,require){"use strict";var ut=Object.defineProperty;var fe=Object.getOwnPropertyDescriptor;var be=Object.getOwnPropertyNames;var ve=Object.prototype.hasOwnProperty;var ye=(o,t)=>{for(var e in t)ut(o,e,{get:t[e],enumerable:!0})},xe=(o,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of be(t))!ve.call(o,n)&&n!==e&&ut(o,n,{get:()=>t[n],enumerable:!(s=fe(t,n))||s.enumerable});return o};var ke=o=>xe(ut({},"__esModule",{value:!0}),o);var ss={};ye(ss,{NS:()=>Ht,PANEL_ID:()=>$t,apply:()=>es,inject:()=>Ve});module.exports=ke(ss);var $=require("react");function E(o=""){let t=globalThis.crypto,e=t&&typeof t.randomUUID=="function"?t.randomUUID().replace(/-/g,""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`;return`${o}${e.slice(0,16)}`}function T(){return Date.now()}function jt(o){if(typeof structuredClone=="function")try{return structuredClone(o)}catch{}return JSON.parse(JSON.stringify(o))}function V(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function W(o){try{return JSON.parse(o)}catch{return null}}function Rt(o=new Date){let t=new Date(o);return t.setHours(0,0,0,0),t.getTime()}function Ot(o){let t=new Date(o),e=t.getFullYear(),s=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${e}-${s}-${n}`}function G(o){if(!o)return null;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o.trim());if(!t)return null;let[,e,s,n]=t,r=new Date(Number(e),Number(s)-1,Number(n));return Number.isNaN(r.getTime())?null:(r.setHours(0,0,0,0),r.getTime())}function gt(o,t){try{return new Intl.DateTimeFormat(t==="zh"?"zh-CN":"en-US",{month:"short",day:"numeric"}).format(new Date(o))}catch{return new Date(o).toDateString()}}function mt(o,t){let e=Date.now()-o,s=6e4,n=60*s,r=24*n;if(e<s)return t==="zh"?"\u521A\u521A":"just now";if(e<n){let a=Math.floor(e/s);return t==="zh"?`${a} \u5206\u949F\u524D`:`${a}m ago`}if(e<r){let a=Math.floor(e/n);return t==="zh"?`${a} \u5C0F\u65F6\u524D`:`${a}h ago`}if(e<7*r){let a=Math.floor(e/r);return t==="zh"?`${a} \u5929\u524D`:`${a}d ago`}return gt(o,t)}var P=1,Q="1.3.1",B=["coral","amber","sage","sky","lilac","slate"],ft=[{id:"quick-notes",key:"category.quick",color:"amber"},{id:"todo",key:"category.todo",color:"sage"},{id:"projects",key:"category.projects",color:"sky"},{id:"ideas",key:"category.ideas",color:"lilac"},{id:"bugs",key:"category.bugs",color:"coral"},{id:"personal",key:"category.personal",color:"slate"}];function zt(o,t){let e=ft.find(s=>s.id===o);return e?t(e.key):o}function U(o="en"){return{version:P,notes:[],categories:ft.map((t,e)=>({id:t.id,name:t.key,color:t.color,order:e,builtin:!0})),tags:[],settings:{language:o,showCompleted:!0,defaultCategoryId:"quick-notes",lastNoteId:null,aiAccess:!1}}}function bt(o={}){let t=T();return{id:E("n_"),title:"",body:"",categoryId:"quick-notes",tagIds:[],pinned:!1,project:null,order:-t,createdAt:t,updatedAt:t,deletedAt:null,rev:1,...o}}function C(o,t=120){let e=o.replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<\/(p|div|li|h[1-6]|blockquote|pre)>/gi," ").replace(/<br\s*\/?>/gi," ").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/#{1,6}\s/g,"").replace(/\s+/g," ").trim();return e.length>t?`${e.slice(0,t-1)}\u2026`:e}function K(o){let t=C(o,1e5);if(!t)return 0;let e=(t.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g)??[]).length,s=t.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g," ").trim(),n=s?s.split(/\s+/).length:0;return e+n}function vt(o){return ft.some(t=>t.id===o.id)}var we=new Set(["p","div","br","h1","h2","h3","ul","ol","li","blockquote","pre","code","strong","b","em","i","u","s","strike","del","mark","span","a","hr"]),Te=/^(https?:|mailto:|tel:)/i,Ne=new Set(["br","hr","img"]);function Ee(){return typeof document<"u"?document:null}function Z(o,t,e){if(o.nodeType===3){e.push(t.createTextNode(o.nodeValue??""));return}if(o.nodeType!==1)return;let s=o,n=s.tagName.toLowerCase();if(n==="script"||n==="style"||n==="iframe"||n==="object"||n==="embed")return;if(!we.has(n)){for(let l of Array.from(s.childNodes))Z(l,t,e);return}let r=t.createElement(n);if(n==="a"){let l=(s.getAttribute("href")??"").trim();if(l&&Te.test(l))r.setAttribute("href",l),r.setAttribute("target","_blank"),r.setAttribute("rel","noopener noreferrer");else{for(let d of Array.from(s.childNodes))Z(d,t,e);return}}if(n==="li"){let l=s.getAttribute("data-checked");if(l==="true"||l==="false"){r.setAttribute("data-checked",l),r.setAttribute("data-task-id",s.getAttribute("data-task-id")??"");let d=s.getAttribute("data-due");d&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&r.setAttribute("data-due",d);let c=s.getAttribute("data-priority");(c==="low"||c==="medium"||c==="high")&&r.setAttribute("data-priority",c)}}n==="span"&&s.getAttribute("data-hl")&&r.setAttribute("data-hl",s.getAttribute("data-hl")??"");let a=[];for(let l of Array.from(s.childNodes))Z(l,t,a);a.length===0&&!Ne.has(n)||(r.append(...a),e.push(r))}function j(o){if(!o)return"";let t=Ee();if(!t)return o;let e=t.createElement("div");e.innerHTML=o;let s=t.createElement("div"),n=[];for(let r of Array.from(e.childNodes))Z(r,t,n);return s.append(...n),s.innerHTML}function qt(o){if(!o)return"";if(typeof document>"u")return o.replace(/<[^>]+>/g,"");let t=document.createElement("div");t.innerHTML=o;for(let n of Array.from(t.querySelectorAll("ul,ol"))){let r=1;for(let a of Array.from(n.children)){if(a.tagName.toLowerCase()!=="li")continue;let l=a,d=l.getAttribute("data-checked"),c=d?d==="true"?"[x]":"[ ]":n.tagName.toLowerCase()==="ol"?`${r}.`:"-";l.insertBefore(document.createTextNode(`${c} `),l.firstChild),r+=1}}let e=t.innerHTML.replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|h[1-6]|li|blockquote|pre)>/gi,`
`);return t.innerHTML=e,(t.textContent??"").replace(/\u00a0/g," ").replace(/[ \t]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim()}function M(o){if(o.nodeType===3)return(o.nodeValue??"").replace(/\u00a0/g," ");if(o.nodeType!==1)return"";let t=o,e=t.tagName.toLowerCase(),s=Array.from(t.childNodes).map(M).join("");switch(e){case"strong":case"b":return`**${s}**`;case"em":case"i":return`*${s}*`;case"u":return`<u>${s}</u>`;case"s":case"strike":case"del":return`~~${s}~~`;case"mark":return`==${s}==`;case"code":return`\`${s}\``;case"a":{let n=t.getAttribute("href")??"";return n?`[${s}](${n})`:s}case"br":return`
`;default:return s}}function Ft(o,t=0){if(o.nodeType===3){let r=(o.nodeValue??"").replace(/\u00a0/g," ").trim();return r?`${r}

`:""}if(o.nodeType!==1)return"";let e=o,s=e.tagName.toLowerCase(),n="  ".repeat(t);switch(s){case"h1":return`# ${M(e).trim()}

`;case"h2":return`## ${M(e).trim()}

`;case"h3":return`### ${M(e).trim()}

`;case"p":case"div":return`${M(e).trim()}

`;case"blockquote":return`> ${M(e).trim().replace(/\n/g,`
> `)}

`;case"pre":{let r=(e.textContent??"").replace(/\n$/,""),a=e.querySelector("code")?.getAttribute("class")??"";return`\`\`\`${/language-([\w+#-]+)/.exec(a)?.[1]??""}
${r}
\`\`\`

`}case"hr":return`---

`;case"ul":case"ol":{let r="",a=1;for(let l of Array.from(e.children)){if(l.tagName.toLowerCase()!=="li")continue;let d=l,c=d.getAttribute("data-checked"),h=c?c==="true"?"- [x]":"- [ ]":s==="ol"?`${a}.`:"-",p=Array.from(d.childNodes).filter(u=>!(u.nodeType===1&&/^(ul|ol)$/i.test(u.tagName))).map(M).join("").trim();r+=`${n}${h} ${p}
`;for(let u of Array.from(d.children))/^(ul|ol)$/i.test(u.tagName)&&(r+=Ft(u,t+1));a+=1}return`${r}
`}case"li":return`${n}- ${M(e).trim()}
`;default:return`${M(e).trim()}

`}}function _t(o){if(!o)return"";if(typeof document>"u")return o;let t=document.createElement("div");t.innerHTML=o;let e="";for(let s of Array.from(t.childNodes))e+=Ft(s);return e.replace(/\n{3,}/g,`

`).trim()+`
`}function Y(o){let t=o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return t=t.replace(/`([^`]+)`/g,"<code>$1</code>"),t=t.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),t=t.replace(/__([^_]+)__/g,"<strong>$1</strong>"),t=t.replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>"),t=t.replace(/~~([^~]+)~~/g,"<s>$1</s>"),t=t.replace(/==([^=]+)==/g,"<mark>$1</mark>"),t=t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'),t}function Ce(o){return o.replace(/\r\n/g,`
`).split(`
`).map(t=>{let e=t.replace(/\t/g,"  "),s=Math.min(5,Math.floor((e.match(/^ */)?.[0].length??0)/2)),n=e.trim(),r=null,a=null,l=/^[-*+]\s+\[( |x|X)\]\s+(.*)$/.exec(n);return l?(r="ul",a=l[1]!==" ",n=l[2]??""):/^[-*+]\s+/.test(n)?(r="ul",n=n.replace(/^[-*+]\s+/,"")):/^\d+[.)]\s+/.test(n)&&(r="ol",n=n.replace(/^\d+[.)]\s+/,"")),{text:n,indent:s,list:r,checked:a}})}function z(o){let t=Ce(o),e=[],s=null,n=!1,r=[],a=[],l=()=>{s&&(e.push(`</${s}>`),s=null)},d=()=>{a.length&&(e.push(`<p>${a.map(Y).join("<br>")}</p>`),a=[])},c=[],h=p=>{for(;c.length>p;){let u=c.pop();u&&e.push(`</${u.list}></li>`)}};for(let p of t){if(/^```/.test(p.text)){n?(e.push(`<pre><code>${r.join(`
`).replace(/&/g,"&amp;").replace(/</g,"&lt;")}</code></pre>`),r=[],n=!1):(d(),l(),n=!0);continue}if(n){r.push(p.text);continue}if(!p.text){for(d(),l();c.length;){let g=c.pop();g&&e.push(`</${g.list}></li>`)}continue}if(p.list){for(d();c.length&&c[c.length-1].indent>p.indent;){let x=c.pop();x&&e.push(`</${x.list}></li>`)}let g=c[c.length-1];g?p.indent>g.indent?(e.push(`<${p.list}>`),c.push({list:p.list,indent:p.indent}),s=p.list):g.list!==p.list?(e.push(`</${g.list}><${p.list}>`),g.list=p.list,s=p.list):e.push("</li>"):(e.push(`<${p.list}>`),c.push({list:p.list,indent:p.indent}),s=p.list);let b=p.checked!==null?` data-checked="${p.checked}" data-task-id=""`:"";e.push(`<li${b}>${Y(p.text)}`);continue}h(0),l();let u=/^(#{1,3})\s+(.*)$/.exec(p.text);if(u){d(),e.push(`<h${u[1].length}>${Y(u[2])}</h${u[1].length}>`);continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(p.text)){d(),e.push("<hr>");continue}if(/^>\s?/.test(p.text)){d(),e.push(`<blockquote><p>${Y(p.text.replace(/^>\s?/,""))}</p></blockquote>`);continue}a.push(p.text)}return d(),h(0),l(),n&&e.push(`<pre><code>${r.join(`
`).replace(/&/g,"&amp;").replace(/</g,"&lt;")}</code></pre>`),j(e.join(""))}function R(o){let t=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return o.split(/\n{2,}/).map(s=>`<p>${t(s).replace(/\n/g,"<br>")}</p>`).join("")}var Se=["coral","amber","sage","sky","lilac","slate"];function Ut(o){return typeof o=="string"&&Se.includes(o)}function Le(o){if(!o||typeof o!="object")return null;let t=o,e=U();if((typeof t.version=="number"&&t.version>=1?t.version:1)>P,Array.isArray(t.categories)){let d=new Set,c=t.categories.filter(h=>!!h&&typeof h=="object").map((h,p)=>({id:typeof h.id=="string"&&h.id?h.id:E("c_"),name:typeof h.name=="string"&&h.name.trim()?h.name:"Quick Notes",color:Ut(h.color)?h.color:"amber",order:typeof h.order=="number"?h.order:p,builtin:h.builtin===!0})).filter(h=>d.has(h.id)?!1:(d.add(h.id),!0));c.length&&(e.categories=c)}let n=new Set(e.categories.map(d=>d.id)),r=e.categories[0]?.id??"quick-notes";if(Array.isArray(t.tags)){let d=new Set;e.tags=t.tags.filter(c=>!!c&&typeof c=="object").map(c=>({id:typeof c.id=="string"&&c.id?c.id:E("t_"),name:typeof c.name=="string"?c.name.trim():"",color:Ut(c.color)?c.color:"sage"})).filter(c=>!c.name||d.has(c.id)?!1:(d.add(c.id),!0))}let a=new Set(e.tags.map(d=>d.id));if(Array.isArray(t.notes)){let d=new Set,c=[];for(let h of t.notes){if(!h||typeof h!="object")continue;let p=h;if(typeof p.id!="string"||!p.id||d.has(p.id))continue;d.add(p.id);let u=typeof p.createdAt=="number"?p.createdAt:T();c.push({id:p.id,title:typeof p.title=="string"?p.title.slice(0,500):"",body:typeof p.body=="string"?j(p.body):"",categoryId:typeof p.categoryId=="string"&&n.has(p.categoryId)?p.categoryId:r,tagIds:Array.isArray(p.tagIds)?p.tagIds.filter(g=>typeof g=="string"&&a.has(g)):[],pinned:p.pinned===!0,project:typeof p.project=="string"&&p.project.trim()?p.project.trim():null,order:typeof p.order=="number"?p.order:-u,createdAt:u,updatedAt:typeof p.updatedAt=="number"?p.updatedAt:u,deletedAt:typeof p.deletedAt=="number"?p.deletedAt:null,rev:typeof p.rev=="number"?p.rev:1})}e.notes=c}let l=t.settings??{};return e.settings={language:l.language==="zh"?"zh":"en",showCompleted:l.showCompleted!==!1,defaultCategoryId:typeof l.defaultCategoryId=="string"&&n.has(l.defaultCategoryId)?l.defaultCategoryId:r,lastNoteId:typeof l.lastNoteId=="string"&&e.notes.some(d=>d.id===l.lastNoteId)?l.lastNoteId:null,aiAccess:l.aiAccess===!0},e.version=P,e}function Kt(o){if(!o)return{db:null};let t=W(o);if(!t)return{db:null,error:"invalid-json"};let e=Le(t);return e?{db:e}:{db:null,error:"invalid-shape"}}var X=class{db;adapter;saveDelay;backupInterval;listeners=new Set;saveTimer=null;pending=!1;lastBackupAt=0;lastSerialized=null;statusListeners=new Set;status="idle";lastSavedAt=0;constructor(t){this.adapter=t.adapter,this.saveDelay=t.saveDelay??350,this.backupInterval=t.backupInterval??6e4,this.db=U(t.language??"en")}async load(){let t=await this.adapter.read(),e=Kt(t);if(e.db)return this.db=e.db,this.lastSerialized=t??null,this.lastBackupAt=T(),this.setStatus("saved",this.db.notes.reduce((s,n)=>Math.max(s,n.updatedAt),0)),{recovered:!1,corrupt:!1};if(t&&e.error){await this.adapter.quarantine?.(t,e.error);let s=await this.adapter.readBackup?.()??null,n=Kt(s);return n.db?(this.db=n.db,this.emit(),this.saveNow(),{recovered:!0,corrupt:!0}):{recovered:!1,corrupt:!0}}return{recovered:!1,corrupt:!1}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}onStatus(t){return this.statusListeners.add(t),t(this.status,this.lastSavedAt),()=>this.statusListeners.delete(t)}getStatus(){return{status:this.status,at:this.lastSavedAt}}emit(){let t=this.db;for(let e of this.listeners)e(t)}setStatus(t,e=this.lastSavedAt){this.status=t,t==="saved"&&(this.lastSavedAt=e);for(let s of this.statusListeners)s(t,this.lastSavedAt)}mutate(t){t(this.db),this.db.version=P,this.emit(),this.scheduleSave()}scheduleSave(){this.pending=!0,this.setStatus("saving"),this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.saveTimer=null,this.saveNow()},this.saveDelay)}async flush(){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),this.pending&&await this.saveNow()}async saveNow(){if(!this.pending&&this.lastSerialized){this.setStatus("saved");return}let t=JSON.stringify(this.db);if(t===this.lastSerialized){this.pending=!1,this.setStatus("saved",T());return}try{this.adapter.writeBackup&&(T()-this.lastBackupAt>this.backupInterval||!this.lastSerialized)&&(await this.adapter.writeBackup(t),this.lastBackupAt=T()),await this.adapter.write(t),this.lastSerialized=t,this.pending=!1,this.setStatus("saved",T())}catch{this.setStatus("error")}}snapshot(){return jt(this.db)}getNote(t){return this.db.notes.find(e=>e.id===t)}createNote(t={}){let e=Me(),s={...e,categoryId:this.db.settings.defaultCategoryId,order:-(T()+Math.random()),...t,id:t.id??e.id};return this.mutate(n=>{n.notes.push(s),n.settings.lastNoteId=s.id}),s}updateNote(t,e){let s;return this.mutate(n=>{let r=n.notes.find(l=>l.id===t);if(!r)return;let a=JSON.stringify(r);Object.assign(r,e),typeof e.body=="string"&&(r.body=j(e.body)),r.updatedAt=T(),r.rev+=1,JSON.stringify(r)!==a&&(s=r)}),s??this.getNote(t)}touchNote(t){this.mutate(e=>{let s=e.notes.find(n=>n.id===t);s&&(s.updatedAt=T(),s.rev+=1)})}setLastNote(t){this.mutate(e=>{e.settings.lastNoteId=t})}togglePin(t){this.mutate(e=>{let s=e.notes.find(n=>n.id===t);s&&(s.pinned=!s.pinned,s.updatedAt=T())})}trashNote(t){this.mutate(e=>{let s=e.notes.find(n=>n.id===t);s&&(s.deletedAt=T(),e.settings.lastNoteId===t&&(e.settings.lastNoteId=null))})}restoreNote(t){this.mutate(e=>{let s=e.notes.find(n=>n.id===t);s&&(s.deletedAt=null)})}deleteForever(t){this.mutate(e=>{e.notes=e.notes.filter(s=>s.id!==t),e.settings.lastNoteId===t&&(e.settings.lastNoteId=null)})}emptyTrash(){let t=0;return this.mutate(e=>{let s=e.notes.filter(n=>n.deletedAt===null);t=e.notes.length-s.length,e.notes=s}),t}duplicateNote(t){let e=this.getNote(t);if(e)return this.createNote({title:e.title?`${e.title} (copy)`:"",body:e.body,categoryId:e.categoryId,tagIds:[...e.tagIds],pinned:!1,project:e.project,order:-(T()+Math.random())})}moveNote(t,e){this.updateNote(t,{categoryId:e})}reorderNotes(t){this.mutate(e=>{let s=-T();t.forEach((n,r)=>{let a=e.notes.find(l=>l.id===n);a&&(a.order=s+r)})})}addCategory(t,e){let s=E("c_");return this.mutate(n=>{n.categories.push({id:s,name:t.trim()||"New category",color:e,order:n.categories.length})}),s}renameCategory(t,e){this.mutate(s=>{let n=s.categories.find(r=>r.id===t);n&&(n.name=e.trim()||n.name)})}recolorCategory(t,e){this.mutate(s=>{let n=s.categories.find(r=>r.id===t);n&&(n.color=e)})}deleteCategory(t,e="quick-notes"){this.mutate(s=>{let n=s.categories.find(r=>r.id===e&&r.id!==t)??s.categories.find(r=>r.id!==t);if(n){s.categories=s.categories.filter(r=>r.id!==t);for(let r of s.notes)r.categoryId===t&&(r.categoryId=n.id);s.settings.defaultCategoryId===t&&(s.settings.defaultCategoryId=n.id)}})}addTag(t,e){let s={id:E("t_"),name:t.trim(),color:e};return this.mutate(n=>{!n.tags.find(a=>a.name.toLowerCase()===s.name.toLowerCase())&&s.name&&n.tags.push(s)}),this.db.tags.find(n=>n.name.toLowerCase()===s.name.toLowerCase())??s}deleteTag(t){this.mutate(e=>{e.tags=e.tags.filter(s=>s.id!==t);for(let s of e.notes)s.tagIds=s.tagIds.filter(n=>n!==t)})}patchSettings(t){this.mutate(e=>{Object.assign(e.settings,t)})}replaceDatabase(t){this.db=t,this.emit(),this.pending=!0,this.saveNow()}};function Me(){let o=T();return{id:E("n_"),title:"",body:"",categoryId:"quick-notes",tagIds:[],pinned:!1,project:null,order:-o,createdAt:o,updatedAt:o,deletedAt:null,rev:1}}var tt=class{primaryKey;backupKey;constructor(t="sidenote.v1"){this.primaryKey=`${t}.db`,this.backupKey=`${t}.backup`}async read(){return localStorage.getItem(this.primaryKey)}async write(t){try{localStorage.setItem(this.primaryKey,t)}catch(e){throw e}}async readBackup(){return localStorage.getItem(this.backupKey)}async writeBackup(t){try{localStorage.setItem(this.backupKey,t)}catch{}}async quarantine(t,e){try{localStorage.setItem(`sidenote.v1.corrupt.${T()}`,JSON.stringify({reason:e,raw:t}))}catch{}}};var yt={"app.name":"SideNote","app.tagline":"A quiet place for the things worth keeping.","header.newNote":"New note","header.search":"Search","header.settings":"Settings","header.menu":"Menu","header.back":"Back","view.notes":"Notes","view.tasks":"Tasks","search.placeholder":"Search notes\u2026","search.clear":"Clear search","search.empty":"No matching notes","nav.allNotes":"All notes","nav.pinned":"Pinned","nav.categories":"Categories","nav.trash":"Trash","nav.project":"Project","nav.global":"Global","nav.manage":"Manage categories","nav.addCategory":"New category","category.quick":"Quick Notes","category.todo":"To-do","category.projects":"Projects","category.ideas":"Ideas","category.bugs":"Bugs","category.personal":"Personal","notes.empty.title":"Nothing here yet","notes.empty.body":"Start with a quick note \u2014 it saves as you type.","notes.empty.cta":"Create a note","notes.quickPlaceholder":"Quick note\u2026","notes.untitled":"Untitled","notes.noPreview":"Empty note","notes.pinnedGroup":"Pinned","notes.othersGroup":"Notes","notes.trashGroup":"Deleted notes","notes.count":"notes","notes.taskProgress":"tasks done","note.titlePlaceholder":"Title","note.bodyPlaceholder":"Write something\u2026 Type \u201C/\u201D for commands","note.pin":"Pin note","note.unpin":"Unpin note","note.duplicate":"Duplicate","note.delete":"Move to trash","note.restore":"Restore","note.deleteForever":"Delete forever","note.moveTo":"Move to category","note.tags":"Tags","note.project":"Project","note.setProject":"Assign project\u2026","note.clearProject":"Clear project","note.addTag":"Add tag","note.newTag":"New tag name","note.exportNote":"Export note\u2026","note.copyPrompt":"Copy as prompt","note.copyMarkdown":"Copy as Markdown","note.sendToChat":"Send to AI conversation","note.saved":"Saved","note.saving":"Saving\u2026","note.saveFailed":"Save failed","note.lastSaved":"Saved","note.words":"words","note.due":"Due","note.priority":"Priority","toolbar.bold":"Bold","toolbar.italic":"Italic","toolbar.underline":"Underline","toolbar.strike":"Strikethrough","toolbar.highlight":"Highlight","toolbar.code":"Inline code","toolbar.codeBlock":"Code block","toolbar.h1":"Heading 1","toolbar.h2":"Heading 2","toolbar.h3":"Heading 3","toolbar.bullet":"Bulleted list","toolbar.numbered":"Numbered list","toolbar.checklist":"Checklist","toolbar.quote":"Quote","toolbar.link":"Link","toolbar.linkPrompt":"Link URL","toolbar.divider":"Divider","toolbar.undo":"Undo","toolbar.redo":"Redo","toolbar.more":"More formatting","slash.title":"Insert","slash.heading1":"Heading 1","slash.heading2":"Heading 2","slash.heading3":"Heading 3","slash.bulletList":"Bulleted list","slash.numberedList":"Numbered list","slash.checklist":"Checklist","slash.quote":"Quote","slash.codeBlock":"Code block","slash.divider":"Divider","slash.link":"Link","slash.hint":"\u2191\u2193 to choose \xB7 Enter to insert \xB7 Esc to close","slash.empty":"No matching command","tasks.title":"Tasks","tasks.progress":"{done} of {total} done","tasks.empty":"No tasks yet","tasks.empty.body":"Add a checklist to any note and it appears here.","tasks.filter.all":"All","tasks.filter.open":"Open","tasks.filter.done":"Done","tasks.filter.today":"Today","tasks.filter.overdue":"Overdue","tasks.showCompleted":"Show completed","tasks.hideCompleted":"Hide completed","tasks.noDue":"No due date","tasks.fromNote":"From","tasks.priority.high":"High","tasks.priority.medium":"Medium","tasks.priority.low":"Low","tasks.priority.none":"None","tasks.setDue":"Due date","tasks.setPriority":"Priority","tasks.openNote":"Open note","tasks.filter.empty":"Nothing matches this filter","tasks.today":"Due today","tasks.overdue":"Overdue","tasks.sendUnfinished":"Send unfinished tasks to AI","tasks.promptTitle":"Unfinished tasks","trash.empty":"Trash is empty","trash.emptyTrash":"Empty trash","trash.emptyConfirm":"Permanently delete every note in Trash?","trash.deletedAt":"Deleted","settings.title":"Settings","settings.language":"Language","settings.language.en":"English","settings.language.zh":"\u7B80\u4F53\u4E2D\u6587","settings.showCompleted":"Show completed tasks in Tasks view","settings.defaultCategory":"Default category for new notes","settings.data":"Data","settings.exportJson":"Export all notes (JSON)","settings.exportMarkdown":"Export all notes (Markdown)","settings.import":"Import notes\u2026","settings.importHint":"Accepts a SideNote JSON export, Markdown files, or plain text.","settings.storage":"Storage","settings.storageLocal":"Stored locally on this device. Nothing is uploaded.","settings.aiAccess":"Allow the AI agent to read and write notes","settings.aiAccessHint":"Off by default. When off, notes never leave this panel unless you send them.","settings.backup":"Save a local backup","settings.backupDone":"Backup saved","settings.restore":"Restore last backup","settings.restoreDone":"Backup restored","settings.noBackup":"No backup found","settings.close":"Close","settings.about":"About","settings.aboutText":"SideNote {version} \u2014 local-first notes for your AI workspace.","dialog.cancel":"Cancel","dialog.confirm":"Confirm","dialog.save":"Save","dialog.delete":"Delete","dialog.rename":"Rename","dialog.name":"Name","dialog.color":"Color","dialog.categoryName":"Category name","dialog.tagName":"Tag name","dialog.untitled":"Untitled","dialog.deleteCategory":"Delete this category?","dialog.deleteCategoryBody":"Its notes move to {fallback}.","confirm.deleteForever":"Delete this note permanently?","toast.noteCreated":"Note created","toast.noteDeleted":"Moved to trash","toast.noteRestored":"Note restored","toast.noteDuplicated":"Note duplicated","toast.copied":"Copied to clipboard","toast.imported":"Imported {count} notes","toast.importFailed":"That file could not be imported","toast.exported":"Export ready","toast.taskPromptCopied":"Task prompt copied","toast.sentToChat":"Sent to the AI conversation","toast.sendUnavailable":"Sending to chat is unavailable here \u2014 copied instead","editing.hint":"Tab indents \xB7 Enter continues a list",emptyProject:"No project detected"},Ae={"app.name":"SideNote","app.tagline":"\u5B89\u9759\u8BB0\u4E0B\u503C\u5F97\u7559\u4E0B\u7684\u4E8B\u3002","header.newNote":"\u65B0\u5EFA\u7B14\u8BB0","header.search":"\u641C\u7D22","header.settings":"\u8BBE\u7F6E","header.menu":"\u83DC\u5355","header.back":"\u8FD4\u56DE","view.notes":"\u7B14\u8BB0","view.tasks":"\u4EFB\u52A1","search.placeholder":"\u641C\u7D22\u7B14\u8BB0\u2026","search.clear":"\u6E05\u9664\u641C\u7D22","search.empty":"\u6CA1\u6709\u5339\u914D\u7684\u7B14\u8BB0","nav.allNotes":"\u5168\u90E8\u7B14\u8BB0","nav.pinned":"\u5DF2\u7F6E\u9876","nav.categories":"\u5206\u7C7B","nav.trash":"\u56DE\u6536\u7AD9","nav.project":"\u9879\u76EE","nav.global":"\u5168\u5C40","nav.manage":"\u7BA1\u7406\u5206\u7C7B","nav.addCategory":"\u65B0\u5EFA\u5206\u7C7B","category.quick":"\u901F\u8BB0","category.todo":"\u5F85\u529E","category.projects":"\u9879\u76EE","category.ideas":"\u7075\u611F","category.bugs":"\u7F3A\u9677","category.personal":"\u4E2A\u4EBA","notes.empty.title":"\u8FD9\u91CC\u8FD8\u6CA1\u6709\u5185\u5BB9","notes.empty.body":"\u4ECE\u4E00\u6761\u901F\u8BB0\u5F00\u59CB\u5427\uFF0C\u8F93\u5165\u5373\u4FDD\u5B58\u3002","notes.empty.cta":"\u521B\u5EFA\u7B14\u8BB0","notes.quickPlaceholder":"\u901F\u8BB0\u2026","notes.untitled":"\u65E0\u6807\u9898","notes.noPreview":"\u7A7A\u7B14\u8BB0","notes.pinnedGroup":"\u5DF2\u7F6E\u9876","notes.othersGroup":"\u7B14\u8BB0","notes.trashGroup":"\u5DF2\u5220\u9664","notes.count":"\u7BC7\u7B14\u8BB0","notes.taskProgress":"\u4EFB\u52A1\u5B8C\u6210","note.titlePlaceholder":"\u6807\u9898","note.bodyPlaceholder":"\u5199\u70B9\u4EC0\u4E48\u2026 \u8F93\u5165\u201C/\u201D\u5524\u51FA\u547D\u4EE4","note.pin":"\u7F6E\u9876\u7B14\u8BB0","note.unpin":"\u53D6\u6D88\u7F6E\u9876","note.duplicate":"\u521B\u5EFA\u526F\u672C","note.delete":"\u79FB\u5230\u56DE\u6536\u7AD9","note.restore":"\u6062\u590D","note.deleteForever":"\u6C38\u4E45\u5220\u9664","note.moveTo":"\u79FB\u52A8\u5230\u5206\u7C7B","note.tags":"\u6807\u7B7E","note.project":"\u9879\u76EE","note.setProject":"\u6307\u5B9A\u9879\u76EE\u2026","note.clearProject":"\u6E05\u9664\u9879\u76EE","note.addTag":"\u6DFB\u52A0\u6807\u7B7E","note.newTag":"\u65B0\u6807\u7B7E\u540D\u79F0","note.exportNote":"\u5BFC\u51FA\u7B14\u8BB0\u2026","note.copyPrompt":"\u590D\u5236\u4E3A\u63D0\u793A\u8BCD","note.copyMarkdown":"\u590D\u5236\u4E3A Markdown","note.sendToChat":"\u53D1\u9001\u5230 AI \u5BF9\u8BDD","note.saved":"\u5DF2\u4FDD\u5B58","note.saving":"\u4FDD\u5B58\u4E2D\u2026","note.saveFailed":"\u4FDD\u5B58\u5931\u8D25","note.lastSaved":"\u5DF2\u4FDD\u5B58","note.words":"\u5B57","note.due":"\u622A\u6B62","note.priority":"\u4F18\u5148\u7EA7","toolbar.bold":"\u52A0\u7C97","toolbar.italic":"\u659C\u4F53","toolbar.underline":"\u4E0B\u5212\u7EBF","toolbar.strike":"\u5220\u9664\u7EBF","toolbar.highlight":"\u9AD8\u4EAE","toolbar.code":"\u884C\u5185\u4EE3\u7801","toolbar.codeBlock":"\u4EE3\u7801\u5757","toolbar.h1":"\u4E00\u7EA7\u6807\u9898","toolbar.h2":"\u4E8C\u7EA7\u6807\u9898","toolbar.h3":"\u4E09\u7EA7\u6807\u9898","toolbar.bullet":"\u65E0\u5E8F\u5217\u8868","toolbar.numbered":"\u6709\u5E8F\u5217\u8868","toolbar.checklist":"\u6E05\u5355","toolbar.quote":"\u5F15\u7528","toolbar.link":"\u94FE\u63A5","toolbar.linkPrompt":"\u94FE\u63A5\u5730\u5740","toolbar.divider":"\u5206\u5272\u7EBF","toolbar.undo":"\u64A4\u9500","toolbar.redo":"\u91CD\u505A","toolbar.more":"\u66F4\u591A\u683C\u5F0F","slash.title":"\u63D2\u5165","slash.heading1":"\u4E00\u7EA7\u6807\u9898","slash.heading2":"\u4E8C\u7EA7\u6807\u9898","slash.heading3":"\u4E09\u7EA7\u6807\u9898","slash.bulletList":"\u65E0\u5E8F\u5217\u8868","slash.numberedList":"\u6709\u5E8F\u5217\u8868","slash.checklist":"\u6E05\u5355","slash.quote":"\u5F15\u7528","slash.codeBlock":"\u4EE3\u7801\u5757","slash.divider":"\u5206\u5272\u7EBF","slash.link":"\u94FE\u63A5","slash.hint":"\u2191\u2193 \u9009\u62E9 \xB7 Enter \u63D2\u5165 \xB7 Esc \u5173\u95ED","slash.empty":"\u6CA1\u6709\u5339\u914D\u7684\u547D\u4EE4","tasks.title":"\u4EFB\u52A1","tasks.progress":"\u5DF2\u5B8C\u6210 {done} / {total}","tasks.empty":"\u8FD8\u6CA1\u6709\u4EFB\u52A1","tasks.empty.body":"\u5728\u4EFB\u610F\u7B14\u8BB0\u4E2D\u6DFB\u52A0\u6E05\u5355\uFF0C\u4EFB\u52A1\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","tasks.filter.all":"\u5168\u90E8","tasks.filter.open":"\u672A\u5B8C\u6210","tasks.filter.done":"\u5DF2\u5B8C\u6210","tasks.filter.today":"\u4ECA\u5929","tasks.filter.overdue":"\u5DF2\u903E\u671F","tasks.showCompleted":"\u663E\u793A\u5DF2\u5B8C\u6210","tasks.hideCompleted":"\u9690\u85CF\u5DF2\u5B8C\u6210","tasks.noDue":"\u65E0\u622A\u6B62\u65E5\u671F","tasks.fromNote":"\u6765\u81EA","tasks.priority.high":"\u9AD8","tasks.priority.medium":"\u4E2D","tasks.priority.low":"\u4F4E","tasks.priority.none":"\u65E0","tasks.setDue":"\u622A\u6B62\u65E5\u671F","tasks.setPriority":"\u4F18\u5148\u7EA7","tasks.openNote":"\u6253\u5F00\u7B14\u8BB0","tasks.filter.empty":"\u6B64\u7B5B\u9009\u4E0B\u6CA1\u6709\u4EFB\u52A1","tasks.today":"\u4ECA\u5929\u5230\u671F","tasks.overdue":"\u5DF2\u903E\u671F","tasks.sendUnfinished":"\u628A\u672A\u5B8C\u6210\u4EFB\u52A1\u53D1\u7ED9 AI","tasks.promptTitle":"\u672A\u5B8C\u6210\u4EFB\u52A1","trash.empty":"\u56DE\u6536\u7AD9\u662F\u7A7A\u7684","trash.emptyTrash":"\u6E05\u7A7A\u56DE\u6536\u7AD9","trash.emptyConfirm":"\u6C38\u4E45\u5220\u9664\u56DE\u6536\u7AD9\u4E2D\u7684\u6240\u6709\u7B14\u8BB0\uFF1F","trash.deletedAt":"\u5220\u9664\u4E8E","settings.title":"\u8BBE\u7F6E","settings.language":"\u8BED\u8A00","settings.language.en":"English","settings.language.zh":"\u7B80\u4F53\u4E2D\u6587","settings.showCompleted":"\u5728\u4EFB\u52A1\u89C6\u56FE\u4E2D\u663E\u793A\u5DF2\u5B8C\u6210\u4EFB\u52A1","settings.defaultCategory":"\u65B0\u7B14\u8BB0\u7684\u9ED8\u8BA4\u5206\u7C7B","settings.data":"\u6570\u636E","settings.exportJson":"\u5BFC\u51FA\u5168\u90E8\u7B14\u8BB0\uFF08JSON\uFF09","settings.exportMarkdown":"\u5BFC\u51FA\u5168\u90E8\u7B14\u8BB0\uFF08Markdown\uFF09","settings.import":"\u5BFC\u5165\u7B14\u8BB0\u2026","settings.importHint":"\u652F\u6301 SideNote JSON \u5BFC\u51FA\u3001Markdown \u6587\u4EF6\u6216\u7EAF\u6587\u672C\u3002","settings.storage":"\u5B58\u50A8","settings.storageLocal":"\u6570\u636E\u53EA\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002","settings.aiAccess":"\u5141\u8BB8 AI \u4EE3\u7406\u8BFB\u53D6\u548C\u5199\u5165\u7B14\u8BB0","settings.aiAccessHint":"\u9ED8\u8BA4\u5173\u95ED\u3002\u5173\u95ED\u65F6\uFF0C\u9664\u975E\u4F60\u4E3B\u52A8\u53D1\u9001\uFF0C\u7B14\u8BB0\u4E0D\u4F1A\u79BB\u5F00\u6B64\u9762\u677F\u3002","settings.backup":"\u4FDD\u5B58\u672C\u5730\u5907\u4EFD","settings.backupDone":"\u5907\u4EFD\u5DF2\u4FDD\u5B58","settings.restore":"\u6062\u590D\u4E0A\u6B21\u5907\u4EFD","settings.restoreDone":"\u5DF2\u4ECE\u5907\u4EFD\u6062\u590D","settings.noBackup":"\u6CA1\u6709\u627E\u5230\u5907\u4EFD","settings.close":"\u5173\u95ED","settings.about":"\u5173\u4E8E","settings.aboutText":"SideNote {version} \u2014 \u4E3A\u4F60\u7684 AI \u5DE5\u4F5C\u533A\u51C6\u5907\u7684\u672C\u5730\u7B14\u8BB0\u3002","dialog.cancel":"\u53D6\u6D88","dialog.confirm":"\u786E\u8BA4","dialog.save":"\u4FDD\u5B58","dialog.delete":"\u5220\u9664","dialog.rename":"\u91CD\u547D\u540D","dialog.name":"\u540D\u79F0","dialog.color":"\u989C\u8272","dialog.categoryName":"\u5206\u7C7B\u540D\u79F0","dialog.tagName":"\u6807\u7B7E\u540D\u79F0","dialog.untitled":"\u65E0\u6807\u9898","dialog.deleteCategory":"\u5220\u9664\u8FD9\u4E2A\u5206\u7C7B\uFF1F","dialog.deleteCategoryBody":"\u5176\u4E2D\u7684\u7B14\u8BB0\u4F1A\u79FB\u52A8\u5230 {fallback}\u3002","confirm.deleteForever":"\u6C38\u4E45\u5220\u9664\u8FD9\u6761\u7B14\u8BB0\uFF1F","toast.noteCreated":"\u5DF2\u521B\u5EFA\u7B14\u8BB0","toast.noteDeleted":"\u5DF2\u79FB\u5230\u56DE\u6536\u7AD9","toast.noteRestored":"\u5DF2\u6062\u590D\u7B14\u8BB0","toast.noteDuplicated":"\u5DF2\u521B\u5EFA\u526F\u672C","toast.copied":"\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","toast.imported":"\u5DF2\u5BFC\u5165 {count} \u6761\u7B14\u8BB0","toast.importFailed":"\u65E0\u6CD5\u5BFC\u5165\u8BE5\u6587\u4EF6","toast.exported":"\u5BFC\u51FA\u5B8C\u6210","toast.taskPromptCopied":"\u4EFB\u52A1\u63D0\u793A\u8BCD\u5DF2\u590D\u5236","toast.sentToChat":"\u5DF2\u53D1\u9001\u5230 AI \u5BF9\u8BDD","toast.sendUnavailable":"\u6B64\u73AF\u5883\u4E0D\u652F\u6301\u53D1\u9001\u5230\u5BF9\u8BDD\uFF0C\u5DF2\u590D\u5236","editing.hint":"Tab \u7F29\u8FDB \xB7 Enter \u7EE7\u7EED\u5217\u8868",emptyProject:"\u672A\u68C0\u6D4B\u5230\u9879\u76EE"},Ie={en:yt,zh:Ae};function et(){try{let t=localStorage.getItem("sidenote.language");if(t==="en"||t==="zh")return t}catch{}let o=typeof navigator>"u"?[]:navigator.languages??[navigator.language??"en"];for(let t of o)if(/^zh/i.test(t))return"zh";return"en"}function st(o){let t=Ie[o]??yt;return(e,s)=>{let n=t[e]??yt[e]??e;if(s)for(let[r,a]of Object.entries(s))n=n.split(`{${r}}`).join(String(a));return n}}function Jt(o){try{localStorage.setItem("sidenote.language",o)}catch{}}var He=[{pattern:/^###$/,type:"h3"},{pattern:/^##$/,type:"h2"},{pattern:/^#$/,type:"h1"},{pattern:/^[-*+]$/,type:"bullet"},{pattern:/^1\.$/,type:"numbered"},{pattern:/^>$/,type:"quote"},{pattern:/^```$/,type:"code"},{pattern:/^\[\]$/,type:"checklist"},{pattern:/^\[ \]$/,type:"checklist"}];function Vt(o){let t=o.replace(/\u00a0/g," ").trimStart();if(/^---+$/.test(t))return{type:"divider",consumed:t};for(let e of He)if(e.pattern.test(t))return{type:e.type,consumed:t};return null}var $e={bold:{command:"bold"},italic:{command:"italic"},underline:{command:"underline"},strike:{command:"strikeThrough"},h1:{command:"formatBlock",value:"h1"},h2:{command:"formatBlock",value:"h2"},h3:{command:"formatBlock",value:"h3"},bullet:{command:"insertUnorderedList"},numbered:{command:"insertOrderedList"},quote:{command:"formatBlock",value:"blockquote"},code:{command:"formatBlock",value:"pre"},undo:{command:"undo"},redo:{command:"redo"}};function ot(o){let t=$e[o];t&&("value"in t?document.execCommand(t.command,!1,t.value):document.execCommand(t.command,!1))}function kt(){let o=window.getSelection();return!o||o.rangeCount===0?null:o.getRangeAt(0)}function De(o){if(!o.collapsed)return o;let t=o.startContainer;if(t.nodeType!==3)return o;let e=t.nodeValue??"",s=o.startOffset,n=o.startOffset;for(;s>0&&/[\w\u00c0-\uffff]/.test(e[s-1]??"");)s-=1;for(;n<e.length&&/[\w\u00c0-\uffff]/.test(e[n]??"");)n+=1;if(s===n)return o;let r=document.createRange();return r.setStart(t,s),r.setEnd(t,n),r}function wt(o){let t=kt();if(!t)return;let e=De(t),s=window.getSelection();if(!s)return;let n=nt(e.commonAncestorContainer,o);if(n){n.replaceWith(...Array.from(n.childNodes));return}let r=document.createElement(o);try{r.appendChild(e.extractContents()),e.insertNode(r);let a=document.createRange();a.setStartAfter(r),a.collapse(!0),s.removeAllRanges(),s.addRange(a)}catch{document.execCommand("insertHTML",!1,`<${o}>${xt(e.toString())}</${o}>`)}}function xt(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function nt(o,t){let e=o;for(;e;){if(e.nodeType===1){let s=e;if(s.matches(t))return s}e=e.parentNode}return null}function Wt(o){let t=o.trim();if(!t)return;let e=/^(https?:|mailto:|tel:)/i.test(t)?t:`https://${t}`,s=kt();s&&(s.collapsed?document.execCommand("insertHTML",!1,`<a href="${xt(e)}" target="_blank" rel="noopener noreferrer">${xt(e)}</a>`):document.execCommand("createLink",!1,e))}function rt(o,t=!1){let e=document.createRange();e.selectNodeContents(o),e.collapse(t);let s=window.getSelection();s?.removeAllRanges(),s?.addRange(e)}function q(o){let t=window.getSelection();if(!t||t.rangeCount===0)return null;let e=t.getRangeAt(0).startContainer;for(;e&&e!==o;){if(e.nodeType===1&&e.parentElement===o)return e;e=e.parentNode}return null}function Pe(o=""){let t=document.createElement("ul"),e=document.createElement("li");return e.setAttribute("data-checked","false"),e.setAttribute("data-task-id",""),o?e.textContent=o:e.innerHTML="<br>",t.appendChild(e),t}function Gt(o,t){let e=document.createElement(t);return e.innerHTML=o.innerHTML||"<br>",o.replaceWith(e),rt(e,!1),e}function Tt(o,t,e=!1){let s=document.createElement(t?"ol":"ul"),n=document.createElement("li");return e&&(n.setAttribute("data-checked","false"),n.setAttribute("data-task-id","")),n.innerHTML=o.innerHTML||"<br>",s.appendChild(n),o.replaceWith(s),rt(n,!1),s}function Qt(){let o=kt();if(!o)return;let t=nt(o.commonAncestorContainer,"li");if(t&&t.closest("ul")){let n=Array.from(t.parentElement?.children??[]).filter(d=>d.tagName==="LI"),r=n.indexOf(t),a=n.slice(Math.max(0,r)),l=a.every(d=>d.hasAttribute("data-checked"));for(let d of a)l?(d.removeAttribute("data-checked"),d.removeAttribute("data-task-id")):(d.setAttribute("data-checked","false"),d.getAttribute("data-task-id")||d.setAttribute("data-task-id",""));return}let e=nt(o.commonAncestorContainer,'[contenteditable="true"]'),s=e?q(e):null;if(s&&(s.tagName==="P"||s.tagName==="DIV")){let n=Pe(),r=n.firstElementChild;r.innerHTML=s.innerHTML||"<br>",s.replaceWith(n),rt(r,!1);return}document.execCommand("insertHTML",!1,'<ul><li data-checked="false" data-task-id=""><br></li></ul><p><br></p>')}function Yt(o,t){let e=t.getBoundingClientRect(),s=e.left+13;if(o.clientX>=e.left&&o.clientX<=s+12){let n=t.getAttribute("data-checked")==="true";return t.setAttribute("data-checked",n?"false":"true"),!0}return!1}function at(o){return nt(o,"li[data-checked]")}function Zt(o){let t=o.parentElement;if(!t)return;let e=document.createElement("p");e.innerHTML="<br>",o.remove(),Array.from(t.children).filter(n=>n.tagName==="LI").length===0?t.replaceWith(e):t.after(e),rt(e,!0)}var it=class{root;options;lastHtml="";slashOpen=!1;composing=!1;slashQuery="";dragBlock=null;constructor(t,e){this.root=t,this.options=e,this.root.setAttribute("contenteditable","true"),this.root.setAttribute("spellcheck","true"),this.root.setAttribute("role","textbox"),this.root.setAttribute("aria-multiline","true"),this.root.classList.add("sn-editor-body"),this.bind()}bind(){this.root.addEventListener("input",()=>{this.composing||(this.emitChange(),this.updateSlash())}),this.root.addEventListener("keydown",t=>this.onKeyDown(t)),this.root.addEventListener("paste",t=>this.onPaste(t)),this.root.addEventListener("dragstart",t=>this.onDragStart(t)),this.root.addEventListener("dragend",()=>this.clearDrag()),this.root.addEventListener("drop",t=>this.onDrop(t)),this.root.addEventListener("dragover",t=>t.preventDefault()),this.root.addEventListener("click",t=>{let e=at(t.target);e&&Yt(t,e)&&(t.preventDefault(),this.emitChange())}),this.root.addEventListener("blur",()=>{this.closeSlash(),this.options.onFocusChange?.(!1)}),this.root.addEventListener("focus",()=>this.options.onFocusChange?.(!0)),this.root.addEventListener("compositionstart",()=>{this.composing=!0}),this.root.addEventListener("compositionend",()=>{this.composing=!1,this.emitChange()})}emitChange(){let t=j(this.root.innerHTML);t!==this.lastHtml&&(this.lastHtml=t,this.options.onChange(t))}getHtml(){return this.root.innerHTML}setNote(t,e=!1){if(!e&&document.activeElement===this.root)return;let s=t||"";s!==this.lastHtml&&(this.lastHtml=s,this.root.innerHTML=s,this.closeSlash())}focus(){this.root.focus();let t=document.createRange();t.selectNodeContents(this.root),t.collapse(!1);let e=window.getSelection();e?.removeAllRanges(),e?.addRange(t)}onKeyDown(t){if(this.composing)return;if((t.metaKey||t.ctrlKey)&&t.key==="Enter"){let s=at(window.getSelection()?.anchorNode??null);if(s){t.preventDefault(),s.setAttribute("data-checked",s.getAttribute("data-checked")==="true"?"false":"true"),this.emitChange();return}}if(t.key==="Tab"){t.preventDefault(),at(window.getSelection()?.anchorNode??null)?document.execCommand(t.shiftKey?"outdent":"indent"):document.execCommand("insertText",!1,"    "),this.emitChange();return}if(t.key===" "&&this.tryBlockShortcut()){t.preventDefault(),this.emitChange();return}if(t.key==="/"&&!this.slashOpen&&this.caretInEmptyBlock())this.slashOpen=!0,this.slashQuery="",window.setTimeout(()=>this.updateSlash(),0);else if(this.slashOpen&&t.key==="Escape"){t.preventDefault(),this.closeSlash();return}if(t.key==="Enter"&&!t.shiftKey){let s=window.getSelection();if(s&&s.rangeCount>0&&s.getRangeAt(0).collapsed&&this.handleListEnter(s.getRangeAt(0))){t.preventDefault(),this.emitChange();return}}if(this.slashOpen&&(t.key==="ArrowUp"||t.key==="ArrowDown"||t.key==="Enter")&&this.options.onSlashKey?.(t.key)){t.preventDefault(),t.key==="Enter"&&this.closeSlash();return}}caretInEmptyBlock(){let t=window.getSelection();if(!t||t.rangeCount===0||!t.getRangeAt(0).collapsed)return!1;let s=q(this.root);return s?!(s.textContent??"").replace(/\u200b/g,"").trim():!1}caretAtEndOfBlock(t){let e=window.getSelection();if(!e||e.rangeCount===0)return!1;let s=e.getRangeAt(0),n=s.cloneRange();return n.selectNodeContents(t),n.setStart(s.endContainer,s.endOffset),(n.toString()||"").replace(/\u200b/g,"").trim()===""}handleListEnter(t){let e=t.startContainer,s=(e.nodeType===1?e:e.parentElement)?.closest("li");if(!s||!this.root.contains(s))return!1;if(!this.caretAtEndOfBlock(s)&&!this.caretAtStartOfBlock(s)){let n=document.createRange();n.selectNodeContents(s),n.setStart(t.startContainer,t.startOffset);let r=n.extractContents(),a=this.newListItem(s);return r.childNodes.length?a.append(r):a.innerHTML="<br>",s.after(a),this.caretStart(a),!0}if(this.caretAtEndOfBlock(s)){if(!(s.textContent??"").replace(/\u200b/g,"").trim())return this.outdentListItem(s)||Zt(s),!0;let n=this.newListItem(s);return n.innerHTML="<br>",s.after(n),this.caretStart(n),!0}return!1}caretAtStartOfBlock(t){let e=window.getSelection();if(!e||e.rangeCount===0)return!1;let s=e.getRangeAt(0),n=s.cloneRange();return n.selectNodeContents(t),n.setEnd(s.startContainer,s.startOffset),(n.toString()||"").replace(/\u200b/g,"").trim()===""}newListItem(t){let e=t.cloneNode(!1);return e.hasAttribute("data-checked")&&(e.setAttribute("data-checked","false"),e.removeAttribute("data-task-id"),e.removeAttribute("data-due"),e.removeAttribute("data-priority")),e}caretStart(t){let e=window.getSelection();if(!e)return;let s=document.createRange();s.selectNodeContents(t),s.collapse(!0),e.removeAllRanges(),e.addRange(s)}outdentListItem(t){let e=t.parentElement;if(!e||!/^(UL|OL)$/.test(e.tagName))return!1;let s=e.parentElement?.closest("li");return!s||!this.root.contains(s)?!1:(s.after(t),e.children.length===0&&e.remove(),this.caretStart(t),!0)}currentSlashState(){let t=window.getSelection()?.getRangeAt(0);return t?{query:this.slashQuery,rect:t.getBoundingClientRect()}:null}tryBlockShortcut(){let t=window.getSelection();if(!t||t.rangeCount===0||!t.getRangeAt(0).collapsed)return!1;let e=q(this.root);if(!e)return!1;let s=(e.textContent??"").replace(/\u00a0/g," "),n=Vt(s);if(!n||e.textContent&&s.trim().length>n.consumed.length)return!1;switch(e.innerHTML="<br>",n.type){case"divider":{let r=document.createElement("hr"),a=document.createElement("p");a.innerHTML="<br>",e.replaceWith(r,a);let l=document.createRange();return l.selectNodeContents(a),l.collapse(!0),t.removeAllRanges(),t.addRange(l),!0}case"h1":case"h2":case"h3":case"quote":case"code":{let r=n.type==="quote"?"blockquote":n.type==="code"?"pre":n.type;return Gt(e,r),!0}case"bullet":return Tt(e,!1),!0;case"numbered":return Tt(e,!0),!0;case"checklist":{let r=document.createElement("ul"),a=document.createElement("li");a.setAttribute("data-checked","false"),a.setAttribute("data-task-id",""),a.innerHTML="<br>",r.appendChild(a),e.replaceWith(r);let l=document.createRange();return l.selectNodeContents(a),l.collapse(!1),t.removeAllRanges(),t.addRange(l),!0}default:return!1}}updateSlash(){if(!this.slashOpen)return;let t=window.getSelection();if(!t||t.rangeCount===0)return this.closeSlash();let e=t.getRangeAt(0),s=q(this.root);if(!e.collapsed||!s)return this.closeSlash();let n=e.cloneRange();n.selectNodeContents(s),n.setEnd(e.endContainer,e.endOffset);let r=n.toString().replace(/\u00a0/g," "),a=/^\/?([^\s/]*)$/.exec(r.trim());if(!a)return this.closeSlash();this.slashQuery=a[1]??"",this.options.onSlash({query:this.slashQuery,rect:e.getBoundingClientRect()})}closeSlash(){this.slashOpen&&(this.slashOpen=!1,this.slashQuery="",this.options.onSlash(null))}insertSlashCommand(t){let e=window.getSelection(),s=this.root;if(!e||e.rangeCount===0)return;let n=q(s);if(n){let r=(n.textContent??"").replace(/\u00a0/g,"");if(/^\/[^\s/]*$/.test(r.trim())){let a=document.createElement("div");a.innerHTML=t;let l=a.firstElementChild;if(l){n.replaceWith(...Array.from(a.childNodes));let d=l,c=document.createRange(),h=d.lastChild??d;h.nodeType===1?(c.selectNodeContents(h),c.collapse(!1)):(c.setStart(h,(h.nodeValue??"").length),c.collapse(!0)),e.removeAllRanges(),e.addRange(c),this.closeSlash(),this.emitChange();return}}}document.execCommand("insertHTML",!1,t),this.closeSlash(),this.emitChange()}format(t){let e=window.getSelection();(!e||e.rangeCount===0||!this.root.contains(e.anchorNode))&&this.focus(),ot(t),this.emitChange()}toggleHighlight(){wt("mark"),this.emitChange()}toggleCode(){wt("code"),this.emitChange()}link(t){Wt(t),this.emitChange()}divider(){document.execCommand("insertHorizontalRule"),this.emitChange()}checklist(){Qt(),this.emitChange()}undo(){ot("undo"),this.emitChange()}redo(){ot("redo"),this.emitChange()}onPaste(t){let e=t.clipboardData;if(!e)return;t.preventDefault();let s=e.getData("text/html"),n=e.getData("text/plain");if(s)document.execCommand("insertHTML",!1,j(s));else if(n){let r=/(^|\n)(#{1,3}\s|[-*]\s|\d+[.)]\s|>\s|```)|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)/.test(n);document.execCommand("insertHTML",!1,r?z(n):R(n))}this.emitChange()}onDrop(t){if(this.dragBlock&&this.root.contains(this.dragBlock)){t.preventDefault(),this.moveDraggedBlock(t);return}let e=t.dataTransfer?.getData("text/plain");e&&(t.preventDefault(),/^https?:\/\/\S+$/.test(e.trim())?document.execCommand("insertHTML",!1,`<a href="${e.trim()}" target="_blank" rel="noopener noreferrer">${e.trim()}</a>`):document.execCommand("insertText",!1,e),this.emitChange())}blockParentOf(t){let e=t instanceof HTMLElement?t:t?.parentElement??null;for(;e&&e.parentElement!==this.root;)e=e.parentElement;return e&&e!==this.root?e:null}onDragStart(t){let e=this.blockParentOf(t.target);e&&(this.dragBlock=e,e.classList.add("sn-dragging"),t.dataTransfer?.setData("text/plain",e.textContent??""),t.dataTransfer&&(t.dataTransfer.effectAllowed="move"))}clearDrag(){this.dragBlock?.classList.remove("sn-dragging"),this.dragBlock=null}moveDraggedBlock(t){let e=this.dragBlock;if(!e)return;let s=this.blockParentOf(t.target);if(s&&s!==e){let n=s.getBoundingClientRect();t.clientY>n.top+n.height/2?s.after(e):s.before(e)}else{if(s)return;{let n=this.root.getBoundingClientRect();t.clientY>n.top+n.height/2?this.root.append(e):this.root.prepend(e)}}this.clearDrag(),this.emitChange()}};function Xt(o,t){let e=t.trim().toLowerCase();if(!e)return[];let s=e.split(/\s+/).filter(Boolean),n=new Map(o.categories.map(l=>[l.id,l.name.toLowerCase()])),r=new Map(o.tags.map(l=>[l.id,l.name.toLowerCase()])),a=[];for(let l of o.notes){if(l.deletedAt!==null)continue;let d=C(l.body,2e4).toLowerCase(),c=l.title.toLowerCase(),h=[n.get(l.categoryId)??"",l.project?.toLowerCase()??"",...l.tagIds.map(k=>r.get(k)??"")].join(" "),p=0,u=!0;for(let k of s){let w=c.includes(k),N=d.includes(k),L=h.includes(k);if(!w&&!N&&!L){u=!1;break}w&&(p+=c===k?40:12),N&&(p+=4),L&&(p+=2)}if(!u)continue;let g=C(l.body,160),b=s[0]??e,x=d.indexOf(b);if(x>=0&&d.length>60){let k=Math.max(0,x-40);g=`${k>0?"\u2026":""}${C(l.body,2e4).slice(k,k+140).trim()}\u2026`}!g&&l.title&&(g=l.title),a.push({note:l,score:p,snippet:g})}return a.sort((l,d)=>d.score-l.score||d.note.updatedAt-l.note.updatedAt)}function Nt(o){if(typeof document>"u")return null;let t=document.createElement("div");return t.innerHTML=o,t}function te(o){let t=Nt(o);return t?Array.from(t.querySelectorAll("li[data-checked]")):[]}function Et(o){let t=Nt(o);if(!t)return{html:o,changed:!1};let e=!1;for(let s of Array.from(t.querySelectorAll("li"))){if(!(s.getAttribute("data-checked")==="true"||s.getAttribute("data-checked")==="false")){(s.hasAttribute("data-task-id")||s.hasAttribute("data-due")||s.hasAttribute("data-priority"))&&(s.removeAttribute("data-task-id"),s.removeAttribute("data-due"),s.removeAttribute("data-priority"),e=!0);continue}s.getAttribute("data-task-id")||(s.setAttribute("data-task-id",E("t_")),e=!0)}return{html:e?t.innerHTML:o,changed:e}}function Be(o){let t=0,e=o.parentElement;for(;e;)e.tagName==="LI"&&(t+=1),e=e.parentElement;return t}function je(o){let t=o.getAttribute("data-priority");return t==="low"||t==="medium"||t==="high"?t:null}function F(o){let t=[];return o.notes.filter(s=>s.deletedAt===null).forEach(s=>{te(s.body).forEach((n,r)=>{let a=n.getAttribute("data-due");t.push({id:n.getAttribute("data-task-id")||`${s.id}:${r}`,noteId:s.id,noteTitle:s.title||C(s.body,60)||"",noteCategoryId:s.categoryId,project:s.project,text:(n.textContent??"").trim()||"",checked:n.getAttribute("data-checked")==="true",due:G(a),dueRaw:a,priority:je(n),depth:Be(n),order:r})})}),t}function lt(o){let t=te(o),e=0;for(let s of t)s.getAttribute("data-checked")==="true"&&(e+=1);return{done:e,total:t.length}}function ee(o,t,e,s=T()){let n=Rt(s),r=n+24*60*60*1e3;return o.filter(a=>{switch(t){case"open":return!a.checked;case"done":return a.checked;case"today":return!a.checked&&a.due!==null&&a.due>=n&&a.due<r;case"overdue":return!a.checked&&a.due!==null&&a.due<n;default:return e||!a.checked}})}function se(o){let t=e=>e.checked?2:e.priority==="high"?0:1;return[...o].sort((e,s)=>{if(e.checked!==s.checked)return e.checked?1:-1;if(e.due!==null&&s.due!==null&&e.due!==s.due)return e.due-s.due;if(e.due!==null&&s.due===null)return-1;if(e.due===null&&s.due!==null)return 1;let n=t(e)-t(s);return n!==0?n:e.order-s.order})}function Re(o,t,e){let s=Nt(o);if(!s)return o;let n=Array.from(s.querySelectorAll("li[data-task-id]")).find(r=>r.getAttribute("data-task-id")===t);return n?(e.checked!==void 0&&n.setAttribute("data-checked",e.checked?"true":"false"),e.due!==void 0&&(e.due?n.setAttribute("data-due",e.due):n.removeAttribute("data-due")),e.priority!==void 0&&(e.priority?n.setAttribute("data-priority",e.priority):n.removeAttribute("data-priority")),e.text!==void 0&&(n.textContent=e.text),s.innerHTML):o}function dt(o,t,e){return Re(o.body,t,e)}function ne(o,t,e=""){let n=o.filter(l=>!l.checked).map(l=>{let d=[l.text||"(untitled task)"];return l.priority&&d.push(t==="zh"?`\u4F18\u5148\u7EA7\uFF1A${l.priority}`:`priority: ${l.priority}`),l.dueRaw&&d.push(t==="zh"?`\u622A\u6B62\uFF1A${l.dueRaw}`:`due: ${l.dueRaw}`),l.noteTitle&&d.push(t==="zh"?`\u6765\u6E90\uFF1A${l.noteTitle}`:`from: ${l.noteTitle}`),`- [ ] ${d.join(" \xB7 ")}`});return`${e||(t==="zh"?"\u672A\u5B8C\u6210\u4EFB\u52A1":"Unfinished tasks")}

${t==="zh"?"\u4EE5\u4E0B\u662F\u6211\u7B14\u8BB0\u4E2D\u5C1A\u672A\u5B8C\u6210\u7684\u4EFB\u52A1\u3002\u8BF7\u5E2E\u6211\u6309\u4F18\u5148\u7EA7\u5236\u5B9A\u4E00\u4E2A\u7B80\u6D01\u7684\u5B9E\u65BD\u8BA1\u5212\uFF0C\u5E76\u6307\u51FA\u6700\u5148\u8981\u505A\u7684\u51E0\u4EF6\u4E8B\uFF1A":"Here are the incomplete tasks from my notes. Please propose a concise implementation plan in priority order and point out what to do first:"}

${n.join(`
`)}
`}function oe(o){return lt(o.body)}function Oe(o,t=!1){return{app:"sidenote",schema:P,version:Q,exportedAt:new Date().toISOString(),notes:o.notes.filter(e=>t||e.deletedAt===null).map(e=>({...e})),categories:o.categories.map(e=>({...e})),tags:o.tags.map(e=>({...e}))}}function re(o){return`${JSON.stringify(Oe(o),null,2)}
`}function ae(o){return`${JSON.stringify({note:o},null,2)}
`}function ze(o,t,e){let s=o.categories.find(n=>n.id===t);return s?s.name.startsWith("category.")?e(s.name):s.name:t}function St(o,t,e){let s=[];if(o.pinned&&s.push("pinned"),o.project&&s.push(`project: ${o.project}`),s.push(`category: ${ze(t,o.categoryId,e)}`),o.tagIds.length){let a=o.tagIds.map(l=>t.tags.find(d=>d.id===l)?.name).filter(l=>!!l);a.length&&s.push(`tags: ${a.join(", ")}`)}let n=o.title||e("notes.untitled"),r=_t(o.body).trim();return`${n}

<!-- sidenote: ${s.join(" \xB7 ")} -->

${r}
`}function ie(o,t){let n=[...o.notes.filter(a=>a.deletedAt===null)].sort((a,l)=>a.createdAt-l.createdAt).map(a=>St(a,o,t));return`# ${t("app.name")} export

_${new Date().toISOString()}_

`+n.join(`
---

`)}function Ct(o,t){if(typeof o!="object")return null;let e=typeof o.title=="string"?o.title:"",s=typeof o.body=="string"?o.body:"",n=/^\s*</.test(s)?s:R(s);if(!e.trim()&&!C(n,10))return null;let r=bt({id:typeof o.id=="string"&&o.id?o.id:void 0,title:e,body:n,categoryId:typeof o.categoryId=="string"?o.categoryId:t,pinned:o.pinned===!0,project:typeof o.project=="string"?o.project:null,createdAt:typeof o.createdAt=="number"?o.createdAt:T(),updatedAt:typeof o.updatedAt=="number"?o.updatedAt:T(),deletedAt:null});return Array.isArray(o.tagIds)&&(r.tagIds=o.tagIds.filter(a=>typeof a=="string")),r}function qe(o,t,e){if(!o||typeof o!="object")return null;let s=o;if(!(s.app==="sidenote"||Array.isArray(s.notes)))return null;let r=Array.isArray(s.notes)?s.notes:[],a=[];if(Array.isArray(s.categories))for(let c of s.categories){if(!c||typeof c!="object")continue;let h=c;typeof h.id!="string"||typeof h.name!="string"||a.push({id:h.id,name:h.name,color:["coral","amber","sage","sky","lilac","slate"].includes(h.color)?h.color:"slate",order:typeof h.order=="number"?h.order:a.length,builtin:h.builtin===!0})}let l=[];if(Array.isArray(s.tags))for(let c of s.tags){if(!c||typeof c!="object")continue;let h=c;typeof h.id!="string"||typeof h.name!="string"||!h.name||l.push({id:h.id,name:h.name,color:["coral","amber","sage","sky","lilac","slate"].includes(h.color)?h.color:"sage"})}let d=[];return r.forEach((c,h)=>{if(!c||typeof c!="object")return;let u=Ct(c,t);if(!u){e.push(`skipped note #${h+1}`);return}d.some(g=>g.id===u.id)&&(u.id=E("n_")),d.push(u)}),{notes:d,categories:a,tags:l,warnings:e}}function Fe(o){let t=o.replace(/\r\n/g,`
`).split(`
`),e="",s=0;if(t[0]?.trim()==="---"){let n=t.findIndex((r,a)=>a>0&&r.trim()==="---");if(n>0&&n<=40){for(let r of t.slice(1,n)){let a=/^title:\s*(.+)$/i.exec(r.trim());a&&(e=a[1].trim().replace(/^["']|["']$/g,""))}s=n+1}}if(!e)for(let n=s;n<Math.min(t.length,s+8);n+=1){let r=/^#\s+(.+)$/.exec(t[n]??"");if(r){e=r[1].trim(),s=n+1;break}}return{title:e,body:t.slice(s).join(`
`).trim()}}function le(o,t=""){let e=[],s="quick-notes",n=o.trim();if(!n)return{notes:[],categories:[],tags:[],warnings:["empty file"]};if(t.toLowerCase().endsWith(".json")||/^[[{]/.test(n)){let p=W(n),u=qe(p,s,e);if(u)return u;if(Array.isArray(p)){let g=[];for(let b of p){if(!b||typeof b!="object")continue;let x=Ct(b,s);x&&g.push(x)}return{notes:g,categories:[],tags:[],warnings:e}}if(p&&typeof p=="object"&&"note"in p){let g=Ct(p.note,s);return{notes:g?[g]:[],categories:[],tags:[],warnings:e}}return e.push("unrecognized JSON shape"),{notes:[],categories:[],tags:[],warnings:e}}let a=/\.(md|markdown|txt)$/i.test(t)||/(^|\n)#{1,3}\s/.test(n)||/^[-*]\s/.test(n),{title:l,body:d}=Fe(n),c=l||t.replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").trim();return{notes:[bt({title:c,body:a?z(d):R(d),categoryId:s})],categories:[],tags:[],warnings:e}}function de(o,t){let e=new Set(o.categories.map(d=>d.id)),s=[];for(let d of t.categories)e.has(d.id)||(e.add(d.id),o.categories.push(d),s.push(d));let n=new Set(o.tags.map(d=>d.id)),r=[];for(let d of t.tags)n.has(d.id)||(n.add(d.id),o.tags.push(d),r.push(d));let a=new Set(o.notes.map(d=>d.id)),l=[];for(let d of t.notes)a.has(d.id)&&(d.id=E("n_")),a.add(d.id),e.has(d.categoryId)||(d.categoryId=o.categories[0]?.id??"quick-notes"),d.tagIds=d.tagIds.filter(c=>n.has(c)),o.notes.push(d),l.push(d);return{notes:l,categories:s,tags:r}}function Lt(o,t=""){let e=o.title.trim()||"Untitled note",s=t||qt(o.body);return`${e}

${s}
`}function ce(o,t){let e=G(o);return e?new Intl.DateTimeFormat(t==="zh"?"zh-CN":"en-US",{month:"short",day:"numeric"}).format(e):""}var _e="http://www.w3.org/1999/xhtml";function i(o,t={},e=[]){let s=document.createElement(o);if(t.class&&(s.className=t.class),t.title!==void 0&&(s.title=t.title),t.text!==void 0&&(s.textContent=t.text),t.html!==void 0&&(s.innerHTML=t.html),t.attrs)for(let[n,r]of Object.entries(t.attrs))r==null||r===!1||s.setAttribute(n,r===!0?"":String(r));for(let n of e)n!=null&&s.append(n);return s}function m(o,t){o.replaceChildren();for(let e of t)e!=null&&o.append(e)}function y(o,t=18){let e=document.createElementNS(_e,"span");e.className="sn-icon",e.style.width=`${t}px`,e.style.height=`${t}px`,e.innerHTML=o;let s=e.firstElementChild;return s&&(s.setAttribute("width",String(t)),s.setAttribute("height",String(t))),e}var v=o=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`,f={logo:v('<path d="M6.5 3.5h8.2a3.8 3.8 0 0 1 3.8 3.8v13.2H8.7a2.2 2.2 0 0 1-2.2-2.2V3.5Z"/><path d="M8.7 20.5a2.2 2.2 0 0 1 0-4.4h9.8"/><path d="M10 8h5M10 11.5h5"/>'),notebook:v('<rect x="4.5" y="3.5" width="15" height="17" rx="2.4"/><path d="M8 3.5v17M11.5 8h5M11.5 12h5"/>'),plus:v('<path d="M12 5v14M5 12h14"/>'),search:v('<circle cx="10.8" cy="10.8" r="5.8"/><path d="m15.2 15.2 4 4"/>'),settings:v('<path d="M4.5 7h8M16.5 7h3M4.5 12h3M11.5 12h8M4.5 17h8M16.5 17h3"/><circle cx="14.5" cy="7" r="1.9"/><circle cx="9.5" cy="12" r="1.9"/><circle cx="14.5" cy="17" r="1.9"/>'),back:v('<path d="M14.5 6 8.5 12l6 6"/>'),pin:v('<path d="M9 4.5h6l-1 5 3 3H7l3-3-1-5Z"/><path d="M12 12.5v7"/>'),unpin:v('<path d="M9 4.5h6l-1 5 3 3H7l3-3-1-5Z" opacity=".45"/><path d="M12 12.5v7"/><path d="m4.5 4.5 15 15"/>'),more:v('<circle cx="6" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r=".9" fill="currentColor" stroke="none"/>'),trash:v('<path d="M5 7h14M9.5 7V5.2h5V7M7 7l.9 12.3h8.2L17 7"/><path d="M10.3 10.5v5M13.7 10.5v5"/>'),restore:v('<path d="M4.8 9.2A8 8 0 1 1 4.5 13"/><path d="M4.5 4.5v4.7h4.7"/>'),check:v('<path d="m5 12.5 4.4 4.4L19 7.6"/>'),x:v('<path d="m6 6 12 12M18 6 6 18"/>'),bold:v('<path d="M7.5 4.5h5a3.4 3.4 0 0 1 0 6.8h-5M7.5 11.3h6a3.6 3.6 0 0 1 0 7.2h-6Z"/>'),italic:v('<path d="M10 4.5h7M7 19.5h7M14.5 4.5l-5 15"/>'),underline:v('<path d="M7.5 4.5v7a4.5 4.5 0 0 0 9 0v-7M6 19.5h12"/>'),strike:v('<path d="M16.5 7.2c-.7-1.4-2.3-2.4-4.4-2.4-2.6 0-4.4 1.3-4.4 3.3 0 1.5 1.1 2.5 3.3 3.2M7.4 16.3c.7 1.6 2.4 2.7 4.8 2.7 2.7 0 4.5-1.3 4.5-3.4 0-1.1-.5-1.9-1.5-2.6M4 12h16"/>'),highlight:v('<path d="m9 14.5-3 3 1.2 1.2 3-3M13.5 4.8l5.7 5.7-6.6 6.6-5.7-5.7 6.6-6.6Z"/><path d="m12 8 4 4" opacity=".55"/>'),code:v('<path d="m9 8-4 4 4 4M15 8l4 4-4 4"/>'),h1:v('<path d="M5 5v14M13 5v14M5 12h8"/><path d="M18.3 9.3 20 8v11" stroke-width="1.4"/>'),h2:v('<path d="M4 5v14M11.5 5v14M4 12h7.5"/><path d="M15.5 10a2.6 2.6 0 0 1 5 1c0 2-5 4.2-5 6.5h5.2" stroke-width="1.3"/>'),h3:v('<path d="M4 5v14M11 5v14M4 12h7"/><path d="M15.6 9.2a2.5 2.5 0 1 1 3.7 2.2 2.5 2.5 0 1 1-3.7 2.8" stroke-width="1.3"/><path d="M19 17.6h1.5"/>'),bullet:v('<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="5" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="5" cy="17" r="1" fill="currentColor" stroke="none"/>'),numbered:v('<path d="M9.5 7h10.5M9.5 12h10.5M9.5 17h10.5"/><path d="M4.2 5.5 5.6 4.6v3.9M3.6 11.2h2.3l-2.3 3h2.4M3.6 16.6h2.2v2.6H3.6M4.1 16.6c0-1.4 1.6-1.4 1.6 0 0 1-1.6 1.6-1.6 2.9" stroke-width="1.2"/>'),checklist:v('<rect x="3.5" y="5" width="4" height="4" rx="1.2"/><path d="m4.3 7 1 1 1.5-2"/><rect x="3.5" y="14" width="4" height="4" rx="1.2"/><path d="M10.5 7h10M10.5 16h10"/>'),quote:v('<path d="M5.5 6.5h13M5.5 12h13M5.5 17.5h8"/>'),link:v('<path d="M10.2 13.8 13.8 10a3.4 3.4 0 0 1 4.8 4.8l-2.2 2.2M13.8 10.2 10.2 14a3.4 3.4 0 0 1-4.8-4.8l2.2-2.2"/>'),divider:v('<path d="M4 12h16"/><path d="M7 8.5h10M14 15.5h3" opacity=".4"/>'),undo:v('<path d="M8 8 4.5 11.5 8 15"/><path d="M4.5 11.5h9a5.5 5.5 0 0 1 0 11" opacity="0"/>'),redo:v('<path d="m16 8 3.5 3.5L16 15"/><path d="M19.5 11.5H8"/>'),task:v('<rect x="4" y="4.5" width="16" height="15" rx="3"/><path d="m8 12 2.6 2.6L16 9.4"/>'),calendar:v('<rect x="4" y="5.5" width="16" height="14" rx="2.4"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'),flag:v('<path d="M6 20V4.5M6 5h9.5l-1.3 3.4 1.3 3.4H6"/>'),folder:v('<path d="M4 6.5a1.5 1.5 0 0 1 1.5-1.5h4l1.8 2h7.2a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11Z"/>'),tag:v('<path d="M4.5 11.2V5.5a1 1 0 0 1 1-1h5.7a1 1 0 0 1 .7.3l7.3 7.3a1 1 0 0 1 0 1.4l-5.2 5.2a1 1 0 0 1-1.4 0L4.8 11.9a1 1 0 0 1-.3-.7Z"/><circle cx="8.6" cy="8.6" r="1.1"/>'),send:v('<path d="m5 12.8 14-7.3-4.4 14-3.2-5.2L5 12.8Z"/><path d="m11.4 14.3 3.6-3.6" opacity=".6"/>'),copy:v('<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 5.5h-9a2 2 0 0 0-2 2v9"/>'),download:v('<path d="M12 4.5v10M8 11l4 4 4-4M5 19.5h14"/>'),upload:v('<path d="M12 15V5M8 8.5l4-4 4 4M5 19.5h14"/>'),globe:v('<circle cx="12" cy="12" r="7.5"/><path d="M4.5 12h15M12 4.5c2.2 2.2 3.2 4.7 3.2 7.5s-1 5.3-3.2 7.5c-2.2-2.2-3.2-4.7-3.2-7.5s1-5.3 3.2-7.5Z"/>'),chevronDown:v('<path d="m6.5 9.5 5.5 5 5.5-5"/>'),drag:v('<circle cx="9" cy="7" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="7" r=".9" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="9" cy="17" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r=".9" fill="currentColor" stroke="none"/>'),sparkle:v('<path d="M12 4.5c.5 3.6 1.9 5 5.5 5.5-3.6.5-5 1.9-5.5 5.5-.5-3.6-1.9-5-5.5-5.5 3.6-.5 5-1.9 5.5-5.5Z"/><path d="M18.5 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z"/>'),sun:v('<circle cx="12" cy="12" r="4"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>'),moon:v('<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/>'),note:v('<path d="M6.5 3.5h7l4 4v13h-11v-17Z"/><path d="M13.5 3.5v4h4M9.5 12h5M9.5 15.5h5"/>'),archive:v('<path d="M4 7.5h16v12H4z"/><path d="M3 4.5h18v3H3zM10 11h4"/>')};var ct=class{host;stack=[];escapeHandler=t=>{if(t.key!=="Escape"||this.stack.length===0)return;t.stopPropagation(),this.stack[this.stack.length-1]?.dispatchEvent(new CustomEvent("sn-close"))};constructor(t){this.host=t,window.addEventListener("keydown",this.escapeHandler,!0)}open(t={}){let e=i("div",{class:`sn-modal ${t.className??""}`.trim(),attrs:{role:"dialog","aria-modal":"true"}}),s=i("div",{class:"sn-modal-body"}),n=!1,r=()=>{if(n)return;n=!0;let l=this.stack.indexOf(a);l!==-1&&this.stack.splice(l,1),a.classList.remove("is-in"),setTimeout(()=>a.remove(),160),t.onClose?.()},a=i("div",{class:"sn-scrim"},[e]);if(a.addEventListener("mousedown",l=>{l.target===a&&r()}),a.addEventListener("sn-close",r),t.title){let l=i("div",{class:"sn-modal-head"},[i("div",{class:"sn-modal-titles"},[i("h2",{class:"sn-modal-title",text:t.title}),t.subtitle?i("p",{class:"sn-modal-subtitle",text:t.subtitle}):null]),(()=>{let d=i("button",{class:"sn-icon-btn",title:"Close",attrs:{type:"button","aria-label":"Close"}},[y(f.x,16)]);return d.addEventListener("click",r),d})()]);e.append(l)}return e.append(s),this.host.append(a),this.stack.push(a),requestAnimationFrame(()=>a.classList.add("is-in")),{root:e,body:s,close:r}}closeTop(){let t=this.stack[this.stack.length-1];return t?(t.dispatchEvent(new CustomEvent("sn-close")),!0):!1}get openCount(){return this.stack.length}dispose(){window.removeEventListener("keydown",this.escapeHandler,!0);for(let t of this.stack)t.remove();this.stack=[]}};function Mt(o,t,e){return new Promise(s=>{let n=!1,r=u=>{n||(n=!0,a.close(),s(u))},a=o.open({title:e.title,className:"sn-modal-small",onClose:()=>r(null)}),l=i("input",{class:"sn-input",attrs:{type:"text",value:e.value??"",placeholder:e.placeholder??""}}),d=i("label",{class:"sn-field"},[e.label?i("span",{class:"sn-field-label",text:e.label}):null,l]),c=i("div",{class:"sn-modal-actions"}),h=i("button",{class:"sn-btn",text:t("dialog.cancel"),attrs:{type:"button"}}),p=i("button",{class:"sn-btn sn-btn-primary",text:e.confirmLabel??t("dialog.confirm"),attrs:{type:"button"}});h.addEventListener("click",()=>r(null)),p.addEventListener("click",()=>r(l.value.trim())),l.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),r(l.value.trim()))}),c.append(h,p),m(a.body,[d,c]),requestAnimationFrame(()=>{l.focus(),l.select()})})}function At(o,t,e){return new Promise(s=>{let n=!1,r=b=>{n||(n=!0,a.close(),s(b))},a=o.open({title:e.title,className:"sn-modal-small",onClose:()=>r(null)}),l=i("input",{class:"sn-input",attrs:{type:"text",value:e.value??"",placeholder:e.label??""}}),d=e.initialColor??B[0],c=i("div",{class:"sn-swatches"});for(let b of B){let x=i("button",{class:`sn-swatch sn-color-${b}${b===d?" is-active":""}`,attrs:{type:"button","aria-label":b}});x.addEventListener("click",()=>{d=b;for(let k of Array.from(c.children))k.classList.remove("is-active");x.classList.add("is-active")}),c.append(x)}let h=i("div",{class:"sn-modal-actions"}),p=i("button",{class:"sn-btn",text:t("dialog.cancel"),attrs:{type:"button"}}),u=i("button",{class:"sn-btn sn-btn-primary",text:e.confirmLabel??t("dialog.confirm"),attrs:{type:"button"}}),g=()=>{let b=l.value.trim();if(!b){l.focus();return}r({name:b,color:d})};p.addEventListener("click",()=>r(null)),u.addEventListener("click",g),l.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),g())}),h.append(p,u),m(a.body,[i("label",{class:"sn-field"},[l]),c,h]),requestAnimationFrame(()=>l.focus())})}function J(o,t,e,s){return new Promise(n=>{let r=!1,a=p=>{r||(r=!0,l.close(),n(p))},l=o.open({className:"sn-modal-small",onClose:()=>a(!1)}),d=i("div",{class:"sn-modal-actions"}),c=i("button",{class:"sn-btn",text:t("dialog.cancel"),attrs:{type:"button"}}),h=i("button",{class:"sn-btn sn-btn-danger",text:s??t("dialog.delete"),attrs:{type:"button"}});c.addEventListener("click",()=>a(!1)),h.addEventListener("click",()=>a(!0)),d.append(c,h),m(l.body,[i("p",{class:"sn-dialog-text",text:e}),d])})}function pe(o=".json,.md,.txt,.markdown"){return new Promise(t=>{let e=i("input",{class:"sn-hidden-input",attrs:{type:"file",accept:o}}),s=()=>{setTimeout(()=>{n||(!e.files||e.files.length===0)&&r(null)},600)},n=!1,r=a=>{n||(n=!0,e.remove(),window.removeEventListener("focus",s),t(a))};e.addEventListener("change",()=>{let a=e.files?.[0];if(!a){r(null);return}a.text().then(l=>r({name:a.name,text:l})).catch(()=>r(null))}),window.addEventListener("focus",s),document.body.append(e),e.click()})}function pt(o,t,e,s){let n=new Blob([t],{type:`${e};charset=utf-8`}),r=URL.createObjectURL(n),a=i("a",{attrs:{href:r,download:o}});document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(r),1500),s?.()}var ht=class{host;current=null;onPointerDown=t=>{if(!this.current)return;let e=t.target;e instanceof Node&&this.current.element.contains(e)||this.close()};onKey=t=>{t.key==="Escape"&&this.close()};onScroll=()=>this.close();onResize=()=>this.close();constructor(t){this.host=t,window.addEventListener("pointerdown",this.onPointerDown,!0),window.addEventListener("keydown",this.onKey,!0),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)}open(t,e){this.close();let s=i("div",{class:"sn-menu",attrs:{role:"menu"}});for(let c of e){if(c==="divider"){s.append(i("div",{class:"sn-menu-divider"}));continue}let h=i("button",{class:`sn-menu-item${c.danger?" is-danger":""}${c.disabled?" is-disabled":""}`,attrs:{type:"button",role:"menuitem",disabled:c.disabled??!1}},[c.icon?y(f[c.icon],15):i("span",{class:"sn-menu-icon-space"}),i("span",{class:"sn-menu-label",text:c.label}),c.hint?i("span",{class:"sn-menu-hint",text:c.hint}):null,c.checked?y(f.check,14):null]);h.addEventListener("click",()=>{c.disabled||(this.close(),c.onSelect())}),s.append(h)}this.host.append(s);let n=t.getBoundingClientRect(),r=this.host.getBoundingClientRect(),a=210,l=n.right-r.left-a;l<8&&(l=Math.min(n.left-r.left,r.width-a-8)),s.style.left=`${Math.max(8,l)}px`,s.style.top=`${n.bottom-r.top+6}px`,s.style.width=`${a}px`,requestAnimationFrame(()=>{let c=s.getBoundingClientRect().height,h=r.height-(n.bottom-r.top);c+12>h&&(s.style.top=`${Math.max(6,n.top-r.top-c-6)}px`)});let d={element:s,close:()=>{s.remove(),this.current===d&&(this.current=null)}};return this.current=d,d}close(){this.current?.close(),this.current=null}dispose(){this.close(),window.removeEventListener("pointerdown",this.onPointerDown,!0),window.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize)}};var I="<br>";function H(o,t){return vt(o)&&o.name.startsWith("category.")?zt(o.id,t):o.name}function he(o,t){return new Intl.DateTimeFormat(t==="zh"?"zh-CN":"en-US",{month:"short",day:"numeric"}).format(o)}function ue(o,t){let e=new It(o,t);return e.init(),{dispose:()=>e.dispose(),openNote:s=>e.openNoteById(s),flush:()=>e.store.flush()}}var It=class{store;host;root;unsubscribers=[];t;lang;project=null;view="browse";filter="all";activeNoteId=null;query="";searchOpen=!1;taskFilter="all";editor=null;titleEl=null;metaEl=null;footerStatusEl=null;footerProgressEl=null;slashEl=null;slashIndex=0;slashEntries=[];modal;menus;toast;disposed=!1;ui;constructor(t,e){this.root=t,this.host=e,this.lang=e.language??et(),this.t=st(this.lang),this.store=new X({adapter:e.storage,language:this.lang})}async init(){let{recovered:t}=await this.store.load();this.lang=this.store.db.settings.language,this.t=st(this.lang),this.project=this.host.project?.()??null,this.migrateTaskIds(),this.build(),this.unsubscribers.push(this.store.subscribe(()=>this.render()),this.store.onStatus(s=>this.syncStatus(s)),()=>this.modal.dispose(),()=>this.menus.dispose()),this.unsubscribers.push(this.host.onProjectChange?.(()=>{this.project=this.host.project?.()??null,this.render()})??(()=>{})),this.unsubscribers.push(()=>this.toast.dispose()),t&&this.toast.show(this.t("toast.imported"));let e=this.store.db.settings.lastNoteId?this.store.getNote(this.store.db.settings.lastNoteId):void 0;e&&e.deletedAt===null?this.openNote(e.id):this.render()}migrateTaskIds(){for(let t of this.store.db.notes){if(t.deletedAt!==null||!/data-checked/.test(t.body))continue;let e=Et(t.body);e.changed&&this.store.updateNote(t.id,{body:e.html})}this.store.getStatus().status==="saving"&&this.store.flush()}build(){let t=i("div",{class:"sn-app",attrs:{"data-sn":"app"}}),e=i("header",{class:"sn-header"}),s=i("div",{class:"sn-brand"},[y(f.logo,19),i("span",{class:"sn-brand-name",text:this.t("app.name")})]),n=i("div",{class:"sn-header-actions"}),r=this.iconButton(f.plus,this.t("header.newNote"),"new"),a=this.iconButton(f.search,this.t("header.search"),"search"),l=this.iconButton(f.more,this.t("header.menu"),"menu"),d=this.iconButton(f.settings,this.t("header.settings"),"settings");m(n,[r,a,l,d]),m(e,[s,n]);let c=i("div",{class:"sn-tabs",attrs:{role:"tablist"}}),h=i("button",{class:"sn-tab is-active",attrs:{type:"button",role:"tab","data-act":"tab-notes"},html:`<span>${V(this.t("view.notes"))}</span>`}),p=i("span",{class:"sn-tab-badge",text:"0"}),u=i("button",{class:"sn-tab",attrs:{type:"button",role:"tab","data-act":"tab-tasks"}});m(u,[i("span",{text:this.t("view.tasks")}),p]),m(c,[h,u]);let g=i("div",{class:"sn-searchbar is-hidden"}),b=i("input",{class:"sn-search-input",attrs:{type:"search",placeholder:this.t("search.placeholder"),"aria-label":this.t("header.search")}}),x=this.iconButton(f.x,this.t("search.clear"),"clear-search");m(g,[y(f.search,15),b,x]);let k=i("main",{class:"sn-main"}),w=i("div",{class:"sn-layer"});m(t,[e,c,g,k,w]),this.root.replaceChildren(t),this.root.classList.add("sn-root"),this.ui={app:t,tasksBadge:p,notesTab:h,tasksTab:u,searchWrap:g,searchInput:b,main:k,layer:w,newBtn:r,searchBtn:a,settingsBtn:d,menuBtn:l},this.modal=new ct(w),this.menus=new ht(w),this.toast=Ke(t),t.addEventListener("click",N=>this.onClick(N)),t.addEventListener("keydown",N=>this.onKeydown(N)),b.addEventListener("input",()=>{this.query=b.value,this.view!=="browse"&&(this.view="browse"),this.render()}),b.addEventListener("keydown",N=>{N.key==="Escape"&&(N.stopPropagation(),this.closeSearch())}),this.updateChrome()}iconButton(t,e,s,n=""){let r=i("button",{class:`sn-icon-btn ${n}`.trim(),title:e,attrs:{type:"button","aria-label":e,"data-act":s}});return r.append(y(t,17)),r}updateChrome(){this.ui.notesTab.classList.toggle("is-active",this.view!=="tasks"&&this.view!=="trash"),this.ui.tasksTab.classList.toggle("is-active",this.view==="tasks");let t=F(this.store.db).filter(e=>!e.checked).length;this.ui.tasksBadge.textContent=String(t),this.ui.tasksBadge.classList.toggle("is-zero",t===0),this.ui.searchWrap.classList.toggle("is-hidden",!this.searchOpen),this.ui.searchInput.value!==this.query&&(this.ui.searchInput.value=this.query),this.ui.notesTab.setAttribute("aria-selected",String(this.view!=="tasks")),this.ui.tasksTab.setAttribute("aria-selected",String(this.view==="tasks")),this.ui.notesTab.querySelector("span").textContent=this.t("view.notes"),this.ui.tasksTab.querySelector("span").textContent=this.t("view.tasks"),this.ui.searchInput.placeholder=this.t("search.placeholder");for(let[e,s]of[[this.ui.newBtn,this.t("header.newNote")],[this.ui.searchBtn,this.t("header.search")],[this.ui.menuBtn,this.t("header.menu")],[this.ui.settingsBtn,this.t("header.settings")]])e.title=s,e.setAttribute("aria-label",s)}syncStatus(t){if(!this.footerStatusEl)return;let e=t??this.store.getStatus().status,s={idle:this.t("note.saved"),saving:this.t("note.saving"),saved:this.t("note.saved"),error:this.t("note.saveFailed")};this.footerStatusEl.dataset.status=e,this.footerStatusEl.textContent=s[e],this.footerStatusEl.title=e==="saved"?`${this.t("note.lastSaved")}: ${mt(this.store.getStatus().at,this.lang)}`:""}render(){if(!this.disposed){if(this.updateChrome(),this.view==="note"&&this.activeNoteId){let t=this.store.getNote(this.activeNoteId);if(t&&t.deletedAt===null){this.editor&&this.titleEl?this.syncDetail(t):this.renderDetail(t);return}this.view="browse",this.activeNoteId=null}this.teardownEditor(),this.view==="tasks"?this.renderTasks():this.view==="trash"?this.renderTrash():this.renderBrowse()}}renderBrowse(){let t=this.store.db,s=[this.buildNav()],n=this.searchOpen&&this.query.trim().length>0;n||s.push(this.buildQuickRow()),s.push(this.buildNoteList(n)),m(this.ui.main,s)}buildNav(){let t=i("nav",{class:"sn-nav",attrs:{"aria-label":this.t("nav.categories")}}),e=(r,a,l,d)=>{let c=i("button",{class:`sn-chip${this.filter===a&&this.view==="browse"?" is-active":""}${d?` ${d}`:""}`,attrs:{type:"button","data-act":"filter","data-filter":a}});return l&&c.append(i("span",{class:`sn-dot sn-color-${l}`})),c.append(i("span",{text:r})),c};t.append(e(this.t("nav.allNotes"),"all")),t.append(e(this.t("nav.pinned"),"pinned",void 0,"sn-chip-icon")),this.project&&(t.append(e(this.t("nav.project"),"project",void 0,"sn-chip-icon")),t.append(e(this.t("nav.global"),"global",void 0,"sn-chip-icon")));for(let r of this.sortedCategories())t.append(e(H(r,this.t),r.id,r.color));let s=i("button",{class:"sn-chip sn-chip-ghost",title:this.t("nav.addCategory"),attrs:{type:"button","data-act":"manage-categories"}});s.append(y(f.plus,13)),t.append(s);let n=i("button",{class:`sn-chip sn-chip-trash${this.view==="trash"?" is-active":""}`,attrs:{type:"button","data-act":"trash"}});return m(n,[y(f.trash,13),i("span",{text:this.t("nav.trash")})]),t.append(n),t}buildQuickRow(){let t=i("div",{class:"sn-quick"}),e=i("input",{class:"sn-quick-input",attrs:{type:"text",placeholder:this.t("notes.quickPlaceholder"),"aria-label":this.t("notes.quickPlaceholder")}});e.addEventListener("keydown",n=>{if(n.key!=="Enter"||n.isComposing)return;let r=e.value.trim();if(!r)return;e.value="";let a=this.store.createNote({body:R(r),categoryId:this.defaultCategoryId(),project:this.projectForNewNote()});this.openNote(a.id)});let s=this.iconButton(f.plus,this.t("header.newNote"),"quick-submit");return s.addEventListener("click",()=>{e.value.trim()&&e.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:!0}))}),m(t,[y(f.plus,15),e,s]),t}buildNoteList(t){let e=i("section",{class:"sn-list",attrs:{"aria-live":"polite"}}),s=this.store.db;if(t){let l=Xt(s,this.query);if(l.length===0)return this.emptyState(f.search,this.t("search.empty"));for(let d of l)e.append(this.noteCard(d.note,d.snippet));return e}let n=this.visibleNotes(),r=n.filter(l=>l.pinned),a=n.filter(l=>!l.pinned);return n.length===0?this.emptyState(f.notebook,this.t("notes.empty.title"),this.t("notes.empty.body"),!0):(r.length>0&&(e.append(i("div",{class:"sn-group-label",text:this.t("notes.pinnedGroup")})),r.forEach(l=>e.append(this.noteCard(l)))),a.length>0&&r.length>0&&e.append(i("div",{class:"sn-group-label",text:this.t("notes.othersGroup")})),a.forEach(l=>e.append(this.noteCard(l))),this.bindDragReorder(e,n),e)}visibleNotes(){let t=this.store.db,e=this.project?.name??null;return t.notes.filter(s=>{if(s.deletedAt!==null)return!1;switch(this.filter){case"all":return!0;case"pinned":return s.pinned;case"project":return e!==null&&s.project===e;case"global":return s.project===null;default:return s.categoryId===this.filter}}).sort((s,n)=>s.pinned!==n.pinned?s.pinned?-1:1:s.order!==n.order?s.order-n.order:n.updatedAt-s.updatedAt)}noteCard(t,e){let s=this.store.db,n=s.categories.find(u=>u.id===t.categoryId),r=oe(t),a=e??C(t.body,110),l=i("article",{class:`sn-card${t.pinned?" is-pinned":""}${this.activeNoteId===t.id?" is-active":""}`,attrs:{"data-act":"open-note","data-id":t.id,draggable:"true",tabindex:"0",role:"button"}}),d=i("div",{class:"sn-card-top"},[i("span",{class:`sn-dot sn-color-${n?.color??"slate"}`}),i("span",{class:"sn-card-cat",text:n?H(n,this.t):""}),i("span",{class:"sn-card-time",text:mt(t.updatedAt,this.lang)}),(()=>{let u=i("button",{class:"sn-card-more",title:this.t("note.tags"),attrs:{type:"button","data-act":"card-menu","data-id":t.id,"aria-label":this.t("header.menu")}});return u.append(y(f.more,15)),u})()]),c=i("h3",{class:`sn-card-title${t.title.trim()?"":" is-preview"}`,text:t.title.trim()||C(t.body,60)||this.t("notes.untitled")}),h=i("p",{class:"sn-card-snippet",text:a||this.t("notes.noPreview")}),p=i("div",{class:"sn-card-foot"});t.pinned&&p.append(i("span",{class:"sn-card-pill"},[y(f.pin,11),i("span",{text:this.t("nav.pinned")})])),t.project&&t.project!==this.project?.name&&p.append(i("span",{class:"sn-card-pill",text:t.project}));for(let u of t.tagIds.slice(0,3)){let g=s.tags.find(b=>b.id===u);g&&p.append(i("span",{class:`sn-tag-dot sn-color-${g.color}`,title:g.name}))}return r.total>0?p.append(i("span",{class:`sn-card-progress${r.done===r.total?" is-done":""}`,title:this.t("notes.taskProgress")},[y(f.check,11),i("span",{text:`${r.done}/${r.total}`})])):K(t.body)>0&&p.append(i("span",{class:"sn-card-words",text:`${K(t.body)} ${this.t("note.words")}`})),m(l,[d,c,h,p]),l.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),this.openNote(t.id))}),l}emptyState(t,e,s,n=!1){let r=i("div",{class:"sn-empty"},[i("div",{class:"sn-empty-icon"},[y(t,26)]),i("h3",{class:"sn-empty-title",text:e}),s?i("p",{class:"sn-empty-body",text:s}):null]);if(n){let a=i("button",{class:"sn-btn sn-btn-primary sn-empty-cta",text:this.t("notes.empty.cta"),attrs:{type:"button","data-act":"new"}});r.append(a)}return r}openNote(t){let e=this.store.getNote(t);!e||e.deletedAt!==null||(this.query="",this.searchOpen=!1,this.store.db.settings.lastNoteId!==t&&this.store.setLastNote(t),this.view="note",this.activeNoteId=t,this.renderDetail(e),this.updateChrome())}openNoteById(t){this.openNote(t)}renderDetail(t){this.teardownEditor(),this.activeNoteId=t.id;let e=i("div",{class:"sn-detail",attrs:{"data-note":t.id}}),s=i("div",{class:"sn-detail-bar"}),n=this.iconButton(f.back,this.t("header.back"),"back"),r=this.iconButton(t.pinned?f.unpin:f.pin,t.pinned?this.t("note.unpin"):this.t("note.pin"),"pin");r.dataset.pinned=String(t.pinned);let a=this.iconButton(f.more,this.t("header.menu"),"note-menu");m(s,[n,i("span",{class:"sn-detail-spacer"}),r,a]);let l=i("div",{class:"sn-detail-scroll"}),d=i("input",{class:"sn-title",attrs:{type:"text",placeholder:this.t("note.titlePlaceholder"),value:t.title,"aria-label":this.t("note.titlePlaceholder")}});d.addEventListener("input",()=>{this.store.updateNote(t.id,{title:d.value})}),this.titleEl=d;let c=i("div",{class:"sn-meta"});this.metaEl=c;let h=this.buildToolbar(),p=i("div",{class:"sn-editor-wrap"}),u=i("div",{class:"sn-editor",attrs:{"data-placeholder":this.t("note.bodyPlaceholder")}});p.append(u);let g=i("footer",{class:"sn-detail-footer"}),b=i("span",{class:"sn-save-status",attrs:{"data-status":"saved"}});this.footerStatusEl=b;let x=i("span",{class:"sn-footer-progress"});this.footerProgressEl=x;let k=i("span",{class:"sn-footer-words"});m(g,[b,i("span",{class:"sn-footer-spacer"}),x,k]),m(l,[d,c,h,p]),m(e,[s,l,g]),m(this.ui.main,[e]),this.editor=new it(u,{onChange:w=>{let N=Et(w);this.store.updateNote(t.id,{body:N.html}),k.textContent=`${K(w)} ${this.t("note.words")}`},onSlash:w=>this.showSlash(w),onSlashKey:w=>this.onSlashKey(w),onFocusChange:w=>e.classList.toggle("is-editing",w)}),this.editor.setNote(t.body,!0),this.syncDetail(t),this.syncStatus(),k.textContent=`${K(t.body)} ${this.t("note.words")}`,requestAnimationFrame(()=>{this.editor&&document.activeElement!==d&&this.editor.focus()})}syncDetail(t){if(!this.editor)return;if(this.titleEl&&document.activeElement!==this.titleEl&&this.titleEl.value!==t.title&&(this.titleEl.value=t.title),this.editor&&document.activeElement!==this.editor.root&&this.editor.getHtml()!==t.body&&this.editor.setNote(t.body),this.metaEl&&this.paintMeta(t),this.footerProgressEl){let s=lt(t.body);this.footerProgressEl.classList.toggle("is-hidden",s.total===0),this.footerProgressEl.textContent=s.total?this.t("tasks.progress",{done:s.done,total:s.total}):"",this.footerProgressEl.dataset.done=String(s.done===s.total&&s.total>0)}let e=this.ui.main.querySelector('[data-act="pin"]');if(e){let s=t.pinned;e.dataset.pinned=String(s),e.title=s?this.t("note.unpin"):this.t("note.pin"),e.setAttribute("aria-label",e.title),m(e,[y(s?f.unpin:f.pin,17)])}this.syncStatus()}paintMeta(t){let e=this.store.db,s=e.categories.find(d=>d.id===t.categoryId),n=this.metaEl;if(!n)return;let r=i("button",{class:"sn-meta-chip",attrs:{type:"button","data-act":"note-category"}});m(r,[i("span",{class:`sn-dot sn-color-${s?.color??"slate"}`}),i("span",{text:s?H(s,this.t):this.t("nav.categories")})]);let a=[r];t.project&&a.push(i("span",{class:"sn-meta-chip is-muted",title:`${this.t("note.project")}: ${t.project}`},[y(f.folder,12),i("span",{text:t.project})]));for(let d of t.tagIds){let c=e.tags.find(u=>u.id===d);if(!c)continue;let h=i("span",{class:"sn-tag"},[i("span",{class:`sn-tag-dot sn-color-${c.color}`}),i("span",{text:c.name})]),p=i("button",{class:"sn-tag-remove",title:this.t("dialog.delete"),attrs:{type:"button","data-act":"remove-tag","data-tag":c.id}});p.append(y(f.x,10)),h.append(p),a.push(h)}let l=i("button",{class:"sn-meta-chip is-ghost",attrs:{type:"button","data-act":"add-tag"}});m(l,[y(f.plus,12),i("span",{text:this.t("note.addTag")})]),a.push(l),a.push(i("span",{class:"sn-meta-date",title:gt(t.createdAt,this.lang),text:he(t.createdAt,this.lang)})),m(n,a)}buildToolbar(){let t=i("div",{class:"sn-toolbar",attrs:{role:"toolbar","aria-label":this.t("editing.hint")}}),e=(s,n=!0)=>{for(let[r,a,l,d]of s){let c=i("button",{class:"sn-tool-btn",title:a,attrs:{type:"button","data-act":l,...d?{"data-cmd":d}:{},"aria-label":a,tabindex:"-1"}});c.append(y(f[r],16)),t.append(c)}n&&t.append(i("span",{class:"sn-tool-sep"}))};return e([["bold",this.t("toolbar.bold"),"format","bold"],["italic",this.t("toolbar.italic"),"format","italic"],["underline",this.t("toolbar.underline"),"format","underline"],["strike",this.t("toolbar.strike"),"format","strike"],["highlight",this.t("toolbar.highlight"),"highlight"]]),e([["h1",this.t("toolbar.h1"),"format","h1"],["h2",this.t("toolbar.h2"),"format","h2"],["h3",this.t("toolbar.h3"),"format","h3"]]),e([["bullet",this.t("toolbar.bullet"),"format","bullet"],["numbered",this.t("toolbar.numbered"),"format","numbered"],["checklist",this.t("toolbar.checklist"),"checklist"],["quote",this.t("toolbar.quote"),"format","quote"]]),e([["code",this.t("toolbar.code"),"toggle-code"],["link",this.t("toolbar.link"),"link"],["divider",this.t("toolbar.divider"),"divider"]]),e([["undo",this.t("toolbar.undo"),"undo"],["redo",this.t("toolbar.redo"),"redo"]],!1),t.addEventListener("mousedown",s=>s.preventDefault()),t}renderTasks(){let t=this.store.db,e=F(t),s=e.filter(b=>!b.checked),n=e.length-s.length,r=se(ee(e,this.taskFilter,this.store.db.settings.showCompleted)),a=i("div",{class:"sn-tasks"}),l=i("div",{class:"sn-tasks-head"}),d=i("div",{class:"sn-progress-bar"},[i("span",{class:"sn-progress-fill",attrs:{style:`width:${e.length?Math.round(n/e.length*100):0}%`}})]),c=i("button",{class:"sn-btn sn-btn-ghost sn-send-tasks",title:this.t("tasks.sendUnfinished"),attrs:{type:"button","data-act":"send-tasks"}});m(c,[y(f.sparkle,14),i("span",{text:this.t("tasks.sendUnfinished")})]),m(l,[i("div",{class:"sn-tasks-title-row"},[i("h2",{class:"sn-tasks-title",text:this.t("tasks.title")}),i("span",{class:"sn-tasks-count",text:this.t("tasks.progress",{done:n,total:e.length})}),c]),d]);let h=i("div",{class:"sn-filters",attrs:{role:"group"}}),p=[["all","tasks.filter.all"],["open","tasks.filter.open"],["done","tasks.filter.done"],["today","tasks.filter.today"],["overdue","tasks.filter.overdue"]];for(let[b,x]of p){let k=i("button",{class:`sn-filter${this.taskFilter===b?" is-active":""}`,text:this.t(x),attrs:{type:"button","data-act":"task-filter","data-filter":b}});h.append(k)}let u=i("button",{class:"sn-filter sn-filter-toggle",attrs:{type:"button","data-act":"toggle-completed","aria-pressed":String(this.store.db.settings.showCompleted)}});m(u,[y(this.store.db.settings.showCompleted?f.check:f.x,13),i("span",{text:this.store.db.settings.showCompleted?this.t("tasks.hideCompleted"):this.t("tasks.showCompleted")})]),h.append(u);let g=i("div",{class:"sn-task-list"});if(r.length===0)g.append(this.emptyState(f.task,this.t("tasks.empty"),this.t("tasks.empty.body")));else{let b=new Map;for(let x of r){let k=b.get(x.noteId);k?k.push(x):b.set(x.noteId,[x])}for(let[x,k]of b){let w=this.store.getNote(x);if(!w)continue;let N=t.categories.find(O=>O.id===w.categoryId),L=lt(w.body),D=i("section",{class:"sn-task-group"}),_=i("button",{class:"sn-task-group-head",attrs:{type:"button","data-act":"open-note","data-id":x}});m(_,[i("span",{class:`sn-dot sn-color-${N?.color??"slate"}`}),i("span",{class:"sn-task-group-title",text:w.title.trim()||C(w.body,40)||this.t("notes.untitled")}),i("span",{class:"sn-task-group-count",text:`${L.done}/${L.total}`})]),D.append(_);for(let O of k)D.append(this.taskRow(O));g.append(D)}}m(a,[l,h,g]),m(this.ui.main,[a])}taskRow(t){let e=i("div",{class:`sn-task${t.checked?" is-done":""}${t.due!==null&&!t.checked&&t.due<Ue()?" is-overdue":""}`,attrs:{"data-task":t.id,"data-note":t.noteId}}),s=i("button",{class:"sn-task-check",attrs:{type:"button","data-act":"toggle-task","data-task":t.id,"data-note":t.noteId,"aria-pressed":String(t.checked)}});s.append(y(f.check,12));let n=i("button",{class:"sn-task-text",attrs:{type:"button","data-act":"open-task-note","data-id":t.noteId,title:this.t("tasks.openNote")}});n.append(i("span",{text:t.text||this.t("notes.untitled")}));let r=i("div",{class:"sn-task-badges"});if(t.dueRaw){let l=i("span",{class:"sn-badge sn-badge-date",text:ce(t.dueRaw,this.lang),attrs:{title:t.dueRaw}});r.append(l)}t.priority&&r.append(i("span",{class:`sn-badge sn-priority sn-priority-${t.priority}`,title:this.t(`tasks.priority.${t.priority}`)},[y(f.flag,11)])),t.depth>0&&r.append(i("span",{class:"sn-badge sn-badge-sub",text:`\u21B3${t.depth}`}));let a=i("button",{class:"sn-task-more",attrs:{type:"button","data-act":"task-menu","data-task":t.id,"data-note":t.noteId,"aria-label":this.t("header.menu")}});return a.append(y(f.more,15)),m(e,[s,n,r,a]),e}renderTrash(){let t=this.store.db.notes.filter(n=>n.deletedAt!==null).sort((n,r)=>(r.deletedAt??0)-(n.deletedAt??0)),e=i("div",{class:"sn-trash"}),s=i("div",{class:"sn-trash-head"},[i("div",{class:"sn-trash-titles"},[i("h2",{class:"sn-tasks-title",text:this.t("nav.trash")}),i("span",{class:"sn-tasks-count",text:String(t.length)})]),t.length?(()=>{let n=i("button",{class:"sn-btn sn-btn-ghost sn-danger-text",attrs:{type:"button","data-act":"empty-trash"}});return m(n,[y(f.trash,13),i("span",{text:this.t("trash.emptyTrash")})]),n})():null]);if(e.append(s),t.length===0)e.append(this.emptyState(f.trash,this.t("trash.empty")));else for(let n of t){let r=this.store.db.categories.find(u=>u.id===n.categoryId),a=i("article",{class:"sn-card sn-card-trash"}),l=i("div",{class:"sn-card-top"},[i("span",{class:`sn-dot sn-color-${r?.color??"slate"}`}),i("span",{class:"sn-card-cat",text:r?H(r,this.t):""}),i("span",{class:"sn-card-time",text:n.deletedAt?he(n.deletedAt,this.lang):""})]),d=i("h3",{class:"sn-card-title",text:n.title.trim()||C(n.body,60)||this.t("notes.untitled")}),c=i("div",{class:"sn-trash-actions"}),h=i("button",{class:"sn-btn sn-btn-small",attrs:{type:"button","data-act":"restore","data-id":n.id}});m(h,[y(f.restore,12),i("span",{text:this.t("note.restore")})]);let p=i("button",{class:"sn-btn sn-btn-small sn-danger-text",attrs:{type:"button","data-act":"delete-forever","data-id":n.id}});m(p,[y(f.trash,12),i("span",{text:this.t("note.deleteForever")})]),m(c,[h,p]),m(a,[l,d,c]),e.append(a)}m(this.ui.main,[e])}onClick(t){let s=(t.target instanceof Element?t.target:null)?.closest("[data-act]");if(!s)return;let n=s.dataset.act;if(n==="open-note"){t.preventDefault(),this.openNote(s.dataset.id??"");return}if(n==="card-menu"){t.preventDefault(),t.stopPropagation();let r=s.dataset.id??"",a=this.store.getNote(r);a&&this.menus.open(s,this.noteMenuItems(a));return}switch(n){case"new":this.createNote();break;case"quick-submit":break;case"search":this.searchOpen=!this.searchOpen,this.searchOpen?(this.updateChrome(),requestAnimationFrame(()=>this.ui.searchInput.focus())):this.closeSearch();break;case"clear-search":this.closeSearch();break;case"settings":this.openSettings();break;case"menu":this.menus.open(s,this.headerMenuItems());break;case"tab-notes":this.leaveNote(),this.render();break;case"tab-tasks":this.leaveNote(),this.view="tasks",this.render();break;case"filter":this.filter=s.dataset.filter??"all",this.view="browse",this.render();break;case"trash":this.leaveNote(),this.view="trash",this.render();break;case"manage-categories":this.openCategoryManager();break;case"back":this.leaveNote(),this.render();break;case"pin":{if(!this.activeNoteId)break;this.store.togglePin(this.activeNoteId);break}case"note-menu":{let r=this.activeNoteId?this.store.getNote(this.activeNoteId):void 0;r&&this.menus.open(s,this.noteMenuItems(r));break}case"note-category":{let r=this.activeNoteId?this.store.getNote(this.activeNoteId):void 0;r&&this.menus.open(s,this.categoryMenuItems(r));break}case"add-tag":this.addTag();break;case"remove-tag":if(this.activeNoteId&&s.dataset.tag){let r=this.store.getNote(this.activeNoteId);r&&this.store.updateNote(r.id,{tagIds:r.tagIds.filter(a=>a!==s.dataset.tag)})}break;case"format":{let r=s.dataset.cmd;r&&this.editor&&this.editor.format(r);break}case"highlight":this.editor?.toggleHighlight();break;case"toggle-code":this.editor?.toggleCode();break;case"checklist":this.editor?.checklist();break;case"divider":this.editor?.divider();break;case"undo":this.editor?.undo();break;case"redo":this.editor?.redo();break;case"link":this.insertLink();break;case"slash":this.runSlash(s.dataset.slash??"");break;case"task-filter":this.taskFilter=s.dataset.filter??"all",this.render();break;case"toggle-completed":this.store.patchSettings({showCompleted:!this.store.db.settings.showCompleted});break;case"toggle-task":{let r=s.dataset.note??"",a=s.dataset.task??"",l=this.store.getNote(r);if(!l)break;let d=F(this.store.db).find(c=>c.id===a&&c.noteId===r);if(!d)break;this.store.updateNote(r,{body:dt(l,a,{checked:!d.checked})});break}case"open-task-note":this.openNote(s.dataset.id??"");break;case"task-menu":{let r=s.dataset.note??"",a=s.dataset.task??"",l=F(this.store.db).find(d=>d.id===a&&d.noteId===r);l&&this.menus.open(s,this.taskMenuItems(l));break}case"send-tasks":this.sendUnfinishedTasks();break;case"restore":this.store.restoreNote(s.dataset.id??""),this.toast.show(this.t("toast.noteRestored"));break;case"delete-forever":this.deleteForever(s.dataset.id??"");break;case"empty-trash":this.emptyTrash();break;default:break}}onKeydown(t){let e=t.metaKey||t.ctrlKey;if(e&&t.key.toLowerCase()==="n"){t.preventDefault(),this.createNote();return}if(e&&t.key.toLowerCase()==="f"){t.preventDefault(),this.searchOpen=!0,this.updateChrome(),this.ui.searchInput.focus();return}if(e&&t.key.toLowerCase()==="s"){t.preventDefault(),this.store.flush();return}t.key==="Escape"&&this.searchOpen&&!this.slashEl&&this.closeSearch()}leaveNote(){this.view==="note"&&(this.activeNoteId=null,this.teardownEditor()),this.view!=="trash"&&(this.view="browse")}teardownEditor(){this.editor=null,this.titleEl=null,this.metaEl=null,this.footerStatusEl=null,this.footerProgressEl=null,this.hideSlash()}closeSearch(){this.searchOpen=!1,this.query="",this.ui.searchInput.value="",this.updateChrome(),this.view==="browse"&&this.render()}createNote(t={}){let e=this.store.createNote({categoryId:this.defaultCategoryId(),project:this.projectForNewNote(),...t});this.openNote(e.id),this.toast.show(this.t("toast.noteCreated"))}defaultCategoryId(){return this.filter!=="all"&&this.filter!=="pinned"&&this.filter!=="project"&&this.filter!=="global"&&this.filter!=="trash"&&this.store.db.categories.some(t=>t.id===this.filter)?this.filter:this.store.db.settings.defaultCategoryId}projectForNewNote(){return this.filter==="global"?null:this.project?.name??null}sortedCategories(){return[...this.store.db.categories].sort((t,e)=>t.order-e.order)}noteMenuItems(t){let e=[{label:t.pinned?this.t("note.unpin"):this.t("note.pin"),icon:t.pinned?"unpin":"pin",onSelect:()=>this.store.togglePin(t.id)},{label:this.t("note.duplicate"),icon:"copy",onSelect:()=>{let s=this.store.duplicateNote(t.id);s&&(this.toast.show(this.t("toast.noteDuplicated")),this.openNote(s.id))}},{label:this.t("note.moveTo"),icon:"folder",onSelect:()=>this.pickCategory(t)},{label:this.t("note.addTag"),icon:"tag",onSelect:()=>{this.openNote(t.id),this.addTag()}},"divider",{label:this.t("note.copyPrompt"),icon:"send",onSelect:()=>void this.copyNotePrompt(t)},{label:this.t("note.copyMarkdown"),icon:"copy",onSelect:()=>void this.copyNoteMarkdown(t)},{label:this.t("note.exportNote"),icon:"download",onSelect:()=>this.exportNoteFile(t)}];return this.store.db.settings.aiAccess&&e.push({label:this.t("note.sendToChat"),icon:"sparkle",onSelect:()=>void this.sendToChat(Lt(t),{kind:"note",title:t.title})}),this.project&&e.push("divider",{label:t.project===this.project.name?this.t("note.clearProject"):this.t("note.setProject"),icon:"folder",onSelect:()=>this.store.updateNote(t.id,{project:t.project===this.project?.name?null:this.project?.name??null})}),e.push("divider",{label:this.t("note.delete"),icon:"trash",danger:!0,onSelect:()=>this.trashNote(t.id)}),e}headerMenuItems(){return[{label:this.t("header.newNote"),icon:"plus",onSelect:()=>this.createNote()},{label:this.t("notes.quickPlaceholder"),icon:"note",onSelect:()=>void this.newNoteFromClipboard()},"divider",{label:this.t("nav.addCategory"),icon:"folder",onSelect:()=>this.openCategoryManager()},{label:this.t("settings.title"),icon:"settings",onSelect:()=>this.openSettings()}]}categoryMenuItems(t){return this.sortedCategories().map(e=>({label:H(e,this.t),icon:"folder",checked:t.categoryId===e.id,onSelect:()=>this.store.moveNote(t.id,e.id)}))}taskMenuItems(t){return[{label:this.t("tasks.setDue"),icon:"calendar",hint:t.dueRaw??this.t("tasks.noDue"),onSelect:()=>void this.pickDue(t)},{label:this.t("tasks.setPriority"),icon:"flag",hint:t.priority?this.t(`tasks.priority.${t.priority}`):this.t("tasks.priority.none"),onSelect:()=>this.pickPriority(t)},"divider",{label:this.t("tasks.openNote"),icon:"note",onSelect:()=>this.openNote(t.noteId)}]}pickCategory(t){let e=this.ui.main.querySelector('[data-act="note-menu"]')??this.ui.main;this.menus.open(e,this.categoryMenuItems(t))}pickPriority(t){let e=this.ui.main.querySelector(`[data-act="task-menu"][data-task="${CSS.escape(t.id)}"]`)??this.ui.main;this.menus.open(e,[{label:this.t("tasks.priority.high"),checked:t.priority==="high",onSelect:()=>this.setTaskPriority(t,"high")},{label:this.t("tasks.priority.medium"),checked:t.priority==="medium",onSelect:()=>this.setTaskPriority(t,"medium")},{label:this.t("tasks.priority.low"),checked:t.priority==="low",onSelect:()=>this.setTaskPriority(t,"low")},"divider",{label:this.t("tasks.priority.none"),checked:!t.priority,onSelect:()=>this.setTaskPriority(t,null)}])}setTaskPriority(t,e){let s=this.store.getNote(t.noteId);s&&this.store.updateNote(t.noteId,{body:dt(s,t.id,{priority:e})})}async pickDue(t){let e=this.modal.open({title:this.t("tasks.setDue"),className:"sn-modal-small"}),s=i("input",{class:"sn-input",attrs:{type:"date",value:Ot(t.due??new Date)}}),n=i("button",{class:"sn-btn",text:this.t("tasks.noDue"),attrs:{type:"button"}}),r=i("button",{class:"sn-btn sn-btn-primary",text:this.t("dialog.save"),attrs:{type:"button"}}),a=i("div",{class:"sn-modal-actions"});m(a,[n,i("span",{class:"sn-footer-spacer"}),r]),m(e.body,[i("label",{class:"sn-field"},[s]),a]),n.addEventListener("click",()=>{this.applyDue(t,null),e.close()}),r.addEventListener("click",()=>{this.applyDue(t,s.value||null),e.close()}),requestAnimationFrame(()=>s.focus())}applyDue(t,e){let s=this.store.getNote(t.noteId);s&&this.store.updateNote(t.noteId,{body:dt(s,t.id,{due:e})})}async insertLink(){if(!this.editor)return;let t=window.getSelection()?.toString()??"",e=await Mt(this.modal,this.t,{title:this.t("toolbar.link"),label:this.t("toolbar.linkPrompt"),value:"https://",confirmLabel:this.t("dialog.confirm")});if(!(typeof e!="string"||!e.trim()||e==="https://"))if(t)this.editor.link(e.trim());else{let s=V(e.trim());document.execCommand("insertHTML",!1,`<a href="${V(e.trim())}" target="_blank" rel="noopener noreferrer">${s}</a>&nbsp;`)}}buildSlashEntries(){return[{id:"h1",icon:"h1",label:this.t("slash.heading1"),html:`<h1>${I}</h1>`},{id:"h2",icon:"h2",label:this.t("slash.heading2"),html:`<h2>${I}</h2>`},{id:"h3",icon:"h3",label:this.t("slash.heading3"),html:`<h3>${I}</h3>`},{id:"bullet",icon:"bullet",label:this.t("slash.bulletList"),html:`<ul><li>${I}</li></ul>`},{id:"numbered",icon:"numbered",label:this.t("slash.numberedList"),html:`<ol><li>${I}</li></ol>`},{id:"checklist",icon:"checklist",label:this.t("slash.checklist"),html:`<ul><li data-checked="false" data-task-id="${E("t_")}">${I}</li></ul>`},{id:"quote",icon:"quote",label:this.t("slash.quote"),html:`<blockquote>${I}</blockquote>`},{id:"code",icon:"code",label:this.t("slash.codeBlock"),html:`<pre>${I}</pre>`},{id:"divider",icon:"divider",label:this.t("slash.divider"),html:"<hr>"},{id:"link",icon:"link",label:this.t("slash.link"),run:()=>void this.insertLink()}]}showSlash(t){if(!t){this.hideSlash();return}this.slashEntries=this.buildSlashEntries();let e=t.query.trim().toLowerCase(),s=this.slashEntries.filter(a=>!e||a.label.toLowerCase().includes(e)||a.id.includes(e));if(this.slashEntries=s,this.slashIndex=0,!this.slashEl){let a=i("div",{class:"sn-slash",attrs:{role:"listbox"}});a.addEventListener("mousedown",l=>l.preventDefault()),this.ui.layer.append(a),this.slashEl=a}let n=this.slashEl;if(s.length===0)m(n,[i("div",{class:"sn-slash-title",text:this.t("slash.title")}),i("div",{class:"sn-slash-empty",text:this.t("slash.empty")})]);else{let a=i("div",{class:"sn-slash-list"});s.forEach((l,d)=>{let c=i("button",{class:`sn-slash-item${d===0?" is-active":""}`,attrs:{type:"button","data-act":"slash","data-slash":l.id}});m(c,[y(f[l.icon],15),i("span",{text:l.label})]),a.append(c)}),m(n,[i("div",{class:"sn-slash-title",text:this.t("slash.title")}),a,i("div",{class:"sn-slash-hint",text:this.t("slash.hint")})])}let r=t.rect;n.style.left=`${Math.max(8,Math.min(r.left,window.innerWidth-240))}px`,n.style.top=`${Math.min(r.bottom+6,window.innerHeight-280)}px`}onSlashKey(t){if(!this.slashEl)return!1;let e=Array.from(this.slashEl.querySelectorAll(".sn-slash-item"));if(e.length===0)return!1;if(t==="ArrowDown"||t==="ArrowUp")return this.slashIndex=(this.slashIndex+(t==="ArrowDown"?1:e.length-1))%e.length,e.forEach((s,n)=>s.classList.toggle("is-active",n===this.slashIndex)),e[this.slashIndex]?.scrollIntoView({block:"nearest"}),!0;if(t==="Enter"){let s=this.slashEntries[this.slashIndex];return s&&this.runSlash(s.id),!0}return!1}runSlash(t){let e=this.slashEntries.find(s=>s.id===t);if(this.hideSlash(),!!e){if(e.run){e.run();return}e.html&&(this.editor?.insertSlashCommand(e.html),this.editor?.focus())}}hideSlash(){this.slashEl?.remove(),this.slashEl=null,this.slashEntries=[]}async copyText(t){try{return await navigator.clipboard.writeText(t),!0}catch{let e=i("textarea",{class:"sn-clipboard-fallback"});e.value=t,document.body.append(e),e.select();let s=document.execCommand("copy");return e.remove(),s}}async copyNotePrompt(t){let e=await this.copyText(Lt(t));this.toast.show(e?this.t("toast.copied"):this.t("toast.sendUnavailable"),e?"info":"error")}async copyNoteMarkdown(t){let e=await this.copyText(St(t,this.store.db,this.t));this.toast.show(e?this.t("toast.copied"):this.t("toast.sendUnavailable"),e?"info":"error")}async sendToChat(t,e){if(!this.host.sendToChat){let n=await this.copyText(t);this.toast.show(n?this.t("toast.copied"):this.t("toast.sendUnavailable"),n?"info":"error");return}if(!this.store.db.settings.aiAccess){let n=await this.copyText(t);this.toast.show(n?this.t("toast.copied"):this.t("toast.sendUnavailable"),n?"info":"error");return}let s=await this.host.sendToChat(t,e);s==="sent"?this.toast.show(this.t("toast.sentToChat")):s==="copied"?this.toast.show(this.t("toast.copied")):this.toast.show(this.t("toast.sendUnavailable"),"error")}async sendUnfinishedTasks(){let t=F(this.store.db);if(t.filter(n=>!n.checked).length===0){this.toast.show(this.t("tasks.empty"));return}let e=ne(t,this.lang,this.t("tasks.promptTitle"));if(!this.store.db.settings.aiAccess||!this.host.sendToChat){let n=await this.copyText(e);this.toast.show(n?this.t("toast.taskPromptCopied"):this.t("toast.sendUnavailable"),n?"info":"error");return}let s=await this.host.sendToChat(e,{kind:"tasks",title:this.t("tasks.promptTitle")});s==="sent"?this.toast.show(this.t("toast.sentToChat")):s==="copied"?this.toast.show(this.t("toast.taskPromptCopied")):this.toast.show(this.t("toast.sendUnavailable"),"error")}async newNoteFromClipboard(){let t="";try{t=await navigator.clipboard.readText()}catch{t=""}if(!t.trim()&&(t=await this.askPastedText(),!t.trim()))return;let e=this.store.createNote({title:"",body:z(t.replace(/\r\n/g,`
`)),categoryId:this.defaultCategoryId(),project:this.projectForNewNote()});this.openNote(e.id),this.toast.show(this.t("toast.noteCreated"))}askPastedText(){return new Promise(t=>{let e=this.modal.open({title:this.t("header.newNote"),className:"sn-modal-small",onClose:()=>t("")}),s=i("textarea",{class:"sn-textarea",attrs:{rows:"8",placeholder:this.t("note.bodyPlaceholder")}}),n=i("div",{class:"sn-modal-actions"}),r=i("button",{class:"sn-btn",text:this.t("dialog.cancel"),attrs:{type:"button"}}),a=i("button",{class:"sn-btn sn-btn-primary",text:this.t("dialog.save"),attrs:{type:"button"}});r.addEventListener("click",()=>{e.close(),t("")}),a.addEventListener("click",()=>{e.close(),t(s.value)}),m(n,[r,a]),m(e.body,[s,n]),requestAnimationFrame(()=>s.focus())})}exportNoteFile(t){let e=(t.title||"note").toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)||"note";pt(`${e}.json`,ae(t),"application/json")}async addTag(){if(!this.activeNoteId)return;let t=this.store.getNote(this.activeNoteId);if(!t)return;let e=await At(this.modal,this.t,{title:this.t("note.newTag"),label:this.t("dialog.tagName"),confirmLabel:this.t("dialog.save")});if(!e)return;let s=this.store.addTag(e.name,e.color);this.store.updateNote(t.id,{tagIds:[...new Set([...t.tagIds,s.id])]})}openCategoryManager(){let t=this.modal.open({title:this.t("nav.categories"),className:"sn-modal-medium"}),e=()=>{let s=i("div",{class:"sn-cat-list"});for(let a of this.sortedCategories()){let l=this.store.db.notes.filter(g=>g.deletedAt===null&&g.categoryId===a.id).length,d=i("div",{class:"sn-cat-row"}),c=i("button",{class:`sn-cat-color sn-color-${a.color}`,title:this.t("dialog.color"),attrs:{type:"button"}});c.addEventListener("click",g=>{this.menus.open(c,B.map(b=>({label:b,checked:b===a.color,onSelect:()=>{this.store.recolorCategory(a.id,b),e()}}))),g.stopPropagation()});let h=i("button",{class:"sn-cat-name",text:H(a,this.t),attrs:{type:"button"}});h.addEventListener("click",async()=>{let g=await Mt(this.modal,this.t,{title:this.t("dialog.rename"),label:this.t("dialog.categoryName"),value:H(a,this.t),confirmLabel:this.t("dialog.save")});typeof g=="string"&&g.trim()&&(this.store.renameCategory(a.id,g.trim()),e())});let p=i("span",{class:"sn-cat-count",text:String(l)}),u=this.iconButton(f.trash,this.t("dialog.delete"),"cat-delete");u.addEventListener("click",async()=>{await J(this.modal,this.t,this.t("dialog.deleteCategoryBody"),this.t("dialog.delete"))&&(this.store.deleteCategory(a.id),e())}),m(d,[c,h,p]),vt(a)||d.append(u),s.append(d)}m(t.body,[s]);let n=i("button",{class:"sn-btn sn-btn-ghost sn-add-category",attrs:{type:"button"}});m(n,[y(f.plus,13),i("span",{text:this.t("nav.addCategory")})]),n.addEventListener("click",async()=>{let a=await At(this.modal,this.t,{title:this.t("nav.addCategory"),label:this.t("dialog.categoryName"),initialColor:B[this.store.db.categories.length%B.length],confirmLabel:this.t("dialog.save")});a&&(this.store.addCategory(a.name,a.color),e())}),t.body.append(n);let r=i("button",{class:"sn-btn sn-btn-primary sn-modal-done",text:this.t("settings.close"),attrs:{type:"button"}});r.addEventListener("click",()=>t.close()),t.body.append(r)};e()}openSettings(){let t=this.modal.open({title:this.t("settings.title"),className:"sn-modal-medium"}),e=()=>{let s=this.store.db,n=i("div",{class:"sn-settings"}),r=S=>{let A=i("section",{class:"sn-set-section"});return A.append(i("h3",{class:"sn-set-title",text:S})),A},a=r(this.t("settings.language")),l=i("div",{class:"sn-segment"});for(let S of["en","zh"]){let A=i("button",{class:`sn-segment-item${s.settings.language===S?" is-active":""}`,text:this.t(`settings.language.${S}`),attrs:{type:"button"}});A.addEventListener("click",()=>{this.changeLanguage(S),e()}),l.append(A)}a.append(l);let d=r(this.t("settings.showCompleted"));d.append(this.toggleRow(this.t("settings.showCompleted"),s.settings.showCompleted,S=>{this.store.patchSettings({showCompleted:S}),e()}));let c=i("label",{class:"sn-set-row"},[i("span",{text:this.t("settings.defaultCategory")})]),h=i("select",{class:"sn-select"});for(let S of this.sortedCategories()){let A=i("option",{text:H(S,this.t),attrs:{value:S.id}});S.id===s.settings.defaultCategoryId&&A.setAttribute("selected","selected"),h.append(A)}h.addEventListener("change",()=>this.store.patchSettings({defaultCategoryId:h.value})),c.append(h),d.append(c);let p=r(this.t("settings.aiAccess"));p.append(this.toggleRow(this.t("settings.aiAccess"),s.settings.aiAccess,S=>{this.store.patchSettings({aiAccess:S}),e()})),p.append(i("p",{class:"sn-set-hint",text:this.t("settings.aiAccessHint")}));let u=r(this.t("settings.data")),g=i("div",{class:"sn-set-actions"}),b=i("button",{class:"sn-btn sn-btn-small",attrs:{type:"button"}});m(b,[y(f.download,13),i("span",{text:this.t("settings.exportJson")})]),b.addEventListener("click",()=>{pt(`sidenote-${new Date().toISOString().slice(0,10)}.json`,re(s),"application/json"),this.toast.show(this.t("toast.exported"))});let x=i("button",{class:"sn-btn sn-btn-small",attrs:{type:"button"}});m(x,[y(f.download,13),i("span",{text:this.t("settings.exportMarkdown")})]),x.addEventListener("click",()=>{pt(`sidenote-${new Date().toISOString().slice(0,10)}.md`,ie(s,this.t),"text/markdown"),this.toast.show(this.t("toast.exported"))});let k=i("button",{class:"sn-btn sn-btn-small",attrs:{type:"button"}});m(k,[y(f.upload,13),i("span",{text:this.t("settings.import")})]),k.addEventListener("click",()=>void this.importFile(t)),m(g,[b,x,k]),u.append(g,i("p",{class:"sn-set-hint",text:this.t("settings.importHint")}));let w=r(this.t("settings.storage"));w.append(i("p",{class:"sn-set-hint",text:this.t("settings.storageLocal")}));let N=i("div",{class:"sn-set-actions"}),L=i("button",{class:"sn-btn sn-btn-small",attrs:{type:"button"}});m(L,[y(f.archive,13),i("span",{text:this.t("settings.backup")})]),L.addEventListener("click",()=>void this.backupNow());let D=i("button",{class:"sn-btn sn-btn-small",attrs:{type:"button"}});m(D,[y(f.restore,13),i("span",{text:this.t("settings.restore")})]),D.addEventListener("click",()=>void this.restoreBackup()),m(N,[L,D]),w.append(N);let _=r(this.t("settings.about"));_.append(i("p",{class:"sn-set-hint",text:`${this.t("app.name")} ${Q}${this.host.hostLabel?` \xB7 ${this.host.hostLabel}`:""}`}),i("p",{class:"sn-set-hint",text:this.t("settings.aboutText")}));let O=i("div",{class:"sn-set-footer"}),Bt=i("button",{class:"sn-btn sn-btn-primary",text:this.t("settings.close"),attrs:{type:"button"}});Bt.addEventListener("click",()=>t.close()),O.append(Bt),m(n,[a,d,p,u,w,_,O]),m(t.body,[n])};e()}toggleRow(t,e,s){let n=i("div",{class:"sn-set-row"}),r=i("button",{class:`sn-switch${e?" is-on":""}`,attrs:{type:"button",role:"switch","aria-checked":String(e)}});return r.append(i("span",{class:"sn-switch-thumb"})),r.addEventListener("click",()=>s(!e)),n.append(i("span",{text:t}),r),n}changeLanguage(t){this.lang=t,this.t=st(t),Jt(t),this.store.patchSettings({language:t}),this.updateChrome()}async importFile(t){let e=await pe();if(!e)return;let s=le(e.text,e.name);if(s.notes.length===0){this.toast.show(this.t("toast.importFailed"),"error");return}this.store.mutate(n=>{de(n,s)}),this.migrateTaskIds(),await this.store.flush(),this.toast.show(this.t("toast.imported")),t.close(),this.render()}async backupNow(){let t=this.store.adapter;if(!t.writeBackup){this.toast.show(this.t("toast.exported"));return}await t.writeBackup(JSON.stringify(this.store.db)),this.toast.show(this.t("settings.backupDone"))}async restoreBackup(){let t=this.store.adapter,e=t.readBackup?await t.readBackup():null;if(!e){this.toast.show(this.t("settings.noBackup"),"error");return}if(!await J(this.modal,this.t,this.t("settings.restore"),this.t("dialog.confirm")))return;let n=JSON.parse(e),r={...U(this.lang),...n};this.store.replaceDatabase(r),this.migrateTaskIds(),await this.store.flush(),this.toast.show(this.t("settings.restoreDone")),this.render()}trashNote(t){this.store.trashNote(t),this.toast.show(this.t("toast.noteDeleted")),this.view==="note"&&this.activeNoteId===t&&(this.leaveNote(),this.render())}async deleteForever(t){await J(this.modal,this.t,this.t("confirm.deleteForever"),this.t("note.deleteForever"))&&this.store.deleteForever(t)}async emptyTrash(){await J(this.modal,this.t,this.t("trash.emptyConfirm"),this.t("trash.emptyTrash"))&&this.store.emptyTrash()}bindDragReorder(t,e){let s=null,n=()=>Array.from(t.querySelectorAll(".sn-card"));t.addEventListener("dragstart",r=>{let a=r.target?.closest(".sn-card");a&&(s=a,a.classList.add("is-dragging"),r.dataTransfer?.setData("text/plain",a.dataset.id??""),r.dataTransfer&&(r.dataTransfer.effectAllowed="move"))}),t.addEventListener("dragend",()=>{s?.classList.remove("is-dragging"),s=null,n().forEach(r=>r.classList.remove("is-drop-before","is-drop-after"))}),t.addEventListener("dragover",r=>{if(!s)return;r.preventDefault();let a=r.target?.closest(".sn-card");if(n().forEach(c=>c.classList.remove("is-drop-before","is-drop-after")),!a||a===s)return;let l=a.getBoundingClientRect(),d=r.clientY>l.top+l.height/2;a.classList.add(d?"is-drop-after":"is-drop-before")}),t.addEventListener("drop",r=>{if(!s)return;r.preventDefault();let a=r.target?.closest(".sn-card"),l=s.dataset.id;if(s.classList.remove("is-dragging"),s=null,!a||!l||a.dataset.id===l)return;let d=a.classList.contains("is-drop-before");n().forEach(g=>g.classList.remove("is-drop-before","is-drop-after"));let c=e.map(g=>g.id);if(c.indexOf(a.dataset.id??"")===-1)return;let p=c.filter(g=>g!==l),u=p.indexOf(a.dataset.id??"")+(d?0:1);p.splice(u,0,l),this.store.reorderNotes(p)})}dispose(){if(!this.disposed){this.disposed=!0,this.store.flush();for(let t of this.unsubscribers.splice(0))try{t()}catch{}this.hideSlash(),this.modal?.dispose(),this.menus?.dispose(),this.toast?.dispose(),this.root.classList.remove("sn-root"),this.root.replaceChildren()}}};function Ue(){let o=new Date;return new Date(o.getFullYear(),o.getMonth(),o.getDate()).getTime()}function Ke(o){let t=i("div",{class:"sn-toasts",attrs:{role:"status","aria-live":"polite"}});return o.append(t),{show:(e,s="info")=>{let n=i("div",{class:`sn-toast sn-toast-${s}`,text:e});t.append(n),requestAnimationFrame(()=>n.classList.add("is-in")),setTimeout(()=>{n.classList.remove("is-in"),setTimeout(()=>n.remove(),200)},2600)},dispose:()=>t.remove()}}var ge=`/* SideNote \u2014 shared visual design.
 * Hosts provide the surface: DSH injects its own --dsw-alias-* theme tokens,
 * the Codex widget sets data-theme on <html>. Everything else is identical. */

:root {
  --sn-bg: var(--dsw-alias-bg-base, #faf9f7);
  --sn-panel: var(--dsw-alias-bg-layer-1, #ffffff);
  --sn-panel-2: var(--dsw-alias-bg-layer-2, #f4f2ef);
  --sn-text: var(--dsw-alias-label-primary, #232220);
  --sn-text-2: var(--dsw-alias-label-secondary, #6d6a65);
  --sn-text-3: var(--dsw-alias-label-tertiary, #9a9690);
  --sn-border: var(--dsw-alias-border-l1, #e9e5df);
  --sn-border-strong: var(--dsw-alias-border-l2, #d8d3cb);
  --sn-hover: var(--dsw-alias-interactive-bg-hover, rgba(35, 34, 32, 0.055));
  --sn-active: var(--dsw-alias-interactive-bg-active, rgba(35, 34, 32, 0.09));
  --sn-accent: var(--dsw-alias-brand-primary, #3f6f63);
  --sn-accent-soft: color-mix(in srgb, var(--sn-accent) 14%, transparent);
  --sn-danger: #c2564b;
  --sn-shadow: 0 10px 28px rgba(28, 26, 23, 0.12), 0 2px 6px rgba(28, 26, 23, 0.05);
  --sn-r-sm: 6px;
  --sn-r: 10px;
  --sn-r-lg: 14px;
  --sn-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Inter', sans-serif;
  --sn-mono: ui-monospace, 'SF Mono', 'Cascadia Code', Menlo, Consolas, monospace;
  --coral: #e8a99c;
  --amber: #e5c38a;
  --sage: #a9c6ad;
  --sky: #9dbfd9;
  --lilac: #c0b0dc;
  --slate: #b3b4b7;
}

html[data-theme='dark'],
.sn-root[data-theme='dark'] {
  --sn-bg: #1b1a18;
  --sn-panel: #232220;
  --sn-panel-2: #2a2926;
  --sn-text: #ece8e2;
  --sn-text-2: #a9a49c;
  --sn-text-3: #78746d;
  --sn-border: #34322e;
  --sn-border-strong: #45423c;
  --sn-hover: rgba(236, 232, 226, 0.06);
  --sn-active: rgba(236, 232, 226, 0.1);
  --sn-accent: #8fbfae;
  --sn-danger: #e08a80;
  --sn-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3);
  --coral: #c98a7c;
  --amber: #c9a870;
  --sage: #8fae94;
  --sky: #83a6c0;
  --lilac: #a596c1;
  --slate: #8f9094;
}

* {
  box-sizing: border-box;
}

.sn-root,
.sn-root * {
  scrollbar-width: thin;
  scrollbar-color: var(--sn-border-strong) transparent;
}

.sn-root {
  height: 100%;
  min-height: 0;
  font-family: var(--sn-font);
  color: var(--sn-text);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.sn-app {
  position: relative;
  display: grid;
  grid-template-rows: auto auto 1fr;
  height: 100%;
  min-height: 0;
  max-width: 820px;
  margin: 0 auto;
  background: var(--sn-bg);
  border-left: 1px solid var(--sn-border);
  border-right: 1px solid var(--sn-border);
  overflow: hidden;
}

/* header ------------------------------------------------------------------ */

.sn-header {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 10px 10px 6px;
  color: var(--sn-text);
}

.sn-brand {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 2px;
  margin-right: auto;
  font-size: 13.5px;
  font-weight: 650;
  letter-spacing: 0.01em;
  color: var(--sn-text);
}

.sn-brand .sn-icon {
  color: var(--sn-accent);
}

.sn-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  line-height: 0;
}

.sn-icon svg {
  display: block;
}

.sn-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--sn-r-sm);
  background: transparent;
  color: var(--sn-text-2);
  cursor: pointer;
  transition: background 120ms ease, color 120ms ease;
}

.sn-icon-btn:hover {
  background: var(--sn-hover);
  color: var(--sn-text);
}

.sn-icon-btn:focus-visible,
.sn-btn:focus-visible,
.sn-chip:focus-visible,
.sn-card:focus-visible,
.sn-tool-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--sn-accent) 55%, transparent);
  outline-offset: 1px;
}

.sn-icon-btn.is-active {
  color: var(--sn-accent);
  background: var(--sn-accent-soft);
}

/* tabs + search ------------------------------------------------------------ */

.sn-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 0 10px 8px;
  border-bottom: 1px solid var(--sn-border);
}

.sn-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border: 0;
  border-radius: var(--sn-r-sm);
  background: transparent;
  color: var(--sn-text-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 550;
  cursor: pointer;
}

.sn-tab:hover {
  background: var(--sn-hover);
  color: var(--sn-text);
}

.sn-tab.is-active {
  color: var(--sn-text);
  background: var(--sn-panel);
  box-shadow: inset 0 0 0 1px var(--sn-border);
}

.sn-badge {
  min-width: 16px;
  padding: 1px 5px;
  border-radius: 999px;
  background: var(--sn-panel-2);
  color: var(--sn-text-3);
  font-size: 10.5px;
  font-weight: 600;
  text-align: center;
}

.sn-badge:empty {
  display: none;
}

.sn-search {
  display: none;
  align-items: center;
  gap: 6px;
  margin: 8px 10px 0;
  padding: 5px 8px;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r-sm);
  background: var(--sn-panel);
  color: var(--sn-text-3);
}

.sn-search.is-open {
  display: flex;
}

.sn-search input,
.sn-title,
.sn-field input,
.sn-input,
.sn-textarea {
  min-width: 0;
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--sn-text);
  font: inherit;
  outline: none;
}

.sn-search input {
  font-size: 12.5px;
  padding: 2px 0;
}

.sn-search input::placeholder,
.sn-title::placeholder,
.sn-input::placeholder,
.sn-textarea::placeholder {
  color: var(--sn-text-3);
}

/* main surfaces ------------------------------------------------------------ */

.sn-main {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}

.sn-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 9px 10px 6px;
}

.sn-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--sn-text-2);
  font: inherit;
  font-size: 11.5px;
  white-space: nowrap;
  cursor: pointer;
}

.sn-chip:hover {
  background: var(--sn-hover);
  color: var(--sn-text);
}

.sn-chip.is-active {
  border-color: var(--sn-border);
  background: var(--sn-panel);
  color: var(--sn-text);
}

.sn-chip .sn-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.sn-chip-icon {
  font-weight: 550;
}

.sn-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--sn-text-3);
}

.sn-quick {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 2px 10px 8px;
  padding: 6px 9px;
  border: 1px dashed var(--sn-border-strong);
  border-radius: var(--sn-r);
  background: transparent;
  color: var(--sn-text-3);
  transition: border-color 120ms ease, background 120ms ease;
}

.sn-quick:focus-within {
  border-style: solid;
  border-color: color-mix(in srgb, var(--sn-accent) 45%, var(--sn-border));
  background: var(--sn-panel);
}

.sn-quick input {
  min-width: 0;
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--sn-text);
  font: inherit;
  font-size: 12.5px;
  outline: none;
}

.sn-quick input::placeholder {
  color: var(--sn-text-3);
}

.sn-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 10px 14px;
}

.sn-group-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 8px 2px 4px;
  color: var(--sn-text-3);
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  user-select: none;
}

.sn-group-head .sn-group-count {
  margin-left: auto;
  font-weight: 500;
  letter-spacing: 0;
}

.sn-card {
  position: relative;
  display: flex;
  gap: 8px;
  padding: 8px 9px;
  margin-bottom: 4px;
  border: 1px solid transparent;
  border-radius: var(--sn-r);
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease;
}

.sn-card:hover {
  background: var(--sn-hover);
}

.sn-card.is-active {
  border-color: var(--sn-border);
  background: var(--sn-panel);
}

.sn-card.is-dragging {
  opacity: 0.45;
}

.sn-card-main {
  min-width: 0;
  flex: 1;
}

.sn-card-title {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0;
  overflow: hidden;
  color: var(--sn-text);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sn-card-title .sn-pin-mark {
  color: var(--sn-accent);
}

.sn-card-preview {
  display: -webkit-box;
  margin: 2px 0 0;
  overflow: hidden;
  color: var(--sn-text-2);
  font-size: 11.5px;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.sn-card-meta {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 4px;
  color: var(--sn-text-3);
  font-size: 10.5px;
}

.sn-card-meta span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.sn-card-progress {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.sn-card-actions {
  display: flex;
  flex-direction: column;
  gap: 1px;
  opacity: 0;
}

.sn-card:hover .sn-card-actions,
.sn-card:focus-within .sn-card-actions {
  opacity: 1;
}

.sn-card-menu {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--sn-text-3);
  cursor: pointer;
}

.sn-card-menu:hover {
  background: var(--sn-active);
  color: var(--sn-text);
}

.sn-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 34px 18px;
  text-align: center;
}

.sn-empty-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px dashed var(--sn-border-strong);
  border-radius: 12px;
  color: var(--sn-text-3);
}

.sn-empty-title {
  margin: 2px 0 0;
  font-size: 12.5px;
  font-weight: 600;
}

.sn-empty-body {
  max-width: 240px;
  margin: 0;
  color: var(--sn-text-3);
  font-size: 11.5px;
  line-height: 1.5;
}

/* detail ------------------------------------------------------------------ */

.sn-detail {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  background: var(--sn-bg);
}

.sn-detail-bar {
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 7px 9px 4px;
}

.sn-detail-spacer {
  flex: 1;
}

.sn-detail-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 14px 8px;
}

.sn-title {
  margin: 0 0 5px;
  padding: 2px 0;
  font-size: 17px;
  font-weight: 680;
  letter-spacing: -0.01em;
  line-height: 1.35;
}

.sn-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}

.sn-meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: var(--sn-panel-2);
  color: var(--sn-text-2);
  font: inherit;
  font-size: 10.5px;
  cursor: pointer;
}

.sn-meta-chip:hover {
  border-color: var(--sn-border-strong);
  color: var(--sn-text);
}

.sn-meta-add {
  border-style: dashed;
  background: transparent;
  color: var(--sn-text-3);
}

.sn-toolbar {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 1px;
  margin: 2px 0 6px;
  padding: 3px;
  overflow-x: auto;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r);
  background: color-mix(in srgb, var(--sn-panel) 92%, transparent);
  backdrop-filter: blur(6px);
  scrollbar-width: none;
}

.sn-toolbar::-webkit-scrollbar {
  display: none;
}

.sn-tool-btn {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 25px;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--sn-text-2);
  cursor: pointer;
}

.sn-tool-btn:hover {
  background: var(--sn-hover);
  color: var(--sn-text);
}

.sn-tool-sep {
  flex: none;
  width: 1px;
  height: 15px;
  margin: 0 3px;
  background: var(--sn-border);
}

.sn-editor {
  min-height: 180px;
  padding: 2px 0 28px;
  color: var(--sn-text);
  font-size: 13px;
  line-height: 1.62;
  outline: none;
  overflow-wrap: anywhere;
}

.sn-editor:empty::before,
.sn-editor p.is-empty::before {
  content: attr(data-placeholder);
  color: var(--sn-text-3);
  pointer-events: none;
}

.sn-editor h1,
.sn-editor h2,
.sn-editor h3 {
  margin: 14px 0 4px;
  font-weight: 650;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.sn-editor h1 {
  font-size: 19px;
}

.sn-editor h2 {
  font-size: 16px;
}

.sn-editor h3 {
  font-size: 14px;
}

.sn-editor p {
  margin: 0 0 6px;
}

.sn-editor ul,
.sn-editor ol {
  margin: 2px 0 6px;
  padding-left: 1.35em;
}

.sn-editor li {
  margin: 1px 0;
}

.sn-editor li[data-checked] {
  position: relative;
  list-style: none;
  padding-left: 1.5em;
}

.sn-editor li[data-checked]::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.34em;
  width: 12px;
  height: 12px;
  border: 1.4px solid var(--sn-border-strong);
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
}

.sn-editor li[data-checked='true']::before {
  border-color: var(--sn-accent);
  background: var(--sn-accent);
}

.sn-editor li[data-checked='true']::after {
  content: '';
  position: absolute;
  left: 3.5px;
  top: 0.52em;
  width: 6px;
  height: 3px;
  border-bottom: 1.6px solid var(--sn-bg);
  border-left: 1.6px solid var(--sn-bg);
  transform: rotate(-45deg);
}

.sn-editor li[data-checked='true'] > *:not(ul):not(ol) {
  color: var(--sn-text-3);
  text-decoration: line-through;
}

.sn-editor li[data-priority]::after {
  display: none;
}

.sn-editor ul ul,
.sn-editor ol ol,
.sn-editor ul ol,
.sn-editor ol ul {
  margin: 2px 0;
}

.sn-editor blockquote {
  margin: 6px 0;
  padding: 2px 0 2px 10px;
  border-left: 2px solid var(--sn-border-strong);
  color: var(--sn-text-2);
}

.sn-editor pre {
  margin: 6px 0;
  padding: 8px 10px;
  overflow-x: auto;
  border-radius: 8px;
  background: var(--sn-panel-2);
  font-family: var(--sn-mono);
  font-size: 11.5px;
  line-height: 1.55;
}

.sn-editor code {
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--sn-panel-2);
  font-family: var(--sn-mono);
  font-size: 0.92em;
}

.sn-editor pre code {
  padding: 0;
  background: transparent;
}

.sn-editor a {
  color: var(--sn-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.sn-editor span[data-hl],
.sn-editor mark {
  padding: 0 1px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--amber) 45%, transparent);
  color: inherit;
}

.sn-editor hr {
  height: 1px;
  margin: 12px 0;
  border: 0;
  background: var(--sn-border);
}

.sn-editor img {
  max-width: 100%;
  border-radius: 8px;
}

.sn-detail-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-top: 1px solid var(--sn-border);
  color: var(--sn-text-3);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.sn-footer-spacer {
  flex: 1;
}

.sn-save-status::before {
  content: '';
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 4px;
  border-radius: 50%;
  background: var(--sn-text-3);
  vertical-align: 1px;
}

.sn-save-status[data-status='saved']::before {
  background: var(--sage);
}

.sn-save-status[data-status='saving']::before {
  background: var(--amber);
}

.sn-save-status[data-status='error'] {
  color: var(--sn-danger);
}

.sn-save-status[data-status='error']::before {
  background: var(--sn-danger);
}

.sn-footer-progress:empty {
  display: none;
}

/* tasks ------------------------------------------------------------------- */

.sn-tasks {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
}

.sn-tasks-head {
  padding: 12px 12px 8px;
  border-bottom: 1px solid var(--sn-border);
}

.sn-tasks-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sn-tasks-title {
  margin: 0;
  font-size: 14px;
  font-weight: 650;
}

.sn-tasks-count {
  color: var(--sn-text-3);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.sn-send-tasks {
  margin-left: auto;
  padding: 3px 7px;
  font-size: 10.5px;
}

.sn-progress-bar {
  height: 3px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--sn-panel-2);
}

.sn-progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--sn-accent);
  transition: width 220ms ease;
}

.sn-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  padding: 7px 12px;
  border-bottom: 1px solid var(--sn-border);
}

.sn-filter {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 7px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--sn-text-2);
  font: inherit;
  font-size: 10.8px;
  cursor: pointer;
}

.sn-filter:hover {
  background: var(--sn-hover);
}

.sn-filter.is-active {
  border-color: var(--sn-border);
  background: var(--sn-panel);
  color: var(--sn-text);
}

.sn-filter-toggle {
  margin-left: auto;
  color: var(--sn-text-3);
}

.sn-task-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 6px 12px 14px;
}

.sn-task-note {
  margin: 8px 0 3px;
  color: var(--sn-text-3);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.sn-task-row {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 4px 5px;
  border-radius: var(--sn-r-sm);
}

.sn-task-row:hover {
  background: var(--sn-hover);
}

.sn-task-check {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  margin-top: 1px;
  padding: 0;
  border: 1.4px solid var(--sn-border-strong);
  border-radius: 4px;
  background: transparent;
  color: var(--sn-bg);
  cursor: pointer;
}

.sn-task-check[data-checked='true'] {
  border-color: var(--sn-accent);
  background: var(--sn-accent);
}

.sn-task-body {
  min-width: 0;
  flex: 1;
}

.sn-task-text {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--sn-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.45;
  text-align: left;
  cursor: pointer;
  overflow-wrap: anywhere;
}

.sn-task-text.is-done {
  color: var(--sn-text-3);
  text-decoration: line-through;
}

.sn-task-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
}

.sn-task-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 5px;
  border: 1px solid var(--sn-border);
  border-radius: 999px;
  color: var(--sn-text-3);
  font-size: 9.8px;
  line-height: 1.65;
}

.sn-task-badge.is-overdue {
  border-color: color-mix(in srgb, var(--sn-danger) 45%, var(--sn-border));
  color: var(--sn-danger);
}

.sn-prio {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
}

.sn-prio-high {
  color: var(--coral);
}

.sn-prio-medium {
  color: var(--amber);
}

.sn-prio-low {
  color: var(--sky);
}

.sn-task-more {
  opacity: 0;
  margin-top: -1px;
}

.sn-task-row:hover .sn-task-more,
.sn-task-row:focus-within .sn-task-more {
  opacity: 1;
}

/* colors ------------------------------------------------------------------ */

.sn-color-coral { background: var(--coral); }
.sn-color-amber { background: var(--amber); }
.sn-color-sage { background: var(--sage); }
.sn-color-sky { background: var(--sky); }
.sn-color-lilac { background: var(--lilac); }
.sn-color-slate { background: var(--slate); }

.sn-dot.sn-color-coral,
.sn-dot.sn-color-amber,
.sn-dot.sn-color-sage,
.sn-dot.sn-color-sky,
.sn-dot.sn-color-lilac,
.sn-dot.sn-color-slate {
  background: currentColor;
}

.sn-dot.sn-color-coral { color: var(--coral); }
.sn-dot.sn-color-amber { color: var(--amber); }
.sn-dot.sn-color-sage { color: var(--sage); }
.sn-dot.sn-color-sky { color: var(--sky); }
.sn-dot.sn-color-lilac { color: var(--lilac); }
.sn-dot.sn-color-slate { color: var(--slate); }

.sn-cat-color {
  width: 14px;
  height: 14px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
}

/* modal ------------------------------------------------------------------- */

.sn-layer {
  position: absolute;
  inset: 0;
  z-index: 40;
  pointer-events: none;
}

.sn-scrim {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(20, 19, 17, 0.28);
  opacity: 0;
  pointer-events: auto;
  transition: opacity 150ms ease;
}

.sn-scrim.is-in {
  opacity: 1;
}

.sn-modal {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 380px;
  max-height: min(560px, 88%);
  overflow: hidden;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r-lg);
  background: var(--sn-panel);
  box-shadow: var(--sn-shadow);
  transform: translateY(4px) scale(0.99);
  transition: transform 160ms ease;
}

.sn-scrim.is-in .sn-modal {
  transform: none;
}

.sn-modal-small {
  max-width: 330px;
}

.sn-modal-medium {
  max-width: 420px;
}

.sn-modal-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px 6px;
}

.sn-modal-titles {
  min-width: 0;
  flex: 1;
}

.sn-modal-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 650;
}

.sn-modal-subtitle {
  margin: 2px 0 0;
  color: var(--sn-text-3);
  font-size: 11px;
  line-height: 1.4;
}

.sn-modal-body {
  min-height: 0;
  padding: 6px 14px 14px;
  overflow-y: auto;
}

.sn-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  margin-top: 12px;
}

.sn-modal-done {
  margin-top: 10px;
  width: 100%;
}

.sn-dialog-text {
  margin: 2px 0 0;
  color: var(--sn-text-2);
  font-size: 12.5px;
  line-height: 1.55;
}

.sn-field {
  display: block;
  margin-top: 6px;
}

.sn-field-label {
  display: block;
  margin-bottom: 4px;
  color: var(--sn-text-2);
  font-size: 11px;
}

.sn-input,
.sn-textarea {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r-sm);
  background: var(--sn-bg);
  font-size: 12.5px;
}

.sn-input:focus,
.sn-textarea:focus {
  border-color: color-mix(in srgb, var(--sn-accent) 50%, var(--sn-border));
}

.sn-textarea {
  margin-top: 4px;
  resize: vertical;
  line-height: 1.55;
}

.sn-swatches {
  display: flex;
  gap: 7px;
  margin-top: 10px;
}

.sn-swatch {
  width: 20px;
  height: 20px;
  padding: 0;
  border: 2px solid var(--sn-panel);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 0 0 1px var(--sn-border);
}

.sn-swatch.is-active {
  box-shadow: 0 0 0 2px var(--sn-text);
}

.sn-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 10px;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r-sm);
  background: var(--sn-panel);
  color: var(--sn-text);
  font: inherit;
  font-size: 11.5px;
  font-weight: 550;
  cursor: pointer;
}

.sn-btn:hover {
  background: var(--sn-panel-2);
}

.sn-btn-primary {
  border-color: transparent;
  background: var(--sn-accent);
  color: var(--sn-bg);
}

.sn-btn-primary:hover {
  background: color-mix(in srgb, var(--sn-accent) 88%, var(--sn-text));
}

.sn-btn-danger {
  border-color: color-mix(in srgb, var(--sn-danger) 40%, var(--sn-border));
  color: var(--sn-danger);
}

.sn-btn-ghost {
  border-color: transparent;
  background: transparent;
  color: var(--sn-text-2);
}

.sn-btn-ghost:hover {
  background: var(--sn-hover);
}

/* settings + manager ------------------------------------------------------ */

.sn-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sn-set-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sn-set-title {
  margin: 0;
  color: var(--sn-text-3);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.sn-set-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 26px;
  font-size: 12px;
}

.sn-set-row-label {
  flex: 1;
  color: var(--sn-text);
}

.sn-set-hint {
  margin: 0;
  color: var(--sn-text-3);
  font-size: 10.5px;
  line-height: 1.5;
}

.sn-set-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.sn-segment {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r-sm);
}

.sn-segment button {
  padding: 3px 9px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--sn-text-2);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}

.sn-segment button.is-active {
  background: var(--sn-panel-2);
  color: var(--sn-text);
}

.sn-select {
  padding: 4px 6px;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r-sm);
  background: var(--sn-bg);
  color: var(--sn-text);
  font: inherit;
  font-size: 11.5px;
}

.sn-switch {
  position: relative;
  width: 30px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--sn-border-strong);
  cursor: pointer;
  transition: background 140ms ease;
}

.sn-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  transition: transform 140ms ease;
}

.sn-switch.is-on {
  background: var(--sn-accent);
}

.sn-switch.is-on::after {
  transform: translateX(12px);
}

.sn-about {
  color: var(--sn-text-3);
  font-size: 10.5px;
  line-height: 1.5;
}

.sn-cat-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 4px 0 10px;
}

.sn-cat-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 2px;
  font-size: 12px;
}

.sn-cat-name {
  flex: 1;
  padding: 2px 0;
  border: 0;
  background: transparent;
  color: var(--sn-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.sn-cat-name:hover {
  color: var(--sn-accent);
}

.sn-cat-count {
  color: var(--sn-text-3);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.sn-add-category {
  width: 100%;
  border-style: dashed;
}

/* menus ------------------------------------------------------------------- */

.sn-menu {
  position: fixed;
  z-index: 80;
  min-width: 172px;
  max-width: 250px;
  max-height: 300px;
  padding: 4px;
  overflow-y: auto;
  border: 1px solid var(--sn-border);
  border-radius: 9px;
  background: var(--sn-panel);
  box-shadow: var(--sn-shadow);
  pointer-events: auto;
  animation: sn-menu-in 110ms ease;
}

@keyframes sn-menu-in {
  from { opacity: 0; transform: translateY(-2px); }
  to { opacity: 1; transform: none; }
}

.sn-menu-item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 5px 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--sn-text);
  font: inherit;
  font-size: 11.8px;
  text-align: left;
  cursor: pointer;
}

.sn-menu-item:hover {
  background: var(--sn-hover);
}

.sn-menu-item.is-danger {
  color: var(--sn-danger);
}

.sn-menu-item:disabled {
  opacity: 0.45;
  pointer-events: none;
}

.sn-menu-check {
  margin-left: auto;
  color: var(--sn-accent);
}

.sn-menu-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sn-menu-sep {
  height: 1px;
  margin: 4px 3px;
  background: var(--sn-border);
}

/* slash menu -------------------------------------------------------------- */

.sn-slash {
  position: fixed;
  z-index: 60;
  width: 232px;
  max-height: 264px;
  padding: 5px;
  overflow-y: auto;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-r);
  background: var(--sn-panel);
  box-shadow: var(--sn-shadow);
  pointer-events: auto;
}

.sn-slash-title {
  padding: 2px 6px 4px;
  color: var(--sn-text-3);
  font-size: 9.6px;
  font-weight: 650;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.sn-slash-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.sn-slash-item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 4px 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--sn-text-2);
  font: inherit;
  font-size: 11.8px;
  text-align: left;
  cursor: pointer;
}

.sn-slash-item.is-active,
.sn-slash-item:hover {
  background: var(--sn-hover);
  color: var(--sn-text);
}

.sn-slash-empty {
  padding: 10px 6px;
  color: var(--sn-text-3);
  font-size: 11px;
}

/* toasts ------------------------------------------------------------------ */

.sn-toasts {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 34px;
  z-index: 90;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  pointer-events: none;
}

.sn-toast {
  padding: 5px 10px;
  border: 1px solid var(--sn-border);
  border-radius: 999px;
  background: var(--sn-panel);
  color: var(--sn-text-2);
  font-size: 11px;
  box-shadow: 0 4px 14px rgba(20, 19, 17, 0.16);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 160ms ease, transform 160ms ease;
}

.sn-toast.is-in {
  opacity: 1;
  transform: none;
}

.sn-toast-error {
  border-color: color-mix(in srgb, var(--sn-danger) 35%, var(--sn-border));
  color: var(--sn-danger);
}

.sn-hidden-input {
  position: fixed;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

/* responsive -------------------------------------------------------------- */

@media (max-width: 380px) {
  .sn-app {
    border-left: 0;
    border-right: 0;
  }

  .sn-brand span {
    display: none;
  }

  .sn-detail-scroll {
    padding: 2px 10px 8px;
  }

  .sn-tasks-head,
  .sn-filters,
  .sn-task-list {
    padding-left: 10px;
    padding-right: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sn-root *,
  .sn-root *::before,
  .sn-root *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
`;var Ht="sidenote",$t="sidenote",Ve=["slots","layout","locale"],Dt="sidenote:insert",Pt=0,me=null;function We(o){return Pt===0?!1:(window.dispatchEvent(new CustomEvent(Dt,{detail:{text:o}})),!0)}function Ge(o){try{let t=o.get?.("workspaces")?.list?.getSnapshot?.(),e=o.get?.("sessions")?.list?.getSnapshot?.(),s=t?.items??[];if(!Array.isArray(s)||s.length===0)return null;let n=e?.byId??{},r,a=Number.NEGATIVE_INFINITY;for(let d of s){if(typeof d.path!="string"||d.path.trim()==="")continue;let c=Number.NEGATIVE_INFINITY;for(let h of d.sessionIds??[]){let p=n[h]?.updatedAt;typeof p=="number"&&(c=Math.max(c,p))}c===Number.NEGATIVE_INFINITY&&(c=Date.parse(d.createdAt??"")||0),c>a&&(r=d,a=c)}let l=r?.path;if(typeof l=="string"&&l.trim()!=="")return{name:l.split(/[\\/]/u).filter(Boolean).pop()??l,path:l}}catch{}return null}function Qe(o){return{storage:new tt("sidenote.v1"),language:et(),project:()=>Ge(o),async sendToChat(t,e){let s=e.title?`${t}`:t;if(We(s))return"sent";try{return await navigator.clipboard.writeText(t),"copied"}catch{return"unavailable"}}}}function Ye(){let o=(0,$.useRef)(null);return(0,$.useEffect)(()=>{let t=o.current;if(!t)return;let e=ue(t,Qe(me));return()=>e.dispose()},[]),(0,$.createElement)("div",{className:"sn-root",ref:o,style:{height:"100%",minHeight:0}})}function Ze(o){let t=o.size??20;return(0,$.createElement)("span",{className:"sn-rail-icon",style:{width:t,height:t,display:"inline-flex",alignItems:"center",justifyContent:"center"},dangerouslySetInnerHTML:{__html:y(f.notebook,t)}})}function Xe(o){let t=o.inputActions;return(0,$.useEffect)(()=>{if(!t)return;let e=s=>{let n=s.detail?.text;n&&t.insertQuote&&t.insertQuote(n)};return Pt+=1,window.addEventListener(Dt,e),()=>{Pt-=1,window.removeEventListener(Dt,e)}},[t]),null}function ts(o){o.effect(()=>{if(document.querySelector('style[data-dsh-plugin="dsh-sidenote"]'))return()=>{};let e=document.createElement("style");return e.dataset.dshPlugin="dsh-sidenote",e.textContent=ge,document.head.append(e),()=>{e.remove()}},"sidenote: stylesheet")}function es(o){me=o,ts(o),o.slots.inject("main",function*(){yield o.slots.register({name:"main",key:$t,locale:Ht},Ye)}),o.slots.inject("sidebar.panellist",()=>o.slots.register({name:"sidebar.panellist",id:$t,order:4,label:()=>"SideNote",locale:Ht},Ze)),o.slots.inject("conversation.input.left",()=>o.slots.register({name:"conversation.input.left"},Xe))}

})(module,module.exports,require);return module.exports}});