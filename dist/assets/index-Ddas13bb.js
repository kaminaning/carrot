import{t as e}from"./phaser-DKjYm9bz.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t,n,r,i,a,o,s,c,l,u,d,f,p,m,h={},g=[],_=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,v=Array.isArray;function y(e,t){for(var n in t)e[n]=t[n];return e}function b(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function x(e,n,r){var i,a,o,s={};for(o in n)o==`key`?i=n[o]:o==`ref`?a=n[o]:s[o]=n[o];if(arguments.length>2&&(s.children=arguments.length>3?t.call(arguments,2):r),typeof e==`function`&&e.defaultProps!=null)for(o in e.defaultProps)s[o]===void 0&&(s[o]=e.defaultProps[o]);return S(e,s,i,a,null)}function S(e,t,i,a,o){var s={type:e,props:t,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++r,__i:-1,__u:0};return o==null&&n.vnode!=null&&n.vnode(s),s}function C(e){return e.children}function ee(e,t){this.props=e,this.context=t}function te(e,t){if(t==null)return e.__?te(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type==`function`?te(e):null}function w(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,i=[],a=[],o=y({},t);o.__v=t.__v+1,n.vnode&&n.vnode(o),le(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,i,r??te(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,de(i,o,a),t.__e=t.__=null,o.__e!=r&&T(o)}}function T(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),T(e)}function ne(e){(!e.__d&&(e.__d=!0)&&i.push(e)&&!E.__r++||a!=n.debounceRendering)&&((a=n.debounceRendering)||o)(E)}function E(){try{for(var e,t=1;i.length;)i.length>t&&i.sort(s),e=i.shift(),t=i.length,w(e)}finally{i.length=E.__r=0}}function re(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,_,v,y=r&&r.__k||g,b=t.length;for(c=ie(n,t,y,c,b),d=0;d<b;d++)(p=n.__k[d])!=null&&(f=p.__i!=-1&&y[p.__i]||h,p.__i=d,v=le(e,p,f,i,a,o,s,c,l,u),m=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&me(f.ref,null,p),u.push(p.ref,p.__c||m,p)),_==null&&m!=null&&(_=m),4&p.__u?(c=ae(p,c,e),f.__e&&(f.__e=null)):typeof p.type==`function`&&v!==void 0?c=v:m&&(c=m.nextSibling),p.__u&=-7);return n.__e=_,c}function ie(e,t,n,r,i){var a,o,s,c,l,u=n.length,d=u,f=0;for(e.__k=Array(i),a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o==`string`||typeof o==`number`||typeof o==`bigint`||o.constructor==String?o=e.__k[a]=S(null,o,null,null,null):v(o)?o=e.__k[a]=S(C,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=e.__k[a]=S(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):e.__k[a]=o,c=a+f,o.__=e,o.__b=e.__b+1,s=null,(l=o.__i=oe(o,n,c,d))!=-1&&(d--,(s=n[l])&&(s.__u|=2)),s==null||s.__v==null?(l==-1&&(i>u?f--:i<u&&f++),typeof o.type!=`function`&&(o.__u|=4)):l!=c&&(l==c-1?f--:l==c+1?f++:(l>c?f--:f++,o.__u|=4))):e.__k[a]=null;if(d)for(a=0;a<u;a++)(s=n[a])!=null&&!(2&s.__u)&&(s.__e==r&&(r=te(s)),he(s,s));return r}function ae(e,t,n){var r,i;if(typeof e.type==`function`){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=ae(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=te(e)),t=n.insertBefore(e.__e,t||null));do t&&=t.nextSibling;while(t!=null&&t.nodeType==8);return t}function oe(e,t,n,r){var i,a,o,s=e.key,c=e.type,l=t[n],u=l!=null&&!(2&l.__u);if(l===null&&s==null||u&&s==l.key&&c==l.type)return n;if(r>+!!u){for(i=n-1,a=n+1;i>=0||a<t.length;)if((l=t[o=i>=0?i--:a++])!=null&&!(2&l.__u)&&s==l.key&&c==l.type)return o}return-1}function se(e,t,n){t[0]==`-`?e.setProperty(t,n??``):e[t]=n==null?``:typeof n!=`number`||_.test(t)?n:n+`px`}function D(e,t,n,r,i){var a,o;e:if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||se(e.style,t,``);if(n)for(t in n)r&&n[t]==r[t]||se(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)a=t!=(t=t.replace(d,`$1`)),o=t.toLowerCase(),t=o in e||t==`onFocusOut`||t==`onFocusIn`?o.slice(2):t.slice(2),e.l||={},e.l[t+a]=n,n?r?n[u]=r[u]:(n[u]=f,e.addEventListener(t,a?m:p,a)):e.removeEventListener(t,a?m:p,a);else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;break e}catch{}typeof n==`function`||(n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n))}}function ce(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[l]==null)t[l]=f++;else if(t[l]<r[u])return;return r(n.event?n.event(t):t)}}}function le(e,t,r,i,a,o,s,c,l,u){var d,f,p,m,h,_,x,S,w,T,ne,E,ie,ae,oe,se,D=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(l=!!(32&r.__u),o=[c=t.__e=r.__e]),(d=n.__b)&&d(t);e:if(typeof D==`function`){f=s.length;try{if(w=t.props,T=D.prototype&&D.prototype.render,ne=(d=D.contextType)&&i[d.__c],E=d?ne?ne.props.value:d.__:i,r.__c?S=(p=t.__c=r.__c).__=p.__E:(T?t.__c=p=new D(w,E):(t.__c=p=new ee(w,E),p.constructor=D,p.render=ge),ne&&ne.sub(p),p.state||(p.state={}),p.__n=i,m=p.__d=!0,p.__h=[],p._sb=[]),T&&p.__s==null&&(p.__s=p.state),T&&D.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=y({},p.__s)),y(p.__s,D.getDerivedStateFromProps(w,p.__s))),h=p.props,_=p.state,p.__v=t,m)T&&D.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),T&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(T&&D.getDerivedStateFromProps==null&&w!==h&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(w,E),t.__v==r.__v||!p.__e&&p.shouldComponentUpdate!=null&&!1===p.shouldComponentUpdate(w,p.__s,E)){t.__v!=r.__v&&(p.props=w,p.state=p.__s,p.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(e){e&&(e.__=t)}),g.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&s.push(p),c=te(r);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(w,p.__s,E),T&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(h,_,x)})}if(p.context=E,p.props=w,p.__P=e,p.__e=!1,ie=n.__r,ae=0,T)p.state=p.__s,p.__d=!1,ie&&ie(t),d=p.render(p.props,p.state,p.context),g.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,ie&&ie(t),d=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++ae<25);p.state=p.__s,p.getChildContext!=null&&(i=y(y({},i),p.getChildContext())),T&&!m&&p.getSnapshotBeforeUpdate!=null&&(x=p.getSnapshotBeforeUpdate(h,_)),oe=d!=null&&d.type===C&&d.key==null?fe(d.props.children):d,c=re(e,v(oe)?oe:[oe],t,r,i,a,o,s,c,l,u),p.base=t.__e,t.__u&=-161,p.__h.length&&s.push(p),S&&(p.__E=p.__=null)}catch(e){if(s.length=f,t.__v=null,l||o!=null){if(e.then){for(t.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(se=o.length;se--;)b(o[se])}else t.__e=r.__e;t.__k??=r.__k||[],e.then||ue(t),n.__e(e,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=pe(r.__e,t,r,i,a,o,s,l,u);return(d=n.diffed)&&d(t),128&t.__u?void 0:c}function ue(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ue))}function de(e,t,r){for(var i=0;i<r.length;i++)me(r[i],r[++i],r[++i]);n.__c&&n.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){n.__e(e,t.__v)}})}function fe(e){return typeof e!=`object`||!e||e.__b>0?e:v(e)?e.map(fe):e.constructor===void 0?y({},e):null}function pe(e,r,i,a,o,s,c,l,u){var d,f,p,m,g,_,y,x=i.props||h,S=r.props,C=r.type;if(C==`svg`?o=`http://www.w3.org/2000/svg`:C==`math`?o=`http://www.w3.org/1998/Math/MathML`:o||=`http://www.w3.org/1999/xhtml`,s!=null){for(d=0;d<s.length;d++)if((g=s[d])&&`setAttribute`in g==!!C&&(C?g.localName==C:g.nodeType==3)){e=g,s[d]=null;break}}if(e==null){if(C==null)return document.createTextNode(S);e=document.createElementNS(o,C,S.is&&S),l&&=(n.__m&&n.__m(r,s),!1),s=null}if(C==null)x===S||l&&e.data==S||(e.data=S);else{if(s=C==`textarea`&&S.defaultValue!=null?null:s&&t.call(e.childNodes),!l&&s!=null)for(x={},d=0;d<e.attributes.length;d++)x[(g=e.attributes[d]).name]=g.value;for(d in x)g=x[d],d==`dangerouslySetInnerHTML`?p=g:d==`children`||d in S||d==`value`&&`defaultValue`in S||d==`checked`&&`defaultChecked`in S||D(e,d,null,g,o);for(d in S)g=S[d],d==`children`?m=g:d==`dangerouslySetInnerHTML`?f=g:d==`value`?_=g:d==`checked`?y=g:l&&typeof g!=`function`||x[d]===g||D(e,d,g,x[d],o);if(f)l||p&&(f.__html==p.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),r.__k=[];else if(p&&(e.innerHTML=``),re(r.type==`template`?e.content:e,v(m)?m:[m],r,i,a,C==`foreignObject`?`http://www.w3.org/1999/xhtml`:o,s,c,s?s[0]:i.__k&&te(i,0),l,u),s!=null)for(d=s.length;d--;)b(s[d]);l&&C!=`textarea`||(d=`value`,C==`progress`&&_==null?e.removeAttribute(`value`):_!=null&&(_!==e[d]||C==`progress`&&!_||C==`option`&&_!=x[d])&&D(e,d,_,x[d],o),d=`checked`,y!=null&&y!=e[d]&&D(e,d,y,x[d],o))}return e}function me(e,t,r){try{if(typeof e==`function`){var i=typeof e.__u==`function`;i&&e.__u(),i&&t==null||(e.__u=e(t))}else e.current=t}catch(e){n.__e(e,r)}}function he(e,t,r){var i,a;if(n.unmount&&n.unmount(e),(i=e.ref)&&(i.current&&i.current!=e.__e||me(i,null,t)),(i=e.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(e){n.__e(e,t)}i.base=i.__P=i.__n=null}if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&he(i[a],t,r||typeof e.type!=`function`);r||b(e.__e),e.__c=e.__=e.__e=void 0}function ge(e,t,n){return this.constructor(e,n)}function _e(e,r,i){var a,o,s,c;r==document&&(r=document.documentElement),n.__&&n.__(e,r),o=(a=typeof i==`function`)?null:i&&i.__k||r.__k,s=[],c=[],le(r,e=(!a&&i||r).__k=x(C,null,[e]),o||h,h,r.namespaceURI,!a&&i?[i]:o?null:r.firstChild?t.call(r.childNodes):null,s,!a&&i?i:o?o.__e:r.firstChild,a,c),de(s,e,c),e.props.children=null}t=g.slice,n={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=i.__d),o)return i.__E=i}catch(t){e=t}throw e}},r=0,ee.prototype.setState=function(e,t){var n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=y({},this.state);typeof e==`function`&&(e=e(y({},n),this.props)),e&&y(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),ne(this))},ee.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),ne(this))},ee.prototype.render=C,i=[],o=typeof Promise==`function`?Promise.prototype.then.bind(Promise.resolve()):setTimeout,s=function(e,t){return e.__v.__b-t.__v.__b},E.__r=0,c=Math.random().toString(8),l=`__d`+c,u=`__a`+c,d=/(PointerCapture)$|Capture$/i,f=0,p=ce(!1),m=ce(!0);var ve,O,ye,be,xe=0,Se=[],k=n,Ce=k.__b,we=k.__r,Te=k.diffed,Ee=k.__c,De=k.unmount,Oe=k.__;function ke(e,t){k.__h&&k.__h(O,e,xe||t),xe=0;var n=O.__H||(O.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function A(e){return xe=1,Ae(Be,e)}function Ae(e,t,n){var r=ke(ve++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Be(void 0,t),function(e){var t=r.__N?r.__N[0]:r.__[0],n=r.t(t,e);t!==n&&(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=O,!O.__f)){var i=function(e,t,n){if(!r.__c.__H)return!0;var i=!1,o=r.__c.props!==e;if(r.__c.__H.__.some(function(e){if(e.__N){i=!0;var t=e.__[0];e.__=e.__N,e.__N=void 0,t!==e.__[0]&&(o=!0)}}),a){var s=a.call(this,e,t,n);return i?s||o:s}return!i||o};O.__f=!0;var a=O.shouldComponentUpdate,o=O.componentWillUpdate;O.componentWillUpdate=function(e,t,n){if(this.__e){var r=a;a=void 0,i(e,t,n),a=r}o&&o.call(this,e,t,n)},O.shouldComponentUpdate=i}return r.__N||r.__}function je(e,t){var n=ke(ve++,3);!k.__s&&ze(n.__H,t)&&(n.__=e,n.u=t,O.__H.__h.push(n))}function Me(e){return xe=5,Ne(function(){return{current:e}},[])}function Ne(e,t){var n=ke(ve++,7);return ze(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Pe(){for(var e;e=Se.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Le),t.__h.some(Re),t.__h=[]}catch(n){t.__h=[],k.__e(n,e.__v)}}}k.__b=function(e){O=null,Ce&&Ce(e)},k.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Oe&&Oe(e,t)},k.__r=function(e){we&&we(e),ve=0;var t=(O=e.__c).__H;t&&(ye===O?(t.__h=[],O.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})):(t.__h.some(Le),t.__h.some(Re),t.__h=[],ve=0)),ye=O},k.diffed=function(e){Te&&Te(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Se.push(t)!==1&&be===k.requestAnimationFrame||((be=k.requestAnimationFrame)||Ie)(Pe)),t.__H.__.some(function(e){e.u&&=(e.__H=e.u,void 0)})),ye=O=null},k.__c=function(e,t){t.some(function(e){try{e.__h.some(Le),e.__h=e.__h.filter(function(e){return!e.__||Re(e)})}catch(n){t.some(function(e){e.__h&&=[]}),t=[],k.__e(n,e.__v)}}),Ee&&Ee(e,t)},k.unmount=function(e){De&&De(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(e){try{Le(e)}catch(e){t=e}}),n.__H=void 0,t&&k.__e(t,n.__v))};var Fe=typeof requestAnimationFrame==`function`;function Ie(e){var t,n=function(){clearTimeout(r),Fe&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Fe&&(t=requestAnimationFrame(n))}function Le(e){var t=O,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),O=t}function Re(e){var t=O;e.__c=e.__(),O=t}function ze(e,t){return!e||e.length!==t.length||t.some(function(t,n){return t!==e[n]})}function Be(e,t){return typeof t==`function`?t(e):t}var Ve=`2026-11-30.1`,j=1e4,He=[`ok`,`missing_ref`,`degraded`],Ue=[`original`,`taotao`],We=[`first`,`last`,`strongest`,`weakest`,`closest`];function M(e){if(typeof e!=`object`||!e||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return!(t!==Object.prototype&&t!==null||Object.prototype.hasOwnProperty.call(e,`__proto__`)||Object.prototype.hasOwnProperty.call(e,`constructor`)||Object.prototype.hasOwnProperty.call(e,`prototype`))}function Ge(e){return{ok:!0,value:e}}function N(e){return{ok:!1,issues:e}}function Ke(e,t,n){(typeof e!=`string`||e.trim().length===0)&&n.push({path:t,code:`ERR_VAL_TYPE`,message:`${t} must be a non-empty string`})}function P(e,t,n,r,i){typeof e==`number`?Number.isFinite(e)?Object.is(e,-0)?r.push({path:t,code:`ERR_VAL_NEGATIVE_ZERO`,message:`${t} must not be -0`}):n&&!Number.isSafeInteger(e)?r.push({path:t,code:`ERR_VAL_NON_INTEGER`,message:`${t} must be a safe integer`}):(i?.min!==void 0&&e<i.min&&r.push({path:t,code:`ERR_VAL_OUT_OF_RANGE`,message:`${t} must be >= ${i.min}`}),i?.max!==void 0&&e>i.max&&r.push({path:t,code:`ERR_VAL_OUT_OF_RANGE`,message:`${t} must be <= ${i.max}`})):r.push({path:t,code:`ERR_VAL_NON_FINITE`,message:`${t} must be finite`}):r.push({path:t,code:`ERR_VAL_TYPE`,message:`${t} must be a number`})}function qe(e,t=`rulesetId`){return typeof e==`string`&&Ue.includes(e)?Ge(e):N([{path:t,code:`ERR_VAL_UNKNOWN_RULESET`,message:`${t} must be one of ${Ue.join(`, `)}`}])}function Je(e,t=`status`){return typeof e==`string`&&He.includes(e)?Ge(e):N([{path:t,code:`ERR_VAL_UNKNOWN_STATUS`,message:`${t} must be one of ${He.join(`, `)}`}])}var Ye=4,Xe=4,Ze=9;function Qe(){return{playerLevel:Xe,xp:0,shopOffers:[null,null,null,null],shopLocked:!1,bench:[],poolRemaining:{},props:{slow:0,bomb:0,heal:0},peachCore:{count:0,usedCount:0},synergies:[]}}function $e(e){return{datasetVersion:e.datasetVersion,simSnapshot:{...e.simSnapshot},lastStateHash:e.lastStateHash,autochess:Qe()}}function et(e,t,n){if(!M(e))n.push({path:t,code:`ERR_VAL_TYPE`,message:`${t} must be an object`});else for(let r of Object.keys(e))Ke(r,`${t} key`,n),P(e[r],`${t}.${r}`,!0,n,{min:0})}function tt(e){let t=[],n=`autochess`;if(!M(e))return N([{path:n,code:`ERR_VAL_TYPE`,message:`${n} must be an object`}]);if(P(e.playerLevel,`${n}.playerLevel`,!0,t,{min:Xe,max:Ze}),P(e.xp,`${n}.xp`,!0,t,{min:0}),typeof e.shopLocked!=`boolean`&&t.push({path:`${n}.shopLocked`,code:`ERR_VAL_TYPE`,message:`shopLocked must be boolean`}),!Array.isArray(e.shopOffers)||e.shopOffers.length!==Ye)t.push({path:`${n}.shopOffers`,code:`ERR_VAL_SCHEMA`,message:`shopOffers must have exactly ${Ye} slots`});else for(let r=0;r<Ye;r+=1){let i=e.shopOffers[r],a=`${n}.shopOffers[${r}]`;i!==null&&(M(i)?(P(i.slotIndex,`${a}.slotIndex`,!0,t,{min:r,max:r}),P(i.unitDefId,`${a}.unitDefId`,!0,t,{min:1}),P(i.tier,`${a}.tier`,!0,t,{min:1,max:3}),P(i.costGold,`${a}.costGold`,!0,t,{min:0})):t.push({path:a,code:`ERR_VAL_TYPE`,message:`offer must be an object or null`}))}if(!Array.isArray(e.bench))t.push({path:`${n}.bench`,code:`ERR_VAL_TYPE`,message:`bench must be an array`});else for(let r=0;r<e.bench.length;r+=1){let i=e.bench[r],a=`${n}.bench[${r}]`;M(i)?(P(i.instanceId,`${a}.instanceId`,!0,t,{min:1}),P(i.unitDefId,`${a}.unitDefId`,!0,t,{min:1}),P(i.star,`${a}.star`,!0,t,{min:1,max:3}),i.location!==`board`&&i.location!==`bench`&&t.push({path:`${a}.location`,code:`ERR_VAL_SCHEMA`,message:`invalid location`}),i.slotIndex!==null&&P(i.slotIndex,`${a}.slotIndex`,!0,t,{min:0})):t.push({path:a,code:`ERR_VAL_TYPE`,message:`unit must be an object`})}if(et(e.poolRemaining,`${n}.poolRemaining`,t),!M(e.props))t.push({path:`${n}.props`,code:`ERR_VAL_TYPE`,message:`props must be an object`});else for(let r of[`slow`,`bomb`,`heal`])P(e.props[r],`${n}.props.${r}`,!0,t,{min:0});if(M(e.peachCore)?(P(e.peachCore.count,`${n}.peachCore.count`,!0,t,{min:0}),P(e.peachCore.usedCount,`${n}.peachCore.usedCount`,!0,t,{min:0})):t.push({path:`${n}.peachCore`,code:`ERR_VAL_TYPE`,message:`peachCore must be an object`}),!Array.isArray(e.synergies))t.push({path:`${n}.synergies`,code:`ERR_VAL_TYPE`,message:`synergies must be an array`});else for(let r=0;r<e.synergies.length;r+=1){let i=e.synergies[r],a=`${n}.synergies[${r}]`;M(i)?(Ke(i.synergyId,`${a}.synergyId`,t),P(i.activeUnits,`${a}.activeUnits`,!0,t,{min:0}),i.activeTierIndex!==null&&P(i.activeTierIndex,`${a}.activeTierIndex`,!0,t,{min:0})):t.push({path:a,code:`ERR_VAL_TYPE`,message:`synergy must be an object`})}return t.length===0?Ge(e):N(t)}var nt=[`BuildTower`,`UpgradeTower`,`SellTower`,`StartWave`,`SetSpeed`,`SetTargetPriority`,`SwitchRuleset`],rt=[`BuyUnit`,`SellUnit`,`Reroll`,`BuyXP`,`Place`,`Merge`,`UseProp`],it=[`MoveSlideTower`];[...nt,...rt,...it];var at=[`level_start`,`wave_end`,`settlement`],ot=/^[0-9a-f]{64}$/,st=new Set([`prep`,`wave_active`,`between_waves`,`victory`,`defeat`]);function ct(e,t,n){if(!Array.isArray(e)||e.length!==4)n.push({path:t,code:`ERR_VAL_SCHEMA`,message:`${t} must be a 4-element tuple`});else for(let r=0;r<4;r+=1)P(e[r],`${t}[${r}]`,!0,n,{min:0,max:0xffffffff})}function lt(e){let t=[];if(!M(e)||typeof e.type!=`string`)return N([{path:`command`,code:`ERR_VAL_TYPE`,message:`command must be an object with string type`}]);switch(e.type){case`BuildTower`:P(e.slotId,`command.slotId`,!0,t,{min:0}),P(e.towerId,`command.towerId`,!0,t,{min:1});break;case`UpgradeTower`:case`SellTower`:P(e.towerEntityId,`command.towerEntityId`,!0,t,{min:1});break;case`StartWave`:e.waveIndex!==void 0&&P(e.waveIndex,`command.waveIndex`,!0,t,{min:1});break;case`SetSpeed`:e.speed!==1&&e.speed!==2&&e.speed!==3&&t.push({path:`command.speed`,code:`ERR_VAL_OUT_OF_RANGE`,message:`speed must be 1, 2, or 3`});break;case`SetTargetPriority`:P(e.towerEntityId,`command.towerEntityId`,!0,t,{min:1}),typeof e.priority==`string`&&We.includes(e.priority)||t.push({path:`command.priority`,code:`ERR_VAL_SCHEMA`,message:`invalid target priority`});break;case`SwitchRuleset`:{let n=qe(e.rulesetId,`command.rulesetId`);n.ok||t.push(...n.issues);break}case`BuyUnit`:P(e.unitDefId,`command.unitDefId`,!0,t,{min:1}),P(e.costFp,`command.costFp`,!0,t,{min:0}),e.powerFp!==void 0&&P(e.powerFp,`command.powerFp`,!0,t,{min:0});break;case`SellUnit`:P(e.unitId,`command.unitId`,!0,t,{min:1});break;case`Reroll`:e.costFp!==void 0&&P(e.costFp,`command.costFp`,!0,t,{min:0});break;case`BuyXP`:e.costFp!==void 0&&P(e.costFp,`command.costFp`,!0,t,{min:0}),e.xpGain!==void 0&&P(e.xpGain,`command.xpGain`,!0,t,{min:1});break;case`Place`:P(e.unitId,`command.unitId`,!0,t,{min:1}),P(e.slotIndex,`command.slotIndex`,!0,t,{min:0});break;case`Merge`:if(!Array.isArray(e.unitIds)||e.unitIds.length!==3)t.push({path:`command.unitIds`,code:`ERR_VAL_SCHEMA`,message:`unitIds must be 3 safe ints`});else for(let n=0;n<3;n+=1)P(e.unitIds[n],`command.unitIds[${n}]`,!0,t,{min:1});break;case`UseProp`:e.propId!==`slow`&&e.propId!==`bomb`&&e.propId!==`heal`&&t.push({path:`command.propId`,code:`ERR_VAL_SCHEMA`,message:`invalid propId`}),e.targetSlot!==void 0&&P(e.targetSlot,`command.targetSlot`,!0,t,{min:0});break;case`MoveSlideTower`:P(e.trackId,`command.trackId`,!0,t,{min:0}),P(e.targetCellIndex,`command.targetCellIndex`,!0,t,{min:0});break;default:t.push({path:`command.type`,code:`ERR_VAL_UNKNOWN_COMMAND`,message:`unknown command "${e.type}"`})}return t.length===0?Ge(e):N(t)}function ut(e){let t=[];if(!M(e))return N([{path:`queuedCommand`,code:`ERR_VAL_TYPE`,message:`must be an object`}]);P(e.tick,`queuedCommand.tick`,!0,t,{min:0}),P(e.seq,`queuedCommand.seq`,!0,t,{min:0});let n=lt(e);return n.ok||t.push(...n.issues),t.length===0?Ge(e):N(t)}function dt(e){let t=[];if(!M(e))return N([{path:`saveEnvelope`,code:`ERR_VAL_TYPE`,message:`saveEnvelope must be an object`}]);if(P(e.schemaVersion,`saveEnvelope.schemaVersion`,!0,t,{min:1,max:4}),P(e.savedAtTick,`saveEnvelope.savedAtTick`,!0,t,{min:0}),typeof e.checkpointKind==`string`&&at.includes(e.checkpointKind)||t.push({path:`saveEnvelope.checkpointKind`,code:`ERR_VAL_SCHEMA`,message:`invalid checkpointKind`}),typeof e.checksum==`string`&&ot.test(e.checksum)||t.push({path:`saveEnvelope.checksum`,code:`ERR_VAL_SCHEMA`,message:`checksum must be 64-char hex`}),!M(e.payload))t.push({path:`saveEnvelope.payload`,code:`ERR_VAL_TYPE`,message:`payload must be an object`});else if(e.schemaVersion===1||e.schemaVersion===2){let n=e.payload;if(P(n.levelSeed,`saveEnvelope.payload.levelSeed`,!0,t),P(n.runSeed,`saveEnvelope.payload.runSeed`,!0,t),P(n.wave,`saveEnvelope.payload.wave`,!0,t,{min:0}),P(n.goldFp,`saveEnvelope.payload.goldFp`,!0,t,{min:0}),P(n.carrotHpFp,`saveEnvelope.payload.carrotHpFp`,!0,t,{min:0}),!Array.isArray(n.units))t.push({path:`saveEnvelope.payload.units`,code:`ERR_VAL_TYPE`,message:`units must be an array`});else for(let e=0;e<n.units.length;e+=1){let r=n.units[e],i=`saveEnvelope.payload.units[${e}]`;M(r)?(P(r.id,`${i}.id`,!0,t,{min:1}),P(r.defId,`${i}.defId`,!0,t,{min:1}),P(r.star,`${i}.star`,!0,t,{min:1}),r.slotIndex!==null&&P(r.slotIndex,`${i}.slotIndex`,!0,t,{min:0})):t.push({path:i,code:`ERR_VAL_TYPE`,message:`unit must be an object`})}if(e.schemaVersion===2){if(P(n.xp,`saveEnvelope.payload.xp`,!0,t,{min:0}),P(n.level,`saveEnvelope.payload.level`,!0,t,{min:1}),!Array.isArray(n.shopOfferings))t.push({path:`saveEnvelope.payload.shopOfferings`,code:`ERR_VAL_TYPE`,message:`must be array`});else for(let e=0;e<n.shopOfferings.length;e+=1)P(n.shopOfferings[e],`saveEnvelope.payload.shopOfferings[${e}]`,!0,t,{min:1});M(n.rngStates)?(ct(n.rngStates.shop,`saveEnvelope.payload.rngStates.shop`,t),ct(n.rngStates.combat,`saveEnvelope.payload.rngStates.combat`,t)):t.push({path:`saveEnvelope.payload.rngStates`,code:`ERR_VAL_TYPE`,message:`must be object`})}}else if(e.schemaVersion===3||e.schemaVersion===4){if(Ke(e.payload.datasetVersion,`saveEnvelope.payload.datasetVersion`,t),typeof e.payload.lastStateHash==`string`&&ot.test(e.payload.lastStateHash)||t.push({path:`saveEnvelope.payload.lastStateHash`,code:`ERR_VAL_SCHEMA`,message:`lastStateHash must be 64-char hex`}),!M(e.payload.simSnapshot))t.push({path:`saveEnvelope.payload.simSnapshot`,code:`ERR_VAL_TYPE`,message:`simSnapshot must be an object`});else{let n=e.payload.simSnapshot,r=`saveEnvelope.payload.simSnapshot`;Ke(n.datasetVersion,`${r}.datasetVersion`,t),Ke(n.stageId,`${r}.stageId`,t);let i=qe(n.rulesetId,`${r}.rulesetId`);i.ok||t.push(...i.issues),P(n.tick,`${r}.tick`,!0,t,{min:0}),P(n.levelSeed,`${r}.levelSeed`,!0,t),P(n.runSeed,`${r}.runSeed`,!0,t),typeof n.phase==`string`&&st.has(n.phase)||t.push({path:`${r}.phase`,code:`ERR_VAL_SCHEMA`,message:`invalid phase`}),n.speedMultiplier!==1&&n.speedMultiplier!==2&&n.speedMultiplier!==3&&t.push({path:`${r}.speedMultiplier`,code:`ERR_VAL_OUT_OF_RANGE`,message:`must be 1 or 2`}),P(n.wave,`${r}.wave`,!0,t,{min:0}),P(n.totalWaves,`${r}.totalWaves`,!0,t,{min:0}),typeof n.waveActive!=`boolean`&&t.push({path:`${r}.waveActive`,code:`ERR_VAL_TYPE`,message:`waveActive must be boolean`}),P(n.goldFp,`${r}.goldFp`,!0,t,{min:0}),P(n.carrotHpFp,`${r}.carrotHpFp`,!0,t,{min:0}),P(n.carrotMaxHpFp,`${r}.carrotMaxHpFp`,!0,t,{min:1}),M(n.rng)?(ct(n.rng.shop,`${r}.rng.shop`,t),ct(n.rng.combat,`${r}.rng.combat`,t),ct(n.rng.decor,`${r}.rng.decor`,t)):t.push({path:`${r}.rng`,code:`ERR_VAL_TYPE`,message:`rng must be an object`})}if(e.schemaVersion===4){let n=tt(e.payload.autochess);n.ok||t.push(...n.issues)}}return t.length===0?Ge(e):N(t)}function ft(e){let t=[];if(!M(e))return N([{path:`bakedClip`,code:`ERR_VAL_TYPE`,message:`must be an object`}]);Ke(e.clipId,`bakedClip.clipId`,t),Ke(e.sourcePath,`bakedClip.sourcePath`,t),Ke(e.armatureName,`bakedClip.armatureName`,t);let n=Je(e.status,`bakedClip.status`);return n.ok||t.push(...n.issues),Array.isArray(e.movements)||t.push({path:`bakedClip.movements`,code:`ERR_VAL_TYPE`,message:`movements must be an array`}),Array.isArray(e.missingRefs)||t.push({path:`bakedClip.missingRefs`,code:`ERR_VAL_TYPE`,message:`missingRefs must be an array`}),Array.isArray(e.danglingConfigRefs)||t.push({path:`bakedClip.danglingConfigRefs`,code:`ERR_VAL_TYPE`,message:`must be an array`}),t.length===0?Ge(e):N(t)}function pt(e){let t=[];return M(e)?(e.manifestVersion!==`1.0.0`&&t.push({path:`assetManifest.manifestVersion`,code:`ERR_VAL_SCHEMA`,message:`must be "1.0.0"`}),Ke(e.datasetVersion,`assetManifest.datasetVersion`,t),e.packMode!==`original`&&e.packMode!==`geometric_fallback`&&t.push({path:`assetManifest.packMode`,code:`ERR_VAL_SCHEMA`,message:`invalid packMode`}),Ke(e.generatedAt,`assetManifest.generatedAt`,t),Array.isArray(e.atlases)||t.push({path:`assetManifest.atlases`,code:`ERR_VAL_TYPE`,message:`atlases must be an array`}),Array.isArray(e.clips)||t.push({path:`assetManifest.clips`,code:`ERR_VAL_TYPE`,message:`clips must be an array`}),Array.isArray(e.maps)||t.push({path:`assetManifest.maps`,code:`ERR_VAL_TYPE`,message:`maps must be an array`}),P(e.caseNormalizationCount,`assetManifest.caseNormalizationCount`,!0,t,{min:0}),P(e.missingRefCount,`assetManifest.missingRefCount`,!0,t,{min:0}),P(e.degradedCount,`assetManifest.degradedCount`,!0,t,{min:0}),t.length===0?Ge(e):N(t)):N([{path:`assetManifest`,code:`ERR_VAL_TYPE`,message:`must be an object`}])}var mt={first:`最前目标`,last:`最后目标`,strongest:`最高血量`,weakest:`最低血量`,closest:`最近目标`},ht=We.map(e=>({value:e,label:mt[e]}));function gt(e){if(!Number.isFinite(e))return 0;let t=Math.trunc(e/j);return t<=0?0:t}function _t(e){return We.includes(e)}function vt(e,t,n){let r=t&&t.overrideOpenTurretIds!==null?t.overrideOpenTurretIds:t===void 0||t.enforceStageOpenTurrets?e?.openTurretIds??[]:n.listTowerIds(),i=new Set,a=[];for(let e of r)!i.has(e)&&n.getTower(e)!==void 0&&(i.add(e),a.push(e));return a}function yt(e){if(e===null)return{visible:!0,status:`degraded`,packMode:`geometric_fallback`,okCount:0,missingRefCount:0,degradedCount:0,caseMismatchCount:0,missingKeys:[],label:`几何降级模式`,detail:`未提供资源健康摘要，使用几何回退渲染`};let t=[...e.missingKeys];if(e.missingRefCount>0)return{visible:!0,status:`missing_ref`,packMode:e.packMode,okCount:e.okCount,missingRefCount:e.missingRefCount,degradedCount:e.degradedCount,caseMismatchCount:e.caseMismatchCount,missingKeys:t,label:`资源缺失 (${e.missingRefCount})`,detail:`模式: ${e.packMode} · 缺失 ${e.missingRefCount} · 降级 ${e.degradedCount}`};if(e.packMode===`geometric_fallback`||e.degradedCount>0||e.caseMismatchCount>0){let n=e.packMode===`geometric_fallback`?`几何降级模式`:e.degradedCount>0?`资源降级 (${e.degradedCount})`:`大小写修正 (${e.caseMismatchCount})`;return{visible:!0,status:`degraded`,packMode:e.packMode,okCount:e.okCount,missingRefCount:e.missingRefCount,degradedCount:e.degradedCount,caseMismatchCount:e.caseMismatchCount,missingKeys:t,label:n,detail:`模式: ${e.packMode} · 正常 ${e.okCount} · 降级 ${e.degradedCount} · 大小写修正 ${e.caseMismatchCount}`}}return{visible:!0,status:`ok`,packMode:e.packMode,okCount:e.okCount,missingRefCount:0,degradedCount:0,caseMismatchCount:0,missingKeys:[],label:`原版资源正常`,detail:`模式: ${e.packMode} · 正常 ${e.okCount}`}}function bt(e,t,n,r){let i=r.getTower(e.towerId),a=i?.levels[e.level-1],o=e.level>=3,s=i===void 0?void 0:e.level===1?i.levels[1]:e.level===2?i.levels[2]:void 0,c=s?s.needMoney:null,l=c===null?null:c*j,u=l!==null&&(Number.isFinite(t)&&t>0?t:0)>=l,d=null;n?d=`stage_ended`:o?d=`max_level`:l===null?d=`missing_def`:u||(d=`insufficient_gold`);let f=(a?.sellMoneyList[0]??0)*j,p=Number.isFinite(e.sellRefundFp)&&e.sellRefundFp>0?e.sellRefundFp:f,m=gt(p);return{entityId:e.entityId,towerId:e.towerId,slotId:e.slotId,name:i?.name??`炮塔 ${e.towerId}`,code:i?.code??`tower_${e.towerId}`,level:e.level,isMaxLevel:o,power:a?.power??0,rangePx:a?.rangePx??0,attackFreqMs:a?.attackFreqMs??0,targetPriority:e.targetPriority,priorityOptions:ht,priorityDisabled:n,upgrade:{cost:c,costFp:l,canAfford:u,disabled:d!==null,disabledReason:d,label:o?`MAX`:c===null?`不可升级`:`升级 (${c})`},sell:{refund:m,refundFp:p,disabled:n,disabledReason:n?`stage_ended`:null,label:`出售 (+${m})`}}}function xt(e,t,n,r,i,a){let o=a?.selectedTowerEntityId==null?void 0:e.towers.find(e=>e.entityId===a.selectedTowerEntityId),s=o===void 0?a?.selectedSlotId??null:o.slotId,c=o??(s===null?void 0:e.towers.find(e=>e.slotId===s)),l=t?i.getMapLayout(t.mapId):void 0,u=s===null?void 0:a?.runtimeSlots?.find(e=>e.slotId===s)??l?.lpobSlots.find(e=>e.slotId===s),d=s===null?null:u?.name??`槽位 #${s}`;if(c!==void 0)return{mode:`tower`,slotId:c.slotId,slotLabel:d,buildOptions:[],selectedTower:bt(c,e.goldFp,r,i),hintText:``};if(s!==null&&Number.isInteger(s)&&s>=0&&(l===void 0||u!==void 0)){let a=Number.isFinite(e.goldFp)&&e.goldFp>0?e.goldFp:0,o=vt(t,n,i),c=[];for(let e of o){let t=i.getTower(e);if(!t)continue;let n=t.levels[0],o=n.needMoney,s=o*j,l=a>=s,u=r?`stage_ended`:l?null:`insufficient_gold`;c.push({towerId:t.id,code:t.code,name:t.name,attackKind:t.attackKind,cost:o,costFp:s,power:n.power,rangePx:n.rangePx,attackFreqMs:n.attackFreqMs,canAfford:l,disabled:u!==null,disabledReason:u,assetBindingStatus:t.assetProvenance.bindingStatus??`verified`,testId:`btn-build-${t.id}`})}return{mode:`build`,slotId:s,slotLabel:d,buildOptions:c,selectedTower:null,hintText:c.length===0?`当前规则下无可用炮塔`:`选择炮塔建造于 ${d}`}}return{mode:`empty`,slotId:null,slotLabel:null,buildOptions:[],selectedTower:null,hintText:`点击战场上的空槽位建塔，或点击已有炮塔进行升级与出售`}}function St(e,t,n,r){let i=e.phase===`victory`,a=e.phase===`defeat`,o=i||a,s=null;if(i){let t=r.indexOf(e.stageId);t>=0&&t+1<r.length&&(s=r[t+1]??null)}let c=0;i&&(c=t.leakCount===0?3:t.carrotMaxHp>0&&t.carrotHp*2>=t.carrotMaxHp?2:1);let l=e.checkpoints.length>0?e.checkpoints[e.checkpoints.length-1]:void 0,u=l!==void 0&&l.hash.length>0?l.hash:null,d=l!==void 0&&u!==null&&Number.isFinite(l.tick)?Math.max(0,Math.trunc(l.tick)):null;return{visible:o,outcome:i?`victory`:a?`defeat`:null,title:i?`关卡胜利`:a?`防线失守`:``,stageId:e.stageId,rulesetId:e.rulesetId,rulesetLabel:n,stars:c,score:t.score,killCount:t.killCount,leakCount:t.leakCount,carrotHp:t.carrotHp,carrotMaxHp:t.carrotMaxHp,carrotHpText:t.carrotHpText,gold:t.gold,goldText:t.goldText,wave:t.wave,totalWaves:t.totalWaves,waveText:t.waveText,nextStageId:s,lastReplayHash:u,lastReplayTick:d}}function Ct(e){let t=e?.saveStatus;return!t||t.tone===`idle`||t.message.trim().length===0?{visible:!1,tone:`idle`,message:``,code:null}:{visible:!0,tone:t.tone,message:t.message,code:t.code??null}}function wt(e,t,n,r){let i=t.getStage(e.stageId),a=t.getRuleset(e.rulesetId),o=r?.availableStageIds&&r.availableStageIds.length>0?[...r.availableStageIds]:[...t.listStageIds()],s=e.phase===`victory`||e.phase===`defeat`,c=gt(e.goldFp),l=gt(e.carrotHpFp),u=gt(e.carrotMaxHpFp),d=Number.isFinite(e.wave)?Math.max(0,Math.trunc(e.wave)):0,f=Number.isFinite(e.totalWaves)?Math.max(0,Math.trunc(e.totalWaves)):0,p=Number.isFinite(e.score)?Math.max(0,Math.trunc(e.score)):0,m=Number.isFinite(e.killCount)?Math.max(0,Math.trunc(e.killCount)):0,h=Number.isFinite(e.leakCount)?Math.max(0,Math.trunc(e.leakCount)):0,g={stageId:e.stageId,phase:e.phase,tick:e.tick,gold:c,goldText:String(c),carrotHp:l,carrotMaxHp:u,carrotHpText:`${l} / ${u}`,wave:d,totalWaves:f,waveText:`${d} / ${f}`,score:p,scoreText:String(p),killCount:m,leakCount:h},_=null;s?_=`stage_ended`:e.waveActive?_=`wave_active`:(f===0||d>=f)&&(_=`all_waves_done`);let v=f>0?Math.min(f,d+1):0,y=r?.autoWaveCountdownSec??null,b=e.waveActive?`第 ${Math.max(1,d)} 波进行中`:f===0||d>=f?`波次已完成`:y!==null&&y>0?e.phase===`prep`?`立即出怪 (${y}s)`:`提前开波 (${y}s)`:`开始第 ${v} 波`,x=!!r?.paused,S=e.speedMultiplier===3?3:e.speedMultiplier===2?2:1,C=S===1?2:S===2?3:1,ee=e.rulesetId===`original`?`taotao`:`original`,te=a?.label??e.rulesetId,w=s?`stage_ended`:r?.allowRulesetSwitch===!1?`locked`:null,T={startWave:{disabled:_!==null,disabledReason:_,nextWaveNumber:v,label:b,autoWave:!!r?.autoWave,countdownSec:y},pause:{paused:x,disabled:s,disabledReason:s?`stage_ended`:null,label:x?`继续`:`暂停`},speed:{current:S,next:C,disabled:s,disabledReason:s?`stage_ended`:null,label:`${S}x`},levelSelect:{currentStageId:e.stageId,options:o.map(e=>({stageId:e,label:`关卡 ${e}`})),disabled:!1},rulesetToggle:{currentRulesetId:e.rulesetId,nextRulesetId:ee,label:te,disabled:w!==null,disabledReason:w},save:{disabled:!1,label:`存档`},load:{disabled:!1,label:`读档`},reset:{disabled:!1,label:`重开`},audio:{bgmMuted:!!r?.bgmMuted,sfxMuted:!!r?.sfxMuted}},ne=xt(e,i,a,s,t,r),E=yt(n),re=St(e,g,te,o),ie=Ct(r);return{datasetVersion:e.datasetVersion,isBattleEnded:s,resources:g,controls:T,slotPanel:ne,assetStatus:E,settlement:re,saveToast:ie,autoWaveCountdownSec:y}}function F(e){if(typeof e==`object`&&e&&!Object.isFrozen(e)){Object.freeze(e);for(let t of Object.keys(e)){let n=e[t];typeof n==`object`&&n&&F(n)}}return e}var Tt=F({grade:`A`,evidenceIds:[`EV.CONFIG.MONSTER`,`EV.MONSTER.DAMAGEHP`],note:`Exact stage_monster_proto.txt stats; 1_1 damagehp=1 verified statically in T5 (DEC-029).`}),I=F({grade:`A`,evidenceIds:[`EV.CONFIG.MONSTER`],note:`Exact stage_monster_proto.txt stats (dataset 2026-11-30.1).`});function Et(e,t){return F({grade:`B`,evidenceIds:[`EV.ASSET.MONSTER.FRAMES`],bindingStatus:`verified`,note:`${e} -> ${t}%d.png frame set Grade A, Theme1/Monsters.plist theme link Grade B (T4 DEC-028).`})}function Dt(e){return F({grade:`C`,evidenceIds:[`EV.ASSET.MONSTER.FRAMES`],bindingStatus:`unverified_static_binding`,unknownIds:[`UNK-ASSET-002`],note:`Enemy ${e} sprite atlas binding not statically closed in T4 (UNK-ASSET-002 partial, DEC-028).`})}function L(e,t,n,r,i,a,o,s,c,l,u,d,f){return F({id:e,name:t,type:n,kind:r,baseHp:i,hpRatio:a,damageHp:o,moveSpeed:s,deadMoney:c,deadScore:l,skillId:u,assetKey:`enemy_${e}`,statsProvenance:d,assetProvenance:f})}var Ot=L(301,`工厂小怪A`,1,`normal`,10,1e3,1,120,14,50,0,Tt,Et(301,`LM1`)),kt=L(302,`工厂小怪B`,1,`normal`,10,1e3,1,120,14,50,0,Tt,Et(302,`LM2`)),At=L(303,`工厂小怪C`,1,`normal`,10,1e3,1,120,14,50,0,Tt,Et(303,`LM3`)),jt=L(304,`疾速小怪A`,2,`fast`,10,700,1,200,14,50,0,I,Dt(304)),Mt=L(305,`疾速小怪B`,2,`fast`,10,700,1,200,14,50,0,I,Dt(305)),Nt=L(306,`重甲小怪`,3,`heavy`,10,1200,1,100,14,50,0,I,Dt(306)),Pt=L(307,`精英怪A`,4,`boss_small`,1e3,18,2,120,168,100,0,I,Dt(307)),Ft=L(308,`中速精英怪B`,4,`boss_small`,1e3,18,2,120,168,100,0,I,Dt(308)),It=L(309,`中速精英怪C`,4,`boss_small`,1e3,18,2,120,168,100,0,I,Et(309,`LMS3`)),Lt=L(310,`疾速精英怪`,5,`boss_small`,1e3,12,2,200,168,100,0,I,Dt(310)),Rt=L(312,`重甲精英怪`,6,`boss_small`,1e3,20,2,100,168,100,0,I,Dt(312)),zt=L(311,`疾速精英怪B`,5,`boss_small`,1e3,12,2,200,168,100,0,I,Dt(311)),Bt=L(313,`分裂重甲怪A`,7,`boss_small`,10,1e3,3,100,88,100,0,I,Dt(313)),Vt=L(314,`分裂重甲怪B`,7,`boss_small`,10,1e3,3,100,88,100,0,I,Dt(314)),Ht=L(316,`分裂重甲怪D`,7,`boss_small`,10,1e3,3,100,88,100,0,I,Dt(316)),Ut=L(323,`工厂巨型大怪`,9,`boss_big`,1e3,40,2,80,268,200,0,I,Et(323,`BM1`)),Wt=L(327,`工厂Boss`,10,`boss_big`,1e3,25,99,10,999,0,0,I,Et(327,`BM1`));F([301,302,303,304,305]),F([306,307,310,312]);var Gt=F([Ot,kt,At,jt,Mt,Nt,Pt,Lt,Rt]),Kt=F(Gt.map(e=>e.id)),qt=F([...Gt,Ft,It,zt,Bt,Vt,Ht,Ut,Wt]),Jt=F(qt.map(e=>e.id)),Yt=new Map(qt.map(e=>[e.id,e]));function Xt(e){return Yt.get(e)}var Zt=1e3;function R(e,t){let n=e*1e3;return t.map((e,t)=>{let r=e.map(([e,t,n,r])=>({monsterId:e,count:t,spawnIntervalMs:Zt,entryRatio:r}));return{waveIndex:t+1,waveIntervalMs:n,groups:[{groupIndex:0,entries:r}]}})}var Qt=F({stageId:`1_1`,levelId:`LVL.main.1_1`,themeId:1,stageType:1,mapId:`1001`,waveTableId:10101,initMoney:1e3,propMoney:210,monsterHpRatio:7e3,mapMonsterHpRatio:9090,propHpRatio:5e3,openTurretIds:[201],ratioTurretIds:[],waves:R(3,[[[301,5,1,0]],[[302,6,1,0]],[[303,8,1,0]],[[301,5,1,0],[302,5,1,0],[303,5,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`,`EV.TMX.INDEX`],note:`Exact main_stage_proto[1_1], main_stage_map_proto[1001], main_stage_wave_proto[10101].`}}),$t=F({stageId:`1_2`,levelId:`LVL.main.1_2`,themeId:1,stageType:1,mapId:`1002`,waveTableId:10102,initMoney:1800,propMoney:560,monsterHpRatio:8e3,mapMonsterHpRatio:12915,propHpRatio:7e3,openTurretIds:[201,205],ratioTurretIds:[],waves:R(3,[[[301,2,1,300],[304,4,1,300],[303,2,1,300]],[[302,5,1,0],[303,5,1,0]],[[304,5,1,0],[305,5,1,0]],[[305,5,1,0],[304,5,1,0]],[[307,2,1,90],[310,2,1,90]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`,`EV.TMX.INDEX`],note:`Exact main_stage_proto[1_2], main_stage_map_proto[1002], main_stage_wave_proto[10102].`}}),en=F({stageId:`1_3`,levelId:`LVL.main.1_3`,themeId:1,stageType:1,mapId:`1003`,waveTableId:10103,initMoney:1250,propMoney:1220,monsterHpRatio:12e3,mapMonsterHpRatio:13125,propHpRatio:5e3,openTurretIds:[201,205],ratioTurretIds:[],waves:R(3,[[[301,4,1,0],[304,4,1,0]],[[302,4,1,0],[306,4,1,0]],[[304,4,1,0],[306,4,1,0]],[[304,4,1,0],[304,4,1,0]],[[312,2,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`,`EV.TMX.INDEX`],note:`Exact main_stage_proto[1_3], main_stage_map_proto[1003], main_stage_wave_proto[10103].`}}),tn=F({stageId:`1_4`,levelId:`LVL.main.1_4`,themeId:1,stageType:1,mapId:`1004`,waveTableId:10104,initMoney:9999,autochessInitMoney:1500,propMoney:4340,monsterHpRatio:7e3,mapMonsterHpRatio:10355,propHpRatio:1e4,openTurretIds:[201,202,205],ratioTurretIds:[],waves:R(3,[[[301,8,1,0],[302,8,1,0]],[[303,10,1,0],[306,6,1,0]],[[304,6,1,0],[305,6,1,0]],[[310,2,1,0],[307,2,1,0]],[[312,5,1,0]],[[310,4,1,90],[308,4,1,90]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_4], main_stage_map_proto[1004], main_stage_wave_proto[10104]; autochessInitMoney calibrated to 1500g.`}}),nn=F({stageId:`1_5`,levelId:`LVL.main.1_5`,themeId:1,stageType:1,mapId:`1005`,waveTableId:10105,initMoney:1800,autochessInitMoney:1800,propMoney:4200,monsterHpRatio:7e3,mapMonsterHpRatio:10925,propHpRatio:5e3,openTurretIds:[201,202,205],ratioTurretIds:[],waves:R(3,[[[301,6,1,0],[302,4,1,0]],[[302,4,1,0],[303,6,1,0]],[[303,6,1,0],[302,2,1,0]],[[303,6,1,0],[306,2,1,0]],[[304,6,1,0],[305,2,1,0]],[[304,5,1,0],[310,1,1,90]],[[305,4,1,0],[306,4,1,0]],[[310,1,1,70],[312,2,1,70]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_5], main_stage_map_proto[1005], main_stage_wave_proto[10105]; autochessInitMoney calibrated to 1800g.`}}),rn=F({stageId:`1_6`,levelId:`LVL.main.1_6`,themeId:1,stageType:1,mapId:`1006`,waveTableId:10106,initMoney:1e3,autochessInitMoney:1350,propMoney:3080,monsterHpRatio:9e3,mapMonsterHpRatio:12300,propHpRatio:6e3,openTurretIds:[201,202,205,206],ratioTurretIds:[],waves:R(3,[[[301,6,1,0],[302,4,1,0]],[[306,6,1,0],[302,4,1,0]],[[303,5,1,0],[301,5,1,0]],[[306,2,1,0],[301,8,1,0]],[[312,2,1,0],[308,4,1,0]],[[302,5,1,0],[302,5,1,0]],[[303,5,1,0],[306,5,1,0],[305,2,1,0]],[[306,8,1,0],[312,2,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_6], main_stage_map_proto[1006], main_stage_wave_proto[10106]; autochessInitMoney calibrated to 1350g.`}}),an=F({stageId:`1_7`,levelId:`LVL.main.1_7`,themeId:1,stageType:1,mapId:`1007`,waveTableId:10107,initMoney:1e3,autochessInitMoney:1500,propMoney:2140,monsterHpRatio:7e3,mapMonsterHpRatio:10925,propHpRatio:8e3,openTurretIds:[201,202,205,206],ratioTurretIds:[],waves:R(3,[[[301,6,1,0],[302,4,1,0]],[[304,4,1,0],[303,6,1,0]],[[306,10,1,0]],[[301,8,1,0],[303,4,1,0]],[[306,4,1,0],[303,8,1,0]],[[302,8,1,0],[307,2,1,0]],[[304,7,1,0],[305,5,1,0]],[[303,5,1,0],[302,10,1,0]],[[306,4,1,0],[304,6,1,0],[310,2,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_7], main_stage_map_proto[1007], main_stage_wave_proto[10107]; autochessInitMoney calibrated to 1500g.`}}),on=F({stageId:`1_8`,levelId:`LVL.main.1_8`,themeId:1,stageType:1,mapId:`1008`,waveTableId:10108,initMoney:1666,autochessInitMoney:1666,propMoney:6500,monsterHpRatio:6e3,mapMonsterHpRatio:10355,propHpRatio:5e3,openTurretIds:[201,202,203,205,206],ratioTurretIds:[],waves:R(3,[[[301,10,1,0]],[[302,10,1,0]],[[303,10,1,0]],[[304,10,1,0]],[[301,5,1,0],[302,5,1,0]],[[302,5,1,0],[303,5,1,0]],[[305,10,1,0]],[[301,5,1,0],[309,5,1,75]],[[323,1,1,70],[301,10,1,0]],[[303,5,1,0],[301,5,1,0],[310,2,1,70],[323,1,1,70]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_8], main_stage_map_proto[1008], main_stage_wave_proto[10108]; autochessInitMoney calibrated to 1666g.`}}),sn=F({stageId:`1_9`,levelId:`LVL.main.1_9`,themeId:1,stageType:1,mapId:`1009`,waveTableId:10109,initMoney:880,autochessInitMoney:1500,propMoney:2780,monsterHpRatio:7e3,mapMonsterHpRatio:12348,propHpRatio:6e3,openTurretIds:[201,202,203,205,206],ratioTurretIds:[],waves:R(3,[[[301,5,1,0],[302,5,1,0]],[[303,5,1,0],[302,5,1,0]],[[304,5,1,0],[306,5,1,0]],[[302,5,1,0],[303,5,1,0]],[[301,4,1,0],[302,4,1,0],[307,1,1,90]],[[301,6,1,0],[302,6,1,0]],[[303,6,1,0],[302,6,1,0]],[[304,6,1,0],[303,6,1,0]],[[303,8,1,0],[304,2,1,0]],[[301,8,1,0],[304,2,1,0]],[[303,8,1,0],[305,2,1,0]],[[302,6,1,85],[309,2,1,85]],[[309,1,1,0],[307,1,1,0],[308,1,1,0],[303,8,1,90]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_9], main_stage_map_proto[1009], main_stage_wave_proto[10109]; autochessInitMoney calibrated to 1500g.`}}),cn=F({stageId:`1_10`,levelId:`LVL.main.1_10`,themeId:1,stageType:1,mapId:`1010`,waveTableId:10110,initMoney:1200,autochessInitMoney:1500,propMoney:1340,monsterHpRatio:8e3,mapMonsterHpRatio:10165,propHpRatio:8e3,openTurretIds:[201,202,203,205,206],ratioTurretIds:[],waves:R(3,[[[301,5,1,0],[302,5,1,0]],[[302,5,1,0],[303,5,1,0]],[[303,5,1,0],[302,5,1,0]],[[306,2,1,0],[303,8,1,0]],[[307,2,1,0],[308,2,1,0]],[[306,5,1,0],[302,3,1,0],[304,2,1,0]],[[304,5,1,0],[306,5,1,0]],[[301,4,1,0],[302,4,1,0],[304,2,1,0]],[[309,2,1,0],[302,8,1,0]],[[303,5,1,0],[302,5,1,0],[301,5,1,0]],[[301,6,1,0],[302,6,1,0],[303,6,1,0]],[[303,5,1,0],[310,1,1,0],[306,5,1,0],[308,2,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_10], main_stage_map_proto[1010], main_stage_wave_proto[10110]; autochessInitMoney calibrated to 1500g.`}}),ln=F({stageId:`1_11`,levelId:`LVL.main.1_11`,themeId:1,stageType:1,mapId:`1011`,waveTableId:10111,initMoney:900,autochessInitMoney:1500,propMoney:5710,monsterHpRatio:6e3,mapMonsterHpRatio:11471,propHpRatio:8e3,openTurretIds:[201,202,203,204,205,206],ratioTurretIds:[],waves:R(3,[[[301,5,1,0],[302,5,1,0]],[[303,5,1,0],[301,5,1,0]],[[303,6,1,0],[302,4,1,0]],[[306,4,1,0],[303,8,1,0]],[[302,5,1,0],[301,5,1,0],[303,5,1,0]],[[307,2,1,0],[309,2,1,0],[303,5,1,0]],[[301,5,1,0],[302,5,1,0],[312,2,1,0]],[[301,5,1,0],[302,5,1,0]],[[305,6,1,0],[303,8,1,0]],[[310,4,1,0],[312,4,1,0]],[[303,6,1,0],[306,4,1,0]],[[301,8,1,0],[306,2,1,200],[305,4,1,0]],[[310,5,1,0],[301,5,1,0]],[[301,5,1,0],[306,5,1,0]],[[302,8,1,0],[307,2,1,0],[306,8,1,0],[311,1,1,0]],[[309,3,1,0],[308,3,1,0],[302,7,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_11], main_stage_map_proto[1011], main_stage_wave_proto[10111]; autochessInitMoney calibrated to 1500g.`}}),un=F({stageId:`1_12`,levelId:`LVL.main.1_12`,themeId:1,stageType:1,mapId:`1012`,waveTableId:10112,initMoney:1320,autochessInitMoney:1500,propMoney:5120,monsterHpRatio:7e3,mapMonsterHpRatio:9450,propHpRatio:7e3,openTurretIds:[201,202,203,204,205,206],ratioTurretIds:[],waves:R(3,[[[301,4,1,0],[302,4,1,0]],[[302,4,1,0],[303,4,1,0]],[[303,4,1,0],[306,4,1,0]],[[304,4,1,0],[305,4,1,0]],[[313,2,1,0],[302,6,1,0]],[[303,6,1,0],[305,2,1,0]],[[302,5,1,0],[302,5,1,0]],[[303,5,1,0],[306,5,1,0]],[[301,4,1,0],[302,4,1,0],[303,4,1,0]],[[312,4,1,0],[306,6,1,0]],[[303,8,1,0],[310,2,1,0],[312,2,1,0]],[[305,6,1,0],[304,4,1,0]],[[301,5,1,0],[302,5,1,0]],[[312,6,1,0],[310,2,1,0]],[[314,2,1,0],[305,6,1,0]],[[306,6,1,0],[312,2,1,120]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_12], main_stage_map_proto[1012], main_stage_wave_proto[10112]; autochessInitMoney calibrated to 1500g.`}}),dn=F({stageId:`1_13`,levelId:`LVL.main.1_13`,themeId:1,stageType:1,mapId:`1013`,waveTableId:10113,initMoney:1300,autochessInitMoney:1800,propMoney:2730,monsterHpRatio:4200,mapMonsterHpRatio:1e4,propHpRatio:6e3,openTurretIds:[201,202,203,204,205,206],ratioTurretIds:[],waves:R(3,[[[301,5,1,0],[302,5,1,0]],[[302,5,1,0],[306,5,1,0]],[[302,6,1,0],[303,4,1,0]],[[301,6,1,0],[306,4,1,0]],[[302,8,1,0],[308,2,1,0]],[[306,8,1,0],[310,1,1,0]],[[301,8,1,0],[312,2,1,120]],[[306,10,1,0]],[[304,6,1,0],[305,5,1,0]],[[310,2,1,0],[305,4,1,0],[307,2,1,0],[302,4,1,0]],[[303,5,1,0],[302,5,1,0]],[[306,5,1,0],[303,5,1,0]],[[305,5,1,0],[306,5,1,0],[313,1,1,0]],[[303,5,1,0],[306,5,1,0],[323,1,1,0]],[[310,2,1,0],[306,8,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_13], main_stage_map_proto[1013], main_stage_wave_proto[10113]; autochessInitMoney calibrated to 1800g, HP curve smoothed.`}}),fn=F({stageId:`1_14`,levelId:`LVL.main.1_14`,themeId:1,stageType:1,mapId:`1014`,waveTableId:10114,initMoney:1150,autochessInitMoney:1450,propMoney:5080,monsterHpRatio:3350,mapMonsterHpRatio:1e4,propHpRatio:1e4,openTurretIds:[201,202,203,204,205,206,207],ratioTurretIds:[],waves:R(3,[[[301,5,1,0],[302,5,1,0]],[[305,6,1,0],[306,4,1,0]],[[301,5,1,0],[302,5,1,0]],[[301,6,1,0],[306,4,1,0]],[[301,5,1,0],[302,5,1,0],[303,5,1,0]],[[305,5,1,0],[302,7,1,0]],[[302,5,1,0],[302,5,1,0]],[[304,8,1,0],[307,2,1,0]],[[301,7,1,0],[307,3,1,0]],[[306,6,1,0],[311,3,1,0]],[[305,6,1,0],[306,2,1,0],[304,4,1,0]],[[304,3,1,0],[305,7,1,0]],[[306,4,1,0],[304,6,1,0]],[[302,6,1,0],[305,2,1,0],[306,5,1,0]],[[314,1,1,0],[308,4,1,0],[312,4,1,0]],[[310,2,1,0],[311,2,1,0]],[[310,3,1,0],[308,3,1,0],[323,1,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_14], main_stage_map_proto[1014], main_stage_wave_proto[10114]; autochessInitMoney calibrated to 1450g to offset 2 preset Lv1 Radars, HP curve smoothed.`}}),pn=F({stageId:`1_15`,levelId:`LVL.main.1_15`,themeId:1,stageType:1,mapId:`1015`,waveTableId:10115,initMoney:1e3,autochessInitMoney:1500,propMoney:2150,monsterHpRatio:5600,mapMonsterHpRatio:12e3,propHpRatio:1e4,openTurretIds:[201,202,203,204,205,206,207],ratioTurretIds:[],waves:R(3,[[[301,5,1,0],[302,5,1,0],[327,1,1,0]],[[303,5,1,0],[302,5,1,0]],[[301,5,1,0],[302,5,1,0],[303,5,1,0]],[[303,5,1,0],[306,5,1,0]],[[308,4,1,0],[302,5,1,0],[306,5,1,0]],[[304,5,1,0],[305,5,1,0]],[[304,4,1,0],[301,6,1,0]],[[306,4,1,0],[302,6,1,0]],[[312,4,1,0],[305,4,1,0],[303,5,1,0]],[[314,2,1,0],[304,5,1,0],[305,5,1,0]],[[307,5,1,0],[308,5,1,0]],[[305,8,1,0],[306,6,1,0]],[[306,5,1,0],[304,5,1,0],[302,5,1,0]],[[302,8,1,0],[302,8,1,0]],[[312,8,1,0],[323,1,1,0]],[[310,2,1,120],[312,2,1,150]],[[313,2,1,0],[316,2,1,0]],[[306,10,1,0],[323,1,1,0],[305,5,1,0]]]),provenance:{grade:`A`,evidenceIds:[`EV.CONFIG.STAGE`,`EV.CONFIG.MAP`,`EV.CONFIG.WAVE`],note:`Exact main_stage_proto[1_15], main_stage_map_proto[1015], main_stage_wave_proto[10115]; autochessInitMoney calibrated to 1500g.`}}),mn=F([Qt,$t,en]),hn=F(mn.map(e=>e.stageId)),gn=F([Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn]),_n=F(gn.map(e=>e.stageId)),vn=new Map(mn.map(e=>[e.stageId,e])),yn=new Map(gn.map(e=>[e.stageId,e]));function bn(e){return vn.get(e)}function xn(e){return yn.get(e)}var z=F({cols:13,rows:7,tileWidth:70,tileHeight:70,widthPx:910,heightPx:490});function Sn(e,t,n,r){let i=[],a=Math.floor(e/70),o=Math.floor((e+n-1)/70),s=Math.floor(t/70),c=Math.floor((t+r-1)/70);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)i.push({col:t,row:e});return i}function B(e,t,n,r,i,a){let o={index:e,name:i??`PT${e}`,x:t,y:490-n,xTmx:t,yTmx:n,...a?{portalToNext:!0}:{}};return r===void 0?o:{...o,flipX:r,properties:{flipx:String(r)}}}function V(e,t,n,r,i,a,o){let s=490-(i+o);return{slotId:e,name:t,lpobType:n,lpFrameName:`1_LP${n}.png`,x:r,y:s,width:a,height:o,cells:Sn(r,s,a,o)}}function H(e,t,n,r,i,a,o,s){let c=490-(i+o);return{id:e,name:t,kind:n,x:r,y:c,width:a,height:o,...s??{},cells:Sn(r,c,a,o)}}var Cn=F({mapId:`1001`,stageId:`1_1`,tmxRel:`Maps/PassMode/Theme1/1001.tmx`,tmxSha256:`b9dea0d46534236954f344134c249d5ae7d6a9e050bd2f6f58408babc31f0680`,grid:z,properties:{guidestyle:`1`,prop:`S1,SC1,LP`},waypoints:[B(1,280,70),B(2,280,210),B(3,140,210),B(4,140,350),B(5,700,350),B(6,700,210),B(7,560,210),B(8,560,70,180),B(9,630,70)],lpobSlots:[V(0,`LPOb1`,2,280,70,70,70),V(1,`LPOb2`,28,280,210,70,70),V(2,`LPOb3`,27,140,210,70,70),V(3,`LPOb4`,29,140,350,70,70),V(4,`LPOb5`,28,700,350,70,70),V(5,`LPOb6`,26,700,210,70,70),V(6,`LPOb7`,29,560,210,70,70),V(7,`LPOb8`,2,560,70,70,70),V(8,`LPOb9`,20,280,70,70,140),V(9,`LPOb10`,20,560,70,70,140),V(10,`LPOb11`,15,280,350,350,70)],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,420,280,70,70),H(1,`S1Ob2`,`SCENERY_OBSTACLE`,350,210,70,70),H(2,`S1Ob3`,`SCENERY_OBSTACLE`,490,210,70,70),H(3,`Obj1`,`REGION_OBJ`,210,280,70,70),H(4,`Obj2`,`REGION_OBJ`,0,0,140,490),H(5,`Obj3`,`REGION_OBJ`,140,0,140,210),H(6,`Obj4`,`REGION_OBJ`,140,420,630,70),H(7,`Obj5`,`REGION_OBJ`,280,0,490,70),H(8,`Obj6`,`REGION_OBJ`,770,0,140,490),H(9,`Obj7`,`REGION_OBJ`,630,140,140,70),H(10,`Obj8`,`REGION_OBJ`,350,70,210,140),H(11,`Obj9`,`REGION_OBJ`,280,280,140,70),H(12,`Obj10`,`REGION_OBJ`,490,280,210,70),H(13,`Obj11`,`REGION_OBJ`,420,210,70,70),H(14,`Obj12`,`REGION_OBJ`,700,70,70,70)]}),wn=F({mapId:`1002`,stageId:`1_2`,tmxRel:`Maps/PassMode/Theme1/1002.tmx`,tmxSha256:`6f6248feac782ca6cbe7a7b69f89de9f1b9d81d9af4eb0b7dbade309b6a4cb69`,grid:z,properties:{prop:`S2,S3,LP`,guidestyle:`3`,guidetower:`205`},waypoints:[B(1,70,70),B(2,70,210),B(3,0,210),B(4,0,350),B(5,210,350),B(6,210,210),B(7,140,210),B(8,140,70),B(9,350,70),B(10,350,350),B(11,490,350),B(12,490,70),B(13,700,70),B(14,700,210),B(15,630,210),B(16,630,350),B(17,840,350),B(18,840,210),B(19,770,210),B(20,770,70,180),B(21,840,70)],lpobSlots:[V(0,`LPOb1`,2,70,70,70,70),V(1,`LPOb2`,20,70,70,70,140),V(2,`LPOb3`,18,0,210,140,70),V(3,`LPOb4`,29,0,350,70,70),V(4,`LPOb5`,10,70,350,140,70),V(5,`LPOb6`,28,210,350,70,70),V(6,`LPOb7`,19,140,210,140,70),V(7,`LPOb8`,27,140,70,70,70),V(8,`LPOb9`,10,210,70,140,70),V(9,`LPOb10`,26,350,70,70,70),V(10,`LPOb11`,21,350,210,70,70),V(11,`LPOb12`,29,350,350,70,70),V(12,`LPOb13`,28,490,350,70,70),V(13,`LPOb14`,21,490,210,70,70),V(14,`LPOb15`,27,490,70,70,70),V(15,`LPOb16`,10,560,70,140,70),V(16,`LPOb17`,26,700,70,70,70),V(17,`LPOb18`,18,630,210,140,70),V(18,`LPOb19`,29,630,350,70,70),V(19,`LPOb20`,10,700,350,140,70),V(20,`LPOb21`,28,840,350,70,70),V(21,`LPOb22`,19,770,210,140,70),V(22,`LPOb23`,20,770,70,70,140),V(23,`LPOb24`,2,770,70,70,70)],obstacles:[H(0,`S2Ob1`,`SCENERY_OBSTACLE`,420,70,70,70),H(1,`S2Ob2`,`SCENERY_OBSTACLE`,420,210,70,70),H(2,`S3Ob1`,`SCENERY_OBSTACLE`,420,140,70,70),H(3,`S3Ob2`,`SCENERY_OBSTACLE`,420,280,70,70),H(4,`Obj1`,`REGION_OBJ`,70,280,70,70),H(5,`Obj2`,`REGION_OBJ`,140,280,70,70),H(6,`Obj3`,`REGION_OBJ`,0,70,70,140),H(7,`Obj4`,`REGION_OBJ`,840,140,70,70),H(8,`Obj5`,`REGION_OBJ`,0,420,910,70),H(9,`Obj6`,`REGION_OBJ`,280,210,70,210),H(10,`Obj7`,`REGION_OBJ`,560,210,70,210),H(11,`Obj8`,`REGION_OBJ`,210,140,140,70),H(12,`Obj9`,`REGION_OBJ`,560,140,140,70),H(13,`Obj10`,`REGION_OBJ`,0,0,910,70)]}),Tn=F({mapId:`1003`,stageId:`1_3`,tmxRel:`Maps/PassMode/Theme1/1003.tmx`,tmxSha256:`d26464bc54337d1249b0dc0bc330874606637c11395fdfe2e6aef52a6a299545`,grid:z,properties:{prop:`L2,S1,S2,S3,LP`,guidestyle:`4`},waypoints:[B(1,0,420),B(2,0,70),B(3,350,70),B(4,350,210),B(5,140,210),B(6,140,350),B(7,280,350),B(8,280,420),B(9,560,420),B(10,560,350),B(11,700,350),B(12,700,210),B(13,490,210),B(14,490,70),B(15,840,70),B(16,840,420,180),B(17,770,420)],lpobSlots:[V(0,`LPOb1`,3,0,420,70,70),V(1,`LPOb2`,23,0,210,70,210),V(2,`LPOb3`,27,0,70,70,70),V(3,`LPOb4`,26,350,70,70,70),V(4,`LPOb5`,12,140,70,140,70),V(5,`LPOb6`,28,350,210,70,70),V(6,`LPOb7`,27,140,210,70,70),V(7,`LPOb8`,29,140,350,70,70),V(8,`LPOb9`,17,280,350,70,140),V(9,`LPOb10`,10,210,210,140,70),V(10,`LPOb11`,17,560,350,70,140),V(11,`LPOb12`,11,420,420,70,70),V(12,`LPOb13`,28,700,350,70,70),V(13,`LPOb14`,26,700,210,70,70),V(14,`LPOb15`,29,490,210,70,70),V(15,`LPOb16`,10,560,210,140,70),V(16,`LPOb17`,27,490,70,70,70),V(17,`LPOb18`,12,630,70,140,70),V(18,`LPOb19`,26,840,70,70,70),V(19,`LPOb20`,23,840,210,70,210),V(20,`LPOb21`,3,840,420,70,70)],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,420,140,70,70),H(1,`S1Ob2`,`SCENERY_OBSTACLE`,420,350,70,70),H(2,`S2Ob1`,`SCENERY_OBSTACLE`,280,140,70,70),H(3,`S3Ob1`,`SCENERY_OBSTACLE`,560,140,70,70),H(4,`L2Ob1`,`SCENERY_OBSTACLE`,280,280,140,70),H(5,`L2Ob2`,`SCENERY_OBSTACLE`,490,280,140,70),H(6,`Obj1`,`REGION_OBJ`,0,0,910,70),H(7,`Obj2`,`REGION_OBJ`,70,140,210,70),H(8,`Obj3`,`REGION_OBJ`,70,210,70,210),H(9,`Obj4`,`REGION_OBJ`,70,420,210,70),H(10,`Obj5`,`REGION_OBJ`,210,280,70,70),H(11,`Obj6`,`REGION_OBJ`,420,70,70,70),H(12,`Obj7`,`REGION_OBJ`,420,280,70,70),H(13,`Obj8`,`REGION_OBJ`,350,350,70,70),H(14,`Obj9`,`REGION_OBJ`,490,350,70,70),H(15,`Obj10`,`REGION_OBJ`,630,280,70,70),H(16,`Obj11`,`REGION_OBJ`,630,140,210,70),H(17,`Obj12`,`REGION_OBJ`,770,210,70,210),H(18,`Obj13`,`REGION_OBJ`,630,420,140,70)]}),En=F({mapId:`1004`,stageId:`1_4`,tmxRel:`Maps/PassMode/Theme1/1004.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,70,350),B(2,490,350),B(3,490,140),B(4,210,140),B(5,210,70),B(6,770,70),B(7,770,350),B(8,840,350)],lpobSlots:[V(0,`LPOb1`,2,210,210,70,70),V(1,`LPOb2`,2,280,210,70,70),V(2,`LPOb3`,2,350,210,70,70),V(3,`LPOb4`,2,420,210,70,70),V(4,`LPOb5`,2,280,140,70,70),V(5,`LPOb6`,2,420,140,70,70),V(6,`LPOb7`,2,560,210,70,70),V(7,`LPOb8`,2,630,210,70,70),V(8,`LPOb9`,2,560,140,70,70),V(9,`LPOb10`,2,630,140,70,70),V(10,`LPOb11`,2,560,70,70,70),V(11,`LPOb12`,2,630,70,70,70),V(12,`LPOb13`,15,70,280,420,70),V(13,`LPOb14`,20,490,70,70,210),V(14,`LPOb15`,15,210,0,560,70),V(15,`LPOb16`,20,770,70,70,210)],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,350,140,70,70),H(1,`S2Ob1`,`SCENERY_OBSTACLE`,140,210,70,70),H(2,`S3Ob1`,`SCENERY_OBSTACLE`,700,140,70,70),H(3,`L1Ob1`,`SCENERY_OBSTACLE`,210,350,140,70),H(4,`L2Ob1`,`SCENERY_OBSTACLE`,560,350,140,70),H(5,`B1Ob1`,`SCENERY_OBSTACLE`,0,70,140,140)]}),Dn=F({mapId:`1005`,stageId:`1_5`,tmxRel:`Maps/PassMode/Theme1/1005.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,70,70),B(2,70,350),B(3,350,350),B(4,350,140),B(5,630,140),B(6,630,350),B(7,840,350),B(8,840,140)],lpobSlots:[V(0,`LPOb1`,2,140,210,70,70),V(1,`LPOb2`,2,210,210,70,70),V(2,`LPOb3`,2,280,210,70,70),V(3,`LPOb4`,2,210,140,70,70),V(4,`LPOb5`,2,280,140,70,70),V(5,`LPOb6`,2,420,210,70,70),V(6,`LPOb7`,2,490,210,70,70),V(7,`LPOb8`,2,560,210,70,70),V(8,`LPOb9`,2,420,140,70,70),V(9,`LPOb10`,2,560,140,70,70),V(10,`LPOb11`,2,700,210,70,70),V(11,`LPOb12`,2,770,210,70,70),V(12,`LPOb13`,20,70,70,70,280),V(13,`LPOb14`,15,70,280,280,70),V(14,`LPOb15`,15,350,70,280,70),V(15,`LPOb16`,15,630,280,210,70)],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,490,140,70,70),H(1,`S2Ob1`,`SCENERY_OBSTACLE`,140,140,70,70),H(2,`S3Ob1`,`SCENERY_OBSTACLE`,700,140,70,70),H(3,`L2Ob1`,`SCENERY_OBSTACLE`,140,350,140,70),H(4,`L3Ob1`,`SCENERY_OBSTACLE`,420,350,140,70),H(5,`B2Ob1`,`SCENERY_OBSTACLE`,700,0,140,140)]}),On=F({mapId:`1006`,stageId:`1_6`,tmxRel:`Maps/PassMode/Theme1/1006.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,0,350),B(2,770,350),B(3,770,70),B(4,140,70),B(5,140,210),B(6,560,210),B(7,560,140),B(8,630,140)],lpobSlots:[V(0,`LPOb1`,2,140,210,70,70),V(1,`LPOb2`,2,210,210,70,70),V(2,`LPOb3`,2,280,210,70,70),V(3,`LPOb4`,2,350,210,70,70),V(4,`LPOb5`,2,420,210,70,70),V(5,`LPOb6`,2,490,210,70,70),V(6,`LPOb7`,2,560,210,70,70),V(7,`LPOb8`,2,630,210,70,70),V(8,`LPOb9`,2,280,70,70,70),V(9,`LPOb10`,2,350,70,70,70),V(10,`LPOb11`,2,420,70,70,70),V(11,`LPOb12`,2,490,70,70,70),V(12,`LPOb13`,15,0,280,770,70),V(13,`LPOb14`,20,770,70,70,280),V(14,`LPOb15`,15,140,0,630,70),V(15,`LPOb16`,15,140,140,420,70)],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,210,70,70,70),H(1,`S2Ob1`,`SCENERY_OBSTACLE`,700,210,70,70),H(2,`S3Ob1`,`SCENERY_OBSTACLE`,700,140,70,70),H(3,`L1Ob1`,`SCENERY_OBSTACLE`,210,350,140,70),H(4,`L2Ob1`,`SCENERY_OBSTACLE`,490,350,140,70),H(5,`B1Ob1`,`SCENERY_OBSTACLE`,0,70,140,140)]}),kn=F({mapId:`1007`,stageId:`1_7`,tmxRel:`Maps/PassMode/Theme1/1007.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,0,350),B(2,210,350),B(3,210,420),B(4,630,420),B(5,630,70),B(6,350,70),B(7,350,280),B(8,490,280),B(9,490,140),B(10,420,140),B(11,420,210),B(12,840,210,180),B(13,840,140)],lpobSlots:[V(0,`LPOb1`,2,70,420,70,70),V(1,`LPOb2`,2,140,210,70,70),V(2,`LPOb3`,2,210,210,70,70),V(3,`LPOb4`,2,280,210,70,70),V(4,`LPOb5`,2,280,280,70,70),V(5,`LPOb6`,2,350,280,70,70),V(6,`LPOb7`,2,420,280,70,70),V(7,`LPOb8`,2,490,280,70,70),V(8,`LPOb9`,2,560,280,70,70),V(9,`LPOb10`,2,560,210,70,70),V(10,`LPOb11`,2,560,70,70,70),V(11,`LPOb12`,2,700,350,70,70),V(12,`LPOb13`,2,700,210,70,70),V(13,`LPOb14`,2,770,210,70,70),V(14,`LPOb15`,12,0,280,280,70),V(15,`LPOb16`,20,210,280,70,140),V(16,`LPOb17`,15,210,350,490,70),V(17,`LPOb18`,24,630,0,70,420),V(18,`LPOb19`,13,350,0,350,70),V(19,`LPOb20`,22,350,0,70,280),V(20,`LPOb21`,11,350,210,210,70),V(21,`LPOb22`,21,490,70,70,210),V(22,`LPOb23`,10,420,70,140,70),V(23,`LPOb24`,20,420,70,70,140),V(24,`LPOb25`,15,420,140,490,70),V(25,`LPOb26`,20,840,70,70,140)],obstacles:[H(0,`S3Ob1`,`SCENERY_OBSTACLE`,140,140,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(1,`S3Ob3`,`SCENERY_OBSTACLE`,0,420,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(2,`S3Ob4`,`SCENERY_OBSTACLE`,140,420,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(3,`S1Ob2`,`SCENERY_OBSTACLE`,280,0,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(4,`L1Ob2`,`SCENERY_OBSTACLE`,700,280,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(5,`L1Ob3`,`SCENERY_OBSTACLE`,770,350,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(6,`B2Ob1`,`SCENERY_OBSTACLE`,210,70,140,140,{hp:9600,rewardMoney:300,obstacleProtoId:41})]}),An=F({mapId:`1008`,stageId:`1_8`,tmxRel:`Maps/PassMode/Theme1/1008.tmx`,grid:z,properties:{prop:`B1,B2,BC1,L1,L2,L3,S1,S2,S3,SC1,LP`},waypoints:[B(1,140,70),B(2,280,70),B(3,280,140),B(4,350,140),B(5,350,210),B(6,140,210),B(7,140,350),B(8,700,350),B(9,700,210),B(10,560,210),B(11,560,140),B(12,770,140),B(13,770,70),B(14,840,70,180),B(15,840,0)],lpobSlots:[V(0,`LPOb1`,2,210,350,70,70),V(1,`LPOb2`,2,280,350,70,70),V(2,`LPOb3`,2,420,350,70,70),V(3,`LPOb4`,2,490,350,70,70),V(4,`LPOb5`,2,630,350,70,70),V(5,`LPOb6`,2,210,210,70,70),V(6,`LPOb7`,2,280,210,70,70),V(7,`LPOb8`,2,350,210,70,70),V(8,`LPOb9`,2,560,210,70,70),V(9,`LPOb10`,2,630,210,70,70),V(10,`LPOb11`,2,420,70,70,70),V(11,`LPOb12`,2,490,70,70,70),V(12,`LPOb13`,2,420,0,70,70),V(13,`LPOb14`,2,490,0,70,70),V(14,`LPOb15`,11,140,0,210,70),V(15,`LPOb16`,20,280,0,70,140),V(16,`LPOb17`,10,280,70,140,70),V(17,`LPOb18`,20,350,70,70,140),V(18,`LPOb19`,12,140,140,280,70),V(19,`LPOb20`,21,140,140,70,210),V(20,`LPOb21`,13,140,280,350,70),V(21,`LPOb22`,12,490,280,280,70),V(22,`LPOb23`,21,700,140,70,210),V(23,`LPOb24`,11,560,140,210,70),V(24,`LPOb25`,20,560,70,70,140),V(25,`LPOb26`,12,560,70,280,70),V(26,`LPOb27`,20,770,0,70,140),V(27,`LPOb28`,10,770,0,140,70)],obstacles:[H(0,`SC1Ob1`,`SCENERY_OBSTACLE`,350,0,70,70,{hp:4800,rewardMoney:350,obstacleProtoId:42}),H(1,`SC1Ob2`,`SCENERY_OBSTACLE`,560,0,70,70,{hp:4800,rewardMoney:350,obstacleProtoId:42}),H(2,`SC1Ob3`,`SCENERY_OBSTACLE`,350,350,70,70,{hp:4800,rewardMoney:350,obstacleProtoId:42}),H(3,`SC1Ob4`,`SCENERY_OBSTACLE`,560,350,70,70,{hp:4800,rewardMoney:350,obstacleProtoId:42}),H(4,`BC1Ob1`,`SCENERY_OBSTACLE`,420,140,140,140,{hp:11500,rewardMoney:900,obstacleProtoId:43})]}),jn=F({mapId:`1009`,stageId:`1_9`,tmxRel:`Maps/PassMode/Theme1/1009.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,70,420),B(2,70,350),B(3,140,350),B(4,140,420),B(5,210,420),B(6,210,280),B(7,280,280),B(8,280,420),B(9,350,420),B(10,350,210),B(11,420,210),B(12,420,140),B(13,490,140),B(14,490,210),B(15,560,210),B(16,560,70),B(17,630,70),B(18,630,210),B(19,700,210),B(20,700,0),B(21,770,0),B(22,770,210,180),B(23,840,210)],lpobSlots:[V(0,`LPOb1`,2,70,420,70,70),V(1,`LPOb2`,2,140,420,70,70),V(2,`LPOb3`,2,210,420,70,70),V(3,`LPOb4`,2,280,420,70,70),V(4,`LPOb5`,2,350,420,70,70),V(5,`LPOb6`,2,140,210,70,70),V(6,`LPOb7`,2,210,140,70,70),V(7,`LPOb8`,2,280,140,70,70),V(8,`LPOb9`,2,350,70,70,70),V(9,`LPOb10`,2,420,350,70,70),V(10,`LPOb11`,2,490,280,70,70),V(11,`LPOb12`,2,420,210,70,70),V(12,`LPOb13`,2,490,210,70,70),V(13,`LPOb14`,2,560,210,70,70),V(14,`LPOb15`,2,630,210,70,70),V(15,`LPOb16`,2,700,210,70,70),V(16,`LPOb17`,20,70,280,70,140),V(17,`LPOb18`,10,70,280,140,70),V(18,`LPOb19`,20,140,280,70,140),V(19,`LPOb20`,10,140,350,140,70),V(20,`LPOb21`,21,210,210,70,210),V(21,`LPOb22`,10,210,210,140,70),V(22,`LPOb23`,21,280,210,70,210),V(23,`LPOb24`,10,280,350,140,70),V(24,`LPOb25`,22,350,140,70,280),V(25,`LPOb26`,10,350,140,140,70),V(26,`LPOb27`,20,420,70,70,140),V(27,`LPOb28`,10,420,70,140,70),V(28,`LPOb29`,20,490,70,70,140),V(29,`LPOb30`,10,490,140,140,70),V(30,`LPOb31`,21,560,0,70,210),V(31,`LPOb32`,10,560,0,140,70),V(32,`LPOb33`,21,630,0,70,210),V(33,`LPOb34`,10,630,140,140,70),V(34,`LPOb35`,21,700,0,70,210),V(35,`LPOb36`,10,700,0,140,70),V(36,`LPOb37`,21,770,0,70,210),V(37,`LPOb38`,10,770,140,140,70)],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,0,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(1,`S1Ob2`,`SCENERY_OBSTACLE`,70,210,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(2,`S3Ob1`,`SCENERY_OBSTACLE`,420,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(3,`L1Ob2`,`SCENERY_OBSTACLE`,140,70,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(4,`L3Ob1`,`SCENERY_OBSTACLE`,490,420,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(5,`B1Ob1`,`SCENERY_OBSTACLE`,560,280,140,140,{hp:7200,rewardMoney:300,obstacleProtoId:41}),H(6,`B2Ob1`,`SCENERY_OBSTACLE`,770,280,140,140,{hp:7200,rewardMoney:300,obstacleProtoId:41})]}),Mn=F({mapId:`1010`,stageId:`1_10`,tmxRel:`Maps/PassMode/Theme1/1010.tmx`,grid:z,properties:{prop:`S1,L1,L2,LP`},waypoints:[B(1,70,210),B(2,210,210),B(3,210,140),B(4,350,140),B(5,350,210),B(6,490,210),B(7,490,140),B(8,630,140),B(9,630,210),B(10,770,210),B(11,770,350),B(12,70,350),B(13,70,280)],lpobSlots:[V(0,`BuildSlot1`,2,0,420,70,70),V(1,`BuildSlot2`,2,0,350,70,70),V(2,`BuildSlot3`,2,0,280,70,70),V(3,`BuildSlot4`,2,0,210,70,70),V(4,`BuildSlot5`,2,0,140,70,70),V(5,`BuildSlot6`,2,0,70,70,70),V(6,`BuildSlot7`,2,0,0,70,70),V(7,`BuildSlot8`,2,70,0,70,70),V(8,`BuildSlot9`,2,140,0,70,70),V(9,`BuildSlot10`,2,210,0,70,70),V(10,`BuildSlot11`,2,280,0,70,70),V(11,`BuildSlot12`,2,350,0,70,70),V(12,`BuildSlot13`,2,420,0,70,70),V(13,`BuildSlot14`,2,490,0,70,70),V(14,`BuildSlot15`,2,560,0,70,70),V(15,`BuildSlot16`,2,630,0,70,70),V(16,`BuildSlot17`,2,700,0,70,70),V(17,`BuildSlot18`,2,770,0,70,70),V(18,`BuildSlot19`,2,420,70,70,70),V(19,`BuildSlot20`,2,840,420,70,70),V(20,`BuildSlot21`,2,840,350,70,70),V(21,`BuildSlot22`,2,840,280,70,70),V(22,`BuildSlot23`,2,840,210,70,70),V(23,`BuildSlot24`,2,840,140,70,70),V(24,`BuildSlot25`,2,840,70,70,70),V(25,`BuildSlot26`,2,840,0,70,70),V(26,`BuildSlot27`,2,630,420,70,70),V(27,`BuildSlot28`,2,420,420,70,70),V(28,`BuildSlot29`,2,210,420,70,70),V(29,`LPOb1`,36,210,280,70,70),V(30,`LPOb2`,36,350,280,70,70),V(31,`LPOb3`,36,490,280,70,70),V(32,`LPOb4`,36,630,280,70,70),V(33,`LPOb5`,1,70,210,70,70),V(34,`LPOb6`,10,70,210,140,70),V(35,`LPOb7`,17,210,140,70,140),V(36,`LPOb8`,17,350,140,70,140),V(37,`LPOb9`,17,490,140,70,140),V(38,`LPOb10`,17,630,140,70,140),V(39,`LPOb11`,26,770,210,70,70),V(40,`LPOb12`,28,770,350,70,70),V(41,`LPOb13`,14,420,350,280,70),V(42,`LPOb14`,13,140,350,210,70),V(43,`LPOb15`,1,70,350,70,70)],initialBuildCells:[{col:0,row:0},{col:0,row:1},{col:0,row:2},{col:0,row:3},{col:0,row:4},{col:0,row:5},{col:0,row:6},{col:1,row:6},{col:2,row:6},{col:3,row:6},{col:4,row:6},{col:5,row:6},{col:6,row:6},{col:7,row:6},{col:8,row:6},{col:9,row:6},{col:10,row:6},{col:11,row:6},{col:6,row:5},{col:12,row:0},{col:12,row:1},{col:12,row:2},{col:12,row:3},{col:12,row:4},{col:12,row:5},{col:12,row:6},{col:9,row:0},{col:6,row:0},{col:3,row:0}],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,280,210,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(1,`S1Ob2`,`SCENERY_OBSTACLE`,560,210,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(2,`L1Ob1`,`SCENERY_OBSTACLE`,280,70,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(3,`L1Ob2`,`SCENERY_OBSTACLE`,700,70,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(4,`L1Ob3`,`SCENERY_OBSTACLE`,70,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(5,`L1Ob4`,`SCENERY_OBSTACLE`,490,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(6,`L2Ob1`,`SCENERY_OBSTACLE`,280,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(7,`L2Ob2`,`SCENERY_OBSTACLE`,490,70,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(8,`L2Ob3`,`SCENERY_OBSTACLE`,70,70,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(9,`L2Ob4`,`SCENERY_OBSTACLE`,700,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40})],slideTracks:[{trackId:1,endpoints:[{x:175,y:175},{x:735,y:175}],initialSliderCell:{col:6,row:2},sliderX:420,sliderY:140,cells:[{col:2,row:2},{col:3,row:2},{col:4,row:2},{col:5,row:2},{col:6,row:2},{col:7,row:2},{col:8,row:2},{col:9,row:2},{col:10,row:2}]}]}),Nn=F({mapId:`1011`,stageId:`1_11`,tmxRel:`Maps/PassMode/Theme1/1011.tmx`,grid:z,properties:{prop:`LP,S2,S3,L1,L2,L3,B1,B2,SC1`},waypoints:[B(1,350,280),B(2,280,280),B(3,280,350),B(4,0,350),B(5,0,70),B(6,280,70),B(7,280,140),B(8,560,140),B(9,560,70),B(10,840,70),B(11,840,350),B(12,490,350),B(13,490,280),B(14,420,280)],lpobSlots:[V(0,`BuildSlot1`,2,420,0,70,70),V(1,`BuildSlot2`,2,770,140,70,70),V(2,`BuildSlot3`,2,350,350,70,70),V(3,`BuildSlot4`,2,420,420,70,70),V(4,`BuildSlot5`,2,420,350,70,70),V(22,`BuildSlot6`,2,420,70,70,70),V(23,`BuildSlot7`,2,350,210,70,70),V(24,`BuildSlot8`,2,420,210,70,70),V(25,`BuildSlot9`,2,770,280,70,70),V(26,`BuildSlot10`,2,560,280,70,70),V(5,`LPOb1`,1,350,280,70,70),V(6,`LPOb2`,17,280,280,70,140),V(7,`LPOb3`,11,140,350,70,70),V(8,`LPOb4`,29,0,350,70,70),V(9,`LPOb5`,21,0,210,70,70),V(10,`LPOb6`,27,0,70,70,70),V(11,`LPOb7`,11,140,70,70,70),V(12,`LPOb8`,17,280,70,70,140),V(13,`LPOb9`,11,420,140,70,70),V(14,`LPOb10`,17,560,70,70,140),V(15,`LPOb11`,11,700,70,70,70),V(16,`LPOb12`,26,840,70,70,70),V(17,`LPOb13`,21,840,210,70,70),V(18,`LPOb14`,28,840,350,70,70),V(19,`LPOb15`,12,630,350,140,70),V(20,`LPOb16`,29,490,350,70,70),V(21,`LPOb17`,2,490,280,70,70)],initialBuildCells:[{col:6,row:6},{col:11,row:4},{col:5,row:1},{col:6,row:0},{col:6,row:1},{col:6,row:5},{col:5,row:3},{col:6,row:3},{col:11,row:2},{col:8,row:2}],obstacles:[H(0,`S2Ob1`,`SCENERY_OBSTACLE`,70,210,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(1,`S2Ob2`,`SCENERY_OBSTACLE`,70,280,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(2,`S2Ob3`,`SCENERY_OBSTACLE`,280,210,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(3,`S3Ob1`,`SCENERY_OBSTACLE`,770,210,70,70,{hp:3200,rewardMoney:70,obstacleProtoId:39}),H(4,`L1Ob1`,`SCENERY_OBSTACLE`,490,0,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(5,`L1Ob2`,`SCENERY_OBSTACLE`,140,140,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(6,`L1Ob3`,`SCENERY_OBSTACLE`,280,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(7,`L1Ob4`,`SCENERY_OBSTACLE`,630,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(8,`L2Ob1`,`SCENERY_OBSTACLE`,140,0,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(9,`L2Ob2`,`SCENERY_OBSTACLE`,770,0,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(10,`L2Ob3`,`SCENERY_OBSTACLE`,0,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(11,`L2Ob4`,`SCENERY_OBSTACLE`,140,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(12,`L2Ob5`,`SCENERY_OBSTACLE`,490,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(13,`L2Ob6`,`SCENERY_OBSTACLE`,770,420,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(14,`L3Ob1`,`SCENERY_OBSTACLE`,0,0,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(15,`L3Ob2`,`SCENERY_OBSTACLE`,280,0,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(16,`L3Ob3`,`SCENERY_OBSTACLE`,630,0,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(17,`L3Ob4`,`SCENERY_OBSTACLE`,630,140,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(18,`L3Ob5`,`SCENERY_OBSTACLE`,490,210,140,70,{hp:6400,rewardMoney:150,obstacleProtoId:40}),H(19,`B1Ob1`,`SCENERY_OBSTACLE`,630,210,140,140,{hp:9600,rewardMoney:300,obstacleProtoId:41}),H(20,`B2Ob1`,`SCENERY_OBSTACLE`,140,210,140,140,{hp:9600,rewardMoney:300,obstacleProtoId:41}),H(21,`SC1Ob1`,`SCENERY_OBSTACLE`,350,70,70,70,{hp:10400,rewardMoney:1e3,obstacleProtoId:42}),H(22,`SC1Ob2`,`SCENERY_OBSTACLE`,490,70,70,70,{hp:10400,rewardMoney:1e3,obstacleProtoId:42})]}),Pn=F({mapId:`1012`,stageId:`1_12`,tmxRel:`Maps/PassMode/Theme1/1012.tmx`,grid:z,properties:{prop:`BC1,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,0,70),B(2,420,70),B(3,420,210),B(4,280,210),B(5,280,350),B(6,490,350),B(7,490,70),B(8,840,70,180),B(9,840,0)],lpobSlots:[V(0,`BuildSlot1`,2,0,280,70,70),V(1,`BuildSlot2`,2,70,280,70,70),V(2,`BuildSlot3`,2,0,210,70,70),V(3,`BuildSlot4`,2,70,210,70,70),V(4,`BuildSlot5`,2,70,140,70,70),V(5,`BuildSlot6`,2,140,280,70,70),V(6,`BuildSlot7`,2,210,140,70,70),V(7,`BuildSlot8`,2,140,420,70,70),V(8,`BuildSlot9`,2,210,420,70,70),V(9,`BuildSlot10`,2,210,350,70,70),V(10,`BuildSlot11`,2,560,420,70,70),V(11,`BuildSlot12`,2,560,350,70,70),V(12,`BuildSlot13`,2,630,420,70,70),V(13,`BuildSlot14`,2,630,350,70,70),V(14,`BuildSlot15`,2,630,280,70,70),V(15,`BuildSlot16`,2,700,420,70,70),V(16,`BuildSlot17`,2,700,210,70,70),V(17,`BuildSlot18`,2,770,210,70,70),V(18,`BuildSlot19`,2,840,280,70,70),V(19,`BuildSlot20`,2,840,210,70,70),V(20,`BuildSlot21`,2,840,140,70,70),V(21,`LPOb1`,1,0,70,70,70),V(22,`LPOb2`,14,70,70,280,70),V(23,`LPOb3`,26,420,70,70,70),V(24,`LPOb4`,28,420,210,70,70),V(25,`LPOb5`,27,280,210,70,70),V(26,`LPOb6`,29,280,350,70,70),V(27,`LPOb7`,10,350,350,140,70),V(28,`LPOb8`,28,490,350,70,70),V(29,`LPOb9`,21,490,210,70,70),V(30,`LPOb10`,27,490,70,70,70),V(31,`LPOb11`,13,630,70,210,70),V(32,`LPOb12`,1,840,70,70,70)],initialBuildCells:[{col:0,row:2},{col:1,row:2},{col:0,row:3},{col:1,row:3},{col:1,row:4},{col:2,row:2},{col:3,row:4},{col:2,row:0},{col:3,row:0},{col:3,row:1},{col:8,row:0},{col:8,row:1},{col:9,row:0},{col:9,row:1},{col:9,row:2},{col:10,row:0},{col:10,row:3},{col:11,row:3},{col:12,row:2},{col:12,row:3},{col:12,row:4}],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,140,210,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(1,`S1Ob2`,`SCENERY_OBSTACLE`,210,210,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(2,`S1Ob3`,`SCENERY_OBSTACLE`,210,280,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(3,`S1Ob4`,`SCENERY_OBSTACLE`,0,350,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(4,`S1Ob5`,`SCENERY_OBSTACLE`,0,420,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(5,`S1Ob6`,`SCENERY_OBSTACLE`,70,420,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(6,`S1Ob7`,`SCENERY_OBSTACLE`,560,210,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(7,`S1Ob8`,`SCENERY_OBSTACLE`,630,210,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(8,`S1Ob9`,`SCENERY_OBSTACLE`,560,280,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(9,`S1Ob10`,`SCENERY_OBSTACLE`,840,350,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(10,`S1Ob11`,`SCENERY_OBSTACLE`,840,420,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(11,`S1Ob12`,`SCENERY_OBSTACLE`,770,420,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(12,`S2Ob1`,`SCENERY_OBSTACLE`,140,140,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(13,`S3Ob1`,`SCENERY_OBSTACLE`,70,0,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(14,`S3Ob2`,`SCENERY_OBSTACLE`,0,140,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(15,`S3Ob3`,`SCENERY_OBSTACLE`,560,0,70,70,{hp:2800,rewardMoney:70,obstacleProtoId:39}),H(16,`L1Ob1`,`SCENERY_OBSTACLE`,420,0,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(17,`L1Ob2`,`SCENERY_OBSTACLE`,560,140,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(18,`L1Ob3`,`SCENERY_OBSTACLE`,700,140,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(19,`L1Ob4`,`SCENERY_OBSTACLE`,350,280,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(20,`L2Ob1`,`SCENERY_OBSTACLE`,210,0,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(21,`L2Ob2`,`SCENERY_OBSTACLE`,70,350,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(22,`L3Ob1`,`SCENERY_OBSTACLE`,700,0,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(23,`L3Ob2`,`SCENERY_OBSTACLE`,280,140,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(24,`L3Ob3`,`SCENERY_OBSTACLE`,280,420,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(25,`L3Ob4`,`SCENERY_OBSTACLE`,420,420,140,70,{hp:5600,rewardMoney:150,obstacleProtoId:40}),H(26,`BC1Ob1`,`SCENERY_OBSTACLE`,700,280,140,140,{hp:16800,rewardMoney:2500,obstacleProtoId:43})]}),Fn=F({mapId:`1013`,stageId:`1_13`,tmxRel:`Maps/PassMode/Theme1/1013.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,S1,S2,S3,LP`},waypoints:[B(1,140,350),B(2,280,350),B(3,280,420),B(4,350,420),B(5,350,350),B(6,700,350),B(7,700,140,void 0,`PT701`,!0),B(8,140,280,void 0,`PT702`),B(9,140,70,void 0,`PT8`),B(10,420,70,void 0,`PT9`),B(11,420,0,void 0,`PT10`),B(12,490,0,void 0,`PT11`),B(13,490,70,void 0,`PT12`),B(14,700,70,180,`PT13`),B(15,700,0,void 0,`PT14`)],lpobSlots:[V(0,`BuildSlot1`,2,0,0,70,70),V(1,`BuildSlot2`,2,70,0,70,70),V(2,`BuildSlot3`,2,140,0,70,70),V(3,`BuildSlot4`,2,210,0,70,70),V(4,`BuildSlot5`,2,280,0,70,70),V(5,`BuildSlot6`,2,350,0,70,70),V(6,`BuildSlot7`,2,770,0,70,70),V(7,`BuildSlot8`,2,840,0,70,70),V(8,`BuildSlot9`,2,0,210,70,70),V(9,`BuildSlot10`,2,70,210,70,70),V(10,`BuildSlot11`,2,770,210,70,70),V(11,`BuildSlot12`,2,840,210,70,70),V(12,`BuildSlot13`,2,560,0,70,70),V(13,`BuildSlot14`,2,630,0,70,70),V(14,`BuildSlot15`,2,0,420,70,70),V(15,`BuildSlot16`,2,70,420,70,70),V(16,`BuildSlot17`,2,140,420,70,70),V(17,`BuildSlot18`,2,210,420,70,70),V(18,`BuildSlot19`,2,420,420,70,70),V(19,`BuildSlot20`,2,490,420,70,70),V(20,`BuildSlot21`,2,560,420,70,70),V(21,`BuildSlot22`,2,630,420,70,70),V(22,`BuildSlot23`,2,700,420,70,70),V(23,`BuildSlot24`,2,770,420,70,70),V(24,`BuildSlot25`,2,840,420,70,70),V(25,`LPOb1`,1,140,350,70,70),V(26,`LPOb2`,11,210,350,70,70),V(27,`LPOb3`,30,280,350,70,140),V(28,`LPOb4`,17,350,350,70,140),V(29,`LPOb5`,12,490,350,140,70),V(30,`LPOb6`,28,700,350,70,70),V(31,`LPOb7`,20,700,210,70,140),V(32,`LPOb8`,51,700,140,70,70),V(33,`LPOb9`,52,140,280,70,70),V(34,`LPOb10`,20,140,140,70,140),V(35,`LPOb11`,27,140,70,70,70),V(36,`LPOb12`,11,280,70,70,70),V(37,`LPOb13`,17,420,0,70,140),V(38,`LPOb14`,30,490,0,70,140),V(39,`LPOb15`,12,560,70,140,70),V(40,`LPOb16`,1,700,70,70,70)],initialBuildCells:[{col:0,row:6},{col:1,row:6},{col:2,row:6},{col:3,row:6},{col:4,row:6},{col:5,row:6},{col:11,row:6},{col:12,row:6},{col:0,row:3},{col:1,row:3},{col:11,row:3},{col:12,row:3},{col:8,row:6},{col:9,row:6},{col:0,row:0},{col:1,row:0},{col:2,row:0},{col:3,row:0},{col:6,row:0},{col:7,row:0},{col:8,row:0},{col:9,row:0},{col:10,row:0},{col:11,row:0},{col:12,row:0}],obstacles:[H(0,`S1Ob1`,`SCENERY_OBSTACLE`,630,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(1,`S1Ob2`,`SCENERY_OBSTACLE`,630,140,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(2,`S2Ob1`,`SCENERY_OBSTACLE`,490,140,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(3,`S2Ob2`,`SCENERY_OBSTACLE`,560,140,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(4,`S2Ob3`,`SCENERY_OBSTACLE`,630,210,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(5,`S2Ob4`,`SCENERY_OBSTACLE`,490,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(6,`S2Ob5`,`SCENERY_OBSTACLE`,560,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(7,`S3Ob1`,`SCENERY_OBSTACLE`,210,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(8,`S3Ob2`,`SCENERY_OBSTACLE`,280,280,70,70,{hp:2400,rewardMoney:70,obstacleProtoId:39}),H(9,`L1Ob1`,`SCENERY_OBSTACLE`,350,140,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(10,`L1Ob2`,`SCENERY_OBSTACLE`,350,280,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(11,`L2Ob1`,`SCENERY_OBSTACLE`,210,140,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(12,`L2Ob2`,`SCENERY_OBSTACLE`,210,210,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(13,`L3Ob1`,`SCENERY_OBSTACLE`,350,210,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(14,`L3Ob2`,`SCENERY_OBSTACLE`,490,210,140,70,{hp:4800,rewardMoney:150,obstacleProtoId:40}),H(15,`B1Ob1`,`SCENERY_OBSTACLE`,770,70,140,140,{hp:7200,rewardMoney:300,obstacleProtoId:41}),H(16,`B2Ob1`,`SCENERY_OBSTACLE`,0,70,140,140,{hp:7200,rewardMoney:300,obstacleProtoId:41}),H(17,`B2Ob2`,`SCENERY_OBSTACLE`,0,280,140,140,{hp:7200,rewardMoney:300,obstacleProtoId:41}),H(18,`B2Ob3`,`SCENERY_OBSTACLE`,770,280,140,140,{hp:7200,rewardMoney:300,obstacleProtoId:41})]}),In=F({mapId:`1014`,stageId:`1_14`,tmxRel:`Maps/PassMode/Theme1/1014.tmx`,grid:z,properties:{prop:`B1,B2,L1,L2,L3,SC1,S2,S3,LP`,guidetower:`207`},waypoints:[B(1,280,70),B(2,140,70),B(3,140,140),B(4,70,140),B(5,70,350),B(6,140,350),B(7,140,420),B(8,280,420,void 0,`PT801`,!0),B(9,560,420,void 0,`PT802`),B(10,700,420,void 0,`PT9`),B(11,700,350,void 0,`PT10`),B(12,770,350,void 0,`PT11`),B(13,770,140,void 0,`PT12`),B(14,700,140,void 0,`PT13`),B(15,700,70,void 0,`PT14`),B(16,560,70,void 0,`PT1501`,!0),B(17,560,350,void 0,`PT1502`),B(18,560,140,void 0,`PT16`),B(19,280,140,void 0,`PT17`),B(20,280,350,void 0,`PT18`),B(21,420,350,void 0,`PT19`),B(22,420,280,void 0,`PT20`),B(23,420,210,void 0,`PT21`)],lpobSlots:[V(0,`BuildSlot1`,2,420,420,70,70),V(1,`BuildSlot2`,2,420,0,70,70),V(2,`BuildSlot3`,2,700,0,70,70),V(3,`BuildSlot4`,2,350,70,70,70),V(4,`BuildSlot5`,2,490,70,70,70),V(5,`BuildSlot6`,2,0,140,70,70),V(6,`BuildSlot7`,2,210,140,70,70),V(7,`BuildSlot8`,2,630,140,70,70),V(8,`BuildSlot9`,2,840,140,70,70),V(9,`BuildSlot10`,2,0,350,70,70),V(10,`BuildSlot11`,2,0,280,70,70),V(11,`BuildSlot12`,2,210,350,70,70),V(12,`BuildSlot13`,2,350,280,70,70),V(13,`BuildSlot14`,2,490,350,70,70),V(14,`BuildSlot15`,2,490,280,70,70),V(15,`BuildSlot16`,2,630,350,70,70),V(16,`BuildSlot17`,2,840,350,70,70),V(17,`BuildSlot18`,2,840,280,70,70),V(18,`BuildSlot19`,2,140,0,70,70),V(19,`BuildSlot20`,2,350,210,70,70),V(20,`BuildSlot21`,2,490,210,70,70),V(21,`LPOb1`,17,140,70,70,140),V(22,`LPOb2`,17,700,70,70,140),V(23,`LPOb3`,6,70,280,70,70),V(24,`LPOb4`,6,770,280,70,70),V(25,`LPOb5`,27,280,140,70,70),V(26,`LPOb6`,26,560,140,70,70),V(27,`LPOb7`,29,280,350,70,70),V(28,`LPOb8`,28,420,350,70,70),V(29,`LPOb9`,1,70,140,70,70),V(30,`LPOb10`,17,140,350,70,140),V(31,`LPOb11`,1,770,140,70,70),V(32,`LPOb12`,17,700,350,70,140),V(33,`LPOb13`,10,210,70,140,70),V(34,`LPOb14`,1,280,70,70,70),V(35,`LPOb15`,50,560,70,70,70),V(36,`LPOb16`,50,560,420,70,70),V(37,`LPOb17`,50,280,420,70,70),V(38,`LPOb18`,20,70,210,70,140),V(39,`LPOb19`,5,70,210,70,70),V(40,`LPOb20`,1,70,350,70,70),V(41,`LPOb21`,20,770,210,70,140),V(42,`LPOb22`,5,770,210,70,70),V(43,`LPOb23`,1,770,350,70,70),V(44,`LPOb24`,11,420,140,70,70),V(45,`LPOb25`,20,280,210,70,140),V(46,`LPOb26`,20,560,210,70,140),V(47,`LPOb27`,52,560,350,70,70),V(48,`LPOb28`,2,420,280,70,70)],initialBuildCells:[{col:6,row:0},{col:6,row:6},{col:10,row:6},{col:5,row:5},{col:7,row:5},{col:0,row:4},{col:3,row:4},{col:9,row:4},{col:12,row:4},{col:0,row:1},{col:0,row:2},{col:3,row:1},{col:5,row:2},{col:7,row:1},{col:7,row:2},{col:9,row:1},{col:12,row:1},{col:12,row:2},{col:2,row:6},{col:5,row:3},{col:7,row:3}],presetTowers:[{name:`7T1`,towerId:207,rawPrefixId:7,x:350,y:210,width:70,height:70,cell:{col:5,row:3}},{name:`7T2`,towerId:207,rawPrefixId:7,x:490,y:210,width:70,height:70,cell:{col:7,row:3}}],obstacles:[H(0,`B1Ob1`,`SCENERY_OBSTACLE`,770,0,140,140,{hp:12e3,rewardMoney:300,obstacleProtoId:41}),H(1,`B2Ob1`,`SCENERY_OBSTACLE`,0,0,140,140,{hp:12e3,rewardMoney:300,obstacleProtoId:41}),H(2,`L1Ob1`,`SCENERY_OBSTACLE`,140,210,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40,hiddenType:7}),H(3,`L1Ob2`,`SCENERY_OBSTACLE`,140,280,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(4,`L1Ob3`,`SCENERY_OBSTACLE`,0,420,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(5,`L2Ob1`,`SCENERY_OBSTACLE`,210,0,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(6,`L2Ob2`,`SCENERY_OBSTACLE`,560,0,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(7,`L3Ob1`,`SCENERY_OBSTACLE`,630,210,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40,hiddenType:7}),H(8,`L3Ob2`,`SCENERY_OBSTACLE`,630,280,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(9,`L3Ob3`,`SCENERY_OBSTACLE`,770,420,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(10,`SC1Ob1`,`SCENERY_OBSTACLE`,350,0,70,70,{hp:13e3,rewardMoney:1e3,obstacleProtoId:42}),H(11,`SC1Ob2`,`SCENERY_OBSTACLE`,420,70,70,70,{hp:13e3,rewardMoney:1e3,obstacleProtoId:42}),H(12,`SC1Ob3`,`SCENERY_OBSTACLE`,490,0,70,70,{hp:13e3,rewardMoney:1e3,obstacleProtoId:42}),H(13,`S2Ob1`,`SCENERY_OBSTACLE`,0,210,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39}),H(14,`S2Ob2`,`SCENERY_OBSTACLE`,350,420,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39}),H(15,`S3Ob1`,`SCENERY_OBSTACLE`,490,420,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39}),H(16,`S3Ob2`,`SCENERY_OBSTACLE`,840,210,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39})]}),Ln=F({mapId:`1015`,stageId:`1_15`,tmxRel:`Maps/PassMode/Theme1/1015.tmx`,grid:z,properties:{prop:`LP,B1,S3,L3`},waypoints:[B(1,70,420),B(2,280,420),B(3,280,280),B(4,420,280),B(5,420,140),B(6,490,140),B(7,490,0),B(8,350,0),B(9,350,210),B(10,140,210),B(11,140,70),B(12,700,70),B(13,700,210),B(14,490,210),B(15,490,280),B(16,560,280),B(17,560,420),B(18,770,420,180),B(19,770,350)],lpobSlots:[V(0,`BuildSlot1`,2,280,0,70,70),V(1,`BuildSlot2`,2,560,0,70,70),V(2,`BuildSlot3`,2,210,140,70,70),V(3,`BuildSlot4`,2,630,140,70,70),V(4,`BuildSlot5`,2,70,210,70,70),V(5,`BuildSlot6`,2,770,210,70,70),V(6,`BuildSlot7`,2,140,280,70,70),V(7,`BuildSlot8`,2,210,280,70,70),V(8,`BuildSlot9`,2,630,280,70,70),V(9,`BuildSlot10`,2,700,280,70,70),V(10,`BuildSlot11`,2,0,420,70,70),V(11,`BuildSlot12`,2,0,350,70,70),V(12,`BuildSlot13`,2,70,350,70,70),V(13,`BuildSlot14`,2,350,350,70,70),V(14,`BuildSlot15`,2,420,350,70,70),V(15,`BuildSlot16`,2,490,350,70,70),V(16,`BuildSlot17`,2,350,420,70,70),V(17,`BuildSlot18`,2,490,420,70,70),V(18,`BuildSlot19`,2,840,420,70,70),V(19,`BuildSlot20`,2,840,350,70,70),V(20,`LPOb1`,1,70,420,70,70),V(21,`LPOb2`,11,140,420,70,70),V(22,`LPOb3`,28,280,420,70,70),V(23,`LPOb4`,27,280,280,70,70),V(24,`LPOb5`,28,420,280,70,70),V(25,`LPOb6`,18,420,140,140,70),V(26,`LPOb7`,26,490,0,70,70),V(27,`LPOb8`,27,350,0,70,70),V(28,`LPOb9`,20,350,70,70,140),V(29,`LPOb10`,28,350,210,70,70),V(30,`LPOb11`,10,210,210,140,70),V(31,`LPOb12`,29,140,210,70,70),V(32,`LPOb13`,27,140,70,70,70),V(33,`LPOb14`,10,210,70,140,70),V(34,`LPOb15`,4,280,70,70,70),V(35,`LPOb16`,4,420,70,70,70),V(36,`LPOb17`,4,420,70,70,70),V(37,`LPOb18`,4,560,70,70,70),V(38,`LPOb19`,10,560,70,140,70),V(39,`LPOb20`,26,700,70,70,70),V(40,`LPOb21`,28,700,210,70,70),V(41,`LPOb22`,11,560,210,70,70),V(42,`LPOb23`,33,490,210,70,140),V(43,`LPOb24`,26,560,280,70,70),V(44,`LPOb25`,29,560,420,70,70),V(45,`LPOb26`,11,700,420,70,70),V(46,`LPOb27`,1,770,420,70,70)],initialBuildCells:[{col:4,row:6},{col:8,row:6},{col:3,row:4},{col:9,row:4},{col:1,row:3},{col:11,row:3},{col:2,row:2},{col:3,row:2},{col:9,row:2},{col:10,row:2},{col:0,row:0},{col:0,row:1},{col:1,row:1},{col:5,row:1},{col:6,row:1},{col:7,row:1},{col:5,row:0},{col:7,row:0},{col:12,row:0},{col:12,row:1}],obstacles:[H(0,`S3Ob1`,`SCENERY_OBSTACLE`,280,140,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39,hiddenType:3}),H(1,`S3Ob2`,`SCENERY_OBSTACLE`,560,140,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39,hiddenType:3}),H(2,`S3Ob3`,`SCENERY_OBSTACLE`,0,210,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39}),H(3,`S3Ob4`,`SCENERY_OBSTACLE`,840,210,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39}),H(4,`S3Ob5`,`SCENERY_OBSTACLE`,420,420,70,70,{hp:4e3,rewardMoney:70,obstacleProtoId:39}),H(5,`L3Ob1`,`SCENERY_OBSTACLE`,140,0,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(6,`L3Ob2`,`SCENERY_OBSTACLE`,630,0,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(7,`L3Ob3`,`SCENERY_OBSTACLE`,0,140,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(8,`L3Ob4`,`SCENERY_OBSTACLE`,0,280,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(9,`L3Ob5`,`SCENERY_OBSTACLE`,140,350,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(10,`L3Ob6`,`SCENERY_OBSTACLE`,630,350,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(11,`L3Ob7`,`SCENERY_OBSTACLE`,770,280,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(12,`L3Ob8`,`SCENERY_OBSTACLE`,770,140,140,70,{hp:8e3,rewardMoney:150,obstacleProtoId:40}),H(13,`B1Ob1`,`SCENERY_OBSTACLE`,0,0,140,140,{hp:12e3,rewardMoney:300,obstacleProtoId:41}),H(14,`B1Ob2`,`SCENERY_OBSTACLE`,770,0,140,140,{hp:12e3,rewardMoney:300,obstacleProtoId:41})]}),Rn=F([Cn,wn,Tn]);F(Rn.map(e=>e.mapId));var zn=F([Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln]);F(zn.map(e=>e.mapId));var Bn=new Map(Rn.map(e=>[e.mapId,e])),Vn=new Map(zn.map(e=>[e.mapId,e]));function Hn(e){return Bn.get(e)}function Un(e){return Vn.get(e)}var Wn=F({grade:`A`,evidenceIds:[`EV.CONFIG.TURRET`,`EV.CONFIG.TOWER`,`EV.COMBAT.RANGE.LOADER`],note:`Exact turret_proto.txt and tower_config_proto.txt values; rangePx = rawRange * 2 per FUN_00a4b1b8 lsl #1 (DEC-026).`}),Gn=F({grade:`B`,evidenceIds:[`EV.COMBAT.TOWER.ATTACK.CHAIN`,`EV.COMBAT.TOWER.DAMAGE.VECTOR`],unknownIds:[`UNK-COMBAT-001`,`UNK-TOWER-001`],note:`FUN_00965464 multiplier * power * calibrationK (T6 partial, DEC-035); exact multiplier pending golden vector.`});function Kn(e){return F({grade:`C`,evidenceIds:[`EV.ASSET.TOWER.ATLAS`],bindingStatus:`unverified_static_binding`,unknownIds:[`UNK-ASSET-001`],note:`Tower ${e} sprite atlas binding not statically closed in T4 (UNK-ASSET-001 partial, DEC-028).`})}function U(e,t,n,r,i,a,o,s,c){return{level:t,levelKey:`${e}_${t}`,needMoney:n,sellMoneyList:r,power:i,attackFreqMs:a,rawRange:o,rangePx:o*2,monsterHpRatio:s,damageMultiplier:1,...c}}var qn=F([F({id:201,code:`bottle`,name:`瓶子炮`,attackKind:`single`,unlockTheme:1,unlockStage:1,assetKey:`tower_201`,levels:[U(201,1,100,[80,160,320],60,600,95,8900),U(201,2,180,[224,448,896],80,400,120,8900),U(201,3,260,[432,864,1728],100,250,150,8900)],statsProvenance:Wn,assetProvenance:{grade:`A`,evidenceIds:[`EV.ASSET.TOWER.ATLAS`],bindingStatus:`verified`,note:`201 -> Themes/Towers/TBottle.plist (Bottle%d%d.png, 9 frames, T4 DEC-028).`},damageProvenance:Gn}),F({id:202,code:`sunflower`,name:`太阳花`,attackKind:`aoe_ring`,unlockTheme:1,unlockStage:4,assetKey:`tower_202`,levels:[U(202,1,180,[144,288,576],100,1800,105,12100,{splashRadiusPx:210}),U(202,2,280,[368,736,1472],180,1300,105,12100,{splashRadiusPx:210}),U(202,3,360,[656,1312,2624],250,1e3,120,12100,{splashRadiusPx:240})],statsProvenance:Wn,assetProvenance:Kn(202),damageProvenance:Gn}),F({id:205,code:`snow_star`,name:`冰冻星`,attackKind:`aoe_ring`,unlockTheme:1,unlockStage:2,assetKey:`tower_205`,levels:[U(205,1,220,[176,352,704],100,2e3,95,15800,{splashRadiusPx:190,slowRatio:.75,slowDurationMs:4e3}),U(205,2,280,[400,800,1600],150,1500,105,15800,{splashRadiusPx:210,slowRatio:.65,slowDurationMs:5e3}),U(205,3,340,[672,1344,2688],250,1200,120,15800,{splashRadiusPx:240,slowRatio:.5,slowDurationMs:5e3})],statsProvenance:Wn,assetProvenance:Kn(205),damageProvenance:Gn}),F({id:208,code:`magic_ball`,name:`魔法球`,attackKind:`beam`,unlockTheme:1,unlockStage:18,assetKey:`tower_208`,levels:[U(208,1,160,[128,256,512],10,100,105,12200),U(208,2,320,[384,768,1536],18,100,120,12200),U(208,3,380,[688,1376,2752],34,100,135,12200)],statsProvenance:Wn,assetProvenance:Kn(208),damageProvenance:Gn}),F({id:214,code:`mushroom`,name:`蘑菇`,attackKind:`aoe_ring`,unlockTheme:2,unlockStage:29,assetKey:`tower_214`,levels:[U(214,1,220,[176,352,704],10,3e3,105,17300,{splashRadiusPx:210,slowRatio:.8,slowDurationMs:2e3}),U(214,2,260,[384,768,1536],30,2500,120,17300,{splashRadiusPx:240,slowRatio:.65,slowDurationMs:3e3}),U(214,3,380,[688,1376,2752],50,2e3,135,17300,{splashRadiusPx:270,slowRatio:.5,slowDurationMs:3e3})],statsProvenance:Wn,assetProvenance:Kn(214),damageProvenance:Gn})]),Jn=F(qn.map(e=>e.id)),Yn=F([{id:203,code:`snowball`,name:`雪球`,attackKind:`aoe_ring`,unlockTheme:1,unlockStage:10,assetKey:`tower_203`,levels:[U(203,1,160,[128,256,512],22,1100,125,13e3,{splashRadiusPx:90,slowRatio:.3,slowDurationMs:2200}),U(203,2,260,[336,672,1344],42,1e3,145,13e3,{splashRadiusPx:105,slowRatio:.4,slowDurationMs:2600}),U(203,3,320,[592,1184,2368],78,900,165,13e3,{splashRadiusPx:120,slowRatio:.5,slowDurationMs:3e3})],statsProvenance:Wn,assetProvenance:Kn(203),damageProvenance:Gn},{id:204,code:`firebottle`,name:`汽油瓶`,attackKind:`beam`,unlockTheme:1,unlockStage:11,assetKey:`tower_204`,levels:[U(204,1,180,[144,288,576],16,120,115,14e3,{splashRadiusPx:65}),U(204,2,260,[352,704,1408],28,120,130,14e3,{splashRadiusPx:75}),U(204,3,320,[608,1216,2432],46,110,145,14e3,{splashRadiusPx:85})],statsProvenance:Wn,assetProvenance:Kn(204),damageProvenance:Gn},{id:206,code:`rocket`,name:`火箭`,attackKind:`aoe_ring`,unlockTheme:1,unlockStage:26,assetKey:`tower_206`,levels:[U(206,1,220,[176,352,704],38,1300,160,15e3,{splashRadiusPx:95}),U(206,2,320,[432,864,1728],72,1200,185,15e3,{splashRadiusPx:110}),U(206,3,380,[736,1472,2944],125,1100,210,15e3,{splashRadiusPx:125})],statsProvenance:Wn,assetProvenance:Kn(206),damageProvenance:Gn},{id:207,code:`radar`,name:`雷达`,attackKind:`single`,unlockTheme:1,unlockStage:14,assetKey:`tower_207`,levels:[U(207,1,220,[176,352,704],52,650,210,15e3),U(207,2,320,[432,864,1728],90,600,245,15e3),U(207,3,380,[736,1472,2944],150,550,280,15e3)],statsProvenance:Wn,assetProvenance:Kn(207),damageProvenance:Gn},{id:209,code:`fan`,name:`风扇`,attackKind:`aoe_ring`,unlockTheme:1,unlockStage:7,assetKey:`tower_209`,levels:[U(209,1,160,[128,256,512],24,950,155,12500,{splashRadiusPx:75}),U(209,2,220,[304,608,1216],46,880,175,12500,{splashRadiusPx:90}),U(209,3,260,[512,1024,2048],82,800,195,12500,{splashRadiusPx:105})],statsProvenance:Wn,assetProvenance:Kn(209),damageProvenance:Gn},{id:213,code:`boomerang`,name:`回旋镖`,attackKind:`aoe_ring`,unlockTheme:2,unlockStage:15,assetKey:`tower_213`,levels:[U(213,1,180,[144,288,576],26,1e3,150,13500,{splashRadiusPx:150}),U(213,2,260,[352,704,1408],50,920,170,13500,{splashRadiusPx:170}),U(213,3,320,[608,1216,2432],88,840,190,13500,{splashRadiusPx:190})],statsProvenance:Wn,assetProvenance:Kn(213),damageProvenance:Gn},{id:215,code:`missile`,name:`导弹`,attackKind:`aoe_ring`,unlockTheme:2,unlockStage:34,assetKey:`tower_215`,levels:[U(215,1,220,[176,352,704],44,1250,260,16e3,{splashRadiusPx:90}),U(215,2,320,[432,864,1728],82,1150,300,16e3,{splashRadiusPx:105}),U(215,3,380,[736,1472,2944],145,1050,340,16e3,{splashRadiusPx:120})],statsProvenance:Wn,assetProvenance:Kn(215),damageProvenance:Gn}]),Xn=new Map([...qn,...Yn].map(e=>[e.id,e]));function Zn(e){return Xn.get(e)}var Qn=F([F({id:`original`,label:`原版复刻`,description:`10 HP carrot, exact 1:1 damagehp leak deduction, stage openturretidlist enforced (V1-V9/L2 acceptance authority).`,carrotMaxHp:10,carrotDamageCapPerLeak:null,enforceStageOpenTurrets:!0,overrideOpenTurretIds:null,damageCalibrationK:2,defaultSpeedMultiplier:1,provenance:{grade:`B`,evidenceIds:[`EV.CARROT.HP.INIT`,`EV.MONSTER.DAMAGEHP`],unknownIds:[`UNK-COMBAT-001`,`UNK-WAVE-001`],note:`DEC-029/DEC-032 original acceptance ruleset: 10 HP normal mode, exact 1:1 damagehp deduction, openturretidlist enforced. UNK-COMBAT-001: damageCalibrationK=2 is an empirical playable calibration (C), the minimum integer measured with legal M1 1_1-1_3 strategies; pending real-device dynamic closure (partial).`}}),F({id:`taotao`,label:`桃桃特供版`,description:`Product default ruleset (DEC-032 deliberate deviation from original): 20 HP carrot, leak damage capped at 10, all 5 M1 towers unlocked.`,carrotMaxHp:20,carrotDamageCapPerLeak:10,enforceStageOpenTurrets:!1,overrideOpenTurretIds:[...Jn],damageCalibrationK:2,defaultSpeedMultiplier:1,provenance:{grade:`C`,evidenceIds:[`EV.COMMITTEE.PLAN`],unknownIds:[`UNK-COMBAT-001`],note:`DEC-032 deliberate product deviation: 20 HP carrot, leak damage capped at 10, all 5 M1 towers unlocked on 1_1-1_3; not used for V1-V9/L2 acceptance. UNK-COMBAT-001: damageCalibrationK=2 is an empirical playable calibration (C), the minimum integer measured with legal M1 1_1-1_3 strategies; pending real-device dynamic closure (partial).`}})]),$n=new Map(Qn.map(e=>[e.id,e]));function er(e){return $n.get(e)}var tr=F({grade:`C`,evidenceIds:[`EV.M2.CALIBRATION`],note:`M2-T3 product/calibration tables derived from the M2-T1 m2_calibrated 10k-run economy report; Grade C pending user/L5 acceptance.`});function nr(e,t,n,r,i,a){return F({unitDefId:e,towerId:e,name:t,tier:n,cost:r,poolCopies:i,synergyTags:a,starMultipliers:[1,1.8,3.2],provenance:tr})}var rr=F([nr(201,`瓶子炮`,1,100,24,[`rapid_fire`,`heavy_artillery`]),nr(214,`蘑菇`,1,100,24,[`frost`,`area`]),nr(202,`太阳花`,1,100,24,[`area`,`heavy_artillery`]),nr(205,`冰冻星`,1,100,24,[`frost`,`area`]),nr(203,`雪球`,2,180,18,[`frost`,`area`]),nr(208,`魔法球`,2,180,18,[`rapid_fire`,`pierce`]),nr(209,`风扇`,2,180,18,[`rapid_fire`,`pierce`]),nr(213,`回旋镖`,2,180,18,[`area`,`pierce`]),nr(204,`汽油瓶`,3,240,15,[`area`,`heavy_artillery`]),nr(206,`火箭`,3,240,15,[`heavy_artillery`,`pierce`]),nr(207,`雷达`,3,240,15,[`rapid_fire`,`heavy_artillery`]),nr(215,`导弹`,3,240,15,[`heavy_artillery`,`pierce`])]);function ir(e,t,n,r,i,a){return F({synergyId:e,label:t,displayName:t,description:n,thresholds:[{threshold:r[0],bonusId:i[0]},{threshold:r[1],bonusId:i[1]}],bonuses:a,provenance:tr})}var ar=F([ir(`rapid_fire`,`疾风连射`,`提升疾风连射炮塔的攻击速度，高频倾泻火力。`,[2,4],[`rapid_fire_2`,`rapid_fire_4`],{rapid_fire_2:{attackPct:0,attackSpeedPct:.15,slowPct:0,summary:`成员攻速 +15%`},rapid_fire_4:{attackPct:0,attackSpeedPct:.35,slowPct:0,summary:`成员攻速 +35%`}}),ir(`area`,`范围爆破`,`强化范围爆破炮塔攻击力，高效清理群怪与障碍物。`,[2,4],[`area_2`,`area_4`],{area_2:{attackPct:.12,attackSpeedPct:0,slowPct:0,summary:`成员攻击 +12%`},area_4:{attackPct:.28,attackSpeedPct:0,slowPct:0,summary:`成员攻击 +28%`}}),ir(`frost`,`极寒霜冻`,`大幅强化寒冰炮塔减速控场，并为全队提供攻击增幅。`,[2,3],[`frost_2`,`frost_3`],{frost_2:{attackPct:0,attackSpeedPct:0,slowPct:.08,globalAttackPct:.05,summary:`寒冰减速 +8% · 全队攻击 +5%`},frost_3:{attackPct:0,attackSpeedPct:0,slowPct:.15,globalAttackPct:.12,summary:`寒冰减速 +15% · 全队攻击 +12%`}}),ir(`heavy_artillery`,`重炮轰击`,`重型火力协同，大幅提高重炮成员的攻击力。`,[2,4],[`heavy_artillery_2`,`heavy_artillery_4`],{heavy_artillery_2:{attackPct:.18,attackSpeedPct:0,slowPct:0,summary:`成员攻击 +18%`},heavy_artillery_4:{attackPct:.4,attackSpeedPct:0,slowPct:0,summary:`成员攻击 +40%`}}),ir(`pierce`,`贯穿射线`,`贯穿炮塔获得双维强化，兼具攻击与攻速提升。`,[2,4],[`pierce_2`,`pierce_4`],{pierce_2:{attackPct:.1,attackSpeedPct:.1,slowPct:0,summary:`成员攻击 +10% · 攻速 +10%`},pierce_4:{attackPct:.22,attackSpeedPct:.22,slowPct:0,summary:`成员攻击 +22% · 攻速 +22%`}})]),or={slow:F({propId:`slow`,label:`寒冰风暴`,price:120,cooldownMs:3e4,effect:`全场敌人减速 40%，持续 4s`,provenance:tr}),bomb:F({propId:`bomb`,label:`桃桃炸弹`,price:180,cooldownMs:45e3,effect:`对当前波次全体敌人造成 2,000 + 25% 最大生命值伤害（对 Boss 单次上限 15% 最大生命值）`,provenance:tr}),heal:F({propId:`heal`,label:`萝卜急救`,price:150,cooldownMs:6e4,effect:`萝卜恢复 5 HP（不超过当前规则集上限）`,provenance:tr})};Object.defineProperty(or,"provenance",{value:tr,enumerable:!1,writable:!1,configurable:!1});var sr=F(or),cr=F({1:[100,0,0,0],2:[80,20,0,0],3:[70,30,0,0],4:[55,39,6,0],5:[38,43,19,0],6:[25,46,26,3],7:[25,35,30,10],8:[15,28,35,22],9:[10,20,35,35],provenance:tr}),lr=F({1:0,2:2,3:4,4:0,5:6,6:14,7:24,provenance:tr}),ur=[3,8,12];Object.defineProperty(ur,"provenance",{value:tr,enumerable:!1,writable:!1,configurable:!1});var dr=F(ur);F([{synergyId:`rapid`,label:`连射疾风`,thresholds:[2,4],description:`提升攻速 15% / 35%`},{synergyId:`flame`,label:`烈焰灼烧`,thresholds:[2,4],description:`提升攻击力 15% / 35%`},{synergyId:`frost`,label:`极寒冰霜`,thresholds:[2,4],description:`增强减速与冰冻控制效果`},{synergyId:`pierce`,label:`穿透射线`,thresholds:[2,4],description:`提升穿透与攻击距离`},{synergyId:`aoe`,label:`范围爆破`,thresholds:[2,4],description:`提升破障与范围伤害 15% / 30%`},{synergyId:`electric`,label:`连锁雷电`,thresholds:[2,4],description:`电弧连锁跳数 +1 / +2`},{synergyId:`sniper`,label:`精确狙击`,thresholds:[2,4],description:`暴击率 +15% / +35%`},{synergyId:`economy`,label:`聚宝招财`,thresholds:[2,4],description:`波末额外金币 +20 / +50`}]);function W(e,t,n,r){return F({unitDefId:e,towerId:e,name:t,tier:n,cost:{1:100,2:160,3:220,4:280,5:360}[n],poolCopies:{1:24,2:20,3:16,4:12,5:9}[n],synergyTags:r})}F([W(201,`瓶子炮`,1,[`rapid`,`sniper`]),W(202,`太阳花`,1,[`aoe`,`flame`]),W(203,`雪球`,2,[`frost`,`aoe`]),W(204,`汽油瓶`,3,[`flame`,`aoe`]),W(205,`冰冻星`,1,[`frost`,`aoe`]),W(206,`火箭`,3,[`pierce`,`flame`]),W(207,`雷达`,3,[`sniper`,`rapid`]),W(208,`魔法球`,2,[`electric`,`rapid`]),W(209,`风扇`,2,[`pierce`,`rapid`]),W(210,`毒气瓶`,2,[`aoe`,`flame`]),W(211,`鱼刺`,2,[`rapid`,`sniper`]),W(212,`多重箭`,3,[`pierce`,`rapid`]),W(213,`回旋镖`,2,[`pierce`,`aoe`]),W(214,`蘑菇`,1,[`frost`,`economy`]),W(215,`导弹`,4,[`sniper`,`aoe`]),W(216,`玩具飞机`,4,[`pierce`,`sniper`]),W(217,`船锚炸弹`,3,[`aoe`,`economy`]),W(218,`拳套`,2,[`flame`,`sniper`]),W(219,`月亮`,3,[`frost`,`aoe`]),W(220,`章鱼`,3,[`aoe`,`rapid`]),W(221,`冰锥`,2,[`frost`,`pierce`]),W(222,`正电塔`,4,[`electric`,`sniper`]),W(223,`负电塔`,4,[`electric`,`aoe`]),W(224,`手电筒`,4,[`pierce`,`flame`]),W(225,`雪花`,3,[`frost`,`aoe`]),W(226,`忍者镖`,3,[`rapid`,`pierce`]),W(227,`便便`,1,[`frost`,`economy`]),W(228,`悠悠球`,2,[`rapid`,`aoe`]),W(229,`炸弹星`,4,[`aoe`,`flame`]),W(230,`爆弹塔`,5,[`aoe`,`flame`]),W(231,`乒乓球拍`,3,[`rapid`,`electric`]),W(232,`小铃铛`,5,[`electric`,`economy`]),W(300,`随机炮塔`,1,[`economy`])]),F({interestRatePct:10,maxInterestGold:100,obstacleClearFreeRerollThreshold:1,supportsThemeAdaptivePool:!0,supportsFull33BrawlPool:!0}),F({datasetVersion:Ve,stages:mn,towers:qn,enemies:Gt,maps:Rn,rulesets:Qn});function fr(){return F({datasetVersion:Ve,getStage:bn,listStageIds:()=>hn,getTower:Zn,listTowerIds:()=>Jn,getEnemy:Xt,listEnemyIds:()=>Kt,getMapLayout:Hn,getRuleset:er})}var pr=fr();F({datasetVersion:Ve,stages:gn,towers:qn,enemies:qt,maps:zn,rulesets:Qn});function mr(){return F({datasetVersion:Ve,getStage:xn,listStageIds:()=>_n,getTower:Zn,listTowerIds:()=>Jn,getEnemy:Xt,listEnemyIds:()=>Jt,getMapLayout:Un,getRuleset:er})}var G=mr(),hr=2,gr=4,_r=4,vr=8,yr=7,br={slow:sr.slow.label,bomb:sr.bomb.label,heal:sr.heal.label};function xr(e){return Number.isFinite(e)&&e>0?Math.trunc(e):0}function Sr(e){let t=new Map;for(let n of e){if(n.star>=3)continue;let e=`${n.unitDefId}:${n.star}`,r=t.get(e)??[];r.push(n.instanceId),t.set(e,r)}for(let e of t.values())if(e.length>=3)return[e[0],e[1],e[2]];return null}function Cr(e,t,n){let r=new Set(n.filter(e=>e.location===`board`).map(e=>e.unitDefId)),i=(e,t,n)=>{let i=e,a=[...e.thresholds].sort((e,t)=>e.threshold-t.threshold),o=a[n??0]?.threshold??a[0]?.threshold??0,s=a[n===null?0:Math.min(a.length-1,n+1)]?.threshold??o,c=a.map((e,t)=>{let r=i.bonuses?.[e.bonusId];return{threshold:e.threshold,summary:r?.summary??e.bonusId,active:n!==null&&t<=n}}),l=n!==null&&a[n]?i.bonuses?.[a[n].bonusId]:void 0,u=rr.filter(t=>t.synergyTags.includes(e.synergyId)).map(e=>e.unitDefId),d=u.filter(e=>r.has(e));return{synergyId:e.synergyId,label:e.displayName,description:i.description??``,activeUnits:t,threshold:o,nextThreshold:s,active:n!==null,activeTierIndex:n,activeSummary:l?.summary??null,tierEffects:c,memberUnitDefIds:u,activeUnitDefIds:d}};return t.map(t=>{let n=e.find(e=>e.synergyId===t.synergyId);return i(t,n?.activeUnits??0,n?.activeTierIndex??null)})}function wr(e,t,n,r={}){let i=xr(t),a=r.benchCapacity??vr,o=e.bench.filter(e=>e.location===`bench`),s=o.length+Math.max(0,r.taotaoCount??0)>=a,c=(r.rerollCostGold??hr)*j,l=(r.buyXpCostGold??gr)*j,u=r.buyXpGain??_r,d=r.maxPlayerLevel??yr,f=r.propLabels??br,p=e.shopOffers.map((t,n)=>{let r=null;return t===null?r=`empty_slot`:i<t.costGold*1e4?r=`insufficient_gold`:s&&o.filter(e=>e.unitDefId===t.unitDefId&&e.star===1).length<2?r=`bench_full`:(e.poolRemaining[String(t.unitDefId)]??0)<=0&&(r=`pool_exhausted`),{slotIndex:n,offer:t,costGold:t?.costGold??0,costFp:(t?.costGold??0)*j,disabled:r!==null,disabledReason:r,testId:`m2-shop-offer-${n}`}}),m=Array.from({length:a},(e,t)=>{let r=o[t]??null;return{slotIndex:t,unit:r,selected:r!==null&&n!==null&&r.instanceId===n,disabled:!1,testId:`m2-bench-slot-${t}`}}),h=Sr(e.bench),g=r.carrotHpFp!==void 0&&r.carrotMaxHpFp!==void 0&&r.carrotHpFp>=r.carrotMaxHpFp,_=typeof r.currentTick==`number`&&Number.isFinite(r.currentTick)?r.currentTick:0,v=r.propCooldownUntilTick??e.propCooldownUntilTick,y=[`slow`,`bomb`,`heal`].map(t=>{let n=e.props[t]<=0,r=v?.[t]??0,i=r>_?Math.ceil((r-_)/60):0,a=i>0?`冷却中 ${i}s`:n?`empty`:t===`heal`&&g?`full_hp`:null;return{propId:t,label:f[t],count:e.props[t],cooldownSec:i,disabled:a!==null,disabledReason:a,testId:`m2-prop-${t}`}});return{playerLevel:e.playerLevel,xp:e.xp,levelXpText:`Lv.${e.playerLevel} · XP ${e.xp}`,shopLocked:e.shopLocked,shop:p,reroll:{disabled:i<c,disabledReason:i<c?`insufficient_gold`:null,costFp:c,label:`刷新商店`},buyXp:{disabled:i<l||e.playerLevel>=d,disabledReason:i<l?`insufficient_gold`:e.playerLevel>=d?`max_level`:null,costFp:l,label:`购买人口`},bench:m,merge:{canMerge:h!==null,unitIds:h,testId:`m2-btn-merge`},synergies:Cr(e.synergies,r.synergyDefs??ar,e.bench),props:y,peachCoreCount:e.peachCore.count,threeStarCount:e.bench.filter(e=>e.star===3).length,xpGain:u}}var Tr=`carrot3-m1-hud-styles`,Er=`
/* === 《保卫萝卜3》原版字体与暖木/奶油卡通游戏风格 === */
@font-face {
  font-family: "luobo_bold";
  src: url("./assets/original/fonts/luobo_bold.ttf") format("truetype");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "luobo_medium";
  src: url("./assets/original/fonts/luobo_medium.ttf") format("truetype");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "luobo_multicolore";
  src: url("./assets/original/fonts/luobo_multicolore.ttf") format("truetype");
  font-weight: 800;
  font-style: normal;
  font-display: swap;
}
body {
  margin: 0;
  min-height: 100vh;
  background: radial-gradient(ellipse at 50% 18%, #633c1b 0%, #3d210d 55%, #231105 100%);
  color: #fff8e7;
  font-family: "luobo_medium", "luobo_bold", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
}
.c3-settlement-title,
.c3-m2-star-badge {
  font-family: "luobo_multicolore", "luobo_bold", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
}
.c3-metric-pill,
.c3-btn {
  font-family: "luobo_bold", "luobo_medium", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
}
.c3-m2-prop-btn[data-disabled-reason="full_hp"] {
  opacity: 0.72;
}

.c3-hud-shell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
  padding: 4px 14px 6px;
  user-select: none;
  background: transparent;
}

/* 主游戏画框：910x490 核心舞台 + 暖木浮雕边框 */
.c3-game-cabinet {
  position: relative;
  width: 910px;
  max-width: 100%;
  border-radius: 18px;
  border: 5px solid #6e3c16;
  box-shadow:
    0 0 0 2px #f6c96b,
    0 18px 46px rgba(18, 8, 2, 0.72),
    inset 0 2px 0 rgba(255, 236, 179, 0.45);
  background: #3f220e;
  overflow: hidden;
}

/* 顶部原版一体化暖木工具栏（与主游戏框无缝融合且零遮挡 13x7 顶行建塔格） */
.c3-hud-top-band {
  position: relative;
  z-index: 25;
  width: 100%;
  box-sizing: border-box;
  background: linear-gradient(180deg, #7d4519 0%, #562b0d 100%);
  border-bottom: 3px solid #f5c25b;
  box-shadow: inset 0 2px 0 rgba(255, 240, 195, 0.35);
}

.c3-top-hud-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 10px;
}

.c3-hud-metrics,
.c3-hud-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.c3-metric-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 999px;
  background: linear-gradient(180deg, #4b240b 0%, #341706 100%);
  border: 1.5px solid #d4943a;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5);
  font-size: 12px;
  font-weight: 800;
  color: #fff4cf;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
}

.c3-metric-pill[data-testid="hud-gold"] {
  color: #ffe45e;
  border-color: #f7c948;
}

.c3-metric-pill[data-testid="hud-wave"] {
  background: linear-gradient(180deg, #7c3f14 0%, #58290b 100%);
  border-color: #ffd36e;
  color: #fff9e6;
}

.c3-metric-label {
  color: #f2c88b;
  font-weight: 700;
  font-size: 11px;
}

/* 卡通 3D 立体木质/翡翠/琥珀游戏按钮 */
.c3-btn,
.c3-select {
  height: 28px;
  padding: 0 10px;
  border-radius: 10px;
  border: 2px solid #f2c36b;
  background: linear-gradient(180deg, #b86c29 0%, #864715 100%);
  color: #fff9e8;
  font-size: 12px;
  font-weight: 800;
  text-shadow: 0 1px 2px rgba(40, 15, 0, 0.85);
  box-shadow:
    0 3px 0 #4d2409,
    inset 0 1.5px 0 rgba(255, 240, 195, 0.45);
  cursor: pointer;
  transition: transform 0.08s ease, filter 0.12s ease;
}

.c3-btn:hover:not(:disabled),
.c3-select:hover:not(:disabled) {
  filter: brightness(1.1);
}

.c3-btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #4d2409;
}

.c3-btn:disabled,
.c3-select:disabled {
  opacity: 0.48;
  filter: grayscale(0.55);
  cursor: not-allowed;
}

.c3-select option {
  background: #4e270d;
  color: #fff6dc;
}

.c3-btn-primary {
  background: linear-gradient(180deg, #5fd145 0%, #2d9620 100%);
  border-color: #d7ff9e;
  box-shadow:
    0 3px 0 #195e11,
    inset 0 1.5px 0 rgba(255, 255, 220, 0.55);
}

.c3-btn-amber {
  background: linear-gradient(180deg, #ffb838 0%, #e0760c 100%);
  border-color: #fff0a8;
  color: #461c00;
  text-shadow: 0 1px 0 rgba(255, 244, 195, 0.7);
  box-shadow:
    0 3px 0 #8a4104,
    inset 0 1.5px 0 rgba(255, 252, 220, 0.65);
}

.c3-btn-sky {
  background: linear-gradient(180deg, #4cc3ff 0%, #167cd4 100%);
  border-color: #c2ecff;
  box-shadow:
    0 3px 0 #0c4782,
    inset 0 1.5px 0 rgba(235, 249, 255, 0.6);
}

.c3-btn-danger {
  background: linear-gradient(180deg, #ff6b57 0%, #c82a1e 100%);
  border-color: #ffd0c7;
  box-shadow:
    0 3px 0 #7a140d,
    inset 0 1.5px 0 rgba(255, 225, 220, 0.5);
}

.c3-btn-mode-toggle {
  background: linear-gradient(180deg, #ffd44d 0%, #e68a00 100%);
  border-color: #fff6c2;
  color: #4a1e00;
  text-shadow: 0 1px 0 rgba(255, 245, 200, 0.75);
  box-shadow:
    0 3px 0 #874700,
    inset 0 1.5px 0 rgba(255, 255, 230, 0.7);
  padding: 0 11px;
}

.c3-btn-mode-toggle[data-m2="true"] {
  background: linear-gradient(180deg, #b86cff 0%, #7329c7 100%);
  border-color: #efd6ff;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(30, 5, 55, 0.85);
  box-shadow: 0 3px 0 #44137a;
}

.c3-asset-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  opacity: 0.82;
}

.c3-asset-badge[data-status="ok"] {
  background: rgba(34, 114, 48, 0.78);
  border: 1px solid #96e6b3;
  color: #dcffe6;
}

.c3-asset-badge[data-status="degraded"] {
  background: rgba(133, 84, 14, 0.82);
  border: 1px solid #ffd88a;
  color: #fff2cc;
}

.c3-asset-badge[data-status="missing_ref"] {
  background: rgba(152, 34, 34, 0.85);
  border: 1px solid #ffb0b8;
  color: #ffe3e6;
}

/* 910x490 核心战场舞台 */
.c3-hud-stage-band {
  position: relative;
  width: 910px;
  height: 490px;
  margin: 0 auto;
  overflow: hidden;
  background: #2c4a38;
}

.c3-canvas-slot {
  position: relative;
  width: 100%;
  height: 100%;
  display: block;
  overflow: hidden;
}

.c3-canvas-slot canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  touch-action: manipulation;
}

/* 图集精灵裁剪容器 */
.c3-atlas-sprite-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.c3-atlas-sprite-inner {
  display: block;
  transform-origin: center center;
  flex-shrink: 0;
}

.c3-tower-svg-fallback {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 2px solid #fff3c4;
  color: #4a1e00;
  font-weight: 900;
  font-size: 16px;
  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.65);
}

.c3-coin-svg,
.c3-carrot-svg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
}

.c3-coin-svg {
  background: radial-gradient(circle at 35% 30%, #fff6a8, #f09c00);
  color: #5d2b00;
  border: 1.5px solid #fff099;
}

.c3-carrot-svg {
  background: radial-gradient(circle at 35% 30%, #ffb3a7, #e53935);
  color: #ffffff;
}

/* 底部浮层区（建造轮盘 / 升级出售条）浮于战场底沿内部 */
.c3-floating-slot-band {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 10px;
  z-index: 22;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}

.c3-slot-panel {
  pointer-events: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 7px 12px;
  background: linear-gradient(180deg, rgba(114, 61, 21, 0.95) 0%, rgba(74, 37, 11, 0.97) 100%);
  border: 2.5px solid #f7c95c;
  border-radius: 16px;
  box-shadow:
    0 6px 18px rgba(18, 8, 2, 0.65),
    inset 0 2px 0 rgba(255, 240, 195, 0.35);
}

.c3-slot-panel[data-mode="empty"] {
  pointer-events: none;
  padding: 3px 12px;
  background: rgba(65, 34, 12, 0.68);
  border-width: 1.5px;
  border-color: rgba(247, 201, 92, 0.5);
  box-shadow: none;
}

.c3-slot-panel-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.c3-slot-hint {
  color: #ffe8b8;
  font-size: 12px;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
}

/* 原版建造轮盘炮塔卡片按钮 */
.c3-tower-option {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  height: auto;
  min-width: 66px;
  padding: 5px 7px;
  border-radius: 12px;
  background: linear-gradient(180deg, #fff3d1 0%, #f1cc84 100%);
  border: 2.5px solid #7d4215;
  color: #4c2306;
  text-shadow: none;
  box-shadow:
    0 3px 0 #53280a,
    inset 0 2px 0 rgba(255, 255, 255, 0.8);
}

.c3-tower-option-name {
  font-size: 11px;
  font-weight: 900;
  line-height: 1.1;
}

.c3-tower-cost {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 1px 6px;
  border-radius: 999px;
  background: #5a2a0a;
  color: #ffe252;
  font-size: 11px;
  font-weight: 800;
}

/* === 深度融合《保卫萝卜3》美术风格的自走棋 HUD === */
.c3-m2-overlay-wrap {
  position: relative;
  width: 100%;
  background: linear-gradient(180deg, #683815 0%, #48230a 100%);
  border-top: 3px solid #f7c95c;
  box-shadow: inset 0 3px 8px rgba(255, 232, 168, 0.25);
  padding: 4px 10px 4px;
  box-sizing: border-box;
}

.c3-m2-hud {
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;
  box-sizing: border-box;
}

.c3-m2-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.c3-m2-synergy-panel {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
  align-items: center;
  gap: 4px;
  max-width: 100%;
}

.c3-synergy-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(54, 24, 7, 0.88);
  border: 1.5px solid #9e622b;
  color: #dfbe93;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  pointer-events: auto;
  transition: transform 0.12s ease, border-color 0.12s ease;
}

.c3-synergy-chip:hover,
.c3-synergy-chip[data-inspected="true"] {
  border-color: #ffe28a;
  transform: translateY(-1px);
}

.c3-synergy-chip[data-active="true"] {
  background: linear-gradient(180deg, #ffd95e 0%, #e08d10 100%);
  border-color: #fff6c9;
  color: #4a1e00;
  box-shadow: 0 0 10px rgba(255, 212, 77, 0.55);
}

.c3-synergy-chip-bonus {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(74, 30, 0, 0.18);
}

.c3-synergy-detail {
  background: rgba(34, 15, 4, 0.96);
  border: 2px solid #ffd56b;
  border-radius: 12px;
  padding: 8px 10px;
  margin-bottom: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: #fff3d6;
  font-size: 11px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  pointer-events: auto;
}

.c3-synergy-detail-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.c3-synergy-detail-desc {
  color: #e6c697;
  flex: 1;
}

.c3-synergy-close {
  padding: 2px 7px;
  min-height: 22px;
  font-size: 11px;
}

.c3-synergy-tiers {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.c3-synergy-tier-row {
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #cbb08b;
  font-weight: 700;
}

.c3-synergy-tier-row[data-active="true"] {
  background: rgba(255, 208, 72, 0.25);
  border: 1px solid #ffd25a;
  color: #ffe89e;
}

.c3-synergy-members {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.c3-synergy-member {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 210, 130, 0.2);
  color: #d6b892;
}

.c3-synergy-member[data-on-board="true"] {
  background: rgba(67, 178, 86, 0.25);
  border-color: #7ee887;
  color: #eaffec;
}

.c3-synergy-onboard {
  color: #7ee887;
  font-weight: 900;
}

.c3-m2-card-tags {
  font-size: 10px;
  line-height: 1.1;
  color: #4a2104;
  background: rgba(74, 33, 4, 0.12);
  padding: 1px 5px;
  border-radius: 999px;
  font-weight: 800;
}

.c3-m2-shop-bar[data-locked="true"] {
  border: 2px solid #ffd84d;
  border-radius: 12px;
  padding: 3px;
  box-shadow: 0 0 12px rgba(255, 216, 77, 0.35);
}

.c3-m2-prop-bar {
  display: flex;
  align-items: center;
  gap: 6px;
}

.c3-m2-prop-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 9px;
  border-radius: 999px;
  background: linear-gradient(180deg, #4ec4ff 0%, #1d75c8 100%);
  border: 2px solid #ccf0ff;
  color: #ffffff;
  font-size: 11px;
  font-weight: 800;
  box-shadow: 0 2px 0 #0c4178;
}

.c3-m2-shop-bar {
  display: flex;
  align-items: stretch;
  gap: 7px;
  flex-wrap: wrap;
}

.c3-m2-controls-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  min-width: 118px;
}

.c3-m2-cards-row {
  display: flex;
  flex: 1;
  gap: 6px;
  min-width: 0;
}

.c3-m2-shop-card .c3-tower-sprite-box {
  width: 30px !important;
  height: 30px !important;
}

.c3-m2-shop-card {
  flex: 1;
  min-width: 96px;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  height: auto;
  padding: 4px 5px 4px;
  border-radius: 12px;
  background: linear-gradient(180deg, #fff7df 0%, #f4d28c 100%);
  border: 2.5px solid #8a4c18;
  color: #4a2104;
  text-shadow: none;
  box-shadow:
    0 3px 0 #4f2507,
    inset 0 2px 0 rgba(255, 255, 255, 0.85);
}

.c3-m2-shop-card[data-tier="2"] {
  background: linear-gradient(180deg, #e9ffef 0%, #9ce8b6 100%);
  border-color: #1f7a44;
}

.c3-m2-shop-card[data-tier="3"] {
  background: linear-gradient(180deg, #eef6ff 0%, #a5d4ff 100%);
  border-color: #1d63b8;
}

.c3-m2-shop-card[data-empty="true"] {
  background: rgba(54, 25, 8, 0.65);
  border: 2px dashed #a86c34;
  color: #c89f71;
  box-shadow: none;
  justify-content: center;
}

.c3-m2-card-title {
  font-size: 12px;
  font-weight: 900;
  color: #4c2105;
  line-height: 1.1;
}

.c3-m2-card-price {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 8px;
  border-radius: 999px;
  background: #572808;
  color: #ffe45e;
  font-size: 11px;
  font-weight: 800;
}

.c3-m2-bench-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  background: rgba(45, 19, 5, 0.72);
  border: 2px solid #9f5d24;
  border-radius: 12px;
  flex-wrap: wrap;
}

.c3-m2-bench-slot {
  box-sizing: border-box;
  overflow: hidden;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  width: 68px;
  height: 54px;
  padding: 3px;
  border-radius: 10px;
  background: linear-gradient(180deg, #6b3915 0%, #4c260b 100%);
  border: 2px solid #b57335;
  color: #f6ddb2;
  font-size: 10px;
  font-weight: 800;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.45);
}

.c3-m2-bench-slot[data-selected="true"] {
  border-color: #ffe866;
  box-shadow: 0 0 0 2px rgba(255, 232, 102, 0.55);
}

.c3-taotao-slot {
  background: linear-gradient(180deg, #8e325c 0%, #5c1b3a 100%);
  border-color: #ff9ec9;
}

.c3-m2-bench-slot[data-taotao-eligible="true"] {
  border-color: #ffe852;
  box-shadow: 0 0 12px rgba(255, 232, 82, 0.9), inset 0 0 8px rgba(255, 232, 82, 0.5);
  transform: translateY(-2px);
}

.c3-m2-bench-slot[data-taotao-eligible="false"] {
  opacity: 0.42;
}

.c3-taotao-hint {
  padding: 4px 10px;
  border-radius: 8px;
  background: rgba(142, 50, 92, 0.9);
  border: 1.5px solid #ffb3d6;
  color: #fff2f8;
  font-size: 11px;
  font-weight: 800;
  text-align: center;
}

.c3-m2-star-badge {
  color: #ffe45e;
  background: rgba(32, 12, 2, 0.86);
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 900;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95);
}

.c3-toast {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 60;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 12px;
  border: 2px solid #f6c96b;
  background: linear-gradient(180deg, #743e18 0%, #4d250b 100%);
  color: #fff6dc;
  font-size: 13px;
  font-weight: 700;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}

.c3-toast[data-tone="warning"] {
  border-color: #ffca47;
  background: linear-gradient(180deg, #8c520d 0%, #5c3205 100%);
}

.c3-toast[data-tone="error"] {
  border-color: #ff9c9c;
  background: linear-gradient(180deg, #9c2424 0%, #631111 100%);
}

.c3-settlement-overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  padding: 8px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(24, 11, 3, 0.72);
  backdrop-filter: blur(2px);
}

.c3-settlement-card {
  width: 430px;
  max-width: calc(100% - 16px);
  max-height: calc(100dvh - 16px);
  overflow-y: auto;
  box-sizing: border-box;
  padding: 20px 22px;
  border-radius: 20px;
  background: linear-gradient(180deg, #fff6dc 0%, #f3d493 100%);
  border: 4px solid #7a4014;
  box-shadow:
    0 0 0 2px #ffe08a,
    0 18px 40px rgba(0, 0, 0, 0.65);
  color: #4c2105;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.c3-settlement-title {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
  text-align: center;
  color: #7c3406;
  text-shadow: 0 2px 0 rgba(255, 255, 255, 0.75);
}

.c3-settlement-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.c3-settlement-stat {
  padding: 7px 10px;
  border-radius: 10px;
  background: rgba(122, 64, 20, 0.12);
  border: 1.5px solid #c99246;
  font-size: 13px;
  font-weight: 800;
  color: #4f2306;
}

.c3-settlement-hash {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 11px;
  word-break: break-all;
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(74, 34, 8, 0.12);
  border: 1px solid #b8813a;
  color: #5c2e0e;
}


.c3-settlement-subtitle {
  text-align: center;
  color: #6b350d;
  font-size: 12px;
  font-weight: 800;
}

.c3-settlement-stat-full {
  grid-column: 1 / -1;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 11px;
  word-break: break-all;
}

.c3-bench-action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(94, 46, 12, 0.92);
  border: 1.5px solid #ffd45e;
  color: #fff6d6;
  font-size: 11px;
  font-weight: 800;
  min-width: 0;
}

.c3-bench-action-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.2;
}

.c3-bench-action-btns {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.c3-bench-action-bar .c3-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  height: 28px;
  padding: 0 10px;
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
}

.c3-bench-cancel-btn {
  background: linear-gradient(180deg, #8e5a2b 0%, #633814 100%);
  border-color: #d9a05b;
  color: #fff6dc;
}

.c3-settlement-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 4px;
}


.c3-finalwave-banner {
  position: absolute;
  top: 14%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 32;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 16px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(196, 38, 22, 0.92) 0%, rgba(122, 16, 8, 0.94) 100%);
  border: 2.5px solid #ffe066;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
}

.c3-finalwave-text {
  color: #fff6c9;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 1px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.85);
}

.c3-trophy-badge {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 900;
  border: 2px solid #d4943a;
  background: linear-gradient(180deg, #ffe787 0%, #f0ad28 100%);
  color: #542200;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
}

.c3-trophy-badge[data-tier="silver"] {
  background: linear-gradient(180deg, #f3f7fc 0%, #b7c7d9 100%);
  border-color: #7c93ad;
  color: #203347;
}

.c3-trophy-badge[data-tier="wood"] {
  background: linear-gradient(180deg, #e0b07a 0%, #a86b32 100%);
  border-color: #6e3f16;
  color: #fff7e6;
}

.c3-trophy-badge[data-tier="defeat"] {
  background: linear-gradient(180deg, #ff8a7a 0%, #c93326 100%);
  border-color: #ffcfc7;
  color: #ffffff;
}

/* === 手机端全场景自适应布局（竖屏 + 横屏 + 刘海安全区 + 触控精准映射） === */
.c3-m2-drawer-toggle {
  display: none;
}

/* ---------- 1. 手机竖屏模式 (Portrait: 375x667 / 390x844 / 412x915 等) ---------- */
@media (max-width: 940px) and (orientation: portrait), (max-width: 600px) and (orientation: portrait) {
  /* 手机默认 CSS 强制横屏（无需等待浏览器 orientation.lock，首帧即横屏） */
  html:not([data-mobile-orientation="portrait"]),
  html:not([data-mobile-orientation="portrait"]) body {
    width: 100vw;
    height: 100dvh;
    min-height: 100dvh;
    margin: 0;
    padding: 0;
    overflow: hidden;
    touch-action: manipulation;
    overscroll-behavior: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
  }

  html:not([data-mobile-orientation="portrait"]) #app {
    position: fixed;
    top: 0;
    left: 0;
    width: 100dvh;
    height: 100vw;
    min-height: 100vw;
    transform: rotate(90deg) translateY(-100%);
    transform-origin: top left;
    overflow: hidden;
    box-sizing: border-box;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-hud-shell {
    width: 100%;
    height: 100%;
    padding:
      max(2px, env(safe-area-inset-top))
      max(4px, env(safe-area-inset-right))
      max(2px, env(safe-area-inset-bottom))
      max(4px, env(safe-area-inset-left));
    overflow: hidden;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-game-cabinet {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 252px;
    grid-template-rows: 38px minmax(0, 1fr);
    grid-template-areas:
      "topbar sidebar"
      "stage  sidebar";
    width: 100%;
    height: 100%;
    max-width: 100%;
    border-width: 2px;
    border-radius: 10px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-game-cabinet[data-m2-collapsed="true"] {
    grid-template-columns: minmax(0, 1fr) 36px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-hud-top-band {
    grid-area: topbar;
    border-bottom-width: 2px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-top-hud-bar {
    flex-wrap: nowrap;
    padding: 2px 4px;
    gap: 3px;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    justify-content: space-between;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-top-hud-bar::-webkit-scrollbar {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-hud-metrics,
  html:not([data-mobile-orientation="portrait"]) .c3-hud-actions {
    flex-wrap: nowrap;
    gap: 4px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-metric-pill[data-testid="hud-score"],
  html:not([data-mobile-orientation="portrait"]) .c3-metric-pill[data-testid="hud-kills"] {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-metric-pill {
    padding: 1px 6px;
    font-size: 11px;
    white-space: nowrap;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-btn,
  html:not([data-mobile-orientation="portrait"]) .c3-select {
    min-height: 24px;
    height: 24px;
    min-width: 32px;
    padding: 0 5px;
    font-size: 11px;
    border-radius: 7px;
    white-space: nowrap;
  }
  html:not([data-mobile-orientation="portrait"]) .c3-select {
    max-width: 66px;
  }

  /* 横屏战场：交给 Phaser Scale.FIT + ResizeObserver 严格保持 910:490，禁止 CSS 拉伸变形 */
  html:not([data-mobile-orientation="portrait"]) .c3-hud-stage-band {
    grid-area: stage;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #2b1708;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-floating-slot-band {
    left: 4px;
    right: 4px;
    bottom: 4px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-slot-panel {
    padding: 3px 6px;
    gap: 4px;
    border-radius: 10px;
    max-width: 100%;
    box-sizing: border-box;
    justify-content: flex-start;
    overflow-x: auto;
    flex-wrap: nowrap;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-slot-panel[data-mode="empty"] {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-slot-panel-group {
    flex-wrap: nowrap;
    gap: 4px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-slot-hint {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-tower-option {
    height: auto;
    min-width: 48px;
    padding: 3px 4px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-tower-option .c3-tower-sprite-box {
    width: 26px !important;
    height: 26px !important;
  }

  /* 横屏右侧自走棋抽屉：紧凑零滚屏，一屏同时看清 5 商店卡 + 8 备战席（含桃桃） */
  html:not([data-mobile-orientation="portrait"]) .c3-m2-overlay-wrap {
    grid-area: sidebar;
    position: relative;
    height: 100%;
    border-top: none;
    border-left: 2px solid #f7c95c;
    padding: 4px 5px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-overlay-wrap::-webkit-scrollbar {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-drawer-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 24px;
    height: 24px;
    margin-bottom: 2px;
    border-radius: 6px;
    border: 1.5px solid #f5c25b;
    background: #5b2e0e;
    color: #ffe8a3;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-game-cabinet[data-m2-collapsed="true"] .c3-m2-overlay-wrap {
    padding: 4px 3px;
    display: flex;
    align-items: stretch;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-game-cabinet[data-m2-collapsed="true"] .c3-m2-drawer-toggle {
    height: 100%;
    margin-bottom: 0;
    writing-mode: vertical-rl;
    letter-spacing: 2px;
    font-size: 11px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-game-cabinet[data-m2-collapsed="true"] .c3-m2-hud {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-hud {
    gap: 2px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-top-row {
    flex-direction: column;
    align-items: stretch;
    gap: 3px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-synergy-panel {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    gap: 3px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-synergy-panel::-webkit-scrollbar {
    display: none;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-synergy-chip {
    flex-shrink: 0;
    padding: 1px 5px;
    font-size: 10px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-prop-bar {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    justify-content: space-between;
    gap: 2px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-prop-btn {
    flex: 1 1 0;
    min-width: 0;
    box-sizing: border-box;
    justify-content: center;
    min-height: 26px;
    height: 26px;
    padding: 0 2px;
    font-size: 10px;
    letter-spacing: -0.4px;
    gap: 1px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-shop-bar {
    flex-direction: column;
    gap: 2px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-controls-col {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    gap: 3px;
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-controls-col .c3-metric-pill {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 26px;
    min-height: 26px;
    padding: 0 4px;
    font-size: 10px;
    line-height: 1;
    text-align: center;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-controls-col .c3-btn {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    min-height: 26px;
    height: 26px;
    padding: 0 3px;
    font-size: 10px;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 2x2 对称两行排布 4 张卡，触控更大且备战席全部首屏可见 */
  html:not([data-mobile-orientation="portrait"]) .c3-m2-cards-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-shop-card {
    box-sizing: border-box;
    height: 60px;
    min-height: 60px;
    max-height: 60px;
    min-width: 0;
    padding: 3px 4px;
    gap: 1px;
    justify-content: center;
    border-radius: 7px;
    border-width: 1.5px;
    overflow: hidden;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-shop-card .c3-tower-sprite-box {
    width: 24px !important;
    height: 24px !important;
    flex-shrink: 0;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-card-tags {
    font-size: 10px;
    display: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-card-title {
    font-size: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-card-price {
    font-size: 10px;
    padding: 0 4px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-taotao-hint {
    padding: 2px 5px;
    font-size: 10px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-bench-bar {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2px;
    padding: 2px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-bench-slot {
    box-sizing: border-box;
    width: 100%;
    height: 42px;
    min-height: 42px;
    max-height: 42px;
    padding: 1px;
    gap: 0;
    border-radius: 6px;
    border-width: 1.5px;
    font-size: 10px;
    overflow: hidden;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-bench-slot .c3-taotao-icon {
    width: 18px !important;
    height: 18px !important;
    font-size: 11px !important;
    border-width: 1px !important;
    flex-shrink: 0;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-bench-slot .c3-tower-sprite-box {
    width: 18px !important;
    height: 18px !important;
    flex-shrink: 0;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-bench-action-bar {
    padding: 1px 5px;
    font-size: 10px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-bench-action-bar .c3-btn {
    padding: 0 6px;
    min-height: 22px;
    height: 22px;
    font-size: 10px;
    line-height: 1;
    white-space: nowrap;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-m2-star-badge {
    font-size: 10px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-settlement-card {
    width: 340px;
    padding: 10px 12px;
    gap: 6px;
    border-radius: 14px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-settlement-title {
    font-size: 18px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-settlement-stat {
    padding: 4px 6px;
    font-size: 11px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-overlay,
  html:not([data-mobile-orientation="portrait"]) .c3-tutorial-overlay,
  html:not([data-mobile-orientation="portrait"]) .c3-settlement-overlay {
    width: 100%;
    height: 100%;
    padding: 8px 12px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-card {
    width: min(460px, 86%);
    max-height: calc(100% - 12px);
    gap: 10px;
    padding: 12px 16px;
    border-radius: 14px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-card-stages {
    width: min(760px, 94%);
    max-height: calc(100% - 12px);
    padding: 10px 16px;
    gap: 8px;
    overflow: hidden;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-header {
    flex-shrink: 0;
    gap: 8px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-title {
    font-size: 20px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-subtitle {
    font-size: 11px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-stage-grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
    align-content: start;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-btn.c3-stage-card {
    height: auto;
    min-height: 70px;
    padding: 6px 8px;
    gap: 2px;
    border-radius: 12px;
    white-space: normal;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-stage-card-num {
    font-size: 10px;
    line-height: 1.2;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-stage-card-title {
    font-size: 14px;
    line-height: 1.25;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-stage-card-meta {
    font-size: 10px;
    line-height: 1.2;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-footer {
    flex-shrink: 0;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-actions {
    gap: 8px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-start-btn-main,
  html:not([data-mobile-orientation="portrait"]) .c3-start-btn-tutorial,
  html:not([data-mobile-orientation="portrait"]) .c3-start-btn-secondary {
    min-height: 36px;
    height: 36px;
    font-size: 13px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-hud-menu-backdrop {
    width: 100%;
    height: 100%;
    padding: 8px 12px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-hud-menu-popover {
    width: min(250px, 82%);
    max-height: calc(100% - 16px);
    padding: 10px 12px;
    gap: 6px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-btn.c3-hud-menu-item {
    min-height: 32px;
    height: 32px;
    font-size: 12px;
    padding: 0 12px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-tutorial-card {
    width: min(520px, 90%);
    max-height: calc(100% - 12px);
    gap: 8px;
    padding: 12px 16px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-settlement-card {
    max-height: calc(100% - 12px);
  }

  html:not([data-mobile-orientation="portrait"]) .c3-battle-tip-banner {
    top: 42px;
    padding: 4px 10px;
    font-size: 11px;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-canvas-slot {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  html:not([data-mobile-orientation="portrait"]) .c3-canvas-slot canvas {
    width: min(100%, calc(100% * 910 / 490)) !important;
    height: auto !important;
    max-width: 100% !important;
    max-height: 100% !important;
    aspect-ratio: 910 / 490;
    margin: 0 !important;
  }


  /* 手机手动切竖屏模式（在开始界面切换后生效） */

  html[data-mobile-orientation="portrait"],
  html[data-mobile-orientation="portrait"] body,
  html[data-mobile-orientation="portrait"] #app {
    width: 100%;
    height: 100dvh;
    min-height: 100dvh;
    overflow: hidden;
    touch-action: manipulation;
    overscroll-behavior: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
  }

  html[data-mobile-orientation="portrait"] .c3-hud-shell {
    width: 100vw;
    height: 100dvh;
    padding:
      max(4px, env(safe-area-inset-top))
      max(4px, env(safe-area-inset-right))
      max(4px, env(safe-area-inset-bottom))
      max(4px, env(safe-area-inset-left));
    overflow: hidden;
    justify-content: flex-start;
  }

  html[data-mobile-orientation="portrait"] .c3-game-cabinet {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    max-width: 100%;
    border-width: 2.5px;
    border-radius: 12px;
  }

  html[data-mobile-orientation="portrait"] .c3-hud-top-band {
    flex-shrink: 0;
    border-bottom-width: 2px;
  }

  html[data-mobile-orientation="portrait"] .c3-top-hud-bar {
    flex-direction: column;
    align-items: stretch;
    padding: 4px 6px;
    gap: 4px;
  }

  html[data-mobile-orientation="portrait"] .c3-hud-metrics,
  html[data-mobile-orientation="portrait"] .c3-hud-actions {
    width: 100%;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: center;
    gap: 3px;
  }

  html[data-mobile-orientation="portrait"] .c3-metric-pill[data-testid="hud-score"],
  html[data-mobile-orientation="portrait"] .c3-metric-pill[data-testid="hud-kills"] {
    display: none;
  }

  html[data-mobile-orientation="portrait"] .c3-metric-pill {
    padding: 2px 6px;
    font-size: 11px;
    white-space: nowrap;
  }

  html[data-mobile-orientation="portrait"] .c3-btn,
  html[data-mobile-orientation="portrait"] .c3-select {
    min-height: 34px;
    height: 34px;
    min-width: 30px;
    padding: 0 6px;
    font-size: 11px;
    border-radius: 8px;
    white-space: nowrap;
  }

  html[data-mobile-orientation="portrait"] .c3-hud-actions {
    gap: 2px;
  }

  html[data-mobile-orientation="portrait"] .c3-hud-actions .c3-btn,
  html[data-mobile-orientation="portrait"] .c3-hud-actions .c3-select {
    min-width: 28px;
    padding: 0 4px;
    font-size: 10px;
  }

  html[data-mobile-orientation="portrait"] .c3-hud-actions .c3-select {
    max-width: 58px;
  }

  html[data-mobile-orientation="portrait"] .c3-auto-wave-pill {
    padding: 2px 5px;
    font-size: 10px;
  }

  /* 战场画布：100% 宽度按 910:490 严格等比撑满，零裁切、零变形、触控 1:1 精准 */
  html[data-mobile-orientation="portrait"] .c3-hud-stage-band {
    width: 100%;
    height: auto;
    aspect-ratio: 910 html[data-mobile-orientation="portrait"] / $ {MAP_HEIGHT_PX}html[data-mobile-orientation="portrait"] ;
    flex-shrink: 0;
    margin: 0;
    background: #2b1708;
  }

  .c3-floating-slot-band {
    left: 4px;
    right: 4px;
    bottom: 4px;
  }

  html[data-mobile-orientation="portrait"] .c3-slot-panel {
    padding: 4px 6px;
    gap: 4px;
    border-radius: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    justify-content: flex-start;
    overflow-x: hidden;
    flex-wrap: wrap;
  }

  html[data-mobile-orientation="portrait"] .c3-slot-panel[data-mode="empty"] {
    display: none;
  }

  html[data-mobile-orientation="portrait"] .c3-slot-panel-group {
    flex-wrap: wrap;
    max-width: 100%;
    gap: 4px;
  }

  html[data-mobile-orientation="portrait"] .c3-slot-hint {
    display: block;
    width: 100%;
    font-size: 11px;
    line-height: 1.25;
    text-align: left;
  }

  html[data-mobile-orientation="portrait"] .c3-tower-option {
    height: auto;
    min-width: 50px;
    padding: 4px 5px;
    border-radius: 8px;
    text-align: center;
    justify-content: center;
  }

  html[data-mobile-orientation="portrait"] .c3-tower-option .c3-tower-sprite-box {
    width: 28px !important;
    height: 28px !important;
  }

  /* 竖屏自走棋区域：自然占据战场下方全部剩余高度 */
  html[data-mobile-orientation="portrait"] .c3-m2-overlay-wrap {
    flex: 1;
    min-height: 0;
    width: 100%;
    padding: 6px 6px max(6px, env(safe-area-inset-bottom));
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-hud {
    gap: 6px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-top-row {
    flex-direction: column;
    align-items: stretch;
    gap: 5px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-synergy-panel {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    gap: 4px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-synergy-panel::-webkit-scrollbar {
    display: none;
  }

  html[data-mobile-orientation="portrait"] .c3-synergy-chip {
    flex-shrink: 0;
    padding: 2px 7px;
    font-size: 10px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-prop-bar {
    width: 100%;
    gap: 5px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-prop-btn {
    flex: 1;
    justify-content: center;
    min-height: 34px;
    height: 34px;
    padding: 0 6px;
    font-size: 11px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-shop-bar {
    flex-direction: column;
    gap: 6px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-controls-col {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: center;
    gap: 4px;
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-controls-col .c3-metric-pill {
    box-sizing: border-box;
    justify-content: center;
    height: 32px;
    padding: 0 3px;
    font-size: 10px;
    line-height: 1.15;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-controls-col .c3-btn {
    min-width: 0;
    width: 100%;
    min-height: 32px;
    height: 32px;
    padding: 0 3px;
    font-size: 10px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    justify-content: center;
    text-align: center;
  }

  /* 竖屏 4 张商店卡：单行 4 列 100% 等宽铺满，零留白、零横向溢出 */
  html[data-mobile-orientation="portrait"] .c3-m2-cards-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 5px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-shop-card {
    height: auto;
    min-height: 82px;
    min-width: 0;
    padding: 5px 3px;
    gap: 3px;
    border-radius: 9px;
    border-width: 2px;
    overflow: hidden;
    justify-content: space-between;
    text-align: center;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-shop-card .c3-tower-sprite-box {
    width: 34px !important;
    height: 34px !important;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-card-title {
    font-size: 10px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    text-align: center;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-card-tags {
    font-size: 10px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    text-align: center;
    box-sizing: border-box;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-card-price {
    font-size: 10px;
    line-height: 1.15;
    padding: 0 5px;
    white-space: nowrap;
    text-align: center;
  }

  /* 竖屏 8 格备战席（含桃桃）：4x2 触控友好网格 */
  html[data-mobile-orientation="portrait"] .c3-m2-bench-bar {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 5px;
    padding: 5px;
  }

  html[data-mobile-orientation="portrait"] .c3-m2-bench-slot {
    width: 100%;
    height: 48px;
    padding: 2px;
    border-radius: 9px;
    border-width: 2px;
    font-size: 10px;
  }

  html[data-mobile-orientation="portrait"] .c3-settlement-card {
    padding: 14px 14px;
    gap: 8px;
  }

  html[data-mobile-orientation="portrait"] .c3-settlement-title {
    font-size: 20px;
  }

  html[data-mobile-orientation="portrait"] .c3-bench-action-bar {
    padding: 4px 6px;
    gap: 4px;
    font-size: 10px;
  }

  html[data-mobile-orientation="portrait"] .c3-bench-action-bar .c3-btn {
    min-height: 28px;
    height: 28px;
    min-width: 44px;
    padding: 0 8px;
    font-size: 11px;
    line-height: 1;
    white-space: nowrap;
  }

  html[data-mobile-orientation="portrait"] .c3-stage-grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    align-content: start;
  }

  html[data-mobile-orientation="portrait"] .c3-btn.c3-stage-card {
    height: auto;
    min-height: 66px;
    padding: 8px 8px;
    gap: 3px;
    border-radius: 12px;
    white-space: normal;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  html[data-mobile-orientation="portrait"] .c3-stage-card-num {
    font-size: 10px;
    line-height: 1.2;
  }

  html[data-mobile-orientation="portrait"] .c3-stage-card-title {
    font-size: 13px;
    line-height: 1.25;
  }

  html[data-mobile-orientation="portrait"] .c3-stage-card-meta {
    font-size: 10px;
    line-height: 1.2;
  }

}

/* ---------- 2. 手机横屏模式 (Landscape: 667x375 / 844x390 / 915x412 等) ---------- */
@media (orientation: landscape) and (max-height: 560px), (orientation: landscape) and (max-width: 960px) and (pointer: coarse) {

  html, body, #app {
    width: 100%;
    height: 100dvh;
    min-height: 100dvh;
    overflow: hidden;
    touch-action: manipulation;
    overscroll-behavior: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
  }

  .c3-hud-shell {
    width: 100vw;
    height: 100dvh;
    padding:
      max(2px, env(safe-area-inset-top))
      max(4px, env(safe-area-inset-right))
      max(2px, env(safe-area-inset-bottom))
      max(4px, env(safe-area-inset-left));
    overflow: hidden;
  }

  .c3-game-cabinet {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 252px;
    grid-template-rows: 38px minmax(0, 1fr);
    grid-template-areas:
      "topbar sidebar"
      "stage  sidebar";
    width: 100%;
    height: 100%;
    max-width: 100%;
    border-width: 2px;
    border-radius: 10px;
  }

  .c3-game-cabinet[data-m2-collapsed="true"] {
    grid-template-columns: minmax(0, 1fr) 36px;
  }

  .c3-hud-top-band {
    grid-area: topbar;
    border-bottom-width: 2px;
  }

  .c3-top-hud-bar {
    flex-wrap: nowrap;
    padding: 2px 4px;
    gap: 3px;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    justify-content: space-between;
  }

  .c3-top-hud-bar::-webkit-scrollbar {
    display: none;
  }

  .c3-hud-metrics,
  .c3-hud-actions {
    flex-wrap: nowrap;
    gap: 4px;
  }

  .c3-metric-pill[data-testid="hud-score"],
  .c3-metric-pill[data-testid="hud-kills"] {
    display: none;
  }

  .c3-metric-pill {
    padding: 1px 6px;
    font-size: 11px;
    white-space: nowrap;
  }

  .c3-btn,
  .c3-select {
    min-height: 24px;
    height: 24px;
    min-width: 32px;
    padding: 0 5px;
    font-size: 11px;
    border-radius: 7px;
    white-space: nowrap;
  }
  .c3-select {
    max-width: 66px;
  }

  /* 横屏战场：交给 Phaser Scale.FIT + ResizeObserver 严格保持 910:490，禁止 CSS 拉伸变形 */
  .c3-hud-stage-band {
    grid-area: stage;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #2b1708;
  }

  .c3-floating-slot-band {
    left: 4px;
    right: 4px;
    bottom: 4px;
  }

  .c3-slot-panel {
    padding: 3px 6px;
    gap: 4px;
    border-radius: 10px;
    max-width: 100%;
    box-sizing: border-box;
    justify-content: flex-start;
    overflow-x: auto;
    flex-wrap: nowrap;
  }

  .c3-slot-panel[data-mode="empty"] {
    display: none;
  }

  .c3-slot-panel-group {
    flex-wrap: nowrap;
    gap: 4px;
  }

  .c3-slot-hint {
    display: none;
  }

  .c3-tower-option {
    height: auto;
    min-width: 48px;
    padding: 3px 4px;
  }

  .c3-tower-option .c3-tower-sprite-box {
    width: 26px !important;
    height: 26px !important;
  }

  /* 横屏右侧自走棋抽屉：紧凑零滚屏，一屏同时看清 5 商店卡 + 8 备战席（含桃桃） */
  .c3-m2-overlay-wrap {
    grid-area: sidebar;
    position: relative;
    height: 100%;
    border-top: none;
    border-left: 2px solid #f7c95c;
    padding: 4px 5px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  .c3-m2-overlay-wrap::-webkit-scrollbar {
    display: none;
  }

  .c3-m2-drawer-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 24px;
    height: 24px;
    margin-bottom: 2px;
    border-radius: 6px;
    border: 1.5px solid #f5c25b;
    background: #5b2e0e;
    color: #ffe8a3;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
  }

  .c3-game-cabinet[data-m2-collapsed="true"] .c3-m2-overlay-wrap {
    padding: 4px 3px;
    display: flex;
    align-items: stretch;
  }

  .c3-game-cabinet[data-m2-collapsed="true"] .c3-m2-drawer-toggle {
    height: 100%;
    margin-bottom: 0;
    writing-mode: vertical-rl;
    letter-spacing: 2px;
    font-size: 11px;
  }

  .c3-game-cabinet[data-m2-collapsed="true"] .c3-m2-hud {
    display: none;
  }

  .c3-m2-hud {
    gap: 2px;
  }

  .c3-m2-top-row {
    flex-direction: column;
    align-items: stretch;
    gap: 3px;
  }

  .c3-m2-synergy-panel {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    gap: 3px;
  }

  .c3-m2-synergy-panel::-webkit-scrollbar {
    display: none;
  }

  .c3-synergy-chip {
    flex-shrink: 0;
    padding: 1px 5px;
    font-size: 10px;
  }

  .c3-m2-prop-bar {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    justify-content: space-between;
    gap: 2px;
  }

  .c3-m2-prop-btn {
    flex: 1 1 0;
    min-width: 0;
    box-sizing: border-box;
    justify-content: center;
    min-height: 26px;
    height: 26px;
    padding: 0 2px;
    font-size: 10px;
    letter-spacing: -0.4px;
    gap: 1px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .c3-m2-shop-bar {
    flex-direction: column;
    gap: 2px;
  }

  .c3-m2-controls-col {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    gap: 3px;
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
  }

  .c3-m2-controls-col .c3-metric-pill {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 26px;
    min-height: 26px;
    padding: 0 4px;
    font-size: 10px;
    line-height: 1;
    text-align: center;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .c3-m2-controls-col .c3-btn {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    min-height: 26px;
    height: 26px;
    padding: 0 3px;
    font-size: 10px;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 2x2 对称两行排布 4 张卡，触控更大且备战席全部首屏可见 */
  .c3-m2-cards-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
  }

  .c3-m2-shop-card {
    box-sizing: border-box;
    height: 60px;
    min-height: 60px;
    max-height: 60px;
    min-width: 0;
    padding: 3px 4px;
    gap: 1px;
    justify-content: center;
    border-radius: 7px;
    border-width: 1.5px;
    overflow: hidden;
  }

  .c3-m2-shop-card .c3-tower-sprite-box {
    width: 24px !important;
    height: 24px !important;
    flex-shrink: 0;
  }

  .c3-m2-card-tags {
    font-size: 10px;
    display: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  .c3-m2-card-title {
    font-size: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  .c3-m2-card-price {
    font-size: 10px;
    padding: 0 4px;
  }

  .c3-taotao-hint {
    padding: 2px 5px;
    font-size: 10px;
  }

  .c3-m2-bench-bar {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2px;
    padding: 2px;
  }

  .c3-m2-bench-slot {
    box-sizing: border-box;
    width: 100%;
    height: 42px;
    min-height: 42px;
    max-height: 42px;
    padding: 1px;
    gap: 0;
    border-radius: 6px;
    border-width: 1.5px;
    font-size: 10px;
    overflow: hidden;
  }

  .c3-m2-bench-slot .c3-taotao-icon {
    width: 18px !important;
    height: 18px !important;
    font-size: 11px !important;
    border-width: 1px !important;
    flex-shrink: 0;
  }

  .c3-m2-bench-slot .c3-tower-sprite-box {
    width: 18px !important;
    height: 18px !important;
    flex-shrink: 0;
  }

  .c3-bench-action-bar {
    padding: 1px 5px;
    font-size: 10px;
  }

  .c3-bench-action-bar .c3-btn {
    padding: 0 6px;
    min-height: 22px;
    height: 22px;
    font-size: 10px;
    line-height: 1;
    white-space: nowrap;
  }

  .c3-m2-star-badge {
    font-size: 10px;
  }

  .c3-settlement-card {
    width: 340px;
    padding: 10px 12px;
    gap: 6px;
    border-radius: 14px;
  }

  .c3-settlement-title {
    font-size: 18px;
  }

  .c3-settlement-stat {
    padding: 4px 6px;
    font-size: 11px;
  }

}

@media (orientation: landscape) and (max-width: 740px) and (max-height: 560px) {
  .c3-game-cabinet {
    grid-template-columns: minmax(0, 1fr) 240px;
  }
  .c3-top-hud-bar {
    padding: 2px 4px;
    gap: 2px;
  }
  .c3-metric-label {
    display: none;
  }
  .c3-metric-pill {
    padding: 1px 3px;
    font-size: 10px;
    gap: 2px;
  }
  .c3-hud-metrics,
  .c3-hud-actions {
    gap: 2px;
  }
  .c3-btn,
  .c3-select {
    min-width: 26px;
    padding: 0 3px;
    font-size: 10px;
  }
  .c3-select {
    max-width: 44px;
  }
  .c3-auto-wave-pill {
    padding: 1px 4px;
    font-size: 10px;
  }
  .c3-metric-pill[data-testid="hud-score"],
  .c3-metric-pill[data-testid="hud-kills"] {
    display: none;
  }
}

.c3-auto-countdown-badge {
  position: absolute;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 22;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 18px;
  border-radius: 16px;
  background: radial-gradient(circle at 50% 30%, rgba(120, 56, 14, 0.92), rgba(58, 25, 6, 0.92));
  border: 2px solid #ffd54f;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
}
.c3-auto-countdown-num {
  font-family: "luobo_multicolore", "luobo_bold", sans-serif;
  font-size: 34px;
  line-height: 1.05;
  color: #ffe04d;
  text-shadow: 0 3px 0 #5a2505, 0 5px 12px rgba(0, 0, 0, 0.65);
}
.c3-auto-countdown-sub {
  font-family: "luobo_bold", "Microsoft YaHei", sans-serif;
  font-size: 11px;
  color: #fff2cc;
  letter-spacing: 0.5px;
}
canvas {
  touch-action: none !important;
  -webkit-touch-callout: none;
}
.c3-auto-wave-pill {
  background: linear-gradient(180deg, #6d340d 0%, #4a2106 100%);
  border: 1.5px solid #ffd54f;
  color: #ffe89e;
  font-weight: 800;
}
.c3-start-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  padding:
    max(16px, env(safe-area-inset-top))
    max(16px, env(safe-area-inset-right))
    max(16px, env(safe-area-inset-bottom))
    max(16px, env(safe-area-inset-left));
  background: radial-gradient(circle at 50% 35%, rgba(86, 44, 15, 0.94), rgba(34, 16, 5, 0.97));
  backdrop-filter: blur(6px);
  overflow-y: auto;
  box-sizing: border-box;
  height: 100dvh;
}
.c3-start-card {
  width: min(440px, 94vw);
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px 22px;
  border-radius: 20px;
  border: 3px solid #f5c25b;
  background: linear-gradient(180deg, #5e3112 0%, #3d1d08 100%);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.65);
  color: #fff3d1;
  box-sizing: border-box;
}
.c3-start-card-stages {
  width: min(760px, 94vw);
  overflow: hidden;
}
.c3-start-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
}
.c3-start-header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.c3-start-title {
  margin: 0;
  font-family: "luobo_multicolore", "luobo_bold", "Microsoft YaHei", sans-serif;
  font-size: clamp(20px, 5vw, 28px);
  color: #ffe04d;
  text-shadow: 0 3px 0 #542205;
}
.c3-start-subtitle {
  font-size: 13px;
  color: #f6d796;
}
.c3-start-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.c3-start-btn-main {
  width: 100%;
  min-height: 50px;
  height: 50px;
  font-size: 17px;
  font-weight: 900;
  border-radius: 14px;
}
.c3-stage-grid {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  align-content: start;
}
.c3-btn.c3-stage-card,
.c3-stage-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 84px;
  height: auto;
  padding: 12px 10px;
  border-radius: 14px;
  border: 2px solid #f5c25b;
  background: linear-gradient(180deg, #7c4218 0%, #52280c 100%);
  color: #fff4d6;
  white-space: normal;
  text-align: center;
}
.c3-stage-card-num {
  font-size: 11px;
  color: #ffd56b;
  font-weight: 800;
}
.c3-stage-card-title {
  font-size: 15px;
  font-weight: 900;
}
.c3-stage-card-meta {
  font-size: 11px;
  color: #e8caa0;
}
.c3-start-footer {
  display: flex;
  justify-content: center;
}
.c3-start-btn-secondary {
  min-height: 44px;
  height: 44px;
  padding: 0 22px;
  font-size: 14px;
  border-radius: 12px;
}
.c3-boot-screen {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 24px;
  color: #ffe8b8;
  font-family: "luobo_bold", "Microsoft YaHei", sans-serif;
}
.c3-boot-title {
  font-family: "luobo_multicolore", "luobo_bold", sans-serif;
  font-size: 26px;
  color: #ffe04d;
  text-shadow: 0 3px 0 #5a2505;
}
.c3-boot-bar-wrap {
  width: min(320px, 80vw);
  height: 14px;
  border-radius: 999px;
  background: rgba(30, 14, 4, 0.85);
  border: 2px solid #e0a642;
  overflow: hidden;
  padding: 2px;
}
.c3-boot-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ffb300 0%, #ffe04d 55%, #76d444 100%);
  transition: width 120ms ease-out;
}
.c3-boot-pct {
  font-size: 13px;
  color: #f6d796;
}
.c3-start-btn-tutorial {
  width: 100%;
  min-height: 44px;
  height: 44px;
  font-size: 15px;
  font-weight: 800;
  border-radius: 12px;
  border: 2px solid #f5c25b;
  background: linear-gradient(180deg, #6e3b15 0%, #48240a 100%);
  color: #ffe9b3;
}
.c3-tutorial-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding:
    max(12px, env(safe-area-inset-top))
    max(12px, env(safe-area-inset-right))
    max(12px, env(safe-area-inset-bottom))
    max(12px, env(safe-area-inset-left));
  background: rgba(24, 10, 3, 0.82);
  backdrop-filter: blur(5px);
  box-sizing: border-box;
  height: 100dvh;
}
.c3-tutorial-card {
  width: min(520px, 94vw);
  max-height: calc(100dvh - 24px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 20px;
  border-radius: 18px;
  border: 3px solid #f5c25b;
  background: linear-gradient(180deg, #5e3112 0%, #3a1b07 100%);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.72);
  color: #fff4d6;
  box-sizing: border-box;
}
.c3-tutorial-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.c3-tutorial-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.c3-tutorial-badge {
  font-size: 12px;
  font-weight: 800;
  color: #ffd66b;
}
.c3-tutorial-title {
  margin: 2px 0 0;
  font-family: "luobo_bold", "Microsoft YaHei", sans-serif;
  font-size: clamp(16px, 3.8vw, 21px);
  color: #fff4d6;
}
.c3-tutorial-close-btn {
  min-height: 36px;
  height: 36px;
  padding: 0 12px;
  font-size: 13px;
  flex-shrink: 0;
}
.c3-tutorial-body {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: #ffecc2;
}
.c3-tutorial-bullets {
  margin: 0;
  padding: 10px 14px 10px 28px;
  border-radius: 12px;
  background: rgba(34, 15, 4, 0.55);
  border: 1px solid rgba(245, 194, 91, 0.35);
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  line-height: 1.48;
  color: #fff4d6;
}
.c3-tutorial-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.c3-tutorial-dot {
  position: relative;
  width: 32px;
  height: 32px;
  min-width: 32px;
  min-height: 32px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.c3-tutorial-dot::after {
  content: "";
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: 1.5px solid #f5c25b;
  background: rgba(255, 224, 130, 0.22);
  transition: width 150ms ease, background 150ms ease;
}
.c3-tutorial-dot-active::after {
  width: 24px;
  background: #ffd54f;
}
.c3-tutorial-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.c3-tutorial-nav-btn {
  flex: 1;
  min-height: 44px;
  height: 44px;
  font-size: 15px;
  font-weight: 800;
  border-radius: 12px;
}
.c3-battle-tip-banner {
  position: fixed;
  left: 50%;
  top: 56px;
  transform: translateX(-50%);
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: min(640px, 94vw);
  padding: 6px 12px;
  border-radius: 999px;
  border: 2px solid #ffd54f;
  background: rgba(58, 25, 6, 0.94);
  color: #fff3d1;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  box-sizing: border-box;
}
.c3-battle-tip-text {
  line-height: 1.3;
}
.c3-battle-tip-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.c3-battle-tip-btn {
  min-height: 32px;
  height: 32px;
  padding: 0 10px;
  font-size: 12px;
  border-radius: 999px;
}
@media (max-width: 600px) {
  .c3-battle-tip-banner {
    top: 86px;
    border-radius: 14px;
    flex-wrap: wrap;
    justify-content: space-between;
  }
}
.c3-hud-menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 95;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;
  background: rgba(20, 9, 2, 0.56);
  backdrop-filter: blur(3px);
}
.c3-hud-menu-popover {
  width: min(260px, 88vw);
  max-height: calc(100dvh - 24px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 16px;
  border: 3px solid #f5c25b;
  background: linear-gradient(180deg, #5e3112 0%, #3a1b07 100%);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.72);
  color: #fff4d6;
  box-sizing: border-box;
}
.c3-hud-menu-title {
  text-align: center;
  font-family: "luobo_bold", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  font-weight: 900;
  color: #ffe04d;
  text-shadow: 0 2px 0 #542205;
  margin-bottom: 2px;
}
.c3-btn.c3-hud-menu-item {
  width: 100%;
  min-height: 36px;
  height: 36px;
  padding: 0 14px;
  font-size: 14px;
  border-radius: 10px;
}
@media (max-width: 520px) and (orientation: portrait) {
  .c3-stage-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}
@media (orientation: landscape) and (max-height: 560px) {
  .c3-battle-tip-banner {
    top: 42px;
    padding: 4px 10px;
    font-size: 11px;
  }
  .c3-start-overlay {
    padding: 8px 12px;
    overflow: hidden;
  }
  .c3-start-card {
    max-height: calc(100dvh - 16px);
    gap: 8px;
    padding: 10px 14px;
    border-radius: 14px;
  }
  .c3-start-card-stages {
    width: min(760px, 94vw);
    max-height: calc(100dvh - 16px);
    padding: 10px 14px;
    gap: 8px;
    overflow: hidden;
  }
  .c3-start-header {
    flex-shrink: 0;
    gap: 8px;
  }
  .c3-start-title {
    font-size: 20px;
  }
  .c3-start-subtitle {
    font-size: 11px;
  }
  .c3-stage-grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
    align-content: start;
  }
  .c3-btn.c3-stage-card {
    height: auto;
    min-height: 70px;
    padding: 6px 8px;
    gap: 2px;
    border-radius: 12px;
    white-space: normal;
  }
  .c3-stage-card-num {
    font-size: 10px;
    line-height: 1.2;
  }
  .c3-stage-card-title {
    font-size: 13px;
    line-height: 1.25;
  }
  .c3-stage-card-meta {
    font-size: 10px;
    line-height: 1.2;
  }
  .c3-start-footer {
    flex-shrink: 0;
  }
  .c3-btn.c3-start-btn-secondary {
    min-height: 34px;
    height: 34px;
    padding: 0 18px;
    font-size: 13px;
  }
  .c3-hud-menu-popover {
    width: min(250px, 86vw);
    max-height: calc(100dvh - 16px);
    padding: 10px 12px;
    gap: 6px;
  }
  .c3-btn.c3-hud-menu-item {
    min-height: 32px;
    height: 32px;
    font-size: 12px;
    padding: 0 12px;
  }
}
`;function Dr(e=typeof document<`u`?document:void 0){if(!e||!e.head)return;let t=e.getElementById(Tr);t||(t=e.createElement(`style`),t.id=Tr,e.head.appendChild(t)),t.textContent!==Er&&(t.textContent=Er)}var Or=0;Array.isArray;function K(e,t,r,i,a,o){t||={};var s,c,l=t;if(`ref`in l)for(c in l={},t)c==`ref`?s=t[c]:l[c]=t[c];var u={type:e,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Or,__i:-1,__u:0,__source:a,__self:o};if(typeof e==`function`&&(s=e.defaultProps))for(c in s)l[c]===void 0&&(l[c]=s[c]);return n.vnode&&n.vnode(u),u}var kr=new Map,Ar=new Map,jr=new Map,Mr=new Map;function Nr(e,t={}){kr.clear();for(let n of e)if(kr.set(n.id,n),t.deferImageLoad&&!jr.has(n.textureUrl)){let e=new Promise(e=>{Mr.set(n.textureUrl,e)});jr.set(n.textureUrl,e)}}function Pr(e,t){if(!e||!t)return;let n=Mr.get(e);n&&(Mr.delete(e),n(t)),jr.set(e,Promise.resolve(t))}function Fr(e){let t=jr.get(e);if(t)return t;if(typeof Image>`u`)return Promise.resolve(null);let n=new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e});return jr.set(e,n),n}function Ir(e,t,n,r,i){let{x:a,y:o,w:s,h:c}=n.frame,l=!!n.rotated,u=Math.max(s,n.sourceSize?.w??s),d=Math.max(c,n.sourceSize?.h??c),f=n.spriteSourceSize?.x??(u-s)/2,p=n.spriteSourceSize?.y??(d-c)/2,m=(f+s/2-u/2)*i,h=(p+c/2-d/2)*i,g=s*i,_=c*i;e.save(),e.translate(r/2+m,r/2+h),l?(e.rotate(-Math.PI/2),e.drawImage(t,a,o,c,s,-_/2,-g/2,_,g)):e.drawImage(t,a,o,s,c,-g/2,-_/2,g,_),e.restore()}async function Lr(e,t){let n=`${e.id}:${t}`,r=Ar.get(n);if(r)return r;let i=e.json.frames?.[t];if(!i||typeof document>`u`)return null;let a=await Fr(e.textureUrl);if(!a)return null;let{x:o,y:s,w:c,h:l}=i.frame,u=!!i.rotated,d=document.createElement(`canvas`);d.width=Math.max(1,c),d.height=Math.max(1,l);let f=d.getContext(`2d`);if(!f)return null;u?(f.save(),f.translate(c/2,l/2),f.rotate(-Math.PI/2),f.drawImage(a,o,s,l,c,-l/2,-c/2,l,c),f.restore()):f.drawImage(a,o,s,c,l,0,0,c,l);let p=d.toDataURL(`image/png`);return Ar.set(n,p),p}async function Rr(e){let t=`tower:${e}`,n=Ar.get(t);if(n)return n;let r=Br[e];if(!r||typeof document>`u`)return null;let i=kr.get(r.atlasId);if(!i?.json.frames)return null;let a=i.json.frames,o=`${r.prefix}-11.png`,s=[`${r.prefix}11.png`,`${r.prefix}01.png`,`${r.prefix}00.png`].find(e=>Object.hasOwn(a,e)),c=Object.hasOwn(a,o)?a[o]:null,l=s?a[s]:null;if(!l)return null;let u=await Fr(i.textureUrl);if(!u)return null;let d=document.createElement(`canvas`);d.width=72,d.height=72;let f=d.getContext(`2d`);if(!f)return null;let p=c!==null&&c.frame.w>=30&&c.frame.h>=30&&s===`${r.prefix}11.png`,m=Math.max(l.frame.w,l.frame.h,p&&c?c.frame.w:0,p&&c?c.frame.h:0,1),h=Math.min(1,66/m);p&&c&&Ir(f,u,c,72,h),Ir(f,u,l,72,h);let g=d.toDataURL(`image/png`);return Ar.set(t,g),g}async function zr(){if(typeof document>`u`)return;let e=Object.entries(Br).filter(([,e])=>kr.has(e.atlasId)).map(([e])=>Rr(Number(e))),t=kr.get(`LevProps`);t&&(e.push(Lr(t,`ingame_drop_coin.png`)),e.push(Lr(t,`carrotHP_bg.png`))),await Promise.all(e)}var Br={201:{name:`瓶子炮`,atlasId:`TBottle`,prefix:`Bottle`,accent:`#62c554`},202:{name:`太阳花`,atlasId:`TSun`,prefix:`Sun`,accent:`#ff9d2e`},203:{name:`雪球`,atlasId:`TSnowBall`,prefix:`SnowBall`,accent:`#4fc3f7`},204:{name:`汽油瓶`,atlasId:`TFirebottle`,prefix:`FBottle`,accent:`#ff5722`},205:{name:`冰冻星`,atlasId:`TBluestar`,prefix:`BStar`,accent:`#38bdf8`},206:{name:`火箭`,atlasId:`TRocket`,prefix:`Rocket`,accent:`#f97316`},207:{name:`雷达`,atlasId:`TSniper`,prefix:`Sniper`,accent:`#a855f7`},208:{name:`魔法球`,atlasId:`TBall`,prefix:`Ball`,accent:`#c084fc`},209:{name:`风扇`,atlasId:`TFan`,prefix:`Fan`,accent:`#34d399`},210:{name:`毒气瓶`,atlasId:`TPoisonfog`,prefix:`Poisonfog`,accent:`#84cc16`},211:{name:`鱼刺`,atlasId:`TFish`,prefix:`Fish`,accent:`#60a5fa`},212:{name:`多重箭`,atlasId:`TArrow`,prefix:`Arrow`,accent:`#fbbf24`},213:{name:`回旋镖`,atlasId:`TBoomerang`,prefix:`Boomerang`,accent:`#38bdf8`},214:{name:`蘑菇`,atlasId:`TMushroom`,prefix:`Mushroom`,accent:`#f472b6`},215:{name:`导弹`,atlasId:`TMissile`,prefix:`Missile`,accent:`#ef4444`},216:{name:`玩具飞机`,atlasId:`TPlane`,prefix:`Plane`,accent:`#f59e0b`},217:{name:`船锚炸弹`,atlasId:`TAnchor`,prefix:`Anchor`,accent:`#64748b`},218:{name:`拳套`,atlasId:`TGlove`,prefix:`Glove`,accent:`#ef4444`},219:{name:`月亮`,atlasId:`TMoon`,prefix:`Moon`,accent:`#fde047`},220:{name:`章鱼`,atlasId:`TCuttle`,prefix:`Cuttle`,accent:`#ec4899`},221:{name:`冰锥`,atlasId:`TIceGun`,prefix:`IceGun`,accent:`#38bdf8`},222:{name:`正电塔`,atlasId:`TAnode`,prefix:`Anode`,accent:`#fb923c`},223:{name:`负电塔`,atlasId:`TCathode`,prefix:`Cathode`,accent:`#60a5fa`},224:{name:`手电筒`,atlasId:`TFlashLight`,prefix:`FlashLight`,accent:`#facc15`},225:{name:`雪花`,atlasId:`TSnow`,prefix:`Snow`,accent:`#7dd3fc`},226:{name:`忍者镖`,atlasId:`TNinjastar`,prefix:`Ninjastar`,accent:`#94a3b8`},227:{name:`便便`,atlasId:`TShit`,prefix:`Shit`,accent:`#a16207`},228:{name:`悠悠球`,atlasId:`TYoyo`,prefix:`Yoyo`,accent:`#f43f5e`},229:{name:`炸弹星`,atlasId:`TBombstar`,prefix:`Bombstar`,accent:`#fb7185`},230:{name:`爆弹塔`,atlasId:`TBombstar`,prefix:`Bombstar`,accent:`#dc2626`},231:{name:`乒乓球拍`,atlasId:`TTableTennis`,prefix:`TableTennis`,accent:`#f97316`},232:{name:`小铃铛`,atlasId:`TSmallBell01`,prefix:`SmallBell`,accent:`#fbbf24`},300:{name:`随机炮塔`,atlasId:`TRandom`,prefix:`TRandom`,accent:`#a855f7`}};function Vr(e){return Br[e]?.name??`炮塔#${e}`}function Hr({atlasId:e,frameName:t,size:n=44,fallback:r}){let i=kr.get(e),a=`${e}:${t}`,o=Ar.get(a)??null,[s,c]=A(o);je(()=>{let e=!1;if(!i||!i.json.frames?.[t]){c(null);return}let n=Ar.get(a);if(n)c(n);else return c(null),Lr(i,t).then(t=>{e||c(t)}),()=>{e=!0}},[e,t,i,a]);let l=o??s;return l?K(`span`,{class:`c3-atlas-sprite-box`,style:{width:`${n}px`,height:`${n}px`},children:K(`img`,{src:l,alt:t,draggable:!1,style:{width:`100%`,height:`100%`,objectFit:`contain`,display:`block`}})}):r??K(`span`,{class:`c3-sprite-fallback`,style:{width:`${n}px`,height:`${n}px`}})}function Ur({towerId:e,size:t=42,disabled:n=!1}){let r=Br[e],i=`tower:${e}`,a=Ar.get(i)??null,[o,s]=A(a);je(()=>{let t=!1,n=Ar.get(i);if(n)s(n);else return s(null),Rr(e).then(e=>{t||s(e)}),()=>{t=!0}},[e,i]);let c=a??o;return c?K(`span`,{class:`c3-atlas-sprite-box c3-tower-sprite-box`,style:{width:`${t}px`,height:`${t}px`,filter:n?`grayscale(0.75) opacity(0.72)`:void 0},children:K(`img`,{src:c,alt:r?.name??`炮塔#${e}`,draggable:!1,style:{width:`100%`,height:`100%`,objectFit:`contain`,display:`block`}})}):K(`span`,{class:`c3-tower-svg-fallback`,style:{width:`${t}px`,height:`${t}px`,background:`radial-gradient(circle at 35% 30%, #fff7d6, ${r?.accent??`#f59e0b`})`},children:(r?.name??String(e)).slice(0,1)})}function Wr({size:e=28}){return K(`span`,{class:`c3-taotao-icon`,style:{width:`${e}px`,height:`${e}px`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,borderRadius:`999px`,background:`radial-gradient(circle at 35% 30%, #ffe6f0 0%, #ff8cb8 58%, #e84c88 100%)`,border:`2px solid #fff3c4`,boxShadow:`0 0 8px rgba(255, 140, 184, 0.75)`,fontSize:`${Math.round(e*.56)}px`,lineHeight:1},children:`🍑`})}function Gr({size:e=20}){return K(Hr,{atlasId:`LevProps`,frameName:`ingame_drop_coin.png`,size:e,fallback:K(`span`,{class:`c3-coin-svg`,style:{width:`${e}px`,height:`${e}px`},children:`¥`})})}function Kr({size:e=20}){return K(Hr,{atlasId:`LevProps`,frameName:`carrotHP_bg.png`,size:e,fallback:K(`span`,{class:`c3-carrot-svg`,style:{width:`${e}px`,height:`${e}px`},children:`❤`})})}function qr({resources:e,controls:t,onCommand:n,onAction:r,menuOpen:i=!1,onMenuOpenChange:a}){let o=()=>{t.startWave.disabled||n({type:`StartWave`})},s=()=>{t.pause.disabled||r({type:`TogglePause`})},c=()=>{t.speed.disabled||n({type:`SetSpeed`,speed:t.speed.next})},l=()=>{a?.(!1)};return K(`div`,{class:`c3-top-hud-bar`,"data-testid":`top-hud-bar`,children:[K(`div`,{class:`c3-hud-metrics`,children:[K(`span`,{class:`c3-metric-pill`,"data-testid":`hud-gold`,children:[K(Gr,{size:18}),K(`span`,{children:e.goldText})]}),K(`span`,{class:`c3-metric-pill`,"data-testid":`hud-wave`,children:[K(`span`,{class:`c3-metric-label`,children:`波次`}),K(`span`,{children:e.waveText})]}),K(`span`,{class:`c3-metric-pill`,"data-testid":`hud-score`,children:[K(`span`,{class:`c3-metric-label`,children:`分`}),K(`span`,{children:e.scoreText})]}),K(`span`,{class:`c3-metric-pill`,"data-testid":`hud-kills`,children:[K(`span`,{class:`c3-metric-label`,children:`杀`}),K(`span`,{children:e.killCount})]})]}),K(`div`,{class:`c3-hud-actions`,children:[K(`button`,{type:`button`,class:`c3-btn c3-btn-menu`,"data-testid":`btn-hud-menu`,"aria-label":`游戏菜单`,"aria-haspopup":`menu`,"aria-expanded":i?`true`:`false`,title:`打开游戏菜单（教学 / 选关 / 重开 / 返回标题）`,onClick:()=>a?.(!i),children:`菜单`}),t.startWave.autoWave?!t.startWave.disabled&&t.startWave.countdownSec!==null&&t.startWave.countdownSec!==void 0&&t.startWave.countdownSec>0?K(`span`,{class:`c3-metric-pill c3-auto-wave-pill`,"data-testid":`hud-auto-wave-pill`,children:e.phase===`prep`?`准备 ${t.startWave.countdownSec}s`:`整备 ${t.startWave.countdownSec}s`}):null:K(`button`,{type:`button`,class:`c3-btn c3-btn-primary`,"data-testid":`btn-start-wave`,"data-disabled-reason":t.startWave.disabledReason??void 0,disabled:t.startWave.disabled,onClick:o,children:t.startWave.label}),K(`button`,{type:`button`,class:`c3-btn c3-btn-amber`,"data-testid":`btn-speed`,"data-speed":String(t.speed.current),"data-disabled-reason":t.speed.disabledReason??void 0,disabled:t.speed.disabled,onClick:c,children:t.speed.label}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-pause`,"data-paused":t.pause.paused?`true`:`false`,"data-disabled-reason":t.pause.disabledReason??void 0,disabled:t.pause.disabled,onClick:s,children:t.pause.label}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-mute-bgm`,"data-muted":t.audio.bgmMuted?`true`:`false`,"aria-label":t.audio.bgmMuted?`开启音乐`:`静音音乐`,title:t.audio.bgmMuted?`开启背景音乐 (M)`:`静音背景音乐 (M)`,onClick:()=>r({type:`ToggleBgmMute`}),children:t.audio.bgmMuted?`🔇`:`🎵`}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-mute-sfx`,"data-muted":t.audio.sfxMuted?`true`:`false`,"aria-label":t.audio.sfxMuted?`开启音效`:`静音音效`,title:t.audio.sfxMuted?`开启游戏音效`:`静音游戏音效`,onClick:()=>r({type:`ToggleSfxMute`}),children:t.audio.sfxMuted?`🔕`:`🔊`})]}),i?K(`div`,{class:`c3-hud-menu-backdrop`,"data-testid":`hud-menu-backdrop`,onClick:l,children:K(`div`,{class:`c3-hud-menu-popover`,"data-testid":`hud-menu-popover`,role:`menu`,"aria-label":`游戏菜单`,onClick:e=>e.stopPropagation(),children:[K(`div`,{class:`c3-hud-menu-title`,children:`游戏菜单`}),K(`button`,{type:`button`,role:`menuitem`,class:`c3-btn c3-btn-primary c3-hud-menu-item`,"data-testid":`btn-menu-resume`,onClick:l,children:`继续游戏`}),K(`button`,{type:`button`,role:`menuitem`,class:`c3-btn c3-hud-menu-item`,"data-testid":`btn-menu-tutorial`,onClick:()=>{l(),r({type:`OpenTutorial`})},children:`玩法教学`}),K(`button`,{type:`button`,role:`menuitem`,class:`c3-btn c3-btn-amber c3-hud-menu-item`,"data-testid":`btn-menu-stage-select`,onClick:()=>{l(),r({type:`OpenStageSelect`})},children:`选择关卡`}),K(`button`,{type:`button`,role:`menuitem`,class:`c3-btn c3-hud-menu-item`,"data-testid":`btn-menu-reset`,disabled:t.reset.disabled,onClick:()=>{t.reset.disabled||(l(),r({type:`ResetStage`}))},children:`重开本关`}),K(`button`,{type:`button`,role:`menuitem`,class:`c3-btn c3-btn-danger c3-hud-menu-item`,"data-testid":`btn-menu-return-title`,onClick:()=>{l(),r({type:`ReturnToTitle`})},children:`返回标题`})]})}):null]})}function Jr({slotPanel:e,m2AutoChess:t,boardCount:n,onSelectBenchUnit:r,onDeployBenchUnitToSlot:i,onMergeUpgradeTower:a,onBuyXp:o,onCommand:s,onAction:c}){let l=()=>{c({type:`DismissSlotPanel`})};if(e.mode===`build`&&e.slotId!==null){let a=e.slotId;if(t!=null){let s=e.buildOptions.length>0&&e.buildOptions.every(e=>e.disabledReason===`locked`),c=t.bench.map(e=>e.unit).filter(e=>e!==null&&e.location===`bench`);return K(`div`,{class:`c3-slot-panel`,"data-testid":`slot-action-panel`,"data-mode":`build`,"data-slot-id":String(a),children:[K(`div`,{class:`c3-slot-panel-group`,children:s?K(`span`,{class:`c3-slot-hint`,"data-testid":`slot-panel-hint`,children:e.hintText}):n!==void 0&&n>=t.playerLevel?K(C,{children:[K(`span`,{class:`c3-slot-hint`,"data-testid":`slot-panel-hint`,children:[`人口已满（`,n,`/`,t.playerLevel,`），请先购买人口再部署：`]}),o?K(`button`,{type:`button`,class:`c3-btn c3-btn-amber`,"data-testid":`btn-slot-buy-xp`,disabled:t.buyXp.disabled,onClick:o,children:[`⬆ 购买人口 (`,Math.round(t.buyXp.costFp/1e4),`g)`]}):null]}):c.length>0?K(C,{children:[K(`span`,{class:`c3-slot-hint`,"data-testid":`slot-panel-hint`,children:`点击备战席棋子免费部署到此空位：`}),c.map(e=>K(`button`,{type:`button`,class:`c3-btn c3-tower-option`,"data-testid":`btn-deploy-bench-${e.instanceId}`,onClick:()=>{i?i(e.instanceId,a):r?.(e.instanceId)},children:[K(Ur,{towerId:e.unitDefId,size:36}),K(`span`,{class:`c3-tower-option-name`,children:Vr(e.unitDefId)}),K(`span`,{class:`c3-tower-cost`,children:[`★`.repeat(e.star),` 免费部署`]})]},e.instanceId))]}):K(`span`,{class:`c3-slot-hint`,"data-testid":`slot-panel-hint`,children:`备战席暂无棋子：请先从商店购买棋子，再点击绿框空位免费部署。`})}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-close-slot-panel`,onClick:l,children:`✕`})]})}return K(`div`,{class:`c3-slot-panel`,"data-testid":`slot-action-panel`,"data-mode":`build`,"data-slot-id":String(a),children:[K(`div`,{class:`c3-slot-panel-group`,children:[K(`span`,{class:`c3-slot-hint`,"data-testid":`slot-panel-hint`,children:e.hintText}),e.buildOptions.map(e=>K(`button`,{type:`button`,class:`c3-btn c3-tower-option`,"data-testid":e.testId,"data-tower-id":String(e.towerId),"data-disabled-reason":e.disabledReason??void 0,disabled:e.disabled,onClick:()=>{e.disabled||s({type:`BuildTower`,slotId:a,towerId:e.towerId})},children:[K(Ur,{towerId:e.towerId,size:40,disabled:e.disabled}),K(`span`,{class:`c3-tower-option-name`,children:e.name}),K(`span`,{class:`c3-tower-cost`,children:[K(Gr,{size:13}),e.cost]})]},e.towerId))]}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-close-slot-panel`,onClick:l,children:`✕`})]})}if(e.mode===`tower`&&e.selectedTower!==null){let n=e.selectedTower;return K(`div`,{class:`c3-slot-panel`,"data-testid":`slot-action-panel`,"data-mode":`tower`,"data-slot-id":String(n.slotId),"data-tower-entity-id":String(n.entityId),children:[K(`div`,{class:`c3-slot-panel-group`,children:[K(Ur,{towerId:n.towerId,size:36}),K(`span`,{class:`c3-metric-pill`,"data-testid":`selected-tower-info`,children:[n.name,` Lv.`,n.level,` · 攻`,n.power,` · 程`,n.rangePx]}),t==null?K(`button`,{type:`button`,class:`c3-btn c3-btn-primary`,"data-testid":`btn-upgrade`,"data-disabled-reason":n.upgrade.disabledReason??void 0,disabled:n.upgrade.disabled,onClick:()=>{n.upgrade.disabled||s({type:`UpgradeTower`,towerEntityId:n.entityId})},children:[`▲ `,n.upgrade.label]}):(()=>{let e=n.level>=3,r=t.bench.filter(e=>e.unit!==null&&e.unit.unitDefId===n.towerId&&e.unit.star===n.level).length,i=!e&&r>=2;return K(`button`,{type:`button`,class:`c3-btn ${i?`c3-btn-primary`:``}`,"data-testid":`btn-merge-upgrade`,disabled:!i,onClick:()=>{i&&a?.(n.entityId)},children:e?`✨ 已满星 (3★)`:i?`✨ 三合一升星 (${n.level+1}★)`:`升星需2个${n.level}★ (${r}/2)`})})(),K(`button`,{type:`button`,class:`c3-btn c3-btn-danger`,"data-testid":`btn-sell`,"data-disabled-reason":n.sell.disabledReason??void 0,disabled:n.sell.disabled,onClick:()=>{n.sell.disabled||s({type:`SellTower`,towerEntityId:n.entityId})},children:n.sell.label}),K(`select`,{class:`c3-select`,"data-testid":`select-priority`,"aria-label":`索敌优先级`,value:n.targetPriority,disabled:n.priorityDisabled,onChange:e=>{if(n.priorityDisabled)return;let t=e.currentTarget.value;_t(t)&&s({type:`SetTargetPriority`,towerEntityId:n.entityId,priority:t})},children:n.priorityOptions.map(e=>K(`option`,{value:e.value,children:e.label},e.value))})]}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-close-slot-panel`,onClick:l,children:`✕`})]})}return K(`div`,{class:`c3-slot-panel`,"data-testid":`slot-action-panel`,"data-mode":`empty`,children:K(`span`,{class:`c3-slot-hint`,"data-testid":`slot-panel-hint`,children:e.hintText})})}function Yr(e,t){if(e!==`victory`)return{label:`萝卜被咬光了`,tier:`defeat`,emoji:`💔`};let n=Number(t.split(`/`)[0]?.trim()??`0`);return n>=10?{label:`金萝卜 · 完美通关`,tier:`gold`,emoji:`🏆`}:n>=5?{label:`银萝卜 · 顺利通关`,tier:`silver`,emoji:`🥈`}:{label:`木萝卜 · 险胜通关`,tier:`wood`,emoji:`🥉`}}function Xr({settlement:e,onAction:t}){if(!e.visible||e.outcome===null)return null;let n=()=>{t({type:`ResetStage`})},r=Yr(e.outcome,e.carrotHpText);return K(`div`,{class:`c3-settlement-overlay`,"data-testid":`overlay-settlement`,"data-outcome":e.outcome,role:`dialog`,"aria-modal":`true`,children:K(`div`,{class:`c3-settlement-card`,children:[K(`div`,{class:`c3-trophy-badge`,"data-testid":`settlement-trophy`,"data-tier":r.tier,children:[K(`span`,{children:r.emoji}),K(`span`,{children:r.label})]}),K(`h2`,{class:`c3-settlement-title`,"data-testid":`settlement-title`,children:e.title}),K(`div`,{class:`c3-settlement-subtitle`,"data-testid":`settlement-subtitle`,children:[`关卡 `,e.stageId,` · `,e.rulesetLabel,e.outcome===`victory`?` · ${e.stars} 星`:``]}),K(`div`,{class:`c3-settlement-grid`,children:[K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-score`,children:[`分数: `,e.score]}),K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-waves`,children:[`波次: `,e.waveText]}),K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-kills`,children:[`击杀: `,e.killCount]}),K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-leaks`,children:[`漏怪: `,e.leakCount]}),K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-carrot-hp`,children:[`萝卜血量: `,e.carrotHpText]}),K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-gold`,children:[`剩余金币: `,e.goldText]}),e.m2===void 0?null:K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-m2-level`,children:[`玩家等级: Lv.`,e.m2.playerLevel]}),e.m2===void 0?null:K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-m2-xp`,children:[`经验: `,e.m2.xp]}),e.m2===void 0?null:K(`div`,{class:`c3-settlement-stat`,"data-testid":`settlement-m2-three-star`,children:[`3★ 数: `,e.m2.threeStarCount]}),K(`div`,{class:`c3-settlement-stat c3-settlement-stat-full`,"data-testid":`settlement-replay-hash`,"data-hash":e.lastReplayHash??``,"data-tick":e.lastReplayTick===null?``:String(e.lastReplayTick),title:e.lastReplayHash===null?`—`:e.lastReplayTick===null?e.lastReplayHash:`tick ${e.lastReplayTick}: ${e.lastReplayHash}`,children:[`回放哈希: `,e.lastReplayHash??`—`]})]}),K(`div`,{class:`c3-settlement-actions`,children:[K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-settlement-stages`,onClick:()=>t({type:`OpenStageSelect`}),children:`选择关卡`}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-settlement-retry`,onClick:n,children:`重新挑战`}),e.nextStageId===null?null:K(`button`,{type:`button`,class:`c3-btn c3-btn-primary`,"data-testid":`btn-settlement-next`,onClick:()=>{e.nextStageId!==null&&t({type:`NextStage`,stageId:e.nextStageId})},children:[`下一关 (`,e.nextStageId,`)`]})]})]})})}function Zr({toast:e,onAction:t}){return e.visible?K(`div`,{class:`c3-save-toast`,"data-testid":`toast-save-status`,"data-tone":e.tone,"data-code":e.code??``,role:`status`,"aria-live":`polite`,children:[K(`span`,{"data-testid":`toast-save-message`,children:e.message}),K(`button`,{type:`button`,class:`c3-btn`,"data-testid":`btn-dismiss-toast`,onClick:()=>t({type:`DismissToast`}),children:`关闭`})]}):null}function Qr({viewModel:e,onCommand:t,taotaoWildcards:n=[],onTransformTaotao:r,onSelectBenchUnit:i,onSellSelectedBenchUnit:a,onToggleShopLock:o}){let[s,c]=A(null),[l,u]=A(null),[d,f]=A(null),p=s===null?null:n.find(e=>e.id===s)??null,m=new Map;for(let t of e.bench)if(t.unit){let e=`${t.unit.unitDefId}:${t.unit.star}`;m.set(e,(m.get(e)??0)+1)}let h=(e,t)=>!p||p.star>=3||t!==p.star?!1:(m.get(`${e}:${t}`)??0)>=2,g=n=>{let r=e.shop.find(e=>e.slotIndex===n);r&&!r.disabled&&r.offer!==null&&(c(null),u(null),t({type:`BuyUnit`,unitDefId:r.offer.unitDefId,costFp:r.costFp,slotIndex:n}))},_=()=>{e.reroll.disabled||t({type:`Reroll`,costFp:e.reroll.costFp})},v=()=>{e.buyXp.disabled||t({type:`BuyXP`,costFp:e.buyXp.costFp,xpGain:e.xpGain})},y=t=>{if(s===t.id){c(null),u(null);return}let n=e.bench.some(e=>e.unit!==null&&e.unit.star===t.star&&t.star<3&&(m.get(`${e.unit.unitDefId}:${e.unit.star}`)??0)>=2);c(t.id),u(n?`请选择高亮的 ${t.star}★ 棋子，桃桃将变形并自动升至 ${t.star+1}★`:`当前没有可升星的 ${t.star}★ 棋子（需先凑齐 2 个同星棋子）`)},b=n=>{let a=e.bench.find(e=>e.slotIndex===n);if(!a||a.disabled)return;if(p&&a.unit!==null){if(!h(a.unit.unitDefId,a.unit.star)){u(`只能变形为同星(${p.star}★)且已有 2 个的棋子来升星`);return}(r?.(p.id,a.unit.unitDefId)??!1)&&(c(null),u(null));return}if(a.unit!==null){i?i(a.unit.instanceId):a.selected&&t({type:`SellUnit`,unitId:a.unit.instanceId});return}let o=e.bench.find(e=>e.selected);o?.unit!=null&&t({type:`Place`,unitId:o.unit.instanceId,slotIndex:n})},x=n=>{let r=e.props.find(e=>e.propId===n);r&&(r.disabled&&r.disabledReason!==`full_hp`||t({type:`UseProp`,propId:r.propId}))},S=e.bench.filter(e=>e.unit!==null),ee=Math.max(0,8-S.length-n.length);return K(`section`,{class:`c3-m2-hud`,"data-testid":`m2-auto-chess-hud`,children:[K(`div`,{class:`c3-m2-top-row`,children:[K(`div`,{class:`c3-m2-synergy-panel`,"data-testid":`m2-synergy-panel`,children:e.synergies.map(e=>K(`button`,{type:`button`,class:`c3-synergy-chip`,"data-testid":`m2-synergy-${e.synergyId}`,"data-active":e.active?`true`:`false`,"data-inspected":d===e.synergyId?`true`:`false`,title:`${e.label}：${e.tierEffects.map(e=>`(${e.threshold})${e.summary}`).join(` / `)}（点击查看详情）`,onClick:()=>f(t=>t===e.synergyId?null:e.synergyId),children:[K(`span`,{children:e.active?`✦`:`◇`}),K(`span`,{children:e.label}),K(`span`,{children:[e.activeUnits,`/`,e.nextThreshold]}),e.activeSummary?K(`span`,{class:`c3-synergy-chip-bonus`,children:e.activeSummary}):null]},e.synergyId))}),K(`div`,{class:`c3-m2-prop-bar`,"data-testid":`m2-prop-bar`,children:e.props.map(e=>K(`button`,{type:`button`,class:`c3-btn c3-m2-prop-btn`,"data-testid":e.testId,"data-prop-id":e.propId,"data-disabled-reason":e.disabledReason??void 0,disabled:e.disabled&&e.disabledReason!==`full_hp`,title:e.disabledReason===`full_hp`?`萝卜已满血，无需使用急救`:e.cooldownSec>0?`冷却中 ${e.cooldownSec}s`:void 0,onClick:()=>x(e.propId),children:[K(`span`,{children:e.propId===`slow`?`❄`:e.propId===`bomb`?`💣`:`💚`}),K(`span`,{children:e.label}),K(`span`,{children:e.cooldownSec>0?`${e.cooldownSec}s`:`×${e.count}`})]},e.propId))})]}),(()=>{if(!d)return null;let t=e.synergies.find(e=>e.synergyId===d);return t?K(`div`,{class:`c3-synergy-detail`,"data-testid":`m2-synergy-detail`,role:`region`,"aria-label":t.label,children:[K(`div`,{class:`c3-synergy-detail-head`,children:[K(`strong`,{children:[t.active?`✦`:`◇`,` `,t.label,`（`,t.activeUnits,`/`,t.nextThreshold,` 独立棋子）`]}),K(`span`,{class:`c3-synergy-detail-desc`,children:t.description}),K(`button`,{type:`button`,class:`c3-btn c3-synergy-close`,"data-testid":`m2-btn-close-synergy`,onClick:()=>f(null),children:`✕`})]}),K(`div`,{class:`c3-synergy-tiers`,children:t.tierEffects.map(e=>K(`span`,{class:`c3-synergy-tier-row`,"data-active":e.active?`true`:`false`,children:[`(`,e.threshold,`) `,e.summary]},e.threshold))}),K(`div`,{class:`c3-synergy-members`,children:t.memberUnitDefIds.map(e=>{let n=t.activeUnitDefIds.includes(e),r=rr.find(t=>t.unitDefId===e);return K(`span`,{class:`c3-synergy-member`,"data-on-board":n?`true`:`false`,children:[K(Ur,{towerId:e,size:22}),K(`span`,{children:r?.name??Vr(e)}),K(`span`,{children:[r?.cost??100,`g`]}),n?K(`span`,{class:`c3-synergy-onboard`,children:`✓`}):null]},e)})})]}):null})(),K(`div`,{class:`c3-m2-shop-bar`,"data-testid":`m2-shop-bar`,"data-locked":e.shopLocked?`true`:`false`,children:[K(`div`,{class:`c3-m2-controls-col`,children:[K(`span`,{class:`c3-metric-pill`,"data-testid":`m2-level-xp`,children:e.levelXpText}),K(`button`,{type:`button`,class:`c3-btn c3-btn-amber`,"data-testid":`m2-btn-reroll`,"data-disabled-reason":e.reroll.disabledReason??void 0,disabled:e.reroll.disabled,onClick:_,children:`↻ 刷新 (2g)`}),K(`button`,{type:`button`,class:`c3-btn c3-btn-sky`,"data-testid":`m2-btn-buy-xp`,"data-disabled-reason":e.buyXp.disabledReason??void 0,disabled:e.buyXp.disabled,onClick:v,children:`⬆ 买人口 (4g)`}),K(`button`,{type:`button`,class:e.shopLocked?`c3-btn c3-btn-amber`:`c3-btn`,"data-testid":`m2-btn-lock`,"data-locked":e.shopLocked?`true`:`false`,onClick:()=>o?.(),children:e.shopLocked?`🔒 已锁`:`🔓 锁店`})]}),K(`div`,{class:`c3-m2-cards-row`,children:e.shop.map(e=>{let t=e.offer?.unitDefId??null,n=e.offer?.tier??1;return K(`button`,{type:`button`,class:`c3-btn c3-m2-shop-card`,"data-testid":e.testId,"data-slot-index":String(e.slotIndex),"data-unit-def-id":t===null?``:String(t),"data-tier":String(n),"data-empty":t===null?`true`:`false`,"data-disabled-reason":e.disabledReason??void 0,disabled:e.disabled,onClick:()=>g(e.slotIndex),children:t===null?K(`span`,{children:`已购`}):K(C,{children:[K(Ur,{towerId:t,size:42,disabled:e.disabled}),K(`span`,{class:`c3-m2-card-title`,children:Vr(t)}),K(`span`,{class:`c3-m2-card-tags`,children:(rr.find(e=>e.unitDefId===t)?.synergyTags??[]).map(e=>ar.find(t=>t.synergyId===e)?.label??e).join(`·`)}),K(`span`,{class:`c3-m2-card-price`,children:[K(Gr,{size:13}),e.costGold]})]})},e.slotIndex)})})]}),l?K(`div`,{class:`c3-taotao-hint`,"data-testid":`m2-taotao-hint`,children:[`🍑 `,l]}):null,(()=>{let n=e.bench.find(e=>e.selected&&e.unit!==null)?.unit??null;return!n||p?null:K(`div`,{class:`c3-bench-action-bar`,"data-testid":`m2-bench-action-bar`,children:[K(`span`,{class:`c3-bench-action-label`,children:[`已选 `,Vr(n.unitDefId),` `,`★`.repeat(n.star)]}),K(`div`,{class:`c3-bench-action-btns`,children:[K(`button`,{type:`button`,class:`c3-btn c3-btn-danger`,"data-testid":`m2-btn-sell-selected`,onClick:()=>{a?a():t({type:`SellUnit`,unitId:n.instanceId})},children:[`出售 (+`,Math.floor((rr.find(e=>e.unitDefId===n.unitDefId)?.cost??100)*(n.star===1?1:n.star===2?3:9)/2),`g)`]}),K(`button`,{type:`button`,class:`c3-btn c3-bench-cancel-btn`,"data-testid":`btn-cancel-deploy`,onClick:()=>i?.(null),children:`取消`})]})]})})(),K(`div`,{class:`c3-m2-bench-bar`,"data-testid":`m2-bench-bar`,children:[S.map(e=>{let t=e.unit,n=h(t.unitDefId,t.star);return K(`button`,{type:`button`,class:`c3-btn c3-m2-bench-slot`,"data-testid":e.testId,"data-slot-index":String(e.slotIndex),"data-unit-id":String(t.instanceId),"data-selected":e.selected?`true`:`false`,"data-taotao-eligible":p?n?`true`:`false`:void 0,"data-location":t.location,onClick:()=>b(e.slotIndex),children:[K(Ur,{towerId:t.unitDefId,size:28}),K(`span`,{class:`c3-m2-star-badge`,children:`★`.repeat(t.star)})]},`u-${t.instanceId}`)}),n.map(e=>K(`button`,{type:`button`,class:`c3-btn c3-m2-bench-slot c3-taotao-slot`,"data-testid":`m2-taotao-${e.id}`,"data-taotao-star":String(e.star),"data-selected":s===e.id?`true`:`false`,title:`桃桃 (${e.star}★万能棋子)：点击后选择已有2个的${e.star}★棋子变形升星`,onClick:()=>y(e),children:[K(Wr,{size:24}),K(`span`,{class:`c3-m2-star-badge`,children:[`桃桃 `,`★`.repeat(e.star)]})]},`taotao-${e.id}`)),Array.from({length:ee},(e,t)=>K(`button`,{type:`button`,class:`c3-btn c3-m2-bench-slot`,disabled:!0,children:K(`span`,{children:`空位`})},`empty-${t}`))]})]})}function $r(e){let t=/(\d+)\s*\/\s*(\d+)/.exec(e);return t?{current:Number(t[1]),total:Number(t[2])}:{current:0,total:0}}function ei({stageId:e,phase:t,waveText:n,autoWaveCountdownSec:r=null}){let{current:i,total:a}=$r(n),o=(t===`wave_active`||t===`combat`)&&a>0&&i===a,[s,c]=A(!1);je(()=>{if(!o){c(!1);return}c(!0);let e=setTimeout(()=>c(!1),2600);return()=>clearTimeout(e)},[o,e]);let l=(t===`prep`||t===`between_waves`)&&r!==null&&r>=1&&r<=3;return!s&&!l?null:K(C,{children:[l?K(`div`,{class:`c3-auto-countdown-badge`,"data-testid":`auto-wave-countdown`,role:`status`,"aria-live":`polite`,children:[K(`span`,{class:`c3-auto-countdown-num`,children:r}),K(`span`,{class:`c3-auto-countdown-sub`,children:t===`prep`?`敌人即将进攻`:`下一波来袭`})]}):null,s?K(`div`,{class:`c3-finalwave-banner`,"data-testid":`banner-final-wave`,role:`status`,children:K(Hr,{atlasId:`LevProps`,frameName:`finalwave.png`,size:140,fallback:K(`span`,{class:`c3-finalwave-text`,children:`⚠ 最后一波 · FINAL WAVE ⚠`})})}):null]})}function ti({viewModel:e,onCommand:t,onAction:n,canvasHostRef:r,m2AutoChess:i,onM2Command:a,taotaoWildcards:o,onTransformTaotao:s,onSelectBenchUnit:c,onDeployBenchUnitToSlot:l,onSellSelectedBenchUnit:u,onToggleShopLock:d,boardCount:f,onMergeUpgradeTower:p,mobileOrientation:m=`landscape`,children:h}){let[g,_]=A(!1),[v,y]=A(!1);return K(`div`,{class:`c3-hud-shell`,"data-testid":`game-hud-shell`,"data-stage-id":e.resources.stageId,"data-phase":e.resources.phase,"data-mobile-orientation":m,children:[K(`div`,{class:`c3-game-cabinet`,"data-m2-collapsed":g?`true`:`false`,children:[K(`header`,{class:`c3-hud-top-band`,"data-testid":`hud-top-band`,children:K(qr,{resources:e.resources,controls:e.controls,assetStatus:e.assetStatus,menuOpen:v,onMenuOpenChange:y,onCommand:t,onAction:n})}),K(`main`,{class:`c3-hud-stage-band`,"data-testid":`battlefield-viewport`,children:[K(`div`,{ref:r,class:`c3-canvas-slot`,"data-testid":`battlefield-canvas-slot`,children:h}),K(`div`,{class:`c3-floating-slot-band`,"data-testid":`hud-bottom-band`,children:K(Jr,{slotPanel:e.slotPanel,m2AutoChess:i,boardCount:f,onSelectBenchUnit:c,onDeployBenchUnitToSlot:l,onMergeUpgradeTower:p,onBuyXp:a&&i?()=>a({type:`BuyXP`,costFp:i.buyXp.costFp,xpGain:i.xpGain}):void 0,onCommand:t,onAction:n})}),K(ei,{stageId:e.resources.stageId,phase:e.resources.phase,waveText:e.resources.waveText,autoWaveCountdownSec:e.autoWaveCountdownSec??null})]}),i==null?null:K(`div`,{class:`c3-m2-overlay-wrap`,children:[K(`button`,{type:`button`,class:`c3-m2-drawer-toggle`,"data-testid":`btn-m2-drawer-toggle`,onClick:()=>_(e=>!e),children:g?`◀ 商店`:`▶ 收起`}),K(Qr,{viewModel:i,onCommand:a??(()=>{}),taotaoWildcards:o,onTransformTaotao:s,onSelectBenchUnit:c,onSellSelectedBenchUnit:u,onToggleShopLock:d})]})]}),K(Xr,{settlement:e.settlement,onAction:n}),K(Zr,{toast:e.saveToast,onAction:n})]})}function ni({view:e,stages:t,onStartFromBeginning:n,onOpenStageSelect:r,onSelectStage:i,onBackToMenu:a,onOpenTutorial:o,mobileOrientation:s=`landscape`,onToggleMobileOrientation:c}){return e===`stage_select`?K(`div`,{class:`c3-start-overlay`,"data-testid":`stage-select-screen`,"data-view":`stage_select`,role:`dialog`,"aria-modal":`true`,"aria-label":`选择关卡`,children:K(`div`,{class:`c3-start-card c3-start-card-stages`,children:[K(`div`,{class:`c3-start-header`,children:[K(Kr,{size:34}),K(`div`,{children:[K(`h1`,{class:`c3-start-title`,children:`选择关卡`}),K(`div`,{class:`c3-start-subtitle`,children:`全关卡已开放 · 无需存档随时开战`})]})]}),K(`div`,{class:`c3-stage-grid`,"data-testid":`stage-select-grid`,children:t.map((e,t)=>K(`button`,{type:`button`,class:`c3-btn c3-stage-card`,"data-testid":`btn-stage-${e.stageId}`,onClick:()=>i(e.stageId),children:[K(`span`,{class:`c3-stage-card-num`,children:[`第 `,t+1,` 关`]}),K(`span`,{class:`c3-stage-card-title`,children:e.label}),K(`span`,{class:`c3-stage-card-meta`,children:[`共 `,e.totalWaves,` 波 · 自动出怪`]})]},e.stageId))}),K(`div`,{class:`c3-start-footer`,children:K(`button`,{type:`button`,class:`c3-btn c3-start-btn-secondary`,"data-testid":`btn-back-to-title`,onClick:a,children:`← 返回主菜单`})})]})}):K(`div`,{class:`c3-start-overlay`,"data-testid":`start-screen`,"data-view":`menu`,role:`dialog`,"aria-modal":`true`,"aria-label":`主菜单`,children:K(`div`,{class:`c3-start-card`,children:[K(`div`,{class:`c3-start-hero`,children:[K(Kr,{size:48}),K(`h1`,{class:`c3-start-title`,children:`保卫萝卜3 · 桃桃自走棋`}),K(`div`,{class:`c3-start-subtitle`,children:`原版自动出怪节奏 · 全关卡自由畅玩`})]}),K(`div`,{class:`c3-start-actions`,children:[K(`button`,{type:`button`,class:`c3-btn c3-btn-primary c3-start-btn-main`,"data-testid":`btn-start-from-beginning`,onClick:n,children:`从头开始`}),K(`button`,{type:`button`,class:`c3-btn c3-btn-amber c3-start-btn-main`,"data-testid":`btn-open-stage-select`,onClick:r,children:`选择关卡`}),K(`button`,{type:`button`,class:`c3-btn c3-start-btn-tutorial`,"data-testid":`btn-open-tutorial`,onClick:()=>o?.(),children:`📖 玩法教学`}),c?K(`button`,{type:`button`,class:`c3-btn c3-start-btn-secondary`,"data-testid":`btn-toggle-orientation`,"data-orientation":s,onClick:c,children:s===`landscape`?`📱 手机默认：横屏（点此切竖屏）`:`📱 手机当前：竖屏（点此切横屏）`}):null]})]})})}var ri=[{id:`pacing`,badge:`第 1 步 · 自动出怪与整备曲线`,title:`自动出怪 + 进度自适应整备时间`,body:`每关开局与波次间隙都会自动倒计时出怪，无需手动点开始。前期节奏明快，中后期与高难度关卡会自动延长整备时间（10s–18s），让你从容布阵。`,tips:[`开局整备：第 1-1 关 14 秒、第 1-2 关 16 秒、第 1-3 关 18 秒。`,`波次间整备：前期 10–12 秒，中期 13–15 秒，决战波前 16–18 秒。`,`开启 2x / 3x 战斗加速时，整备倒计时仍保持 1x 真实流速，不会压缩操作时间。`]},{id:`shop`,badge:`第 2 步 · 自走棋商店与经济`,title:`买卡、刷新、锁店与升级人口`,body:`商店提供各种炮塔卡牌。合理搭配金币消费：前期买卡稳防线，有余钱可刷新找核心塔或升级人口扩大阵容上限。`,tips:[`点击商店卡牌即可购入备战席；每波结束后若未锁定，商店会自动免费刷新。`,`看到想要但暂时买不起的卡牌，点击「锁定」即可保留到下一波。`,`点击「升人口」提升上阵塔数上限，并提高高费稀有炮塔的出现概率。`]},{id:`deploy_merge`,badge:`第 3 步 · 部署、三合一与羁绊`,title:`免费部署备战席 · 3合1自动升星`,body:`所有炮塔均需先在商店购买棋子进入备战席，再部署上阵。选中备战席棋子后，地图会亮起绿色高亮空位，点击任意绿框即可免费部署！`,tips:[`三合一：备战席凑齐 3 个同种 1★ 炮塔会自动合成为 2★（3 个 2★ 合成 3★）。`,`已上阵棋子不能直接花钱升级，需在备战席凑齐 2 个同种同星棋子后，点击场上棋子即可免费三合一升星！`,`上阵同系炮塔可激活羁绊加成（攻速、伤害或经济收益）。`]},{id:`taotao_props`,badge:`第 4 步 · 百变桃桃与三大道具`,title:`万能桃桃凑三星 · 危急时刻开道具`,body:`每关开局与特定波次都会赠送「百变桃桃」与三大原版道具，是逆转局势与冲刺三星的关键王牌。`,tips:[`百变桃桃：点击备战席的桃桃可将其变身为任意炮塔，轻松凑出 3 合 1 升星。`,`寒冰风暴：瞬间冻结全场敌人 5 秒（100% 冰冻停步），争取巨量输出窗口。`,`桃桃炸弹 / 萝卜急救：全屏高额爆伤清场，或在萝卜受损时回复生命。`]},{id:`focus`,badge:`第 5 步 · 集火障碍与锁定怪物`,title:`清障碍赚金币 · 精准集火防漏怪`,body:`战场上的宝箱、木箱等障碍物都可以被炮塔打掉！开局前两波优先清理路径旁的障碍，既能赚外快又能解锁隐藏的黄金塔位。`,tips:[`点击场景障碍物即可锁定集火，击破后直接获得金币并解锁新的可建塔位。`,`点击行进中的怪物可切换集火目标，优先点杀 Boss 或血厚的铁皮怪。`,`随时点击顶栏「教学」按钮可暂停战场并再次查看本指南。`]}];function ii({visible:e,stepIndex:t,onStepChange:n,onClose:r}){if(!e)return null;let i=ri.length,a=Math.max(0,Math.min(i-1,t)),o=ri[a],s=a===0,c=a===i-1;return K(`div`,{class:`c3-tutorial-overlay`,"data-testid":`tutorial-overlay`,"data-step":String(a),role:`dialog`,"aria-modal":`true`,"aria-label":`玩法教学`,children:K(`div`,{class:`c3-tutorial-card`,children:[K(`div`,{class:`c3-tutorial-header`,children:[K(`div`,{class:`c3-tutorial-header-left`,children:[K(Kr,{size:28}),K(`div`,{children:[K(`div`,{class:`c3-tutorial-badge`,"data-testid":`tutorial-step-indicator`,children:[o.badge,` (`,a+1,`/`,i,`)`]}),K(`h2`,{class:`c3-tutorial-title`,children:o.title})]})]}),K(`button`,{type:`button`,class:`c3-btn c3-tutorial-close-btn`,"data-testid":`btn-tutorial-close`,"aria-label":`关闭教学`,onClick:r,children:`关闭`})]}),K(`p`,{class:`c3-tutorial-body`,children:o.body}),K(`ul`,{class:`c3-tutorial-bullets`,children:o.tips.map((e,t)=>K(`li`,{children:e},t))}),K(`div`,{class:`c3-tutorial-dots`,role:`tablist`,"aria-label":`教学步骤`,children:ri.map((e,t)=>K(`button`,{type:`button`,class:`c3-tutorial-dot ${t===a?`c3-tutorial-dot-active`:``}`,"data-testid":`btn-tutorial-dot-${t}`,"aria-label":`第 ${t+1} 步`,"aria-selected":t===a,onClick:()=>n(t)},e.id))}),K(`div`,{class:`c3-tutorial-footer`,children:[K(`button`,{type:`button`,class:`c3-btn c3-tutorial-nav-btn`,"data-testid":`btn-tutorial-prev`,disabled:s,onClick:()=>n(Math.max(0,a-1)),children:`上一步`}),K(`button`,{type:`button`,class:`c3-btn c3-btn-primary c3-tutorial-nav-btn`,"data-testid":`btn-tutorial-next`,onClick:()=>{c?r():n(Math.min(i-1,a+1))},children:c?`完成教学`:`下一步`})]})]})})}var ai=Object.freeze({main:`Music/Main/MainScene.mp3`,theme_1:`Music/Main/LevelTheme1.mp3`,theme_2:`Music/Main/LevelTheme2.mp3`,theme_3:`Music/Main/LevelTheme3.mp3`,theme_4:`Music/Main/LevelTheme4.mp3`,theme_5:`Music/Main/LevelTheme5.mp3`,theme_6:`Music/Main/LevelTheme6.mp3`,theme_7:`Music/Main/LevelTheme7.mp3`,theme_8:`Music/Main/LevelTheme8.mp3`,theme_9:`Music/Main/LevelTheme9.mp3`}),oi=Object.freeze({ui_click:`Music/Items/Click.mp3`,ui_error:`Music/Items/SelectFault.mp3`,build_tower:`Music/Items/TowerBulid.mp3`,upgrade_tower:`Music/Items/TowerUpdata.mp3`,sell_tower:`Music/Items/TowerSell.mp3`,focus_target:`Music/Items/ShootSelect.mp3`,countdown_tick:`Music/Items/CountDown3210.mp3`,countdown_go:`Music/Items/CountDownGO.mp3`,final_wave:`Music/Items/FinalWave.mp3`,all_clear:`Music/Items/Perfect.mp3`,victory:`Music/Items/Perfect.mp3`,defeat:`Music/Items/Lose.mp3`,monster_die:`Music/Monsters/Fat241.mp3`,boss_die:`Music/Monsters/BigBoss.mp3`,obstacle_die:`Music/Items/Object.mp3`,carrot_bite:`Music/Items/Crash.mp3`,prop_return:`Music/Items/PropReturn.mp3`,prop_coin:`Music/Items/PropCoin.mp3`,prop_mine:`Music/Items/PropMine.mp3`,prop_nuke:`Music/Items/PropBomb.mp3`,taotao_starup:`Music/Items/TowerUpdata.mp3`,frost_freeze:`Music/Items/MakeIce.mp3`}),si=Object.freeze({201:`Music/Towers/TBottle.mp3`,202:`Music/Towers/TSun.mp3`,203:`Music/Towers/TSnowBall.mp3`,204:`Music/Towers/TFirebottle.mp3`,205:`Music/Towers/TBluestar.mp3`,206:`Music/Towers/TRocket.mp3`,207:`Music/Towers/TSniper.mp3`,208:`Music/Towers/TBall.mp3`,209:`Music/Towers/TFan.mp3`,210:`Music/Towers/TPoisonfog.mp3`,211:`Music/Towers/TFish.mp3`,212:`Music/Towers/TArrow.mp3`,213:`Music/Towers/TBoomerang.mp3`,214:`Music/Towers/TMushroom.mp3`,215:`Music/Towers/TMissile.mp3`,216:`Music/Towers/TPlane.mp3`,217:`Music/Towers/TAnchor.mp3`,218:`Music/Towers/TGlove.mp3`,219:`Music/Towers/TMoon.mp3`,220:`Music/Towers/TCuttle.mp3`,221:`Music/Towers/TIceGun.mp3`,222:`Music/Towers/TAnode.mp3`,223:`Music/Towers/TCathode.mp3`,224:`Music/Towers/TFlashLight.mp3`,225:`Music/Towers/TSnow.mp3`,226:`Music/Towers/TNinjastar.mp3`,227:`Music/Towers/TShit.mp3`,228:`Music/Towers/PBoomerang.mp3`,229:`Music/Towers/PStar.mp3`,230:`Music/Items/bomb.mp3`,231:`Music/Towers/TTableTennis.mp3`,232:`Music/Towers/TSmallBell.mp3`,300:`Music/Towers/TBottle.mp3`});function ci(e){return ai[`theme_${e}`]??ai.theme_1}var li=class e{baseUrl;throttleMs;maxConcurrentSfx;nowFn;enabled;missingUrls=new Set;lastPlayedAt=new Map;bgmTrack=null;bgmMuted=!1;sfxMuted=!1;bgmVolume=.65;sfxVolume=.85;pausedDucked=!1;playedEvents=0;throttledEvents=0;bgmPlayCount=0;disposed=!1;activeVoiceExpirations=[];towerFireVoiceExpirations=[];voiceMaxAgeMs=900;towerFireVoiceMaxAgeMs=450;maxTowerFireVoices=4;maxHtmlAudioPool=16;bgmAudio=null;htmlAudioPool=[];audioCtx=null;activeWebAudioSources=new Set;bufferCache=new Map;bufferInflight=new Map;constructor(e={}){this.baseUrl=e.baseUrl??`./assets/original/audio/`,this.throttleMs=e.throttleMs??70,this.maxConcurrentSfx=e.maxConcurrentSfx??8,this.nowFn=e.nowFn??(()=>Date.now()),this.enabled=e.enabled!==!1}resolveUrl(e){return`${this.baseUrl.replace(/\/+$/,``)}/${e.replace(/^\/+/,``)}`}effectiveBgmVolume(){return this.bgmMuted?0:this.pausedDucked?this.bgmVolume*.6:this.bgmVolume}playBgm(e,t={}){let n=typeof e==`number`?ci(e):ai[e]??ai.main,r=this.bgmTrack===n;if(r&&!t.restart||(this.bgmTrack=n,this.bgmPlayCount+=1,!this.enabled||this.disposed||typeof Audio>`u`))return;let i=this.resolveUrl(n);if(!this.missingUrls.has(i))try{if(this.bgmAudio){this.bgmAudio.pause(),r||(this.bgmAudio.src=i);try{this.bgmAudio.currentTime=0}catch{}}else{let e=new Audio(i);e.loop=!0,this.bgmAudio=e}this.bgmAudio.volume=this.effectiveBgmVolume(),this.bgmAudio.play().catch(()=>{})}catch{}}stopBgm(){if(this.bgmTrack=null,this.bgmAudio)try{this.bgmAudio.pause(),this.bgmAudio.currentTime=0}catch{}}stopAllSfx(){for(let e of this.activeWebAudioSources)try{e.onended=null,e.stop()}catch{}this.activeWebAudioSources.clear();for(let e of this.htmlAudioPool){let t=e.onRelease;e.onRelease=null,e.expiresAt=0;try{e.audio.pause(),e.audio.currentTime=0}catch{}t?.()}this.lastPlayedAt.clear(),this.activeVoiceExpirations.length=0,this.towerFireVoiceExpirations.length=0}setPausedDuck(e){this.pausedDucked=!!e,this.bgmAudio&&(this.bgmAudio.volume=this.effectiveBgmVolume())}setBgmMuted(e){this.bgmMuted=!!e,this.bgmAudio&&(this.bgmAudio.volume=this.effectiveBgmVolume())}setSfxMuted(e){this.sfxMuted=!!e}setVolumes(e,t){this.bgmVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.bgmAudio&&(this.bgmAudio.volume=this.effectiveBgmVolume())}static HIGH_PRIORITY_EVENTS=new Set([`victory`,`all_clear`,`defeat`,`final_wave`,`obstacle_die`,`boss_die`,`carrot_bite`,`build_tower`,`upgrade_tower`,`sell_tower`,`taotao_starup`,`prop_return`,`prop_coin`,`prop_mine`,`prop_nuke`,`countdown_go`,`countdown_tick`,`ui_error`,`ui_click`,`focus_target`]);pruneExpiredVoices(e){for(let t=this.activeVoiceExpirations.length-1;t>=0;--t)e>=this.activeVoiceExpirations[t]&&this.activeVoiceExpirations.splice(t,1);for(let t=this.towerFireVoiceExpirations.length-1;t>=0;--t)e>=this.towerFireVoiceExpirations[t]&&this.towerFireVoiceExpirations.splice(t,1)}ensureAudioContext(){if(this.disposed)return null;if(this.audioCtx)return this.audioCtx;let e=globalThis,t=e.AudioContext??e.webkitAudioContext;if(typeof t!=`function`||typeof fetch!=`function`)return null;try{return this.audioCtx=new t,this.audioCtx}catch{return null}}playDecodedBuffer(e,t,n){if(this.disposed||this.sfxMuted)n();else try{e.state===`suspended`&&e.resume().catch(()=>{});let r=e.createBufferSource(),i=e.createGain();r.buffer=t,i.gain.value=this.sfxVolume,r.connect(i),i.connect(e.destination),this.activeWebAudioSources.add(r),r.onended=()=>{this.activeWebAudioSources.delete(r),n()},r.start(0)}catch{n()}}playViaWebAudio(e,t){let n=this.ensureAudioContext();if(!n)return!1;n.state===`suspended`&&n.resume().catch(()=>{});let r=this.bufferCache.get(e);if(r)return this.playDecodedBuffer(n,r,t),!0;let i=this.bufferInflight.get(e);return i||(i=fetch(e).then(t=>t.ok?t.arrayBuffer():((t.status===404||t.status===410)&&this.missingUrls.add(e),null)).then(e=>e&&!this.disposed?n.decodeAudioData(e):null).then(t=>(this.bufferInflight.delete(e),t&&!this.disposed?(this.bufferCache.set(e,t),t):null)).catch(()=>(this.bufferInflight.delete(e),null)),this.bufferInflight.set(e,i)),i.then(e=>{e?this.playDecodedBuffer(n,e,t):t()}),!0}playViaHtmlAudioPool(e,t,n,r,i){if(typeof Audio>`u`)i();else try{let a=this.htmlAudioPool.find(e=>t>=e.expiresAt||e.audio.ended||e.audio.paused),o=!1;if(!a&&this.htmlAudioPool.length<this.maxHtmlAudioPool){let t=new Audio(e);a={audio:t,expiresAt:n,priority:r,onRelease:null};let i=a;t.addEventListener(`ended`,()=>{let e=i.onRelease;i.onRelease=null,i.expiresAt=0,e?.()}),t.addEventListener(`error`,()=>{let e=i.onRelease;i.onRelease=null,i.expiresAt=0,e?.()}),this.htmlAudioPool.push(a),o=!0}if(a||=this.htmlAudioPool.reduce((e,t)=>e.priority===`high`&&t.priority!==`high`?t:t.priority===`high`&&e.priority!==`high`?e:t.expiresAt<e.expiresAt?t:e,this.htmlAudioPool[0]),!o){let t=a.onRelease;a.onRelease=null,t?.();try{a.audio.pause()}catch{}a.audio.src=e;try{a.audio.currentTime=0}catch{}}a.expiresAt=n,a.priority=r,a.onRelease=i,a.audio.volume=this.sfxVolume;let s=a.audio.play();s&&typeof s.catch==`function`&&s.catch(()=>{let e=a.onRelease;a.onRelease=null,a.expiresAt=0,e?.()})}catch{i()}}playRelSfx(e,t,n=`normal`){if(this.sfxMuted||this.disposed)return!1;let r=this.nowFn();this.pruneExpiredVoices(r);let i=r-(this.lastPlayedAt.get(e)??-1/0)<this.throttleMs,a=n===`high`?!1:n===`tower`?this.towerFireVoiceExpirations.length>=this.maxTowerFireVoices:this.activeVoiceExpirations.length>=this.maxConcurrentSfx;if(i||a)return this.throttledEvents+=1,!1;if(this.lastPlayedAt.set(e,r),this.playedEvents+=1,!this.enabled)return!0;let o=this.resolveUrl(t);if(this.missingUrls.has(o))return!0;let s=n===`tower`?this.towerFireVoiceExpirations:this.activeVoiceExpirations,c=r+(n===`tower`?this.towerFireVoiceMaxAgeMs:this.voiceMaxAgeMs);n!==`high`&&s.push(c);let l=!1,u=()=>{if(!l&&(l=!0,n!==`high`)){let e=s.indexOf(c);e>=0&&s.splice(e,1)}};return this.playViaWebAudio(o,u)||this.playViaHtmlAudioPool(o,r,c,n,u),!0}unlock(){let e=this.ensureAudioContext();e&&e.state===`suspended`&&e.resume().catch(()=>{})}playEvent(t){let n=oi[t];if(!n)return!1;let r=e.HIGH_PRIORITY_EVENTS.has(t)?`high`:`normal`;return this.playRelSfx(`ev:${t}`,n,r)}playTowerFire(e){let t=si[e];return t?this.playRelSfx(`tower:${e}`,t,`tower`):!1}getTelemetry(){return Object.freeze({bgmTrack:this.bgmTrack,bgmMuted:this.bgmMuted,sfxMuted:this.sfxMuted,bgmVolume:this.bgmVolume,sfxVolume:this.sfxVolume,pausedDucked:this.pausedDucked,playedEvents:this.playedEvents,throttledEvents:this.throttledEvents,bgmPlayCount:this.bgmPlayCount})}dispose(){if(this.disposed=!0,this.bgmAudio){try{this.bgmAudio.pause(),this.bgmAudio.removeAttribute?.(`src`),this.bgmAudio.load?.()}catch{}this.bgmAudio=null}for(let e of this.htmlAudioPool){e.onRelease=null;try{e.audio.pause(),e.audio.removeAttribute?.(`src`),e.audio.load?.()}catch{}}this.htmlAudioPool.length=0,this.audioCtx&&=(this.audioCtx.close().catch(()=>{}),null),this.stopAllSfx(),this.bufferCache.clear(),this.bufferInflight.clear(),this.bgmTrack=null,this.lastPlayedAt.clear(),this.activeVoiceExpirations.length=0,this.towerFireVoiceExpirations.length=0}},ui=2**53-1,di=-(2**53-1),fi=BigInt(j),pi=BigInt(ui),mi=BigInt(di),hi=class extends Error{code;constructor(e,t){super(t),this.name=`FixedPointError`,this.code=e}};function gi(e){return Object.is(e,-0)?0:e}function q(e,t=`fixed-point value`){if(typeof e!=`number`||Number.isNaN(e))throw new hi(`ERR_FP_INVALID`,`${t} must be a finite integer (got ${String(e)})`);if(!Number.isFinite(e))throw new hi(`ERR_FP_OVERFLOW`,`${t} is infinite (got ${String(e)})`);if(!Number.isInteger(e))throw new hi(`ERR_FP_INVALID`,`${t} must be an integer (got ${String(e)})`);if(e>ui||e<di)throw new hi(`ERR_FP_OVERFLOW`,`${t} exceeds safe integer bounds (got ${String(e)})`);return gi(e)}function _i(e,t){if(e>pi||e<mi)throw new hi(`ERR_FP_OVERFLOW`,`${t} overflows safe integer (${e.toString()})`);return gi(Number(e))}function J(e){let t=q(e,`fromInt input`);return _i(BigInt(t)*fi,`fromInt`)}function Y(e,t=`fromNumberRound input`){if(typeof e!=`number`||Number.isNaN(e))throw new hi(`ERR_FP_INVALID`,`${t} must be a finite number`);if(!Number.isFinite(e))throw new hi(`ERR_FP_OVERFLOW`,`${t} is infinite`);let n=Math.round(e*j);if(!Number.isSafeInteger(n))throw new hi(`ERR_FP_OVERFLOW`,`${t} overflows safe integer when scaled`);return gi(n)}function vi(e,t){let n=q(e,`add lhs`),r=q(t,`add rhs`);return _i(BigInt(n)+BigInt(r),`add`)}function yi(e,t){let n=q(e,`sub lhs`),r=q(t,`sub rhs`);return _i(BigInt(n)-BigInt(r),`sub`)}function bi(e,t,n){let r=q(e,`mulDivTrunc a`),i=q(t,`mulDivTrunc b`),a=q(n,`mulDivTrunc divisor`);if(a===0)throw new hi(`ERR_FP_INVALID`,`mulDivTrunc division by zero`);return _i(BigInt(r)*BigInt(i)/BigInt(a),`mulDivTrunc`)}function xi(e){let t=q(e,`clampNonNegative input`);return t<0?0:t}function Si(e){if(e<0n)throw new hi(`ERR_FP_INVALID`,`isqrtBigInt requires non-negative bigint`);if(e<2n)return e;let t=e,n=t+1n>>1n;for(;n<t;)t=n,n=t+e/t>>1n;return t}function Ci(e){let t=q(e,`msToTicks input`);return t<=0?0:Math.floor((t*60+500)/1e3)}var wi={shop:0x53484f50,combat:0x434d4254,decor:0x44454352},Ti=class extends Error{code;constructor(e,t){super(t),this.name=`RngError`,this.code=e}};function Ei(e,t){return(e<<t|e>>>32-t)>>>0}function Di(e){let t=e+0x9e3779b9>>>0;return t=Math.imul(t^t>>>16,0x85ebca6b)>>>0,t=Math.imul(t^t>>>13,0xc2b2ae35)>>>0,(t^t>>>16)>>>0}function Oi(e,t){if(typeof e!=`number`||!Number.isSafeInteger(e))throw new Ti(`ERR_RNG_INVALID_SEED`,`${t} must be a safe integer`);return e>>>0}function ki(e){if(!Array.isArray(e)||e.length!==4)throw new Ti(`ERR_RNG_INVALID_STATE`,`xoshiro128** state must be a 4-element uint32 tuple`);let t=[0,0,0,0];for(let n=0;n<4;n+=1){let r=e[n];if(typeof r!=`number`||!Number.isInteger(r)||r<0||r>0xffffffff)throw new Ti(`ERR_RNG_INVALID_STATE`,`state[${n}] must be uint32 (got ${String(r)})`);t[n]=r>>>0}if(!((t[0]|t[1]|t[2]|t[3])>>>0))throw new Ti(`ERR_RNG_ZERO_STATE`,`xoshiro128** state must not be all-zero`);return t}var Ai=class e{s0;s1;s2;s3;constructor(e,t,n,r){this.s0=e>>>0,this.s1=t>>>0,this.s2=n>>>0,this.s3=r>>>0}static fromState(t){let[n,r,i,a]=ki(t);return new e(n,r,i,a)}static fromSeed(t,n,r){let i=Oi(t,`levelSeed`),a=Oi(n,`runSeed`),o=Oi(r,`streamTag`),s=Di(i);s=Di((s^a)>>>0),s=Di((s^o)>>>0);let c=[0,0,0,0];for(let e=0;e<4;e+=1)s=s+0x9e3779b9>>>0,c[e]=Di(s);return(c[0]|c[1]|c[2]|c[3])>>>0||(c[0]=0x9e3779b9),new e(c[0],c[1],c[2],c[3])}nextU32(){let e=Math.imul(Ei(Math.imul(this.s1,5)>>>0,7),9)>>>0,t=this.s1<<9>>>0;return this.s2=(this.s2^this.s0)>>>0,this.s3=(this.s3^this.s1)>>>0,this.s1=(this.s1^this.s2)>>>0,this.s0=(this.s0^this.s3)>>>0,this.s2=(this.s2^t)>>>0,this.s3=Ei(this.s3,11),e}nextInt(e){if(typeof e!=`number`||!Number.isInteger(e)||e<1||e>4294967296)throw new Ti(`ERR_RNG_INVALID_BOUND`,`bound must be an integer in [1, 2^32] (got ${String(e)})`);if(e===4294967296)return this.nextU32();let t=(4294967296-e)%e;for(;;){let n=this.nextU32();if(n>=t)return n%e}}nextFixed01(){return this.nextInt(j)}getState(){return[this.s0,this.s1,this.s2,this.s3]}clone(){return new e(this.s0,this.s1,this.s2,this.s3)}},ji=class e{shop;combat;decor;constructor(e,t,n){this.shop=e,this.combat=t,this.decor=n}static fromSeeds(t,n){return new e(Ai.fromSeed(t,n,wi.shop),Ai.fromSeed(t,n,wi.combat),Ai.fromSeed(t,n,wi.decor))}static fromSnapshot(t){return new e(Ai.fromState(t.shop),Ai.fromState(t.combat),Ai.fromState(t.decor))}snapshot(){return{shop:this.shop.getState(),combat:this.combat.getState(),decor:this.decor.getState()}}},Mi=4294967296;function Ni(e){let t=[],n=2;for(;t.length<e;){let e=!0;for(let r=0;r<t.length&&t[r]*t[r]<=n;r+=1)if(n%t[r]===0){e=!1;break}e&&t.push(n),n+=1}return t}function Pi(e){return Math.floor((e-Math.floor(e))*Mi)>>>0}var Fi=Ni(64),Ii=new Uint32Array(Fi.slice(0,8).map(e=>Pi(Math.sqrt(e)))),Li=new Uint32Array(Fi.map(e=>Pi(Math.cbrt(e))));function Ri(e,t){return(e>>>t|e<<32-t)>>>0}function zi(e){let t=[];for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);if(r<128)t.push(r);else if(r<2048)t.push(192|r>>6,128|r&63);else if(r>=55296&&r<=56319){if(n+1<e.length){let i=e.charCodeAt(n+1);if(i>=56320&&i<=57343){let e=(r-55296<<10)+(i-56320)+65536;t.push(240|e>>18,128|e>>12&63,128|e>>6&63,128|e&63),n+=1;continue}}t.push(239,191,189)}else r>=56320&&r<=57343?t.push(239,191,189):t.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(t)}function Bi(e){let t=BigInt(e.length)*8n,n=Math.ceil((e.length+9)/64)*64,r=new Uint8Array(n);r.set(e,0),r[e.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Number(t>>32n&4294967295n),!1),i.setUint32(n-4,Number(t&4294967295n),!1);let a=Ii[0],o=Ii[1],s=Ii[2],c=Ii[3],l=Ii[4],u=Ii[5],d=Ii[6],f=Ii[7],p=new Uint32Array(64);for(let e=0;e<n;e+=64){for(let t=0;t<16;t+=1)p[t]=i.getUint32(e+t*4,!1);for(let e=16;e<64;e+=1){let t=(Ri(p[e-15],7)^Ri(p[e-15],18)^p[e-15]>>>3)>>>0,n=(Ri(p[e-2],17)^Ri(p[e-2],19)^p[e-2]>>>10)>>>0;p[e]=p[e-16]+t+p[e-7]+n>>>0}let t=a,n=o,r=s,m=c,h=l,g=u,_=d,v=f;for(let e=0;e<64;e+=1){let i=(Ri(h,6)^Ri(h,11)^Ri(h,25))>>>0,a=(h&g^~h>>>0&_)>>>0,o=v+i+a+Li[e]+p[e]>>>0,s=((Ri(t,2)^Ri(t,13)^Ri(t,22))>>>0)+((t&n^t&r^n&r)>>>0)>>>0;v=_,_=g,g=h,h=m+o>>>0,m=r,r=n,n=t,t=o+s>>>0}a=a+t>>>0,o=o+n>>>0,s=s+r>>>0,c=c+m>>>0,l=l+h>>>0,u=u+g>>>0,d=d+_>>>0,f=f+v>>>0}return[a,o,s,c,l,u,d,f].map(e=>e.toString(16).padStart(8,`0`)).join(``)}function Vi(e){return Bi(zi(e))}var Hi=class extends Error{code;constructor(e,t){super(t),this.name=`CanonicalJsonError`,this.code=e}};function Ui(e){if(e===null)return`null`;let t=typeof e;if(t===`boolean`||t===`string`)return JSON.stringify(e);if(t===`number`){let t=e;if(!Number.isFinite(t))throw new Hi(`ERR_CANONICAL_JSON_NON_FINITE`,`cannot canonicalize non-finite number: ${String(t)}`);return JSON.stringify(Object.is(t,-0)?0:t)}if(Array.isArray(e))return`[${e.map(e=>e===void 0?`null`:Ui(e)).join(`,`)}]`;if(t===`object`){let t=e,n=Object.keys(t).sort((e,t)=>e<t?-1:+(e>t)),r=[];for(let e of n){let n=t[e];n!==void 0&&r.push(`${JSON.stringify(e)}:${Ui(n)}`)}return`{${r.join(`,`)}}`}throw new Hi(`ERR_CANONICAL_JSON_UNSUPPORTED`,`cannot canonicalize value of type ${t}`)}function Wi(e){return Ui(e)}function Gi(e,t,n){let r=t.overrideOpenTurretIds===null?t.enforceStageOpenTurrets?e.openTurretIds:n.listTowerIds():t.overrideOpenTurretIds,i=new Set,a=[];for(let e of r)!i.has(e)&&n.getTower(e)!==void 0&&(i.add(e),a.push(e));return a}function Ki(e,t,n,r){return Gi(e,t,r).includes(n)}function X(e,t){if(typeof e!=`number`||Number.isNaN(e))throw new hi(`ERR_FP_INVALID`,`${t} must be a finite number`);if(!Number.isFinite(e))throw new hi(`ERR_FP_OVERFLOW`,`${t} must not be infinite`);return Object.is(e,-0)?0:e}function qi(e){return q(e,`ten-thousandth ratio`)*1e-4}function Ji(e){let t=X(e,`totalMonstersInWave`);return t<=1?2:t===2?1.8:t===3?1.6:t===4?1.4:t===5?1.2:t<=10?1+(10-t)*.05:t<=15?.98**(t-10):t<=19?.96**(t-15):.8}function Yi(e){let t=X(e.initMoney,`initMoney`),n=X(e.propMoney,`propMoney`),r=X(e.totalWaves,`totalWaves`),i=X(e.waveIndex,`waveIndex`),a=X(e.prevBase,`prevBase`),o=t+n,s=Math.max(1,r-1),c=Math.max(1,i);return a+o/(s*4)*c-o/(s*8)-o/(s*80)*c*c}function Xi(e,t){let n=new Set,r=0,i=0;for(let a of e){if(n.has(a))continue;n.add(a);let e=t(a);e!==void 0&&Number.isFinite(e)&&(r+=e,i+=1)}return i===0?1:Math.floor(r/i)*1e-4}function Zi(e,t){return Xi([...e.openTurretIds,...e.ratioTurretIds],e=>t.getTower(e)?.levels[0].monsterHpRatio)}function Qi(e,t,n){let r=q(e,`monsterId`),i=q(n,`count`);return r===127?0:r>=104&&r<=113&&r%2==0?130*i:X(t,`protoBaseHp`)*i}function $i(e){let t=X(e,`entryRatio`);return t>=.01?t*.01:1}function ea(e){let t=X(e.difficulty??1,`difficulty`),n=q(e.monsterId,`monsterId`),r=X(e.entryRatio,`entryRatio`),i=(e.isNewWave?Yi({initMoney:e.initMoney,propMoney:e.propMoney,totalWaves:e.totalWaves,waveIndex:e.waveIndex,prevBase:e.prevWaveBase}):X(e.prevWaveBase,`prevWaveBase`))+X(e.currentWaveCumBaseHp??e.priorWavesCumBaseHp??0,`currentWaveCumBaseHp`),a=Ji(e.totalMonstersInWave),o=i*a;if(n===127||n===129){let e=Math.max(1,r);return{hp:e,hpFp:Y(e,`boss hp`),baseline:i,waveScale:a,scaledBaseline:o,entryMultiplier:1,mode:`boss_passthrough`}}if(r<0){let e=Math.abs(r);return{hp:e,hpFp:Y(e,`absolute hp`),baseline:i,waveScale:a,scaledBaseline:o,entryMultiplier:1,mode:`absolute_negative_ratio`}}let s=e.entryRatioIsNormalized?r:$i(r),c=X(e.avgTurretRatio,`avgTurretRatio`),l=X(e.mapMonsterHpRatio,`mapMonsterHpRatio`),u=X(e.stageMonsterHpRatio,`stageMonsterHpRatio`),d=X(e.protoBaseHp,`protoBaseHp`)*(X(e.protoHpRatio??1e3,`protoHpRatio`)/1e3),f=t*o*c*l*u*d*s,p=Math.max(1,f);return{hp:p,hpFp:Y(p,`monster hp`),baseline:i,waveScale:a,scaledBaseline:o,entryMultiplier:s,mode:`standard`}}function ta(e,t,n=1){let r=X(e,`multiplier`),i=X(t,`power`),a=X(n,`calibrationK`),o=Math.trunc(r*i*a);return o<0?0:o}function na(e){return e.alive!==!1&&e.hpFp>0&&e.attackable&&e.entityKind!==134}function ra(e){let t=q(e,`monsterId`);return t<100?`Object`:t<129?`Monster`:t===129?`LittleBoss`:`BigBoss`}function ia(e,t,n,r,i,a){let o=(e,t)=>Math.max(0,Math.min(t-1,e)),s=(t,n)=>{e[n][t]={col:t,row:n,kind:`PATH`}};for(let e=0;e<t.length;e+=1){let c=t[e],l=o(Math.floor(c.x/n),i),u=o(Math.floor(c.y/r),a);if(s(l,u),e+1<t.length&&c.portalToNext!==!0){let c=t[e+1],d=o(Math.floor(c.x/n),i),f=o(Math.floor(c.y/r),a),p=l,m=u,h=Math.abs(d-l),g=Math.abs(f-u),_=l<d?1:-1,v=u<f?1:-1,y=h-g;for(;p!==d||m!==f;){let e=y*2;e>-g&&(y-=g,p+=_),e<h&&(y+=h,m+=v),s(p,m)}}}}var aa=class{cols;rows;cells;obstacleCells=new Map;constructor(e){this.cols=e.grid.cols,this.rows=e.grid.rows;let{tileWidth:t,tileHeight:n}=e.grid;if(this.cells=Array.from({length:this.rows},(e,t)=>Array.from({length:this.cols},(e,n)=>({col:n,row:t,kind:`NOT_BUILD`}))),e.initialBuildCells&&e.initialBuildCells.length>0)for(let t of e.initialBuildCells)this.inBounds(t.col,t.row)&&(this.cells[t.row][t.col]={col:t.col,row:t.row,kind:`BUILDABLE`});else for(let t of e.lpobSlots)for(let e of t.cells)this.inBounds(e.col,e.row)&&(this.cells[e.row][e.col]={col:e.col,row:e.row,kind:`BUILDABLE`});for(let t of e.notBuildCells??[])this.inBounds(t.col,t.row)&&(this.cells[t.row][t.col]={col:t.col,row:t.row,kind:`NOT_BUILD`});for(let t of e.slideTracks??[])for(let e of t.cells)this.inBounds(e.col,e.row)&&(this.cells[e.row][e.col]={col:e.col,row:e.row,kind:`SLIDE_TRACK`,trackId:t.trackId});for(let t of e.obstacles){if(t.kind!==`SCENERY_OBSTACLE`)continue;let e=[];for(let n of t.cells)this.inBounds(n.col,n.row)&&(this.cells[n.row][n.col]={col:n.col,row:n.row,kind:`OBSTACLE`,obstacleId:t.id},e.push({col:n.col,row:n.row}));this.obstacleCells.set(t.id,e)}let r=e.paths&&e.paths.length>0?e.paths:e.waypoints.length>0?[{pathIndex:1,waypoints:e.waypoints}]:[],i=e.initialBuildCells!==void 0;for(let e of r){let r=e.waypoints.map(e=>i?{x:e.x+t/2,y:e.y-n/2,portalToNext:e.portalToNext}:{x:e.x,y:e.y,portalToNext:e.portalToNext});ia(this.cells,r,t,n,this.cols,this.rows)}}inBounds(e,t){return Number.isInteger(e)&&Number.isInteger(t)&&e>=0&&e<this.cols&&t>=0&&t<this.rows}getCell(e,t){return this.inBounds(e,t)?this.cells[t][e]:null}canBuildAt(e,t){let n=this.getCell(e,t);if(!n)return{ok:!1,code:`ERR_OUT_OF_BOUNDS`,message:`Cell (${e},${t}) is out of bounds`};switch(n.kind){case`BUILDABLE`:return{ok:!0};case`PATH`:return{ok:!1,code:`ERR_CELL_PATH`,message:`Cell (${e},${t}) is on monster path`};case`NOT_BUILD`:return{ok:!1,code:`ERR_CELL_NOT_BUILD`,message:`Cell (${e},${t}) is marked non-buildable`};case`OBSTACLE`:return{ok:!1,code:`ERR_CELL_OBSTACLE`,message:`Cell (${e},${t}) is blocked by obstacle ${n.obstacleId}`};case`TOWER`:return{ok:!1,code:`ERR_CELL_OCCUPIED`,message:`Cell (${e},${t}) already has tower ${n.towerId}`};case`SLIDE_TRACK`:return{ok:!1,code:`ERR_CELL_SLIDE_TRACK`,message:`Cell (${e},${t}) belongs to slide track ${n.trackId}`}}}placeTowerAt(e,t,n){let r=this.canBuildAt(e,t);return r.ok?(this.cells[t][e]={col:e,row:t,kind:`TOWER`,towerId:n},{ok:!0}):r}removeTowerAt(e,t){let n=this.getCell(e,t);return!n||n.kind!==`TOWER`?!1:(this.cells[t][e]={col:e,row:t,kind:`BUILDABLE`},!0)}unlockCellsFromObstacle(e){let t=this.obstacleCells.get(e);if(!t)return[];let n=[];for(let r of t){let t=this.cells[r.row][r.col];t.kind===`OBSTACLE`&&t.obstacleId===e&&(this.cells[r.row][r.col]={col:r.col,row:r.row,kind:`BUILDABLE`},n.push({col:r.col,row:r.row}))}return this.obstacleCells.delete(e),n}unlockCell(e,t){let n=this.getCell(e,t);return n?n.kind===`OBSTACLE`||n.kind===`NOT_BUILD`?(this.cells[t][e]={col:e,row:t,kind:`BUILDABLE`},!0):n.kind===`BUILDABLE`:!1}listBuildableCells(){let e=[];for(let t=0;t<this.rows;t+=1)for(let n=0;n<this.cols;n+=1)this.cells[t][n].kind===`BUILDABLE`&&e.push({col:n,row:t});return e}},oa=class extends Error{code;constructor(e,t){super(t),this.name=`StageLoaderError`,this.code=e}};function sa(e,t){return e<0?0:e>=t?t-1:e}function ca(e,t,n,r,i){let a=t,o=n,s=Math.abs(r-t),c=Math.abs(i-n),l=t<r?1:-1,u=n<i?1:-1,d=s-c;for(;e[o][a]=`PATH`,a!==r||o!==i;){let e=d*2;e>-c&&(d-=c,a+=l),e<s&&(d+=s,o+=u)}}function la(e){let t=[...e].sort((e,t)=>e.index-t.index),n=t.map(e=>({xFp:Y(e.x,`waypoint[${e.index}].x`),yFp:Y(e.y,`waypoint[${e.index}].y`)})),r=[],i=[0],a=0;for(let e=0;e+1<n.length;e+=1){if(t[e].portalToNext===!0){r.push(0),i.push(a);continue}let o=BigInt(n[e+1].xFp-n[e].xFp),s=BigInt(n[e+1].yFp-n[e].yFp),c=Number(Si(o*o+s*s));r.push(c),a+=c,i.push(a)}return{waypoints:t,pointsFp:n,segmentLengthsFp:r,cumulativeDistFp:i,totalLengthFp:a}}function ua(e,t,n=`original`){let r=e.getStage(t);if(!r)throw new oa(`ERR_STAGE_NOT_FOUND`,`stage "${t}" not found`);let i=e.getMapLayout(r.mapId);if(!i)throw new oa(`ERR_MAP_NOT_FOUND`,`map "${r.mapId}" not found for stage "${t}"`);let a=e.getRuleset(n);if(!a)throw new oa(`ERR_RULESET_NOT_FOUND`,`ruleset "${n}" not found`);if(i.waypoints.length<2)throw new oa(`ERR_STAGE_INVALID`,`map "${i.mapId}" requires at least 2 waypoints`);let{cols:o,rows:s,tileWidth:c,tileHeight:l}=i.grid,u=Array.from({length:s},()=>Array.from({length:o},()=>`EMPTY`)),d=la(i.waypoints),f=i.initialBuildCells!==void 0;for(let e=0;e+1<d.waypoints.length;e+=1){let t=d.waypoints[e],n=d.waypoints[e+1],r=f?t.x+c/2:t.x,i=f?t.y-l/2:t.y,a=f?n.x+c/2:n.x,p=f?n.y-l/2:n.y,m=sa(Math.floor(r/c),o),h=sa(Math.floor(i/l),s),g=sa(Math.floor(a/c),o),_=sa(Math.floor(p/l),s);t.portalToNext===!0?(u[h][m]=`PATH`,u[_][g]=`PATH`):ca(u,m,h,g,_)}for(let e of i.obstacles){let t=e.kind===`SCENERY_OBSTACLE`?`OBSTACLE`:`DECOR`;for(let n of e.cells)n.row>=0&&n.row<s&&n.col>=0&&n.col<o&&u[n.row][n.col]===`EMPTY`&&(u[n.row][n.col]=t)}let p=new Set((i.initialBuildCells??[]).map(e=>`${String(e.col)},${String(e.row)}`)),m=p.size>0,h=new Map,g=new Set;for(let e of i.lpobSlots){if(h.has(e.slotId))throw new oa(`ERR_STAGE_INVALID`,`duplicate LPOb slotId ${String(e.slotId)} in map "${i.mapId}"`);h.set(e.slotId,e);let t=e.cells.length>0&&(!m||e.lpobType===2),n=new Set;for(let r of e.cells){if(!t)break;if(r.row<0||r.row>=s||r.col<0||r.col>=o){t=!1;break}let e=`${String(r.col)},${String(r.row)}`;if(n.has(e)){t=!1;break}n.add(e);let i=u[r.row][r.col];if(m){if(!p.has(e)||i===`OBSTACLE`||i===`DECOR`||i===`LPOB`){t=!1;break}}else if(i!==`EMPTY`){t=!1;break}}if(t){for(let t of e.cells)u[t.row][t.col]=`LPOB`;g.add(e.slotId)}}if(i.slideTracks&&i.slideTracks.length>0)for(let e of i.slideTracks){let t=8e3+e.trackId;if(!h.has(t)){let n=e.initialSliderCell,r=n.col*c,i=n.row*l;h.set(t,{slotId:t,name:`SLIDE_${e.trackId}`,lpobType:2,lpFrameName:`TPT.png`,x:r,y:i,width:c,height:l,cells:[{col:n.col,row:n.row}]}),g.add(t)}}let _=Zi(r,e),v=new Map([[1,d]]);for(let e of i.paths??[])e.waypoints.length>=2&&v.set(e.pathIndex,la(e.waypoints));return{stage:r,map:i,ruleset:a,pathGeometry:d,pathGeometriesByIndex:v,buildSpaceGrid:new aa(i),cellGrid:u,slotsById:h,buildableSlotIds:g,avgTurretRatio:_}}function da(e,t){return e.buildableSlotIds.has(t)}function fa(e,t,n){let{stage:r,avgTurretRatio:i}=e,a=r.waves.length;if(a===0)return[];let o=n?.initMoneyOverride===void 0?n?.mode===`autochess`&&r.autochessInitMoney!==void 0?r.autochessInitMoney:r.initMoney:n.initMoneyOverride,s=qi(r.mapMonsterHpRatio),c=qi(r.monsterHpRatio),l=[...r.waves].sort((e,t)=>e.waveIndex-t.waveIndex),u=[],d=0,f=0;for(let e of l){let n=[...e.groups].sort((e,t)=>e.groupIndex-t.groupIndex),l=0;for(let e of n)for(let t of e.entries)l+=t.count;let p=Yi({initMoney:o,propMoney:r.propMoney,totalWaves:a,waveIndex:e.waveIndex,prevBase:d}),m=[],h=0,g=0,_=0;for(let u of n)for(let n of u.entries){let d=t.getEnemy(n.monsterId);if(!d)throw Error(`unknown monsterId ${String(n.monsterId)} in stage "${r.stageId}" wave ${String(e.waveIndex)}`);n.groupDelayMs!==void 0&&n.groupDelayMs>0&&(g+=Ci(n.groupDelayMs));let f=ea({initMoney:o,propMoney:r.propMoney,totalWaves:a,waveIndex:e.waveIndex,prevWaveBase:p,isNewWave:!1,currentWaveCumBaseHp:h,totalMonstersInWave:Math.max(1,l),avgTurretRatio:i,mapMonsterHpRatio:s,stageMonsterHpRatio:c,monsterId:n.monsterId,protoBaseHp:d.baseHp,protoHpRatio:d.hpRatio,entryRatio:n.entryRatio,difficulty:1}),v=d.baseHp*(d.hpRatio/1e3);h+=Qi(n.monsterId,v,n.count);let y=Ci(n.spawnIntervalMs);for(let t=0;t<n.count;t+=1)m.push({spawnIndex:_,offsetTicks:g,waveIndex:e.waveIndex,groupIndex:u.groupIndex,monsterId:n.monsterId,hpFp:f.hpFp,enemyDef:d}),_+=1,g+=y}u.push({waveIndex:e.waveIndex,totalMonsters:m.length,priorWavesMonsterTotal:f,waveBaseline:p,spawns:m}),d=p,f+=m.length}return u}function pa(e,t,n,r){let i=[];for(let a=n;a<e.spawns.length;a+=1){let n=e.spawns[a];if(t+n.offsetTicks<=r)i.push(n);else break}return i}function ma(e,t,n,r,i,a){let o=a.pointsFp[0],s=Y(t.moveSpeed,`enemyDef.moveSpeed`),c=Math.max(1,bi(s,1,60)),l=Math.max(j,q(i,`monster.hpFp`));return{entityId:q(e,`monster.entityId`),monsterId:t.id,waveIndex:q(n,`monster.waveIndex`),groupIndex:q(r,`monster.groupIndex`),hpFp:l,maxHpFp:l,waypointIndex:0,segmentProgressFp:0,xFp:o.xFp,yFp:o.yFp,speedFp:c,slowTicksRemaining:0,slowRatioFp:0,damageHp:t.damageHp,deadMoney:t.deadMoney,attackable:!0,entityKind:t.entityKind??1,alive:!0}}function ha(e){return{entityId:e.entityId,monsterId:e.monsterId,waveIndex:e.waveIndex,groupIndex:e.groupIndex,hpFp:e.hpFp,maxHpFp:e.maxHpFp,waypointIndex:e.waypointIndex,segmentProgressFp:e.segmentProgressFp,xFp:e.xFp,yFp:e.yFp,speedFp:e.speedFp,slowTicksRemaining:e.slowTicksRemaining,slowRatioFp:e.slowRatioFp,damageHp:e.damageHp,deadMoney:e.deadMoney,attackable:e.attackable,entityKind:e.entityKind,alive:e.alive}}function ga(e){return{entityId:q(e.entityId,`monster.entityId`),monsterId:q(e.monsterId,`monster.monsterId`),waveIndex:q(e.waveIndex,`monster.waveIndex`),groupIndex:q(e.groupIndex,`monster.groupIndex`),hpFp:q(e.hpFp,`monster.hpFp`),maxHpFp:q(e.maxHpFp,`monster.maxHpFp`),waypointIndex:q(e.waypointIndex,`monster.waypointIndex`),segmentProgressFp:q(e.segmentProgressFp,`monster.segmentProgressFp`),xFp:q(e.xFp,`monster.xFp`),yFp:q(e.yFp,`monster.yFp`),speedFp:q(e.speedFp,`monster.speedFp`),slowTicksRemaining:q(e.slowTicksRemaining,`monster.slowTicksRemaining`),slowRatioFp:q(e.slowRatioFp,`monster.slowRatioFp`),damageHp:q(e.damageHp,`monster.damageHp`),deadMoney:q(e.deadMoney,`monster.deadMoney`),attackable:!!e.attackable,entityKind:q(e.entityKind,`monster.entityKind`),alive:!!e.alive}}function _a(e,t,n){if(!e.alive||t<=0||n<=0)return;let r=t>1e4?j:t;e.slowTicksRemaining<=0||r>e.slowRatioFp?(e.slowRatioFp=r,e.slowTicksRemaining=n):r===e.slowRatioFp&&n>e.slowTicksRemaining&&(e.slowTicksRemaining=n)}function va(e,t){if(!e.alive||t<=0)return{actualDamageFp:0,killed:!1,sfxTier:null};let n=e.hpFp,r=xi(yi(n,t)),i=yi(n,r);return e.hpFp=r,e.hpFp<1e4?(e.hpFp=0,e.alive=!1,{actualDamageFp:n,killed:!0,sfxTier:ra(e.monsterId)}):{actualDamageFp:i,killed:!1,sfxTier:null}}function ya(e,t){let n=t.cumulativeDistFp.length-1,r=e.waypointIndex>n?n:e.waypointIndex<0?0:e.waypointIndex;return vi(t.cumulativeDistFp[r],e.segmentProgressFp)}function ba(e,t){if(!e.alive)return{reachedGoal:!1};let n=e.speedFp;e.slowTicksRemaining>0&&(e.slowRatioFp>=1e4?n=0:e.slowRatioFp>0&&(n=Math.max(1,bi(e.speedFp,j-e.slowRatioFp,j))),--e.slowTicksRemaining,e.slowTicksRemaining===0&&(e.slowRatioFp=0));let r=t.segmentLengthsFp.length,i=n;for(;i>0&&e.waypointIndex<r;){let n=t.segmentLengthsFp[e.waypointIndex],r=vi(e.segmentProgressFp,i);n<=0||r>=n?(i=n<=0?i:yi(r,n),e.waypointIndex+=1,e.segmentProgressFp=0):(e.segmentProgressFp=r,i=0)}for(;e.waypointIndex<r&&t.segmentLengthsFp[e.waypointIndex]<=0;)e.waypointIndex+=1,e.segmentProgressFp=0;if(e.waypointIndex>=r){let n=t.pointsFp[t.pointsFp.length-1];return e.waypointIndex=r,e.segmentProgressFp=0,e.xFp=n.xFp,e.yFp=n.yFp,{reachedGoal:!0}}let a=t.pointsFp[e.waypointIndex],o=t.pointsFp[e.waypointIndex+1],s=t.segmentLengthsFp[e.waypointIndex];if(s<=0)e.xFp=o.xFp,e.yFp=o.yFp;else{let t=BigInt(o.xFp-a.xFp),n=BigInt(o.yFp-a.yFp),r=BigInt(e.segmentProgressFp),i=BigInt(s);e.xFp=a.xFp+Number(t*r/i),e.yFp=a.yFp+Number(n*r/i)}return{reachedGoal:!1}}function xa(e,t,n){let r=t.levels[0],i=J(r.needMoney),a=J(r.sellMoneyList[0]);return{entityId:q(e,`tower.entityId`),towerId:t.id,level:1,slotId:n.slotId,x:n.x+n.width/2,y:n.y+n.height/2,attackCooldownTicks:0,targetPriority:`first`,totalSpentFp:i,sellRefundFp:a}}function Sa(e){return{entityId:e.entityId,towerId:e.towerId,level:e.level,slotId:e.slotId,x:e.x,y:e.y,attackCooldownTicks:e.attackCooldownTicks,targetPriority:e.targetPriority,totalSpentFp:e.totalSpentFp,sellRefundFp:e.sellRefundFp,...e.linkedUnitId===void 0?{}:{linkedUnitId:e.linkedUnitId}}}function Ca(e,t){if(typeof e!=`number`||!Number.isFinite(e)||Object.is(e,-0))throw RangeError(`${t} must be a finite non-negative-zero number`);return e}function wa(e){if(typeof e!=`object`||!e||Array.isArray(e))throw RangeError(`tower must be an object`);if(e.level!==1&&e.level!==2&&e.level!==3)throw RangeError(`invalid tower level: ${String(e.level)}`);if(typeof e.targetPriority!=`string`||!We.includes(e.targetPriority))throw RangeError(`invalid tower targetPriority: ${String(e.targetPriority)}`);let t=q(e.entityId,`tower.entityId`),n=q(e.towerId,`tower.towerId`),r=q(e.slotId,`tower.slotId`),i=q(e.attackCooldownTicks,`tower.attackCooldownTicks`),a=q(e.totalSpentFp,`tower.totalSpentFp`),o=q(e.sellRefundFp,`tower.sellRefundFp`);if(t<1||n<1||r<0||i<0||a<0||o<0)throw RangeError(`tower contains out-of-range integer fields`);return{entityId:t,towerId:n,level:e.level,slotId:r,x:Ca(e.x,`tower.x`),y:Ca(e.y,`tower.y`),attackCooldownTicks:i,targetPriority:e.targetPriority,totalSpentFp:a,sellRefundFp:o,...e.linkedUnitId===void 0?{}:{linkedUnitId:q(e.linkedUnitId,`tower.linkedUnitId`)}}}function Ta(e,t){return e.levels[t-1]}function Ea(e){return Math.max(1,Ci(e.attackFreqMs))}function Da(e,t,n,r){let i=BigInt(n)-BigInt(e),a=BigInt(r)-BigInt(t);return i*i+a*a}function Oa(e,t,n,r,i){let a=Y(e,`tower.x`),o=Y(t,`tower.y`),s=BigInt(Y(i,`rangePx`));return Da(a,o,n,r)<=s*s}function ka(e,t,n,r){let i=Y(e.x,`tower.x`),a=Y(e.y,`tower.y`),o=BigInt(Y(t,`rangePx`)),s=o*o,c=null,l=0,u=0n;for(let t of n){if(!na(t))continue;let n=Da(i,a,t.xFp,t.yFp);if(n>s)continue;if(c===null){c=t,u=n,e.targetPriority===`first`||e.targetPriority===`last`?l=ya(t,r):(e.targetPriority===`strongest`||e.targetPriority===`weakest`)&&(l=t.hpFp);continue}let o=!1;switch(e.targetPriority){case`first`:{let e=ya(t,r);(e>l||e===l&&t.entityId<c.entityId)&&(l=e,o=!0);break}case`last`:{let e=ya(t,r);(e<l||e===l&&t.entityId<c.entityId)&&(l=e,o=!0);break}case`strongest`:(t.hpFp>l||t.hpFp===l&&t.entityId<c.entityId)&&(l=t.hpFp,o=!0);break;case`weakest`:(t.hpFp<l||t.hpFp===l&&t.entityId<c.entityId)&&(l=t.hpFp,o=!0);break;case`closest`:(n<u||n===u&&t.entityId<c.entityId)&&(u=n,o=!0)}o&&(c=t)}return c}var Aa=480,ja=70,Ma=35,Na=5500,Pa=3e3,Fa=6e3,Ia=new Set([205,214]);function La(e){return{entityId:e.entityId,sourceTowerEntityId:e.sourceTowerEntityId,sourceTowerId:e.sourceTowerId,targetMonsterEntityId:e.targetMonsterEntityId,xFp:e.xFp,yFp:e.yFp,targetXFp:e.targetXFp,targetYFp:e.targetYFp,speedFp:e.speedFp,damageFp:e.damageFp,splashRadiusPx:e.splashRadiusPx,slowRatioFp:e.slowRatioFp,slowTicks:e.slowTicks,alive:e.alive}}function Ra(e){return{entityId:q(e.entityId,`projectile.entityId`),sourceTowerEntityId:q(e.sourceTowerEntityId,`projectile.sourceTowerEntityId`),sourceTowerId:q(e.sourceTowerId,`projectile.sourceTowerId`),targetMonsterEntityId:e.targetMonsterEntityId===null?null:q(e.targetMonsterEntityId,`projectile.targetMonsterEntityId`),xFp:q(e.xFp,`projectile.xFp`),yFp:q(e.yFp,`projectile.yFp`),targetXFp:q(e.targetXFp,`projectile.targetXFp`),targetYFp:q(e.targetYFp,`projectile.targetYFp`),speedFp:q(e.speedFp,`projectile.speedFp`),damageFp:q(e.damageFp,`projectile.damageFp`),splashRadiusPx:e.splashRadiusPx,slowRatioFp:q(e.slowRatioFp,`projectile.slowRatioFp`),slowTicks:q(e.slowTicks,`projectile.slowTicks`),alive:!!e.alive}}function za(e,t,n,r,i){if(!na(t))return;if(r>0&&i>0){let n=r;if(e.m2Mode){let i=e.repository.getEnemy(t.monsterId);n=(i?i.kind===`boss_small`||i.kind===`boss_big`:t.monsterId>=307)?Math.min(Pa,Math.floor(r/2)):Math.min(Na,r)}_a(t,n,i)}let a=va(t,n);if(a.actualDamageFp>0&&e.events.push({type:`MonsterDamaged`,tick:e.tick,entityId:t.entityId,damageFp:a.actualDamageFp,remainingHpFp:t.hpFp}),a.killed&&a.sfxTier!==null){let n=e.repository.getEnemy(t.monsterId),r=n?n.deadScore:0;e.onMonsterKilled(t.deadMoney,r),e.events.push({type:`MonsterKilled`,tick:e.tick,entityId:t.entityId,monsterId:t.monsterId,deadMoney:t.deadMoney,sfxTier:a.sfxTier})}}function Ba(e,t,n,r,i,a,o){let s=BigInt(n-e),c=BigInt(r-t),l=BigInt(i-e),u=BigInt(a-t),d=s*s+c*c;if(d===0n)return l*l+u*u<=o*o;if(l*s+u*c<0n)return!1;let f=l*c-u*s;return f*f<=o*o*d}function Va(e){for(let t of e.towers){if(t.attackCooldownTicks>0){--t.attackCooldownTicks;continue}let n=e.repository.getTower(t.towerId)??e.repository.getTower(201);if(!n)continue;let r=Ta(n,t.level),i=ta(r.damageMultiplier??1,r.power,e.ruleset.damageCalibrationK),a=e.getSynergyBonus?e.getSynergyBonus(t.towerId):e.synergyBonus,o=J(i),s=a&&a.attackPctFp>0?bi(o,j+a.attackPctFp,j):o,c=r.slowRatio!==void 0&&r.slowRatio>0?r.slowRatio:0,l=c>0&&Ia.has(t.towerId)?Math.max(0,1-c):c,u=l>0?Y(l,`tower.slowRatio`):0,d=a&&a.extraSlowRatioFp>0?e.m2Mode?u+a.extraSlowRatioFp:Math.min(8e3,u+a.extraSlowRatioFp):u,f=r.slowDurationMs!==void 0&&r.slowDurationMs>0?Ci(r.slowDurationMs):0,p=d>0&&f===0?60:f,m=Ea(r),h=a&&a.attackSpeedPctFp>0?e.m2Mode?Math.min(Fa,a.attackSpeedPctFp):a.attackSpeedPctFp:0,g=h>0?Math.max(1,bi(m,j,j+h)):m;if(n.attackKind===`aoe_ring`){let n=[];for(let i of e.monsters)na(i)&&Oa(t.x,t.y,i.xFp,i.yFp,r.rangePx)&&n.push(i);if(n.length===0)continue;for(let t of n)za(e,t,s,d,p);t.attackCooldownTicks=g-1;continue}let _=ka(t,r.rangePx,e.monsters,e.pathGeometry);if(!_)continue;if(n.attackKind===`beam`){za(e,_,s,d,p),t.attackCooldownTicks=g-1;continue}if(n.attackKind===`pierce_line`){let n=Y(t.x,`tower.x`),i=Y(t.y,`tower.y`),a=BigInt(Y(Ma,`pierceWidth`));for(let o of e.monsters)na(o)&&Oa(t.x,t.y,o.xFp,o.yFp,r.rangePx)&&Ba(n,i,_.xFp,_.yFp,o.xFp,o.yFp,a)&&za(e,o,s,d,p);t.attackCooldownTicks=g-1;continue}let v=r.splashRadiusPx??(n.attackKind===`splash_projectile`?ja:0),y=r.bulletSpeed??Aa,b=Math.max(1,bi(Y(y,`bulletSpeed`),1,60)),x=e.allocateEntityId();e.projectiles.push({entityId:x,sourceTowerEntityId:t.entityId,sourceTowerId:t.towerId,targetMonsterEntityId:_.entityId,xFp:Y(t.x,`tower.x`),yFp:Y(t.y,`tower.y`),targetXFp:_.xFp,targetYFp:_.yFp,speedFp:b,damageFp:s,splashRadiusPx:v,slowRatioFp:d,slowTicks:p,alive:!0}),e.events.push({type:`ProjectileFired`,tick:e.tick,entityId:x,sourceTowerEntityId:t.entityId,targetMonsterEntityId:_.entityId}),t.attackCooldownTicks=g-1}}function Ha(e){let t=new Map;for(let n of e.monsters)t.set(n.entityId,n);for(let n of e.projectiles){if(!n.alive)continue;let r=n.targetMonsterEntityId===null?null:t.get(n.targetMonsterEntityId)??null;r&&r.alive&&(n.targetXFp=r.xFp,n.targetYFp=r.yFp);let i=BigInt(n.targetXFp-n.xFp),a=BigInt(n.targetYFp-n.yFp),o=Si(i*i+a*a),s=BigInt(n.speedFp);if(o<=s){if(n.xFp=n.targetXFp,n.yFp=n.targetYFp,n.alive=!1,n.splashRadiusPx>0){let t=BigInt(Y(n.splashRadiusPx,`splashRadiusPx`)),i=t*t;for(let t of e.monsters)na(t)&&(r!==null&&t.entityId===r.entityId||Da(n.xFp,n.yFp,t.xFp,t.yFp)<=i)&&za(e,t,n.damageFp,n.slowRatioFp,n.slowTicks)}else r&&na(r)&&za(e,r,n.damageFp,n.slowRatioFp,n.slowTicks)}else o>0n&&(n.xFp+=Number(i*s/o),n.yFp+=Number(a*s/o))}}function Ua(e){return J(e.levels[0].needMoney)}function Wa(e,t){return t===1?J(e.levels[1].needMoney):t===2?J(e.levels[2].needMoney):null}function Ga(e,t){return J(e.levels[t-1].sellMoneyList[0])}function Ka(e,t){return q(e,`goldFp`)>=q(t,`costFp`)}function qa(e,t){let n=yi(e,t);if(n<0)throw RangeError(`goldFp cannot become negative`);return n}function Ja(e,t){if(q(t,`amountFp`)<0)throw RangeError(`added gold amount cannot be negative`);return vi(e,t)}function Ya(e,t){let n=q(e,`rawDamageHp`);return n<=0?0:t.carrotDamageCapPerLeak===null?n:Math.min(n,t.carrotDamageCapPerLeak)}function Xa(e,t,n){let r=Ya(t,n);return{damageHp:r,remainingCarrotHpFp:xi(yi(e,J(r)))}}function Za(e){return e.carrotHpFp<=0?`defeat`:e.waveActive&&e.waveSpawnedCount>=e.waveTotalSpawns&&e.aliveMonsterCount===0?e.wave>=e.totalWaves?`victory`:`wave_cleared`:`active`}var Qa=4,$a=8,eo=9,to=4,no=7,ro=2,io=4,ao=4,oo=240,so=Y(.4,`slowRatio`),co=3e3,lo={slow:1800,bomb:2700,heal:3600};function uo(e){return e===null?null:{...e}}function fo(e){return{playerLevel:e.playerLevel,xp:e.xp,shopOffers:e.shopOffers.map(uo),shopLocked:e.shopLocked,bench:e.bench.map(e=>({...e})),poolRemaining:{...e.poolRemaining},props:{...e.props},peachCore:{...e.peachCore},synergies:e.synergies.map(e=>({...e}))}}function po(e){let t={};for(let n of e.unitDefs)t[String(n.unitDefId)]=n.poolCopies;return{playerLevel:to,xp:0,shopOffers:[null,null,null,null],shopLocked:!1,bench:[],poolRemaining:t,props:{slow:0,bomb:0,heal:0},peachCore:{count:0,usedCount:0},synergies:[]}}function mo(e,t,n){let r=new Map,i=new Set;for(let n of e){if(n.location!==`board`||i.has(n.unitDefId))continue;i.add(n.unitDefId);let e=t[n.unitDefId]??[],a=new Set;for(let t of e)a.has(t)||(a.add(t),r.set(t,(r.get(t)??0)+1))}return n.synergies.map(e=>{let t=r.get(e.synergyId)??0,n=[...e.thresholds].sort((e,t)=>e.threshold-t.threshold),i=null;for(let e=0;e<n.length;e+=1)t>=n[e].threshold&&(i=e);return{synergyId:e.synergyId,activeUnits:t,activeTierIndex:i}})}function ho(e,t,n){return n.peachCoreDropWaves.includes(t)?{...e,peachCore:{count:e.peachCore.count+1,usedCount:e.peachCore.usedCount}}:e}function go(e){return e===`BuyUnit`||e===`SellUnit`||e===`Reroll`||e===`BuyXP`||e===`Place`||e===`Merge`||e===`UseProp`}function Z(e,t,n){return{ok:!1,tick:n.tick,seq:n.seq,code:e,message:t}}function _o(e){return e===1?1:e===2?3:9}var vo=class{state;goldFp;carrotHpFp;carrotMaxHpFp;config;shopRng;defById;tagsById;nextUnitId=1;runtime=null;cooldownUntilTick={slow:0,bomb:0,heal:0};constructor(e){this.config=e.config,this.state=po(e.config),this.goldFp=q(e.goldFp,`goldFp`),this.carrotHpFp=q(e.carrotHpFp,`carrotHpFp`),this.carrotMaxHpFp=q(e.carrotMaxHpFp,`carrotMaxHpFp`),this.defById=new Map(e.config.unitDefs.map(e=>[e.unitDefId,e]));let t={};for(let n of e.config.unitDefs)t[n.unitDefId]=n.synergyTags;this.tagsById=t,this.shopRng=Ai.fromSeed(e.levelSeed,e.runSeed,0x53484f50)}getState(){return fo(this.state)}getGoldFp(){return this.goldFp}getPropCooldownUntilTick(){return{slow:this.cooldownUntilTick.slow??0,bomb:this.cooldownUntilTick.bomb??0,heal:this.cooldownUntilTick.heal??0}}setGoldFp(e){this.goldFp=q(e,`goldFp`)}setCarrotHpFp(e){this.carrotHpFp=q(e,`carrotHpFp`)}getShopRngState(){return this.shopRng.getState()}restoreState(e,t,n,r,i){this.state=fo(e),this.goldFp=q(t,`goldFp`),this.carrotHpFp=q(n,`carrotHpFp`);let a=0;for(let e of this.state.bench)e.instanceId>a&&(a=e.instanceId);this.nextUnitId=a+1,r!==void 0&&(this.shopRng=Ai.fromState(r)),this.cooldownUntilTick.slow=q(i?.slow??0,`cooldownUntilTick.slow`),this.cooldownUntilTick.bomb=q(i?.bomb??0,`cooldownUntilTick.bomb`),this.cooldownUntilTick.heal=q(i?.heal??0,`cooldownUntilTick.heal`)}getSnapshot(){return{autochess:this.getState(),goldFp:this.goldFp,carrotHpFp:this.carrotHpFp}}applyCommand(e){if(!go(e.type))return Z(`ERR_CMD_INVALID`,`unsupported M2 command "${e.type}"`,e);switch(e.type){case`BuyUnit`:return this.buyUnit(e);case`SellUnit`:return this.sellUnit(e);case`Reroll`:return this.reroll(e);case`BuyXP`:return this.buyXp(e);case`Place`:return this.place(e);case`Merge`:return this.merge(e);case`UseProp`:return this.useProp(e);default:return Z(`ERR_CMD_INVALID`,`unsupported command`,e)}}buyUnit(e){let t=this.defById.get(e.unitDefId);if(!t)return Z(`ERR_CMD_INVALID`,`unknown unitDefId ${String(e.unitDefId)}`,e);let n=q(e.costFp,`costFp`);if(this.goldFp<n)return Z(`ERR_INSUFFICIENT_GOLD`,`insufficient gold`,e);let r=String(t.unitDefId),i=this.state.poolRemaining[r]??0;if(i<=0)return Z(`ERR_POOL_EXHAUSTED`,`unit pool exhausted`,e);if(e.slotIndex!==void 0&&(!Number.isSafeInteger(e.slotIndex)||e.slotIndex<0||e.slotIndex>=this.state.shopOffers.length||this.state.shopOffers[e.slotIndex]===null))return Z(`ERR_CMD_INVALID`,`shop slot is already empty`,e);if(this.state.bench.filter(e=>e.location===`bench`).length>=$a&&this.state.bench.filter(e=>e.location===`bench`&&e.unitDefId===t.unitDefId&&e.star===1).length<2)return Z(`ERR_BENCH_FULL`,`bench is full (max 8)`,e);let a=[...this.state.bench,{instanceId:this.nextUnitId,unitDefId:t.unitDefId,star:1,location:`bench`,slotIndex:null}];this.nextUnitId+=1,this.goldFp-=n;let o=e.slotIndex===void 0?this.state.shopOffers:this.state.shopOffers.map((t,n)=>n===e.slotIndex?null:t),s={...this.state.poolRemaining,[r]:i-1},c=e.slotIndex!==void 0&&o.every(e=>e===null);return this.state={...this.state,shopLocked:!c&&this.state.shopLocked,shopOffers:o,bench:a,poolRemaining:s},c&&(this.state={...this.state,shopOffers:this.drawShopOffers()}),{ok:!0,tick:e.tick,seq:e.seq}}sellUnit(e){let t=this.state.bench.find(t=>t.instanceId===e.unitId);if(!t)return Z(`ERR_UNIT_NOT_FOUND`,`unit ${String(e.unitId)} not found`,e);let n=this.defById.get(t.unitDefId);if(!n)return Z(`ERR_UNIT_NOT_FOUND`,`unit definition missing`,e);let r=String(n.unitDefId),i=_o(t.star),a=Math.floor(n.cost*i/2);this.goldFp=vi(this.goldFp,J(a));let o=this.state.bench.filter(t=>t.instanceId!==e.unitId),s=n.poolCopies,c=Math.min(s,(this.state.poolRemaining[r]??0)+i);return this.state={...this.state,bench:o,poolRemaining:{...this.state.poolRemaining,[r]:c},synergies:mo(o,this.tagsById,this.config)},{ok:!0,tick:e.tick,seq:e.seq}}drawShopOffers(){let e=this.state.playerLevel,t=this.config.shopOddsByLevel[e]??this.config.shopOddsByLevel[no],n=[1,2,3],r=new Map;for(let e of this.config.unitDefs)r.set(e.tier,(r.get(e.tier)??0)+(this.state.poolRemaining[String(e.unitDefId)]??0));let i=[],a=n.reduce((e,n,r)=>e+(t[r]??0),0),o=a>0?a:100;for(let e=0;e<Qa;e+=1){let r=this.shopRng.nextInt(o),a=0,s=n[n.length-1];for(let e=0;e<n.length;e+=1)if(a+=t[e]??0,r<a){s=n[e];break}let c=this.config.unitDefs.filter(e=>e.tier===s&&(this.state.poolRemaining[String(e.unitDefId)]??0)>0);if(c.length===0){i.push(null);continue}let l=c[this.shopRng.nextInt(c.length)];i.push({slotIndex:e,unitDefId:l.unitDefId,tier:l.tier,costGold:l.cost})}return i}reroll(e){let t=this.config.rerollCostGold??ro,n=e.costFp===void 0?J(t):q(e.costFp,`costFp`);return n===0&&this.state.shopLocked?{ok:!0,tick:e.tick,seq:e.seq}:this.goldFp<n?Z(`ERR_INSUFFICIENT_GOLD`,`insufficient gold to reroll`,e):(this.goldFp-=n,this.state={...this.state,shopLocked:!1,shopOffers:this.drawShopOffers()},{ok:!0,tick:e.tick,seq:e.seq})}toggleShopLock(){let e=!this.state.shopLocked;return this.state={...this.state,shopLocked:e},e}buyXp(e){if(this.state.playerLevel>=no)return Z(`ERR_MAX_LEVEL`,`already at max level`,e);let t=e.costFp===void 0?J(this.config.buyXpCostGold??io):q(e.costFp,`costFp`);if(this.goldFp<t)return Z(`ERR_INSUFFICIENT_GOLD`,`insufficient gold to buy XP`,e);let n=e.xpGain??this.config.buyXpGain??ao,r=this.state.xp+n,i=this.state.playerLevel;for(let e=i+1;e<=no;e+=1){let t=this.config.xpTable[e];t!==void 0&&r>=t&&(i=e)}return this.goldFp-=t,this.state={...this.state,xp:r,playerLevel:i},{ok:!0,tick:e.tick,seq:e.seq}}place(e){let t=this.state.bench.findIndex(t=>t.instanceId===e.unitId);if(t===-1)return Z(`ERR_UNIT_NOT_FOUND`,`unit ${String(e.unitId)} not found`,e);if(!Number.isSafeInteger(e.slotIndex)||e.slotIndex<0||e.slotIndex>=eo)return Z(`ERR_SLOT_INVALID`,`board slot ${String(e.slotIndex)} is invalid`,e);if(this.state.bench.some(t=>t.location===`board`&&t.slotIndex===e.slotIndex))return Z(`ERR_SLOT_OCCUPIED`,`board slot ${String(e.slotIndex)} is occupied`,e);let n=this.state.bench.map((n,r)=>r===t?{...n,location:`board`,slotIndex:e.slotIndex}:{...n});return this.state={...this.state,bench:n,synergies:mo(n,this.tagsById,this.config)},{ok:!0,tick:e.tick,seq:e.seq}}merge(e){let t=e.unitIds;if(!Array.isArray(t)||t.length!==3)return Z(`ERR_MERGE_INVALID`,`merge requires exactly 3 unitIds`,e);if(new Set(t).size!==3)return Z(`ERR_MERGE_INVALID`,`merge unitIds must be distinct`,e);let n=t.map(e=>this.state.bench.find(t=>t.instanceId===e));if(n.some(e=>e===void 0))return Z(`ERR_MERGE_INVALID`,`merge references missing/consumed unit`,e);let r=n;if(r.some(e=>e.unitDefId!==r[0].unitDefId||e.star!==r[0].star))return Z(`ERR_MERGE_INVALID`,`merge units must share defId and star`,e);if(r[0].star>=3)return Z(`ERR_MERGE_INVALID`,`3-star units cannot merge`,e);let i=r[0].star+1,a=new Set(t),o=this.state.bench.filter(e=>!a.has(e.instanceId)).map(e=>({...e}));o.push({instanceId:t[0],unitDefId:r[0].unitDefId,star:i,location:`bench`,slotIndex:null});let s=String(r[0].unitDefId),c=_o(i)-3*_o(r[0].star);return this.state={...this.state,bench:o,poolRemaining:{...this.state.poolRemaining,[s]:(this.state.poolRemaining[s]??0)+c},synergies:mo(o,this.tagsById,this.config)},{ok:!0,tick:e.tick,seq:e.seq}}mergeWithPeachCores(e,t){if(this.state.peachCore.count<=0)return{ok:!1,tick:0,seq:0,code:`ERR_PEACH_CORE_EMPTY`,message:`no peach core`};let n=e.map(e=>this.state.bench.find(t=>t.instanceId===e));if(n.some(e=>e===void 0)||new Set(e).size!==e.length)return{ok:!1,tick:0,seq:0,code:`ERR_MERGE_INVALID`,message:`invalid merge ids`};let r=n;if(r.some(e=>e.unitDefId!==r[0].unitDefId||e.star!==r[0].star))return{ok:!1,tick:0,seq:0,code:`ERR_MERGE_INVALID`,message:`def/star mismatch`};let i=String(r[0].unitDefId),a=new Set(e),o=this.state.bench.filter(e=>!a.has(e.instanceId)).map(e=>({...e}));o.push({instanceId:e[0],unitDefId:r[0].unitDefId,star:t,location:`bench`,slotIndex:null});let s=_o(t)-e.length;return this.state={...this.state,bench:o,poolRemaining:{...this.state.poolRemaining,[i]:(this.state.poolRemaining[i]??0)+s},peachCore:{count:this.state.peachCore.count-1,usedCount:this.state.peachCore.usedCount+1}},{ok:!0,tick:0,seq:0}}mergeBoardUnitWithBench(e,t){let n=this.state.bench.find(t=>t.instanceId===e&&t.location===`board`);if(!n)return{ok:!1,code:`ERR_UNIT_NOT_FOUND`,message:`未找到已上阵的棋子`};if(n.star>=3)return{ok:!1,code:`ERR_MERGE_INVALID`,message:`该棋子已达最高 3★`};let[r,i]=t;if(r===i)return{ok:!1,code:`ERR_MERGE_INVALID`,message:`需要 2 个不同的备战席同星棋子`};let a=this.state.bench.find(e=>e.instanceId===r&&e.location===`bench`),o=this.state.bench.find(e=>e.instanceId===i&&e.location===`bench`);if(!a||!o||a.unitDefId!==n.unitDefId||o.unitDefId!==n.unitDefId||a.star!==n.star||o.star!==n.star)return{ok:!1,code:`ERR_MERGE_INVALID`,message:`需要备战席有 2 个 ${n.star}★ 同名棋子才能升星`};let s=n.star+1,c=new Set([r,i]),l=this.state.bench.filter(e=>!c.has(e.instanceId)).map(t=>t.instanceId===e?{...t,star:s}:{...t});return this.state={...this.state,bench:l,synergies:mo(l,this.tagsById,this.config)},{ok:!0,nextStar:s,newSellRefundFp:this.getUnitSellRefundFp(e)}}transformTaotaoToStarUp(e,t){if(t>=3)return{ok:!1,tick:0,seq:0,code:`ERR_MERGE_INVALID`,message:`3★棋子已满星，无法继续升星`};let n=this.state.bench.filter(n=>n.location===`bench`&&n.unitDefId===e&&n.star===t);if(n.length<2)return{ok:!1,tick:0,seq:0,code:`ERR_MERGE_INVALID`,message:`需要至少 2 个 ${t}★ 同类棋子才能用 ${t}★ 桃桃变形升星`};let r=[n[0].instanceId,n[1].instanceId],i=t+1,a=new Set(r),o=this.state.bench.filter(e=>!a.has(e.instanceId)).map(e=>({...e}));return o.push({instanceId:r[0],unitDefId:e,star:i,location:`bench`,slotIndex:null}),this.state={...this.state,bench:o,synergies:mo(o,this.tagsById,this.config)},{ok:!0,tick:0,seq:0}}useProp(e){let t=e.propId;if(t!==`slow`&&t!==`bomb`&&t!==`heal`)return Z(`ERR_CMD_INVALID`,`invalid propId ${String(t)}`,e);let n=this.cooldownUntilTick[t]??0;if(e.tick<n)return Z(`ERR_PROP_COOLDOWN`,`prop ${t} on cooldown until tick ${n}`,e);if(this.state.props[t]<=0)return Z(`ERR_PROP_EMPTY`,`prop ${t} stock is zero`,e);let r=this.runtime;if(t!==`heal`&&(!r||r.monsters.length===0))return Z(`ERR_PROP_EMPTY`,`no live target for prop`,e);let i={...this.state.props,[t]:this.state.props[t]-1};if(r){let e=r.monsters.map(e=>{if(!e.alive)return{...e};let n=e.monsterId>=307;if(t===`slow`){let t={...e};return _a(t,n?Math.min(co,Math.floor(so/2)):so,oo),t}if(t===`bomb`){let t={...e},r=Math.floor(t.maxHpFp/4),i=J(this.config.propConfig.bomb)+r,a=Math.floor(t.maxHpFp*15/100);return va(t,n?Math.min(i,a):i),t}return{...e}}),n=J(this.config.propConfig.heal),i=t===`heal`?Math.min(this.carrotMaxHpFp,this.carrotHpFp+n):this.carrotHpFp;this.runtime={...r,monsters:e,carrotHpFp:i},this.carrotHpFp=i}else t===`heal`&&(this.carrotHpFp=Math.min(this.carrotMaxHpFp,this.carrotHpFp+J(this.config.propConfig.heal)));return this.cooldownUntilTick[t]=e.tick+lo[t],this.state={...this.state,props:i},{ok:!0,tick:e.tick,seq:e.seq}}setRuntime(e){this.runtime=e,e&&(this.carrotHpFp=e.carrotHpFp)}getRuntime(){return this.runtime}getUnitSellRefundFp(e){let t=this.state.bench.find(t=>t.instanceId===e);if(!t)return 0;let n=this.defById.get(t.unitDefId);if(!n)return 0;let r=_o(t.star);return J(Math.floor(n.cost*r/2))}getUnitTags(e){return this.tagsById[e]??[]}getSynergyConfigs(){return this.config.synergies}grantProps(e){this.state={...this.state,props:{slow:this.state.props.slow+(e.slow??0),bomb:this.state.props.bomb+(e.bomb??0),heal:this.state.props.heal+(e.heal??0)}}}awardWaveRewards(e){this.state=ho(this.state,e,this.config)}},yo=class{tracks=new Map;tileWidth;tileHeight;constructor(e){this.tileWidth=e.grid.tileWidth,this.tileHeight=e.grid.tileHeight;for(let t of e.slideTracks??[]){let e=Math.max(0,t.cells.findIndex(e=>e.col===t.initialSliderCell.col&&e.row===t.initialSliderCell.row));this.tracks.set(t.trackId,{trackId:t.trackId,cells:t.cells,sliderCellIndex:e,towerEntityId:null})}}getTrack(e){return this.tracks.get(e)}getAllTracks(){return[...this.tracks.values()].map(e=>({trackId:e.trackId,cells:e.cells.map(e=>({col:e.col,row:e.row})),sliderCellIndex:e.sliderCellIndex,towerEntityId:e.towerEntityId}))}attachTower(e,t){let n=this.tracks.get(e);return!n||n.towerEntityId!==null?!1:(n.towerEntityId=t,!0)}detachTower(e){let t=this.tracks.get(e);return!t||t.towerEntityId===null?!1:(t.towerEntityId=null,!0)}detachTowerByEntityId(e){for(let t of this.tracks.values())if(t.towerEntityId===e)return t.towerEntityId=null,!0;return!1}moveSlider(e,t,n){let r=this.tracks.get(e);if(!r)return{ok:!1,code:`ERR_TRACK_NOT_FOUND`};if(!Number.isInteger(t)||t<0||t>=r.cells.length)return{ok:!1,code:`ERR_TRACK_INDEX_OUT_OF_RANGE`};let i=r.cells[t];for(let t of this.tracks.values()){if(t.trackId===e)continue;let n=t.cells[t.sliderCellIndex];if(n&&n.col===i.col&&n.row===i.row)return{ok:!1,code:`ERR_TRACK_SLIDER_COLLISION`}}r.sliderCellIndex=t;let a=i.col*this.tileWidth+this.tileWidth/2,o=i.row*this.tileHeight+this.tileHeight/2;if(r.towerEntityId!==null){let e=n.find(e=>e.entityId===r.towerEntityId);e&&(e.x=a,e.y=o)}return{ok:!0,x:a,y:o}}},bo=new Set(rt),xo=new Set([`prep`,`wave_active`,`between_waves`,`victory`,`defeat`]),So=/^[0-9a-f]{64}$/;function Co(e){return{...e,overrideOpenTurretIds:e.overrideOpenTurretIds===null?null:[...e.overrideOpenTurretIds],provenance:{grade:e.provenance.grade,evidenceIds:[...e.provenance.evidenceIds],...e.provenance.bindingStatus===void 0?{}:{bindingStatus:e.provenance.bindingStatus},...e.provenance.unknownIds===void 0?{}:{unknownIds:[...e.provenance.unknownIds]},...e.provenance.note===void 0?{}:{note:e.provenance.note}}}}function wo(e){let t=new Map;for(let[n,r]of e.slotsById.entries())t.set(n,{...r,cells:r.cells.map(e=>({...e}))});return{stage:{...e.stage,openTurretIds:[...e.stage.openTurretIds],ratioTurretIds:[...e.stage.ratioTurretIds],waves:e.stage.waves.map(e=>({...e,groups:e.groups.map(e=>({...e,entries:e.entries.map(e=>({...e}))}))})),provenance:{grade:e.stage.provenance.grade,evidenceIds:[...e.stage.provenance.evidenceIds],...e.stage.provenance.bindingStatus===void 0?{}:{bindingStatus:e.stage.provenance.bindingStatus},...e.stage.provenance.unknownIds===void 0?{}:{unknownIds:[...e.stage.provenance.unknownIds]},...e.stage.provenance.note===void 0?{}:{note:e.stage.provenance.note}}},map:{...e.map,grid:{...e.map.grid},waypoints:e.map.waypoints.map(e=>({...e,...e.properties?{properties:{...e.properties}}:{}})),lpobSlots:e.map.lpobSlots.map(e=>({...e,cells:e.cells.map(e=>({...e}))})),obstacles:e.map.obstacles.map(e=>({...e,cells:e.cells.map(e=>({...e}))})),...e.map.properties?{properties:{...e.map.properties}}:{}},ruleset:Co(e.ruleset),pathGeometriesByIndex:new Map(e.pathGeometriesByIndex),buildSpaceGrid:e.buildSpaceGrid,pathGeometry:{waypoints:e.pathGeometry.waypoints.map(e=>({...e,...e.properties?{properties:{...e.properties}}:{}})),pointsFp:e.pathGeometry.pointsFp.map(e=>({...e})),segmentLengthsFp:[...e.pathGeometry.segmentLengthsFp],cumulativeDistFp:[...e.pathGeometry.cumulativeDistFp],totalLengthFp:e.pathGeometry.totalLengthFp},cellGrid:e.cellGrid.map(e=>[...e]),slotsById:t,buildableSlotIds:new Set(e.buildableSlotIds),avgTurretRatio:e.avgTurretRatio}}function To(e){return e.type===`Merge`?{...e,unitIds:[e.unitIds[0],e.unitIds[1],e.unitIds[2]]}:{...e}}function Eo(e){let t={datasetVersion:e.datasetVersion,stageId:e.stageId,rulesetId:e.rulesetId,tick:e.tick,phase:e.phase,speedMultiplier:e.speedMultiplier,wave:e.wave,waveActive:e.waveActive,goldFp:e.goldFp,carrotHpFp:e.carrotHpFp,carrotMaxHpFp:e.carrotMaxHpFp,killCount:e.killCount,leakCount:e.leakCount,score:e.score,nextEntityId:e.nextEntityId,towers:e.towers.map(e=>Sa(e)),monsters:e.monsters.map(e=>ha(e)),projectiles:e.projectiles.map(e=>La(e)),rngStates:{shop:[...e.rng.shop],combat:[...e.rng.combat]}};return e.autochess!==void 0&&(t.autochess=fo(e.autochess)),e.slideTracks!==void 0&&(t.slideTracks=e.slideTracks),Vi(Wi(t))}var Do=class e{repository;datasetVersion;loadedStage;ruleset;waveSchedules;tick;levelSeed;runSeed;phase;speedMultiplier;wave;totalWaves;waveActive;waveStartTick;waveSpawnedCount;goldFp;carrotHpFp;carrotMaxHpFp;killCount;leakCount;score;nextEntityId;towers;monsters;projectiles;pendingCommands;checkpoints;rngStreams;m2Engine;deployedUnitByTowerId=new Map;m2Config;lastAwardedWave=0;slideTrackManager;get rng(){return this.rngStreams}constructor(e){this.repository=e.repository,this.datasetVersion=e.repository.datasetVersion;let t=e.rulesetId??`original`;this.loadedStage=ua(e.repository,e.stageId,t),this.ruleset=this.loadedStage.ruleset,this.m2Config=e.m2Config??null,this.waveSchedules=fa(this.loadedStage,e.repository,{mode:this.m2Config===null?`classic`:`autochess`}),this.levelSeed=q(e.levelSeed,`levelSeed`),this.runSeed=q(e.runSeed,`runSeed`),this.tick=0,this.phase=`prep`,this.speedMultiplier=this.ruleset.defaultSpeedMultiplier,this.wave=0,this.totalWaves=this.loadedStage.stage.waves.length,this.waveActive=!1,this.waveStartTick=0,this.waveSpawnedCount=0;let n=this.m2Config!==null&&this.loadedStage.stage.autochessInitMoney!==void 0?this.loadedStage.stage.autochessInitMoney:this.loadedStage.stage.initMoney;if(this.goldFp=J(n),this.carrotMaxHpFp=J(this.ruleset.carrotMaxHp),this.carrotHpFp=this.carrotMaxHpFp,this.killCount=0,this.leakCount=0,this.score=0,this.nextEntityId=1,this.towers=[],this.monsters=[],this.projectiles=[],this.pendingCommands=[],this.checkpoints=[],this.rngStreams=ji.fromSeeds(this.levelSeed,this.runSeed),this.m2Engine=this.m2Config===null?null:new vo({levelSeed:this.levelSeed,runSeed:this.runSeed,config:this.m2Config,goldFp:this.goldFp,carrotHpFp:this.carrotHpFp,carrotMaxHpFp:this.carrotMaxHpFp}),this.slideTrackManager=this.loadedStage.map.slideTracks&&this.loadedStage.map.slideTracks.length>0?new yo(this.loadedStage.map):null,this.loadedStage.map.presetTowers&&this.loadedStage.map.presetTowers.length>0)for(let e of this.loadedStage.map.presetTowers){let t=[...this.loadedStage.slotsById.values()].find(t=>this.loadedStage.buildableSlotIds.has(t.slotId)&&t.cells.some(t=>t.col===e.cell.col&&t.row===e.cell.row)),n=this.repository.getTower(e.towerId);if(!t||!n||this.towers.some(e=>e.slotId===t.slotId))continue;let r=this.nextEntityId;this.nextEntityId+=1;let i=xa(r,n,t);i.totalSpentFp=0,i.sellRefundFp=this.m2Config===null?Ga(n,1):0,this.towers.push(i),this.loadedStage.buildSpaceGrid.placeTowerAt(e.cell.col,e.cell.row,r)}this.syncM2Runtime()}syncM2Runtime(){this.m2Engine&&this.m2Engine.setRuntime({monsters:this.monsters.map(e=>({entityId:e.entityId,monsterId:e.monsterId,hpFp:e.hpFp,maxHpFp:e.maxHpFp,alive:e.alive,slowTicksRemaining:e.slowTicksRemaining,slowRatioFp:e.slowRatioFp})),carrotHpFp:this.carrotHpFp,carrotMaxHpFp:this.carrotMaxHpFp})}applyM2Runtime(e){let t=this.m2Engine?.getRuntime();if(!t)return;let n=!1;for(let r of t.monsters){let t=this.monsters.find(e=>e.entityId===r.entityId);if(!t)continue;let i=t.alive;if(t.hpFp=r.hpFp,t.alive=r.alive,t.slowTicksRemaining=r.slowTicksRemaining,t.slowRatioFp=r.slowRatioFp,i&&!t.alive){let r=this.repository.getEnemy(t.monsterId),i=r?r.deadScore:0;this.killCount+=1,this.goldFp=Ja(this.goldFp,J(t.deadMoney)),this.score=vi(this.score,i),n=!0,e&&e.push({type:`MonsterKilled`,tick:this.tick,entityId:t.entityId,monsterId:t.monsterId,deadMoney:t.deadMoney,sfxTier:ra(t.monsterId)})}}n&&this.m2Engine&&this.m2Engine.setGoldFp(this.goldFp),this.carrotHpFp=t.carrotHpFp}computeM2SynergyBonusForTower(e){if(!this.m2Engine)return;let t=this.m2Engine.getState().synergies;if(t.length===0)return;let n=this.m2Engine.getUnitTags(e),r=this.m2Engine.getSynergyConfigs(),i=0,a=0,o=0;for(let e of t){if(e.activeTierIndex===null)continue;let t=r.find(t=>t.synergyId===e.synergyId);if(!t)continue;let s=[...t.thresholds].sort((e,t)=>e.threshold-t.threshold)[e.activeTierIndex],c=s?t.bonuses?.[s.bonusId]:void 0;c&&(c.globalAttackPct&&(i+=Math.round(c.globalAttackPct*j)),n.includes(e.synergyId)&&(c.attackPct&&(i+=Math.round(c.attackPct*j)),c.attackSpeedPct&&(a+=Math.round(c.attackSpeedPct*j)),c.slowPct&&(o+=Math.round(c.slowPct*j))))}if(i!==0||a!==0||o!==0)return{attackPctFp:i,attackSpeedPctFp:a,extraSlowRatioFp:o}}addBonusGold(e){!Number.isFinite(e)||e<=0||(this.goldFp=Ja(this.goldFp,J(Math.round(e))),this.m2Engine&&this.m2Engine.setGoldFp(this.goldFp))}unlockBuildSlotNear(e,t){let n=this.loadedStage.buildableSlotIds;for(let r of this.loadedStage.slotsById.values()){if(!n.has(r.slotId))continue;let i=r.x+r.width/2,a=r.y+r.height/2;if(Math.hypot(i-e,a-t)<=25)return r.slotId}let r=null;for(let i of this.loadedStage.slotsById.values()){if(n.has(i.slotId)||i.width>80||i.height>80||i.cells.some(e=>this.loadedStage.cellGrid[e.row]?.[e.col]===`PATH`))continue;let a=i.x+i.width/2,o=i.y+i.height/2,s=Math.hypot(a-e,o-t);s<=90&&(r===null||s<r.dist)&&(r={slotId:i.slotId,dist:s})}if(r)return n.add(r.slotId),r.slotId;let i=this.loadedStage.slotsById,a=900+i.size,o=this.loadedStage.map.grid.tileWidth||70,s=Math.max(0,Math.floor(e/o)),c=Math.max(0,Math.floor(t/o));return i.set(a,{slotId:a,name:`ClearedObSlot_${a}`,lpobType:1,lpFrameName:`Theme1_LP1.png`,x:s*o,y:c*o,width:o,height:o,cells:[{col:s,row:c}]}),this.loadedStage.buildSpaceGrid.unlockCell(s,c),n.add(a),a}unlockBuildSlotsFromCells(e,t=this.loadedStage.map.grid.tileWidth||70){let n=this.loadedStage.buildableSlotIds,r=this.loadedStage.slotsById,{cols:i,rows:a}=this.loadedStage.map.grid,o=new Set,s=[];for(let c of e){let{col:e,row:l}=c;if(!Number.isInteger(e)||!Number.isInteger(l)||e<0||e>=i||l<0||l>=a)continue;let u=`${e},${l}`;if(o.has(u))continue;o.add(u);let d=this.loadedStage.cellGrid[l]?.[e],f=this.loadedStage.buildSpaceGrid.getCell(e,l)?.kind;if(d===`PATH`||d===`SLIDE_TRACK`||f===`SLIDE_TRACK`)continue;let p=e*t,m=l*t,h=p+t/2,g=m+t/2,_=null;for(let t of r.values()){if(t.width>80||t.height>80)continue;let n=t.cells.some(t=>t.col===e&&t.row===l),r=Math.hypot(t.x+t.width/2-h,t.y+t.height/2-g)<=10;if(n||r){_=t.slotId;break}}if(_!==null){if(!n.has(_)){let e=r.get(_);e&&!e.cells.some(e=>{let t=this.loadedStage.cellGrid[e.row]?.[e.col],n=this.loadedStage.buildSpaceGrid.getCell(e.col,e.row)?.kind;return t===`PATH`||t===`SLIDE_TRACK`||n===`SLIDE_TRACK`})&&(n.add(_),s.push(_))}continue}let v=900+r.size;for(;r.has(v);)v+=1;r.set(v,{slotId:v,name:`ClearedObSlot_${v}`,lpobType:1,lpFrameName:`Theme1_LP1.png`,x:p,y:m,width:t,height:t,cells:[{col:e,row:l}]}),n.add(v),s.push(v)}return s}spawnHiddenTowerAtCell(e,t){let n=this.repository.getTower(t);if(!n)return{ok:!1,message:`unknown towerId ${String(t)}`};let r=this.loadedStage.cellGrid[e.row]?.[e.col],i=this.loadedStage.buildSpaceGrid.getCell(e.col,e.row)?.kind;if(r===`PATH`||r===`SLIDE_TRACK`||i===`SLIDE_TRACK`)return{ok:!1,message:`cannot spawn hidden tower on ${i===`SLIDE_TRACK`?`SLIDE_TRACK`:String(r)} cell (${String(e.col)},${String(e.row)})`};let a=this.loadedStage.map.grid.tileWidth||70;this.loadedStage.buildSpaceGrid.unlockCell(e.col,e.row),this.unlockBuildSlotsFromCells([e],a);let o=[...this.loadedStage.slotsById.values()].find(t=>this.loadedStage.buildableSlotIds.has(t.slotId)&&t.cells.some(t=>t.col===e.col&&t.row===e.row));if(!o)return{ok:!1,message:`no buildable slot at (${String(e.col)},${String(e.row)})`};if(this.towers.some(e=>e.slotId===o.slotId))return{ok:!1,message:`slot ${String(o.slotId)} is already occupied`};let s=this.nextEntityId;if(!this.loadedStage.buildSpaceGrid.placeTowerAt(e.col,e.row,s))return{ok:!1,message:`cell (${String(e.col)},${String(e.row)}) is not buildable in grid`};this.nextEntityId+=1;let c=xa(s,n,o);return c.totalSpentFp=0,c.sellRefundFp=this.m2Config===null?Ga(n,1):0,this.towers.push(c),{ok:!0,towerEntityId:s,slotId:o.slotId}}static fromSnapshot(t,n){if(t.datasetVersion!==n.datasetVersion)throw RangeError(`snapshot datasetVersion "${String(t.datasetVersion)}" does not match repository "${n.datasetVersion}"`);if(typeof t.phase!=`string`||!xo.has(t.phase))throw RangeError(`invalid snapshot phase: ${String(t.phase)}`);if(t.speedMultiplier!==1&&t.speedMultiplier!==2&&t.speedMultiplier!==3)throw RangeError(`invalid speedMultiplier: ${String(t.speedMultiplier)}`);if(!Array.isArray(t.towers)||!Array.isArray(t.monsters)||!Array.isArray(t.projectiles)||!Array.isArray(t.pendingCommands)||!Array.isArray(t.checkpoints))throw RangeError(`snapshot collections must be arrays`);let r=t.autochess===void 0?void 0:t.m2Config,i=new e({repository:n,stageId:t.stageId,rulesetId:t.rulesetId,levelSeed:t.levelSeed,runSeed:t.runSeed,...r===void 0?{}:{m2Config:r}});i.tick=q(t.tick,`snapshot.tick`),i.phase=t.phase,i.speedMultiplier=t.speedMultiplier,i.wave=q(t.wave,`snapshot.wave`);let a=q(t.totalWaves,`snapshot.totalWaves`);if(a!==i.waveSchedules.length)throw RangeError(`snapshot totalWaves (${String(a)}) does not match stage wave count (${String(i.waveSchedules.length)})`);if(i.wave>i.waveSchedules.length)throw RangeError(`snapshot wave (${String(i.wave)}) exceeds totalWaves (${String(i.waveSchedules.length)})`);if(i.waveActive=!!t.waveActive,i.goldFp=q(t.goldFp,`snapshot.goldFp`),i.carrotHpFp=q(t.carrotHpFp,`snapshot.carrotHpFp`),i.carrotMaxHpFp=q(t.carrotMaxHpFp,`snapshot.carrotMaxHpFp`),i.killCount=q(t.killCount,`snapshot.killCount`),i.leakCount=q(t.leakCount,`snapshot.leakCount`),i.score=q(t.score,`snapshot.score`),i.nextEntityId=q(t.nextEntityId,`snapshot.nextEntityId`),i.tick<0||i.wave<0||i.goldFp<0||i.carrotHpFp<0||i.carrotMaxHpFp<=0||i.carrotHpFp>i.carrotMaxHpFp||i.killCount<0||i.leakCount<0||i.score<0||i.nextEntityId<1)throw RangeError(`snapshot contains out-of-range fields`);for(let e of i.loadedStage.map.presetTowers??[])i.loadedStage.buildSpaceGrid.removeTowerAt(e.cell.col,e.cell.row);let o=new Set;if(i.towers=t.towers.map(e=>{let t=wa(e),r=i.loadedStage.slotsById.get(t.slotId);if(!r&&t.slotId>=900){let e=i.loadedStage.map.grid.tileWidth||70,n={slotId:t.slotId,name:`ClearedObSlot_${t.slotId}`,lpobType:1,lpFrameName:`Theme1_LP1.png`,x:Math.round(t.x-e/2),y:Math.round(t.y-e/2),width:e,height:e,cells:[{col:Math.max(0,Math.floor(t.x/e)),row:Math.max(0,Math.floor(t.y/e))}]};i.loadedStage.slotsById.set(t.slotId,n),i.loadedStage.buildableSlotIds.add(t.slotId),r=n}if(!r)throw RangeError(`snapshot tower ${String(t.entityId)} references unknown slotId ${String(t.slotId)}`);if(o.has(t.slotId))throw RangeError(`snapshot contains duplicate tower on slotId ${String(t.slotId)}`);o.add(t.slotId),t.x===0&&t.y===0&&(t.x=r.x+r.width/2,t.y=r.y+r.height/2);let a=n.getTower(t.towerId)??n.getTower(201);t.sellRefundFp===0&&a&&(i.m2Config===null||t.totalSpentFp!==0)&&(t.sellRefundFp=J(a.levels[t.level-1].sellMoneyList[0])),t.linkedUnitId!==void 0&&i.deployedUnitByTowerId.set(t.entityId,t.linkedUnitId);for(let e of r.cells)i.loadedStage.buildSpaceGrid.getCell(e.col,e.row)?.kind===`OBSTACLE`&&i.loadedStage.buildSpaceGrid.unlockCell(e.col,e.row),i.loadedStage.buildSpaceGrid.placeTowerAt(e.col,e.row,t.entityId);return t}),i.monsters=t.monsters.map(e=>{let t=ga(e);if(t.entityId<1||t.monsterId<1||t.waveIndex<1||t.groupIndex<0||t.hpFp<0||t.maxHpFp<1||t.hpFp>t.maxHpFp||t.waypointIndex<0||t.segmentProgressFp<0||t.speedFp<1||t.slowTicksRemaining<0||t.slowRatioFp<0||t.slowRatioFp>1e4||t.damageHp<0||t.deadMoney<0||t.entityKind<0)throw RangeError(`snapshot monster ${String(t.entityId)} has out-of-range fields`);return t}),i.projectiles=t.projectiles.map(e=>{let t=Ra(e);if(t.entityId<1||t.sourceTowerEntityId<1||t.sourceTowerId<1||t.targetMonsterEntityId!==null&&t.targetMonsterEntityId<1||t.speedFp<1||t.damageFp<0||typeof t.splashRadiusPx!=`number`||!Number.isFinite(t.splashRadiusPx)||Object.is(t.splashRadiusPx,-0)||t.splashRadiusPx<0||t.slowRatioFp<0||t.slowRatioFp>1e4||t.slowTicks<0)throw RangeError(`snapshot projectile ${String(t.entityId)} has out-of-range fields`);return t}),i.pendingCommands=t.pendingCommands.map(e=>{let t=ut(e);if(!t.ok)throw RangeError(`invalid snapshot pendingCommand: ${t.issues[0]?.message??`schema error`}`);if(e.tick<i.tick)throw RangeError(`snapshot pendingCommand tick ${String(e.tick)} precedes snapshot.tick ${String(i.tick)}`);return To(e)}),i.checkpoints=t.checkpoints.map(e=>{if(typeof e!=`object`||!e||Array.isArray(e))throw RangeError(`snapshot checkpoint must be an object`);let t=q(e.tick,`checkpoint.tick`);if(t<0||typeof e.hash!=`string`||!So.test(e.hash))throw RangeError(`snapshot checkpoint has invalid tick or SHA-256 hash`);return{tick:t,hash:e.hash}}),i.rngStreams=ji.fromSnapshot(t.rng),i.slideTrackManager&&t.slideTracks&&t.slideTracks.length>0){let e=i.loadedStage.map.grid.tileWidth,n=i.loadedStage.map.grid.tileHeight;for(let r of t.slideTracks){let t=i.slideTrackManager.getTrack(r.trackId);if(!t)continue;Number.isInteger(r.sliderCellIndex)&&r.sliderCellIndex>=0&&r.sliderCellIndex<t.cells.length&&(t.sliderCellIndex=r.sliderCellIndex),t.towerEntityId=r.towerEntityId;let a=8e3+t.trackId,o=i.loadedStage.slotsById.get(a),s=t.cells[t.sliderCellIndex];o&&s&&i.loadedStage.slotsById.set(a,{...o,x:s.col*e,y:s.row*n,cells:[{col:s.col,row:s.row}]})}}if(i.m2Engine&&t.autochess!==void 0){let e=tt(t.autochess);if(!e.ok)throw RangeError(`invalid snapshot autochess: ${e.issues[0]?.message??`schema error`}`);i.m2Engine.restoreState(t.autochess,i.goldFp,i.carrotHpFp,t.rng?.shop,t.m2PropCooldownUntilTick),i.syncM2Runtime()}if(t.waveStartTick!==void 0){if(i.waveStartTick=q(t.waveStartTick,`snapshot.waveStartTick`),i.waveStartTick<0)throw RangeError(`snapshot.waveStartTick must be non-negative`)}else i.waveStartTick=i.waveActive?i.tick:0;if(t.waveSpawnedCount!==void 0){if(i.waveSpawnedCount=q(t.waveSpawnedCount,`snapshot.waveSpawnedCount`),i.waveSpawnedCount<0)throw RangeError(`snapshot.waveSpawnedCount must be non-negative`)}else if(i.waveActive&&i.wave>=1&&i.wave<=i.waveSchedules.length){let e=i.waveSchedules[i.wave-1],t=i.killCount+i.leakCount+i.monsters.length-e.priorWavesMonsterTotal;i.waveSpawnedCount=Math.max(0,Math.min(e.totalMonsters,t))}else i.waveSpawnedCount=0;return i}getTick(){return this.tick}getPhase(){return this.phase}getWave(){return this.wave}getGoldFp(){return this.goldFp}getCarrotHpFp(){return this.carrotHpFp}getRuleset(){return Co(this.ruleset)}getLoadedStage(){return wo(this.loadedStage)}getCheckpoints(){return this.checkpoints.map(e=>({...e}))}getAutoChessSnapshot(){return this.m2Engine?.getState()}setAutoChessSnapshot(e){if(!this.m2Engine)throw Error(`M2 auto-chess mode is not enabled on this SimCore`);let t=tt(e);if(!t.ok)throw RangeError(`invalid autochess snapshot: ${t.issues[0]?.message??`schema error`}`);Object.assign(this.m2Engine,{state:fo(e),goldFp:this.goldFp})}deployAutoChessUnit(e,t){if(!this.m2Engine)return{ok:!1,code:`ERR_CMD_NOT_ENABLED_IN_M1`,message:`AutoChess mode is not enabled`};if(!this.loadedStage.buildableSlotIds.has(t))return{ok:!1,code:`ERR_SLOT_INVALID`,message:`该位置不可建塔`};if(this.towers.some(e=>e.slotId===t))return{ok:!1,code:`ERR_SLOT_OCCUPIED`,message:`该位置已有炮塔`};let n=this.loadedStage.slotsById.get(t);if(!n)return{ok:!1,code:`ERR_SLOT_INVALID`,message:`未找到建塔槽位`};let r=this.m2Engine.getState(),i=r.bench.find(t=>t.instanceId===e);if(!i)return{ok:!1,code:`ERR_UNIT_NOT_FOUND`,message:`备战席未找到该棋子`};if(i.location!==`bench`)return{ok:!1,code:`ERR_UNIT_ALREADY_DEPLOYED`,message:`该棋子已上场，不能重复部署`};let a=r.bench.filter(e=>e.location===`board`).length;if(a>=r.playerLevel)return{ok:!1,code:`ERR_POPULATION_FULL`,message:`人口已满（${a}/${r.playerLevel}），请先购买人口升级`};let o=-1;for(let e=0;e<9;e+=1)if(!r.bench.some(t=>t.location===`board`&&t.slotIndex===e)){o=e;break}if(o===-1)return{ok:!1,code:`ERR_BOARD_FULL`,message:`场上自走棋人口已满（最多 9 个）`};let s=this.m2Engine.getUnitSellRefundFp(i.instanceId),c=this.m2Engine.applyCommand({type:`Place`,unitId:i.instanceId,slotIndex:o,tick:this.tick,seq:0});if(!c.ok)return{ok:!1,code:c.code??`ERR_PLACE_FAILED`,message:c.message??`部署失败`};let l=this.nextEntityId++,u=Math.round(n.x+n.width/2),d=Math.round(n.y+n.height/2);this.towers.push({entityId:l,towerId:i.unitDefId,level:i.star,slotId:t,x:u,y:d,attackCooldownTicks:0,targetPriority:`first`,totalSpentFp:0,sellRefundFp:s,linkedUnitId:i.instanceId}),this.deployedUnitByTowerId.set(l,i.instanceId);for(let e of n.cells)this.loadedStage.buildSpaceGrid.placeTowerAt(e.col,e.row,l);return this.slideTrackManager&&t>=8e3&&this.slideTrackManager.attachTower(t-8e3,l),{ok:!0,towerEntityId:l}}mergeBoardTowerWithBench(e,t){if(!this.m2Engine)return{ok:!1,code:`ERR_CMD_NOT_ENABLED_IN_M1`,message:`AutoChess mode is not enabled`};let n=this.towers.find(t=>t.entityId===e);if(!n)return{ok:!1,code:`ERR_TOWER_NOT_FOUND`,message:`未找到场上棋子`};let r=n.linkedUnitId??this.deployedUnitByTowerId.get(e);if(r===void 0)return{ok:!1,code:`ERR_UNIT_NOT_FOUND`,message:`该炮塔未绑定自走棋单位`};let i=this.m2Engine.mergeBoardUnitWithBench(r,t);return i.ok?(n.level=i.nextStar,n.sellRefundFp=i.newSellRefundFp,{ok:!0,nextStar:i.nextStar}):i}toggleM2ShopLock(){return this.phase===`victory`||this.phase===`defeat`||!this.m2Engine?!1:this.m2Engine.toggleShopLock()}transformTaotao(e,t){return this.phase===`victory`||this.phase===`defeat`?{ok:!1,tick:this.tick,seq:0,code:`ERR_CMD_STAGE_ENDED`,message:`stage already settled (${this.phase})`}:this.m2Engine?this.m2Engine.transformTaotaoToStarUp(e,t):{ok:!1,tick:this.tick,seq:0,code:`ERR_CMD_NOT_ENABLED_IN_M1`,message:`M2 not enabled`}}getPropCooldownUntilTick(){return this.m2Engine?.getPropCooldownUntilTick()}grantM2Props(e){if(!this.m2Engine)throw Error(`M2 auto-chess mode is not enabled on this SimCore`);this.m2Engine.grantProps(e)}getM2Runtime(){return this.m2Engine?.getRuntime()??null}setM2Runtime(e){if(!this.m2Engine)throw Error(`M2 auto-chess mode is not enabled on this SimCore`);let t={monsters:e.monsters.map(e=>({...e})),carrotHpFp:e.carrotHpFp,carrotMaxHpFp:this.carrotMaxHpFp};this.m2Engine.setRuntime(t),this.monsters=t.monsters.map(e=>({entityId:e.entityId,monsterId:e.monsterId,waveIndex:1,groupIndex:0,hpFp:e.hpFp,maxHpFp:e.maxHpFp,waypointIndex:0,segmentProgressFp:0,xFp:0,yFp:0,speedFp:1,slowTicksRemaining:e.slowTicksRemaining,slowRatioFp:e.slowRatioFp,damageHp:0,deadMoney:0,attackable:!0,entityKind:1,alive:e.alive})),this.carrotHpFp=e.carrotHpFp}mergeWithPeachCores(e,t){if(!this.m2Engine)throw Error(`M2 auto-chess mode is not enabled on this SimCore`);let n=this.m2Engine.mergeWithPeachCores(e,t);return this.goldFp=this.m2Engine.getGoldFp(),n}awardWaveRewards(e){if(!this.m2Engine)throw Error(`M2 auto-chess mode is not enabled on this SimCore`);this.m2Engine.awardWaveRewards(e)}drawDecor(e=1){let t=q(e,`decor draw count`);if(t<0)throw RangeError(`decor draw count must be non-negative`);let n=[];for(let e=0;e<t;e+=1)n.push(this.rngStreams.decor.nextU32());return n}enqueueCommand(e){let t=ut(e);return t.ok?e.tick<this.tick?{ok:!1,tick:e.tick,seq:e.seq,code:`ERR_CMD_PAST_TICK`,message:`command tick ${String(e.tick)} precedes currentTick ${String(this.tick)}`}:(this.pendingCommands.push(To(e)),{ok:!0,tick:e.tick,seq:e.seq}):{ok:!1,tick:typeof e.tick==`number`&&Number.isSafeInteger(e.tick)?e.tick:this.tick,seq:typeof e.seq==`number`&&Number.isSafeInteger(e.seq)?e.seq:0,code:`ERR_CMD_INVALID`,message:t.issues[0]?.message??`invalid command`}}rejectCmd(e,t,n,r){return r.push({type:`CommandRejected`,tick:this.tick,seq:e.seq,code:t,message:n}),{ok:!1,tick:this.tick,seq:e.seq,code:t,message:n}}applyCommand(e,t){if(e.type===`SetSpeed`)return e.speed!==1&&e.speed!==2&&e.speed!==3?this.rejectCmd(e,`ERR_CMD_INVALID`,`speed must be 1, 2, or 3`,t):(this.speedMultiplier=e.speed,{ok:!0,tick:this.tick,seq:e.seq});if(this.phase===`victory`||this.phase===`defeat`)return this.rejectCmd(e,`ERR_CMD_STAGE_ENDED`,`stage already settled (${this.phase})`,t);if(bo.has(e.type)){if(this.m2Engine===null||this.m2Config===null)return this.rejectCmd(e,`ERR_CMD_NOT_ENABLED_IN_M1`,`command "${e.type}" is reserved for M2 and disabled in M1`,t);let n=this.goldFp;this.m2Engine.setGoldFp(this.goldFp),this.m2Engine.setCarrotHpFp(this.carrotHpFp);let r=this.m2Engine.applyCommand(e);if(!r.ok)t.push({type:`CommandRejected`,tick:r.tick,seq:r.seq,code:r.code,message:r.message});else if(e.type===`SellUnit`){let r=this.towers.findIndex(t=>t.linkedUnitId===e.unitId||this.deployedUnitByTowerId.get(t.entityId)===e.unitId);if(r!==-1){let e=this.towers[r];this.towers.splice(r,1),this.deployedUnitByTowerId.delete(e.entityId);let i=this.loadedStage.slotsById.get(e.slotId);if(i)for(let e of i.cells)this.loadedStage.buildSpaceGrid.removeTowerAt(e.col,e.row);this.slideTrackManager&&this.slideTrackManager.detachTowerByEntityId(e.entityId);let a=Math.max(0,this.m2Engine.getGoldFp()-n);t.push({type:`TowerSold`,tick:this.tick,entityId:e.entityId,slotId:e.slotId,refundFp:a})}}return this.goldFp=this.m2Engine.getGoldFp(),this.carrotHpFp=this.m2Engine.getRuntime()?.carrotHpFp??this.carrotHpFp,r}switch(e.type){case`BuildTower`:{if(!da(this.loadedStage,e.slotId))return this.rejectCmd(e,`ERR_SLOT_INVALID`,`slot ${String(e.slotId)} is not buildable`,t);let n=this.loadedStage.slotsById.get(e.slotId);if(!n)return this.rejectCmd(e,`ERR_SLOT_INVALID`,`slot ${String(e.slotId)} not found`,t);if(this.towers.some(t=>t.slotId===e.slotId))return this.rejectCmd(e,`ERR_SLOT_OCCUPIED`,`slot ${String(e.slotId)} is occupied`,t);let r=this.repository.getTower(e.towerId);if(!r||!Ki(this.loadedStage.stage,this.ruleset,e.towerId,this.repository))return this.rejectCmd(e,`ERR_TOWER_LOCKED`,`tower ${String(e.towerId)} is not allowed under ruleset "${this.ruleset.id}"`,t);let i=Ua(r);if(!Ka(this.goldFp,i))return this.rejectCmd(e,`ERR_INSUFFICIENT_GOLD`,`insufficient gold to build tower`,t);this.goldFp=qa(this.goldFp,i);let a=this.nextEntityId;this.nextEntityId+=1,this.towers.push(xa(a,r,n));for(let e of n.cells)this.loadedStage.buildSpaceGrid.placeTowerAt(e.col,e.row,a);return this.slideTrackManager&&n.slotId>=8e3&&this.slideTrackManager.attachTower(n.slotId-8e3,a),t.push({type:`TowerBuilt`,tick:this.tick,entityId:a,towerId:r.id,slotId:n.slotId,costFp:i}),{ok:!0,tick:this.tick,seq:e.seq}}case`UpgradeTower`:{let n=this.towers.find(t=>t.entityId===e.towerEntityId);if(!n)return this.rejectCmd(e,`ERR_TOWER_NOT_FOUND`,`tower ${String(e.towerEntityId)} not found`,t);if(n.level>=3)return this.rejectCmd(e,`ERR_TOWER_MAX_LEVEL`,`tower is already at max level 3`,t);let r=this.repository.getTower(n.towerId)??this.repository.getTower(201);if(!r)return this.rejectCmd(e,`ERR_TOWER_NOT_FOUND`,`tower def ${String(n.towerId)} missing`,t);let i=Wa(r,n.level);if(i===null)return this.rejectCmd(e,`ERR_TOWER_MAX_LEVEL`,`tower is already at max level`,t);if(!Ka(this.goldFp,i))return this.rejectCmd(e,`ERR_INSUFFICIENT_GOLD`,`insufficient gold to upgrade tower`,t);this.goldFp=qa(this.goldFp,i);let a=n.level+1;return n.level=a,n.totalSpentFp=vi(n.totalSpentFp,i),n.sellRefundFp=this.deployedUnitByTowerId.has(n.entityId)?vi(n.sellRefundFp,Math.floor(i*4/5)):Ga(r,a),t.push({type:`TowerUpgraded`,tick:this.tick,entityId:n.entityId,towerId:n.towerId,level:a,costFp:i}),{ok:!0,tick:this.tick,seq:e.seq}}case`SellTower`:{let n=this.towers.findIndex(t=>t.entityId===e.towerEntityId);if(n===-1)return this.rejectCmd(e,`ERR_TOWER_NOT_FOUND`,`tower ${String(e.towerEntityId)} not found`,t);let r=this.towers[n],i=this.repository.getTower(r.towerId)??this.repository.getTower(201),a=this.deployedUnitByTowerId.get(r.entityId),o;if(a!==void 0&&this.m2Engine!==null){let t=this.goldFp;this.m2Engine.setGoldFp(this.goldFp),this.m2Engine.applyCommand({type:`SellUnit`,unitId:a,tick:this.tick,seq:e.seq});let n=Math.max(0,this.m2Engine.getGoldFp()-t);o=r.sellRefundFp>0?r.sellRefundFp:n,this.goldFp=Ja(t,o),this.m2Engine.setGoldFp(this.goldFp),this.deployedUnitByTowerId.delete(r.entityId)}else o=r.sellRefundFp>0?r.sellRefundFp:this.m2Engine!==null&&r.totalSpentFp===0?0:i?Ga(i,r.level):0,this.goldFp=Ja(this.goldFp,o),this.m2Engine&&this.m2Engine.setGoldFp(this.goldFp);this.towers.splice(n,1);let s=this.loadedStage.slotsById.get(r.slotId);if(s)for(let e of s.cells)this.loadedStage.buildSpaceGrid.removeTowerAt(e.col,e.row);return this.slideTrackManager&&this.slideTrackManager.detachTowerByEntityId(r.entityId),t.push({type:`TowerSold`,tick:this.tick,entityId:r.entityId,slotId:r.slotId,refundFp:o}),{ok:!0,tick:this.tick,seq:e.seq}}case`StartWave`:return this.waveActive?this.rejectCmd(e,`ERR_WAVE_ACTIVE`,`cannot start wave while current wave is active`,t):this.wave>=this.totalWaves||this.waveSchedules.length===0?this.rejectCmd(e,`ERR_NO_MORE_WAVES`,`no remaining waves in stage`,t):e.waveIndex!==void 0&&e.waveIndex!==this.wave+1?this.rejectCmd(e,`ERR_CMD_INVALID`,`expected waveIndex ${String(this.wave+1)}, got ${String(e.waveIndex)}`,t):(this.wave+=1,this.waveActive=!0,this.phase=`wave_active`,this.waveStartTick=this.tick,this.waveSpawnedCount=0,t.push({type:`WaveStarted`,tick:this.tick,waveIndex:this.wave}),{ok:!0,tick:this.tick,seq:e.seq});case`SetTargetPriority`:{let n=this.towers.find(t=>t.entityId===e.towerEntityId);return n?We.includes(e.priority)?(n.targetPriority=e.priority,{ok:!0,tick:this.tick,seq:e.seq}):this.rejectCmd(e,`ERR_CMD_INVALID`,`invalid target priority "${String(e.priority)}"`,t):this.rejectCmd(e,`ERR_TOWER_NOT_FOUND`,`tower ${String(e.towerEntityId)} not found`,t)}case`SwitchRuleset`:{let n=this.repository.getRuleset(e.rulesetId);return n?(this.ruleset=n,this.loadedStage={...this.loadedStage,ruleset:n},this.carrotMaxHpFp=J(n.carrotMaxHp),(this.phase===`prep`&&this.leakCount===0||this.carrotHpFp>this.carrotMaxHpFp)&&(this.carrotHpFp=this.carrotMaxHpFp),{ok:!0,tick:this.tick,seq:e.seq}):this.rejectCmd(e,`ERR_RULESET_UNKNOWN`,`unknown ruleset "${String(e.rulesetId)}"`,t)}case`MoveSlideTower`:{if(!this.slideTrackManager)return this.rejectCmd(e,`ERR_TRACK_NOT_FOUND`,`no slide tracks on this map`,t);let n=this.slideTrackManager.moveSlider(e.trackId,e.targetCellIndex,this.towers);if(!n.ok)return this.rejectCmd(e,n.code,n.code,t);let r=8e3+e.trackId,i=this.loadedStage.slotsById.get(r),a=this.slideTrackManager.getTrack(e.trackId);if(i&&a){let e=a.cells[a.sliderCellIndex],t=this.loadedStage.map.grid.tileWidth,n=this.loadedStage.map.grid.tileHeight;this.loadedStage.slotsById.set(r,{...i,x:e.col*t,y:e.row*n,cells:[{col:e.col,row:e.row}]})}return{ok:!0,tick:this.tick,seq:e.seq}}}return this.rejectCmd(e,`ERR_CMD_INVALID`,`unsupported command`,t)}stepTick(){let e=[],t=[],n=[],r=[];for(let i of this.pendingCommands)i.tick<this.tick?t.push(this.rejectCmd(i,`ERR_CMD_PAST_TICK`,`queued command tick ${String(i.tick)} precedes currentTick ${String(this.tick)}`,e)):i.tick===this.tick?n.push(i):r.push(i);this.pendingCommands=r,n.sort((e,t)=>e.tick===t.tick?e.seq-t.seq:e.tick-t.tick);for(let r of n)t.push(this.applyCommand(r,e));if(this.phase!==`victory`&&this.phase!==`defeat`){let t=this.waveActive&&this.wave>=1&&this.wave<=this.waveSchedules.length?this.waveSchedules[this.wave-1]:null;if(t){let n=pa(t,this.waveStartTick,this.waveSpawnedCount,this.tick);for(let t of n){let n=this.nextEntityId;this.nextEntityId+=1;let r=this.m2Engine!==null&&t.hpFp>J(1e4)?J(1e4)+Math.floor((t.hpFp-J(1e4))/14):t.hpFp,i=ma(n,t.enemyDef,t.waveIndex,t.groupIndex,r,this.loadedStage.pathGeometry);this.monsters.push(i),this.waveSpawnedCount+=1,e.push({type:`MonsterSpawned`,tick:this.tick,entityId:n,monsterId:t.monsterId,waveIndex:t.waveIndex})}}let n={tick:this.tick,repository:this.repository,ruleset:this.ruleset,pathGeometry:this.loadedStage.pathGeometry,towers:this.towers,monsters:this.monsters,projectiles:this.projectiles,events:e,allocateEntityId:()=>{let e=this.nextEntityId;return this.nextEntityId+=1,e},onMonsterKilled:(e,t)=>{this.killCount+=1,this.goldFp=Ja(this.goldFp,J(e)),this.score=vi(this.score,t)},getSynergyBonus:this.m2Engine?e=>this.computeM2SynergyBonusForTower(e):void 0,m2Mode:this.m2Engine!==null};this.applyM2Runtime(e),Va(n),Ha(n);for(let t of this.monsters)if(t.alive&&ba(t,this.loadedStage.pathGeometry).reachedGoal){t.alive=!1,this.leakCount+=1;let n=Xa(this.carrotHpFp,t.damageHp,this.ruleset);this.carrotHpFp=n.remainingCarrotHpFp,e.push({type:`CarrotDamaged`,tick:this.tick,monsterEntityId:t.entityId,damageHp:n.damageHp,remainingCarrotHpFp:this.carrotHpFp})}this.monsters=this.monsters.filter(e=>e.alive),this.projectiles=this.projectiles.filter(e=>e.alive),this.syncM2Runtime();let r=Za({carrotHpFp:this.carrotHpFp,wave:this.wave,totalWaves:this.totalWaves,waveActive:this.waveActive,waveSpawnedCount:this.waveSpawnedCount,waveTotalSpawns:t?t.totalMonsters:0,aliveMonsterCount:this.monsters.length});r===`defeat`?(this.phase=`defeat`,this.waveActive=!1,e.push({type:`StageSettled`,tick:this.tick,outcome:`defeat`,score:this.score})):r===`victory`?(this.waveActive=!1,e.push({type:`WaveCleared`,tick:this.tick,waveIndex:this.wave}),this.phase=`victory`,e.push({type:`StageSettled`,tick:this.tick,outcome:`victory`,score:this.score})):r===`wave_cleared`&&(this.waveActive=!1,this.phase=`between_waves`,e.push({type:`WaveCleared`,tick:this.tick,waveIndex:this.wave}),this.m2Engine&&this.m2Config&&this.wave>this.lastAwardedWave&&(this.lastAwardedWave=this.wave,this.m2Engine.awardWaveRewards(this.wave)))}let i=this.tick;return this.tick+=1,this.tick%60==0&&this.checkpoints.push({tick:this.tick,hash:this.computeStateHash()}),{tick:i,events:e,outcomes:t}}advanceTicks(e){let t=q(e,`advanceTicks count`);if(t<0)throw RangeError(`advanceTicks count must be non-negative`);let n=this.tick,r=[],i=[];for(let e=0;e<t;e+=1){let e=this.stepTick();for(let t of e.events)r.push(t);for(let t of e.outcomes)i.push(t)}return{startTick:n,endTick:this.tick,events:r,outcomes:i}}computeStateHash(){return Eo(this.snapshot())}snapshot(){let e=this.towers.map(e=>Sa(e)),t=this.monsters.map(e=>ha(e)),n=this.projectiles.map(e=>La(e));return{datasetVersion:this.datasetVersion,stageId:this.loadedStage.stage.stageId,rulesetId:this.ruleset.id,tick:this.tick,levelSeed:this.levelSeed,runSeed:this.runSeed,phase:this.phase,speedMultiplier:this.speedMultiplier,wave:this.wave,totalWaves:this.totalWaves,waveActive:this.waveActive,waveStartTick:this.waveStartTick,waveSpawnedCount:this.waveSpawnedCount,goldFp:this.goldFp,carrotHpFp:this.carrotHpFp,carrotMaxHpFp:this.carrotMaxHpFp,killCount:this.killCount,leakCount:this.leakCount,score:this.score,nextEntityId:this.nextEntityId,towers:e,monsters:t,projectiles:n,pendingCommands:this.pendingCommands.map(e=>To(e)),checkpoints:this.checkpoints.map(e=>({...e})),rng:this.m2Engine?{...this.rngStreams.snapshot(),shop:this.m2Engine.getShopRngState()}:this.rngStreams.snapshot(),...this.m2Engine!==void 0&&this.m2Engine!==null&&this.m2Config!==null?{autochess:this.m2Engine.getState(),m2PropCooldownUntilTick:this.m2Engine.getPropCooldownUntilTick(),m2Config:this.m2Config}:{},...this.slideTrackManager?{slideTracks:this.slideTrackManager.getAllTracks()}:{}}}},Oo=3,ko=4,Ao=/^[0-9a-f]{64}$/,jo=new Set([`prep`,`wave_active`,`between_waves`,`victory`,`defeat`]),Mo=new Set([`schemaVersion`,`savedAtTick`,`checkpointKind`,`checksum`,`payload`]);function Q(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function No(e){return e===`level_start`||e===`wave_end`||e===`settlement`}function Po(e){if(!Q(e)||!Q(e.rng))throw Error(`simSnapshot and simSnapshot.rng must be objects`);if(typeof e.datasetVersion!=`string`||e.datasetVersion.trim().length===0)throw Error(`simSnapshot.datasetVersion must be a non-empty string`);if(typeof e.stageId!=`string`||e.stageId.trim().length===0)throw Error(`simSnapshot.stageId must be a non-empty string`);if(e.rulesetId!==`original`&&e.rulesetId!==`taotao`)throw Error(`invalid simSnapshot.rulesetId: ${String(e.rulesetId)}`);if(typeof e.phase!=`string`||!jo.has(e.phase))throw Error(`invalid simSnapshot.phase: ${String(e.phase)}`);if(e.speedMultiplier!==1&&e.speedMultiplier!==2)throw Error(`invalid simSnapshot.speedMultiplier: ${String(e.speedMultiplier)}`);if(typeof e.waveActive!=`boolean`)throw Error(`simSnapshot.waveActive must be a boolean`);if(!Array.isArray(e.towers)||!Array.isArray(e.monsters)||!Array.isArray(e.projectiles)||!Array.isArray(e.pendingCommands)||!Array.isArray(e.checkpoints))throw Error(`simSnapshot collections must be arrays`);let t=q(e.tick,`simSnapshot.tick`),n=q(e.wave,`simSnapshot.wave`),r=q(e.totalWaves,`simSnapshot.totalWaves`),i=q(e.goldFp,`simSnapshot.goldFp`),a=q(e.carrotHpFp,`simSnapshot.carrotHpFp`),o=q(e.carrotMaxHpFp,`simSnapshot.carrotMaxHpFp`),s=q(e.killCount,`simSnapshot.killCount`),c=q(e.leakCount,`simSnapshot.leakCount`),l=q(e.score,`simSnapshot.score`),u=q(e.nextEntityId,`simSnapshot.nextEntityId`),d=e.waveStartTick===void 0?void 0:q(e.waveStartTick,`simSnapshot.waveStartTick`),f=e.waveSpawnedCount===void 0?void 0:q(e.waveSpawnedCount,`simSnapshot.waveSpawnedCount`);if(t<0||n<0||r<0||n>r||i<0||a<0||o<=0||a>o||s<0||c<0||l<0||u<1||d!==void 0&&d<0||f!==void 0&&f<0)throw Error(`simSnapshot contains out-of-range numeric fields`);let p=e.towers.map(e=>Sa(wa(e))),m=e.monsters.map(e=>{if(!Q(e))throw Error(`simSnapshot.monsters entry must be an object`);if(typeof e.attackable!=`boolean`||typeof e.alive!=`boolean`)throw Error(`simSnapshot.monsters entry has non-boolean flags`);let t=ga(e);if(t.entityId<1||t.monsterId<1||t.waveIndex<1||t.groupIndex<0||t.hpFp<0||t.maxHpFp<1||t.hpFp>t.maxHpFp||t.waypointIndex<0||t.segmentProgressFp<0||t.speedFp<1||t.slowTicksRemaining<0||t.slowRatioFp<0||t.slowRatioFp>1e4||t.damageHp<0||t.deadMoney<0||t.entityKind<0)throw Error(`simSnapshot.monsters entry contains out-of-range fields`);return ha(t)}),h=e.projectiles.map(e=>{if(!Q(e))throw Error(`simSnapshot.projectiles entry must be an object`);if(typeof e.alive!=`boolean`)throw Error(`simSnapshot.projectiles entry has non-boolean alive flag`);let t=Ra(e);if(t.entityId<1||t.sourceTowerEntityId<1||t.sourceTowerId<1||t.targetMonsterEntityId!==null&&t.targetMonsterEntityId<1||t.speedFp<1||t.damageFp<0||typeof t.splashRadiusPx!=`number`||!Number.isFinite(t.splashRadiusPx)||Object.is(t.splashRadiusPx,-0)||t.splashRadiusPx<0||t.slowRatioFp<0||t.slowRatioFp>1e4||t.slowTicks<0)throw Error(`simSnapshot.projectiles entry contains out-of-range fields`);return La(t)}),g=e.pendingCommands.map(e=>{let n=ut(e);if(!n.ok)throw Error(`invalid pendingCommand: ${n.issues[0]?.message??`schema error`}`);if(n.value.tick<t)throw Error(`pendingCommand tick ${String(n.value.tick)} precedes snapshot tick ${String(t)}`);return To(n.value)}),_=e.checkpoints.map(e=>{if(!Q(e))throw Error(`simSnapshot.checkpoints entry must be an object`);let t=q(e.tick,`checkpoint.tick`);if(t<0||typeof e.hash!=`string`||!Ao.test(e.hash))throw Error(`simSnapshot.checkpoints entry has invalid tick or hash`);return{tick:t,hash:e.hash}}),v=ki(e.rng.shop),y=ki(e.rng.combat),b=ki(e.rng.decor);return{datasetVersion:e.datasetVersion,stageId:e.stageId,rulesetId:e.rulesetId,tick:t,levelSeed:q(e.levelSeed,`simSnapshot.levelSeed`),runSeed:q(e.runSeed,`simSnapshot.runSeed`),phase:e.phase,speedMultiplier:e.speedMultiplier,wave:n,totalWaves:r,waveActive:e.waveActive,...d===void 0?{}:{waveStartTick:d},...f===void 0?{}:{waveSpawnedCount:f},goldFp:i,carrotHpFp:a,carrotMaxHpFp:o,killCount:s,leakCount:c,score:l,nextEntityId:u,towers:p,monsters:m,projectiles:h,pendingCommands:g,checkpoints:_,rng:{shop:v,combat:y,decor:b}}}function Fo(e){return Vi(Wi({schemaVersion:e.schemaVersion,savedAtTick:e.savedAtTick,checkpointKind:e.checkpointKind,payload:e.payload}))}function Io(e,t){let n=Po(e),r={datasetVersion:n.datasetVersion,simSnapshot:n,lastStateHash:Eo(n)},i={schemaVersion:Oo,savedAtTick:n.tick,checkpointKind:t,payload:r};return{...i,checksum:Fo(i)}}function Lo(e){return`${Wi(e)}\n`}function Ro(e){let t=q(e.levelSeed,`v1.levelSeed`),n=q(e.runSeed,`v1.runSeed`),r=q(e.wave,`v1.wave`),i=q(e.goldFp,`v1.goldFp`),a=q(e.carrotHpFp,`v1.carrotHpFp`);if(!Array.isArray(e.units))throw Error(`v1.units must be an array`);let o=e.units.map((e,t)=>{if(!Q(e))throw Error(`v1.units[${t}] must be an object`);return{id:q(e.id,`v1.units[${t}].id`),defId:q(e.defId,`v1.units[${t}].defId`),star:q(e.star,`v1.units[${t}].star`),slotIndex:e.slotIndex===null?null:q(e.slotIndex,`v1.units[${t}].slotIndex`)}}),s=ji.fromSeeds(t,n);return{levelSeed:t,runSeed:n,wave:r,goldFp:i,carrotHpFp:a,units:o,stageId:typeof e.stageId==`string`&&e.stageId.length>0?e.stageId:`1_1`,rulesetId:e.rulesetId===`taotao`?`taotao`:`original`,xp:0,level:4,shopOfferings:[1,2,3,4],rngStates:{shop:s.shop.getState(),combat:s.combat.getState()}}}function zo(e,t){let n=q(e.levelSeed,`v2.levelSeed`),r=q(e.runSeed,`v2.runSeed`),i=q(e.wave,`v2.wave`),a=q(e.goldFp,`v2.goldFp`),o=q(e.carrotHpFp,`v2.carrotHpFp`);if(i<0||a<0||o<0)throw Error(`v2 payload contains negative wave, goldFp, or carrotHpFp`);if(!Array.isArray(e.units)||!Q(e.rngStates))throw Error(`v2 payload missing units or rngStates`);let s=ki(e.rngStates.shop),c=ki(e.rngStates.combat),l=ji.fromSeeds(n,r).decor.getState(),u=typeof e.stageId==`string`&&e.stageId.length>0?e.stageId:`1_1`,d=e.rulesetId===`taotao`?`taotao`:`original`,f=J(d===`taotao`?20:10),p=Math.min(o,f),m=0,h=[];for(let t=0;t<e.units.length;t+=1){let n=e.units[t];if(!Q(n))throw Error(`v2.units[${t}] must be an object`);let r=q(n.id,`v2.units[${t}].id`);if(r>m&&(m=r),n.slotIndex!==null){let e=q(n.star,`v2.units[${t}].star`),i=e>=3?3:e<=1?1:2;h.push({entityId:r,towerId:q(n.defId,`v2.units[${t}].defId`),level:i,slotId:q(n.slotIndex,`v2.units[${t}].slotIndex`),x:0,y:0,attackCooldownTicks:0,targetPriority:`first`,totalSpentFp:J(100*i),sellRefundFp:0})}}let g=Po({datasetVersion:Ve,stageId:u,rulesetId:d,tick:t,levelSeed:n,runSeed:r,phase:i>0?`between_waves`:`prep`,speedMultiplier:1,wave:i,totalWaves:Math.max(i,4),waveActive:!1,goldFp:a,carrotHpFp:p,carrotMaxHpFp:f,killCount:0,leakCount:0,score:0,nextEntityId:m+1,towers:h,monsters:[],projectiles:[],pendingCommands:[],checkpoints:[],rng:{shop:s,combat:c,decor:l}});return Bo({datasetVersion:g.datasetVersion,simSnapshot:g,lastStateHash:Eo(g)},t)}function Bo(e,t){if(!Q(e.simSnapshot))throw Error(`v3 payload missing simSnapshot`);if(typeof e.lastStateHash!=`string`||!Ao.test(e.lastStateHash))throw Error(`v3 payload has invalid lastStateHash`);if(typeof e.datasetVersion!=`string`||e.datasetVersion.trim().length===0)throw Error(`v3 payload has invalid datasetVersion`);let n=Po(e.simSnapshot);if(n.tick<0||n.wave<0||n.totalWaves<0||n.goldFp<0||n.carrotHpFp<0||n.carrotMaxHpFp<=0||n.carrotHpFp>n.carrotMaxHpFp||n.killCount<0||n.leakCount<0||n.score<0||n.nextEntityId<1)throw Error(`v3 simSnapshot contains out-of-range numeric fields`);if(n.tick!==t)throw Error(`v3 savedAtTick (${t}) does not match simSnapshot.tick (${n.tick})`);if(n.datasetVersion!==e.datasetVersion)throw Error(`v3 datasetVersion mismatch between payload and simSnapshot`);let r=Eo(n);if(r!==e.lastStateHash)throw Error(`v3 lastStateHash does not match simSnapshot`);return{datasetVersion:n.datasetVersion,simSnapshot:n,lastStateHash:r}}function Vo(e){if(typeof e!=`string`||e.length===0)return{ok:!1,code:`ERR_SAVE_PARSE`,message:`save content must be a non-empty string`};if(e.charCodeAt(0)===65279)return{ok:!1,code:`ERR_SAVE_PARSE`,message:`save content must not begin with UTF-8 BOM`};let t;try{t=JSON.parse(e)}catch(e){return{ok:!1,code:`ERR_SAVE_PARSE`,message:`invalid save JSON: ${e instanceof Error?e.message:String(e)}`}}if(!Q(t))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`save root must be a JSON object`};for(let e of Object.keys(t))if(!Mo.has(e))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`unexpected top-level save envelope key: ${e}`};let{schemaVersion:n,savedAtTick:r,checkpointKind:i,checksum:a,payload:o}=t;if(typeof n!=`number`||!Number.isSafeInteger(n)||n<1)return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid schemaVersion: ${String(n)}`};if(n>Oo)return{ok:!1,code:`ERR_SAVE_UNSUPPORTED_VERSION`,message:`unsupported future schemaVersion ${String(n)} (max supported ${String(Oo)})`};if(typeof r!=`number`||!Number.isSafeInteger(r)||r<0)return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid savedAtTick: ${String(r)}`};if(!No(i))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid checkpointKind: ${String(i)}`};if(typeof a!=`string`||!Ao.test(a))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid or missing SHA-256 checksum`};if(!Q(o))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`save payload must be an object`};let s;try{s=Fo({schemaVersion:n,savedAtTick:r,checkpointKind:i,payload:o})}catch(e){return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`failed to canonicalize save envelope: ${e instanceof Error?e.message:String(e)}`}}if(s!==a)return{ok:!1,code:`ERR_SAVE_CHECKSUM`,message:`save SHA-256 checksum mismatch`};let c=dt(t);if(!c.ok)return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:c.issues[0]?.message??`save envelope schema violation`};try{let e;e=n===1?zo(Ro(o),r):n===2?zo(o,r):Bo(o,r);let t={schemaVersion:Oo,savedAtTick:r,checkpointKind:i,payload:e};return{ok:!0,migratedFrom:n===Oo?null:n,envelope:{...t,checksum:Fo(t)}}}catch(e){return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`save payload validation/migration failed: ${e instanceof Error?e.message:String(e)}`}}}function Ho(e,t,n){let r=Po(e),i=tt(t);if(!i.ok)throw Error(`invalid autochess snapshot: ${i.issues[0]?.message??`schema error`}`);let a={playerLevel:t.playerLevel,xp:t.xp,shopOffers:t.shopOffers.map(e=>e===null?null:{...e}),shopLocked:t.shopLocked,bench:t.bench.map(e=>({...e})),poolRemaining:{...t.poolRemaining},props:{...t.props},peachCore:{...t.peachCore},synergies:t.synergies.map(e=>({...e}))},o={...$e({datasetVersion:r.datasetVersion,simSnapshot:r,lastStateHash:Eo(r)}),autochess:a},s={schemaVersion:ko,savedAtTick:r.tick,checkpointKind:n,payload:o};return{...s,checksum:Fo(s)}}function Uo(e){if(typeof e!=`string`||e.length===0||e.charCodeAt(0)===65279)return{ok:!1,code:`ERR_SAVE_PARSE`,message:`save content must be a non-empty string without BOM`};let t;try{t=JSON.parse(e)}catch(e){return{ok:!1,code:`ERR_SAVE_PARSE`,message:`invalid save JSON: ${e instanceof Error?e.message:String(e)}`}}if(!Q(t))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`save root must be an object`};for(let e of Object.keys(t))if(!Mo.has(e))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`unexpected top-level save envelope key: ${e}`};let{schemaVersion:n,savedAtTick:r,checkpointKind:i,checksum:a,payload:o}=t;if(typeof n!=`number`||!Number.isSafeInteger(n)||n<1||n>ko)return{ok:!1,code:`ERR_SAVE_UNSUPPORTED_VERSION`,message:`unsupported schemaVersion ${String(n)}`};if(typeof r!=`number`||!Number.isSafeInteger(r)||r<0)return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid savedAtTick`};if(!No(i))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid checkpointKind`};if(typeof a!=`string`||!Ao.test(a)||!Q(o))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid envelope checksum or payload`};if(Fo({schemaVersion:n,savedAtTick:r,checkpointKind:i,payload:o})!==a)return{ok:!1,code:`ERR_SAVE_CHECKSUM`,message:`save SHA-256 checksum mismatch`};if(n<ko){let t=Vo(e);if(!t.ok)return t;let n=$e(t.envelope.payload),r={schemaVersion:ko,savedAtTick:t.envelope.savedAtTick,checkpointKind:t.envelope.checkpointKind,payload:n};return{ok:!0,migratedFrom:t.envelope.schemaVersion,envelope:{...r,checksum:Fo(r)}}}let s=tt(o.autochess);if(!s.ok)return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid autochess snapshot: ${s.issues[0]?.message??`schema error`}`};let c={datasetVersion:o.datasetVersion,simSnapshot:o.simSnapshot,lastStateHash:o.lastStateHash},l;try{l=Bo(c,r)}catch(e){return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`v4 payload validation failed: ${e instanceof Error?e.message:String(e)}`}}let u={schemaVersion:ko,savedAtTick:r,checkpointKind:i,payload:{...l,autochess:s.value}};return{ok:!0,migratedFrom:null,envelope:{...u,checksum:Fo(u)}}}function Wo(){return{bgmMuted:!1,sfxMuted:!1,speedMultiplier:1,freeStageUnlock:!0}}function Go(e){let t;try{t=JSON.parse(e)}catch(e){return{ok:!1,code:`ERR_SAVE_PARSE`,message:String(e)}}if(!Q(t))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`save root must be an object`};let n=t.schemaVersion;if(typeof n==`number`&&n<5){let t=Uo(e);if(!t.ok)return t;let r=t.envelope.payload,i={...r,stageProgress:{},unlockedThemes:[1],preferences:Wo(),activeRunCheckpoint:t.envelope.checkpointKind===`settlement`?null:r.simSnapshot},a={schemaVersion:5,savedAtTick:t.envelope.savedAtTick,checkpointKind:t.envelope.checkpointKind,payload:i};return{ok:!0,migratedFrom:n,envelope:{...a,checksum:Fo(a)}}}if(n!==5)return{ok:!1,code:`ERR_SAVE_UNSUPPORTED_VERSION`,message:`unsupported schemaVersion ${String(n)}`};let{savedAtTick:r,checkpointKind:i,checksum:a,payload:o}=t;if(typeof r!=`number`||!Number.isSafeInteger(r)||r<0||!No(i)||typeof a!=`string`||!Ao.test(a)||!Q(o))return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:`invalid v5 envelope header`};if(Fo({schemaVersion:n,savedAtTick:r,checkpointKind:i,payload:o})!==a)return{ok:!1,code:`ERR_SAVE_CHECKSUM`,message:`save SHA-256 checksum mismatch`};let s=tt(o.autochess);if(!s.ok)return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:s.issues[0]?.message??`invalid autochess`};let c;try{c=Bo({datasetVersion:o.datasetVersion,simSnapshot:o.simSnapshot,lastStateHash:o.lastStateHash},r)}catch(e){return{ok:!1,code:`ERR_SAVE_SCHEMA`,message:String(e)}}let l={schemaVersion:5,savedAtTick:r,checkpointKind:i,payload:{...c,autochess:s.value,stageProgress:Q(o.stageProgress)?o.stageProgress:{},unlockedThemes:Array.isArray(o.unlockedThemes)?o.unlockedThemes.filter(e=>typeof e==`number`&&Number.isInteger(e)):[1],preferences:Q(o.preferences)?{bgmMuted:!!o.preferences.bgmMuted,sfxMuted:!!o.preferences.sfxMuted,speedMultiplier:o.preferences.speedMultiplier===2?2:1,freeStageUnlock:o.preferences.freeStageUnlock!==!1}:Wo(),activeRunCheckpoint:Q(o.activeRunCheckpoint)?Po(o.activeRunCheckpoint):null}};return{ok:!0,migratedFrom:null,envelope:{...l,checksum:Fo(l)}}}function Ko(e,t){if(e===void 0||e<=0)return{towerId:null,bonusGold:0};let n=t.includes(e)?e:null;if(n!==null)return{towerId:n,bonusGold:0};let r=200+e;return t.includes(r)?{towerId:r,bonusGold:0}:{towerId:null,bonusGold:250}}Object.freeze({attackMultFp:j,attackSpeedMultFp:j,rangeBonusPx:0,critBonusPct:0,chainBonusJumps:0,obstacleBonusMultFp:j,bonusGoldPerWave:0,activeCounts:{rapid:0,flame:0,frost:0,pierce:0,aoe:0,electric:0,sniper:0,economy:0}});function qo(e){if(typeof e!=`object`||!e||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function Jo(e){return typeof e==`string`&&e.trim().length>0}function Yo(e){return Array.isArray(e)&&Array.from(e).every(Jo)}function Xo(e){return typeof e==`number`&&Number.isFinite(e)}function Zo(e){return Xo(e)&&Number.isSafeInteger(e)&&e>=0}function Qo(e){return e===`ok`||e===`missing_ref`||e===`degraded`}function $o(e){return qo(e)&&Xo(e.w)&&e.w>0&&Xo(e.h)&&e.h>0}function es(e,t){return{ok:!1,code:e,issues:[{path:t,code:`ERR_VAL_SCHEMA`,message:`Invalid ${t}`}]}}function ts(e,t){if(typeof e!=`string`)return{ok:!0,value:e};try{return{ok:!0,value:JSON.parse(e)}}catch{return es(t,`json`)}}function $(e){let t=e.replace(/\\/g,`/`).trim();if(/^[\/]{2}|[:%?#\u0000-\u001f\u007f]/.test(t))throw Error(`ERR_ASSET_PATH`);let n=t.split(`/`).filter(e=>e.length>0&&e!==`.`);if(n.length===0||n.some(e=>e===`..`))throw Error(`ERR_ASSET_PATH`);return n.join(`/`)}function ns(e,t){if(!Jo(e)||/^[\/\\]/.test(e))return!1;try{return $(e).endsWith(t)}catch{return!1}}function rs(e){return e.slice(e.lastIndexOf(`/`)+1)}function is(e,t){try{let n=$(e),r=$(t),i=n!==r&&n.toLowerCase()===r.toLowerCase();return{ok:n===r,caseMismatch:i,reason:n===r?null:i?`case_mismatch`:`texture_mismatch`}}catch{return{ok:!1,caseMismatch:!1,reason:`invalid_texture_url`}}}function as(e,t=new WeakMap){if(typeof e!=`object`||!e)return e;if(t.has(e))return t.get(e);if(Array.isArray(e)){let n=[];t.set(e,n);for(let r of e)n.push(as(r,t));return Object.freeze(n)}let n={};t.set(e,n);for(let[r,i]of Object.entries(e))Object.defineProperty(n,r,{value:as(i,t),enumerable:!0});return Object.freeze(n)}function os(e){return qo(e)?Jo(e.boneName)&&(e.parentName===null||Jo(e.parentName))&&Xo(e.displayIndex)&&Number.isSafeInteger(e.displayIndex)&&(e.displayName===null||Jo(e.displayName))&&typeof e.hidden==`boolean`&&[e.x,e.y,e.rotationDeg,e.scaleX,e.scaleY,e.zOrder].every(Xo)&&Xo(e.alpha)&&e.alpha>=0&&e.alpha<=1:!1}function ss(e){if(!qo(e)||!Jo(e.name)||!Zo(e.durationFrames)||!Xo(e.fps)||e.fps<=0||!Xo(e.scale)||typeof e.loop!=`boolean`||!Array.isArray(e.frames)||e.frames.length===0)return!1;let t=-1;for(let n of e.frames){if(!qo(n)||!Zo(n.frameIndex)||n.frameIndex<=t||n.frameIndex>=Math.max(1,e.durationFrames)||!Array.isArray(n.bones)||!Array.from(n.bones).every(os)||!Yo(n.events))return!1;let r=n.bones.map(e=>e.boneName);if(new Set(r).size!==r.length)return!1;t=n.frameIndex}return e.frames[0].frameIndex===0}function cs(e){let t=ts(e,`ERR_CLIP_JSON`);if(!t.ok)return t;let n=ft(t.value);if(!n.ok)return{ok:!1,code:`ERR_CLIP_SCHEMA`,issues:n.issues};let r=n.value;return!qo(r)||!ns(r.sourcePath,`.ExportJson`)||!Array.from(r.movements).every(ss)||new Set(r.movements.map(e=>e.name)).size!==r.movements.length||!Yo(r.danglingConfigRefs)||!Array.from(r.missingRefs).every(e=>qo(e)&&Jo(e.boneName)&&Jo(e.displayName)&&Jo(e.reason))?es(`ERR_CLIP_SCHEMA`,`bakedClip.metadata`):{ok:!0,value:as(r)}}function ls(e){return qo(e)?Jo(e.atlasId)&&ns(e.plistRel,`.plist`)&&ns(e.atlasJsonRel,`.json`)&&ns(e.textureRel,`.png`)&&(e.textureDiskRel===null||ns(e.textureDiskRel,`.png`))&&typeof e.textureCaseDiff==`boolean`&&(e.textureSize===null||$o(e.textureSize))&&Qo(e.status)&&Yo(e.frameNames)&&Yo(e.missingFrames)&&new Set(e.frameNames).size===e.frameNames.length&&(e.sha256===void 0||typeof e.sha256==`string`&&/^[0-9a-f]{64}$/.test(e.sha256)):!1}function us(e){return qo(e)&&Jo(e.clipId)&&ns(e.clipJsonRel,`.json`)&&Qo(e.status)}function ds(e){return qo(e)&&Jo(e.mapId)&&ns(e.mapJsonRel,`.json`)&&typeof e.sha256==`string`&&/^[0-9a-f]{64}$/.test(e.sha256)}function fs(e,t={}){let n=ts(e,`ERR_MANIFEST_JSON`);if(!n.ok)return n;let r=pt(n.value);if(!r.ok)return{ok:!1,code:`ERR_MANIFEST_SCHEMA`,issues:r.issues};let i=r.value;if(!qo(i)||i.datasetVersion!==`2026-11-30.1`)return es(`ERR_MANIFEST_SCHEMA`,`manifest.datasetVersion`);if(!Array.from(i.atlases).every(ls))return es(`ERR_ATLAS_ENTRY`,`manifest.atlases`);if(!Array.from(i.clips).every(us))return es(`ERR_CLIP_ENTRY`,`manifest.clips`);if(!Array.from(i.maps).every(ds))return es(`ERR_MAP_ENTRY`,`manifest.maps`);let a=as(i),o=new Map,s=new Map,c=new Map,l=new Map,u=[];for(let e of a.atlases){if(o.has(e.atlasId))return es(`ERR_ATLAS_ENTRY`,`atlas.duplicateId`);let t=$(e.textureRel),n=e.textureDiskRel===null?null:rs($(e.textureDiskRel)),r=rs(t),i=`${e.atlasId}.png`,a=e.textureCaseDiff||r!==i&&r.toLowerCase()===i.toLowerCase()||n!==null&&n!==r&&n.toLowerCase()===r.toLowerCase();a&&u.push({code:`case_mismatch`,targetId:e.atlasId}),o.set(e.atlasId,{entry:e,normalizedTextureUrl:t,normalizedAtlasJsonUrl:$(e.atlasJsonRel),caseMismatch:a,frameNames:new Set(e.frameNames),missingFrames:new Set(e.missingFrames)})}for(let e of a.clips){if(s.has(e.clipId))return es(`ERR_CLIP_ENTRY`,`clip.duplicateId`);s.set(e.clipId,e)}for(let e of a.maps){if(c.has(e.mapId))return es(`ERR_MAP_ENTRY`,`map.duplicateId`);c.set(e.mapId,e)}for(let e of t.bakedClips??[]){let t=cs(e);if(!t.ok)return t;let n=t.value;if(!s.has(n.clipId)||l.has(n.clipId))return es(`ERR_CLIP_ENTRY`,`clip.unlistedOrDuplicateId`);l.set(n.clipId,n)}let d=[...a.atlases,...a.clips],f=d.filter(e=>e.status===`missing_ref`).length,p=d.filter(e=>e.status===`degraded`).length,m=u.length;return(f!==a.missingRefCount||p!==a.degradedCount||m!==a.caseNormalizationCount)&&u.push({code:`count_mismatch`,targetId:`manifest`}),{ok:!0,value:{manifest:a,atlasesById:o,clipsById:s,mapsById:c,bakedClipsById:l,missingRefCount:f,degradedCount:p,caseMismatchCount:m,diagnostics:Object.freeze(u)}}}var ps=class extends Error{code;constructor(e){super(e),this.name=`AssetRuntimeError`,this.code=e}},ms=new Set([`AD_Theme1`,`ani_worldboss_theme1_small`,`ani_beforewar_blessing_ani`]),hs=new Set(Rn.flatMap(e=>e.lpobSlots.map(e=>e.lpobType))),gs=[`#4385B5`,`#E9AA43`,`#71B2B1`,`#A28ACA`,`#C67888`],_s=[`circle`,`diamond`,`triangle`,`rect`,`ring`];function vs(e,t=`frame`,n=56,r=56){let i=0,a=t===`tower`||t===`enemy`?e.split(`:`)[0]:e;for(let e=0;e<a.length;e+=1)i=Math.imul(i,31)+a.charCodeAt(e)>>>0;return Object.freeze({shape:t===`background`?`rect`:t===`slot`?`ring`:_s[i%_s.length],fillHex:gs[i%gs.length],strokeHex:`#202A36`,label:e,widthPx:n,heightPx:r})}function ys(e,t,n=2**53-1){return Number.isSafeInteger(e)&&e>=t&&e<=n}function bs(e,t){for(let n of e)if(n!==t&&n.toLowerCase()===t.toLowerCase())return!0;return!1}function xs(e){return typeof e==`object`&&!!e&&`manifest`in e&&`bakedClipsById`in e}var Ss=class{mode;pack;strictCaseMismatch;bindings;totalLookups=0;okCount=0;missingRefCount=0;degradedCount=0;caseMismatchCount=0;missingKeys=new Set;constructor(e){if(this.mode=e.mode,this.strictCaseMismatch=e.mode===`original`&&e.strictCaseMismatch===!0,this.bindings=new Map(e.mode===`original`?Object.entries(e.bindings??{}).map(([e,t])=>[e,{...t}]):[]),e.mode===`geometric_fallback`){this.pack=null;return}let t=xs(e.manifest)?e.manifest:null,n=fs(t?t.manifest:e.manifest,{bakedClips:e.bakedClips??(t?[...t.bakedClipsById.values()]:[])});if(!n.ok)throw new ps(n.code);if(n.value.manifest.packMode!==`original`)throw new ps(`ERR_PACK_MODE`);this.pack=n.value}get degraded(){return this.mode===`geometric_fallback`||this.degradedCount>0||this.missingRefCount>0}result(e,t,n,r,i=null,a=null,o=null,s=!1){return Object.freeze({key:e,status:t,atlasId:i,frameName:a,clipId:o,reason:r,caseMismatch:s,fallback:t===`ok`?null:n})}record(e){return this.totalLookups+=1,e.status===`ok`?this.okCount+=1:e.status===`degraded`?this.degradedCount+=1:(this.missingRefCount+=1,this.missingKeys.add(e.key)),e.caseMismatch&&(this.caseMismatchCount+=1),e}atlasFailure(e){return e.entry.status===`missing_ref`?`manifest_missing_ref`:e.entry.textureDiskRel===null||e.entry.textureSize===null?`missing_texture`:null}frame(e,t,n,r){let i=this.pack?.atlasesById.get(t);if(!i){let i=bs(this.pack?.atlasesById.keys()??[],t);return this.result(e,`missing_ref`,r,i?`case_mismatch`:`atlas_not_found`,t,n,null,i)}let a=this.atlasFailure(i);if(a||i.missingFrames.has(n))return this.result(e,`missing_ref`,r,a??`manifest_missing_frame`,t,n,null,i.caseMismatch);if(!i.frameNames.has(n)){let a=bs(i.frameNames,n);return this.result(e,`missing_ref`,r,a?`case_mismatch`:`frame_not_found`,t,n,null,a||i.caseMismatch)}let o=i.entry.status===`degraded`||this.strictCaseMismatch&&i.caseMismatch;return this.result(e,o?`degraded`:`ok`,r,o?i.caseMismatch&&this.strictCaseMismatch?`case_mismatch`:`manifest_degraded`:null,t,n,null,i.caseMismatch)}resolveFrame(e,t){let n=`frame:${e}:${t}`;return this.record(this.frame(n,e,t,vs(n)))}unverified(e,t,n){let r=this.bindings.get(t);if(!r)return this.result(e,`degraded`,n,`unverified_static_binding`);let i=this.frame(e,r.atlasId,r.frameName,n);return i.status===`missing_ref`?i:this.result(e,`degraded`,n,`unverified_static_binding`,i.atlasId,i.frameName,null,i.caseMismatch)}resolveTower(e,t=1,n=1){let r=`tower_${e}:${t}:${n}`,i=vs(r,`tower`),a=Zn(e),o;return o=!a||!ys(t,1,3)||!ys(n,1,3)?this.result(r,`missing_ref`,i,`unknown_tower_or_frame`):this.mode===`geometric_fallback`?this.result(r,`degraded`,i,`geometric_fallback`):a.assetProvenance.bindingStatus===`unverified_static_binding`?this.unverified(r,a.assetKey,i):this.frame(r,`TBottle`,`Bottle${t}${n}.png`,i),this.record(o)}resolveEnemy(e,t=1){let n=`enemy_${e}:${t}`,r=vs(n,`enemy`,32,32),i=Xt(e),a;return a=!i||!ys(t,1,3)?this.result(n,`missing_ref`,r,`unknown_enemy_or_frame`):this.mode===`geometric_fallback`?this.result(n,`degraded`,r,`geometric_fallback`):i.assetProvenance.bindingStatus===`unverified_static_binding`?this.unverified(n,i.assetKey,r):this.frame(n,`Monsters`,`LM${e-300}${t}.png`,r),this.record(a)}resolveLpob(e,t=1){let n=`lpob:${t}:${e}`,r=vs(n,`slot`,70,70),i;return i=t!==1||!ys(e,1)?this.result(n,`missing_ref`,r,`unknown_lpob`):this.mode===`geometric_fallback`?this.result(n,hs.has(e)?`degraded`:`missing_ref`,r,hs.has(e)?`geometric_fallback`:`unknown_lpob`):this.frame(n,`Objects`,`1_LP${e}.png`,r),this.record(i)}resolveSlot(e,t=`1001`){let n=`slot:${t}:${e}`,r=Hn(t)?.lpobSlots.find(t=>t.slotId===e),i=vs(n,`slot`,r?.width??70,r?.height??70);return this.record(r?this.mode===`geometric_fallback`?this.result(n,`degraded`,i,`geometric_fallback`):this.frame(n,`Objects`,`1_LP${r.lpobType}.png`,i):this.result(n,`missing_ref`,i,`unknown_slot`))}resolveBackground(e=1){let t=`background:${e}`,n=vs(t,`background`,910,490);return this.record(e===1?this.mode===`geometric_fallback`?this.result(t,`degraded`,n,`geometric_fallback`):this.frame(t,`Theme1_Bg`,`Theme1_bg.png`,n):this.result(t,`missing_ref`,n,`unknown_background`))}resolveTexture(e,t){let n=`texture:${e}:${t}`,r=vs(n),i=this.pack?.atlasesById.get(e);if(!i){let t=bs(this.pack?.atlasesById.keys()??[],e);return this.record(this.result(n,`missing_ref`,r,t?`case_mismatch`:`atlas_not_found`,e,null,null,t))}let a;try{a=is(t.includes(`/`)||t.includes(`\\`)?i.normalizedTextureUrl:i.normalizedTextureUrl.split(`/`).at(-1)??``,$(t))}catch{a={ok:!1,caseMismatch:!1,reason:`invalid_texture_url`}}let o=this.atlasFailure(i);return this.record(this.result(n,a.ok&&!o?`degraded`:`missing_ref`,r,a.reason??o??`texture_only_not_sprite`,e,null,null,a.caseMismatch||i.caseMismatch))}resolveClip(e){let t=`clip:${e}`,n=vs(t,`clip`);if(this.mode===`geometric_fallback`)return this.record(this.result(t,ms.has(e)?`degraded`:`missing_ref`,n,ms.has(e)?`geometric_fallback`:`clip_not_found`,null,null,e));let r=this.pack?.clipsById.get(e),i=this.pack?.bakedClipsById.get(e),a=!r&&bs(this.pack?.clipsById.keys()??[],e),o=`ok`,s=null;if(!r||r.status===`missing_ref`||!i||i.status===`missing_ref`||i.missingRefs.length>0?(o=`missing_ref`,s=a?`case_mismatch`:r?r.status===`missing_ref`?`manifest_missing_ref`:i?`clip_missing_ref`:`clip_not_loaded`:`clip_not_found`):(r.status===`degraded`||i.status===`degraded`||i.danglingConfigRefs.length>0||i.movements.length===0||i.movements.some(e=>e.scale<=0))&&(o=`degraded`,s=`clip_degraded`),i&&o!==`missing_ref`){let e=[...this.pack?.atlasesById.values()??[]],r=new Set(i.movements.flatMap(e=>e.frames.flatMap(e=>e.bones.filter(e=>!e.hidden&&e.displayIndex>=0&&e.displayName!==null).map(e=>e.displayName))));for(let i of r){let r=e.filter(e=>e.frameNames.has(i));if(r.length===0){let t=e.some(e=>bs(e.frameNames,i));a||=t,o=`missing_ref`,s=t?`case_mismatch`:`clip_display_not_loaded`;break}let c=this.frame(t,r[0].entry.atlasId,i,n);if(a||=c.caseMismatch,c.status===`missing_ref`){o=`missing_ref`,s=`clip_display_missing_ref`;break}(c.status===`degraded`||r.length>1)&&(o=`degraded`,s=r.length>1?`ambiguous_display_binding`:`clip_display_degraded`)}}return this.record(this.result(t,o,n,s,null,null,e,a))}getHealthSummary(){let e=Object.freeze([...this.missingKeys].sort());return Object.freeze({packMode:this.mode,totalLookups:this.totalLookups,okCount:this.okCount,missingRefCount:this.missingRefCount,degradedCount:this.degradedCount,caseMismatchCount:this.caseMismatchCount,missingKeys:e,missingRefs:e,degraded:this.degraded})}},Cs=new Map([{id:201,name:`瓶子炮`,atlasId:`TBottle`,framePrefix:`Bottle`,rotateHead:!0},{id:202,name:`太阳花`,atlasId:`TSun`,framePrefix:`Sun`,rotateHead:!1},{id:203,name:`雪球`,atlasId:`TSnowBall`,framePrefix:`SnowBall`,rotateHead:!0},{id:204,name:`汽油瓶`,atlasId:`TFirebottle`,framePrefix:`FBottle`,rotateHead:!0},{id:205,name:`冰冻星`,atlasId:`TBluestar`,framePrefix:`BStar`,rotateHead:!1},{id:206,name:`火箭`,atlasId:`TRocket`,framePrefix:`Rocket`,rotateHead:!0},{id:207,name:`雷达`,atlasId:`TSniper`,framePrefix:`Sniper`,rotateHead:!0},{id:208,name:`魔法球`,atlasId:`TBall`,framePrefix:`Ball`,rotateHead:!0},{id:209,name:`风扇`,atlasId:`TFan`,framePrefix:`Fan`,rotateHead:!0},{id:210,name:`毒气瓶`,atlasId:`TPoisonfog`,framePrefix:`Poisonfog`,rotateHead:!1},{id:211,name:`鱼刺`,atlasId:`TFish`,framePrefix:`Fish`,rotateHead:!0},{id:212,name:`多重箭`,atlasId:`TArrow`,framePrefix:`Arrow`,rotateHead:!0},{id:213,name:`回旋镖`,atlasId:`TBoomerang`,framePrefix:`Boomerang`,rotateHead:!0},{id:214,name:`蘑菇`,atlasId:`TMushroom`,framePrefix:`Mushroom`,rotateHead:!1},{id:215,name:`导弹`,atlasId:`TMissile`,framePrefix:`Missile`,rotateHead:!0},{id:216,name:`玩具飞机`,atlasId:`TPlane`,framePrefix:`Plane`,rotateHead:!0},{id:217,name:`船锚炸弹`,atlasId:`TAnchor`,framePrefix:`Anchor`,rotateHead:!0},{id:218,name:`拳套`,atlasId:`TGlove`,framePrefix:`Glove`,rotateHead:!0},{id:219,name:`月亮`,atlasId:`TMoon`,framePrefix:`Moon`,rotateHead:!1},{id:220,name:`章鱼`,atlasId:`TCuttle`,framePrefix:`Cuttle`,rotateHead:!0},{id:221,name:`冰锥`,atlasId:`TIceGun`,framePrefix:`IceGun`,rotateHead:!0},{id:222,name:`正电塔`,atlasId:`TAnode`,framePrefix:`Anode`,rotateHead:!0},{id:223,name:`负电塔`,atlasId:`TCathode`,framePrefix:`Cathode`,rotateHead:!0},{id:224,name:`手电筒`,atlasId:`TFlashLight`,framePrefix:`FlashLight`,rotateHead:!0},{id:225,name:`雪花`,atlasId:`TSnow`,framePrefix:`Snow`,rotateHead:!1},{id:226,name:`忍者镖`,atlasId:`TNinjastar`,framePrefix:`Ninjastar`,rotateHead:!0},{id:227,name:`便便`,atlasId:`TShit`,framePrefix:`Shit`,rotateHead:!0},{id:228,name:`悠悠球`,atlasId:`TYoyo`,framePrefix:`Yoyo`,rotateHead:!0},{id:229,name:`炸弹星`,atlasId:`TBombstar`,framePrefix:`Bombstar`,rotateHead:!1},{id:230,name:`爆弹塔`,atlasId:`TBombstar`,framePrefix:`Bombstar`,rotateHead:!0},{id:231,name:`乒乓球拍`,atlasId:`TTableTennis`,framePrefix:`TableTennis`,rotateHead:!0},{id:232,name:`小铃铛`,atlasId:`TSmallBell01`,framePrefix:`SmallBell`,rotateHead:!1},{id:300,name:`随机炮塔`,atlasId:`TRandom`,framePrefix:`TRandom`,rotateHead:!1}].map(e=>[e.id,e])),ws=[120,140,160,180,200,220,240,260,280,300,320,340,360,380,420],Ts=new Set([219,300]),Es=new Set([202,208,210,219,225,300]);function Ds(e,t=1){let n=Cs.get(e);if(!n)return null;let r=Math.max(1,Math.min(3,Math.round(t))),i=Ts.has(e)?1:r,a=Es.has(e)&&r===2?1:r,o=n.framePrefix,s=e===232?`TSmallBell`:n.atlasId;return{atlasId:n.atlasId,projectileAtlasId:s,baseFrame:`${o}-1${i}.png`,headFrame:`${o}${i}1.png`,fireFrames:[`${o}${i}1.png`,`${o}${i}2.png`,`${o}${i}3.png`],projectileFrame:e===300?`TRandom11.png`:`P${o}${a}1.png`,impactFrame:e===300?`TRandom12.png`:`P${o}01.png`,menuIconEnabled:`${o}01.png`,menuIconDisabled:`${o}00.png`,rotateHead:n.rotateHead}}function Os(e,t=1){let n=`LM1`;switch(e){case 301:case 358:n=`LM1`;break;case 302:n=`LM2`;break;case 303:n=`LM3`;break;case 304:n=`FLM1`;break;case 305:n=`FLM2`;break;case 306:n=`FTM1`;break;case 307:case 359:n=`LMS1`;break;case 308:n=`LMS2`;break;case 309:n=`LMS3`;break;case 310:n=`FLMS1`;break;case 311:n=`FLMS2`;break;case 312:case 360:n=`FTMS1`;break;default:n=e>=313&&e<=327?`BM1`:`LM1`}return{atlasId:t===1?`Monsters`:`Theme${t}_Monsters`,group:n,walkFrames:[`${n}1.png`,`${n}2.png`,`${n}3.png`],isBoss:n===`BM1`}}function ks(e){return{atlasId:`Theme${e}_Bg`,centerFrame:`Theme${e}_bg.png`,leftFrame:e===1?`Theme1_bg_l_03.png`:`Theme${e}_bg_l_1.png`,rightFrame:e===1?`Theme1_bg_r_011.png`:`Theme${e}_bg_r_1.png`}}function As(e,t){return{atlasId:e===1?`Objects`:`Theme${e}_Objects`,frameName:`${e}_LP${t}.png`}}function js(e){let t=Math.max(120,Math.round(e*2)),n=ws[0],r=Math.abs(t-n);for(let e of ws){let i=Math.abs(t-e);i<=r&&(n=e,r=i)}return`range_${n}.png`}function Ms(e){return`carrotHP_${Math.max(0,Math.min(10,Math.round(e)))}.png`}function Ns(e,t=1){let n=Math.max(1,Math.min(3,Math.round(t)));switch(e){case 201:return{towerId:e,atlasId:`TBottle`,attackArchetype:`projectile`,projectileFrames:[`PBottle${n}1.png`,`PBottle${n}2.png`,`PBottle${n}3.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PBottle01.png`,`PBottle02.png`]};case 202:return{towerId:e,atlasId:`TSun`,attackArchetype:`aoe_ring`,projectileFrames:[],attackRingFrames:n===3?[`PSun31.png`,`PSun32.png`,`PSun33.png`,`PSun34.png`,`PSun35.png`]:[`PSun11.png`,`PSun12.png`,`PSun13.png`,`PSun14.png`,`PSun15.png`],beamFrames:[],impactFrames:[`PSun01.png`,`PSun02.png`,`PSun03.png`,`PSun04.png`,`PSun05.png`,`PSun06.png`,`PSun07.png`,`PSun08.png`,`PSun09.png`]};case 203:return{towerId:e,atlasId:`TSnowBall`,attackArchetype:`projectile`,projectileFrames:[`PSnowBall${n}1.png`,`PSnowBall${n}2.png`,`PSnowBall${n}3.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PSnowBall01.png`,`PSnowBall02.png`,`PSnowBall03.png`],statusOverlayFrame:`PSnowBall-11.png`};case 204:return{towerId:e,atlasId:`TFirebottle`,attackArchetype:`beam`,projectileFrames:[],attackRingFrames:[],beamFrames:[`PFBottle${n}1.png`,`PFBottle${n}2.png`],impactFrames:[`PFBottle01.png`,`PFBottle02.png`]};case 205:return{towerId:e,atlasId:`TBluestar`,attackArchetype:`aoe_ring`,projectileFrames:[`PBStar${n}1.png`],attackRingFrames:[`PBStar01.png`,`PBStar02.png`,`PBStar03.png`,`PBStar04.png`,`PBStar05.png`,`PBStar06.png`],beamFrames:[],impactFrames:[`PBStar01.png`,`PBStar02.png`,`PBStar03.png`,`PBStar04.png`,`PBStar05.png`,`PBStar06.png`],statusOverlayFrame:`PBStar-21.png`};case 206:return{towerId:e,atlasId:`TRocket`,attackArchetype:`projectile`,projectileFrames:[`PRocket${n}1.png`,`PRocket${n}2.png`,`PRocket${n}3.png`,`PRocket${n}4.png`,`PRocket${n}5.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PRocket01.png`,`PRocket02.png`],trailFrames:[`PRocket-11.png`,`PRocket-12.png`,`PRocket-13.png`,`PRocket-14.png`,`PRocket-15.png`,`PRocket-16.png`]};case 207:return{towerId:e,atlasId:`TSniper`,attackArchetype:`projectile`,projectileFrames:[`PSniper${n}1.png`,`PSniper${n}2.png`,`PSniper${n}3.png`,`PSniper${n}4.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PSniper01.png`,`PSniper02.png`,`PSniper03.png`],critFrames:[`PSniper${n}-1.png`,`PSniper${n}-2.png`,`PSniper${n}-3.png`]};case 208:return{towerId:e,atlasId:`TBall`,attackArchetype:`beam`,projectileFrames:[],attackRingFrames:[],beamFrames:n===3?[`PBall31.png`,`PBall32.png`,`PBall33.png`,`PBall34.png`]:[`PBall11.png`,`PBall12.png`,`PBall13.png`,`PBall14.png`],impactFrames:[`PBall01.png`,`PBall02.png`]};case 209:return{towerId:e,atlasId:`TFan`,attackArchetype:`projectile`,projectileFrames:n===3?[`PFan31.png`,`PFan32.png`]:[`PFan${n}1.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PFan01.png`,`PFan02.png`]};case 213:return{towerId:e,atlasId:`TBoomerang`,attackArchetype:`boomerang`,projectileFrames:[`PBoomerang${n}1.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PBoomerang01.png`,`PBoomerang02.png`]};case 214:return{towerId:e,atlasId:`TMushroom`,attackArchetype:`aoe_ring`,projectileFrames:[],attackRingFrames:[`PMushroom${n}1.png`,`PMushroom${n}2.png`,`PMushroom${n}3.png`,`PMushroom${n}4.png`,`PMushroom${n}5.png`],beamFrames:[],impactFrames:[`PMushroom01.png`,`PMushroom02.png`,`PMushroom03.png`],statusOverlayFrame:`PMushroom-11.png`};case 215:return{towerId:e,atlasId:`TMissile`,attackArchetype:`projectile`,projectileFrames:[`PMissile${n}1.png`,`PMissile${n}2.png`,`PMissile${n}3.png`,`PMissile${n}4.png`],attackRingFrames:[],beamFrames:[],impactFrames:[`PMissile01.png`,`PMissile02.png`,`PMissile03.png`,`PMissile04.png`]};default:{let t=Ds(e,n);return t?{towerId:e,atlasId:t.projectileAtlasId,attackArchetype:t.rotateHead?`projectile`:`aoe_ring`,projectileFrames:t.rotateHead?[t.projectileFrame]:[],attackRingFrames:t.rotateHead?[]:[t.projectileFrame],beamFrames:[],impactFrames:[t.impactFrame]}:null}}}function Ps(e){return Vo(e).ok||Uo(e).ok||Go(e).ok}var Fs=`carrot3.m1.save`,Is=class{evidenceSequence=0;storage;key;constructor(e,t=Fs){this.storage=e,this.key=t}preserve(e,t){let n;do n=`${this.key}.corrupt.${Date.now()}.${++this.evidenceSequence}.${t}`;while(this.storage.getItem(n)!==null);this.storage.setItem(n,e)}save(e){if(!Ps(e))throw Error(`ERR_SAVE_INVALID_WRITE`);let t=this.storage.getItem(this.key);if(t!==null&&Ps(t)){for(let e=3;e>=2;--e){let t=this.storage.getItem(`${this.key}.bak.${e-1}`);if(t===null)continue;let n=`${this.key}.bak.${e}`,r=this.storage.getItem(n);r!==null&&!Ps(r)&&this.preserve(r,`backup${e}`),Ps(t)&&this.storage.setItem(n,t)}let e=this.storage.getItem(`${this.key}.bak.1`);e!==null&&!Ps(e)&&this.preserve(e,`backup1`),this.storage.setItem(`${this.key}.bak.1`,t)}else t!==null&&this.preserve(t,`primary`);this.storage.setItem(this.key,e)}load(e){let t=[],n=[`primary`,`backup1`,`backup2`,`backup3`];for(let r=0;r<n.length;r+=1){let i=r===0?this.key:`${this.key}.bak.${r}`;try{let a=this.storage.getItem(i);if(a===null)continue;let o=0;try{o=Number(JSON.parse(a).schemaVersion)}catch{}let s=o>=5?Go(a):o===4?Uo(a):Vo(a);if(!s.ok){t.push(`${n[r]}: ${s.code}`);continue}let c=s.envelope.payload.simSnapshot,l=JSON.parse(a);return o>=4&&l.payload?.autochess!==void 0&&(c.autochess=l.payload.autochess),e?.(c),{ok:!0,snapshot:c,source:n[r],warnings:t}}catch(e){t.push(`${n[r]}: ${String(e)}`)}}return{ok:!1,warnings:t}}exportJson(){let e=this.storage.getItem(this.key);return e===null||!Ps(e)?null:e}importJson(e){let t=Go(e);if(!t.ok)return{ok:!1,code:t.code};try{return this.save(JSON.stringify(t.envelope)+`
`),{ok:!0,migratedFrom:t.migratedFrom}}catch(e){return{ok:!1,code:e instanceof Error?e.message:`ERR_SAVE_QUOTA`}}}clearAllProgress(){let e=this.storage;for(let t of[this.key,`${this.key}.bak.1`,`${this.key}.bak.2`,`${this.key}.bak.3`])typeof e.removeItem==`function`?e.removeItem(t):this.storage.setItem(t,``)}};function Ls(e,t,n,r=!0){if(e.phase===`victory`||e.phase===`defeat`)return{code:`ERR_CMD_STAGE_ENDED`,message:`关卡已结束，无法执行该操作`};let i=n?.[t]??0,a=e.pendingCommands.some(e=>e.type===`UseProp`&&e.propId===t);if(i>e.tick||a)return{code:`ERR_PROP_COOLDOWN`,message:`⏳ 道具冷却中，剩余 ${i>e.tick?Math.ceil((i-e.tick)/60):Math.ceil((sr[t]?.cooldownMs??3e4)/1e3)}s`};let o=e.autochess;if(!o||(o.props[t]??0)<=0)return{code:`ERR_PROP_EMPTY`,message:`该道具库存不足`};if(t===`heal`){if(r&&e.carrotHpFp>=e.carrotMaxHpFp)return{code:`ERR_CARROT_FULL_HP`,message:`💚 萝卜已满血，无需使用急救`}}else if(e.monsters.length===0)return{code:`ERR_PROP_EMPTY`,message:`当前场上暂无可作用的目标`};return null}function Rs(e,t,n){if(e===`ERR_PROP_COOLDOWN`||/on cooldown until tick/i.test(t)){let e=/until tick\s+(\d+)/i.exec(t);if(e){let t=Number(e[1]);return`⏳ 道具冷却中，剩余 ${Math.max(1,Math.ceil((t-n)/60))}s`}return`⏳ 道具冷却中，请稍后再试`}return e===`ERR_PROP_EMPTY`||/no live target for prop/i.test(t)?/no live target/i.test(t)?`当前场上暂无可作用的目标`:`该道具库存不足`:e===`ERR_CMD_STAGE_ENDED`?`关卡已结束，无法执行该操作`:t}var zs=Object.freeze({Object:Object.freeze({frequency:[660,440],type:`sine`,duration:.09,peak:.12}),Monster:Object.freeze({frequency:[520,260],type:`triangle`,duration:.13,peak:.14}),LittleBoss:Object.freeze({frequency:[300,180,120],type:`sawtooth`,duration:.2,peak:.16}),BigBoss:Object.freeze({frequency:[160,90,55],type:`square`,duration:.3,peak:.18})});function Bs(e){return Object.prototype.hasOwnProperty.call(zs,e)}function Vs(e){return e.lastPlayed!==null&&Object.freeze(e.lastPlayed),Object.freeze(e.byTier),Object.freeze(e)}function Hs(){let e=globalThis.AudioContext;if(!e)return null;try{return new e}catch{return null}}var Us=class{context;muted=!1;disposed=!1;totalPlayed=0;byTier={Object:0,Monster:0,LittleBoss:0,BigBoss:0};lastPlayed=null;resumePending=!1;contextFactory;onUnlocked;constructor(e={}){if(this.contextFactory=e.contextFactory??Hs,this.onUnlocked=e.onUnlocked,typeof window<`u`){let e=()=>{this.resume()};window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e),this.unlock=e}}unlock;getContext(){return this.disposed?null:(this.context===void 0&&(this.context=this.contextFactory()),this.context??null)}resume(){let e=this.getContext();if(e&&e.state===`suspended`&&!this.resumePending){this.resumePending=!0;try{Promise.resolve(e.resume()).then(()=>{this.onUnlocked?.()}).catch(()=>{}).finally(()=>{this.resumePending=!1})}catch{this.resumePending=!1}}}setMuted(e){this.muted=!!e}playKillSfx(e,t,n){if(this.disposed||this.muted||!Bs(e))return;let r=this.getContext();if(!r)return;if(r.state===`suspended`){this.resume();return}if(r.state!==`running`)return;let i=zs[e];try{let e=r.currentTime,t=r.createOscillator(),n=r.createGain();t.type=i.type;let[a,...o]=i.frequency;t.frequency.setValueAtTime(a,e);for(let[n,r]of o.entries())t.frequency.setValueAtTime(r,e+i.duration*(n+1)/(o.length+1));n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(i.peak,e+.012),n.gain.exponentialRampToValueAtTime(1e-4,e+i.duration),t.connect(n),n.connect(r.destination),t.start(e),t.stop(e+i.duration+.01)}catch{return}this.totalPlayed++,this.byTier[e]++,this.lastPlayed=Object.freeze({tier:e,monsterId:t,tick:n})}getTelemetry(){return Vs({supported:this.getContext()!==null,muted:this.muted,totalPlayed:this.totalPlayed,byTier:{...this.byTier},lastPlayed:this.lastPlayed})}reset(){this.totalPlayed=0,this.byTier={Object:0,Monster:0,LittleBoss:0,BigBoss:0},this.lastPlayed=null,this.resumePending=!1}dispose(){if(!this.disposed){if(this.disposed=!0,this.unlock&&typeof window<`u`&&(window.removeEventListener(`pointerdown`,this.unlock),window.removeEventListener(`keydown`,this.unlock)),this.context)try{this.context.close().catch(()=>{})}catch{}this.context=null,this.reset()}}};function Ws(e){if(e&&typeof e==`object`&&!Object.isFrozen(e)){for(let t of Object.values(e))Ws(t);Object.freeze(e)}return e}var Gs={unitDefs:rr,shopOddsByLevel:{...cr},xpTable:{...lr},synergies:ar,propConfig:{slow:600,bomb:2e3,heal:5},peachCoreDropWaves:dr};function Ks(e,t,n,r){let i=Number(e.split(`_`)[1])||1,a=Math.min(3,Math.max(0,i-1));return t===`prep`?14+a*2:r>0&&n>=r-1?Math.min(19,16+a):n>=2?Math.min(16,13+a):Math.min(13,10+a)}var qs=class{core;seq=1;accumulator=0;previousTime=null;cachedSnapshot;ui={paused:!1,selectedSlotId:null,selectedTowerEntityId:null};resolver;onChange=()=>{};assetDiagnostics;hasOriginalPack;saves;sfx;audio;m2Enabled;starterKit;autoWave;autoWaveCountdownTicks=null;autoWaveAccumulatorMs=0;lastCountdownSpokenSec=null;iceStormUntilMs=0;bombFlashUntilMs=0;selectedBenchUnitId=null;bgmStarted=!1;focusedObstacleId=null;obstacleStates=new Map;obstacleTowerCooldowns=new Map;obstacleVisualProjectiles=[];nextObstacleProjId=9e5;obstacleCoinPopups=[];killVfxEvents=[];explosionVfxEvents=[];combatAttackVfxEvents=[];combatHitVfxEvents=[];nextCombatVfxEventId=1;obstacleFireTicks=new Map;seenProjectileIds=new Set;lastMonsterCoords=new Map;lastPeachCoreCount=0;nextTaotaoId=2;taotaoWildcards=[{id:1,star:1}];constructor(e,t=new Ss({mode:`geometric_fallback`}),n=!1,r=[],i={},a={}){this.saves=e,this.m2Enabled=a.enableM2===!0,this.starterKit=a.starterKit===!0,this.autoWave=a.autoWave===!0,a.initialPaused&&(this.ui={...this.ui,paused:!0}),this.core=this.newCore(`1_1`,`original`),this.initM2StageStarter(),this.cachedSnapshot=this.core.snapshot(),this.autoWave&&(this.autoWaveCountdownTicks=Ks(this.cachedSnapshot.stageId,`prep`,0,this.cachedSnapshot.totalWaves)*60,this.lastCountdownSpokenSec=null,this.autoWaveAccumulatorMs=0),this.initStageObstacles(),this.resolver=t,this.hasOriginalPack=n,this.assetDiagnostics=r,this.sfx=new Us(i),this.audio=new li({enabled:a.hasAudioPack===!0}),this.restoreAudioPrefs();let o=this.starterKit?this.saves.load():{ok:!1,warnings:[]};if(o.ok)try{let e=o.snapshot.autochess!==void 0;this.core=Do.fromSnapshot({...o.snapshot,...e?{m2Config:Gs}:{}},G),this.cachedSnapshot=this.core.snapshot(),this.initStageObstacles(),this.restoreAuxState(this.cachedSnapshot.stageId)}catch{}}initStageObstacles(){this.focusedObstacleId=null,this.obstacleStates.clear(),this.obstacleTowerCooldowns.clear(),this.obstacleVisualProjectiles=[],this.obstacleCoinPopups=[],this.killVfxEvents=[],this.explosionVfxEvents=[],this.combatAttackVfxEvents=[],this.combatHitVfxEvents=[],this.obstacleFireTicks.clear(),this.seenProjectileIds.clear(),this.lastMonsterCoords.clear(),this.lastPeachCoreCount=this.cachedSnapshot.autochess?.peachCore.count??0;for(let e of this.map().obstacles){if(e.kind!==`SCENERY_OBSTACLE`)continue;let t=e.cells.length,n=t>=4?6e3:t>=2?3600:2e3,r=t>=4?180:t>=2?100:50,i=e.hp??n,a=e.rewardMoney??r;this.obstacleStates.set(e.id,{id:e.id,x:e.x+e.width/2,y:e.y+e.height/2,hp:i,maxHp:i,alive:!0,lastHitTick:-999,rewardGold:a})}}focusObstacle(e){if(this.ensureBgm(),e===null||this.focusedObstacleId===e){this.focusedObstacleId=null,this.onChange();return}let t=this.obstacleStates.get(e);!t||!t.alive?(this.focusedObstacleId=null,this.onChange()):(this.focusedObstacleId=e,this.audio.playEvent(`focus_target`),this.onChange())}getFocusedObstacleId(){return this.focusedObstacleId}getObstacleRuntimeStates(){return[...this.obstacleStates.values()].map(e=>({id:e.id,x:e.x,y:e.y,hp:e.hp,maxHp:e.maxHp,alive:e.alive,lastHitTick:e.lastHitTick,rewardGold:e.rewardGold}))}getObstacleVisualProjectiles(){return this.obstacleVisualProjectiles.map(e=>({entityId:e.id,sourceTowerEntityId:e.towerEntityId,sourceTowerId:e.towerId,targetMonsterEntityId:null,xFp:Math.round(e.x*j),yFp:Math.round(e.y*j),targetXFp:Math.round(e.tx*j),targetYFp:Math.round(e.ty*j),speedFp:Math.round(e.speedPxPerTick*60*j),damageFp:0,splashRadiusPx:0,slowRatioFp:0,slowTicks:0,alive:!0}))}drainObstacleCoinPopups(){if(this.obstacleCoinPopups.length===0)return[];let e=this.obstacleCoinPopups;return this.obstacleCoinPopups=[],e}stepObstacleFocusCombat(e){let t=[];for(let e of this.obstacleVisualProjectiles){let n=e.tx-e.x,r=e.ty-e.y,i=Math.hypot(n,r);i<=e.speedPxPerTick||(e.x+=n/i*e.speedPxPerTick,e.y+=r/i*e.speedPxPerTick,t.push(e))}if(this.obstacleVisualProjectiles=t,this.focusedObstacleId===null)return;let n=this.obstacleStates.get(this.focusedObstacleId);if(!n||!n.alive){this.focusedObstacleId=null;return}let r=this.core.snapshot();for(let t of r.towers){let r=(G.getTower(t.towerId)??G.getTower(201))?.levels[Math.max(0,Math.min(2,t.level-1))],i=r?.rangePx??190,a=r?.power??25,o=Math.max(12,Math.round((r?.attackFreqMs??600)/1e3*60));if(Math.hypot(t.x-n.x,t.y-n.y)>i+35||e<(this.obstacleTowerCooldowns.get(t.entityId)??0))continue;this.obstacleTowerCooldowns.set(t.entityId,e+o),t.towerId===202||t.towerId===204||t.towerId===205||t.towerId===208||t.towerId===214?(this.combatAttackVfxEvents.length>=200&&this.combatAttackVfxEvents.shift(),this.combatAttackVfxEvents.push({id:this.nextCombatVfxEventId++,tick:e,towerEntityId:t.entityId,towerId:t.towerId,level:t.level,originX:t.x,originY:t.y,targetX:n.x,targetY:n.y,targetMonsterEntityId:null,rangePx:i,hasSimProjectile:!1,applyRoadOffset:!1})):this.obstacleVisualProjectiles.push({id:this.nextObstacleProjId++,towerEntityId:t.entityId,towerId:t.towerId,x:t.x,y:t.y,tx:n.x,ty:n.y,speedPxPerTick:14});let s=a*2;if(n.hp=Math.max(0,n.hp-s),n.lastHitTick=e,this.combatHitVfxEvents.length>=200&&this.combatHitVfxEvents.shift(),this.combatHitVfxEvents.push({id:this.nextCombatVfxEventId++,tick:e,targetKind:`obstacle`,targetEntityId:n.id,x:n.x,y:n.y,damage:s,sourceTowerId:t.towerId,sourceLevel:t.level,isSlowHit:t.towerId===203||t.towerId===205||t.towerId===214,applyRoadOffset:!1}),this.obstacleFireTicks.set(t.entityId,e),this.audio.playTowerFire(t.towerId),n.hp<=0){n.alive=!1,this.focusedObstacleId=null,this.core.addBonusGold(n.rewardGold),this.unlockObstacleBuildSlots(n);let t=``,r=this.map().obstacles.find(e=>e.id===n.id);if(r?.hiddenType!==void 0&&r.cells.length>0){let e=Ko(r.hiddenType,this.core.getLoadedStage().stage.openTurretIds);if(e.towerId!==null){if(this.core.spawnHiddenTowerAtCell(r.cells[0],e.towerId).ok){let r=G.getTower(e.towerId);t=`🎉 清除障碍 +${n.rewardGold} 金币，发现隐藏炮塔【${r?.name??e.towerId}】！`,this.audio.playEvent(`build_tower`)}}else e.bonusGold>0&&(this.core.addBonusGold(e.bonusGold),t=`💥 清除障碍 +${n.rewardGold} 金币，获得隐藏宝藏 +${e.bonusGold} 金币！`)}this.obstacleCoinPopups.push({x:n.x,y:n.y,gold:n.rewardGold,tick:e}),this.explosionVfxEvents.push({x:n.x,y:n.y,scale:1.15,tick:e}),this.audio.playEvent(`obstacle_die`),this.ui={...this.ui,saveStatus:{tone:`success`,message:t||`💥 清除障碍 +${n.rewardGold} 金币，已解锁新可建塔位！`}},this.persistAutoSave(`wave_end`);break}}}unlockObstacleBuildSlots(e){let t=this.core.getLoadedStage(),n=t?.buildSpaceGrid;if(n){let r=n.unlockCellsFromObstacle(e.id);if(r.length>0){this.core.unlockBuildSlotsFromCells(r,t.map.grid.tileWidth||70);return}}this.core.unlockBuildSlotNear(e.x,e.y)}restoreAudioPrefs(){if(globalThis.localStorage!==void 0)try{let e=globalThis.localStorage.getItem(`carrot3_audio_prefs_v1`);if(!e)return;let t=JSON.parse(e),n=!!t.bgmMuted,r=!!t.sfxMuted;this.audio.setBgmMuted(n),this.audio.setSfxMuted(r),this.ui={...this.ui,bgmMuted:n,sfxMuted:r}}catch{}}persistAudioPrefs(e,t){if(globalThis.localStorage!==void 0)try{globalThis.localStorage.setItem(`carrot3_audio_prefs_v1`,JSON.stringify({bgmMuted:e,sfxMuted:t}))}catch{}}drainKillVfxEvents(){if(this.killVfxEvents.length===0)return[];let e=this.killVfxEvents;return this.killVfxEvents=[],e}drainExplosionVfxEvents(){if(this.explosionVfxEvents.length===0)return[];let e=this.explosionVfxEvents;return this.explosionVfxEvents=[],e}drainCombatAttackVfxEvents(){if(this.combatAttackVfxEvents.length===0)return[];let e=this.combatAttackVfxEvents;return this.combatAttackVfxEvents=[],e}drainCombatHitVfxEvents(){if(this.combatHitVfxEvents.length===0)return[];let e=this.combatHitVfxEvents;return this.combatHitVfxEvents=[],e}getObstacleFireTicks(){return this.obstacleFireTicks}initM2StageStarter(){this.m2Enabled&&this.starterKit&&(this.core.grantM2Props({slow:1,bomb:1,heal:1}),this.core.enqueueCommand({type:`Reroll`,costFp:0,tick:0,seq:this.seq++}),this.core.stepTick())}persistAuxState(e){if(this.starterKit&&globalThis.localStorage!==void 0)try{let t=[...this.obstacleStates.values()].filter(e=>!e.alive).map(e=>e.id);globalThis.localStorage.setItem(`carrot3_aux_state_v1`,JSON.stringify({stageId:e,taotaoWildcards:this.taotaoWildcards,lastPeachCoreCount:this.lastPeachCoreCount,nextTaotaoId:this.nextTaotaoId,destroyedObstacleIds:t}))}catch{}}restoreAuxState(e){if(this.starterKit&&globalThis.localStorage!==void 0)try{let t=globalThis.localStorage.getItem(`carrot3_aux_state_v1`);if(!t){this.taotaoWildcards=[{id:1,star:1}],this.selectedBenchUnitId=null;return}let n=JSON.parse(t);if(n.stageId!==e){this.taotaoWildcards=[{id:1,star:1}],this.selectedBenchUnitId=null;return}if(Array.isArray(n.taotaoWildcards)&&(this.taotaoWildcards=n.taotaoWildcards),typeof n.lastPeachCoreCount==`number`&&(this.lastPeachCoreCount=n.lastPeachCoreCount),typeof n.nextTaotaoId==`number`&&(this.nextTaotaoId=n.nextTaotaoId),Array.isArray(n.destroyedObstacleIds))for(let e of n.destroyedObstacleIds){let t=this.obstacleStates.get(e);t&&(t.hp=0,t.alive=!1,this.unlockObstacleBuildSlots(t))}}catch{}}persistAutoSave(e=`wave_end`){if(this.starterKit)try{let t=this.core.snapshot(),n=t.autochess?Lo(Ho(t,t.autochess,e)):Lo(Io(t,e));this.saves.save(n),this.persistAuxState(t.stageId)}catch{}}coreOptions(e,t){return{repository:G,stageId:e,rulesetId:t,levelSeed:641,runSeed:9251,...this.m2Enabled?{m2Config:Gs}:{}}}newCore(e,t){return new Do(this.coreOptions(e,t))}snapshot(){return this.cachedSnapshot}get nextSequence(){return this.seq}get isM2Enabled(){return this.m2Enabled}enableM2(e){this.m2Enabled!==e&&(this.m2Enabled=e,this.resetStage(this.cachedSnapshot.stageId))}m2State(){return this.cachedSnapshot.autochess}m2ViewModel(){let e=this.m2State();if(this.m2Enabled&&e!==void 0)return wr(e,this.cachedSnapshot.goldFp,this.selectedBenchUnitId,{taotaoCount:this.taotaoWildcards.length,carrotHpFp:this.cachedSnapshot.carrotHpFp,carrotMaxHpFp:this.cachedSnapshot.carrotMaxHpFp,currentTick:this.cachedSnapshot.tick,propCooldownUntilTick:this.core.getPropCooldownUntilTick()})}getTaotaoWildcards(){return this.taotaoWildcards}ensureBgm(){if(this.bgmStarted)return;this.bgmStarted=!0;let e=Number(this.cachedSnapshot.stageId.split(`_`)[0])||1;this.audio.playBgm(e)}getSelectedBenchUnitId(){return this.selectedBenchUnitId}deployBenchUnit(e,t){return this.ensureBgm(),this.deployBenchUnitToSlot(e,t)}deployBenchUnitToSlot(e,t){if(!this.m2Enabled)return!1;let n=this.core.deployAutoChessUnit(e,t);return n.ok?(this.selectedBenchUnitId=null,this.audio.playEvent(`build_tower`),this.ui={...this.ui,selectedSlotId:null,selectedTowerEntityId:null},this.persistAutoSave(`wave_end`),this.changed(),!0):(this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:n.message,code:n.code}},this.onChange(),!1)}selectBenchUnit(e){this.ensureBgm(),e===null?(this.selectedBenchUnitId=null,this.onChange()):(this.m2State()?.bench??[]).filter(e=>e.location===`bench`).some(t=>t.instanceId===e)?typeof this.ui.selectedSlotId==`number`&&this.ui.selectedTowerEntityId===null&&this.deployBenchUnitToSlot(e,this.ui.selectedSlotId)||(this.selectedBenchUnitId=this.selectedBenchUnitId===e?null:e,this.audio.playEvent(`ui_click`),this.onChange()):(this.selectedBenchUnitId=null,this.onChange())}sellSelectedBenchUnit(){if(this.selectedBenchUnitId===null)return;let e=this.selectedBenchUnitId;this.selectedBenchUnitId=null,this.audio.playEvent(`sell_tower`),this.m2Command({type:`SellUnit`,unitId:e})}canMergeUpgradeTower(e){let t=this.cachedSnapshot.towers.find(t=>t.entityId===e),n=this.m2State();if(!t||!n||t.level>=3||t.linkedUnitId===void 0)return{eligible:!1,matchingBenchIds:[],currentStar:t?.level??1,nextStar:null,benchMatchCount:0};let r=n.bench.filter(e=>e.location===`bench`&&e.unitDefId===t.towerId&&e.star===t.level).map(e=>e.instanceId);return{eligible:r.length>=2,matchingBenchIds:r.slice(0,2),currentStar:t.level,nextStar:t.level+1,benchMatchCount:r.length}}mergeUpgradeTower(e){this.ensureBgm();let t=this.cachedSnapshot.towers.find(t=>t.entityId===e),n=this.canMergeUpgradeTower(e);if(!n.eligible||n.matchingBenchIds.length<2){this.audio.playEvent(`ui_error`);let e=!!(t&&t.linkedUnitId===void 0),r=!!(t&&t.linkedUnitId!==void 0&&t.level>=3);return this.ui={...this.ui,saveStatus:{tone:`warning`,message:e?`预设/隐藏炮塔不支持合星升级`:r?`该炮塔已达最高 3★，无需继续升星`:`需要备战席有 2 个 ${n.currentStar}★ 同名棋子才能升星（当前 ${n.benchMatchCount}/2）`,code:`ERR_MERGE_INVALID`}},this.onChange(),!1}let r=this.core.mergeBoardTowerWithBench(e,[n.matchingBenchIds[0],n.matchingBenchIds[1]]);return r.ok?(this.audio.playEvent(`taotao_starup`),this.ui={...this.ui,saveStatus:{tone:`success`,message:`✨ 三合一升星成功！已升至 ${r.nextStar}★`}},this.persistAutoSave(`wave_end`),this.changed(),!0):(this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:r.message,code:r.code}},this.onChange(),!1)}toggleShopLock(){if(this.ensureBgm(),!this.m2Enabled)return;let e=this.core.toggleM2ShopLock();this.audio.playEvent(`ui_click`),this.ui={...this.ui,saveStatus:{tone:`success`,message:e?`🔒 商店已锁定，下波保留当前卡牌`:`🔓 商店已解锁`}},this.persistAutoSave(`wave_end`),this.changed()}autoMergeBench(){let e=this.core.snapshot(),t=e.autochess?.bench;if(!t||e.pendingCommands.some(e=>e.type===`Merge`))return;let n=new Map,r=null;for(let e of t){if(e.location!==`bench`||e.star>=3)continue;let t=`${e.unitDefId}:${e.star}`,i=n.get(t)??[];if(i.push(e.instanceId),n.set(t,i),i.length===3){r=[i[0],i[1],i[2]];break}}r&&this.core.enqueueCommand({type:`Merge`,unitIds:r,tick:e.tick,seq:this.seq++}).ok&&(this.audio.playEvent(`taotao_starup`),this.ui={...this.ui,saveStatus:{tone:`success`,message:`✨ 3合1 升星成功！`}})}transformTaotao(e,t){let n=this.taotaoWildcards.find(t=>t.id===e);if(!n)return!1;let r=this.core.transformTaotao(t,n.star);return this.ensureBgm(),r.ok?(this.audio.playEvent(`taotao_starup`),this.taotaoWildcards=this.taotaoWildcards.filter(t=>t.id!==e),this.autoMergeBench(),this.persistAutoSave(`wave_end`),this.changed(),!0):(this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:r.message,code:r.code}},this.onChange(),!1)}m2Command(e){if(!this.m2Enabled||this.m2State()===void 0){this.ui={...this.ui,saveStatus:{tone:`warning`,message:`M2 commands require opt-in M2 mode.`,code:`ERR_CMD_NOT_ENABLED_IN_M1`}},this.onChange();return}if(e.type===`BuyUnit`&&this.m2State().bench.filter(e=>e.location===`bench`).length+this.taotaoWildcards.length>=8&&this.m2State().bench.filter(t=>t.location===`bench`&&t.unitDefId===e.unitDefId&&t.star===1).length<2){this.ui={...this.ui,saveStatus:{tone:`warning`,message:`备战席已满（含桃桃占格）`,code:`ERR_SLOT_OCCUPIED`}},this.onChange();return}if(this.ensureBgm(),this.cachedSnapshot.phase===`victory`||this.cachedSnapshot.phase===`defeat`){this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:`关卡已结束，无法执行该操作`,code:`ERR_CMD_STAGE_ENDED`}},this.onChange();return}if(e.type===`UseProp`){let t=Ls(this.cachedSnapshot,e.propId,this.core.getPropCooldownUntilTick(),this.starterKit);if(t){this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:t.message,code:t.code}},this.onChange();return}}let t=this.core.enqueueCommand({...e,tick:this.cachedSnapshot.tick,seq:this.seq++});if(!t.ok)this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:Rs(t.code,t.message,this.cachedSnapshot.tick),code:t.code}};else{let t;if(this.starterKit&&(this.cachedSnapshot.phase===`prep`||this.cachedSnapshot.phase===`between_waves`||e.type===`BuyXP`||e.type===`Reroll`)&&(t=this.core.stepTick().outcomes.find(e=>!e.ok)),t)this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:Rs(t.code,t.message,this.cachedSnapshot.tick),code:t.code}};else if(e.type===`BuyUnit`||e.type===`Merge`)this.audio.playEvent(e.type===`Merge`?`taotao_starup`:`ui_click`),this.autoMergeBench(),this.starterKit&&(this.cachedSnapshot.phase===`prep`||this.cachedSnapshot.phase===`between_waves`)&&this.core.stepTick();else if(e.type===`Reroll`)this.audio.playEvent(`ui_click`);else if(e.type===`BuyXP`){this.audio.playEvent(`ui_click`);let e=this.core.snapshot().autochess;if(e){let t=lr[e.playerLevel+1],n=typeof t==`number`&&t>e.xp?`⬆ 购买人口进度 ${e.xp}/${t}（再买一次升至 ${e.playerLevel+1} 人口）`:`🎉 人口已升至 ${e.playerLevel}（当前可上场 ${e.playerLevel} 个棋子）`;this.ui={...this.ui,saveStatus:{tone:`success`,message:n}}}}else if(e.type===`SellUnit`)this.audio.playEvent(`sell_tower`);else if(e.type===`UseProp`){if(e.propId===`slow`)this.iceStormUntilMs=performance.now()+4e3,this.audio.playEvent(`frost_freeze`);else if(e.propId===`bomb`){this.bombFlashUntilMs=performance.now()+650,this.audio.playEvent(`prop_nuke`);for(let e of this.cachedSnapshot.monsters)this.explosionVfxEvents.push({x:e.xFp/j,y:e.yFp/j,scale:1.35,tick:this.cachedSnapshot.tick})}else this.audio.playEvent(`prop_coin`);let t=e.propId===`slow`?`❄️ 寒冰风暴生效！全场敌人减速 40%，持续 4 秒`:e.propId===`bomb`?`桃桃炸弹引爆！对全体敌人造成 2000 + 25% 最大生命伤害`:`萝卜急救生效！恢复萝卜生命`;this.ui={...this.ui,saveStatus:{tone:`success`,message:t}}}}this.persistAutoSave(`wave_end`),this.changed()}grantM2Props(e){if(!this.m2Enabled)throw Error(`M2 auto-chess mode is not enabled on this GameController`);this.core.grantM2Props(e),this.changed()}moveSlideTower(e,t){let n=this.core.snapshot();return this.core.enqueueCommand({type:`MoveSlideTower`,tick:n.tick,seq:this.seq++,trackId:e,targetCellIndex:t}).ok?((n.phase===`prep`||n.phase===`between_waves`)&&this.core.stepTick(),this.audio.playEvent(`ui_click`),this.changed(),!0):(this.audio.playEvent(`ui_error`),!1)}map(){return G.getMapLayout(G.getStage(this.cachedSnapshot.stageId).mapId)}getRuntimeSlots(){return[...this.core.getLoadedStage().slotsById.values()]}isSlotBuildable(e){return this.core.getLoadedStage().buildableSlotIds.has(e)}getBuildableSlotIds(){return this.core.getLoadedStage().buildableSlotIds}getBuildableEmptySlots(){let e=this.core.getLoadedStage(),t=new Set(this.cachedSnapshot.towers.map(e=>e.slotId));return[...e.slotsById.values()].filter(n=>e.buildableSlotIds.has(n.slotId)&&!t.has(n.slotId))}unlockAudio(){this.audio.unlock()}getStageCatalog(){let e={1:`工厂`,2:`集市`,3:`码头`,4:`公园`};return G.listStageIds().map(t=>{let n=G.getStage(t),r=n?.themeId??(Number(t.split(`_`)[0])||1);return{stageId:t,label:`${e[r]??`主题${r}`}第 ${t.replace(`_`,`-`)} 关`,totalWaves:n?.waves.length??0}})}getIceStormRemainingMs(e=performance.now()){return Math.max(0,this.iceStormUntilMs-e)}getBombFlashRemainingMs(e=performance.now()){return Math.max(0,this.bombFlashUntilMs-e)}getAutoWaveCountdownSec(){if(!this.autoWave||this.autoWaveCountdownTicks===null||this.autoWaveCountdownTicks<=0)return null;let e=this.cachedSnapshot.phase;return e===`prep`||e===`between_waves`&&this.cachedSnapshot.wave<this.cachedSnapshot.totalWaves?Math.ceil(this.autoWaveCountdownTicks/60):null}viewModel(){let e=wt(this.cachedSnapshot,G,this.resolver.getHealthSummary(),{...this.ui,autoWave:this.autoWave,autoWaveCountdownSec:this.getAutoWaveCountdownSec(),runtimeSlots:this.getRuntimeSlots()}),t=this.m2ViewModel(),n=t===void 0?e:{...e,settlement:{...e.settlement,m2:{playerLevel:t.playerLevel,xp:t.xp,threeStarCount:t.threeStarCount}}};return n.slotPanel.mode===`build`&&n.slotPanel.slotId!==null&&!this.core.getLoadedStage().buildableSlotIds.has(n.slotPanel.slotId)?{...n,slotPanel:{...n.slotPanel,hintText:`此槽位与路径或障碍重叠，不能建塔。`,buildOptions:n.slotPanel.buildOptions.map(e=>({...e,disabled:!0,disabledReason:`locked`}))}}:n}changed(){this.cachedSnapshot=this.core.snapshot(),this.onChange()}resetClock(){this.previousTime=null,this.accumulator=0,this.autoWaveAccumulatorMs=0}selectSlot(e){this.ensureBgm();let t=this.core.getLoadedStage();if(!t.slotsById.has(e))return;let n=this.cachedSnapshot.towers.find(t=>t.slotId===e);!n&&!t.buildableSlotIds.has(e)?(this.ui.selectedSlotId!==null||this.ui.selectedTowerEntityId!==null)&&(this.ui={...this.ui,selectedSlotId:null,selectedTowerEntityId:null},this.onChange()):(this.selectedBenchUnitId===null||n||!this.deployBenchUnitToSlot(this.selectedBenchUnitId,e))&&(this.ui={...this.ui,selectedSlotId:e,selectedTowerEntityId:n?.entityId??null},this.audio.playEvent(`ui_click`),this.onChange())}command(e){if(this.ensureBgm(),this.m2Enabled&&this.starterKit&&e.type===`UpgradeTower`){this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:`⚠️ 自走棋模式不能直接花金币升级，需在备战席凑齐 2 个同星棋子后点击升星`,code:`ERR_M2_MERGE_ONLY_UPGRADE`}},this.onChange();return}if(this.m2Enabled&&this.starterKit&&e.type===`BuildTower`){this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:`⚠️ 自走棋模式请先从商店购买棋子，再从备战席部署到绿色高亮空位`,code:`ERR_M2_CHESS_ONLY_DEPLOY`}},this.onChange();return}let t=this.core.enqueueCommand({...e,tick:this.cachedSnapshot.tick,seq:this.seq++});if(t.ok)e.type===`BuildTower`?this.audio.playEvent(`build_tower`):e.type===`UpgradeTower`?this.audio.playEvent(`upgrade_tower`):e.type===`SellTower`?this.audio.playEvent(`sell_tower`):e.type===`StartWave`?(this.autoWaveCountdownTicks=null,this.lastCountdownSpokenSec=null,this.audio.playEvent(`countdown_go`)):(e.type===`SetSpeed`||e.type===`SetTargetPriority`)&&this.audio.playEvent(`ui_click`),this.persistAutoSave(`wave_end`);else{this.audio.playEvent(`ui_error`);let e=t.message.includes(`pop`)||t.message.includes(`人口`)?`⚠️ 已达人口上限，请升级人口或出售炮塔`:t.message;this.ui={...this.ui,saveStatus:{tone:`warning`,message:e,code:t.code}}}this.changed()}frame(e){if(this.ui.paused){this.previousTime=null,this.accumulator=0,this.autoWaveAccumulatorMs=0;return}if(this.previousTime===null){this.previousTime=e;return}let t=Math.max(0,Math.min(250,e-this.previousTime));this.previousTime=e,this.accumulator+=t*this.cachedSnapshot.speedMultiplier;let n=1e3/60,r=!1;for(;this.accumulator+1e-8>=n;){this.accumulator-=n;let e=this.core.snapshot(),t=new Map,i=new Map;for(let n of e.towers)t.set(n.entityId,n.attackCooldownTicks),i.set(n.entityId,n);let a=new Map;for(let t of e.monsters){let e={x:t.xFp/j,y:t.yFp/j};this.lastMonsterCoords.set(t.entityId,e),a.set(t.entityId,e)}let o=this.core.stepTick();r=!0;let s=this.core.snapshot(),c=new Set;for(let e of s.projectiles)c.add(e.entityId),this.seenProjectileIds.has(e.entityId)||(this.seenProjectileIds.add(e.entityId),this.audio.playTowerFire(e.sourceTowerId));for(let e of this.seenProjectileIds)c.has(e)||this.seenProjectileIds.delete(e);let l=new Map;for(let e of s.monsters)l.set(e.entityId,{x:e.xFp/j,y:e.yFp/j});let u=new Map,d=[];for(let e of o.events)e.type===`ProjectileFired`?u.set(e.sourceTowerEntityId,e.targetMonsterEntityId):e.type===`MonsterDamaged`&&d.push(e);let f=e.projectiles.filter(e=>!c.has(e.entityId)),p=[];for(let e of s.towers){let n=t.get(e.entityId)??0,r=u.has(e.entityId);if(e.attackCooldownTicks>n||r){let t=G.getTower(e.towerId)?.levels[Math.max(0,Math.min(2,e.level-1))]?.rangePx??160,n=u.get(e.entityId)??null,i=n===null?null:l.get(n)??a.get(n)??null;if(!i){let r=1/0;for(let o of d){let s=l.get(o.entityId)??a.get(o.entityId);if(!s)continue;let c=Math.hypot(s.x-e.x,s.y-e.y);c<=t+50&&c<r&&(r=c,i=s,n=o.entityId)}}if(!i){let r=1/0;for(let[a,o]of l){let s=Math.hypot(o.x-e.x,o.y-e.y);s<=t+50&&s<r&&(r=s,i=o,n=a)}}r||(this.audio.playTowerFire(e.towerId),p.push({towerEntityId:e.entityId,towerId:e.towerId,level:e.level,x:e.x,y:e.y,rangePx:t})),this.combatAttackVfxEvents.length>=200&&this.combatAttackVfxEvents.shift(),this.combatAttackVfxEvents.push({id:this.nextCombatVfxEventId++,tick:o.tick,towerEntityId:e.entityId,towerId:e.towerId,level:e.level,originX:e.x,originY:e.y,targetX:i?i.x:e.x,targetY:i?i.y:e.y,targetMonsterEntityId:n,rangePx:t,hasSimProjectile:r,applyRoadOffset:!0})}}for(let e of d){let t=l.get(e.entityId)??a.get(e.entityId)??this.lastMonsterCoords.get(e.entityId);if(!t)continue;let n=201,r=1,c=f.find(t=>t.targetMonsterEntityId===e.entityId)??f.find(e=>e.splashRadiusPx>0&&Math.hypot(e.targetXFp/1e4-t.x,e.targetYFp/1e4-t.y)<=e.splashRadiusPx+35);if(c){n=c.sourceTowerId;let e=i.get(c.sourceTowerEntityId);r=e?e.level:1}else{let e=p.filter(e=>Math.hypot(e.x-t.x,e.y-t.y)<=e.rangePx+50).sort((e,n)=>Math.hypot(e.x-t.x,e.y-t.y)-Math.hypot(n.x-t.x,n.y-t.y))[0];if(e)n=e.towerId,r=e.level;else if(s.towers.length>0){let e=[...s.towers].sort((e,n)=>Math.hypot(e.x-t.x,e.y-t.y)-Math.hypot(n.x-t.x,n.y-t.y))[0];n=e.towerId,r=e.level}}this.combatHitVfxEvents.length>=200&&this.combatHitVfxEvents.shift(),this.combatHitVfxEvents.push({id:this.nextCombatVfxEventId++,tick:o.tick,targetKind:`monster`,targetEntityId:e.entityId,x:t.x,y:t.y,damage:Math.max(1,Math.round(e.damageFp/j)),sourceTowerId:n,sourceLevel:r,isSlowHit:n===203||n===205||n===214,applyRoadOffset:!0})}this.stepObstacleFocusCombat(o.tick);for(let e of o.events){if(e.type===`MonsterKilled`){this.ui.sfxMuted||this.sfx.playKillSfx(e.sfxTier,e.monsterId,e.tick),this.audio.playEvent(e.monsterId>=312?`boss_die`:`monster_die`);let t=this.lastMonsterCoords.get(e.entityId);if(t){let n=Math.max(1,Math.round(e.deadMoney));this.killVfxEvents.push({x:t.x,y:t.y,gold:n,tick:o.tick}),this.explosionVfxEvents.push({x:t.x,y:t.y,scale:e.monsterId>=312?1.2:.85,tick:o.tick})}this.lastMonsterCoords.delete(e.entityId)}if(e.type===`CarrotDamaged`&&this.audio.playEvent(`carrot_bite`),e.type===`WaveStarted`&&s.totalWaves>0&&s.wave>=s.totalWaves&&this.audio.playEvent(`final_wave`),e.type===`WaveCleared`){if(this.autoWave&&s.wave<s.totalWaves){let e=Ks(s.stageId,`between_waves`,s.wave,s.totalWaves);this.autoWaveCountdownTicks=e*60,this.lastCountdownSpokenSec=null,this.autoWaveAccumulatorMs=0}this.starterKit&&this.m2Enabled&&(this.core.snapshot().autochess?.shopLocked?(this.core.toggleM2ShopLock(),this.ui={...this.ui,saveStatus:{tone:`success`,message:`🔒 已为你保留上波锁定的商店卡牌（已自动解锁）`}}):(this.core.enqueueCommand({type:`Reroll`,costFp:0,tick:this.core.snapshot().tick,seq:this.seq++}),this.core.stepTick())),this.persistAutoSave(`wave_end`)}e.type===`StageSettled`&&(this.audio.stopBgm(),this.bgmStarted=!1,e.outcome===`victory`?this.audio.playEvent(s.carrotHpFp>=s.carrotMaxHpFp?`all_clear`:`victory`):this.audio.playEvent(`defeat`),this.persistAutoSave(`settlement`))}o.outcomes.length>0&&this.persistAutoSave(`wave_end`);for(let e of o.outcomes)e.ok||(this.audio.playEvent(`ui_error`),this.ui={...this.ui,saveStatus:{tone:`warning`,message:Rs(e.code,e.message,this.cachedSnapshot.tick),code:e.code}})}if(this.autoWave&&this.autoWaveCountdownTicks!==null){let e=this.core.snapshot(),i=e.phase;if(i===`prep`||i===`between_waves`&&e.wave<e.totalWaves){this.autoWaveAccumulatorMs+=t;let i=!1;for(;this.autoWaveAccumulatorMs+1e-8>=n&&this.autoWaveCountdownTicks!==null;){this.autoWaveAccumulatorMs-=n,this.autoWaveCountdownTicks=Math.max(0,this.autoWaveCountdownTicks-1),i=!0;let t=Math.ceil(this.autoWaveCountdownTicks/60);if(t>=1&&t<=3&&this.lastCountdownSpokenSec!==t&&(this.lastCountdownSpokenSec=t,this.audio.playEvent(`countdown_tick`)),this.autoWaveCountdownTicks<=0){this.autoWaveCountdownTicks=null,this.lastCountdownSpokenSec=null,this.autoWaveAccumulatorMs=0,this.core.enqueueCommand({type:`StartWave`,tick:e.tick,seq:this.seq++}),this.core.stepTick(),r=!0,this.audio.playEvent(`countdown_go`);break}}i&&(r=!0)}else this.autoWaveCountdownTicks=null,this.lastCountdownSpokenSec=null,this.autoWaveAccumulatorMs=0}if(r){if(this.m2Enabled){this.autoMergeBench();let e=this.core.snapshot().autochess?.peachCore.count??0;if(e>this.lastPeachCoreCount){let t=e-this.lastPeachCoreCount;this.lastPeachCoreCount=e;for(let e=0;e<t;e+=1)this.taotaoWildcards=[...this.taotaoWildcards,{id:this.nextTaotaoId++,star:1}];this.ui={...this.ui,saveStatus:{tone:`success`,message:`波次奖励：获得 ${t} 个 1★ 桃桃！`}},this.persistAutoSave(`wave_end`)}}this.changed()}}resetStage(e){G.listStageIds().includes(e)&&(this.core=this.newCore(e,this.cachedSnapshot.rulesetId),this.initM2StageStarter(),this.cachedSnapshot=this.core.snapshot(),this.initStageObstacles(),this.seq=1,this.iceStormUntilMs=0,this.bombFlashUntilMs=0,this.resetClock(),this.sfx.reset(),this.autoWave&&(this.autoWaveCountdownTicks=Ks(e,`prep`,0,this.cachedSnapshot.totalWaves)*60,this.lastCountdownSpokenSec=null,this.autoWaveAccumulatorMs=0),this.taotaoWildcards=[{id:1,star:1}],this.selectedBenchUnitId=null,this.audio.stopAllSfx(),this.audio.setPausedDuck(!1),this.bgmStarted=!0,this.audio.playBgm(Number(e.split(`_`)[0])||1,{restart:!0}),this.saves.exportJson()||this.persistAutoSave(`level_start`),this.ui={...this.ui,paused:!1,selectedSlotId:null,selectedTowerEntityId:null},this.changed())}action(e){switch(e.type){case`TogglePause`:{this.ensureBgm();let e=!this.ui.paused;this.ui={...this.ui,paused:e},this.audio.setPausedDuck(e),this.audio.playEvent(`ui_click`),this.resetClock();break}case`ToggleBgmMute`:{this.ensureBgm();let e=!this.ui.bgmMuted;this.audio.setBgmMuted(e),this.ui={...this.ui,bgmMuted:e},this.persistAudioPrefs(e,!!this.ui.sfxMuted);break}case`ToggleSfxMute`:{this.ensureBgm();let e=!this.ui.sfxMuted;this.audio.setSfxMuted(e),this.ui={...this.ui,sfxMuted:e},this.persistAudioPrefs(!!this.ui.bgmMuted,e),e||this.audio.playEvent(`ui_click`);break}case`SelectStage`:case`NextStage`:this.resetStage(e.stageId);return;case`OpenTutorial`:return;case`ReturnToTitle`:case`OpenStageSelect`:this.selectedBenchUnitId=null,this.iceStormUntilMs=0,this.bombFlashUntilMs=0,this.audio.stopAllSfx(),this.audio.stopBgm(),this.bgmStarted=!1,this.ui={...this.ui,paused:!0,selectedSlotId:null,selectedTowerEntityId:null},this.onChange();return;case`ResetStage`:this.resetStage(this.cachedSnapshot.stageId);return;case`DismissSlotPanel`:this.ui={...this.ui,selectedSlotId:null,selectedTowerEntityId:null};break;case`DismissToast`:this.ui={...this.ui,saveStatus:null};break;case`SaveGame`:try{let e=this.cachedSnapshot.phase===`victory`||this.cachedSnapshot.phase===`defeat`?`settlement`:this.cachedSnapshot.phase===`between_waves`?`wave_end`:`level_start`,t=this.m2Enabled&&this.cachedSnapshot.autochess!==void 0?Ho(this.cachedSnapshot,this.cachedSnapshot.autochess,e):Io(this.cachedSnapshot,e);this.saves.save(Lo(t)),this.persistAuxState(this.cachedSnapshot.stageId),this.ui={...this.ui,saveStatus:{tone:`success`,message:`Saved locally.`}}}catch(e){this.ui={...this.ui,saveStatus:{tone:`error`,message:String(e),code:`ERR_SAVE_WRITE`}}}break;case`LoadGame`:{let e=this.saves.load(e=>{let t=e.autochess!==void 0;Do.fromSnapshot({...e,...t?{m2Config:Gs}:{}},G)});if(!e.ok){this.ui={...this.ui,saveStatus:{tone:`error`,message:`No valid save. Existing saves preserved.`,code:`ERR_SAVE_UNRECOVERABLE`}};break}let t=e.snapshot.autochess!==void 0;this.core=Do.fromSnapshot({...e.snapshot,...t?{m2Config:Gs}:{}},G),this.m2Enabled=t,this.cachedSnapshot=this.core.snapshot(),this.initStageObstacles(),this.restoreAuxState(this.cachedSnapshot.stageId),this.selectedBenchUnitId=null,this.iceStormUntilMs=0,this.bombFlashUntilMs=0,this.seq=Math.max(0,...e.snapshot.pendingCommands.map(e=>e.seq))+1,this.resetClock(),this.audio.stopAllSfx(),this.audio.setPausedDuck(!1),this.bgmStarted=!0,this.audio.playBgm(Number(this.cachedSnapshot.stageId.split(`_`)[0])||1,{restart:!0}),this.ui={paused:!1,bgmMuted:this.ui.bgmMuted,sfxMuted:this.ui.sfxMuted,selectedSlotId:null,selectedTowerEntityId:null,saveStatus:{tone:e.source===`primary`?`success`:`warning`,message:e.source===`primary`?`Loaded local save.`:`Restored ${e.source}; corrupt saves preserved.`,code:e.source===`primary`?`SAVE_LOADED`:`SAVE_ROLLBACK`}},this.changed();return}}this.onChange()}dispose(){this.sfx.dispose(),this.audio.dispose()}telemetryBase(){return{snapshot:this.cachedSnapshot,selection:{slotId:this.ui.selectedSlotId??null,towerEntityId:this.ui.selectedTowerEntityId??null},paused:!!this.ui.paused,seq:this.seq,health:this.resolver.getHealthSummary(),hasOriginalPack:this.hasOriginalPack,assetDiagnostics:this.assetDiagnostics,m2Mode:this.m2Enabled,...this.m2Enabled&&this.m2State()!==void 0?{autochess:Ws(structuredClone(this.m2State()))}:{},slots:[...this.core.getLoadedStage().slotsById.values()].map(e=>({slotId:e.slotId,x:e.x+e.width/2,y:e.y+e.height/2,buildable:this.core.getLoadedStage().buildableSlotIds.has(e.slotId)})),calibration:{damageCalibrationK:2,unknownId:`UNK-COMBAT-001`,grade:`C`,status:`partial`},obstacles:this.getObstacleRuntimeStates(),focusedObstacleId:this.focusedObstacleId,taotaoWildcards:this.getTaotaoWildcards(),carrotHp:this.cachedSnapshot.carrotHpFp/j,audio:this.audio.getTelemetry()}}telemetry(){return Ws(structuredClone({...this.telemetryBase(),sfx:this.sfx.getTelemetry()}))}},Js=async e=>{let t=await fetch(e);if(!t.ok)throw Error(`Asset HTTP ${t.status}`);return t.json()},Ys=new Set([`Theme1_Bg`,`Objects`,`Monsters`,`nakedInGame`,`LevProps`,`Bomb`,`TowerRange`,`TBottle`,`TSun`,`TSnowBall`,`TFirebottle`,`TBluestar`,`TRocket`,`TSniper`,`TBall`,`TFan`,`TPin`,`TStar`,`TShit`,`TArrow`,`TPlane`,`TMushroom`,`TMissile`,`TBoomerang`]);async function Xs(e=Js,t={}){let n=t.tier0Only===!0,r=!1,i=[],a=()=>({hasOriginalPack:r,hasAudioPack:!1,resolver:new Ss({mode:`geometric_fallback`}),atlases:[],deferredAtlases:[],clips:[],diagnostics:i});try{let o=await e(`./assets/pack-status.json`);if(r=o.hasOriginalPack===!0,!r)return a();let s=new Set(o.files??[]),c=[...s].some(e=>e.toLowerCase().endsWith(`.mp3`)),l=`./assets/original/`,u=fs(await e(l+`manifest.json`));if(!u.ok)throw Error(u.code);let d={...u.value.manifest,atlases:u.value.manifest.atlases.map(e=>({...e})),clips:u.value.manifest.clips.map(e=>({...e}))},f=e=>s.has($(e)),p=[],m=[];for(let e of d.atlases){if(e.textureDiskRel===null||!f(e.textureRel)||!f(e.atlasJsonRel)){e.status=`missing_ref`,e.textureDiskRel=null,i.push(`${e.atlasId}: unavailable texture/atlas`);continue}let t=l+$(e.textureRel),r=l+$(e.atlasJsonRel);n&&!Ys.has(e.atlasId)?m.push({id:e.atlasId,textureUrl:t,atlasJsonUrl:r}):p.push(e)}let h=0,g=Math.max(1,p.length),_=await Promise.all(p.map(async n=>{let r=await e(l+$(n.atlasJsonRel));return h+=1,t.onProgress?.(h,g),{id:n.atlasId,textureUrl:l+$(n.textureRel),json:r}})),v=[];if(!n)for(let t of d.clips){if(!f(t.clipJsonRel)){t.status=`missing_ref`,i.push(`${t.clipId}: unavailable clip`);continue}let n=cs(await e(l+$(t.clipJsonRel)));n.ok?v.push(n.value):(t.status=`missing_ref`,i.push(`${t.clipId}: ${n.code}`))}let y=fs(d,{bakedClips:v});if(!y.ok)throw Error(y.code);return{hasOriginalPack:r,hasAudioPack:c,resolver:new Ss({mode:`original`,manifest:y.value,bakedClips:v}),atlases:_,deferredAtlases:m,clips:v,diagnostics:i}}catch(e){return i.push(String(e)),a()}}var Zs=class{draggingTrackId=null;dragMoved=!1;draggingSliderSlotId=null;handlePointerDown(e,t,n,r,i,a){if(!i||i.length===0)return!1;let o=Math.floor(e/n),s=Math.floor(t/r);for(let e of i){let t=e.cells.findIndex(e=>e.col===o&&e.row===s);if(t!==-1)return t===e.sliderCellIndex?(this.draggingTrackId=e.trackId,this.dragMoved=!1,this.draggingSliderSlotId=8e3+e.trackId,!0):(a.moveSlideTower(e.trackId,t),!0)}return!1}handlePointerMove(e,t,n,r,i,a,o){if(this.draggingTrackId===null||!n)return!1;let s=a?.find(e=>e.trackId===this.draggingTrackId);if(!s)return!1;let c=s.sliderCellIndex,l=1/0;for(let n=0;n<s.cells.length;n+=1){let a=s.cells[n].col*r+r/2,o=s.cells[n].row*i+i/2,u=Math.hypot(e-a,t-o);u<l&&(l=u,c=n)}return c!==s.sliderCellIndex&&(this.dragMoved=!0,o.moveSlideTower(s.trackId,c),!0)}handlePointerUp(e){if(this.draggingTrackId===null)return!1;let t=!this.dragMoved&&this.draggingSliderSlotId!==null,n=this.draggingSliderSlotId;return this.draggingTrackId=null,this.dragMoved=!1,this.draggingSliderSlotId=null,t&&n!==null?(e.selectSlot(n),!0):!1}};function Qs(e,t=2048,n=2){let r=Object.entries(e.frames??{}).map(([e,t])=>{let n=Math.max(1,Math.round(t.frame.w)),r=Math.max(1,Math.round(t.frame.h)),i=Math.max(n,Math.round(t.sourceSize?.w??n)),a=Math.max(r,Math.round(t.sourceSize?.h??r)),o=Math.max(0,Math.min(i-n,Math.round(t.spriteSourceSize?.x??0))),s=Math.max(0,Math.min(a-r,Math.round(t.spriteSourceSize?.y??0)));return{name:e,srcX:Math.round(t.frame.x),srcY:Math.round(t.frame.y),srcW:n,srcH:r,rotated:!!t.rotated,pasteX:o,pasteY:s,sourceW:i,sourceH:a}});r.sort((e,t)=>t.sourceH-e.sourceH||t.sourceW-e.sourceW);let i=Math.max(t,r.reduce((e,t)=>Math.max(e,t.sourceW+n*2),64)),a=n,o=n,s=0,c=64,l=[],u={};for(let e of r){a+e.sourceW+n>i&&a>n&&(a=n,o+=s+n,s=0);let t=a,r=o;l.push({name:e.name,srcX:e.srcX,srcY:e.srcY,srcW:e.srcW,srcH:e.srcH,rotated:e.rotated,pasteX:e.pasteX,pasteY:e.pasteY,dstX:t,dstY:r,sourceW:e.sourceW,sourceH:e.sourceH}),u[e.name]={frame:{x:t,y:r,w:e.sourceW,h:e.sourceH},rotated:!1,trimmed:!1,spriteSourceSize:{x:0,y:0,w:e.sourceW,h:e.sourceH},sourceSize:{w:e.sourceW,h:e.sourceH}},a+=e.sourceW+n,a>c&&(c=a),e.sourceH>s&&(s=e.sourceH)}let d=Math.max(64,o+s+n),f=Math.max(64,c);return{width:f,height:d,placements:l,json:{frames:u,meta:{...e.meta??{},size:{w:f,h:d}}}}}function $s(e){for(let t of Object.values(e.frames??{}))if(t.rotated||t.trimmed)return!0;return!1}function ec(e,t){if(typeof document>`u`)return null;let n=Qs(t),r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`);if(!i)return null;for(let t of n.placements)t.rotated?(i.save(),i.translate(t.dstX+t.pasteX+t.srcW/2,t.dstY+t.pasteY+t.srcH/2),i.rotate(-Math.PI/2),i.drawImage(e,t.srcX,t.srcY,t.srcH,t.srcW,-t.srcH/2,-t.srcW/2,t.srcH,t.srcW),i.restore()):i.drawImage(e,t.srcX,t.srcY,t.srcW,t.srcH,t.dstX+t.pasteX,t.dstY+t.pasteY,t.srcW,t.srcH);return{canvas:r,layout:n}}function tc(e,t,n){if(!e.textures.exists(t))return null;let r=e.textures.get(t).getSourceImage?.();if(!r)return null;if(!$s(n))return r;let i=ec(r,n);return i&&(e.textures.remove(t),e.textures.addAtlas(t,i.canvas,i.layout.json)),r}var nc=`naked_ingame_lv2_normal.png`,rc=`naked_ingame_lv2_ani_2_01.png`,ic=[`naked_ingame_lv2_ani_1_01.png`,`naked_ingame_lv2_ani_1_02.png`,`naked_ingame_lv2_ani_1_03.png`,`naked_ingame_lv2_ani_1_04.png`,`naked_ingame_lv2_ani_1_03.png`,`naked_ingame_lv2_ani_1_02.png`,`naked_ingame_lv2_ani_1_01.png`],ac=[`naked_ingame_lv2_ani_4_01.png`,`naked_ingame_lv2_ani_4_02.png`,`naked_ingame_lv2_ani_4_03.png`,`naked_ingame_lv2_ani_4_04.png`,`naked_ingame_lv2_ani_4_05.png`,`naked_ingame_lv2_ani_4_06.png`],oc=`naked_ingame_lv1_blood_4.png`,sc=`naked_ingame_lv1_blood_5.png`;function cc(e,t,n,r){let i=Math.max(0,Math.min(10,Math.round(e))),a=t-n,o=`idle`;r===`defeat`||i<=0?o=`defeat`:r===`victory`?o=`victory`:a>=0&&a<18?o=`hurt`:i<=4&&(o=`low_hp`);let s=nc,c=0,l=0;switch(o){case`idle`:{let e=(t%240+240)%240;s=e>=80&&e<90?rc:e>=170&&e<226?ic[Math.floor((e-170)/8)%ic.length]:nc;break}case`hurt`:s=i<=4?oc:rc,c=a%4<2?-3:3;break;case`low_hp`:s=oc,c=Math.sin(t*.45)*1.5;break;case`victory`:s=ac[Math.floor(t/7)%ac.length],l=-Math.abs(Math.sin(t*.16))*6;break;case`defeat`:s=sc}return{animState:o,carrotAtlasId:`nakedInGame`,carrotFrameName:s,shakeOffsetX:c,jumpOffsetY:l,hpBadgeAtlasId:`LevProps`,hpBgFrame:`carrotHP_bg.png`,hpValueFrame:Ms(i),clampedHp:i,usesOrangeTriangle:!1}}var lc=class{scene;carrotSprite=null;hpBgSprite=null;hpValueSprite=null;lastHp=10;lastHurtTick=-999;constructor(e){this.scene=e}update(e,t,n,r,i){n<this.lastHp&&(this.lastHurtTick=r),this.lastHp=n;let a=cc(n,r,this.lastHurtTick,i),o=0;if(this.scene.textures.exists(a.carrotAtlasId)){let n=this.scene.textures.get(a.carrotAtlasId),r=n.has(a.carrotFrameName)?a.carrotFrameName:nc;if(n.has(r)){let n=t+8;this.carrotSprite||=this.scene.add.image(e,n,a.carrotAtlasId,r).setOrigin(.5,.88).setScale(.76).setDepth(7),this.carrotSprite.setTexture(a.carrotAtlasId,r).setPosition(e+a.shakeOffsetX,n+a.jumpOffsetY).setVisible(!0),o+=1}}if(this.scene.textures.exists(`LevProps`)){let n=this.scene.textures.get(`LevProps`),r=Math.max(28,Math.min(880,e+42)),i=t-22;n.has(a.hpBgFrame)&&(this.hpBgSprite||=this.scene.add.image(r,i,`LevProps`,a.hpBgFrame).setScale(.68).setDepth(7.1),this.hpBgSprite.setPosition(r,i).setVisible(!0),o+=1),n.has(a.hpValueFrame)&&(this.hpValueSprite||=this.scene.add.image(r,i,`LevProps`,a.hpValueFrame).setScale(.68).setDepth(7.2),this.hpValueSprite.setTexture(`LevProps`,a.hpValueFrame).setPosition(r,i).setVisible(!0),o+=1)}return o}destroy(){this.carrotSprite?.destroy(),this.hpBgSprite?.destroy(),this.hpValueSprite?.destroy(),this.carrotSprite=null,this.hpBgSprite=null,this.hpValueSprite=null}};function uc(e,t,n,r){return e<=0||t<=0?1:Math.max(n/e,r/t)}function dc(e,t=1,n=910,r=490){let{widthPx:i,heightPx:a,tileWidth:o,tileHeight:s}=e.grid,c=ks(t),l=n/2,u=r/2,d=[{atlasId:c.atlasId,frameName:c.centerFrame,x:l,y:u,depth:0,kind:`center`}];if(n>i){let e=(n-i)/2;d.push({atlasId:c.atlasId,frameName:c.leftFrame,x:Math.max(0,l-i/2-e/2),y:u,depth:0,kind:`left_ext`},{atlasId:c.atlasId,frameName:c.rightFrame,x:l+i/2+e/2,y:u,depth:0,kind:`right_ext`})}let f=[];if(e.lpDecorSprites&&e.lpDecorSprites.length>0)for(let n of e.lpDecorSprites){let e=As(t,n.type);f.push({atlasId:e.atlasId,frameName:n.frameName||e.frameName,x:n.centerX,y:n.centerY,flipX:n.flipX,flipY:n.flipY,depth:1})}else for(let n of e.lpobSlots){let e=As(t,n.lpobType);f.push({atlasId:e.atlasId,frameName:n.lpFrameName||e.frameName,x:n.x+n.width/2,y:n.y+n.height/2,flipX:!1,flipY:!0,depth:1})}let p=t===1?`Objects`:`Theme${t}_Objects`,m=(e.slideTracks??[]).map(e=>({trackId:e.trackId,trackAtlasId:p,trackFrameName:`${t}_TP1.png`,sliderFrameName:`TPT.png`,cells:e.cells.map(e=>({x:e.col*o+o/2,y:e.row*s+s/2})),sliderX:e.sliderX+o/2,sliderY:e.sliderY+s/2,depth:2})),h=[],g=e.paths&&e.paths.length>0?e.paths:e.waypoints.length>0?[{pathIndex:1,waypoints:e.waypoints}]:[],_=(e.grid.tileWidth||70)/2,v=-(e.grid.tileHeight||70)/2,y=[],b=!1;for(let e of g){if(e.waypoints.length===0)continue;let t=e.waypoints[0];h.push({atlasId:p,frameName:`start01.png`,x:t.x+_,y:t.y+v,depth:3,kind:`spawn`});for(let t of e.waypoints)y.push({x:t.x+_,y:t.y+v});if(!b){let t=e.waypoints[e.waypoints.length-1];h.push({atlasId:p,frameName:`hlb0_0.png`,x:t.x+_,y:t.y+v,depth:3,kind:`carrot_nest`}),b=!0}}return{backgrounds:d,lpDecor:f,slides:m,portals:h,guideArrowPoints:y,usesCheckerboard:!1,usesHandDrawnRoad:!1}}var fc=class{scene;images=[];sliderSprites=new Map;forbiddenImage=null;forbiddenHideAt=0;constructor(e){this.scene=e}getUprightTextureKey(e,t){let n=this.scene.textures.get(e)?.get?.(t);if(!n||!n.rotated||typeof document>`u`||!n.source?.image)return{key:e,frame:t};let r=`__upright__${e}__${t}`;if(!this.scene.textures.exists(r)){let e=Math.max(1,Math.round(n.cutWidth??1)),t=Math.max(1,Math.round(n.cutHeight??1)),i=Math.round(n.cutX??0),a=Math.round(n.cutY??0),o=document.createElement(`canvas`);o.width=e,o.height=t;let s=o.getContext(`2d`);s&&(s.save(),s.translate(e/2,t/2),s.rotate(-Math.PI/2),s.drawImage(n.source.image,i,a,t,e,-t/2,-e/2,t,e),s.restore()),this.scene.textures.addCanvas(r,o)}return{key:r}}tryAddImage(e,t,n,r,i){if(!this.scene.textures.exists(e)||!this.scene.textures.get(e).has(t))return null;let a=this.getUprightTextureKey(e,t),o=a.frame===void 0?this.scene.add.image(n,r,a.key).setDepth(i):this.scene.add.image(n,r,a.key,a.frame).setDepth(i);return this.images.push(o),o}renderStaticLayers(e,t=1,n=910,r=490){this.clear();let i=dc(e,t,n,r),a=0;for(let t of i.backgrounds){let n=this.tryAddImage(t.atlasId,t.frameName,t.x,t.y,t.depth);if(n){if(t.kind===`center`){let t=uc(n.width,n.height,e.grid.widthPx,e.grid.heightPx);n.setScale(t)}a+=1}}for(let e of i.lpDecor){let t=this.tryAddImage(e.atlasId,e.frameName,e.x,e.y,e.depth);t&&(t.setFlip(e.flipX,e.flipY),a+=1)}for(let e of i.slides){let n=e.cells.length,r=n>=2&&Math.abs(e.cells[n-1].y-e.cells[0].y)>Math.abs(e.cells[n-1].x-e.cells[0].x);for(let i=0;i<n;i+=1){let o=e.cells[i],s=r?i===0?`${t}_TP4.png`:i===n-1?`${t}_TP6.png`:`${t}_TP5.png`:i===0?`${t}_TP1.png`:i===n-1?`${t}_TP3.png`:`${t}_TP2.png`;(this.tryAddImage(e.trackAtlasId,s,o.x,o.y,e.depth)??this.tryAddImage(e.trackAtlasId,e.trackFrameName,o.x,o.y,e.depth))&&(a+=1)}let i=this.tryAddImage(e.trackAtlasId,e.sliderFrameName,e.sliderX,e.sliderY,e.depth+.2);i&&(this.sliderSprites.set(e.trackId,i),a+=1)}for(let e of i.portals)this.tryAddImage(e.atlasId,e.frameName,e.x,e.y,e.depth)&&(a+=1);return a}flashForbidden(e,t,n){this.forbiddenHideAt=n+400,this.scene.textures.exists(`LevProps`)&&this.scene.textures.get(`LevProps`).has(`forbidden.png`)&&(this.forbiddenImage||=this.scene.add.image(e,t,`LevProps`,`forbidden.png`).setDepth(2.5),this.forbiddenImage.setPosition(e,t).setVisible(!0).setAlpha(.95))}updateEffects(e){this.forbiddenImage&&this.forbiddenImage.visible&&e>=this.forbiddenHideAt&&this.forbiddenImage.setVisible(!1)}updateSliders(e,t=70,n=70){if(e&&e.length!==0)for(let r of e){let e=this.sliderSprites.get(r.trackId),i=r.cells[r.sliderCellIndex];e&&i&&e.setPosition(i.col*t+t/2,i.row*n+n/2)}}clear(){for(let e of this.images)e.destroy();this.images=[],this.sliderSprites.clear(),this.forbiddenImage&&=(this.forbiddenImage.destroy(),null)}};function pc(e,t,n,r,i=1,a=!1){let o=e.xFp/j,s=Os(e.monsterId,i),c=e.slowTicksRemaining>0,l=e.slowTicksRemaining>0&&e.slowRatioFp>=1e4,u=c?Math.max(.45,1-Math.min(e.slowRatioFp,j)/j):1,d=Math.max(4,Math.round(9/u)),f=l?0:Math.floor(n/d)%3,p=n-r,m=p>=0&&p<8,h=m?Math.max(0,1-p/8):0,g=m?.25+.55*h:0,_=m?1+.16*h:1,v=m?1-.14*h:1,y=m?(p%2==0?-2.8:2.8)*h:0,b=m?0xff9090:c?8968703:0xffffff,x=e.maxHpFp>0?Math.max(0,Math.min(1,e.hpFp/e.maxHpFp)):1;return{entityId:e.entityId,atlasId:s.atlasId,frameName:s.walkFrames[f],flipX:o<t-.1,isBoss:s.isBoss,tint:b,isDamaged:m,hitFlashAlpha:g,hitScaleX:_,hitScaleY:v,hitOffsetX:y,isSlowed:c,isFrozen:l,showHpBar:e.hpFp<e.maxHpFp||s.isBoss,hpRatio:x,hpBgFrame:s.isBoss?`BossHP01.png`:`MonsterHP01.png`,hpFillFrame:s.isBoss?`BossHP02.png`:`MonsterHP02.png`,isFocused:a,usesSineBobbing:!1}}var mc=class{scene;tracked=new Map;sprites=new Map;frostSprites=new Map;hpBgs=new Map;hpFills=new Map;focusArrow=null;frostOverlay=null;hitFlashOverlay=null;hitFlashesRendered=0;constructor(e){this.scene=e}resolveFrostFrame(){return this.scene.textures.exists(`TBluestar`)&&this.scene.textures.get(`TBluestar`).has(`PBStar-21.png`)?{atlasId:`TBluestar`,frameName:`PBStar-21.png`}:this.scene.textures.exists(`TSnowBall`)&&this.scene.textures.get(`TSnowBall`).has(`PSnowBall-11.png`)?{atlasId:`TSnowBall`,frameName:`PSnowBall-11.png`}:null}update(e,t,n,r,i=1,a=null,o=0,s=0){let c=new Set,l=0,u=!1;!this.frostOverlay&&typeof this.scene.add?.graphics==`function`&&(this.frostOverlay=this.scene.add.graphics().setDepth(8.15)),!this.hitFlashOverlay&&typeof this.scene.add?.graphics==`function`&&(this.hitFlashOverlay=this.scene.add.graphics().setDepth(8.18)),this.frostOverlay?.clear(),this.hitFlashOverlay?.clear();let d=this.resolveFrostFrame();for(let f of e){c.add(f.entityId);let e=f.xFp/j,p=f.yFp/j,m=this.tracked.get(f.entityId);m||(m={x:e,y:p,lastHpFp:f.hpFp,damagedAt:-100,flipX:!1},this.tracked.set(f.entityId,m));let h=m.x;if(!n){let n=1-Math.exp(-Math.min(t,100)/35);m.x+=(e-m.x)*n,m.y+=(p-m.y)*n}f.hpFp<m.lastHpFp&&(m.damagedAt=r),m.lastHpFp=f.hpFp;let g=pc(f,h,r,m.damagedAt,i,a===f.entityId);Math.abs(m.x-h)>.1&&(m.flipX=g.flipX);let _=m.x+o,v=m.y+s,y=this.scene.textures.exists(g.atlasId)?g.atlasId:`Monsters`;if(this.scene.textures.exists(y)&&this.scene.textures.get(y).has(g.frameName)){let e=this.sprites.get(f.entityId);e||(e=this.scene.add.image(_,v,y,g.frameName).setDepth(8),this.sprites.set(f.entityId,e)),e.setTexture(y,g.frameName).setPosition(_+g.hitOffsetX,v).setScale(g.hitScaleX,g.hitScaleY).setFlipX(m.flipX).setTint(g.tint).setAlpha(g.isDamaged?.92:1),l+=1}if(g.isDamaged&&this.hitFlashOverlay){let e=g.isBoss?26:18;this.hitFlashOverlay.fillStyle(0xffffff,g.hitFlashAlpha*.65),this.hitFlashOverlay.fillCircle(_+g.hitOffsetX,v-2,e),this.hitFlashOverlay.lineStyle(2.5,0xff5a5a,g.hitFlashAlpha*.9),this.hitFlashOverlay.strokeCircle(_+g.hitOffsetX,v-2,e+3),this.hitFlashesRendered+=1}if(g.isFrozen||g.isSlowed){if(d){let e=this.frostSprites.get(f.entityId);e||(e=this.scene.add.image(_,v+8,d.atlasId,d.frameName).setDepth(8.12),this.frostSprites.set(f.entityId,e)),e.setTexture(d.atlasId,d.frameName).setPosition(_,v+(g.isBoss?14:8)).setScale(g.isFrozen?1.05:.78).setAlpha(g.isFrozen?.92:.72).setVisible(!0),l+=1}if(this.frostOverlay){if(g.isFrozen){let e=g.isBoss?70:52,t=g.isBoss?72:54,n=_-e/2,r=v-t/2-3;this.frostOverlay.fillStyle(7334143,.36),this.frostOverlay.fillRoundedRect(n,r,e,t,10),this.frostOverlay.lineStyle(2.5,0xcff8ff,.95),this.frostOverlay.strokeRoundedRect(n,r,e,t,10),this.frostOverlay.fillStyle(0xffffff,.85),this.frostOverlay.fillCircle(_-e*.27,v-t*.33,3),this.frostOverlay.fillCircle(_+e*.28,v-t*.15,2.5)}else{let e=g.isBoss?28:20;this.frostOverlay.fillStyle(8184575,.16),this.frostOverlay.fillCircle(_,v+(g.isBoss?14:10),e),this.frostOverlay.lineStyle(2,8184575,.85),this.frostOverlay.strokeCircle(_,v+(g.isBoss?14:10),e+2)}}}else this.frostSprites.get(f.entityId)?.setVisible(!1);if(g.showHpBar&&this.scene.textures.exists(`LevProps`)){let e=this.scene.textures.get(`LevProps`),t=v-(g.isBoss?38:28);if(e.has(g.hpBgFrame)&&e.has(g.hpFillFrame)){let e=this.hpBgs.get(f.entityId);e||(e=this.scene.add.image(_,t,`LevProps`,g.hpBgFrame).setDepth(8.2),this.hpBgs.set(f.entityId,e)),e.setPosition(_,t).setVisible(!0);let n=this.hpFills.get(f.entityId);n||(n=this.scene.add.image(_,t,`LevProps`,g.hpFillFrame).setDepth(8.3),this.hpFills.set(f.entityId,n)),n.setPosition(_,t).setCrop(0,0,Math.round(n.width*g.hpRatio),n.height).setVisible(!0),l+=2}}else this.hpBgs.get(f.entityId)?.setVisible(!1),this.hpFills.get(f.entityId)?.setVisible(!1);if(g.isFocused&&this.scene.textures.exists(`LevProps`)&&this.scene.textures.get(`LevProps`).has(`arrow.png`)){let e=v-(g.isBoss?56:44)-Math.abs(Math.sin(r*.2))*6;this.focusArrow||=this.scene.add.image(_,e,`LevProps`,`arrow.png`).setDepth(8.5),this.focusArrow.setPosition(_,e).setVisible(!0),u=!0,l+=1}}!u&&this.focusArrow&&this.focusArrow.setVisible(!1);for(let e of[...this.tracked.keys()])c.has(e)||(this.tracked.delete(e),this.sprites.get(e)?.destroy(),this.sprites.delete(e),this.frostSprites.get(e)?.destroy(),this.frostSprites.delete(e),this.hpBgs.get(e)?.destroy(),this.hpBgs.delete(e),this.hpFills.get(e)?.destroy(),this.hpFills.delete(e));return l}clear(){for(let e of this.sprites.values())e.destroy();for(let e of this.frostSprites.values())e.destroy();for(let e of this.hpBgs.values())e.destroy();for(let e of this.hpFills.values())e.destroy();this.sprites.clear(),this.frostSprites.clear(),this.hpBgs.clear(),this.hpFills.clear(),this.focusArrow?.destroy(),this.focusArrow=null,this.frostOverlay?.clear(),this.hitFlashOverlay?.clear(),this.tracked.clear()}};function hc(e){if(e.spriteFrame)return e.spriteFrame;let t=/^((?:S[1-3]|L[1-3]|B[1-3]|SC\d*|BC\d*|BX\d*))Ob/i.exec(e.name);return t?`${t[1]}.png`:`S1.png`}function gc(e,t,n,r,i){let a=n===1?`Objects`:`Theme${n}_Objects`,o=[];for(let t of e){if(!t.alive||t.obstacle.kind!==`SCENERY_OBSTACLE`)continue;let e=t.obstacle,n=e.x+e.width/2,s=e.y+e.height,c=t.maxHp>0?Math.max(0,Math.min(1,t.hp/t.maxHp)):1,l=t.hp<t.maxHp&&t.hp>0,u=i-t.lastHitTick,d=u>=0&&u<6,f=d?u%2==0?-3:3:0,p=r===e.id,m=s-e.height-6,h=s-e.height-14-Math.abs(Math.sin(i*.2))*8;o.push({id:e.id,atlasId:a,frameName:hc(e),bottomCenterX:n,bottomCenterY:s,width:e.width,height:e.height,hpBarY:m,showHpBar:l,hpRatio:c,isFlashing:d,shakeOffsetX:f,isFocused:p,focusArrowY:h})}return o}var _c=class{scene;sprites=new Map;hpBgs=new Map;hpFills=new Map;focusArrow=null;hitFlashGfx=null;hitFlashesRendered=0;constructor(e){this.scene=e}update(e,t,n,r,i){let a=gc(e,t,n,r,i),o=new Set,s=0,c=!1;!this.hitFlashGfx&&typeof this.scene.add?.graphics==`function`&&(this.hitFlashGfx=this.scene.add.graphics().setDepth(4.15)),this.hitFlashGfx?.clear();for(let e of a){if(o.add(e.id),this.scene.textures.exists(e.atlasId)&&this.scene.textures.get(e.atlasId).has(e.frameName)){let t=this.sprites.get(e.id);t||(t=this.scene.add.image(e.bottomCenterX,e.bottomCenterY,e.atlasId,e.frameName).setOrigin(.5,1).setDepth(4),this.sprites.set(e.id,t)),t.setTexture(e.atlasId,e.frameName).setPosition(e.bottomCenterX+e.shakeOffsetX,e.bottomCenterY).setScale(e.isFlashing?1.07:1,e.isFlashing?.93:1).setTint(e.isFlashing?0xffe0a0:0xffffff).setAlpha(e.isFlashing?.85:1),s+=1}if(e.isFlashing&&this.hitFlashGfx){let t=e.bottomCenterY-e.height*.45,n=Math.min(34,Math.max(18,Math.min(e.width,e.height)*.34));this.hitFlashGfx.fillStyle(0xfff6d6,.42),this.hitFlashGfx.fillCircle(e.bottomCenterX+e.shakeOffsetX,t,n),this.hitFlashGfx.lineStyle(2.5,0xffd260,.85),this.hitFlashGfx.strokeCircle(e.bottomCenterX+e.shakeOffsetX,t,n+3),this.hitFlashesRendered+=1}if(e.showHpBar&&this.scene.textures.exists(`LevProps`)){let t=this.scene.textures.get(`LevProps`),n=e.hpBarY;if(t.has(`MonsterHP01.png`)&&t.has(`MonsterHP02.png`)){let t=this.hpBgs.get(e.id);t||(t=this.scene.add.image(e.bottomCenterX,n,`LevProps`,`MonsterHP01.png`).setDepth(4.2),this.hpBgs.set(e.id,t)),t.setPosition(e.bottomCenterX,n).setVisible(!0);let r=this.hpFills.get(e.id);r||(r=this.scene.add.image(e.bottomCenterX,n,`LevProps`,`MonsterHP02.png`).setDepth(4.3),this.hpFills.set(e.id,r)),r.setPosition(e.bottomCenterX,n).setCrop(0,0,Math.round(r.width*e.hpRatio),r.height).setVisible(!0),s+=2}}else this.hpBgs.get(e.id)?.setVisible(!1),this.hpFills.get(e.id)?.setVisible(!1);e.isFocused&&this.scene.textures.exists(`LevProps`)&&this.scene.textures.get(`LevProps`).has(`arrow.png`)&&(this.focusArrow||=this.scene.add.image(e.bottomCenterX,e.focusArrowY,`LevProps`,`arrow.png`).setDepth(4.5),this.focusArrow.setPosition(e.bottomCenterX,e.focusArrowY).setVisible(!0),c=!0,s+=1)}!c&&this.focusArrow&&this.focusArrow.setVisible(!1);for(let[e,t]of this.sprites)o.has(e)||(t.destroy(),this.sprites.delete(e),this.hpBgs.get(e)?.destroy(),this.hpBgs.delete(e),this.hpFills.get(e)?.destroy(),this.hpFills.delete(e));return s}clear(){for(let e of this.sprites.values())e.destroy();for(let e of this.hpBgs.values())e.destroy();for(let e of this.hpFills.values())e.destroy();this.sprites.clear(),this.hpBgs.clear(),this.hpFills.clear(),this.focusArrow?.destroy(),this.focusArrow=null,this.hitFlashGfx?.clear()}};function vc(e,t,n,r,i,a,o,s=0){let c=Math.max(1,Math.min(3,e.level)),l=Ds(e.towerId,c),u=l?.atlasId??`TBottle`,d=l?.baseFrame??`Bottle-1${c}.png`,f=l?.rotateHead??!0,p=n-r,m=p>=0&&p<14,h=m?Math.min(2,Math.floor(p/4)):0,g=l?l.fireFrames[h]:`Bottle${c}${h+1}.png`,_=f?s:0;f&&t&&(_=Math.atan2(t.y-e.y,t.x-e.x)+Math.PI/2);let v=1,y=1,b=0,x=0;if(m){let e=p/14,t=Math.sin(e*Math.PI);if(f){v=1+.16*t,y=1-.14*t;let e=5*t;b=-Math.sin(_)*e,x=Math.cos(_)*e}else{let n=1+.24*t;v=n,y=n,_=Math.sin(e*Math.PI*2)*.14}}let S=n-i,C=1;return S>=0&&S<6?C=.6+S/6*.5:S>=6&&S<12&&(C=1.1-(S-6)/6*.1),{entityId:e.entityId,atlasId:u,baseFrame:d,headFrame:g,headRotationRad:_,rotateHead:f,isFiring:m,fireScaleX:v,fireScaleY:y,recoilOffsetX:b,recoilOffsetY:x,hasMaxBottleAura:e.towerId===201&&c===3,rangeRingFrame:a?js(o):null,scalePop:C}}var yc=class{scene;bases=new Map;heads=new Map;auras=new Map;builtTick=new Map;lastLevel=new Map;lastFireTick=new Map;lastCooldown=new Map;lastRotation=new Map;rangeSprite=null;fireFlashGfx=null;constructor(e){this.scene=e}hasFrame(e,t){return this.scene.textures.exists(e)&&this.scene.textures.get(e).has(t)}update(e,t,n,r,i,a){let o=new Set,s=0,c=!1;this.fireFlashGfx||=this.scene.add.graphics().setDepth(6.3),this.fireFlashGfx.clear();for(let l of e){o.add(l.entityId);let e=this.lastLevel.get(l.entityId);(e===void 0||e!==l.level)&&(this.builtTick.set(l.entityId,i),this.lastLevel.set(l.entityId,l.level));let u=this.lastCooldown.get(l.entityId)??0;l.attackCooldownTicks>u&&this.lastFireTick.set(l.entityId,i);let d=a?.get(l.entityId);d!==void 0&&d>(this.lastFireTick.get(l.entityId)??-999)&&this.lastFireTick.set(l.entityId,d),this.lastCooldown.set(l.entityId,l.attackCooldownTicks);let f=vc(l,t.get(l.entityId)??null,i,this.lastFireTick.get(l.entityId)??-999,this.builtTick.get(l.entityId)??-999,r!==null&&l.slotId===r,n.get(l.entityId)??120,this.lastRotation.get(l.entityId)??0);if(this.lastRotation.set(l.entityId,f.headRotationRad),f.rangeRingFrame&&this.hasFrame(`TowerRange`,f.rangeRingFrame)&&(this.rangeSprite||=this.scene.add.image(l.x,l.y,`TowerRange`,f.rangeRingFrame).setDepth(5),this.rangeSprite.setTexture(`TowerRange`,f.rangeRingFrame).setPosition(l.x,l.y).setAlpha(.75).setVisible(!0),c=!0,s+=1),f.hasMaxBottleAura&&this.hasFrame(`Bomb`,`towerbuff_bg_01.png`)){let e=this.auras.get(l.entityId);e||(e=this.scene.add.image(l.x,l.y,`Bomb`,`towerbuff_bg_01.png`).setDepth(5.2),this.auras.set(l.entityId,e)),e.setPosition(l.x,l.y).setRotation(i*.03%(Math.PI*2)).setAlpha(.65).setVisible(!0),s+=1}else this.auras.get(l.entityId)?.setVisible(!1);if(this.hasFrame(f.atlasId,f.baseFrame)){let e=this.bases.get(l.entityId);e||(e=this.scene.add.image(l.x,l.y,f.atlasId,f.baseFrame).setDepth(6),this.bases.set(l.entityId,e)),e.setTexture(f.atlasId,f.baseFrame).setPosition(l.x,l.y).setScale(f.scalePop),s+=1}let p=f.headFrame.replace(/([1-3])[23]\.png$/,`$11.png`),m=this.hasFrame(f.atlasId,f.headFrame)?f.headFrame:this.hasFrame(f.atlasId,p)?p:null;if(m){let e=this.heads.get(l.entityId);e||(e=this.scene.add.image(l.x,l.y,f.atlasId,m).setDepth(6.1),this.heads.set(l.entityId,e)),e.setTexture(f.atlasId,m).setPosition(l.x+f.recoilOffsetX,l.y+f.recoilOffsetY).setRotation(f.headRotationRad).setScale(f.scalePop*f.fireScaleX,f.scalePop*f.fireScaleY),s+=1}if(f.isFiring){let e=Math.max(0,i-(this.lastFireTick.get(l.entityId)??i))/14,t=Math.max(0,.72*(1-e));if(f.rotateHead){let n=l.x+Math.sin(f.headRotationRad)*20,r=l.y-Math.cos(f.headRotationRad)*20;this.fireFlashGfx.fillStyle(0xfff099,t),this.fireFlashGfx.fillCircle(n,r,5+6*(1-e))}else{let n=l.towerId===205?8186111:l.towerId===214?0xd08bff:0xffd24d,r=16+e*(l.towerId===202?78:54);this.fireFlashGfx.lineStyle(3,n,t),this.fireFlashGfx.strokeCircle(l.x,l.y,r)}}}!c&&this.rangeSprite&&this.rangeSprite.setVisible(!1);let l=new Set;for(let e of this.bases.keys())o.has(e)||l.add(e);for(let e of this.heads.keys())o.has(e)||l.add(e);for(let e of this.auras.keys())o.has(e)||l.add(e);for(let e of l)this.bases.get(e)?.destroy(),this.bases.delete(e),this.heads.get(e)?.destroy(),this.heads.delete(e),this.auras.get(e)?.destroy(),this.auras.delete(e),this.builtTick.delete(e),this.lastLevel.delete(e),this.lastFireTick.delete(e),this.lastCooldown.delete(e),this.lastRotation.delete(e);return s}clear(){for(let e of this.bases.values())e.destroy();for(let e of this.heads.values())e.destroy();for(let e of this.auras.values())e.destroy();this.bases.clear(),this.heads.clear(),this.auras.clear(),this.builtTick.clear(),this.lastLevel.clear(),this.lastFireTick.clear(),this.lastCooldown.clear(),this.lastRotation.clear(),this.rangeSprite?.destroy(),this.rangeSprite=null,this.fireFlashGfx?.destroy(),this.fireFlashGfx=null}},bc=new Set([202,203,205,208,209,211,212,213,215,217,224,226]);function xc(e,t,n,r,i=1,a,o,s){let c=o??e.xFp/1e4,l=s??e.yFp/1e4,u=Math.max(1,Math.min(3,i)),d=Ns(e.sourceTowerId,u),f=Ds(e.sourceTowerId,u),p=d?.atlasId??f?.projectileAtlasId??f?.atlasId??`TBottle`,m=d&&d.projectileFrames.length>0?d.projectileFrames:[f?.projectileFrame??`PBottle${u}1.png`],h=m[Math.floor(Math.max(0,r)/6)%m.length]??m[0]??`PBottle${u}1.png`,g=0;if(bc.has(e.sourceTowerId))g=r*.25%(Math.PI*2);else{let e=c-t,r=l-n;Math.hypot(e,r)>.05?g=Math.atan2(r,e)+Math.PI/2:a&&(g=Math.atan2(a.y-l,a.x-c)+Math.PI/2)}return{entityId:e.entityId,atlasId:p,frameName:h,x:c,y:l,rotationRad:g,usesLegacyDot:!1}}function Sc(e){let t=Math.max(0,Math.min(1,e/36));return{dy:-28*t-Math.sin(t*Math.PI)*14,alpha:t<.7?1:Math.max(0,1-(t-.7)/.3)}}var Cc=class{scene;projSprites=new Map;prevPos=new Map;seenSimProjIds=new Set;visualProjectiles=[];aoeRings=[];beams=[];impacts=[];lastImpactTickByTarget=new Map;framesUsed=new Set;simProjectilesSeen=0;visualProjectilesSpawned=0;aoeRingsSpawned=0;beamsSpawned=0;hitImpactsSpawned=0;popups=[];explosions=[];constructor(e){this.scene=e}hasFrame(e,t){return this.scene.textures.exists(e)&&this.scene.textures.get(e).has(t)}filterValidFrames(e,t){if(!this.scene.textures.exists(e))return[];let n=this.scene.textures.get(e);return t.filter(e=>n.has(e))}recordFrame(e,t){this.framesUsed.add(`${e}:${t}`)}getStats(){return{simProjectilesSeen:this.simProjectilesSeen,visualProjectilesSpawned:this.visualProjectilesSpawned,aoeRingsSpawned:this.aoeRingsSpawned,beamsSpawned:this.beamsSpawned,hitImpactsSpawned:this.hitImpactsSpawned,framesUsed:[...this.framesUsed]}}spawnCoinPopup(e,t,n,r){let i=this.scene.add.text(e+10,t-10,`+${n}`,{fontFamily:`luobo_bold, sans-serif`,fontSize:`16px`,color:`#ffe04d`,stroke:`#5a2d0c`,strokeThickness:3}).setOrigin(.5).setDepth(9.5),a=null;this.hasFrame(`LevProps`,`ingame_drop_coin.png`)&&(a=this.scene.add.image(e-10,t-10,`LevProps`,`ingame_drop_coin.png`).setDepth(9.4).setScale(.75)),this.popups.push({text:i,coin:a,startX:e,startY:t,createdTick:r})}spawnExplosion(e,t,n,r=1){if(!this.scene.textures.exists(`Bomb`))return;let i=this.scene.textures.get(`Bomb`),a=i.has(`BOMB11.png`)?`BOMB11.png`:i.has(`BOMB01.png`)?`BOMB01.png`:null;if(!a)return;this.recordFrame(`Bomb`,a);let o=this.scene.add.image(e,t,`Bomb`,a).setDepth(9.2).setScale(r);this.explosions.push({sprite:o,createdTick:n,baseScale:r})}spawnImpactSequence(e,t,n,r,i,a=1,o=12){if(this.impacts.length>=48)return;let s=this.filterValidFrames(e,t);if(s.length===0)return;let c=s[0];this.recordFrame(e,c);let l=this.scene.add.image(n,r,e,c).setDepth(9.15).setScale(a);this.impacts.push({sprite:l,atlasId:e,frames:s,createdTick:i,durationTicks:Math.max(8,o),baseScale:a}),this.hitImpactsSpawned+=1}spawnAttackVfx(e,t=0,n=0){let r=Ns(e.towerId,e.level);if(!r)return;let i=e.targetX+(e.applyRoadOffset?t:0),a=e.targetY+(e.applyRoadOffset?n:0);if(e.towerId===207&&r.critFrames&&r.critFrames.length>0&&this.spawnImpactSequence(r.atlasId,r.critFrames,i,a,e.tick,.95,12),e.hasSimProjectile)return;if(r.attackArchetype===`aoe_ring`){let t=this.filterValidFrames(r.atlasId,r.attackRingFrames);if(t.length>0&&this.aoeRings.length<24){let n=t[0];this.recordFrame(r.atlasId,n);let i=this.scene.add.image(e.originX,e.originY,r.atlasId,n).setDepth(8.8).setScale(.45),a=Math.max(1.05,Math.min(2.1,e.rangePx/95));this.aoeRings.push({sprite:i,atlasId:r.atlasId,frames:t,createdTick:e.tick,durationTicks:e.towerId===202?18:16,startScale:.45,endScale:a,spin:e.towerId===205}),this.aoeRingsSpawned+=1}if(e.towerId===205&&r.projectileFrames.length>0&&this.aoeRings.length<24){let t=this.filterValidFrames(r.atlasId,r.projectileFrames);if(t.length>0){this.recordFrame(r.atlasId,t[0]);let n=this.scene.add.image(e.originX,e.originY,r.atlasId,t[0]).setDepth(8.9).setScale(.5);this.aoeRings.push({sprite:n,atlasId:r.atlasId,frames:t,createdTick:e.tick,durationTicks:14,startScale:.5,endScale:1.45,spin:!0})}}return}if(r.attackArchetype===`beam`){let t=this.filterValidFrames(r.atlasId,r.beamFrames);if(t.length>0&&this.beams.length<24){let n=i-e.originX,o=a-e.originY,s=Math.max(24,Math.hypot(n,o)),c=Math.atan2(o,n)+Math.PI/2,l=e.originX+n/s*18,u=e.originY+o/s*18,d=t[0];this.recordFrame(r.atlasId,d);let f=this.scene.add.image(l,u,r.atlasId,d).setOrigin(.5,1).setRotation(c).setDepth(8.95),p=Math.max(24,f.height||64),m=Math.max(.5,Math.min(3.2,(s-12)/p));f.setScale(e.towerId===204?1.05:.9,m),this.beams.push({sprite:f,atlasId:r.atlasId,frames:t,createdTick:e.tick,durationTicks:9}),this.beamsSpawned+=1}return}let o=this.filterValidFrames(r.atlasId,r.projectileFrames);if(o.length===0||this.visualProjectiles.length>=36)return;let s=i-e.originX,c=a-e.originY,l=Math.max(1,Math.hypot(s,c)),u=e.originX+s/l*16,d=e.originY+c/l*16,f=o[0];this.recordFrame(r.atlasId,f);let p=r.attackArchetype===`boomerang`,m=bc.has(e.towerId),h=m?0:Math.atan2(c,s)+Math.PI/2,g=this.scene.add.image(u,d,r.atlasId,f).setRotation(h).setDepth(9.05);this.visualProjectiles.push({sprite:g,atlasId:r.atlasId,frames:o,impactFrames:r.impactFrames,towerId:e.towerId,isBoomerang:p,spinning:m,originX:u,originY:d,targetX:i,targetY:a,createdTick:e.tick,durationTicks:p?16:Math.max(8,Math.min(14,Math.round(l/22))),impactSpawned:!1}),this.visualProjectilesSpawned+=1}spawnHitImpact(e,t=0,n=0){let r=`${e.targetKind}:${e.targetEntityId}`,i=this.lastImpactTickByTarget.get(r)??-999;if(e.tick-i<4)return;this.lastImpactTickByTarget.set(r,e.tick);let a=Ns(e.sourceTowerId,e.sourceLevel),o=e.x+(e.applyRoadOffset?t:0),s=e.y+(e.applyRoadOffset?n:0);a&&a.impactFrames.length>0?this.spawnImpactSequence(a.atlasId,a.impactFrames,o,s,e.tick,e.targetKind===`obstacle`?.95:1,a.impactFrames.length>=6?15:11):this.spawnImpactSequence(`TBottle`,[`PBottle01.png`,`PBottle02.png`],o,s,e.tick,.9,10)}update(e,t,n,r,i,a=0,o=0){let s=new Set,c=0;for(let l of e){s.add(l.entityId);let e=l.xFp/j,u=l.yFp/j,d=l.targetMonsterEntityId===null?null:i?.get(l.targetMonsterEntityId)??null,f=r?.get(l.sourceTowerEntityId)??null,p=e,m=u;if(l.entityId>0&&f&&d&&(a!==0||o!==0)){let t=d.x-a,n=d.y-o,r=Math.max(1,Math.hypot(t-f.x,n-f.y)),i=Math.hypot(e-f.x,u-f.y),s=Math.max(0,Math.min(1,i/r));p=e+s*a,m=u+s*o}let h=this.prevPos.get(l.entityId)??{x:p,y:m},g=n?.get(l.sourceTowerEntityId)??1,_=xc(l,h.x,h.y,t,g,d,p,m);if(this.prevPos.set(l.entityId,{x:p,y:m}),this.hasFrame(_.atlasId,_.frameName)){this.seenSimProjIds.has(l.entityId)||(this.seenSimProjIds.add(l.entityId),this.simProjectilesSeen+=1),this.recordFrame(_.atlasId,_.frameName);let e=this.projSprites.get(l.entityId);e||(e=this.scene.add.image(_.x,_.y,_.atlasId,_.frameName).setDepth(9),this.projSprites.set(l.entityId,e)),e.setTexture(_.atlasId,_.frameName).setPosition(_.x,_.y).setRotation(_.rotationRad),c+=1}}for(let[e,t]of this.projSprites)s.has(e)||(t.destroy(),this.projSprites.delete(e),this.prevPos.delete(e));for(let e=this.visualProjectiles.length-1;e>=0;--e){let n=this.visualProjectiles[e],r=t-n.createdTick;if(r>=n.durationTicks){!n.impactSpawned&&n.impactFrames.length>0&&this.spawnImpactSequence(n.atlasId,n.impactFrames,n.targetX,n.targetY,t,.95,11),n.sprite.destroy(),this.visualProjectiles.splice(e,1);continue}let i=Math.max(0,Math.min(1,r/n.durationTicks)),a,o;if(n.isBoomerang){let e=i<.5?i*2:(1-i)*2,r=i<.5?1:-1,s=n.targetX-n.originX,c=n.targetY-n.originY,l=Math.max(1,Math.hypot(s,c)),u=-c/l*26*Math.sin(e*Math.PI)*r,d=s/l*26*Math.sin(e*Math.PI)*r;a=n.originX+s*e+u,o=n.originY+c*e+d,i>=.5&&!n.impactSpawned&&(n.impactSpawned=!0,this.spawnImpactSequence(n.atlasId,n.impactFrames,n.targetX,n.targetY,t,.95,10))}else a=n.originX+(n.targetX-n.originX)*i,o=n.originY+(n.targetY-n.originY)*i;let s=Math.floor(Math.max(0,r)/2)%n.frames.length,l=n.frames[s]??n.frames[0];this.hasFrame(n.atlasId,l)&&(this.recordFrame(n.atlasId,l),n.sprite.setFrame(l)),n.sprite.setPosition(a,o),n.spinning&&n.sprite.setRotation(r*.42%(Math.PI*2)),c+=1}for(let e=this.aoeRings.length-1;e>=0;--e){let n=this.aoeRings[e],r=t-n.createdTick;if(r>=n.durationTicks){n.sprite.destroy(),this.aoeRings.splice(e,1);continue}let i=Math.max(0,Math.min(1,r/n.durationTicks)),a=Math.min(n.frames.length-1,Math.floor(i*n.frames.length)),o=n.frames[a]??n.frames[0];this.hasFrame(n.atlasId,o)&&(this.recordFrame(n.atlasId,o),n.sprite.setFrame(o));let s=n.startScale+(n.endScale-n.startScale)*i,l=i<.65?.95:Math.max(0,.95*(1-(i-.65)/.35));n.sprite.setScale(s).setAlpha(l),n.spin&&n.sprite.setRotation(r*.2%(Math.PI*2)),c+=1}for(let e=this.beams.length-1;e>=0;--e){let n=this.beams[e],r=t-n.createdTick;if(r>=n.durationTicks){n.sprite.destroy(),this.beams.splice(e,1);continue}let i=Math.max(0,Math.min(1,r/n.durationTicks)),a=Math.floor(Math.max(0,r)/2)%n.frames.length,o=n.frames[a]??n.frames[0];this.hasFrame(n.atlasId,o)&&(this.recordFrame(n.atlasId,o),n.sprite.setFrame(o)),n.sprite.setAlpha(i<.6?.95:Math.max(0,.95*(1-(i-.6)/.4))),c+=1}for(let e=this.impacts.length-1;e>=0;--e){let n=this.impacts[e],r=t-n.createdTick;if(r>=n.durationTicks){n.sprite.destroy(),this.impacts.splice(e,1);continue}let i=Math.max(0,Math.min(1,r/n.durationTicks)),a=Math.min(n.frames.length-1,Math.floor(i*n.frames.length)),o=n.frames[a]??n.frames[0];this.hasFrame(n.atlasId,o)&&(this.recordFrame(n.atlasId,o),n.sprite.setFrame(o)),n.sprite.setScale(n.baseScale*(.85+.35*i)).setAlpha(i<.6?1:Math.max(0,1-(i-.6)/.4)),c+=1}for(let e=this.popups.length-1;e>=0;--e){let n=this.popups[e],r=t-n.createdTick;if(r>=36){n.text.destroy(),n.coin?.destroy(),this.popups.splice(e,1);continue}let{dy:i,alpha:a}=Sc(r);n.text.setPosition(n.startX+10,n.startY-10+i).setAlpha(a),n.coin?.setPosition(n.startX-10,n.startY-10+i).setAlpha(a)}let l=this.scene.textures.exists(`Bomb`)?this.scene.textures.get(`Bomb`):null;for(let e=this.explosions.length-1;e>=0;--e){let n=this.explosions[e],r=t-n.createdTick;if(r>=18){n.sprite.destroy(),this.explosions.splice(e,1);continue}let i=`BOMB1${Math.min(6,Math.floor(r/3)+1)}.png`;l?.has(i)&&(this.recordFrame(`Bomb`,i),n.sprite.setFrame(i)),n.sprite.setScale(n.baseScale*(.85+r*.025)).setAlpha(Math.max(0,1-r/18)),c+=1}return c}clear(){for(let e of this.explosions)e.sprite.destroy();this.explosions.length=0;for(let e of this.projSprites.values())e.destroy();this.projSprites.clear(),this.prevPos.clear(),this.seenSimProjIds.clear();for(let e of this.visualProjectiles)e.sprite.destroy();this.visualProjectiles.length=0;for(let e of this.aoeRings)e.sprite.destroy();this.aoeRings.length=0;for(let e of this.beams)e.sprite.destroy();this.beams.length=0;for(let e of this.impacts)e.sprite.destroy();this.impacts.length=0,this.lastImpactTickByTarget.clear();for(let e of this.popups)e.text.destroy(),e.coin?.destroy();this.popups.length=0}},wc=class extends e.Scene{controller;pack;mapLayers;obstacleRenderer;towerRenderer;carrotRenderer;monsterRenderer;vfxRenderer;overlay;propVfxOverlay=null;selectionOverlay;stage=``;lastTick=-1;seenFireProjIds=new Set;projFireTicks=new Map;staticFramesCount=0;focusObstacleId=null;focusMonsterId=null;draggingTrackId=null;dragMoved=!1;draggingSliderSlotId=null;slideDrag=new Zs;monsters=new Map;originalFramesDrawn=0;renderedMonsters=0;renderedProjectiles=0;renderedDeployHighlights=0;ready=!1;getCombatVfxTelemetry(){return{...this.vfxRenderer?.getStats()??{simProjectilesSeen:0,visualProjectilesSpawned:0,aoeRingsSpawned:0,beamsSpawned:0,hitImpactsSpawned:0,framesUsed:[]},monsterHitFlashes:this.monsterRenderer?.hitFlashesRendered??0,obstacleHitFlashes:this.obstacleRenderer?.hitFlashesRendered??0}}constructor(e,t){super({key:`BattleScene`}),this.controller=e,this.pack=t}preload(){for(let e of this.pack.atlases)this.load.atlas(e.id,e.textureUrl,e.json)}create(){for(let e of this.pack.atlases){let t=tc(this,e.id,e.json);t&&Pr(e.textureUrl,t)}zr(),this.mapLayers=new fc(this),this.obstacleRenderer=new _c(this),this.towerRenderer=new yc(this),this.carrotRenderer=new lc(this),this.monsterRenderer=new mc(this),this.vfxRenderer=new Cc(this),this.selectionOverlay=this.add.graphics().setDepth(2.6),this.propVfxOverlay=this.add.graphics().setDepth(14);let e=e=>{let t=this.game.canvas,n=typeof document<`u`?document.getElementById(`app`):null;if(t&&n&&typeof window<`u`){let r=window.getComputedStyle(n).transform;if(r&&r!==`none`){let n=r.match(/matrix\(([^)]+)\)/);if(n){let r=n[1].split(`,`).map(e=>Number.parseFloat(e.trim()));if(r.length>=4&&Math.abs(r[0])<.25&&r[1]>.75){let n=e.event,r=null,i=null;if(n&&`changedTouches`in n&&n.changedTouches&&n.changedTouches.length>0?(r=n.changedTouches[0].clientX,i=n.changedTouches[0].clientY):n&&`clientX`in n&&typeof n.clientX==`number`&&(r=n.clientX,i=n.clientY),r!==null&&i!==null){let e=t.getBoundingClientRect();if(e.width>0&&e.height>0)return{x:(i-e.top)/e.height*this.scale.width,y:(e.right-r)/e.width*this.scale.height}}}}}}return{x:e.x,y:e.y}};this.input.on(`pointerdown`,t=>{let{x:n,y:r}=e(t),i=this.controller.snapshot(),a=this.controller.map();if(this.mapLayers.updateSliders(i.slideTracks,a.grid.tileWidth||70,a.grid.tileHeight||70),this.controller.getSelectedBenchUnitId()!==null){let e=this.controller.getBuildableEmptySlots().filter(e=>n>=e.x&&n<=e.x+e.width&&r>=e.y&&r<=e.y+e.height).sort((e,t)=>e.width*e.height-t.width*t.height)[0];if(e){this.controller.selectSlot(e.slotId);return}}let o=(a.grid.tileWidth||70)/2,s=-(a.grid.tileHeight||70)/2,c=a.grid.tileWidth||70,l=a.grid.tileHeight||70;if(this.slideDrag.handlePointerDown(n,r,c,l,i.slideTracks,this.controller)){this.draggingTrackId=this.slideDrag.draggingTrackId,this.dragMoved=this.slideDrag.dragMoved,this.draggingSliderSlotId=this.slideDrag.draggingSliderSlotId;return}let u=i.towers.find(e=>Math.hypot(n-e.x,r-e.y)<28);if(u){this.controller.selectSlot(u.slotId);return}let d=i.monsters.find(e=>{let t=e.xFp/j+o,i=e.yFp/j+s;return Math.hypot(n-t,r-i)<30});if(d){this.focusMonsterId=this.focusMonsterId===d.entityId?null:d.entityId,this.focusMonsterId!==null&&this.focusObstacleId!==null&&(this.controller.focusObstacle(this.focusObstacleId),this.focusObstacleId=this.controller.getFocusedObstacleId());return}let f=new Set(this.controller.getObstacleRuntimeStates().filter(e=>e.alive).map(e=>e.id)),p=a.obstacles.find(e=>e.kind===`SCENERY_OBSTACLE`&&f.has(e.id)&&n>=e.x&&n<=e.x+e.width&&r>=e.y&&r<=e.y+e.height);if(p){this.controller.focusObstacle(p.id),this.focusObstacleId=this.controller.getFocusedObstacleId(),this.focusMonsterId=null;return}let m=new Set(i.towers.map(e=>e.slotId)),h=this.controller.getRuntimeSlots().filter(e=>(this.controller.isSlotBuildable(e.slotId)||m.has(e.slotId))&&n>=e.x&&n<=e.x+e.width&&r>=e.y&&r<=e.y+e.height).sort((e,t)=>e.width*e.height-t.width*t.height)[0];h?this.controller.selectSlot(h.slotId):this.mapLayers.flashForbidden(n,r,performance.now())}),this.input.on(`pointermove`,t=>{if(this.draggingTrackId===null||!t.isDown)return;let{x:n,y:r}=e(t),i=this.controller.snapshot(),a=this.controller.map(),o=a.grid.tileWidth||70,s=a.grid.tileHeight||70;this.slideDrag.handlePointerMove(n,r,t.isDown,o,s,i.slideTracks,this.controller),this.dragMoved=this.slideDrag.dragMoved}),this.input.on(`pointerup`,()=>{this.slideDrag.handlePointerUp(this.controller),this.draggingTrackId=null,this.dragMoved=!1,this.draggingSliderSlotId=null}),this.pack.resolver.resolveBackground(1),this.ready=!0}rebuildMap(e){this.stage=this.controller.snapshot().stageId,this.focusObstacleId=null,this.focusMonsterId=null,this.obstacleRenderer.clear(),this.towerRenderer.clear(),this.monsterRenderer.clear(),this.vfxRenderer.clear();let t=Number(this.stage.split(`_`)[0])||1;this.pack.resolver.resolveBackground(t);for(let t of e.lpobSlots)this.pack.resolver.resolveSlot(t.slotId,e.mapId);this.staticFramesCount=this.mapLayers.renderStaticLayers(e,t,this.scale.width||910,this.scale.height||490)}update(e,t){this.controller.frame(performance.now());let n=this.controller.snapshot(),r=this.controller.map();n.tick<this.lastTick&&(this.monsters.clear(),this.monsterRenderer?.clear(),this.vfxRenderer?.clear()),this.lastTick=n.tick;let i=new Set;for(let e of n.monsters){i.add(e.entityId);let t=e.xFp/j,r=e.yFp/j,a=this.monsters.get(e.entityId);a?(a.x=t,a.y=r,a.hp=e.hpFp,e.hpFp<a.lastHp&&(a.damagedAt=n.tick),a.lastHp=e.hpFp):(a={x:t,y:r,hp:e.hpFp,lastHp:e.hpFp,damagedAt:-100},this.monsters.set(e.entityId,a))}for(let e of[...this.monsters.keys()])i.has(e)||this.monsters.delete(e);if(this.focusMonsterId!==null&&!n.monsters.some(e=>e.entityId===this.focusMonsterId)&&(this.focusMonsterId=null),!this.mapLayers){this.overlay?.clear(),this.renderedMonsters=n.monsters.length,this.renderedProjectiles=n.projectiles.length;return}this.stage!==n.stageId&&this.rebuildMap(r);let a=Number(this.stage.split(`_`)[0])||1,o=(r.grid.tileWidth||70)/2,s=-(r.grid.tileHeight||70)/2;this.mapLayers.updateEffects(performance.now()),this.selectionOverlay?.clear();let c=this.controller.getBuildableEmptySlots(),l=this.controller.getSelectedBenchUnitId()!==null;if(this.selectionOverlay){let e=.5+.5*Math.sin(performance.now()*.008);if(l){this.renderedDeployHighlights=c.length;for(let t of c){this.selectionOverlay.fillStyle(3732092,.22+.16*e),this.selectionOverlay.fillRoundedRect(t.x+4,t.y+4,t.width-8,t.height-8,10),this.selectionOverlay.lineStyle(3,9306038,.78+.22*e),this.selectionOverlay.strokeRoundedRect(t.x+4,t.y+4,t.width-8,t.height-8,10);let n=t.x+t.width/2,r=t.y+t.height/2;this.selectionOverlay.lineStyle(2.5,0xffffff,.85),this.selectionOverlay.lineBetween(n-8,r,n+8,r),this.selectionOverlay.lineBetween(n,r-8,n,r+8)}}else if(this.renderedDeployHighlights=0,n.phase===`prep`||n.phase===`between_waves`||n.towers.length===0)for(let e of c)this.selectionOverlay.fillStyle(0xfff3c4,.07),this.selectionOverlay.fillRoundedRect(e.x+6,e.y+6,e.width-12,e.height-12,8),this.selectionOverlay.lineStyle(1.5,0xffe48f,.28),this.selectionOverlay.strokeRoundedRect(e.x+6,e.y+6,e.width-12,e.height-12,8);let t=this.controller.getRuntimeSlots().find(e=>e.slotId===this.controller.ui.selectedSlotId);if(t){let e=.65+.3*Math.sin(n.tick*.18);this.selectionOverlay.lineStyle(3,0xffef99,e),this.selectionOverlay.strokeRoundedRect(t.x+3,t.y+3,t.width-6,t.height-6,8)}}let u=0,d=new Map(this.controller.getObstacleRuntimeStates().map(e=>[e.id,e]));this.focusObstacleId=this.controller.getFocusedObstacleId();let f=r.obstacles.filter(e=>e.kind===`SCENERY_OBSTACLE`).map(e=>{let t=d.get(e.id);return{obstacle:e,hp:t?.hp??e.hp??2e3,maxHp:t?.maxHp??e.hp??2e3,lastHitTick:t?.lastHitTick??-999,alive:t?.alive??!0}});u+=this.obstacleRenderer.update(f,r.grid.heightPx,a,this.focusObstacleId,n.tick);let p=new Map;for(let e of n.monsters)p.set(e.entityId,{x:e.xFp/j+o,y:e.yFp/j+s});let m=new Map,h=new Map,g=new Map;for(let e of n.towers){g.set(e.entityId,{x:e.x,y:e.y});let t=pr.getTower(e.towerId)?.levels[e.level-1]?.rangePx??120;h.set(e.entityId,t);let n=this.focusMonsterId===null?null:p.get(this.focusMonsterId);if(n&&Math.hypot(n.x-e.x,n.y-e.y)<=t+35){m.set(e.entityId,n);continue}let r=[...p.values()].sort((t,n)=>Math.hypot(t.x-e.x,t.y-e.y)-Math.hypot(n.x-e.x,n.y-e.y))[0];if(r&&Math.hypot(r.x-e.x,r.y-e.y)<=t+35)m.set(e.entityId,r);else if(this.focusObstacleId!==null){let n=d.get(this.focusObstacleId);n&&n.alive&&Math.hypot(n.x-e.x,n.y-e.y)<=t+35&&m.set(e.entityId,{x:n.x,y:n.y})}}let _=new Set;for(let e of n.projectiles)_.add(e.entityId),this.seenFireProjIds.has(e.entityId)||(this.seenFireProjIds.add(e.entityId),this.projFireTicks.set(e.sourceTowerEntityId,n.tick));for(let e of this.seenFireProjIds)_.has(e)||this.seenFireProjIds.delete(e);let v=this.controller.drainCombatAttackVfxEvents(),y=this.controller.drainCombatHitVfxEvents(),b=new Map(this.projFireTicks);for(let e of v)e.tick>(b.get(e.towerEntityId)??-999)&&b.set(e.towerEntityId,e.tick);for(let[e,t]of this.controller.getObstacleFireTicks())t>(b.get(e)??-999)&&b.set(e,t);u+=this.towerRenderer.update(n.towers,m,h,this.controller.ui.selectedSlotId??null,n.tick,b);let x=r.waypoints.at(-1);x&&(u+=this.carrotRenderer.update(x.x+o,x.y+s,Math.round(n.carrotHpFp/j),n.tick,n.phase)),u+=this.monsterRenderer.update(n.monsters,t,!!this.controller.ui.paused,n.tick,a,this.focusMonsterId,o,s);for(let e of this.controller.drainKillVfxEvents())this.vfxRenderer.spawnCoinPopup(e.x+o,e.y+s,e.gold,e.tick);for(let e of this.controller.drainObstacleCoinPopups())this.vfxRenderer.spawnCoinPopup(e.x,e.y,e.gold,e.tick);for(let e of this.controller.drainExplosionVfxEvents())this.vfxRenderer.spawnExplosion(e.x+o,e.y+s,e.tick,e.scale);for(let e of v)this.vfxRenderer.spawnAttackVfx(e,o,s);for(let e of y)this.vfxRenderer.spawnHitImpact(e,o,s);let S=new Map(n.towers.map(e=>[e.entityId,e.level])),C=this.controller.getObstacleVisualProjectiles(),ee=C.length>0?[...n.projectiles,...C]:n.projectiles;u+=this.vfxRenderer.update(ee,n.tick,S,g,p,o,s),this.originalFramesDrawn=this.staticFramesCount+u,this.renderedMonsters=n.monsters.length,this.renderedProjectiles=ee.length}};async function Tc(){if(typeof navigator>`u`||!(`serviceWorker`in navigator))return!1;try{return await navigator.serviceWorker.register(`./sw.js`,{scope:`./`}),!0}catch{return!1}}function Ec(){let e=new Map;return{get length(){return e.size},clear(){e.clear()},getItem(t){return e.get(t)??null},key(t){return Array.from(e.keys())[t]??null},removeItem(t){e.delete(t)},setItem(t,n){e.set(t,n)}}}function Dc({pack:t}){let n=Me(null),r=Me(null);r.current||=new qs(new Is(Ec()),t.resolver,t.hasOriginalPack,t.diagnostics,{},{enableM2:!0,starterKit:!0,hasAudioPack:t.hasAudioPack,autoWave:!0,initialPaused:!0});let i=r.current,[,a]=A(0),[o,s]=A(`menu`),c=Me(`menu`);c.current=o;let[l,u]=A(!1),[d,f]=A(0),[p,m]=A(!1),h=Me(!1),[g,_]=A(()=>{try{let e=globalThis.localStorage?.getItem(`carrot3_mobile_orientation_v1`);if(e===`portrait`||e===`landscape`)return e}catch{}return`landscape`}),v=e=>{typeof document<`u`&&(document.documentElement.dataset.mobileOrientation=e);try{(globalThis.screen?.orientation)?.lock?.(e===`landscape`?`landscape-primary`:`portrait-primary`)?.catch?.(()=>{})}catch{}};je(()=>{typeof document<`u`&&(document.documentElement.dataset.mobileOrientation=g);let e=requestAnimationFrame(()=>{window.dispatchEvent(new Event(`resize`))});return()=>cancelAnimationFrame(e)},[g]);let y=()=>{_(e=>{let t=e===`landscape`?`portrait`:`landscape`;try{globalThis.localStorage?.setItem(`carrot3_mobile_orientation_v1`,t)}catch{}return v(t),t})},b=()=>{c.current===`battle`&&(h.current=!!i.ui.paused,i.ui.paused||i.action({type:`TogglePause`})),f(0),u(!0)},x=()=>{u(!1),c.current===`battle`&&!h.current&&i.ui.paused&&i.action({type:`TogglePause`})};je(()=>{Nr(t.atlases,{deferImageLoad:!0}),i.onChange=()=>{a(e=>e+1)};let r=new wc(i,t),o=new e.Game({type:e.CANVAS,width:910,height:490,parent:n.current,backgroundColor:`#3f220e`,banner:!1,audio:{noAudio:!0},scene:r,scale:{mode:e.Scale.FIT,autoCenter:e.Scale.CENTER_BOTH},render:{antialias:!0,pixelArt:!1},fps:{target:60}});Object.defineProperty(window,"__CARROT3_STATE__",{configurable:!0,value:()=>Object.freeze({...i.telemetry(),renderer:Object.freeze({ready:r.ready,originalFramesDrawn:r.originalFramesDrawn,monsters:r.renderedMonsters,projectiles:r.renderedProjectiles,deployHighlightCount:r.renderedDeployHighlights,vfx:Object.freeze(r.getCombatVfxTelemetry())})})});let s=0,l=()=>{s&&cancelAnimationFrame(s),s=requestAnimationFrame(()=>{s=0;let e=n.current,t=e?e.clientWidth||e.getBoundingClientRect().width:0,r=e?e.clientHeight||e.getBoundingClientRect().height:0;t>0&&r>0&&o.scale.setParentSize(Math.floor(t),Math.floor(r)),o.scale.refresh();let i=document.getElementById(`app`),a=o.canvas;if(i&&a&&t>0&&r>0){let e=window.getComputedStyle(i).transform;if(e&&e.startsWith(`matrix(0, 1, -1, 0`)){let e=Math.min(t/910,r/490),n=Math.max(1,Math.floor(910*e)),i=Math.max(1,Math.floor(490*e));a.style.width=`${n}px`,a.style.height=`${i}px`,a.style.marginLeft=`${Math.floor((t-n)/2)}px`,a.style.marginTop=`${Math.floor((r-i)/2)}px`}}})},u=typeof ResizeObserver<`u`&&n.current?new ResizeObserver(l):null;u&&n.current&&u.observe(n.current),window.addEventListener(`resize`,l),window.addEventListener(`orientationchange`,l);let d=()=>{document.hidden&&!i.ui.paused&&i.action({type:`TogglePause`})};typeof document<`u`&&document.fonts?.load&&document.fonts.load(`800 16px "luobo_multicolore"`).catch(()=>{});let f=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;let t=e.target?.tagName;if(t===`INPUT`||t===`TEXTAREA`||t===`SELECT`||c.current!==`battle`)return;let n=i.viewModel().isBattleEnded;e.key===`m`||e.key===`M`?i.action({type:`ToggleBgmMute`}):n||(e.code===`Space`?(e.preventDefault(),i.action({type:`TogglePause`})):e.key===`d`||e.key===`D`?i.m2Command({type:`Reroll`}):(e.key===`f`||e.key===`F`)&&i.m2Command({type:`BuyXP`}))},p=()=>{i.unlockAudio(),window.removeEventListener(`touchstart`,p),window.removeEventListener(`pointerdown`,p)};return window.addEventListener(`touchstart`,p,{passive:!0}),window.addEventListener(`pointerdown`,p,{passive:!0}),document.addEventListener(`visibilitychange`,d),window.addEventListener(`keydown`,f),()=>{window.removeEventListener(`keydown`,f),s&&cancelAnimationFrame(s),u?.disconnect(),window.removeEventListener(`resize`,l),window.removeEventListener(`orientationchange`,l),window.removeEventListener(`touchstart`,p),window.removeEventListener(`pointerdown`,p),document.removeEventListener(`visibilitychange`,d),i.dispose(),i.onChange=()=>{},o.destroy(!0),delete window.__CARROT3_STATE__}},[i,t]);let S=e=>{e.type===`OpenTutorial`?b():e.type===`ReturnToTitle`?(i.action(e),s(`menu`)):e.type===`OpenStageSelect`?(i.action(e),s(`stage_select`)):i.action(e)},ee=e=>{i.unlockAudio(),v(g),i.resetStage(e),s(`battle`)},te=i.viewModel();return K(C,{children:[K(ti,{viewModel:o===`battle`?te:{...te,settlement:{...te.settlement,visible:!1}},canvasHostRef:n,m2AutoChess:i.m2ViewModel()??null,onM2Command:e=>i.m2Command(e),taotaoWildcards:i.getTaotaoWildcards(),onTransformTaotao:(e,t)=>i.transformTaotao(e,t),onSelectBenchUnit:e=>i.selectBenchUnit(e),onDeployBenchUnitToSlot:(e,t)=>i.deployBenchUnit(e,t),onSellSelectedBenchUnit:()=>i.sellSelectedBenchUnit(),onToggleShopLock:()=>i.toggleShopLock(),boardCount:i.snapshot().towers.length,onMergeUpgradeTower:e=>i.mergeUpgradeTower(e),mobileOrientation:g,onCommand:e=>i.command(e),onAction:S}),o===`battle`&&!l&&!p&&i.snapshot().stageId===`1_1`&&i.snapshot().wave<=1&&!i.viewModel().isBattleEnded?K(`div`,{class:`c3-battle-tip-banner`,"data-testid":`battle-tutorial-tip`,role:`status`,children:[K(`span`,{class:`c3-battle-tip-text`,children:`💡 整备提示：先从商店买棋子 → 点备战席棋子，地图会亮起绿色空位 → 点绿框部署！`}),K(`div`,{class:`c3-battle-tip-actions`,children:[K(`button`,{type:`button`,class:`c3-btn c3-battle-tip-btn`,"data-testid":`btn-tip-open-tutorial`,onClick:b,children:`详细教学`}),K(`button`,{type:`button`,class:`c3-btn c3-btn-primary c3-battle-tip-btn`,"data-testid":`btn-dismiss-battle-tip`,onClick:()=>m(!0),children:`知道了`})]})]}):null,o===`battle`?null:K(ni,{view:o,stages:i.getStageCatalog(),onStartFromBeginning:()=>ee(`1_1`),onOpenStageSelect:()=>s(`stage_select`),onSelectStage:e=>ee(e),onBackToMenu:()=>s(`menu`),onOpenTutorial:b,mobileOrientation:g,onToggleMobileOrientation:y}),K(ii,{visible:l,stepIndex:d,onStepChange:f,onClose:x})]})}if(Dr(),typeof document<`u`)try{let e=globalThis.localStorage?.getItem(`carrot3_mobile_orientation_v1`);document.documentElement.dataset.mobileOrientation=e===`portrait`?`portrait`:`landscape`}catch{document.documentElement.dataset.mobileOrientation=`landscape`}var Oc=document.getElementById(`app`);function kc(e,t){let n=Math.max(0,Math.min(100,Math.round(e)));_e(K(`div`,{class:`c3-boot-screen`,role:`status`,"data-testid":`boot-loading-screen`,children:[K(`div`,{class:`c3-boot-title`,children:`保卫萝卜3 · 桃桃自走棋`}),K(`div`,{class:`c3-boot-bar-wrap`,role:`progressbar`,"aria-valuenow":n,"aria-valuemin":0,"aria-valuemax":100,children:K(`div`,{class:`c3-boot-bar-fill`,style:{width:`${n}%`}})}),K(`div`,{class:`c3-boot-pct`,children:[t,` `,n,`%`]})]}),Oc)}kc(12,`正在加载核心战场资源…`),Tc(),Xs(void 0,{tier0Only:!0,onProgress:(e,t)=>{kc(15+e/Math.max(1,t)*80,`正在准备原版图集…`)}}).then(e=>{kc(100,`即将进入战场…`),Nr(e.atlases,{deferImageLoad:!0}),_e(K(Dc,{pack:e}),Oc)});