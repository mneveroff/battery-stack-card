var R=globalThis,z=R.ShadowRoot&&(R.ShadyCSS===void 0||R.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),nt=new WeakMap,C=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(z&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=nt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&nt.set(e,t))}return t}toString(){return this.cssText}},at=n=>new C(typeof n=="string"?n:n+"",void 0,V),E=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,r)=>s+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new C(e,n,V)},ot=(n,t)=>{if(z)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=R.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},q=z?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return at(e)})(n):n;var{is:Et,defineProperty:Pt,getOwnPropertyDescriptor:Ot,getOwnPropertyNames:Ut,getOwnPropertySymbols:Nt,getPrototypeOf:Mt}=Object,L=globalThis,lt=L.trustedTypes,Ht=lt?lt.emptyScript:"",Tt=L.reactiveElementPolyfillSupport,P=(n,t)=>n,I={toAttribute(n,t){switch(t){case Boolean:n=n?Ht:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},pt=(n,t)=>!Et(n,t),ct={attribute:!0,type:String,converter:I,reflect:!1,useDefault:!1,hasChanged:pt};Symbol.metadata??=Symbol("metadata"),L.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ct){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Pt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=Ot(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let p=i?.call(this);r?.call(this,a),this.requestUpdate(t,p,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ct}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=Mt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,s=[...Ut(e),...Nt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(q(i))}else t!==void 0&&e.push(q(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ot(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:I).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:I;this._$Em=i;let p=a.fromAttribute(e,r.type);this[i]=p??this._$Ej?.get(i)??p,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let a=this.constructor;if(i===!1&&(r=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??pt)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:a}=r,p=this[i];a!==!0||this._$AL.has(i)||p===void 0||this.C(i,void 0,r,p)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[P("elementProperties")]=new Map,b[P("finalized")]=new Map,Tt?.({ReactiveElement:b}),(L.reactiveElementVersions??=[]).push("2.1.2");var Q=globalThis,dt=n=>n,B=Q.trustedTypes,ht=B?B.createPolicy("lit-html",{createHTML:n=>n}):void 0,bt="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,yt="?"+v,Rt=`<${yt}>`,A=document,U=()=>A.createComment(""),N=n=>n===null||typeof n!="object"&&typeof n!="function",X=Array.isArray,zt=n=>X(n)||typeof n?.[Symbol.iterator]=="function",W=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ut=/-->/g,mt=/>/g,_=RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),gt=/'/g,ft=/"/g,vt=/^(?:script|style|textarea|title)$/i,Y=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),u=Y(1),Ft=Y(2),Kt=Y(3),w=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),$t=new WeakMap,x=A.createTreeWalker(A,129);function _t(n,t){if(!X(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ht!==void 0?ht.createHTML(t):t}var Lt=(n,t)=>{let e=n.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",a=O;for(let p=0;p<e;p++){let o=n[p],h,l,c=-1,m=0;for(;m<o.length&&(a.lastIndex=m,l=a.exec(o),l!==null);)m=a.lastIndex,a===O?l[1]==="!--"?a=ut:l[1]!==void 0?a=mt:l[2]!==void 0?(vt.test(l[2])&&(i=RegExp("</"+l[2],"g")),a=_):l[3]!==void 0&&(a=_):a===_?l[0]===">"?(a=i??O,c=-1):l[1]===void 0?c=-2:(c=a.lastIndex-l[2].length,h=l[1],a=l[3]===void 0?_:l[3]==='"'?ft:gt):a===ft||a===gt?a=_:a===ut||a===mt?a=O:(a=_,i=void 0);let g=a===_&&n[p+1].startsWith("/>")?" ":"";r+=a===O?o+Rt:c>=0?(s.push(h),o.slice(0,c)+bt+o.slice(c)+v+g):o+v+(c===-2?p:g)}return[_t(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},M=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,a=0,p=t.length-1,o=this.parts,[h,l]=Lt(t,e);if(this.el=n.createElement(h,s),x.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(i=x.nextNode())!==null&&o.length<p;){if(i.nodeType===1){if(i.hasAttributes())for(let c of i.getAttributeNames())if(c.endsWith(bt)){let m=l[a++],g=i.getAttribute(c).split(v),y=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:y[2],strings:g,ctor:y[1]==="."?K:y[1]==="?"?J:y[1]==="@"?G:k}),i.removeAttribute(c)}else c.startsWith(v)&&(o.push({type:6,index:r}),i.removeAttribute(c));if(vt.test(i.tagName)){let c=i.textContent.split(v),m=c.length-1;if(m>0){i.textContent=B?B.emptyScript:"";for(let g=0;g<m;g++)i.append(c[g],U()),x.nextNode(),o.push({type:2,index:++r});i.append(c[m],U())}}}else if(i.nodeType===8)if(i.data===yt)o.push({type:2,index:r});else{let c=-1;for(;(c=i.data.indexOf(v,c+1))!==-1;)o.push({type:7,index:r}),c+=v.length-1}r++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function S(n,t,e=n,s){if(t===w)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=N(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=S(n,i._$AS(n,t.values),i,s)),t}var F=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??A).importNode(e,!0);x.currentNode=i;let r=x.nextNode(),a=0,p=0,o=s[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new H(r,r.nextSibling,this,t):o.type===1?h=new o.ctor(r,o.name,o.strings,this,t):o.type===6&&(h=new Z(r,this,t)),this._$AV.push(h),o=s[++p]}a!==o?.index&&(r=x.nextNode(),a++)}return x.currentNode=A,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},H=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=S(this,t,e),N(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==w&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):zt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=M.createElement(_t(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new F(i,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=$t.get(t.strings);return e===void 0&&$t.set(t.strings,e=new M(t)),e}k(t){X(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new n(this.O(U()),this.O(U()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=dt(t).nextSibling;dt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},k=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(t,e=this,s,i){let r=this.strings,a=!1;if(r===void 0)t=S(this,t,e,0),a=!N(t)||t!==this._$AH&&t!==w,a&&(this._$AH=t);else{let p=t,o,h;for(t=r[0],o=0;o<r.length-1;o++)h=S(this,p[s+o],e,o),h===w&&(h=this._$AH[o]),a||=!N(h)||h!==this._$AH[o],h===d?t=d:t!==d&&(t+=(h??"")+r[o+1]),this._$AH[o]=h}a&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},K=class extends k{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},J=class extends k{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},G=class extends k{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=S(this,t,e,0)??d)===w)return;let s=this._$AH,i=t===d&&s!==d||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==d&&(s===d||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Z=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}};var Bt=Q.litHtmlPolyfillSupport;Bt?.(M,H),(Q.litHtmlVersions??=[]).push("3.3.3");var xt=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new H(t.insertBefore(U(),r),r,void 0,e??{})}return i._$AI(n),i};var tt=globalThis,$=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=xt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};$._$litElement$=!0,$.finalized=!0,tt.litElementHydrateSupport?.({LitElement:$});var jt=tt.litElementPolyfillSupport;jt?.({LitElement:$});(tt.litElementVersions??=[]).push("4.2.2");function j(n){return Object.keys(n).flatMap(t=>{let e=/^sensor\.battery_pack(\d+)_soc$/.exec(t)?.[1];return e&&n["sensor.battery_pack"+e+"_cell_delta_mv"]?[+e]:[]}).sort((t,e)=>t-e).map(t=>{let e="battery_pack"+t+"_",s="sensor."+e;return{name:"Pack "+t,soc:s+"soc",power:s+"power",state:s+"state",cells:s+"cell_delta_mv",temperature:s+"temp_max",balancing:"binary_sensor."+e+"balancing",problem:"binary_sensor."+e+"problem"}})}function et(n){return typeof n!="number"&&(typeof n!="string"||!n.trim())?null:Number.isFinite(+n)?+n:null}function At(n,t){let e=f=>f?n[f]:void 0,s=f=>e(f)?.state,i=f=>{let T=et(s(f));return T===null?"N/A":T.toLocaleString(void 0,{maximumFractionDigits:2})+" "+(e(f)?.attributes.unit_of_measurement??"")},r=et(s(t.soc)),a=r!==null&&r>=0&&r<=100,p=typeof t.cells=="string"?e(t.cells):void 0,o=p&&!["unknown","unavailable"].includes(p.state)?p.attributes:{},h=Array.isArray(t.cells)?t.cells:void 0,l=h?h.map(s):o[t.attribute||"cells"],c=(Array.isArray(l)?l:[]).map((f,T)=>{let rt=et(f),Ct=t.unit??(h?e(h[T])?.attributes.unit_of_measurement:"V");return rt===null?null:Math.round(rt*(Ct==="mV"?1:1e3))}),m=c.length>0&&c.every(f=>f!==null),g=m?Math.min(...c):null,y=m?Math.max(...c):null,wt=y!==null&&g!==null?y-g:null,St=Array.isArray(o.balancing_cells)?o.balancing_cells:[],D=s(t.state),kt=s(t.problem);return{online:a,soc:r,power:i(t.power),temp:i(t.temperature),alarm:kt,status:a?D&&!["unknown","unavailable"].includes(D)?D:"":"SOC unavailable",balancing:s(t.balancing),cells:c,low:g,high:y,spread:wt,balance:St}}var st=class extends ${static properties={hass:{attribute:!1},config:{state:!0}};setConfig(t){this.config=t}static styles=E`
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
  `;updateConfig(t){let e={...this.config,...t};e.packs?.length||delete e.packs,this.config=e,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:e}}))}render(){if(!this.hass||!this.config)return d;let t=this.config,e=t.packs??[],s=j(this.hass.states),i=Object.keys(this.hass.states).filter(a=>/^(binary_)?sensor\./.test(a)).sort(),r=(a,p,o,h=!1)=>u`<label
        >${a}<input
          list=${h?"entities":d}
          .value=${p}
          @change=${l=>o(l.target.value.trim())}
      /></label>`;return u`${r("Title",t.title??"",a=>this.updateConfig({title:a}))}
      <label
        ><input
          type="checkbox"
          .checked=${!!t.show_cells}
          @change=${()=>this.updateConfig({show_cells:!t.show_cells})}
        />
        Show cells on open</label
      >
      <datalist id="entities">
        ${i.map(a=>u`<option value=${a}></option>`)}
      </datalist>
      ${e.length?u`<button
              @click=${()=>this.updateConfig({packs:void 0})}
            >
              Remove manual packs and use discovery
            </button>`:u`<p>Automatic discovery found ${s.length} packs.</p>
              ${s.length?u`<button @click=${()=>this.updateConfig({packs:s})}>Edit detected packs</button>`:d}`}
      ${e.map((a,p)=>{let o=l=>this.updateConfig({packs:e.map((c,m)=>p===m?{...c,...l}:c)}),h={name:"Name",soc:"Charge (%)",power:"Power",temperature:"Temperature",state:"State",balancing:"Balancing (binary)",problem:"Alarm (binary)"};return u`<fieldset>
          <legend>Pack ${p+1}</legend>
          ${Object.keys(h).map(l=>r(h[l],a[l]??"",c=>{(c||l!=="soc")&&o({[l]:c})},l!=="name"))}
          ${r("Cells (one attribute source or comma-separated sensors)",Array.isArray(a.cells)?a.cells.join(", "):a.cells??"",l=>o({cells:l.includes(",")?l.split(",").map(c=>c.trim()).filter(Boolean):l}),!0)}
          ${Array.isArray(a.cells)?d:r("Cell attribute",a.attribute??"cells",l=>o({attribute:l}))}
          <label
            >Cell units
            <select
              @change=${l=>o({unit:l.target.value||void 0})}
            >
              ${["","V","mV"].map(l=>u`<option .selected=${l===(a.unit??"")} value=${l}>${l||"Auto"}</option>`)}
            </select></label
          >
          <button
            @click=${()=>this.updateConfig({packs:e.filter((l,c)=>p!==c)})}
          >
            Remove pack
          </button>
        </fieldset>`})}
      ${r(e.length?"Add pack by charge sensor":"Start manual setup with a charge sensor","",a=>{a&&this.updateConfig({packs:[...e,{soc:a}]})},!0)} `}};customElements.define("battery-stack-card-editor",st);var it=class extends ${static properties={hass:{attribute:!1},config:{state:!0},layout:{state:!0},expanded:{state:!0}};static getConfigElement(){return document.createElement("battery-stack-card-editor")}static getStubConfig(){return{type:"custom:battery-stack-card"}}setConfig(t){if(t.packs!==void 0&&(!Array.isArray(t.packs)||t.packs.some(e=>!e||typeof e.soc!="string"||!e.soc.trim()||e.cells!=null&&typeof e.cells!="string"&&!Array.isArray(e.cells))))throw Error("Each pack needs a charge sensor. Use one entity or a list for cells.");this.config=t,this.layout=t.layout??"tiles",this.expanded=t.show_cells??!1}getCardSize(){return 2+(this.config?.packs?.length??4)*(this.expanded?6:3)}getGridOptions(){return{columns:12,rows:"auto"}}static styles=E`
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
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 315px), 1fr));
      gap: 20px;
      margin: 18px 0 8px;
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
    .controls,
    .buttons {
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .buttons {
      gap: 2px;
      border-radius: 24px;
      background: var(--secondary-background-color, #edf2f5);
      padding: 3px;
    }
    .buttons button {
      border: 0;
      padding: 7px 12px;
      font-size: 13px;
    }
    .buttons button[aria-pressed="true"] {
      background: var(--card-background-color, white);
      box-shadow: 0 1px 4px #0002;
      color: var(--primary-color, #0277bd);
      font-weight: 600;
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
    .reading {
      gap: 10px;
    }
    .reading ha-icon {
      margin: 0 3px;
    }
    .charge,
    .metrics > div {
      padding: 11px;
      border: 1px solid var(--line);
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(
        --ha-card-background,
        var(--card-background-color, white)
      );
    }
    .track {
      height: 25px;
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      border-radius: 9px;
      margin-top: 10px;
      overflow: hidden;
    }
    .fill {
      height: 100%;
      background: var(--accent);
    }
    .metrics {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      margin: 7px 0 0;
    }
    .label {
      font-weight: 600;
      color: inherit;
      font-size: 14px;
    }
    .quantity,
    .value {
      margin: 2px 0 0;
      font-size: 13px;
    }
    .rows .grid {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .rows article {
      display: grid;
      grid-template-columns: 1.1fr 1fr 4fr;
      align-items: center;
      gap: 12px;
      border-top: 1px solid var(--line);
      padding: 14px 0;
    }
    .rows .line {
      margin: 0;
      display: block;
    }
    .rows .state {
      margin-top: 4px;
    }
    .rows .metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      margin: 0;
      gap: 5px;
    }
    .rows .charge,
    .rows .metrics > div,
    .compare .charge,
    .compare .metrics > div {
      background: none;
      border: none;
      padding: 0;
    }
    .rows .charge ha-icon,
    .rows .charge .label,
    .rows h3 ha-icon {
      display: none;
    }
    .rows .reading {
      gap: 1px;
    }
    .rows .value,
    .compare .value {
      font-size: 18px;
      font-weight: 600;
    }
    .rows .label,
    .compare .label {
      font-size: 12px;
      font-weight: 400;
      color: var(--muted);
    }
    .rows .quantity,
    .compare .quantity {
      font-size: 15px;
      font-weight: 550;
    }
    .rows .track,
    .compare .track {
      margin: 6px 0 0;
      height: 8px;
    }
    .rows .cells {
      grid-column: 1/-1;
      margin-top: 2px;
    }
    .compare .grid {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr));
      gap: 10px;
    }
    .compare article {
      border: 1px solid var(--line);
      padding: 12px;
      border-radius: 14px;
    }
    .compare .line {
      display: block;
    }
    .compare .state {
      margin: 6px 0;
    }
    .compare .charge .label {
      display: none;
    }
    .compare .metrics {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .compare .metrics > div {
      border-radius: 0;
      border-top: 1px solid var(--line);
      padding: 8px 0;
    }
    .compare .reading {
      gap: 6px;
    }
    .compare article {
      container: pack / inline-size;
    }
    .compare .metrics .reading > div {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      flex-wrap: wrap;
    }
    .compare .quantity {
      margin: 0;
    }
    .compare .metrics,
    .compare .line,
    .compare .charge {
      line-height: 1.35;
    }
    @container pack (max-width:185px) {
      .compare .metrics ha-icon {
        display: none;
      }
      .compare .metrics > div {
        padding: 6px 0;
      }
      .compare .quantity {
        font-size: 14px;
      }
      .compare .state {
        font-size: 12px;
      }
    }
    .compare .cells {
      grid-template-columns: repeat(2, 1fr);
    }
    @container (max-width:765px) {
      .rows article {
        grid-template-columns: 1fr 1fr;
      }
      .rows .metrics {
        grid-column: 1/-1;
      }
      .rows .metrics ha-icon {
        display: none;
      }
    }
    @container stack (max-width:425px) {
      .rows .metrics {
        grid-template-columns: 1fr 1fr;
      }
      .rows .metrics ha-icon {
        display: inline-block;
      }
      .compare .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      .compare article {
        padding: 7px;
      }
      .compare .reading ha-icon {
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
      .compare .cell {
        font-size: 11px;
      }
    }
    .warn {
      color: var(--error-color, #d44736);
      font-weight: 600;
    }
    .cells {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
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
      article {
        padding: 12px;
      }
    }
  `;render(){if(!this.hass||!this.config)return d;let t=this.hass.states,e=this.config.packs??j(t),s=e.map(r=>At(t,r)),i=s.filter(r=>r.alarm==="on").length;return u`<ha-card
      ><main class=${this.layout}>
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
            ${this.config.preview?u`<div class="buttons">${["tiles","rows","compare"].map(r=>u`<button aria-pressed=${this.layout===r} @click=${()=>this.layout=r}>${r[0].toUpperCase()+r.slice(1)}</button>`)}</div>`:d}
            ${e.some(r=>r.cells)?u`<button aria-expanded=${this.expanded} @click=${()=>this.expanded=!this.expanded}>${this.expanded?"Hide cells":"Show cells"}</button>`:d}
          </div>
        </header>
        ${e.length?d:u`<p>No packs found. Check the Seplos entities or select your sensors in the card editor.</p>`}
        <div class="grid">${e.map((r,a)=>this.tile(r,s[a],a))}</div>
        ${this.expanded&&e.some(r=>r.cells)?u`<div class="hint">Cell voltages in V · Blue L = lowest · Amber H = highest · Outline = balancing</div>`:d}
      </main></ha-card
    >`}tile(t,e,s){let i=(a,p="currentColor")=>u`<ha-icon style=${"color:"+p} icon=${"mdi:"+a}></ha-icon>`,r=(a,p,o,h)=>u`<div class="reading">
        ${i(o,h)}
        <div>
          <div class="label">${a}</div>
          <div class="quantity">${p}</div>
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
                ${e.cells.map((a,p)=>{let o=e.spread&&a===e.high?"high":e.spread&&a===e.low?"low":"",h=e.balance.includes(p+1);return u`<span
                    class=${"cell "+o+(h?" active":"")}
                    ><small
                      >${p+1}${o?" "+o[0].toUpperCase():""}${h?" B":""}</small
                    >${a===null?"N/A":(a/1e3).toFixed(3)}</span
                  >`})}
              </div>`:u`<p>Cell readings unavailable</p>`:d}
    </article>`}};customElements.define("battery-stack-card",it);var Dt=window;(Dt.customCards??=[]).push({type:"battery-stack-card",name:"Battery Stack Card",description:"Compare battery packs and individual cells.",preview:!0});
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
