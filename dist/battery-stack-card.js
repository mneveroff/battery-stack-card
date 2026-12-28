var T=globalThis,z=T.ShadowRoot&&(T.ShadyCSS===void 0||T.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),rt=new WeakMap,k=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(z&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=rt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&rt.set(e,t))}return t}toString(){return this.cssText}},ot=n=>new k(typeof n=="string"?n:n+"",void 0,V),C=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new k(e,n,V)},at=(n,t)=>{if(z)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=T.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},I=z?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return ot(e)})(n):n;var{is:Ct,defineProperty:Pt,getOwnPropertyDescriptor:Ot,getOwnPropertyNames:Ut,getOwnPropertySymbols:Nt,getPrototypeOf:Mt}=Object,L=globalThis,lt=L.trustedTypes,Ht=lt?lt.emptyScript:"",Rt=L.reactiveElementPolyfillSupport,P=(n,t)=>n,q={toAttribute(n,t){switch(t){case Boolean:n=n?Ht:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ht=(n,t)=>!Ct(n,t),ct={attribute:!0,type:String,converter:q,reflect:!1,useDefault:!1,hasChanged:ht};Symbol.metadata??=Symbol("metadata"),L.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ct){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Pt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=Ot(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let h=i?.call(this);r?.call(this,o),this.requestUpdate(t,h,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ct}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=Mt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,s=[...Ut(e),...Nt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(I(i))}else t!==void 0&&e.push(I(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return at(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:q).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:q;this._$Em=i;let h=o.fromAttribute(e,r.type);this[i]=h??this._$Ej?.get(i)??h,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??ht)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,h=this[i];o!==!0||this._$AL.has(i)||h===void 0||this.C(i,void 0,r,h)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[P("elementProperties")]=new Map,y[P("finalized")]=new Map,Rt?.({ReactiveElement:y}),(L.reactiveElementVersions??=[]).push("2.1.2");var Q=globalThis,dt=n=>n,B=Q.trustedTypes,pt=B?B.createPolicy("lit-html",{createHTML:n=>n}):void 0,yt="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,bt="?"+_,Tt=`<${bt}>`,A=document,U=()=>A.createComment(""),N=n=>n===null||typeof n!="object"&&typeof n!="function",X=Array.isArray,zt=n=>X(n)||typeof n?.[Symbol.iterator]=="function",W=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ut=/-->/g,gt=/>/g,v=RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),mt=/'/g,ft=/"/g,_t=/^(?:script|style|textarea|title)$/i,Y=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),u=Y(1),Ft=Y(2),Kt=Y(3),w=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),$t=new WeakMap,x=A.createTreeWalker(A,129);function vt(n,t){if(!X(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return pt!==void 0?pt.createHTML(t):t}var Lt=(n,t)=>{let e=n.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=O;for(let h=0;h<e;h++){let a=n[h],p,l,c=-1,g=0;for(;g<a.length&&(o.lastIndex=g,l=o.exec(a),l!==null);)g=o.lastIndex,o===O?l[1]==="!--"?o=ut:l[1]!==void 0?o=gt:l[2]!==void 0?(_t.test(l[2])&&(i=RegExp("</"+l[2],"g")),o=v):l[3]!==void 0&&(o=v):o===v?l[0]===">"?(o=i??O,c=-1):l[1]===void 0?c=-2:(c=o.lastIndex-l[2].length,p=l[1],o=l[3]===void 0?v:l[3]==='"'?ft:mt):o===ft||o===mt?o=v:o===ut||o===gt?o=O:(o=v,i=void 0);let m=o===v&&n[h+1].startsWith("/>")?" ":"";r+=o===O?a+Tt:c>=0?(s.push(p),a.slice(0,c)+yt+a.slice(c)+_+m):a+_+(c===-2?h:m)}return[vt(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},M=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0,h=t.length-1,a=this.parts,[p,l]=Lt(t,e);if(this.el=n.createElement(p,s),x.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=x.nextNode())!==null&&a.length<h;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(yt)){let g=l[o++],m=i.getAttribute(c).split(_),b=/([.?@])?(.*)/.exec(g);a.push({type:1,index:r,name:b[2],strings:m,ctor:b[1]==="."?K:b[1]==="?"?J:b[1]==="@"?G:E}),i.removeAttribute(c)}else c.startsWith(_)&&(a.push({type:6,index:r}),i.removeAttribute(c));if(_t.test(i.tagName)){let c=i.textContent.split(_),g=c.length-1;if(g>0){i.textContent=B?B.emptyScript:"";for(let m=0;m<g;m++)i.append(c[m],U()),x.nextNode(),a.push({type:2,index:++r});i.append(c[g],U())}}}else if(i.nodeType===8)if(i.data===bt)a.push({type:2,index:r});else{let c=-1;for(;(c=i.data.indexOf(_,c+1))!==-1;)a.push({type:7,index:r}),c+=_.length-1}r++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function S(n,t,e=n,s){if(t===w)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=N(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=S(n,i._$AS(n,t.values),i,s)),t}var F=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??A).importNode(e,!0);x.currentNode=i;let r=x.nextNode(),o=0,h=0,a=s[0];for(;a!==void 0;){if(o===a.index){let p;a.type===2?p=new H(r,r.nextSibling,this,t):a.type===1?p=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(p=new Z(r,this,t)),this._$AV.push(p),a=s[++h]}o!==a?.index&&(r=x.nextNode(),o++)}return x.currentNode=A,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},H=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=S(this,t,e),N(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==w&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):zt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=M.createElement(vt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new F(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=$t.get(t.strings);return e===void 0&&$t.set(t.strings,e=new M(t)),e}k(t){X(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new n(this.O(U()),this.O(U()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=dt(t).nextSibling;dt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(t,e=this,s,i){let r=this.strings,o=!1;if(r===void 0)t=S(this,t,e,0),o=!N(t)||t!==this._$AH&&t!==w,o&&(this._$AH=t);else{let h=t,a,p;for(t=r[0],a=0;a<r.length-1;a++)p=S(this,h[s+a],e,a),p===w&&(p=this._$AH[a]),o||=!N(p)||p!==this._$AH[a],p===d?t=d:t!==d&&(t+=(p??"")+r[a+1]),this._$AH[a]=p}o&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},K=class extends E{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},J=class extends E{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},G=class extends E{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=S(this,t,e,0)??d)===w)return;let s=this._$AH,i=t===d&&s!==d||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==d&&(s===d||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Z=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}};var Bt=Q.litHtmlPolyfillSupport;Bt?.(M,H),(Q.litHtmlVersions??=[]).push("3.3.3");var xt=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new H(t.insertBefore(U(),r),r,void 0,e??{})}return i._$AI(n),i};var tt=globalThis,$=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=xt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};$._$litElement$=!0,$.finalized=!0,tt.litElementHydrateSupport?.({LitElement:$});var jt=tt.litElementPolyfillSupport;jt?.({LitElement:$});(tt.litElementVersions??=[]).push("4.2.2");function j(n){return Object.keys(n).flatMap(t=>{let e=/^sensor\.battery_pack(\d+)_soc$/.exec(t)?.[1];return e&&n["sensor.battery_pack"+e+"_cell_delta_mv"]?[+e]:[]}).sort((t,e)=>t-e).map(t=>{let e="battery_pack"+t+"_",s="sensor."+e;return{name:"Pack "+t,soc:s+"soc",power:s+"power",state:s+"state",cells:s+"cell_delta_mv",temperature:s+"temp_max",balancing:"binary_sensor."+e+"balancing",problem:"binary_sensor."+e+"problem"}})}function et(n){return typeof n!="number"&&(typeof n!="string"||!n.trim())?null:Number.isFinite(+n)?+n:null}function At(n,t){let e=f=>f?n[f]:void 0,s=f=>e(f)?.state,i=f=>{let R=et(s(f));return R===null?"N/A":R.toLocaleString(void 0,{maximumFractionDigits:2})+" "+(e(f)?.attributes.unit_of_measurement??"")},r=et(s(t.soc)),o=r!==null&&r>=0&&r<=100,h=typeof t.cells=="string"?e(t.cells):void 0,a=h&&!["unknown","unavailable"].includes(h.state)?h.attributes:{},p=Array.isArray(t.cells)?t.cells:void 0,l=p?p.map(s):a[t.attribute||"cells"],c=(Array.isArray(l)?l:[]).map((f,R)=>{let nt=et(f),kt=t.unit??(p?e(p[R])?.attributes.unit_of_measurement:"V");return nt===null?null:Math.round(nt*(kt==="mV"?1:1e3))}),g=c.length>0&&c.every(f=>f!==null),m=g?Math.min(...c):null,b=g?Math.max(...c):null,wt=b!==null&&m!==null?b-m:null,St=Array.isArray(a.balancing_cells)?a.balancing_cells:[],D=s(t.state),Et=s(t.problem);return{online:o,soc:r,power:i(t.power),temp:i(t.temperature),alarm:Et,status:o?D&&!["unknown","unavailable"].includes(D)?D:"":"SOC unavailable",balancing:s(t.balancing),cells:c,low:m,high:b,spread:wt,balance:St}}var st=class extends ${static properties={hass:{attribute:!1},config:{state:!0}};setConfig(t){this.config=t}static styles=C`
    label {
      display: block;
      margin: 10px 0;
    }
    input:not([type="checkbox"]),
    select,
    button {
      box-sizing: border-box;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 9px;
      font: inherit;
    }
    input:not([type="checkbox"]) {
      display: block;
      width: 100%;
    }
    fieldset {
      min-width: 0;
      border: 1px solid var(--divider-color);
      margin: 14px 0;
    }
    button {
      cursor: pointer;
    }
  `;updateConfig(t){let e={...this.config,...t};e.packs?.length||delete e.packs,this.config=e,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:e}}))}render(){if(!this.hass||!this.config)return d;let t=this.config,e=t.packs??[],s=j(this.hass.states),i=Object.keys(this.hass.states).filter(o=>/^(binary_)?sensor\./.test(o)).sort(),r=(o,h,a,p=!1)=>u`<label
        >${o}<input
          list=${p?"entities":d}
          .value=${h}
          @change=${l=>a(l.target.value.trim())}
      /></label>`;return u`${r("Title",t.title??"",o=>this.updateConfig({title:o}))}
      <label
        ><input
          type="checkbox"
          .checked=${!!t.show_cells}
          @change=${()=>this.updateConfig({show_cells:!t.show_cells})}
        />
        Show cells on open</label
      >
      <datalist id="entities">
        ${i.map(o=>u`<option value=${o}></option>`)}
      </datalist>
      ${e.length?u`<button
              @click=${()=>this.updateConfig({packs:void 0})}
            >
              Remove manual packs and use discovery
            </button>`:u`<p>Automatic discovery found ${s.length} packs.</p>
              ${s.length?u`<button @click=${()=>this.updateConfig({packs:s})}>Edit detected packs</button>`:d}`}
      ${e.map((o,h)=>{let a=l=>this.updateConfig({packs:e.map((c,g)=>h===g?{...c,...l}:c)}),p={name:"Name",soc:"Charge (%)",power:"Power",temperature:"Temperature",state:"State",balancing:"Balancing (binary)",problem:"Alarm (binary)"};return u`<fieldset>
          <legend>Pack ${h+1}</legend>
          ${Object.keys(p).map(l=>r(p[l],o[l]??"",c=>{(c||l!=="soc")&&a({[l]:c})},l!=="name"))}
          ${r("Cells (one attribute source or comma-separated sensors)",Array.isArray(o.cells)?o.cells.join(", "):o.cells??"",l=>a({cells:l.includes(",")?l.split(",").map(c=>c.trim()).filter(Boolean):l}),!0)}
          ${Array.isArray(o.cells)?d:r("Cell attribute",o.attribute??"cells",l=>a({attribute:l}))}
          <label
            >Cell units
            <select
              @change=${l=>a({unit:l.target.value||void 0})}
            >
              ${["","V","mV"].map(l=>u`<option .selected=${l===(o.unit??"")} value=${l}>${l||"Auto"}</option>`)}
            </select></label
          >
          <button
            @click=${()=>this.updateConfig({packs:e.filter((l,c)=>h!==c)})}
          >
            Remove pack
          </button>
        </fieldset>`})}
      ${r(e.length?"Add pack by charge sensor":"Start manual setup with a charge sensor","",o=>{o&&this.updateConfig({packs:[...e,{soc:o}]})},!0)} `}};customElements.define("battery-stack-card-editor",st);var it=class extends ${static properties={hass:{attribute:!1},config:{state:!0},expanded:{state:!0}};static getConfigElement(){return document.createElement("battery-stack-card-editor")}static getStubConfig(){return{type:"custom:battery-stack-card"}}setConfig(t){if(t.packs!==void 0&&(!Array.isArray(t.packs)||t.packs.some(e=>!e||typeof e.soc!="string"||!e.soc.trim()||e.cells!=null&&typeof e.cells!="string"&&!Array.isArray(e.cells))))throw Error("Each pack needs a charge sensor. Use one entity or a list for cells.");this.config=t,this.expanded=t.show_cells??!1}getCardSize(){return 2+(this.config?.packs?.length??4)*(this.expanded?6:3)}getGridOptions(){return{columns:12,rows:"auto"}}static styles=C`
    :host {
      display: block;
      --ink: var(--primary-text-color, #172936);
      --muted: var(--secondary-text-color, #586d78);
      --line: var(--divider-color, #dbe4e9);
      --accent: var(--teal-color, #0ca590);
    }
    ha-card {
      display: block;
      container: stack / inline-size;
      color: var(--ink);
      font-size: 14px;
      font-variant-numeric: tabular-nums;
    }
    main {
      padding: 18px;
    }
    header,
    .line {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
    }
    h2,
    h3 {
      margin: 0;
      overflow-wrap: anywhere;
      font-weight: 600;
    }
    h2 {
      font-size: 20px;
    }
    h3 {
      font-size: 16px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      background: transparent;
      border: 1px solid var(--line);
      border-radius: 24px;
      padding: 8px 14px;
    }
    button:hover {
      background: color-mix(in srgb, var(--accent) 12%, transparent);
    }
    article {
      min-width: 0;
    }
    .line {
      margin-bottom: 9px;
    }
    h3,
    .state,
    .reading,
    .controls {
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .controls {
      flex-wrap: wrap;
    }
    ha-icon {
      --mdc-icon-size: 21px;
      flex: none;
    }
    .state ha-icon {
      --mdc-icon-size: 16px;
    }
    .state {
      gap: 4px;
    }

    .reading ha-icon {
      margin: 0 3px;
    }
    .track {
      height: 8px;
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      border-radius: 9px;
      margin-top: 6px;
      overflow: hidden;
    }
    .fill {
      height: 100%;
      background: var(--accent);
    }
    .metrics {
      display: grid;
      margin: 7px 0 0;
    }
    .value {
      font-size: 18px;
      font-weight: 600;
    }
    .label {
      font-size: 12px;
      color: var(--muted);
    }
    .quantity {
      font-size: 15px;
      font-weight: 550;
    }
    .grid {
      display: grid;
      margin: 18px 0 8px;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr));
      gap: 10px;
    }
    article {
      border: 1px solid var(--line);
      padding: 12px;
      border-radius: 14px;
    }
    .line {
      display: block;
    }
    .state {
      margin: 6px 0;
    }
    .charge .label {
      display: none;
    }
    .metrics {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .metrics > div {
      border-radius: 0;
      border-top: 1px solid var(--line);
      padding: 8px 0;
    }
    .reading {
      gap: 6px;
    }
    article {
      container: pack / inline-size;
    }
    .metrics .reading > div {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      flex-wrap: wrap;
    }
    .quantity {
      margin: 0;
    }
    .metrics,
    .line,
    .charge {
      line-height: 1.35;
    }
    @container pack (max-width:185px) {
      .metrics ha-icon {
        display: none;
      }
      .metrics > div {
        padding: 6px 0;
      }
      .quantity {
        font-size: 14px;
      }
      .state {
        font-size: 12px;
      }
    }

    @container stack (max-width:425px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      article {
        padding: 7px;
      }
      .reading ha-icon {
        display: none;
      }
      .state {
        flex-wrap: wrap;
      }
      .reading {
        gap: 2px;
      }
      .controls {
        margin-top: 6px;
      }
    }
    .grid:has(article:only-child) {
      grid-template-columns: 1fr;
    }
    .warn {
      color: var(--error-color, #d44736);
      font-weight: 600;
    }
    .cells {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      display: grid;

      gap: 4px;
      margin-top: 12px;
    }
    .cell {
      text-align: center;
      padding: 6px 0;
      border-radius: 6px;
      background: color-mix(in srgb, currentColor 5%, transparent);
      font-size: 13px;
    }
    @container pack (max-width:140px) {
      .cell {
        font-size: 11px;
      }
    }
    .low {
      background: color-mix(in srgb, #379cf7 22%, transparent);
    }
    .high {
      background: color-mix(in srgb, #ffa01c 27%, transparent);
    }
    .active {
      box-shadow: inset 0 0 0 2px var(--accent);
    }
    .hint {
      margin-top: 6px;
    }
    .cell small {
      display: block;
      font-size: 11px;
      margin-bottom: 2px;
    }
    @container stack (max-width:380px) {
      main {
        padding: 12px;
      }
    }
  `;render(){if(!this.hass||!this.config)return d;let t=this.hass.states,e=this.config.packs??j(t),s=e.map(r=>At(t,r)),i=s.filter(r=>r.alarm==="on").length;return u`<ha-card
      ><main>
        <header>
          <div>
            <h2>${this.config.title||"Battery stack"}</h2>
            <div class="hint">
              ${s.filter(r=>r.online).length} of ${e.length}
              reporting
              ${i?u`<span class="warn"> · Alarms: ${i}</span>`:d}
            </div>
          </div>
          <div class="controls">
            ${e.some(r=>r.cells)?u`<button aria-expanded=${this.expanded} @click=${()=>this.expanded=!this.expanded}>${this.expanded?"Hide cells":"Show cells"}</button>`:d}
          </div>
        </header>
        ${e.length?d:u`<p>No packs found. Check the Seplos entities or select your sensors in the card editor.</p>`}
        <div class="grid">${e.map((r,o)=>this.tile(r,s[o],o))}</div>
        ${this.expanded&&e.some(r=>r.cells)?u`<div class="hint">Cell voltages in V · Blue L = lowest · Amber H = highest · Outline = balancing</div>`:d}
      </main></ha-card
    >`}tile(t,e,s){let i=(o,h="currentColor")=>u`<ha-icon style=${"color:"+h} icon=${"mdi:"+o}></ha-icon>`,r=(o,h,a,p)=>u`<div class="reading">
        ${i(a,p)}
        <div>
          <div class="label">${o}</div>
          <div class="quantity">${h}</div>
        </div>
      </div>`;return u`<article>
      <div class="line">
        <h3>${i("battery-outline")}${t.name||"Pack "+(s+1)}</h3>
        <small class="state"
          >${e.status}
          ${e.alarm==="on"?u`<strong class="warn" role="alert">Alarm</strong>`:t.problem?e.alarm==="off"?u`${i("check-circle")} OK`:"Alarm unknown":d}</small
        >
      </div>
      <div class="charge">
        <div class="reading">
          ${i("battery","var(--accent)")}
          <div>
            <div class="label">State of charge</div>
            <div class="value">
              ${e.online?Number(e.soc.toFixed(2))+"%":"N/A"}
            </div>
          </div>
        </div>
        <div class="track">
          <div
            class="fill"
            style=${"width:"+(e.online?e.soc:0)+"%"}
          ></div>
        </div>
      </div>
      <div class="metrics">
        ${t.power?r("Power",e.power,"lightning-bolt","#ffb300"):d}${t.temperature?r(t.temperature.endsWith("_temp_max")?"Hottest cell":"Temperature",e.temp,"thermometer","#ff642b"):d}
        ${t.cells?r("Cell spread",e.spread===null?"N/A":e.spread+" mV","arrow-expand-vertical","#2196f3"):d}
        ${t.balancing?r("Balancing",e.balancing==="on"?"On":e.balancing==="off"?"Off":"N/A","scale-balance",e.balancing==="on"?"#a967dc":"var(--muted)"):d}
      </div>
      ${this.expanded&&t.cells?e.cells.length?u`<div class="cells">
                ${e.cells.map((o,h)=>{let a=e.spread&&o===e.high?"high":e.spread&&o===e.low?"low":"",p=e.balance.includes(h+1);return u`<span
                    class=${"cell "+a+(p?" active":"")}
                    ><small
                      >${h+1}${a?" "+a[0].toUpperCase():""}${p?" B":""}</small
                    >${o===null?"N/A":(o/1e3).toFixed(3)}</span
                  >`})}
              </div>`:u`<p>Cell readings unavailable</p>`:d}
    </article>`}};customElements.define("battery-stack-card",it);var Dt=window;(Dt.customCards??=[]).push({type:"battery-stack-card",name:"Battery Stack Card",description:"Compare battery packs and individual cells.",preview:!0,documentationURL:"https://github.com/mneveroff/battery-stack-card#configure-sensors"});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
