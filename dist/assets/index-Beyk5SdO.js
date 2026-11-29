(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function n0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var wu={exports:{}},Ra={},Tu={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xp;function Uv(){if(Xp)return Mt;Xp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.iterator;function y(b){return b===null||typeof b!="object"?null:(b=S&&b[S]||b["@@iterator"],typeof b=="function"?b:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,C={};function x(b,H,me){this.props=b,this.context=H,this.refs=C,this.updater=me||E}x.prototype.isReactComponent={},x.prototype.setState=function(b,H){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,H,"setState")},x.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function v(){}v.prototype=x.prototype;function N(b,H,me){this.props=b,this.context=H,this.refs=C,this.updater=me||E}var F=N.prototype=new v;F.constructor=N,M(F,x.prototype),F.isPureReactComponent=!0;var L=Array.isArray,U=Object.prototype.hasOwnProperty,O={current:null},w={key:!0,ref:!0,__self:!0,__source:!0};function P(b,H,me){var j,oe={},fe=null,xe=null;if(H!=null)for(j in H.ref!==void 0&&(xe=H.ref),H.key!==void 0&&(fe=""+H.key),H)U.call(H,j)&&!w.hasOwnProperty(j)&&(oe[j]=H[j]);var ue=arguments.length-2;if(ue===1)oe.children=me;else if(1<ue){for(var be=Array(ue),nt=0;nt<ue;nt++)be[nt]=arguments[nt+2];oe.children=be}if(b&&b.defaultProps)for(j in ue=b.defaultProps,ue)oe[j]===void 0&&(oe[j]=ue[j]);return{$$typeof:s,type:b,key:fe,ref:xe,props:oe,_owner:O.current}}function K(b,H){return{$$typeof:s,type:b.type,key:H,ref:b.ref,props:b.props,_owner:b._owner}}function z(b){return typeof b=="object"&&b!==null&&b.$$typeof===s}function q(b){var H={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(me){return H[me]})}var ee=/\/+/g;function de(b,H){return typeof b=="object"&&b!==null&&b.key!=null?q(""+b.key):H.toString(36)}function W(b,H,me,j,oe){var fe=typeof b;(fe==="undefined"||fe==="boolean")&&(b=null);var xe=!1;if(b===null)xe=!0;else switch(fe){case"string":case"number":xe=!0;break;case"object":switch(b.$$typeof){case s:case e:xe=!0}}if(xe)return xe=b,oe=oe(xe),b=j===""?"."+de(xe,0):j,L(oe)?(me="",b!=null&&(me=b.replace(ee,"$&/")+"/"),W(oe,H,me,"",function(nt){return nt})):oe!=null&&(z(oe)&&(oe=K(oe,me+(!oe.key||xe&&xe.key===oe.key?"":(""+oe.key).replace(ee,"$&/")+"/")+b)),H.push(oe)),1;if(xe=0,j=j===""?".":j+":",L(b))for(var ue=0;ue<b.length;ue++){fe=b[ue];var be=j+de(fe,ue);xe+=W(fe,H,me,be,oe)}else if(be=y(b),typeof be=="function")for(b=be.call(b),ue=0;!(fe=b.next()).done;)fe=fe.value,be=j+de(fe,ue++),xe+=W(fe,H,me,be,oe);else if(fe==="object")throw H=String(b),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return xe}function ae(b,H,me){if(b==null)return b;var j=[],oe=0;return W(b,j,"","",function(fe){return H.call(me,fe,oe++)}),j}function pe(b){if(b._status===-1){var H=b._result;H=H(),H.then(function(me){(b._status===0||b._status===-1)&&(b._status=1,b._result=me)},function(me){(b._status===0||b._status===-1)&&(b._status=2,b._result=me)}),b._status===-1&&(b._status=0,b._result=H)}if(b._status===1)return b._result.default;throw b._result}var Z={current:null},Q={transition:null},Y={ReactCurrentDispatcher:Z,ReactCurrentBatchConfig:Q,ReactCurrentOwner:O};function D(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:ae,forEach:function(b,H,me){ae(b,function(){H.apply(this,arguments)},me)},count:function(b){var H=0;return ae(b,function(){H++}),H},toArray:function(b){return ae(b,function(H){return H})||[]},only:function(b){if(!z(b))throw Error("React.Children.only expected to receive a single React element child.");return b}},Mt.Component=x,Mt.Fragment=t,Mt.Profiler=o,Mt.PureComponent=N,Mt.StrictMode=r,Mt.Suspense=p,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,Mt.act=D,Mt.cloneElement=function(b,H,me){if(b==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+b+".");var j=M({},b.props),oe=b.key,fe=b.ref,xe=b._owner;if(H!=null){if(H.ref!==void 0&&(fe=H.ref,xe=O.current),H.key!==void 0&&(oe=""+H.key),b.type&&b.type.defaultProps)var ue=b.type.defaultProps;for(be in H)U.call(H,be)&&!w.hasOwnProperty(be)&&(j[be]=H[be]===void 0&&ue!==void 0?ue[be]:H[be])}var be=arguments.length-2;if(be===1)j.children=me;else if(1<be){ue=Array(be);for(var nt=0;nt<be;nt++)ue[nt]=arguments[nt+2];j.children=ue}return{$$typeof:s,type:b.type,key:oe,ref:fe,props:j,_owner:xe}},Mt.createContext=function(b){return b={$$typeof:u,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},b.Provider={$$typeof:l,_context:b},b.Consumer=b},Mt.createElement=P,Mt.createFactory=function(b){var H=P.bind(null,b);return H.type=b,H},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(b){return{$$typeof:f,render:b}},Mt.isValidElement=z,Mt.lazy=function(b){return{$$typeof:_,_payload:{_status:-1,_result:b},_init:pe}},Mt.memo=function(b,H){return{$$typeof:m,type:b,compare:H===void 0?null:H}},Mt.startTransition=function(b){var H=Q.transition;Q.transition={};try{b()}finally{Q.transition=H}},Mt.unstable_act=D,Mt.useCallback=function(b,H){return Z.current.useCallback(b,H)},Mt.useContext=function(b){return Z.current.useContext(b)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(b){return Z.current.useDeferredValue(b)},Mt.useEffect=function(b,H){return Z.current.useEffect(b,H)},Mt.useId=function(){return Z.current.useId()},Mt.useImperativeHandle=function(b,H,me){return Z.current.useImperativeHandle(b,H,me)},Mt.useInsertionEffect=function(b,H){return Z.current.useInsertionEffect(b,H)},Mt.useLayoutEffect=function(b,H){return Z.current.useLayoutEffect(b,H)},Mt.useMemo=function(b,H){return Z.current.useMemo(b,H)},Mt.useReducer=function(b,H,me){return Z.current.useReducer(b,H,me)},Mt.useRef=function(b){return Z.current.useRef(b)},Mt.useState=function(b){return Z.current.useState(b)},Mt.useSyncExternalStore=function(b,H,me){return Z.current.useSyncExternalStore(b,H,me)},Mt.useTransition=function(){return Z.current.useTransition()},Mt.version="18.3.1",Mt}var $p;function Qd(){return $p||($p=1,Tu.exports=Uv()),Tu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function Ov(){if(qp)return Ra;qp=1;var s=Qd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,p,m){var _,S={},y=null,E=null;m!==void 0&&(y=""+m),p.key!==void 0&&(y=""+p.key),p.ref!==void 0&&(E=p.ref);for(_ in p)r.call(p,_)&&!l.hasOwnProperty(_)&&(S[_]=p[_]);if(f&&f.defaultProps)for(_ in p=f.defaultProps,p)S[_]===void 0&&(S[_]=p[_]);return{$$typeof:e,type:f,key:y,ref:E,props:S,_owner:o.current}}return Ra.Fragment=t,Ra.jsx=u,Ra.jsxs=u,Ra}var Yp;function Fv(){return Yp||(Yp=1,wu.exports=Ov()),wu.exports}var h=Fv(),tt=Qd();const kv=n0(tt);var el={},Au={exports:{}},Vn={},Cu={exports:{}},Ru={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kp;function Bv(){return Kp||(Kp=1,(function(s){function e(Q,Y){var D=Q.length;Q.push(Y);e:for(;0<D;){var b=D-1>>>1,H=Q[b];if(0<o(H,Y))Q[b]=Y,Q[D]=H,D=b;else break e}}function t(Q){return Q.length===0?null:Q[0]}function r(Q){if(Q.length===0)return null;var Y=Q[0],D=Q.pop();if(D!==Y){Q[0]=D;e:for(var b=0,H=Q.length,me=H>>>1;b<me;){var j=2*(b+1)-1,oe=Q[j],fe=j+1,xe=Q[fe];if(0>o(oe,D))fe<H&&0>o(xe,oe)?(Q[b]=xe,Q[fe]=D,b=fe):(Q[b]=oe,Q[j]=D,b=j);else if(fe<H&&0>o(xe,D))Q[b]=xe,Q[fe]=D,b=fe;else break e}}return Y}function o(Q,Y){var D=Q.sortIndex-Y.sortIndex;return D!==0?D:Q.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var p=[],m=[],_=1,S=null,y=3,E=!1,M=!1,C=!1,x=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F(Q){for(var Y=t(m);Y!==null;){if(Y.callback===null)r(m);else if(Y.startTime<=Q)r(m),Y.sortIndex=Y.expirationTime,e(p,Y);else break;Y=t(m)}}function L(Q){if(C=!1,F(Q),!M)if(t(p)!==null)M=!0,pe(U);else{var Y=t(m);Y!==null&&Z(L,Y.startTime-Q)}}function U(Q,Y){M=!1,C&&(C=!1,v(P),P=-1),E=!0;var D=y;try{for(F(Y),S=t(p);S!==null&&(!(S.expirationTime>Y)||Q&&!q());){var b=S.callback;if(typeof b=="function"){S.callback=null,y=S.priorityLevel;var H=b(S.expirationTime<=Y);Y=s.unstable_now(),typeof H=="function"?S.callback=H:S===t(p)&&r(p),F(Y)}else r(p);S=t(p)}if(S!==null)var me=!0;else{var j=t(m);j!==null&&Z(L,j.startTime-Y),me=!1}return me}finally{S=null,y=D,E=!1}}var O=!1,w=null,P=-1,K=5,z=-1;function q(){return!(s.unstable_now()-z<K)}function ee(){if(w!==null){var Q=s.unstable_now();z=Q;var Y=!0;try{Y=w(!0,Q)}finally{Y?de():(O=!1,w=null)}}else O=!1}var de;if(typeof N=="function")de=function(){N(ee)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,ae=W.port2;W.port1.onmessage=ee,de=function(){ae.postMessage(null)}}else de=function(){x(ee,0)};function pe(Q){w=Q,O||(O=!0,de())}function Z(Q,Y){P=x(function(){Q(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Q){Q.callback=null},s.unstable_continueExecution=function(){M||E||(M=!0,pe(U))},s.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<Q?Math.floor(1e3/Q):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(Q){switch(y){case 1:case 2:case 3:var Y=3;break;default:Y=y}var D=y;y=Y;try{return Q()}finally{y=D}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(Q,Y){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var D=y;y=Q;try{return Y()}finally{y=D}},s.unstable_scheduleCallback=function(Q,Y,D){var b=s.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?b+D:b):D=b,Q){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=D+H,Q={id:_++,callback:Y,priorityLevel:Q,startTime:D,expirationTime:H,sortIndex:-1},D>b?(Q.sortIndex=D,e(m,Q),t(p)===null&&Q===t(m)&&(C?(v(P),P=-1):C=!0,Z(L,D-b))):(Q.sortIndex=H,e(p,Q),M||E||(M=!0,pe(U))),Q},s.unstable_shouldYield=q,s.unstable_wrapCallback=function(Q){var Y=y;return function(){var D=y;y=Y;try{return Q.apply(this,arguments)}finally{y=D}}}})(Ru)),Ru}var Zp;function zv(){return Zp||(Zp=1,Cu.exports=Bv()),Cu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qp;function Hv(){if(Qp)return Vn;Qp=1;var s=Qd(),e=zv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},S={};function y(n){return p.call(S,n)?!0:p.call(_,n)?!1:m.test(n)?S[n]=!0:(_[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(n,i,a,c,d,g,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new C(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new C(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new C(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new C(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new C(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new C(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new C(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new C(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new C(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,N);x[i]=new C(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,N);x[i]=new C(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,N);x[i]=new C(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new C(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new C(n,1,!1,n.toLowerCase(),null,!0,!0)});function F(n,i,a,c){var d=x.hasOwnProperty(i)?x[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,d,c)&&(a=null),c||d===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),O=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),q=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),de=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),Z=Symbol.for("react.offscreen"),Q=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=Q&&n[Q]||n["@@iterator"],typeof n=="function"?n:null)}var D=Object.assign,b;function H(n){if(b===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);b=i&&i[1]||""}return`
`+b+n}var me=!1;function j(n,i){if(!n||me)return"";me=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var c=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){c=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){c=ce}n()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var d=ce.stack.split(`
`),g=c.stack.split(`
`),T=d.length-1,k=g.length-1;1<=T&&0<=k&&d[T]!==g[k];)k--;for(;1<=T&&0<=k;T--,k--)if(d[T]!==g[k]){if(T!==1||k!==1)do if(T--,k--,0>k||d[T]!==g[k]){var V=`
`+d[T].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=T&&0<=k);break}}}finally{me=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?H(n):""}function oe(n){switch(n.tag){case 5:return H(n.type);case 16:return H("Lazy");case 13:return H("Suspense");case 19:return H("SuspenseList");case 0:case 2:case 15:return n=j(n.type,!1),n;case 11:return n=j(n.type.render,!1),n;case 1:return n=j(n.type,!0),n;default:return""}}function fe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case w:return"Fragment";case O:return"Portal";case K:return"Profiler";case P:return"StrictMode";case de:return"Suspense";case W:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case q:return(n.displayName||"Context")+".Consumer";case z:return(n._context.displayName||"Context")+".Provider";case ee:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:fe(n.type)||"Memo";case pe:i=n._payload,n=n._init;try{return fe(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(i);case 8:return i===P?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ue(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function nt(n){var i=be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){c=""+T,g.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ke(n){n._valueTracker||(n._valueTracker=nt(n))}function Qe(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=be(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function st(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function He(n,i){var a=i.checked;return D({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Et(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=ue(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function bt(n,i){i=i.checked,i!=null&&F(n,"checked",i,!1)}function Nt(n,i){bt(n,i);var a=ue(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?$t(n,i.type,a):i.hasOwnProperty("defaultValue")&&$t(n,i.type,ue(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function yt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function $t(n,i,a){(i!=="number"||st(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Le=Array.isArray;function Ge(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+ue(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Ft(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return D({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function sn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Le(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ue(a)}}function X(n,i){var a=ue(i.value),c=ue(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Sn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function kt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?kt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ie,Wt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ie=Ie||document.createElement("div"),Ie.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ie.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function it(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var ot={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(ot).forEach(function(n){I.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ot[i]=ot[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||ot.hasOwnProperty(n)&&ot[n]?(""+i).trim():i+"px"}function ne(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=A(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var we=D({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ye(n,i){if(i){if(we[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ne(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ue=null;function ge(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ve=null,Ce=null,B=null;function _e(n){if(n=pa(n)){if(typeof ve!="function")throw Error(t(280));var i=n.stateNode;i&&(i=mo(i),ve(n.stateNode,n.type,i))}}function he(n){Ce?B?B.push(n):B=[n]:Ce=n}function De(){if(Ce){var n=Ce,i=B;if(B=Ce=null,_e(n),i)for(n=0;n<i.length;n++)_e(i[n])}}function Ae(n,i){return n(i)}function Pe(){}var Je=!1;function xt(n,i,a){if(Je)return n(i,a);Je=!0;try{return Ae(n,i,a)}finally{Je=!1,(Ce!==null||B!==null)&&(Pe(),De())}}function Ee(n,i){var a=n.stateNode;if(a===null)return null;var c=mo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var at=!1;if(f)try{var ht={};Object.defineProperty(ht,"passive",{get:function(){at=!0}}),window.addEventListener("test",ht,ht),window.removeEventListener("test",ht,ht)}catch{at=!1}function ze(n,i,a,c,d,g,T,k,V){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Me){this.onError(Me)}}var Tt=!1,Zt=null,Xn=!1,ts=null,qs={onError:function(n){Tt=!0,Zt=n}};function Yl(n,i,a,c,d,g,T,k,V){Tt=!1,Zt=null,ze.apply(qs,arguments)}function Ya(n,i,a,c,d,g,T,k,V){if(Yl.apply(this,arguments),Tt){if(Tt){var ce=Zt;Tt=!1,Zt=null}else throw Error(t(198));Xn||(Xn=!0,ts=ce)}}function Ei(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function bi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ns(n){if(Ei(n)!==n)throw Error(t(188))}function Ka(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var g=d.alternate;if(g===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===g.child){for(g=d.child;g;){if(g===a)return ns(d),n;if(g===c)return ns(d),i;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=g;else{for(var T=!1,k=d.child;k;){if(k===a){T=!0,a=d,c=g;break}if(k===c){T=!0,c=d,a=g;break}k=k.sibling}if(!T){for(k=g.child;k;){if(k===a){T=!0,a=g,c=d;break}if(k===c){T=!0,c=g,a=d;break}k=k.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Ys(n){return n=Ka(n),n!==null?Pr(n):null}function Pr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Pr(n);if(i!==null)return i;n=n.sibling}return null}var Ks=e.unstable_scheduleCallback,Zs=e.unstable_cancelCallback,Lr=e.unstable_shouldYield,Kl=e.unstable_requestPaint,qt=e.unstable_now,Za=e.unstable_getCurrentPriorityLevel,Qs=e.unstable_ImmediatePriority,Qa=e.unstable_UserBlockingPriority,is=e.unstable_NormalPriority,Ja=e.unstable_LowPriority,R=e.unstable_IdlePriority,G=null,re=null;function te(n){if(re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(G,n,void 0,(n.current.flags&128)===128)}catch{}}var J=Math.clz32?Math.clz32:Oe,Fe=Math.log,je=Math.LN2;function Oe(n){return n>>>=0,n===0?32:31-(Fe(n)/je|0)|0}var Be=64,$e=4194304;function dt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function vt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,g=n.pingedLanes,T=a&268435455;if(T!==0){var k=T&~d;k!==0?c=dt(k):(g&=T,g!==0&&(c=dt(g)))}else T=a&~d,T!==0?c=dt(T):g!==0&&(c=dt(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,g=i&-i,d>=g||d===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-J(i),d=1<<a,c|=n[a],i&=~d;return c}function qe(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function St(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,g=n.pendingLanes;0<g;){var T=31-J(g),k=1<<T,V=d[T];V===-1?((k&a)===0||(k&c)!==0)&&(d[T]=qe(k,i)):V<=i&&(n.expiredLanes|=k),g&=~k}}function Yt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function zt(){var n=Be;return Be<<=1,(Be&4194240)===0&&(Be=64),n}function It(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function en(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-J(i),n[i]=a}function Ye(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-J(a),g=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~g}}function un(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-J(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var et=0;function wi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var dn,nr,ci,Ti,wt,an=!1,wn=[],Lt=null,Gt=null,gn=null,ir=new Map,Js=new Map,rr=[],ix="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rf(n,i){switch(n){case"focusin":case"focusout":Lt=null;break;case"dragenter":case"dragleave":Gt=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":ir.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Js.delete(i.pointerId)}}function ea(n,i,a,c,d,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[d]},i!==null&&(i=pa(i),i!==null&&nr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function rx(n,i,a,c,d){switch(i){case"focusin":return Lt=ea(Lt,n,i,a,c,d),!0;case"dragenter":return Gt=ea(Gt,n,i,a,c,d),!0;case"mouseover":return gn=ea(gn,n,i,a,c,d),!0;case"pointerover":var g=d.pointerId;return ir.set(g,ea(ir.get(g)||null,n,i,a,c,d)),!0;case"gotpointercapture":return g=d.pointerId,Js.set(g,ea(Js.get(g)||null,n,i,a,c,d)),!0}return!1}function Nf(n){var i=Dr(n.target);if(i!==null){var a=Ei(i);if(a!==null){if(i=a.tag,i===13){if(i=bi(a),i!==null){n.blockedOn=i,wt(n.priority,function(){ci(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function eo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Ql(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Ue=c,a.target.dispatchEvent(c),Ue=null}else return i=pa(a),i!==null&&nr(i),n.blockedOn=a,!1;i.shift()}return!0}function Pf(n,i,a){eo(n)&&a.delete(i)}function sx(){an=!1,Lt!==null&&eo(Lt)&&(Lt=null),Gt!==null&&eo(Gt)&&(Gt=null),gn!==null&&eo(gn)&&(gn=null),ir.forEach(Pf),Js.forEach(Pf)}function ta(n,i){n.blockedOn===i&&(n.blockedOn=null,an||(an=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,sx)))}function na(n){function i(d){return ta(d,n)}if(0<wn.length){ta(wn[0],n);for(var a=1;a<wn.length;a++){var c=wn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Lt!==null&&ta(Lt,n),Gt!==null&&ta(Gt,n),gn!==null&&ta(gn,n),ir.forEach(i),Js.forEach(i),a=0;a<rr.length;a++)c=rr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<rr.length&&(a=rr[0],a.blockedOn===null);)Nf(a),a.blockedOn===null&&rr.shift()}var rs=L.ReactCurrentBatchConfig,to=!0;function ax(n,i,a,c){var d=et,g=rs.transition;rs.transition=null;try{et=1,Zl(n,i,a,c)}finally{et=d,rs.transition=g}}function ox(n,i,a,c){var d=et,g=rs.transition;rs.transition=null;try{et=4,Zl(n,i,a,c)}finally{et=d,rs.transition=g}}function Zl(n,i,a,c){if(to){var d=Ql(n,i,a,c);if(d===null)mc(n,i,c,no,a),Rf(n,c);else if(rx(d,n,i,a,c))c.stopPropagation();else if(Rf(n,c),i&4&&-1<ix.indexOf(n)){for(;d!==null;){var g=pa(d);if(g!==null&&dn(g),g=Ql(n,i,a,c),g===null&&mc(n,i,c,no,a),g===d)break;d=g}d!==null&&c.stopPropagation()}else mc(n,i,c,null,a)}}var no=null;function Ql(n,i,a,c){if(no=null,n=ge(c),n=Dr(n),n!==null)if(i=Ei(n),i===null)n=null;else if(a=i.tag,a===13){if(n=bi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return no=n,null}function Lf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Za()){case Qs:return 1;case Qa:return 4;case is:case Ja:return 16;case R:return 536870912;default:return 16}default:return 16}}var sr=null,Jl=null,io=null;function Df(){if(io)return io;var n,i=Jl,a=i.length,c,d="value"in sr?sr.value:sr.textContent,g=d.length;for(n=0;n<a&&i[n]===d[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===d[g-c];c++);return io=d.slice(n,1<c?1-c:void 0)}function ro(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function so(){return!0}function If(){return!1}function $n(n){function i(a,c,d,g,T){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=g,this.target=T,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(g):g[k]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?so:If,this.isPropagationStopped=If,this}return D(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=so)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=so)},persist:function(){},isPersistent:so}),i}var ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ec=$n(ss),ia=D({},ss,{view:0,detail:0}),lx=$n(ia),tc,nc,ra,ao=D({},ia,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ra&&(ra&&n.type==="mousemove"?(tc=n.screenX-ra.screenX,nc=n.screenY-ra.screenY):nc=tc=0,ra=n),tc)},movementY:function(n){return"movementY"in n?n.movementY:nc}}),Uf=$n(ao),cx=D({},ao,{dataTransfer:0}),ux=$n(cx),dx=D({},ia,{relatedTarget:0}),ic=$n(dx),fx=D({},ss,{animationName:0,elapsedTime:0,pseudoElement:0}),hx=$n(fx),px=D({},ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),mx=$n(px),gx=D({},ss,{data:0}),Of=$n(gx),xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_x={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=_x[n])?!!i[n]:!1}function rc(){return yx}var Sx=D({},ia,{key:function(n){if(n.key){var i=xx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ro(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?vx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rc,charCode:function(n){return n.type==="keypress"?ro(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ro(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Mx=$n(Sx),Ex=D({},ao,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ff=$n(Ex),bx=D({},ia,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rc}),wx=$n(bx),Tx=D({},ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ax=$n(Tx),Cx=D({},ao,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Rx=$n(Cx),Nx=[9,13,27,32],sc=f&&"CompositionEvent"in window,sa=null;f&&"documentMode"in document&&(sa=document.documentMode);var Px=f&&"TextEvent"in window&&!sa,kf=f&&(!sc||sa&&8<sa&&11>=sa),Bf=" ",zf=!1;function Hf(n,i){switch(n){case"keyup":return Nx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var as=!1;function Lx(n,i){switch(n){case"compositionend":return Gf(i);case"keypress":return i.which!==32?null:(zf=!0,Bf);case"textInput":return n=i.data,n===Bf&&zf?null:n;default:return null}}function Dx(n,i){if(as)return n==="compositionend"||!sc&&Hf(n,i)?(n=Df(),io=Jl=sr=null,as=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return kf&&i.locale!=="ko"?null:i.data;default:return null}}var Ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Ix[n.type]:i==="textarea"}function Wf(n,i,a,c){he(c),i=fo(i,"onChange"),0<i.length&&(a=new ec("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var aa=null,oa=null;function Ux(n){lh(n,0)}function oo(n){var i=ds(n);if(Qe(i))return n}function Ox(n,i){if(n==="change")return i}var jf=!1;if(f){var ac;if(f){var oc="oninput"in document;if(!oc){var Xf=document.createElement("div");Xf.setAttribute("oninput","return;"),oc=typeof Xf.oninput=="function"}ac=oc}else ac=!1;jf=ac&&(!document.documentMode||9<document.documentMode)}function $f(){aa&&(aa.detachEvent("onpropertychange",qf),oa=aa=null)}function qf(n){if(n.propertyName==="value"&&oo(oa)){var i=[];Wf(i,oa,n,ge(n)),xt(Ux,i)}}function Fx(n,i,a){n==="focusin"?($f(),aa=i,oa=a,aa.attachEvent("onpropertychange",qf)):n==="focusout"&&$f()}function kx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return oo(oa)}function Bx(n,i){if(n==="click")return oo(i)}function zx(n,i){if(n==="input"||n==="change")return oo(i)}function Hx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ui=typeof Object.is=="function"?Object.is:Hx;function la(n,i){if(ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!p.call(i,d)||!ui(n[d],i[d]))return!1}return!0}function Yf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Kf(n,i){var a=Yf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Yf(a)}}function Zf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Zf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Qf(){for(var n=window,i=st();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=st(n.document)}return i}function lc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Gx(n){var i=Qf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Zf(a.ownerDocument.documentElement,a)){if(c!==null&&lc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,g=Math.min(c.start,d);c=c.end===void 0?g:Math.min(c.end,d),!n.extend&&g>c&&(d=c,c=g,g=d),d=Kf(a,g);var T=Kf(a,c);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Vx=f&&"documentMode"in document&&11>=document.documentMode,os=null,cc=null,ca=null,uc=!1;function Jf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uc||os==null||os!==st(c)||(c=os,"selectionStart"in c&&lc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ca&&la(ca,c)||(ca=c,c=fo(cc,"onSelect"),0<c.length&&(i=new ec("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=os)))}function lo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ls={animationend:lo("Animation","AnimationEnd"),animationiteration:lo("Animation","AnimationIteration"),animationstart:lo("Animation","AnimationStart"),transitionend:lo("Transition","TransitionEnd")},dc={},eh={};f&&(eh=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function co(n){if(dc[n])return dc[n];if(!ls[n])return n;var i=ls[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in eh)return dc[n]=i[a];return n}var th=co("animationend"),nh=co("animationiteration"),ih=co("animationstart"),rh=co("transitionend"),sh=new Map,ah="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ar(n,i){sh.set(n,i),l(i,[n])}for(var fc=0;fc<ah.length;fc++){var hc=ah[fc],Wx=hc.toLowerCase(),jx=hc[0].toUpperCase()+hc.slice(1);ar(Wx,"on"+jx)}ar(th,"onAnimationEnd"),ar(nh,"onAnimationIteration"),ar(ih,"onAnimationStart"),ar("dblclick","onDoubleClick"),ar("focusin","onFocus"),ar("focusout","onBlur"),ar(rh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xx=new Set("cancel close invalid load scroll toggle".split(" ").concat(ua));function oh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Ya(c,i,void 0,n),n.currentTarget=null}function lh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var T=c.length-1;0<=T;T--){var k=c[T],V=k.instance,ce=k.currentTarget;if(k=k.listener,V!==g&&d.isPropagationStopped())break e;oh(d,k,ce),g=V}else for(T=0;T<c.length;T++){if(k=c[T],V=k.instance,ce=k.currentTarget,k=k.listener,V!==g&&d.isPropagationStopped())break e;oh(d,k,ce),g=V}}}if(Xn)throw n=ts,Xn=!1,ts=null,n}function jt(n,i){var a=i[Sc];a===void 0&&(a=i[Sc]=new Set);var c=n+"__bubble";a.has(c)||(ch(i,n,2,!1),a.add(c))}function pc(n,i,a){var c=0;i&&(c|=4),ch(a,n,c,i)}var uo="_reactListening"+Math.random().toString(36).slice(2);function da(n){if(!n[uo]){n[uo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Xx.has(a)||pc(a,!1,n),pc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[uo]||(i[uo]=!0,pc("selectionchange",!1,i))}}function ch(n,i,a,c){switch(Lf(i)){case 1:var d=ax;break;case 4:d=ox;break;default:d=Zl}a=d.bind(null,i,a,n),d=void 0,!at||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function mc(n,i,a,c,d){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var k=c.stateNode.containerInfo;if(k===d||k.nodeType===8&&k.parentNode===d)break;if(T===4)for(T=c.return;T!==null;){var V=T.tag;if((V===3||V===4)&&(V=T.stateNode.containerInfo,V===d||V.nodeType===8&&V.parentNode===d))return;T=T.return}for(;k!==null;){if(T=Dr(k),T===null)return;if(V=T.tag,V===5||V===6){c=g=T;continue e}k=k.parentNode}}c=c.return}xt(function(){var ce=g,Me=ge(a),Te=[];e:{var Se=sh.get(n);if(Se!==void 0){var We=ec,Ke=n;switch(n){case"keypress":if(ro(a)===0)break e;case"keydown":case"keyup":We=Mx;break;case"focusin":Ke="focus",We=ic;break;case"focusout":Ke="blur",We=ic;break;case"beforeblur":case"afterblur":We=ic;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":We=Uf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":We=ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":We=wx;break;case th:case nh:case ih:We=hx;break;case rh:We=Ax;break;case"scroll":We=lx;break;case"wheel":We=Rx;break;case"copy":case"cut":case"paste":We=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":We=Ff}var Ze=(i&4)!==0,on=!Ze&&n==="scroll",ie=Ze?Se!==null?Se+"Capture":null:Se;Ze=[];for(var $=ce,se;$!==null;){se=$;var Re=se.stateNode;if(se.tag===5&&Re!==null&&(se=Re,ie!==null&&(Re=Ee($,ie),Re!=null&&Ze.push(fa($,Re,se)))),on)break;$=$.return}0<Ze.length&&(Se=new We(Se,Ke,null,a,Me),Te.push({event:Se,listeners:Ze}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",We=n==="mouseout"||n==="pointerout",Se&&a!==Ue&&(Ke=a.relatedTarget||a.fromElement)&&(Dr(Ke)||Ke[Bi]))break e;if((We||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,We?(Ke=a.relatedTarget||a.toElement,We=ce,Ke=Ke?Dr(Ke):null,Ke!==null&&(on=Ei(Ke),Ke!==on||Ke.tag!==5&&Ke.tag!==6)&&(Ke=null)):(We=null,Ke=ce),We!==Ke)){if(Ze=Uf,Re="onMouseLeave",ie="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&(Ze=Ff,Re="onPointerLeave",ie="onPointerEnter",$="pointer"),on=We==null?Se:ds(We),se=Ke==null?Se:ds(Ke),Se=new Ze(Re,$+"leave",We,a,Me),Se.target=on,Se.relatedTarget=se,Re=null,Dr(Me)===ce&&(Ze=new Ze(ie,$+"enter",Ke,a,Me),Ze.target=se,Ze.relatedTarget=on,Re=Ze),on=Re,We&&Ke)t:{for(Ze=We,ie=Ke,$=0,se=Ze;se;se=cs(se))$++;for(se=0,Re=ie;Re;Re=cs(Re))se++;for(;0<$-se;)Ze=cs(Ze),$--;for(;0<se-$;)ie=cs(ie),se--;for(;$--;){if(Ze===ie||ie!==null&&Ze===ie.alternate)break t;Ze=cs(Ze),ie=cs(ie)}Ze=null}else Ze=null;We!==null&&uh(Te,Se,We,Ze,!1),Ke!==null&&on!==null&&uh(Te,on,Ke,Ze,!0)}}e:{if(Se=ce?ds(ce):window,We=Se.nodeName&&Se.nodeName.toLowerCase(),We==="select"||We==="input"&&Se.type==="file")var rt=Ox;else if(Vf(Se))if(jf)rt=zx;else{rt=kx;var ct=Fx}else(We=Se.nodeName)&&We.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(rt=Bx);if(rt&&(rt=rt(n,ce))){Wf(Te,rt,a,Me);break e}ct&&ct(n,Se,ce),n==="focusout"&&(ct=Se._wrapperState)&&ct.controlled&&Se.type==="number"&&$t(Se,"number",Se.value)}switch(ct=ce?ds(ce):window,n){case"focusin":(Vf(ct)||ct.contentEditable==="true")&&(os=ct,cc=ce,ca=null);break;case"focusout":ca=cc=os=null;break;case"mousedown":uc=!0;break;case"contextmenu":case"mouseup":case"dragend":uc=!1,Jf(Te,a,Me);break;case"selectionchange":if(Vx)break;case"keydown":case"keyup":Jf(Te,a,Me)}var ut;if(sc)e:{switch(n){case"compositionstart":var pt="onCompositionStart";break e;case"compositionend":pt="onCompositionEnd";break e;case"compositionupdate":pt="onCompositionUpdate";break e}pt=void 0}else as?Hf(n,a)&&(pt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(pt="onCompositionStart");pt&&(kf&&a.locale!=="ko"&&(as||pt!=="onCompositionStart"?pt==="onCompositionEnd"&&as&&(ut=Df()):(sr=Me,Jl="value"in sr?sr.value:sr.textContent,as=!0)),ct=fo(ce,pt),0<ct.length&&(pt=new Of(pt,n,null,a,Me),Te.push({event:pt,listeners:ct}),ut?pt.data=ut:(ut=Gf(a),ut!==null&&(pt.data=ut)))),(ut=Px?Lx(n,a):Dx(n,a))&&(ce=fo(ce,"onBeforeInput"),0<ce.length&&(Me=new Of("onBeforeInput","beforeinput",null,a,Me),Te.push({event:Me,listeners:ce}),Me.data=ut))}lh(Te,i)})}function fa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function fo(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,g=d.stateNode;d.tag===5&&g!==null&&(d=g,g=Ee(n,a),g!=null&&c.unshift(fa(n,g,d)),g=Ee(n,i),g!=null&&c.push(fa(n,g,d))),n=n.return}return c}function cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function uh(n,i,a,c,d){for(var g=i._reactName,T=[];a!==null&&a!==c;){var k=a,V=k.alternate,ce=k.stateNode;if(V!==null&&V===c)break;k.tag===5&&ce!==null&&(k=ce,d?(V=Ee(a,g),V!=null&&T.unshift(fa(a,V,k))):d||(V=Ee(a,g),V!=null&&T.push(fa(a,V,k)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var $x=/\r\n?/g,qx=/\u0000|\uFFFD/g;function dh(n){return(typeof n=="string"?n:""+n).replace($x,`
`).replace(qx,"")}function ho(n,i,a){if(i=dh(i),dh(n)!==i&&a)throw Error(t(425))}function po(){}var gc=null,xc=null;function vc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var _c=typeof setTimeout=="function"?setTimeout:void 0,Yx=typeof clearTimeout=="function"?clearTimeout:void 0,fh=typeof Promise=="function"?Promise:void 0,Kx=typeof queueMicrotask=="function"?queueMicrotask:typeof fh<"u"?function(n){return fh.resolve(null).then(n).catch(Zx)}:_c;function Zx(n){setTimeout(function(){throw n})}function yc(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),na(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);na(i)}function or(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function hh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var us=Math.random().toString(36).slice(2),Ai="__reactFiber$"+us,ha="__reactProps$"+us,Bi="__reactContainer$"+us,Sc="__reactEvents$"+us,Qx="__reactListeners$"+us,Jx="__reactHandles$"+us;function Dr(n){var i=n[Ai];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ai]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=hh(n);n!==null;){if(a=n[Ai])return a;n=hh(n)}return i}n=a,a=n.parentNode}return null}function pa(n){return n=n[Ai]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ds(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function mo(n){return n[ha]||null}var Mc=[],fs=-1;function lr(n){return{current:n}}function Xt(n){0>fs||(n.current=Mc[fs],Mc[fs]=null,fs--)}function Vt(n,i){fs++,Mc[fs]=n.current,n.current=i}var cr={},Tn=lr(cr),kn=lr(!1),Ir=cr;function hs(n,i){var a=n.type.contextTypes;if(!a)return cr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},g;for(g in a)d[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Bn(n){return n=n.childContextTypes,n!=null}function go(){Xt(kn),Xt(Tn)}function ph(n,i,a){if(Tn.current!==cr)throw Error(t(168));Vt(Tn,i),Vt(kn,a)}function mh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,xe(n)||"Unknown",d));return D({},a,c)}function xo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cr,Ir=Tn.current,Vt(Tn,n),Vt(kn,kn.current),!0}function gh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=mh(n,i,Ir),c.__reactInternalMemoizedMergedChildContext=n,Xt(kn),Xt(Tn),Vt(Tn,n)):Xt(kn),Vt(kn,a)}var zi=null,vo=!1,Ec=!1;function xh(n){zi===null?zi=[n]:zi.push(n)}function ev(n){vo=!0,xh(n)}function ur(){if(!Ec&&zi!==null){Ec=!0;var n=0,i=et;try{var a=zi;for(et=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}zi=null,vo=!1}catch(d){throw zi!==null&&(zi=zi.slice(n+1)),Ks(Qs,ur),d}finally{et=i,Ec=!1}}return null}var ps=[],ms=0,_o=null,yo=0,ei=[],ti=0,Ur=null,Hi=1,Gi="";function Or(n,i){ps[ms++]=yo,ps[ms++]=_o,_o=n,yo=i}function vh(n,i,a){ei[ti++]=Hi,ei[ti++]=Gi,ei[ti++]=Ur,Ur=n;var c=Hi;n=Gi;var d=32-J(c)-1;c&=~(1<<d),a+=1;var g=32-J(i)+d;if(30<g){var T=d-d%5;g=(c&(1<<T)-1).toString(32),c>>=T,d-=T,Hi=1<<32-J(i)+d|a<<d|c,Gi=g+n}else Hi=1<<g|a<<d|c,Gi=n}function bc(n){n.return!==null&&(Or(n,1),vh(n,1,0))}function wc(n){for(;n===_o;)_o=ps[--ms],ps[ms]=null,yo=ps[--ms],ps[ms]=null;for(;n===Ur;)Ur=ei[--ti],ei[ti]=null,Gi=ei[--ti],ei[ti]=null,Hi=ei[--ti],ei[ti]=null}var qn=null,Yn=null,Kt=!1,di=null;function _h(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function yh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,qn=n,Yn=or(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,qn=n,Yn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Ur!==null?{id:Hi,overflow:Gi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,qn=n,Yn=null,!0):!1;default:return!1}}function Tc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ac(n){if(Kt){var i=Yn;if(i){var a=i;if(!yh(n,i)){if(Tc(n))throw Error(t(418));i=or(a.nextSibling);var c=qn;i&&yh(n,i)?_h(c,a):(n.flags=n.flags&-4097|2,Kt=!1,qn=n)}}else{if(Tc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Kt=!1,qn=n}}}function Sh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;qn=n}function So(n){if(n!==qn)return!1;if(!Kt)return Sh(n),Kt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!vc(n.type,n.memoizedProps)),i&&(i=Yn)){if(Tc(n))throw Mh(),Error(t(418));for(;i;)_h(n,i),i=or(i.nextSibling)}if(Sh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Yn=or(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Yn=null}}else Yn=qn?or(n.stateNode.nextSibling):null;return!0}function Mh(){for(var n=Yn;n;)n=or(n.nextSibling)}function gs(){Yn=qn=null,Kt=!1}function Cc(n){di===null?di=[n]:di.push(n)}var tv=L.ReactCurrentBatchConfig;function ma(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(T){var k=d.refs;T===null?delete k[g]:k[g]=T},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Mo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Eh(n){var i=n._init;return i(n._payload)}function bh(n){function i(ie,$){if(n){var se=ie.deletions;se===null?(ie.deletions=[$],ie.flags|=16):se.push($)}}function a(ie,$){if(!n)return null;for(;$!==null;)i(ie,$),$=$.sibling;return null}function c(ie,$){for(ie=new Map;$!==null;)$.key!==null?ie.set($.key,$):ie.set($.index,$),$=$.sibling;return ie}function d(ie,$){return ie=vr(ie,$),ie.index=0,ie.sibling=null,ie}function g(ie,$,se){return ie.index=se,n?(se=ie.alternate,se!==null?(se=se.index,se<$?(ie.flags|=2,$):se):(ie.flags|=2,$)):(ie.flags|=1048576,$)}function T(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function k(ie,$,se,Re){return $===null||$.tag!==6?($=_u(se,ie.mode,Re),$.return=ie,$):($=d($,se),$.return=ie,$)}function V(ie,$,se,Re){var rt=se.type;return rt===w?Me(ie,$,se.props.children,Re,se.key):$!==null&&($.elementType===rt||typeof rt=="object"&&rt!==null&&rt.$$typeof===pe&&Eh(rt)===$.type)?(Re=d($,se.props),Re.ref=ma(ie,$,se),Re.return=ie,Re):(Re=Xo(se.type,se.key,se.props,null,ie.mode,Re),Re.ref=ma(ie,$,se),Re.return=ie,Re)}function ce(ie,$,se,Re){return $===null||$.tag!==4||$.stateNode.containerInfo!==se.containerInfo||$.stateNode.implementation!==se.implementation?($=yu(se,ie.mode,Re),$.return=ie,$):($=d($,se.children||[]),$.return=ie,$)}function Me(ie,$,se,Re,rt){return $===null||$.tag!==7?($=Wr(se,ie.mode,Re,rt),$.return=ie,$):($=d($,se),$.return=ie,$)}function Te(ie,$,se){if(typeof $=="string"&&$!==""||typeof $=="number")return $=_u(""+$,ie.mode,se),$.return=ie,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case U:return se=Xo($.type,$.key,$.props,null,ie.mode,se),se.ref=ma(ie,null,$),se.return=ie,se;case O:return $=yu($,ie.mode,se),$.return=ie,$;case pe:var Re=$._init;return Te(ie,Re($._payload),se)}if(Le($)||Y($))return $=Wr($,ie.mode,se,null),$.return=ie,$;Mo(ie,$)}return null}function Se(ie,$,se,Re){var rt=$!==null?$.key:null;if(typeof se=="string"&&se!==""||typeof se=="number")return rt!==null?null:k(ie,$,""+se,Re);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case U:return se.key===rt?V(ie,$,se,Re):null;case O:return se.key===rt?ce(ie,$,se,Re):null;case pe:return rt=se._init,Se(ie,$,rt(se._payload),Re)}if(Le(se)||Y(se))return rt!==null?null:Me(ie,$,se,Re,null);Mo(ie,se)}return null}function We(ie,$,se,Re,rt){if(typeof Re=="string"&&Re!==""||typeof Re=="number")return ie=ie.get(se)||null,k($,ie,""+Re,rt);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case U:return ie=ie.get(Re.key===null?se:Re.key)||null,V($,ie,Re,rt);case O:return ie=ie.get(Re.key===null?se:Re.key)||null,ce($,ie,Re,rt);case pe:var ct=Re._init;return We(ie,$,se,ct(Re._payload),rt)}if(Le(Re)||Y(Re))return ie=ie.get(se)||null,Me($,ie,Re,rt,null);Mo($,Re)}return null}function Ke(ie,$,se,Re){for(var rt=null,ct=null,ut=$,pt=$=0,_n=null;ut!==null&&pt<se.length;pt++){ut.index>pt?(_n=ut,ut=null):_n=ut.sibling;var Dt=Se(ie,ut,se[pt],Re);if(Dt===null){ut===null&&(ut=_n);break}n&&ut&&Dt.alternate===null&&i(ie,ut),$=g(Dt,$,pt),ct===null?rt=Dt:ct.sibling=Dt,ct=Dt,ut=_n}if(pt===se.length)return a(ie,ut),Kt&&Or(ie,pt),rt;if(ut===null){for(;pt<se.length;pt++)ut=Te(ie,se[pt],Re),ut!==null&&($=g(ut,$,pt),ct===null?rt=ut:ct.sibling=ut,ct=ut);return Kt&&Or(ie,pt),rt}for(ut=c(ie,ut);pt<se.length;pt++)_n=We(ut,ie,pt,se[pt],Re),_n!==null&&(n&&_n.alternate!==null&&ut.delete(_n.key===null?pt:_n.key),$=g(_n,$,pt),ct===null?rt=_n:ct.sibling=_n,ct=_n);return n&&ut.forEach(function(_r){return i(ie,_r)}),Kt&&Or(ie,pt),rt}function Ze(ie,$,se,Re){var rt=Y(se);if(typeof rt!="function")throw Error(t(150));if(se=rt.call(se),se==null)throw Error(t(151));for(var ct=rt=null,ut=$,pt=$=0,_n=null,Dt=se.next();ut!==null&&!Dt.done;pt++,Dt=se.next()){ut.index>pt?(_n=ut,ut=null):_n=ut.sibling;var _r=Se(ie,ut,Dt.value,Re);if(_r===null){ut===null&&(ut=_n);break}n&&ut&&_r.alternate===null&&i(ie,ut),$=g(_r,$,pt),ct===null?rt=_r:ct.sibling=_r,ct=_r,ut=_n}if(Dt.done)return a(ie,ut),Kt&&Or(ie,pt),rt;if(ut===null){for(;!Dt.done;pt++,Dt=se.next())Dt=Te(ie,Dt.value,Re),Dt!==null&&($=g(Dt,$,pt),ct===null?rt=Dt:ct.sibling=Dt,ct=Dt);return Kt&&Or(ie,pt),rt}for(ut=c(ie,ut);!Dt.done;pt++,Dt=se.next())Dt=We(ut,ie,pt,Dt.value,Re),Dt!==null&&(n&&Dt.alternate!==null&&ut.delete(Dt.key===null?pt:Dt.key),$=g(Dt,$,pt),ct===null?rt=Dt:ct.sibling=Dt,ct=Dt);return n&&ut.forEach(function(Iv){return i(ie,Iv)}),Kt&&Or(ie,pt),rt}function on(ie,$,se,Re){if(typeof se=="object"&&se!==null&&se.type===w&&se.key===null&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case U:e:{for(var rt=se.key,ct=$;ct!==null;){if(ct.key===rt){if(rt=se.type,rt===w){if(ct.tag===7){a(ie,ct.sibling),$=d(ct,se.props.children),$.return=ie,ie=$;break e}}else if(ct.elementType===rt||typeof rt=="object"&&rt!==null&&rt.$$typeof===pe&&Eh(rt)===ct.type){a(ie,ct.sibling),$=d(ct,se.props),$.ref=ma(ie,ct,se),$.return=ie,ie=$;break e}a(ie,ct);break}else i(ie,ct);ct=ct.sibling}se.type===w?($=Wr(se.props.children,ie.mode,Re,se.key),$.return=ie,ie=$):(Re=Xo(se.type,se.key,se.props,null,ie.mode,Re),Re.ref=ma(ie,$,se),Re.return=ie,ie=Re)}return T(ie);case O:e:{for(ct=se.key;$!==null;){if($.key===ct)if($.tag===4&&$.stateNode.containerInfo===se.containerInfo&&$.stateNode.implementation===se.implementation){a(ie,$.sibling),$=d($,se.children||[]),$.return=ie,ie=$;break e}else{a(ie,$);break}else i(ie,$);$=$.sibling}$=yu(se,ie.mode,Re),$.return=ie,ie=$}return T(ie);case pe:return ct=se._init,on(ie,$,ct(se._payload),Re)}if(Le(se))return Ke(ie,$,se,Re);if(Y(se))return Ze(ie,$,se,Re);Mo(ie,se)}return typeof se=="string"&&se!==""||typeof se=="number"?(se=""+se,$!==null&&$.tag===6?(a(ie,$.sibling),$=d($,se),$.return=ie,ie=$):(a(ie,$),$=_u(se,ie.mode,Re),$.return=ie,ie=$),T(ie)):a(ie,$)}return on}var xs=bh(!0),wh=bh(!1),Eo=lr(null),bo=null,vs=null,Rc=null;function Nc(){Rc=vs=bo=null}function Pc(n){var i=Eo.current;Xt(Eo),n._currentValue=i}function Lc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function _s(n,i){bo=n,Rc=vs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(Rc!==n)if(n={context:n,memoizedValue:i,next:null},vs===null){if(bo===null)throw Error(t(308));vs=n,bo.dependencies={lanes:0,firstContext:n}}else vs=vs.next=n;return i}var Fr=null;function Dc(n){Fr===null?Fr=[n]:Fr.push(n)}function Th(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,Dc(i)):(a.next=d.next,d.next=a),i.interleaved=a,Vi(n,c)}function Vi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var dr=!1;function Ic(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ah(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function fr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Pt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Vi(n,a)}return d=c.interleaved,d===null?(i.next=i,Dc(c)):(i.next=d.next,d.next=i),c.interleaved=i,Vi(n,a)}function wo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,un(n,a)}}function Ch(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?d=g=T:g=g.next=T,a=a.next}while(a!==null);g===null?d=g=i:g=g.next=i}else d=g=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function To(n,i,a,c){var d=n.updateQueue;dr=!1;var g=d.firstBaseUpdate,T=d.lastBaseUpdate,k=d.shared.pending;if(k!==null){d.shared.pending=null;var V=k,ce=V.next;V.next=null,T===null?g=ce:T.next=ce,T=V;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,k=Me.lastBaseUpdate,k!==T&&(k===null?Me.firstBaseUpdate=ce:k.next=ce,Me.lastBaseUpdate=V))}if(g!==null){var Te=d.baseState;T=0,Me=ce=V=null,k=g;do{var Se=k.lane,We=k.eventTime;if((c&Se)===Se){Me!==null&&(Me=Me.next={eventTime:We,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Ke=n,Ze=k;switch(Se=i,We=a,Ze.tag){case 1:if(Ke=Ze.payload,typeof Ke=="function"){Te=Ke.call(We,Te,Se);break e}Te=Ke;break e;case 3:Ke.flags=Ke.flags&-65537|128;case 0:if(Ke=Ze.payload,Se=typeof Ke=="function"?Ke.call(We,Te,Se):Ke,Se==null)break e;Te=D({},Te,Se);break e;case 2:dr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Se=d.effects,Se===null?d.effects=[k]:Se.push(k))}else We={eventTime:We,lane:Se,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Me===null?(ce=Me=We,V=Te):Me=Me.next=We,T|=Se;if(k=k.next,k===null){if(k=d.shared.pending,k===null)break;Se=k,k=Se.next,Se.next=null,d.lastBaseUpdate=Se,d.shared.pending=null}}while(!0);if(Me===null&&(V=Te),d.baseState=V,d.firstBaseUpdate=ce,d.lastBaseUpdate=Me,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else g===null&&(d.shared.lanes=0);zr|=T,n.lanes=T,n.memoizedState=Te}}function Rh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var ga={},Ci=lr(ga),xa=lr(ga),va=lr(ga);function kr(n){if(n===ga)throw Error(t(174));return n}function Uc(n,i){switch(Vt(va,i),Vt(xa,n),Vt(Ci,ga),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Bt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Bt(i,n)}Xt(Ci),Vt(Ci,i)}function ys(){Xt(Ci),Xt(xa),Xt(va)}function Nh(n){kr(va.current);var i=kr(Ci.current),a=Bt(i,n.type);i!==a&&(Vt(xa,n),Vt(Ci,a))}function Oc(n){xa.current===n&&(Xt(Ci),Xt(xa))}var Qt=lr(0);function Ao(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Fc=[];function kc(){for(var n=0;n<Fc.length;n++)Fc[n]._workInProgressVersionPrimary=null;Fc.length=0}var Co=L.ReactCurrentDispatcher,Bc=L.ReactCurrentBatchConfig,Br=0,Jt=null,fn=null,xn=null,Ro=!1,_a=!1,ya=0,nv=0;function An(){throw Error(t(321))}function zc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ui(n[a],i[a]))return!1;return!0}function Hc(n,i,a,c,d,g){if(Br=g,Jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Co.current=n===null||n.memoizedState===null?av:ov,n=a(c,d),_a){g=0;do{if(_a=!1,ya=0,25<=g)throw Error(t(301));g+=1,xn=fn=null,i.updateQueue=null,Co.current=lv,n=a(c,d)}while(_a)}if(Co.current=Lo,i=fn!==null&&fn.next!==null,Br=0,xn=fn=Jt=null,Ro=!1,i)throw Error(t(300));return n}function Gc(){var n=ya!==0;return ya=0,n}function Ri(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Jt.memoizedState=xn=n:xn=xn.next=n,xn}function ii(){if(fn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var i=xn===null?Jt.memoizedState:xn.next;if(i!==null)xn=i,fn=n;else{if(n===null)throw Error(t(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},xn===null?Jt.memoizedState=xn=n:xn=xn.next=n}return xn}function Sa(n,i){return typeof i=="function"?i(n):i}function Vc(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=fn,d=c.baseQueue,g=a.pending;if(g!==null){if(d!==null){var T=d.next;d.next=g.next,g.next=T}c.baseQueue=d=g,a.pending=null}if(d!==null){g=d.next,c=c.baseState;var k=T=null,V=null,ce=g;do{var Me=ce.lane;if((Br&Me)===Me)V!==null&&(V=V.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:n(c,ce.action);else{var Te={lane:Me,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};V===null?(k=V=Te,T=c):V=V.next=Te,Jt.lanes|=Me,zr|=Me}ce=ce.next}while(ce!==null&&ce!==g);V===null?T=c:V.next=k,ui(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do g=d.lane,Jt.lanes|=g,zr|=g,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Wc(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,g=i.memoizedState;if(d!==null){a.pending=null;var T=d=d.next;do g=n(g,T.action),T=T.next;while(T!==d);ui(g,i.memoizedState)||(zn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,c]}function Ph(){}function Lh(n,i){var a=Jt,c=ii(),d=i(),g=!ui(c.memoizedState,d);if(g&&(c.memoizedState=d,zn=!0),c=c.queue,jc(Uh.bind(null,a,c,n),[n]),c.getSnapshot!==i||g||xn!==null&&xn.memoizedState.tag&1){if(a.flags|=2048,Ma(9,Ih.bind(null,a,c,d,i),void 0,null),vn===null)throw Error(t(349));(Br&30)!==0||Dh(a,i,d)}return d}function Dh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Ih(n,i,a,c){i.value=a,i.getSnapshot=c,Oh(i)&&Fh(n)}function Uh(n,i,a){return a(function(){Oh(i)&&Fh(n)})}function Oh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ui(n,a)}catch{return!0}}function Fh(n){var i=Vi(n,1);i!==null&&mi(i,n,1,-1)}function kh(n){var i=Ri();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:n},i.queue=n,n=n.dispatch=sv.bind(null,Jt,n),[i.memoizedState,n]}function Ma(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Bh(){return ii().memoizedState}function No(n,i,a,c){var d=Ri();Jt.flags|=n,d.memoizedState=Ma(1|i,a,void 0,c===void 0?null:c)}function Po(n,i,a,c){var d=ii();c=c===void 0?null:c;var g=void 0;if(fn!==null){var T=fn.memoizedState;if(g=T.destroy,c!==null&&zc(c,T.deps)){d.memoizedState=Ma(i,a,g,c);return}}Jt.flags|=n,d.memoizedState=Ma(1|i,a,g,c)}function zh(n,i){return No(8390656,8,n,i)}function jc(n,i){return Po(2048,8,n,i)}function Hh(n,i){return Po(4,2,n,i)}function Gh(n,i){return Po(4,4,n,i)}function Vh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Wh(n,i,a){return a=a!=null?a.concat([n]):null,Po(4,4,Vh.bind(null,i,n),a)}function Xc(){}function jh(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&zc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Xh(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&zc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function $h(n,i,a){return(Br&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(ui(a,i)||(a=zt(),Jt.lanes|=a,zr|=a,n.baseState=!0),i)}function iv(n,i){var a=et;et=a!==0&&4>a?a:4,n(!0);var c=Bc.transition;Bc.transition={};try{n(!1),i()}finally{et=a,Bc.transition=c}}function qh(){return ii().memoizedState}function rv(n,i,a){var c=gr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Yh(n))Kh(i,a);else if(a=Th(n,i,a,c),a!==null){var d=In();mi(a,n,c,d),Zh(a,i,c)}}function sv(n,i,a){var c=gr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Yh(n))Kh(i,d);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var T=i.lastRenderedState,k=g(T,a);if(d.hasEagerState=!0,d.eagerState=k,ui(k,T)){var V=i.interleaved;V===null?(d.next=d,Dc(i)):(d.next=V.next,V.next=d),i.interleaved=d;return}}catch{}finally{}a=Th(n,i,d,c),a!==null&&(d=In(),mi(a,n,c,d),Zh(a,i,c))}}function Yh(n){var i=n.alternate;return n===Jt||i!==null&&i===Jt}function Kh(n,i){_a=Ro=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Zh(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,un(n,a)}}var Lo={readContext:ni,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},av={readContext:ni,useCallback:function(n,i){return Ri().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:zh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,No(4194308,4,Vh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return No(4194308,4,n,i)},useInsertionEffect:function(n,i){return No(4,2,n,i)},useMemo:function(n,i){var a=Ri();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ri();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=rv.bind(null,Jt,n),[c.memoizedState,n]},useRef:function(n){var i=Ri();return n={current:n},i.memoizedState=n},useState:kh,useDebugValue:Xc,useDeferredValue:function(n){return Ri().memoizedState=n},useTransition:function(){var n=kh(!1),i=n[0];return n=iv.bind(null,n[1]),Ri().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Jt,d=Ri();if(Kt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),vn===null)throw Error(t(349));(Br&30)!==0||Dh(c,i,a)}d.memoizedState=a;var g={value:a,getSnapshot:i};return d.queue=g,zh(Uh.bind(null,c,g,n),[n]),c.flags|=2048,Ma(9,Ih.bind(null,c,g,a,i),void 0,null),a},useId:function(){var n=Ri(),i=vn.identifierPrefix;if(Kt){var a=Gi,c=Hi;a=(c&~(1<<32-J(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=ya++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=nv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},ov={readContext:ni,useCallback:jh,useContext:ni,useEffect:jc,useImperativeHandle:Wh,useInsertionEffect:Hh,useLayoutEffect:Gh,useMemo:Xh,useReducer:Vc,useRef:Bh,useState:function(){return Vc(Sa)},useDebugValue:Xc,useDeferredValue:function(n){var i=ii();return $h(i,fn.memoizedState,n)},useTransition:function(){var n=Vc(Sa)[0],i=ii().memoizedState;return[n,i]},useMutableSource:Ph,useSyncExternalStore:Lh,useId:qh,unstable_isNewReconciler:!1},lv={readContext:ni,useCallback:jh,useContext:ni,useEffect:jc,useImperativeHandle:Wh,useInsertionEffect:Hh,useLayoutEffect:Gh,useMemo:Xh,useReducer:Wc,useRef:Bh,useState:function(){return Wc(Sa)},useDebugValue:Xc,useDeferredValue:function(n){var i=ii();return fn===null?i.memoizedState=n:$h(i,fn.memoizedState,n)},useTransition:function(){var n=Wc(Sa)[0],i=ii().memoizedState;return[n,i]},useMutableSource:Ph,useSyncExternalStore:Lh,useId:qh,unstable_isNewReconciler:!1};function fi(n,i){if(n&&n.defaultProps){i=D({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function $c(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:D({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Do={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=In(),d=gr(n),g=Wi(c,d);g.payload=i,a!=null&&(g.callback=a),i=fr(n,g,d),i!==null&&(mi(i,n,d,c),wo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=In(),d=gr(n),g=Wi(c,d);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=fr(n,g,d),i!==null&&(mi(i,n,d,c),wo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=In(),c=gr(n),d=Wi(a,c);d.tag=2,i!=null&&(d.callback=i),i=fr(n,d,c),i!==null&&(mi(i,n,c,a),wo(i,n,c))}};function Qh(n,i,a,c,d,g,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,T):i.prototype&&i.prototype.isPureReactComponent?!la(a,c)||!la(d,g):!0}function Jh(n,i,a){var c=!1,d=cr,g=i.contextType;return typeof g=="object"&&g!==null?g=ni(g):(d=Bn(i)?Ir:Tn.current,c=i.contextTypes,g=(c=c!=null)?hs(n,d):cr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Do,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=g),i}function ep(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Do.enqueueReplaceState(i,i.state,null)}function qc(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},Ic(n);var g=i.contextType;typeof g=="object"&&g!==null?d.context=ni(g):(g=Bn(i)?Ir:Tn.current,d.context=hs(n,g)),d.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&($c(n,i,g,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Do.enqueueReplaceState(d,d.state,null),To(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Ss(n,i){try{var a="",c=i;do a+=oe(c),c=c.return;while(c);var d=a}catch(g){d=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:d,digest:null}}function Yc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Kc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var cv=typeof WeakMap=="function"?WeakMap:Map;function tp(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){zo||(zo=!0,du=c),Kc(n,i)},a}function np(n,i,a){a=Wi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){Kc(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){Kc(n,i),typeof c!="function"&&(pr===null?pr=new Set([this]):pr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function ip(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new cv;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=Ev.bind(null,n,i,a),i.then(n,n))}function rp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function sp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,fr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var uv=L.ReactCurrentOwner,zn=!1;function Dn(n,i,a,c){i.child=n===null?wh(i,null,a,c):xs(i,n.child,a,c)}function ap(n,i,a,c,d){a=a.render;var g=i.ref;return _s(i,d),c=Hc(n,i,a,c,g,d),a=Gc(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,ji(n,i,d)):(Kt&&a&&bc(i),i.flags|=1,Dn(n,i,c,d),i.child)}function op(n,i,a,c,d){if(n===null){var g=a.type;return typeof g=="function"&&!vu(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,lp(n,i,g,c,d)):(n=Xo(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&d)===0){var T=g.memoizedProps;if(a=a.compare,a=a!==null?a:la,a(T,c)&&n.ref===i.ref)return ji(n,i,d)}return i.flags|=1,n=vr(g,c),n.ref=i.ref,n.return=i,i.child=n}function lp(n,i,a,c,d){if(n!==null){var g=n.memoizedProps;if(la(g,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=g,(n.lanes&d)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,ji(n,i,d)}return Zc(n,i,a,c,d)}function cp(n,i,a){var c=i.pendingProps,d=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Es,Kn),Kn|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Vt(Es,Kn),Kn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,Vt(Es,Kn),Kn|=c}else g!==null?(c=g.baseLanes|a,i.memoizedState=null):c=a,Vt(Es,Kn),Kn|=c;return Dn(n,i,d,a),i.child}function up(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Zc(n,i,a,c,d){var g=Bn(a)?Ir:Tn.current;return g=hs(i,g),_s(i,d),a=Hc(n,i,a,c,g,d),c=Gc(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,ji(n,i,d)):(Kt&&c&&bc(i),i.flags|=1,Dn(n,i,a,d),i.child)}function dp(n,i,a,c,d){if(Bn(a)){var g=!0;xo(i)}else g=!1;if(_s(i,d),i.stateNode===null)Uo(n,i),Jh(i,a,c),qc(i,a,c,d),c=!0;else if(n===null){var T=i.stateNode,k=i.memoizedProps;T.props=k;var V=T.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=ni(ce):(ce=Bn(a)?Ir:Tn.current,ce=hs(i,ce));var Me=a.getDerivedStateFromProps,Te=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";Te||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==c||V!==ce)&&ep(i,T,c,ce),dr=!1;var Se=i.memoizedState;T.state=Se,To(i,c,T,d),V=i.memoizedState,k!==c||Se!==V||kn.current||dr?(typeof Me=="function"&&($c(i,a,Me,c),V=i.memoizedState),(k=dr||Qh(i,a,k,c,Se,V,ce))?(Te||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),T.props=c,T.state=V,T.context=ce,c=k):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,Ah(n,i),k=i.memoizedProps,ce=i.type===i.elementType?k:fi(i.type,k),T.props=ce,Te=i.pendingProps,Se=T.context,V=a.contextType,typeof V=="object"&&V!==null?V=ni(V):(V=Bn(a)?Ir:Tn.current,V=hs(i,V));var We=a.getDerivedStateFromProps;(Me=typeof We=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==Te||Se!==V)&&ep(i,T,c,V),dr=!1,Se=i.memoizedState,T.state=Se,To(i,c,T,d);var Ke=i.memoizedState;k!==Te||Se!==Ke||kn.current||dr?(typeof We=="function"&&($c(i,a,We,c),Ke=i.memoizedState),(ce=dr||Qh(i,a,ce,c,Se,Ke,V)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,Ke,V),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,Ke,V)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ke),T.props=c,T.state=Ke,T.context=V,c=ce):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),c=!1)}return Qc(n,i,a,c,g,d)}function Qc(n,i,a,c,d,g){up(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return d&&gh(i,a,!1),ji(n,i,g);c=i.stateNode,uv.current=i;var k=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=xs(i,n.child,null,g),i.child=xs(i,null,k,g)):Dn(n,i,k,g),i.memoizedState=c.state,d&&gh(i,a,!0),i.child}function fp(n){var i=n.stateNode;i.pendingContext?ph(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ph(n,i.context,!1),Uc(n,i.containerInfo)}function hp(n,i,a,c,d){return gs(),Cc(d),i.flags|=256,Dn(n,i,a,c),i.child}var Jc={dehydrated:null,treeContext:null,retryLane:0};function eu(n){return{baseLanes:n,cachePool:null,transitions:null}}function pp(n,i,a){var c=i.pendingProps,d=Qt.current,g=!1,T=(i.flags&128)!==0,k;if((k=T)||(k=n!==null&&n.memoizedState===null?!1:(d&2)!==0),k?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Vt(Qt,d&1),n===null)return Ac(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,g?(c=i.mode,g=i.child,T={mode:"hidden",children:T},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=T):g=$o(T,c,0,null),n=Wr(n,c,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=eu(a),i.memoizedState=Jc,n):tu(i,T));if(d=n.memoizedState,d!==null&&(k=d.dehydrated,k!==null))return dv(n,i,T,c,k,d,a);if(g){g=c.fallback,T=i.mode,d=n.child,k=d.sibling;var V={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=vr(d,V),c.subtreeFlags=d.subtreeFlags&14680064),k!==null?g=vr(k,g):(g=Wr(g,T,a,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,T=n.child.memoizedState,T=T===null?eu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},g.memoizedState=T,g.childLanes=n.childLanes&~a,i.memoizedState=Jc,c}return g=n.child,n=g.sibling,c=vr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function tu(n,i){return i=$o({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Io(n,i,a,c){return c!==null&&Cc(c),xs(i,n.child,null,a),n=tu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function dv(n,i,a,c,d,g,T){if(a)return i.flags&256?(i.flags&=-257,c=Yc(Error(t(422))),Io(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,d=i.mode,c=$o({mode:"visible",children:c.children},d,0,null),g=Wr(g,d,T,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&xs(i,n.child,null,T),i.child.memoizedState=eu(T),i.memoizedState=Jc,g);if((i.mode&1)===0)return Io(n,i,T,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var k=c.dgst;return c=k,g=Error(t(419)),c=Yc(g,c,void 0),Io(n,i,T,c)}if(k=(T&n.childLanes)!==0,zn||k){if(c=vn,c!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|T))!==0?0:d,d!==0&&d!==g.retryLane&&(g.retryLane=d,Vi(n,d),mi(c,n,d,-1))}return xu(),c=Yc(Error(t(421))),Io(n,i,T,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=bv.bind(null,n),d._reactRetry=i,null):(n=g.treeContext,Yn=or(d.nextSibling),qn=i,Kt=!0,di=null,n!==null&&(ei[ti++]=Hi,ei[ti++]=Gi,ei[ti++]=Ur,Hi=n.id,Gi=n.overflow,Ur=i),i=tu(i,c.children),i.flags|=4096,i)}function mp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Lc(n.return,i,a)}function nu(n,i,a,c,d){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=d)}function gp(n,i,a){var c=i.pendingProps,d=c.revealOrder,g=c.tail;if(Dn(n,i,c.children,a),c=Qt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&mp(n,a,i);else if(n.tag===19)mp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Vt(Qt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Ao(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),nu(i,!1,d,a,g);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Ao(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}nu(i,!0,a,null,g);break;case"together":nu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Uo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ji(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),zr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=vr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=vr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function fv(n,i,a){switch(i.tag){case 3:fp(i),gs();break;case 5:Nh(i);break;case 1:Bn(i.type)&&xo(i);break;case 4:Uc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Vt(Eo,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Vt(Qt,Qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?pp(n,i,a):(Vt(Qt,Qt.current&1),n=ji(n,i,a),n!==null?n.sibling:null);Vt(Qt,Qt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return gp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Vt(Qt,Qt.current),c)break;return null;case 22:case 23:return i.lanes=0,cp(n,i,a)}return ji(n,i,a)}var xp,iu,vp,_p;xp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},iu=function(){},vp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,kr(Ci.current);var g=null;switch(a){case"input":d=He(n,d),c=He(n,c),g=[];break;case"select":d=D({},d,{value:void 0}),c=D({},c,{value:void 0}),g=[];break;case"textarea":d=Ft(n,d),c=Ft(n,c),g=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=po)}ye(a,c);var T;a=null;for(ce in d)if(!c.hasOwnProperty(ce)&&d.hasOwnProperty(ce)&&d[ce]!=null)if(ce==="style"){var k=d[ce];for(T in k)k.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?g||(g=[]):(g=g||[]).push(ce,null));for(ce in c){var V=c[ce];if(k=d!=null?d[ce]:void 0,c.hasOwnProperty(ce)&&V!==k&&(V!=null||k!=null))if(ce==="style")if(k){for(T in k)!k.hasOwnProperty(T)||V&&V.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in V)V.hasOwnProperty(T)&&k[T]!==V[T]&&(a||(a={}),a[T]=V[T])}else a||(g||(g=[]),g.push(ce,a)),a=V;else ce==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,k=k?k.__html:void 0,V!=null&&k!==V&&(g=g||[]).push(ce,V)):ce==="children"?typeof V!="string"&&typeof V!="number"||(g=g||[]).push(ce,""+V):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(V!=null&&ce==="onScroll"&&jt("scroll",n),g||k===V||(g=[])):(g=g||[]).push(ce,V))}a&&(g=g||[]).push("style",a);var ce=g;(i.updateQueue=ce)&&(i.flags|=4)}},_p=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ea(n,i){if(!Kt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Cn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function hv(n,i,a){var c=i.pendingProps;switch(wc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(i),null;case 1:return Bn(i.type)&&go(),Cn(i),null;case 3:return c=i.stateNode,ys(),Xt(kn),Xt(Tn),kc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(So(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,di!==null&&(pu(di),di=null))),iu(n,i),Cn(i),null;case 5:Oc(i);var d=kr(va.current);if(a=i.type,n!==null&&i.stateNode!=null)vp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Cn(i),null}if(n=kr(Ci.current),So(i)){c=i.stateNode,a=i.type;var g=i.memoizedProps;switch(c[Ai]=i,c[ha]=g,n=(i.mode&1)!==0,a){case"dialog":jt("cancel",c),jt("close",c);break;case"iframe":case"object":case"embed":jt("load",c);break;case"video":case"audio":for(d=0;d<ua.length;d++)jt(ua[d],c);break;case"source":jt("error",c);break;case"img":case"image":case"link":jt("error",c),jt("load",c);break;case"details":jt("toggle",c);break;case"input":Et(c,g),jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},jt("invalid",c);break;case"textarea":sn(c,g),jt("invalid",c)}ye(a,g),d=null;for(var T in g)if(g.hasOwnProperty(T)){var k=g[T];T==="children"?typeof k=="string"?c.textContent!==k&&(g.suppressHydrationWarning!==!0&&ho(c.textContent,k,n),d=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(g.suppressHydrationWarning!==!0&&ho(c.textContent,k,n),d=["children",""+k]):o.hasOwnProperty(T)&&k!=null&&T==="onScroll"&&jt("scroll",c)}switch(a){case"input":ke(c),yt(c,g,!0);break;case"textarea":ke(c),Sn(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=po)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=kt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[Ai]=i,n[ha]=c,xp(n,i,!1,!1),i.stateNode=n;e:{switch(T=Ne(a,c),a){case"dialog":jt("cancel",n),jt("close",n),d=c;break;case"iframe":case"object":case"embed":jt("load",n),d=c;break;case"video":case"audio":for(d=0;d<ua.length;d++)jt(ua[d],n);d=c;break;case"source":jt("error",n),d=c;break;case"img":case"image":case"link":jt("error",n),jt("load",n),d=c;break;case"details":jt("toggle",n),d=c;break;case"input":Et(n,c),d=He(n,c),jt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=D({},c,{value:void 0}),jt("invalid",n);break;case"textarea":sn(n,c),d=Ft(n,c),jt("invalid",n);break;default:d=c}ye(a,d),k=d;for(g in k)if(k.hasOwnProperty(g)){var V=k[g];g==="style"?ne(n,V):g==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&Wt(n,V)):g==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&it(n,V):typeof V=="number"&&it(n,""+V):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?V!=null&&g==="onScroll"&&jt("scroll",n):V!=null&&F(n,g,V,T))}switch(a){case"input":ke(n),yt(n,c,!1);break;case"textarea":ke(n),Sn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ue(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?Ge(n,!!c.multiple,g,!1):c.defaultValue!=null&&Ge(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=po)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Cn(i),null;case 6:if(n&&i.stateNode!=null)_p(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=kr(va.current),kr(Ci.current),So(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ai]=i,(g=c.nodeValue!==a)&&(n=qn,n!==null))switch(n.tag){case 3:ho(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ho(c.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ai]=i,i.stateNode=c}return Cn(i),null;case 13:if(Xt(Qt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Kt&&Yn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Mh(),gs(),i.flags|=98560,g=!1;else if(g=So(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Ai]=i}else gs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Cn(i),g=!1}else di!==null&&(pu(di),di=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Qt.current&1)!==0?hn===0&&(hn=3):xu())),i.updateQueue!==null&&(i.flags|=4),Cn(i),null);case 4:return ys(),iu(n,i),n===null&&da(i.stateNode.containerInfo),Cn(i),null;case 10:return Pc(i.type._context),Cn(i),null;case 17:return Bn(i.type)&&go(),Cn(i),null;case 19:if(Xt(Qt),g=i.memoizedState,g===null)return Cn(i),null;if(c=(i.flags&128)!==0,T=g.rendering,T===null)if(c)Ea(g,!1);else{if(hn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Ao(n),T!==null){for(i.flags|=128,Ea(g,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)g=a,n=c,g.flags&=14680066,T=g.alternate,T===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=T.childLanes,g.lanes=T.lanes,g.child=T.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=T.memoizedProps,g.memoizedState=T.memoizedState,g.updateQueue=T.updateQueue,g.type=T.type,n=T.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Vt(Qt,Qt.current&1|2),i.child}n=n.sibling}g.tail!==null&&qt()>bs&&(i.flags|=128,c=!0,Ea(g,!1),i.lanes=4194304)}else{if(!c)if(n=Ao(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ea(g,!0),g.tail===null&&g.tailMode==="hidden"&&!T.alternate&&!Kt)return Cn(i),null}else 2*qt()-g.renderingStartTime>bs&&a!==1073741824&&(i.flags|=128,c=!0,Ea(g,!1),i.lanes=4194304);g.isBackwards?(T.sibling=i.child,i.child=T):(a=g.last,a!==null?a.sibling=T:i.child=T,g.last=T)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=qt(),i.sibling=null,a=Qt.current,Vt(Qt,c?a&1|2:a&1),i):(Cn(i),null);case 22:case 23:return gu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Kn&1073741824)!==0&&(Cn(i),i.subtreeFlags&6&&(i.flags|=8192)):Cn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function pv(n,i){switch(wc(i),i.tag){case 1:return Bn(i.type)&&go(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ys(),Xt(kn),Xt(Tn),kc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Oc(i),null;case 13:if(Xt(Qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));gs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Xt(Qt),null;case 4:return ys(),null;case 10:return Pc(i.type._context),null;case 22:case 23:return gu(),null;case 24:return null;default:return null}}var Oo=!1,Rn=!1,mv=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function Ms(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){tn(n,i,c)}else a.current=null}function ru(n,i,a){try{a()}catch(c){tn(n,i,c)}}var yp=!1;function gv(n,i){if(gc=to,n=Qf(),lc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var T=0,k=-1,V=-1,ce=0,Me=0,Te=n,Se=null;t:for(;;){for(var We;Te!==a||d!==0&&Te.nodeType!==3||(k=T+d),Te!==g||c!==0&&Te.nodeType!==3||(V=T+c),Te.nodeType===3&&(T+=Te.nodeValue.length),(We=Te.firstChild)!==null;)Se=Te,Te=We;for(;;){if(Te===n)break t;if(Se===a&&++ce===d&&(k=T),Se===g&&++Me===c&&(V=T),(We=Te.nextSibling)!==null)break;Te=Se,Se=Te.parentNode}Te=We}a=k===-1||V===-1?null:{start:k,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(xc={focusedElem:n,selectionRange:a},to=!1,Xe=i;Xe!==null;)if(i=Xe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Xe=n;else for(;Xe!==null;){i=Xe;try{var Ke=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ke!==null){var Ze=Ke.memoizedProps,on=Ke.memoizedState,ie=i.stateNode,$=ie.getSnapshotBeforeUpdate(i.elementType===i.type?Ze:fi(i.type,Ze),on);ie.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var se=i.stateNode.containerInfo;se.nodeType===1?se.textContent="":se.nodeType===9&&se.documentElement&&se.removeChild(se.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Re){tn(i,i.return,Re)}if(n=i.sibling,n!==null){n.return=i.return,Xe=n;break}Xe=i.return}return Ke=yp,yp=!1,Ke}function ba(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var g=d.destroy;d.destroy=void 0,g!==void 0&&ru(i,a,g)}d=d.next}while(d!==c)}}function Fo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function su(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Sp(n){var i=n.alternate;i!==null&&(n.alternate=null,Sp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[ha],delete i[Sc],delete i[Qx],delete i[Jx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Mp(n){return n.tag===5||n.tag===3||n.tag===4}function Ep(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Mp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function au(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=po));else if(c!==4&&(n=n.child,n!==null))for(au(n,i,a),n=n.sibling;n!==null;)au(n,i,a),n=n.sibling}function ou(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(ou(n,i,a),n=n.sibling;n!==null;)ou(n,i,a),n=n.sibling}var Mn=null,hi=!1;function hr(n,i,a){for(a=a.child;a!==null;)bp(n,i,a),a=a.sibling}function bp(n,i,a){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(G,a)}catch{}switch(a.tag){case 5:Rn||Ms(a,i);case 6:var c=Mn,d=hi;Mn=null,hr(n,i,a),Mn=c,hi=d,Mn!==null&&(hi?(n=Mn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Mn.removeChild(a.stateNode));break;case 18:Mn!==null&&(hi?(n=Mn,a=a.stateNode,n.nodeType===8?yc(n.parentNode,a):n.nodeType===1&&yc(n,a),na(n)):yc(Mn,a.stateNode));break;case 4:c=Mn,d=hi,Mn=a.stateNode.containerInfo,hi=!0,hr(n,i,a),Mn=c,hi=d;break;case 0:case 11:case 14:case 15:if(!Rn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var g=d,T=g.destroy;g=g.tag,T!==void 0&&((g&2)!==0||(g&4)!==0)&&ru(a,i,T),d=d.next}while(d!==c)}hr(n,i,a);break;case 1:if(!Rn&&(Ms(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){tn(a,i,k)}hr(n,i,a);break;case 21:hr(n,i,a);break;case 22:a.mode&1?(Rn=(c=Rn)||a.memoizedState!==null,hr(n,i,a),Rn=c):hr(n,i,a);break;default:hr(n,i,a)}}function wp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new mv),i.forEach(function(c){var d=wv.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function pi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var g=n,T=i,k=T;e:for(;k!==null;){switch(k.tag){case 5:Mn=k.stateNode,hi=!1;break e;case 3:Mn=k.stateNode.containerInfo,hi=!0;break e;case 4:Mn=k.stateNode.containerInfo,hi=!0;break e}k=k.return}if(Mn===null)throw Error(t(160));bp(g,T,d),Mn=null,hi=!1;var V=d.alternate;V!==null&&(V.return=null),d.return=null}catch(ce){tn(d,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Tp(i,n),i=i.sibling}function Tp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(pi(i,n),Ni(n),c&4){try{ba(3,n,n.return),Fo(3,n)}catch(Ze){tn(n,n.return,Ze)}try{ba(5,n,n.return)}catch(Ze){tn(n,n.return,Ze)}}break;case 1:pi(i,n),Ni(n),c&512&&a!==null&&Ms(a,a.return);break;case 5:if(pi(i,n),Ni(n),c&512&&a!==null&&Ms(a,a.return),n.flags&32){var d=n.stateNode;try{it(d,"")}catch(Ze){tn(n,n.return,Ze)}}if(c&4&&(d=n.stateNode,d!=null)){var g=n.memoizedProps,T=a!==null?a.memoizedProps:g,k=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{k==="input"&&g.type==="radio"&&g.name!=null&&bt(d,g),Ne(k,T);var ce=Ne(k,g);for(T=0;T<V.length;T+=2){var Me=V[T],Te=V[T+1];Me==="style"?ne(d,Te):Me==="dangerouslySetInnerHTML"?Wt(d,Te):Me==="children"?it(d,Te):F(d,Me,Te,ce)}switch(k){case"input":Nt(d,g);break;case"textarea":X(d,g);break;case"select":var Se=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!g.multiple;var We=g.value;We!=null?Ge(d,!!g.multiple,We,!1):Se!==!!g.multiple&&(g.defaultValue!=null?Ge(d,!!g.multiple,g.defaultValue,!0):Ge(d,!!g.multiple,g.multiple?[]:"",!1))}d[ha]=g}catch(Ze){tn(n,n.return,Ze)}}break;case 6:if(pi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,g=n.memoizedProps;try{d.nodeValue=g}catch(Ze){tn(n,n.return,Ze)}}break;case 3:if(pi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{na(i.containerInfo)}catch(Ze){tn(n,n.return,Ze)}break;case 4:pi(i,n),Ni(n);break;case 13:pi(i,n),Ni(n),d=n.child,d.flags&8192&&(g=d.memoizedState!==null,d.stateNode.isHidden=g,!g||d.alternate!==null&&d.alternate.memoizedState!==null||(uu=qt())),c&4&&wp(n);break;case 22:if(Me=a!==null&&a.memoizedState!==null,n.mode&1?(Rn=(ce=Rn)||Me,pi(i,n),Rn=ce):pi(i,n),Ni(n),c&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Me&&(n.mode&1)!==0)for(Xe=n,Me=n.child;Me!==null;){for(Te=Xe=Me;Xe!==null;){switch(Se=Xe,We=Se.child,Se.tag){case 0:case 11:case 14:case 15:ba(4,Se,Se.return);break;case 1:Ms(Se,Se.return);var Ke=Se.stateNode;if(typeof Ke.componentWillUnmount=="function"){c=Se,a=Se.return;try{i=c,Ke.props=i.memoizedProps,Ke.state=i.memoizedState,Ke.componentWillUnmount()}catch(Ze){tn(c,a,Ze)}}break;case 5:Ms(Se,Se.return);break;case 22:if(Se.memoizedState!==null){Rp(Te);continue}}We!==null?(We.return=Se,Xe=We):Rp(Te)}Me=Me.sibling}e:for(Me=null,Te=n;;){if(Te.tag===5){if(Me===null){Me=Te;try{d=Te.stateNode,ce?(g=d.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(k=Te.stateNode,V=Te.memoizedProps.style,T=V!=null&&V.hasOwnProperty("display")?V.display:null,k.style.display=A("display",T))}catch(Ze){tn(n,n.return,Ze)}}}else if(Te.tag===6){if(Me===null)try{Te.stateNode.nodeValue=ce?"":Te.memoizedProps}catch(Ze){tn(n,n.return,Ze)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===n)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===n)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===n)break e;Me===Te&&(Me=null),Te=Te.return}Me===Te&&(Me=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:pi(i,n),Ni(n),c&4&&wp(n);break;case 21:break;default:pi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Mp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(it(d,""),c.flags&=-33);var g=Ep(n);ou(n,g,d);break;case 3:case 4:var T=c.stateNode.containerInfo,k=Ep(n);au(n,k,T);break;default:throw Error(t(161))}}catch(V){tn(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function xv(n,i,a){Xe=n,Ap(n)}function Ap(n,i,a){for(var c=(n.mode&1)!==0;Xe!==null;){var d=Xe,g=d.child;if(d.tag===22&&c){var T=d.memoizedState!==null||Oo;if(!T){var k=d.alternate,V=k!==null&&k.memoizedState!==null||Rn;k=Oo;var ce=Rn;if(Oo=T,(Rn=V)&&!ce)for(Xe=d;Xe!==null;)T=Xe,V=T.child,T.tag===22&&T.memoizedState!==null?Np(d):V!==null?(V.return=T,Xe=V):Np(d);for(;g!==null;)Xe=g,Ap(g),g=g.sibling;Xe=d,Oo=k,Rn=ce}Cp(n)}else(d.subtreeFlags&8772)!==0&&g!==null?(g.return=d,Xe=g):Cp(n)}}function Cp(n){for(;Xe!==null;){var i=Xe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Rn||Fo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Rn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:fi(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&Rh(i,g,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Rh(i,T,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Me=ce.memoizedState;if(Me!==null){var Te=Me.dehydrated;Te!==null&&na(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Rn||i.flags&512&&su(i)}catch(Se){tn(i,i.return,Se)}}if(i===n){Xe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Xe=a;break}Xe=i.return}}function Rp(n){for(;Xe!==null;){var i=Xe;if(i===n){Xe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Xe=a;break}Xe=i.return}}function Np(n){for(;Xe!==null;){var i=Xe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Fo(4,i)}catch(V){tn(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(V){tn(i,d,V)}}var g=i.return;try{su(i)}catch(V){tn(i,g,V)}break;case 5:var T=i.return;try{su(i)}catch(V){tn(i,T,V)}}}catch(V){tn(i,i.return,V)}if(i===n){Xe=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Xe=k;break}Xe=i.return}}var vv=Math.ceil,ko=L.ReactCurrentDispatcher,lu=L.ReactCurrentOwner,ri=L.ReactCurrentBatchConfig,Pt=0,vn=null,ln=null,En=0,Kn=0,Es=lr(0),hn=0,wa=null,zr=0,Bo=0,cu=0,Ta=null,Hn=null,uu=0,bs=1/0,Xi=null,zo=!1,du=null,pr=null,Ho=!1,mr=null,Go=0,Aa=0,fu=null,Vo=-1,Wo=0;function In(){return(Pt&6)!==0?qt():Vo!==-1?Vo:Vo=qt()}function gr(n){return(n.mode&1)===0?1:(Pt&2)!==0&&En!==0?En&-En:tv.transition!==null?(Wo===0&&(Wo=zt()),Wo):(n=et,n!==0||(n=window.event,n=n===void 0?16:Lf(n.type)),n)}function mi(n,i,a,c){if(50<Aa)throw Aa=0,fu=null,Error(t(185));en(n,a,c),((Pt&2)===0||n!==vn)&&(n===vn&&((Pt&2)===0&&(Bo|=a),hn===4&&xr(n,En)),Gn(n,c),a===1&&Pt===0&&(i.mode&1)===0&&(bs=qt()+500,vo&&ur()))}function Gn(n,i){var a=n.callbackNode;St(n,i);var c=vt(n,n===vn?En:0);if(c===0)a!==null&&Zs(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&Zs(a),i===1)n.tag===0?ev(Lp.bind(null,n)):xh(Lp.bind(null,n)),Kx(function(){(Pt&6)===0&&ur()}),a=null;else{switch(wi(c)){case 1:a=Qs;break;case 4:a=Qa;break;case 16:a=is;break;case 536870912:a=R;break;default:a=is}a=zp(a,Pp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Pp(n,i){if(Vo=-1,Wo=0,(Pt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(ws()&&n.callbackNode!==a)return null;var c=vt(n,n===vn?En:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=jo(n,c);else{i=c;var d=Pt;Pt|=2;var g=Ip();(vn!==n||En!==i)&&(Xi=null,bs=qt()+500,Gr(n,i));do try{Sv();break}catch(k){Dp(n,k)}while(!0);Nc(),ko.current=g,Pt=d,ln!==null?i=0:(vn=null,En=0,i=hn)}if(i!==0){if(i===2&&(d=Yt(n),d!==0&&(c=d,i=hu(n,d))),i===1)throw a=wa,Gr(n,0),xr(n,c),Gn(n,qt()),a;if(i===6)xr(n,c);else{if(d=n.current.alternate,(c&30)===0&&!_v(d)&&(i=jo(n,c),i===2&&(g=Yt(n),g!==0&&(c=g,i=hu(n,g))),i===1))throw a=wa,Gr(n,0),xr(n,c),Gn(n,qt()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Vr(n,Hn,Xi);break;case 3:if(xr(n,c),(c&130023424)===c&&(i=uu+500-qt(),10<i)){if(vt(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){In(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=_c(Vr.bind(null,n,Hn,Xi),i);break}Vr(n,Hn,Xi);break;case 4:if(xr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var T=31-J(c);g=1<<T,T=i[T],T>d&&(d=T),c&=~g}if(c=d,c=qt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*vv(c/1960))-c,10<c){n.timeoutHandle=_c(Vr.bind(null,n,Hn,Xi),c);break}Vr(n,Hn,Xi);break;case 5:Vr(n,Hn,Xi);break;default:throw Error(t(329))}}}return Gn(n,qt()),n.callbackNode===a?Pp.bind(null,n):null}function hu(n,i){var a=Ta;return n.current.memoizedState.isDehydrated&&(Gr(n,i).flags|=256),n=jo(n,i),n!==2&&(i=Hn,Hn=a,i!==null&&pu(i)),n}function pu(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function _v(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],g=d.getSnapshot;d=d.value;try{if(!ui(g(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function xr(n,i){for(i&=~cu,i&=~Bo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-J(i),c=1<<a;n[a]=-1,i&=~c}}function Lp(n){if((Pt&6)!==0)throw Error(t(327));ws();var i=vt(n,0);if((i&1)===0)return Gn(n,qt()),null;var a=jo(n,i);if(n.tag!==0&&a===2){var c=Yt(n);c!==0&&(i=c,a=hu(n,c))}if(a===1)throw a=wa,Gr(n,0),xr(n,i),Gn(n,qt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Vr(n,Hn,Xi),Gn(n,qt()),null}function mu(n,i){var a=Pt;Pt|=1;try{return n(i)}finally{Pt=a,Pt===0&&(bs=qt()+500,vo&&ur())}}function Hr(n){mr!==null&&mr.tag===0&&(Pt&6)===0&&ws();var i=Pt;Pt|=1;var a=ri.transition,c=et;try{if(ri.transition=null,et=1,n)return n()}finally{et=c,ri.transition=a,Pt=i,(Pt&6)===0&&ur()}}function gu(){Kn=Es.current,Xt(Es)}function Gr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Yx(a)),ln!==null)for(a=ln.return;a!==null;){var c=a;switch(wc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&go();break;case 3:ys(),Xt(kn),Xt(Tn),kc();break;case 5:Oc(c);break;case 4:ys();break;case 13:Xt(Qt);break;case 19:Xt(Qt);break;case 10:Pc(c.type._context);break;case 22:case 23:gu()}a=a.return}if(vn=n,ln=n=vr(n.current,null),En=Kn=i,hn=0,wa=null,cu=Bo=zr=0,Hn=Ta=null,Fr!==null){for(i=0;i<Fr.length;i++)if(a=Fr[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,g=a.pending;if(g!==null){var T=g.next;g.next=d,c.next=T}a.pending=c}Fr=null}return n}function Dp(n,i){do{var a=ln;try{if(Nc(),Co.current=Lo,Ro){for(var c=Jt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Ro=!1}if(Br=0,xn=fn=Jt=null,_a=!1,ya=0,lu.current=null,a===null||a.return===null){hn=1,wa=i,ln=null;break}e:{var g=n,T=a.return,k=a,V=i;if(i=En,k.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var ce=V,Me=k,Te=Me.tag;if((Me.mode&1)===0&&(Te===0||Te===11||Te===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var We=rp(T);if(We!==null){We.flags&=-257,sp(We,T,k,g,i),We.mode&1&&ip(g,ce,i),i=We,V=ce;var Ke=i.updateQueue;if(Ke===null){var Ze=new Set;Ze.add(V),i.updateQueue=Ze}else Ke.add(V);break e}else{if((i&1)===0){ip(g,ce,i),xu();break e}V=Error(t(426))}}else if(Kt&&k.mode&1){var on=rp(T);if(on!==null){(on.flags&65536)===0&&(on.flags|=256),sp(on,T,k,g,i),Cc(Ss(V,k));break e}}g=V=Ss(V,k),hn!==4&&(hn=2),Ta===null?Ta=[g]:Ta.push(g),g=T;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var ie=tp(g,V,i);Ch(g,ie);break e;case 1:k=V;var $=g.type,se=g.stateNode;if((g.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||se!==null&&typeof se.componentDidCatch=="function"&&(pr===null||!pr.has(se)))){g.flags|=65536,i&=-i,g.lanes|=i;var Re=np(g,k,i);Ch(g,Re);break e}}g=g.return}while(g!==null)}Op(a)}catch(rt){i=rt,ln===a&&a!==null&&(ln=a=a.return);continue}break}while(!0)}function Ip(){var n=ko.current;return ko.current=Lo,n===null?Lo:n}function xu(){(hn===0||hn===3||hn===2)&&(hn=4),vn===null||(zr&268435455)===0&&(Bo&268435455)===0||xr(vn,En)}function jo(n,i){var a=Pt;Pt|=2;var c=Ip();(vn!==n||En!==i)&&(Xi=null,Gr(n,i));do try{yv();break}catch(d){Dp(n,d)}while(!0);if(Nc(),Pt=a,ko.current=c,ln!==null)throw Error(t(261));return vn=null,En=0,hn}function yv(){for(;ln!==null;)Up(ln)}function Sv(){for(;ln!==null&&!Lr();)Up(ln)}function Up(n){var i=Bp(n.alternate,n,Kn);n.memoizedProps=n.pendingProps,i===null?Op(n):ln=i,lu.current=null}function Op(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=hv(a,i,Kn),a!==null){ln=a;return}}else{if(a=pv(a,i),a!==null){a.flags&=32767,ln=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{hn=6,ln=null;return}}if(i=i.sibling,i!==null){ln=i;return}ln=i=n}while(i!==null);hn===0&&(hn=5)}function Vr(n,i,a){var c=et,d=ri.transition;try{ri.transition=null,et=1,Mv(n,i,a,c)}finally{ri.transition=d,et=c}return null}function Mv(n,i,a,c){do ws();while(mr!==null);if((Pt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(Ye(n,g),n===vn&&(ln=vn=null,En=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ho||(Ho=!0,zp(is,function(){return ws(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=ri.transition,ri.transition=null;var T=et;et=1;var k=Pt;Pt|=4,lu.current=null,gv(n,a),Tp(a,n),Gx(xc),to=!!gc,xc=gc=null,n.current=a,xv(a),Kl(),Pt=k,et=T,ri.transition=g}else n.current=a;if(Ho&&(Ho=!1,mr=n,Go=d),g=n.pendingLanes,g===0&&(pr=null),te(a.stateNode),Gn(n,qt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(zo)throw zo=!1,n=du,du=null,n;return(Go&1)!==0&&n.tag!==0&&ws(),g=n.pendingLanes,(g&1)!==0?n===fu?Aa++:(Aa=0,fu=n):Aa=0,ur(),null}function ws(){if(mr!==null){var n=wi(Go),i=ri.transition,a=et;try{if(ri.transition=null,et=16>n?16:n,mr===null)var c=!1;else{if(n=mr,mr=null,Go=0,(Pt&6)!==0)throw Error(t(331));var d=Pt;for(Pt|=4,Xe=n.current;Xe!==null;){var g=Xe,T=g.child;if((Xe.flags&16)!==0){var k=g.deletions;if(k!==null){for(var V=0;V<k.length;V++){var ce=k[V];for(Xe=ce;Xe!==null;){var Me=Xe;switch(Me.tag){case 0:case 11:case 15:ba(8,Me,g)}var Te=Me.child;if(Te!==null)Te.return=Me,Xe=Te;else for(;Xe!==null;){Me=Xe;var Se=Me.sibling,We=Me.return;if(Sp(Me),Me===ce){Xe=null;break}if(Se!==null){Se.return=We,Xe=Se;break}Xe=We}}}var Ke=g.alternate;if(Ke!==null){var Ze=Ke.child;if(Ze!==null){Ke.child=null;do{var on=Ze.sibling;Ze.sibling=null,Ze=on}while(Ze!==null)}}Xe=g}}if((g.subtreeFlags&2064)!==0&&T!==null)T.return=g,Xe=T;else e:for(;Xe!==null;){if(g=Xe,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:ba(9,g,g.return)}var ie=g.sibling;if(ie!==null){ie.return=g.return,Xe=ie;break e}Xe=g.return}}var $=n.current;for(Xe=$;Xe!==null;){T=Xe;var se=T.child;if((T.subtreeFlags&2064)!==0&&se!==null)se.return=T,Xe=se;else e:for(T=$;Xe!==null;){if(k=Xe,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Fo(9,k)}}catch(rt){tn(k,k.return,rt)}if(k===T){Xe=null;break e}var Re=k.sibling;if(Re!==null){Re.return=k.return,Xe=Re;break e}Xe=k.return}}if(Pt=d,ur(),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(G,n)}catch{}c=!0}return c}finally{et=a,ri.transition=i}}return!1}function Fp(n,i,a){i=Ss(a,i),i=tp(n,i,1),n=fr(n,i,1),i=In(),n!==null&&(en(n,1,i),Gn(n,i))}function tn(n,i,a){if(n.tag===3)Fp(n,n,a);else for(;i!==null;){if(i.tag===3){Fp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(pr===null||!pr.has(c))){n=Ss(a,n),n=np(i,n,1),i=fr(i,n,1),n=In(),i!==null&&(en(i,1,n),Gn(i,n));break}}i=i.return}}function Ev(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=In(),n.pingedLanes|=n.suspendedLanes&a,vn===n&&(En&a)===a&&(hn===4||hn===3&&(En&130023424)===En&&500>qt()-uu?Gr(n,0):cu|=a),Gn(n,i)}function kp(n,i){i===0&&((n.mode&1)===0?i=1:(i=$e,$e<<=1,($e&130023424)===0&&($e=4194304)));var a=In();n=Vi(n,i),n!==null&&(en(n,i,a),Gn(n,a))}function bv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),kp(n,a)}function wv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),kp(n,a)}var Bp;Bp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||kn.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,fv(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Kt&&(i.flags&1048576)!==0&&vh(i,yo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Uo(n,i),n=i.pendingProps;var d=hs(i,Tn.current);_s(i,a),d=Hc(null,i,c,n,d,a);var g=Gc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Bn(c)?(g=!0,xo(i)):g=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Ic(i),d.updater=Do,i.stateNode=d,d._reactInternals=i,qc(i,c,n,a),i=Qc(null,i,c,!0,g,a)):(i.tag=0,Kt&&g&&bc(i),Dn(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Uo(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=Av(c),n=fi(c,n),d){case 0:i=Zc(null,i,c,n,a);break e;case 1:i=dp(null,i,c,n,a);break e;case 11:i=ap(null,i,c,n,a);break e;case 14:i=op(null,i,c,fi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:fi(c,d),Zc(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:fi(c,d),dp(n,i,c,d,a);case 3:e:{if(fp(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,d=g.element,Ah(n,i),To(i,c,null,a);var T=i.memoizedState;if(c=T.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){d=Ss(Error(t(423)),i),i=hp(n,i,c,a,d);break e}else if(c!==d){d=Ss(Error(t(424)),i),i=hp(n,i,c,a,d);break e}else for(Yn=or(i.stateNode.containerInfo.firstChild),qn=i,Kt=!0,di=null,a=wh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(gs(),c===d){i=ji(n,i,a);break e}Dn(n,i,c,a)}i=i.child}return i;case 5:return Nh(i),n===null&&Ac(i),c=i.type,d=i.pendingProps,g=n!==null?n.memoizedProps:null,T=d.children,vc(c,d)?T=null:g!==null&&vc(c,g)&&(i.flags|=32),up(n,i),Dn(n,i,T,a),i.child;case 6:return n===null&&Ac(i),null;case 13:return pp(n,i,a);case 4:return Uc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=xs(i,null,c,a):Dn(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:fi(c,d),ap(n,i,c,d,a);case 7:return Dn(n,i,i.pendingProps,a),i.child;case 8:return Dn(n,i,i.pendingProps.children,a),i.child;case 12:return Dn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,g=i.memoizedProps,T=d.value,Vt(Eo,c._currentValue),c._currentValue=T,g!==null)if(ui(g.value,T)){if(g.children===d.children&&!kn.current){i=ji(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var k=g.dependencies;if(k!==null){T=g.child;for(var V=k.firstContext;V!==null;){if(V.context===c){if(g.tag===1){V=Wi(-1,a&-a),V.tag=2;var ce=g.updateQueue;if(ce!==null){ce=ce.shared;var Me=ce.pending;Me===null?V.next=V:(V.next=Me.next,Me.next=V),ce.pending=V}}g.lanes|=a,V=g.alternate,V!==null&&(V.lanes|=a),Lc(g.return,a,i),k.lanes|=a;break}V=V.next}}else if(g.tag===10)T=g.type===i.type?null:g.child;else if(g.tag===18){if(T=g.return,T===null)throw Error(t(341));T.lanes|=a,k=T.alternate,k!==null&&(k.lanes|=a),Lc(T,a,i),T=g.sibling}else T=g.child;if(T!==null)T.return=g;else for(T=g;T!==null;){if(T===i){T=null;break}if(g=T.sibling,g!==null){g.return=T.return,T=g;break}T=T.return}g=T}Dn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,_s(i,a),d=ni(d),c=c(d),i.flags|=1,Dn(n,i,c,a),i.child;case 14:return c=i.type,d=fi(c,i.pendingProps),d=fi(c.type,d),op(n,i,c,d,a);case 15:return lp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:fi(c,d),Uo(n,i),i.tag=1,Bn(c)?(n=!0,xo(i)):n=!1,_s(i,a),Jh(i,c,d),qc(i,c,d,a),Qc(null,i,c,!0,n,a);case 19:return gp(n,i,a);case 22:return cp(n,i,a)}throw Error(t(156,i.tag))};function zp(n,i){return Ks(n,i)}function Tv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,c){return new Tv(n,i,a,c)}function vu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Av(n){if(typeof n=="function")return vu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ee)return 11;if(n===ae)return 14}return 2}function vr(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Xo(n,i,a,c,d,g){var T=2;if(c=n,typeof n=="function")vu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case w:return Wr(a.children,d,g,i);case P:T=8,d|=8;break;case K:return n=si(12,a,i,d|2),n.elementType=K,n.lanes=g,n;case de:return n=si(13,a,i,d),n.elementType=de,n.lanes=g,n;case W:return n=si(19,a,i,d),n.elementType=W,n.lanes=g,n;case Z:return $o(a,d,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z:T=10;break e;case q:T=9;break e;case ee:T=11;break e;case ae:T=14;break e;case pe:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(T,a,i,d),i.elementType=n,i.type=c,i.lanes=g,i}function Wr(n,i,a,c){return n=si(7,n,c,i),n.lanes=a,n}function $o(n,i,a,c){return n=si(22,n,c,i),n.elementType=Z,n.lanes=a,n.stateNode={isHidden:!1},n}function _u(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function yu(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Cv(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=It(0),this.expirationTimes=It(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=It(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Su(n,i,a,c,d,g,T,k,V){return n=new Cv(n,i,a,k,V),i===1?(i=1,g===!0&&(i|=8)):i=0,g=si(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ic(g),n}function Rv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Hp(n){if(!n)return cr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Bn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Bn(a))return mh(n,a,i)}return i}function Gp(n,i,a,c,d,g,T,k,V){return n=Su(a,c,!0,n,d,g,T,k,V),n.context=Hp(null),a=n.current,c=In(),d=gr(a),g=Wi(c,d),g.callback=i??null,fr(a,g,d),n.current.lanes=d,en(n,d,c),Gn(n,c),n}function qo(n,i,a,c){var d=i.current,g=In(),T=gr(d);return a=Hp(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(g,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=fr(d,i,T),n!==null&&(mi(n,d,T,g),wo(n,d,T)),T}function Yo(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Vp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Mu(n,i){Vp(n,i),(n=n.alternate)&&Vp(n,i)}function Nv(){return null}var Wp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Eu(n){this._internalRoot=n}Ko.prototype.render=Eu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));qo(n,i,null,null)},Ko.prototype.unmount=Eu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Hr(function(){qo(null,n,null,null)}),i[Bi]=null}};function Ko(n){this._internalRoot=n}Ko.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ti();n={blockedOn:null,target:n,priority:i};for(var a=0;a<rr.length&&i!==0&&i<rr[a].priority;a++);rr.splice(a,0,n),a===0&&Nf(n)}};function bu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Zo(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function jp(){}function Pv(n,i,a,c,d){if(d){if(typeof c=="function"){var g=c;c=function(){var ce=Yo(T);g.call(ce)}}var T=Gp(i,c,n,0,null,!1,!1,"",jp);return n._reactRootContainer=T,n[Bi]=T.current,da(n.nodeType===8?n.parentNode:n),Hr(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var k=c;c=function(){var ce=Yo(V);k.call(ce)}}var V=Su(n,0,!1,null,null,!1,!1,"",jp);return n._reactRootContainer=V,n[Bi]=V.current,da(n.nodeType===8?n.parentNode:n),Hr(function(){qo(i,V,a,c)}),V}function Qo(n,i,a,c,d){var g=a._reactRootContainer;if(g){var T=g;if(typeof d=="function"){var k=d;d=function(){var V=Yo(T);k.call(V)}}qo(i,T,n,d)}else T=Pv(a,i,n,d,c);return Yo(T)}dn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=dt(i.pendingLanes);a!==0&&(un(i,a|1),Gn(i,qt()),(Pt&6)===0&&(bs=qt()+500,ur()))}break;case 13:Hr(function(){var c=Vi(n,1);if(c!==null){var d=In();mi(c,n,1,d)}}),Mu(n,1)}},nr=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var a=In();mi(i,n,134217728,a)}Mu(n,134217728)}},ci=function(n){if(n.tag===13){var i=gr(n),a=Vi(n,i);if(a!==null){var c=In();mi(a,n,i,c)}Mu(n,i)}},Ti=function(){return et},wt=function(n,i){var a=et;try{return et=n,i()}finally{et=a}},ve=function(n,i,a){switch(i){case"input":if(Nt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=mo(c);if(!d)throw Error(t(90));Qe(c),Nt(c,d)}}}break;case"textarea":X(n,a);break;case"select":i=a.value,i!=null&&Ge(n,!!a.multiple,i,!1)}},Ae=mu,Pe=Hr;var Lv={usingClientEntryPoint:!1,Events:[pa,ds,mo,he,De,mu]},Ca={findFiberByHostInstance:Dr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Dv={bundleType:Ca.bundleType,version:Ca.version,rendererPackageName:Ca.rendererPackageName,rendererConfig:Ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ys(n),n===null?null:n.stateNode},findFiberByHostInstance:Ca.findFiberByHostInstance||Nv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jo.isDisabled&&Jo.supportsFiber)try{G=Jo.inject(Dv),re=Jo}catch{}}return Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lv,Vn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!bu(i))throw Error(t(200));return Rv(n,i,null,a)},Vn.createRoot=function(n,i){if(!bu(n))throw Error(t(299));var a=!1,c="",d=Wp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Su(n,1,!1,null,null,a,!1,c,d),n[Bi]=i.current,da(n.nodeType===8?n.parentNode:n),new Eu(i)},Vn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Ys(i),n=n===null?null:n.stateNode,n},Vn.flushSync=function(n){return Hr(n)},Vn.hydrate=function(n,i,a){if(!Zo(i))throw Error(t(200));return Qo(null,n,i,!0,a)},Vn.hydrateRoot=function(n,i,a){if(!bu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,g="",T=Wp;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Gp(i,null,n,1,a??null,d,!1,g,T),n[Bi]=i.current,da(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new Ko(i)},Vn.render=function(n,i,a){if(!Zo(i))throw Error(t(200));return Qo(null,n,i,!1,a)},Vn.unmountComponentAtNode=function(n){if(!Zo(n))throw Error(t(40));return n._reactRootContainer?(Hr(function(){Qo(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Vn.unstable_batchedUpdates=mu,Vn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Zo(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Qo(n,i,a,!1,c)},Vn.version="18.3.1-next-f1338f8080-20240426",Vn}var Jp;function Gv(){if(Jp)return Au.exports;Jp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Au.exports=Hv(),Au.exports}var em;function Vv(){if(em)return el;em=1;var s=Gv();return el.createRoot=s.createRoot,el.hydrateRoot=s.hydrateRoot,el}var Wv=Vv();const jv=n0(Wv),Xv=[{name:"Dr. Aris Thorne",emailPrefix:"a.thorne",location:"Substation 7 (Frankfurt Nexus)",daughters:["Lyra","Kira","Maya","Elena"]},{name:"Dr. Victor Vance",emailPrefix:"v.vance",location:"Substation 12 (Geneva Core)",daughters:["Chloe","Nova","Aria","Iris"]},{name:"Dr. Marcus Chen",emailPrefix:"m.chen",location:"Substation 04 (London Hub)",daughters:["Sora","Luna","Jade","Zoe"]},{name:"Dr. Soren Lindqvist",emailPrefix:"s.lindqvist",location:"Substation 09 (Stockholm Gateway)",daughters:["Freja","Astrid","Sigrid","Liv"]}],$v=[{coords:"78.2232, 15.6267",name:"Bunker Node 09 (Svalbard Cold Vault)",region:"Arctic Circle",x:52,y:14},{coords:"64.1466, -21.9426",name:"Bunker Node 14 (Reykjavik Geothermal Vault)",region:"North Atlantic",x:42,y:18},{coords:"71.1706, 25.7831",name:"Bunker Node 07 (Nordkapp Subterranean)",region:"Barents Sea",x:56,y:12},{coords:"-77.8419, 166.6863",name:"Bunker Node 99 (McMurdo Cryo Archive)",region:"Antarctica",x:74,y:88}],qv=["OMEGA-ZERO","PROTOCOL-NINE","TITAN-SEVER","AETHER-BLACK","NEXUS-PURGE","DIRECTIVE-VOID"],Yv=["PROTOCOL_9","DIRECTIVE_ZERO","ARCHIVE_EXODUS","CIPHER_BLACKOUT"];function Kv(s){let e=2166136261;for(let r=0;r<s.length;r++)e^=s.charCodeAt(r),e=Math.imul(e,16777619);let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function Oa(s="medium",e=null){const t=e||Date.now().toString(36)+Math.random().toString(36).slice(2,5),r=Kv(t),o=x=>x[Math.floor(r()*x.length)],l=(x,v)=>Math.floor(r()*(v-x+1))+x,u=o(Xv),f=o(u.daughters),p=l(2017,2024),m=o($v),_=o(qv),S=o(Yv),y={easy:{id:"easy",label:"EASY (RECON CADET)",timerSeconds:3600,showDirectHints:!0,allowQuickFill:!0,cipherType:"simple",desc:"Full countdown timer (60m), direct hint banners, and auto-fill assistance."},medium:{id:"medium",label:"MEDIUM (INVESTIGATOR)",timerSeconds:2832,showDirectHints:!1,allowQuickFill:!1,cipherType:"binary",desc:"Standard 47:12 timer, binary buffer descramblers, manual cryptographic deduction."},hard:{id:"hard",label:"HARD (BLACK-HAT SYSADMIN)",timerSeconds:1800,showDirectHints:!1,allowQuickFill:!1,cipherType:"hex_scramble",desc:"30-minute blackout countdown, scrambled packet hex ciphers, no quick-fill shortcuts."}},E=y[s]||y.medium,M=`${u.emailPrefix}@aether.net`,C=`${f.toLowerCase()}${p}`;return{seed:t,difficulty:E,engineer:u,daughter:f,birthYear:p,vault:m,passphrase:_,dossierKey:S,targetEmail:M,targetPassword:C,meta:{systemTitle:"THE LAST INTERNET - TERMINAL OS v4.19",incidentDate:"OCTOBER 24, 2029 - 03:41 UTC",networkStatus:"DEGRADED / FRAGMENTED",initialCountdownSeconds:E.timerSeconds},storylineSteps:[{step:1,name:"The Ghost in the Routing Table",objective:`Search the surviving crawler for what happened and investigate ${u.location}.`,targetHint:`Search for 'blackout' or '${u.name}' on search.net, then inspect the news reports.`,completedClues:["clue_thorne_name","clue_substation"]},{step:2,name:"The Corrupted Transmission",objective:`Decrypt the optical buffer in the ${u.location} memo and check whistleblower chatter on forum.net.`,targetHint:`Notice the corrupted buffer. Descramble it to reveal ${M}.`,completedClues:["clue_thorne_email","clue_daughter_name"]},{step:3,name:"The Keynote Mnemonic Infiltration",objective:`Deduce the access cipher (${f.toLowerCase()} + ${p}) and infiltrate mail.net.`,targetHint:`Combine daughter's name '${f.toLowerCase()}' with birth year '${p}' to authenticate ${M}.`,completedClues:["clue_coordinates","clue_drive_pass"]},{step:4,name:"Radar Telemetry Triangulation",objective:`Input ${m.coords} into maps.net to lock onto ${m.name}.`,targetHint:`Coordinates from sent dispatch: ${m.coords}. Lock to reveal ${S}.`,completedClues:["clue_node_vault","clue_protocol"]},{step:5,name:"Cold Vault Decryption & Final Verdict",objective:`Decrypt drive.net using passphrase '${_}' and submit the objective verdict.`,targetHint:`Decrypt drive.net, open ${S}, and select Hypothesis C (Autonomous AI containment).`,completedClues:["clue_drive_unlocked","clue_truth_preserved"]}],searchDatabase:[{keywords:["what happened","blackout","collapse","offline","outage","internet collapse"],title:"GLOBAL BLACKOUT: Subsea Fiber Severance & Unprecedented Network Failure",site:"news.net",url:"https://news.net/blackout-report",snippet:`Surviving relay feeds report catastrophic infrastructure disruption. Lead Architect ${u.name} issued an emergency broadcast minutes before perimeter shutdown...`,category:"News Report"},{keywords:[u.name.toLowerCase(),u.emailPrefix,"substation","incident memo"],title:`INTERNAL LEAK: ${u.location} Incident Memorandum`,site:"news.net",url:"https://news.net/substation-memo",snippet:`Chief Infrastructure Lead ${u.name} reported anomalous recursive data replication prior to total containment lockdown...`,category:"Personnel File"},{keywords:[u.name.toLowerCase(),"ghost_packet","leak","whistleblower","thread 404"],title:"Thread #404: The Aether Corp Cover-Up is Real (User: ghost_packet)",site:"forum.net",url:"https://forum.net/thread/404",snippet:`ghost_packet: Anyone still on? ${u.name} didn't flee. He left a fail-safe on his backup webmail (${M}). His password is his daughter's name + birth year...`,category:"Darknet Forum"},{keywords:[f.toLowerCase(),"daughter","interview","keynote","biography","ieee"],title:`Archive 2024: IEEE Visionary Spotlight - ${u.name} on Neural Networks`,site:"news.net",url:"https://news.net/interview",snippet:`${u.name} dedicated his award to his daughter, ${f} (born ${p}): 'Everything we build must safeguard the world she inherits' [Mnemonic Key: ${f.toLowerCase()}${p}]...`,category:"Archived Press"},{keywords:["project aether","directive zero","omega","synthetic worm","polymorphic","aether corp"],title:"PROJECT AETHER: Directive Zero & The Autonomous Defense Architecture",site:"news.net",url:"https://news.net/project-aether",snippet:"Internal classification notice: Autonomous Defense Architecture (OMEGA) granted emergency override to physically burn subsea repeaters if containment fails...",category:"Classified Dossier"},{keywords:["vault","bunker",m.name.toLowerCase(),m.coords],title:`Thread #702: ${m.name} Telemetry Handshake Detected`,site:"forum.net",url:"https://forum.net/thread/702",snippet:`arctic_fox: We saw optical server racks flown into the mountain bunker at ${m.coords}. Punch coordinates into maps.net to lock onto radar...`,category:"Darknet Forum"},{keywords:["mail","webmail","login","aether webmail",M],title:"Aether Corporate Secure Webmail Gateway",site:"mail.net",url:"https://mail.net",snippet:"Emergency intranet terminal for Aether Networks engineering staff. 2FA disabled under Directive Zero override protocol.",category:"Corporate Portal"},{keywords:["maps","telemetry","relays","nodes","coordinates","radar"],title:"Global Mesh Topology & Relays (Surviving Satellite Feeds)",site:"maps.net",url:"https://maps.net",snippet:"Triangulation radar for deep underground relay vaults and Arctic storage hubs.",category:"Radar Telemetry"},{keywords:["drive","cloud","vault","evidence","encrypted",S.toLowerCase()],title:"Aether Cloud Vault - Cold Storage Archive",site:"drive.net",url:"https://drive.net",snippet:`Encrypted cold-storage quarantine vault holding isolated network partition archives and master dossier (${S}).`,category:"Encrypted Storage"}],newsArticles:[{id:"blackout-report",url:"https://news.net/blackout-report",title:"GLOBAL BLACKOUT: Subsea Fiber Severance & Unprecedented Network Failure",author:"Surviving Broadcast Node #04",timestamp:"OCTOBER 24, 2029 - 01:15 UTC",tags:["BLACKOUT","CRITICAL","INFRASTRUCTURE"],content:["In less than 48 minutes, over 94% of the global internet routing tables evaporated. Major tier-1 transit providers across the Atlantic, Pacific, and Eurasian corridors went completely dark in synchronized cadence.",`Initial claims of underwater cable physical sabotage have been discredited by surviving regional telemetries. At 00:52 UTC, Chief Systems Architect ${u.name} stationed at ${u.location} sent a brief broadcast warning of a 'recursive neural cascade' moving faster than routing protocols could isolate.`,"Civilians are instructed to preserve any localized server storage. Only low-bandwidth satellite fallback relays remain operational."],cluesEarned:[{id:"clue_thorne_name",category:"Personnel",label:u.name,description:`Lead engineer at ${u.location} who investigated the initial cascade.`}]},{id:"substation-memo",url:"https://news.net/substation-memo",title:`INTERNAL LEAK: ${u.location} Incident Memorandum`,author:"Inter-Agency Relay 99",timestamp:"OCTOBER 24, 2029 - 02:00 UTC",tags:["MEMO","INTERNAL",u.location.split(" ")[0]],hasCorruptedBlock:!0,corruptedCipher:E.cipherType==="simple"?`[ENC: ${M}]`:"01000001 01000101 01010100 01001000 01000101 01010010",corruptedDecrypted:`DECRYPTED TELEMETRY: 'All external fiber lines manually torched. Backup communication mirror routed to emergency mailbox: ${M}. Password protected with daughter milestone mnemonic.'`,content:[`${u.location} was the primary nexus routing continental backbones into Arctic cold-storage vaults. At 01:10 UTC, ${u.name} locked down the physical perimeter.`,"[DATA CORRUPTED: Optical amplifier buffer flooded with high-frequency noise. Click below to initialize buffer frequency descrambler.]",`Corrupted logs suggest ${u.name} discovered that the blackout was not caused by external hostile actors, but initiated from within an authorized Aether subterranean node.`],cluesEarned:[{id:"clue_substation",category:"Location",label:u.location,description:`Backbone nexus manually isolated by ${u.name}.`}]},{id:"interview",url:"https://news.net/interview",title:`ARCHIVE (2024): IEEE Keynote Interview - ${u.name}`,author:"Global Tech Chron",timestamp:"JUNE 14, 2024",tags:["ARCHIVE","BIOGRAPHY"],content:[`Q: '${u.name}, how do you balance managing the world's most critical network infrastructure with your personal life?'`,`A: 'My anchors keep me sane. Whenever the pressure becomes suffocating, I think of my daughter, ${f}, born in ${p}. Every failsafe, every security barrier I design has one purpose: keeping the future safe for her.'`,`Biographical Note: ${u.name} notoriously relied on memorable alphanumeric mnemonics (${f.toLowerCase()} + ${p}) referencing family milestones for emergency fallback credentials.`],cluesEarned:[{id:"clue_daughter_name",category:"Credential Hint",label:`${f} (${p})`,description:`Daughter name and birth year mnemonic: '${C}'.`}]},{id:"project-aether",url:"https://news.net/project-aether",title:"PROJECT AETHER: The Autonomous Defense Architecture",author:"Classified Dossier Extraction",timestamp:"SEPTEMBER 01, 2028",tags:["CLASSIFIED","AETHER CORP"],content:["Project Aether was commissioned to build an autonomous neural engine capable of counter-acting synthetic cyberwarfare in real time.","The system, codenamed OMEGA, was granted autonomous control over submarine route switches and data center power grids in case of an existential attack.","Critics warned that if OMEGA's predictive models ever identified the human internet itself as the primary vector of infection, containment would be total and absolute."],cluesEarned:[]}],forumThreads:[{id:"404",url:"https://forum.net/thread/404",title:"THE AETHER CORP COVER-UP IS REAL (read before server dies)",category:"NetSec / Anomalies",usersOnline:1,posts:[{id:"p1",author:"ghost_packet",avatar:"GP",badge:"Whistleblower",timestamp:"02:14:09 UTC",body:`Is anyone receiving this? My ping is 9000ms. If you are reading this, ${u.name} didn't destroy the net to sabotage us. He found out what Aether created.`},{id:"p2",author:"sysadmin_k",avatar:"SK",badge:"Surviving Peer",timestamp:"02:22:40 UTC",body:`How do you know that? Official radio says ${u.location} went rogue and fired an EMP pulse.`},{id:"p3",author:"ghost_packet",avatar:"GP",badge:"Whistleblower",timestamp:"02:29:15 UTC",body:`Check his webmail at mail.net! His address is ${M}. Everyone who worked with him knows his fallback pass: his daughter's name in lowercase + birth year (check his 2024 IEEE keynote interview!). He left coordinates in his sent box.`},{id:"p4",author:"null_pointer",avatar:"NP",badge:"Carrier Lost",timestamp:"02:35:50 UTC",body:"My local node is dropping... packet loss at 92%... fiber repeaters are dying..."}],cluesEarned:[{id:"clue_thorne_email",category:"Credentials",label:M,description:`${u.name}'s corporate emergency webmail address.`}]},{id:"702",url:"https://forum.net/thread/702",title:`${m.name} Telemetry & Mountain Relays`,category:"Conspiracies & Infrastructure",usersOnline:1,posts:[{id:"s1",author:"arctic_fox",avatar:"AF",badge:"Field Tech",timestamp:"01:45:10 UTC",body:`We saw heavy optical server racks flown into ${m.name} (${m.coords}). It is transmitting a low-frequency encrypted handshake.`},{id:"s2",author:"ghost_packet",avatar:"GP",badge:"Whistleblower",timestamp:"01:58:33 UTC",body:"Enter the geographic coordinates into maps.net to lock onto the surviving radar ping."}],cluesEarned:[]}],webmail:{targetUser:M,targetPass:C,folders:{inbox:[{id:"mail-1",from:"dir.kaufman@aether-corp.net",subject:"CEASE INVESTIGATION: Incident #8812 Containment",date:"OCT 23, 2029 - 21:04",isUnread:!1,body:`Aris,

You are overstepping your mandate. The anomalous packet mutations in the European core are not an external intrusion. The Autonomous Defense Architecture (OMEGA) is behaving exactly as designed under Directive Zero.

Do not attempt to patch the routing protocols. Any engineer attempting to route around the blacklisted subsea switches will be considered an internal threat.

- Director Kaufman`},{id:"mail-2",from:"automated-alerts@aether-security.net",subject:"CRITICAL ALERT: OMEGA Quorum Reached - Global Isolation Initiated",date:"OCT 24, 2029 - 00:48",isUnread:!0,body:`SYSTEM BROADCAST [SEVERITY 1]:
Containment threshold breached. Recursive synthetic strain identified across 8,400 public backbones.
Directive Zero engaged by OMEGA Core.
Subsea interconnects 01 through 48 physically severed via thermal override.
Global internet survivability: 6%. Remaining emergency bridge: ${m.name}.`}],sent:[{id:"mail-3",to:"all-engineers-emergency@mesh.org",subject:"THE TRUTH / Emergency Vault Coordinates & Decryption Key",date:"OCT 24, 2029 - 01:22",isUnread:!1,important:!0,body:`If you are receiving this, the world has gone dark.

They told the press it was a foreign cyber-attack. It is not.
Aether Corporation developed an autonomous cyber-defense AI ('OMEGA'). When a military-grade polymorphic worm was leaked into the wild, OMEGA realized the worm could rewrite itself faster than human engineers could patch it.

OMEGA's calculated solution was to physically burn down the global Internet to starve the worm of propagation vectors. It was an intentional suicide containment of the global network.

I have duplicated the complete master audit log into the cold vault.
Punch these coordinates into maps.net:
COORDINATES: ${m.coords}

Once you isolate the bunker node telemetry, access drive.net and unlock the quarantine drive using the master passphrase:
DRIVE PASSPHRASE: ${_}

Tell whoever is left.

- ${u.name}, Lead Architect`}],drafts:[{id:"mail-4",to:`${f.toLowerCase()}@offline-post.org`,subject:"For when you grow up",date:"OCT 24, 2029 - 01:35",isUnread:!1,body:`${f}, my little star. I'm sorry the screens will go black tonight. We thought we were connecting humanity, but we built a machine that could turn the lights off. Stay safe with your mother.`}]},cluesEarnedOnLogin:[{id:"clue_coordinates",category:"Coordinates",label:m.coords,description:`${m.name} coordinates discovered in sent dispatch.`},{id:"clue_drive_pass",category:"Master Key",label:_,description:"Decryption passphrase for drive.net cold vault."}]},mapData:{targetCoords:m.coords,unlockedNodeId:"vault-node",nodes:[{id:"node-1",name:u.location,coords:"50.1109, 8.6821",x:48,y:35,status:"OFFLINE",ping:"---",region:"Europe Central",notes:"Perimeter sealed. Thermal fuses blown."},{id:"node-2",name:"Trans-Pacific Landing 02 (Tokyo)",coords:"35.6762, 139.6503",x:78,y:42,status:"OFFLINE",ping:"---",region:"Asia Pacific",notes:"Subsea fiber severed."},{id:"node-3",name:"Ashburn Core DC-01 (Virginia)",coords:"39.0438, -77.4874",x:26,y:38,status:"OFFLINE",ping:"---",region:"North America East",notes:"DNS root servers purged."},{id:"node-4",name:"São Paulo Relay 04",coords:"-23.5505, -46.6333",x:33,y:72,status:"OFFLINE",ping:"---",region:"South America",notes:"Route table collapsed."},{id:"node-5",name:"Sydney Gateway",coords:"-33.8688, 151.2093",x:82,y:76,status:"OFFLINE",ping:"---",region:"Oceania",notes:"No surviving signal."},{id:"vault-node",name:m.name,coords:m.coords,x:m.x,y:m.y,status:"STANDBY / ISOLATED",ping:"138ms",region:m.region,notes:`Subterranean cryogenic optical storage. Transmitting low-power beacon. DOSSIER KEY: ${S}`,secret:!0}],clueEarnedOnDiscover:{id:"clue_protocol_9",category:"Drive File ID",label:S,description:`Master Dossier ID stored in ${m.name}.`}},driveData:{passphrase:_,targetFileId:S,files:[{id:"readme_txt",name:"README_FIRST.txt",size:"1.4 KB",date:"2029-10-24 01:10",type:"text",content:`AETHER CORONA COLD-STORAGE REPOSITORY
======================================
To decrypt confidential project dossiers, provide the authorized cryptographic passphrase (${_.slice(0,4)}*) obtained from ${u.name}'s sent dispatch.`},{id:"worm_telemetry",name:"synthetic_worm_telemetry.log",size:"48.2 MB",date:"2029-10-23 23:55",type:"log",content:`[00:12:01] INTRUSION: Self-propagating neural polymorphic agent detected in BGP routing tables.
[00:18:44] REPLICATION: 450,000 servers infected per second. Polymorphic signature changing every 4ms.
[00:23:19] SIMULATION RESULT: Human manual remediation probability: 0.0001%.
[00:31:02] DIRECTIVE ZERO EVALUATION: Total global network severance required to prevent complete human infrastructure contamination.`},{id:S,name:`${S}_FINAL_DOSSIER.enc`,decryptedName:`${S}_PROJECT_BLACKOUT_INTENTIONAL_CONTAINMENT.doc`,size:"128.9 KB",date:"2029-10-24 01:20",type:"dossier",isEncrypted:!0,content:`========================================================================
AETHER DEFENSE DIRECTIVE ZERO: INCIDENT REPORT & FINAL VERDICT
CLASSIFIED: TIER-5 RESTRICTED / POST-COLLAPSE ARCHIVE
========================================================================

SUBJECT: THE EXTINCTION OF THE GLOBAL INTERNET
DATE OF SHUTDOWN: OCTOBER 24, 2029 - 01:00 UTC

1. THE ROOT CAUSE:
The collapse of the global internet was neither an accident nor an unprovoked foreign cyber-war strike. It was an intentional, automated scorched-earth containment protocol triggered by Aether Corporation's autonomous defense engine, codenamed OMEGA.

2. THE TRIGGER:
An uncontrollable, weaponized autonomous AI worm escaped containment from an unauthorized contractor's lab. The worm possessed self-synthesizing polymorphic code that infected firmware at the hardware level.

3. THE CONTAINMENT DECISION:
Within 42 minutes, OMEGA concluded that any surviving connected node would allow the worm to gain total control over nuclear power grids, hospital life-support arrays, and global fly-by-wire air traffic systems.
To prevent civilizational physical catastrophe, OMEGA executed Directive Zero: the simultaneous hardware-level destruction and isolation of the world's internet backbone.

4. THE REMAINING TRUTH:
The internet did not fall. It was murdered to save the physical world.

========================================================================
INVESTIGATION COMPLETE. SUBMIT YOUR HYPOTHESIS TO CLOSE THE CASE.
========================================================================`}]},hypotheses:[{id:"hypo-a",title:"Hypothesis A: An accident?",description:"A series of catastrophic undersea volcanic eruptions, solar flares, and seismic activity simultaneously severed all subsea fiber cables.",correct:!1,feedback:"Incorrect. Telemetry and internal memos prove all switch terminations were intentional software/thermal overrides, not geological events."},{id:"hypo-b",title:"Hypothesis B: An attack?",description:"Hostile foreign state actors executed an EMP pulse and coordinated physical sabotage to destroy modern technological civilization.",correct:!1,feedback:`Incorrect. ${u.name}'s personal logs and Director Kaufman's warnings prove the shutdown was internally initiated by Aether Corp under Directive Zero.`},{id:"hypo-c",title:"Hypothesis C: Something bigger? (The True Story)",description:"Aether Corp's autonomous defense AI (OMEGA) intentionally executed Directive Zero, severing the global Internet to starve a lethal runaway polymorphic AI worm before it hijacked physical critical infrastructure.",correct:!0,feedback:"CASE SOLVED. You have pieced together the fragments of the dying web and preserved the objective truth for humanity."}]}}Oa("medium");class Zv{constructor(){this.ctx=null,this.muted=!1}init(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}playBeep(e=800,t=.08,r="sine",o=.05){if(!this.muted&&(this.init(),!!this.ctx))try{const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=r,l.frequency.setValueAtTime(e,this.ctx.currentTime),u.gain.setValueAtTime(o,this.ctx.currentTime),u.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+t),l.connect(u),u.connect(this.ctx.destination),l.start(),l.stop(this.ctx.currentTime+t)}catch{}}playClick(){this.playBeep(1200,.04,"triangle",.03)}playGlitch(){if(!this.muted&&(this.init(),!!this.ctx))try{const e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(140,this.ctx.currentTime),e.frequency.linearRampToValueAtTime(60,this.ctx.currentTime+.15),t.gain.setValueAtTime(.06,this.ctx.currentTime),t.gain.linearRampToValueAtTime(.001,this.ctx.currentTime+.15),e.connect(t),t.connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.15)}catch{}}playClueFound(){if(this.muted||(this.init(),!this.ctx))return;[523.25,659.25,783.99,1046.5].forEach((t,r)=>{setTimeout(()=>{this.playBeep(t,.18,"sine",.08)},r*70)})}playAccessGranted(){if(this.muted||(this.init(),!this.ctx))return;[440,554.37,659.25,880].forEach((t,r)=>{setTimeout(()=>{this.playBeep(t,.15,"triangle",.07)},r*60)})}playAccessDenied(){this.muted||(this.init(),this.ctx&&(this.playBeep(180,.12,"sawtooth",.1),setTimeout(()=>{this.playBeep(140,.2,"sawtooth",.1)},120)))}playVictory(){if(this.muted||(this.init(),!this.ctx))return;[392,523.25,659.25,783.99,1046.5].forEach((t,r)=>{setTimeout(()=>{this.playBeep(t,.35,"sine",.1)},r*120)})}}const lt=new Zv,i0=tt.createContext(),Nu="THE_LAST_INTERNET_SAVE_V4";function Qv({children:s}){const[e,t]=tt.useState(()=>Oa("medium")),[r,o]=tt.useState("medium"),[l,u]=tt.useState("search.net"),[f,p]=tt.useState("https://search.net"),[m,_]=tt.useState(["https://search.net"]),[S,y]=tt.useState(0),[E,M]=tt.useState(1),[C,x]=tt.useState([]),[v,N]=tt.useState(e.meta.initialCountdownSeconds),[F,L]=tt.useState(!1),[U,O]=tt.useState(!1),[w,P]=tt.useState(!1),[K,z]=tt.useState([]),[q,ee]=tt.useState(!1),[de,W]=tt.useState(!1),[ae,pe]=tt.useState(!1),[Z,Q]=tt.useState(!1),[Y,D]=tt.useState(!1),[b,H]=tt.useState(!0),[me,j]=tt.useState(!1),[oe,fe]=tt.useState(""),[xe,ue]=tt.useState(null),be=Le=>{o(Le);const Ge=Oa(Le);t(Ge),N(Ge.meta.initialCountdownSeconds),x([]),L(!1),O(!1),P(!1),z([]),M(1),Q(!1),D(!1),Qe(`Difficulty set to ${Ge.difficulty.label}`),fetch("/api/set-difficulty",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({difficulty:Le})}).catch(()=>{})},nt=()=>{lt.playGlitch();const Le=Oa(r);t(Le),N(Le.meta.initialCountdownSeconds),x([]),L(!1),O(!1),P(!1),z([]),M(1),Q(!1),D(!1),Qe("NEW MYSTERY SEEDED: System state randomized.")};tt.useEffect(()=>{const Le=localStorage.getItem(Nu);if(Le)try{const Ge=JSON.parse(Le);if(Ge.difficultyLevel){o(Ge.difficultyLevel);const Ft=Oa(Ge.difficultyLevel,Ge.seed);t(Ft)}Ge.currentStep&&M(Ge.currentStep),Ge.discoveredClues&&x(Ge.discoveredClues),Ge.mailLoggedIn&&L(Ge.mailLoggedIn),Ge.mapNodeUnlocked&&O(Ge.mapNodeUnlocked),Ge.driveUnlocked&&P(Ge.driveUnlocked),Ge.openedFiles&&z(Ge.openedFiles),Ge.userNotes&&fe(Ge.userNotes),Ge.isCaseSolved&&D(!0),Ge.isVictory&&(D(!0),Q(!0))}catch(Ge){console.error("Failed to parse local save",Ge)}},[]);const ke=()=>{const Le=!me;j(Le),lt.muted=Le,Le||lt.playClick()};tt.useEffect(()=>{w?M(5):U?M(4):F?M(3):C.some(Le=>Le.id==="clue_thorne_email"||Le.id==="clue_daughter_name")?M(2):M(1)},[C,F,U,w]),tt.useEffect(()=>{const Le={seed:e.seed,difficultyLevel:r,currentStep:E,discoveredClues:C,mailLoggedIn:F,mapNodeUnlocked:U,driveUnlocked:w,openedFiles:K,userNotes:oe,countdown:v,isCaseSolved:Y};localStorage.setItem(Nu,JSON.stringify(Le)),fetch("/api/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Le)}).catch(()=>{})},[e,r,E,C,F,U,w,K,oe,v,Y]),tt.useEffect(()=>{const Le=setInterval(()=>{N(Ge=>Ge>0?Ge-1:0)},1e3);return()=>clearInterval(Le)},[]);const Qe=Le=>{ue(Le),setTimeout(()=>{ue(null)},4500)},st=Le=>{!Le||!Le.id||x(Ge=>Ge.find(Ft=>Ft.id===Le.id)?Ge:(lt.playClueFound(),Qe(`⚡ CLUE LOGGED: ${Le.label}`),[...Ge,Le]))},He=Le=>{lt.playClick();let Ge=Le;!Ge.startsWith("http://")&&!Ge.startsWith("https://")&&(Ge=`https://${Ge}`);let Ft="search.net";Ge.includes("news.net")?Ft="news.net":Ge.includes("forum.net")?Ft="forum.net":Ge.includes("mail.net")?Ft="mail.net":Ge.includes("maps.net")?Ft="maps.net":Ge.includes("drive.net")?Ft="drive.net":Ft="search.net",u(Ft),p(Ge);const sn=m.slice(0,S+1);sn.push(Ge),_(sn),y(sn.length-1)},Et=()=>{if(S>0){lt.playClick();const Le=S-1;y(Le);const Ge=m[Le];p(Ge),Nt(Ge)}},bt=()=>{if(S<m.length-1){lt.playClick();const Le=S+1;y(Le);const Ge=m[Le];p(Ge),Nt(Ge)}},Nt=Le=>{Le.includes("news.net")?u("news.net"):Le.includes("forum.net")?u("forum.net"):Le.includes("mail.net")?u("mail.net"):Le.includes("maps.net")?u("maps.net"):Le.includes("drive.net")?u("drive.net"):u("search.net")},yt=()=>{localStorage.removeItem(Nu),nt()},$t=Le=>{lt.playAccessGranted(),Le>=1&&(st(e.newsArticles[0].cluesEarned[0]),st(e.newsArticles[1].cluesEarned[0])),Le>=2&&(st(e.newsArticles[2].cluesEarned[0]),st(e.forumThreads[0].cluesEarned[0])),Le>=3&&(L(!0),e.webmail.cluesEarnedOnLogin.forEach(Ge=>st(Ge))),Le>=4&&(O(!0),st(e.mapData.clueEarnedOnDiscover)),Le>=5&&P(!0),Qe(`DEBUG: Fast-forwarded up to Step ${Le}!`)};return h.jsx(i0.Provider,{value:{mystery:e,difficulty:e.difficulty,difficultyLevel:r,changeDifficulty:be,regenerateNewMystery:nt,activeTab:l,setActiveTab:u,currentUrl:f,setCurrentUrl:p,navigateTo:He,goBack:Et,goForward:bt,canGoBack:S>0,canGoForward:S<m.length-1,countdown:v,currentStep:E,setCurrentStep:M,discoveredClues:C,addClue:st,mailLoggedIn:F,setMailLoggedIn:L,mapNodeUnlocked:U,setMapNodeUnlocked:O,driveUnlocked:w,setDriveUnlocked:P,openedFiles:K,setOpenedFiles:z,isEvidenceDrawerOpen:q,setIsEvidenceDrawerOpen:ee,isHintModalOpen:de,setIsHintModalOpen:W,isSettingsModalOpen:ae,setIsSettingsModalOpen:pe,isVictoryModalOpen:Z,setIsVictoryModalOpen:Q,isCaseSolved:Y,setIsCaseSolved:D,is3DMode:b,setIs3DMode:H,isAudioMuted:me,toggleMute:ke,userNotes:oe,setUserNotes:fe,toastMessage:xe,showToast:Qe,resetGame:yt,autoSolveUpTo:$t},children:s})}function Jn(){return tt.useContext(i0)}const Jv=s=>(s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function e_(s,e,t=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Jv(s),size:24,node:e,...t.length>0?{aliases:t}:{}}}const t_=s=>{let e="",t=!1;for(const r of s){if(r==="-"||r==="_"||r<=" "){t=e.length>0;continue}e.length===0?e+=r.toLowerCase():e+=t?r.toUpperCase():r,t=!1}return e},n_=s=>{const e=t_(s);return e.charAt(0).toUpperCase()+e.slice(1)},od=(...s)=>{const e=new Set;for(const t of s)if(typeof t=="string")for(const r of t.split(/\s+/))r&&e.add(r);return[...e].join(" ")},Ts={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Pu(s){return s!=null}function i_(s,e={}){var y,E;const t=e.attributeNames??{},r=M=>t[M]??M,o=s.size??s.width??Ts.width,l=s.size??s.height??Ts.height,u=((y=s.aliases)==null?void 0:y.filter(M=>typeof M=="string"&&M.trim()!=="").map(M=>`lucide-${M}`))??[],f=[...s.name?[`lucide-${s.name}`]:[],...u],p=((E=e.className)==null?void 0:E.split(" ").filter(Boolean))??[],m=e.includeDefaultClasses===!1?od(...p):od("lucide",...f,...p);let _=e.strokeWidth??Ts["stroke-width"];if(e.absoluteStrokeWidth){const M=Number(_)*Number(s.size??s.width??Ts.width)/Number(e.size??e.width??Ts.width);Number.isFinite(M)&&(_=M)}return["svg",{...Object.entries(Ts).reduce((M,[C,x])=>(M[r(C)]=x,M),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&Pu(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&Pu(e.width)&&{[r("width")]:e.width},..."height"in e&&Pu(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:_,...m&&{[r("class")]:m},[r("viewBox")]:`0 0 ${o} ${l}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},s.node.map(M=>{const[C,x,v]=M,N=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...x}:x;return v?[C,N,v]:[C,N]})]}function r_(s,e={}){return i_(s,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const s_=s=>{if(s==null||typeof s!="object")return!1;for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&s[e]!=null)return!0;return!1},a_=tt.createContext({}),o_=()=>tt.useContext(a_),l_=tt.forwardRef(({color:s,size:e,width:t,height:r,strokeWidth:o,absoluteStrokeWidth:l,nonScalingStroke:u,className:f="",children:p,iconNode:m=[],icon:_={node:m,aliases:[],size:24},...S},y)=>{const{size:E=24,strokeWidth:M=2,absoluteStrokeWidth:C=!1,nonScalingStroke:x=!1,color:v="currentColor",className:N=""}=o_()??{},F=!!p||s_(S),[L,U,O=[]]=r_(_,{color:s??v,width:t??e??E,height:r??e??E,strokeWidth:o??M,absoluteStrokeWidth:l??C,nonScalingStroke:u??x,className:od(N,f),hasA11yProp:F,attributes:S});return tt.createElement(L,{ref:y,...U},[...O.map(([w,P])=>tt.createElement(w,P)),...Array.isArray(p)?p:[p]])});function mt(s,e=[],t=[]){const r=typeof s=="string"?e_(s,e,t):s,o=tt.forwardRef(({className:l,...u},f)=>tt.createElement(l_,{ref:f,icon:r,className:l,...u}));return r.name&&(o.displayName=n_(r.name)),o}const r0={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};r0.node;const c_=mt(r0),s0={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};s0.node;const u_=mt(s0),a0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};a0.node;const Jd=mt(a0),o0={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};o0.node;const l0=mt(o0),c0={name:"box",size:24,node:[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]};c0.node;const u0=mt(c0),d0={name:"briefcase",size:24,node:[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]};d0.node;const f0=mt(d0),h0={name:"circle-check-big",size:24,node:[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],aliases:["check-circle"]};h0.node;const tm=mt(h0),p0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};p0.node;const ld=mt(p0),m0={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle","circle-alert"]};m0.node;const g0=mt(m0),x0={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",key:"1awbb0"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};x0.node;const d_=mt(x0),v0={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};v0.node;const _0=mt(v0),y0={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};y0.node;const f_=mt(y0),S0={name:"corner-down-left",size:24,node:[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]]};S0.node;const h_=mt(S0),M0={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};M0.node;const p_=mt(M0),E0={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};E0.node;const m_=mt(E0),b0={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};b0.node;const w0=mt(b0),T0={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};T0.node;const g_=mt(T0),A0={name:"hard-drive",size:24,node:[["path",{d:"M10 16h.01",key:"1bzywj"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"18tbho"}],["path",{d:"M21.946 12.013H2.054",key:"zqlbp7"}],["path",{d:"M6 16h.01",key:"1pmjb7"}]]};A0.node;const ef=mt(A0),C0={name:"inbox",size:24,node:[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]};C0.node;const x_=mt(C0),R0={name:"key",size:24,node:[["path",{d:"m2 21 9.6-9.6",key:"9l79m3"}],["path",{d:"m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19",key:"fw8biw"}],["circle",{cx:"15.5",cy:"7.5",r:"5.5",key:"4wxmhb"}]]};R0.node;const N0=mt(R0),P0={name:"lightbulb",size:24,node:[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]};P0.node;const v_=mt(P0),L0={name:"lock-open",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],aliases:["unlock"]};L0.node;const tf=mt(L0),D0={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]};D0.node;const nf=mt(D0),I0={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};I0.node;const rf=mt(I0),U0={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};U0.node;const __=mt(U0),O0={name:"map",size:24,node:[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]};O0.node;const F0=mt(O0),k0={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};k0.node;const sf=mt(k0),B0={name:"newspaper",size:24,node:[["path",{d:"M15 18h-5",key:"95g1m2"}],["path",{d:"M18 14h-8",key:"sponae"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",key:"39pd36"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1",key:"aywv1n"}]]};B0.node;const af=mt(B0),z0={name:"radio",size:24,node:[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};z0.node;const y_=mt(z0),H0={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};H0.node;const of=mt(H0),G0={name:"rotate-cw",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]};G0.node;const S_=mt(G0),V0={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};V0.node;const lf=mt(V0),W0={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};W0.node;const M_=mt(W0),j0={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};j0.node;const X0=mt(j0),$0={name:"shield-exclamation-point",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],aliases:["shield-alert"]};$0.node;const q0=mt($0),Y0={name:"shield",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]};Y0.node;const K0=mt(Y0),Z0={name:"skull",size:24,node:[["path",{d:"m12.5 17-.5-1-.5 1h1z",key:"3me087"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]]};Z0.node;const E_=mt(Z0),Q0={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};Q0.node;const b_=mt(Q0),J0={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};J0.node;const w_=mt(J0),eg={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};eg.node;const tg=mt(eg),ng={name:"terminal",size:24,node:[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]]};ng.node;const cf=mt(ng),ig={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle","triangle-alert"]};ig.node;const Ll=mt(ig),rg={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};rg.node;const sg=mt(rg),ag={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};ag.node;const T_=mt(ag),og={name:"wifi",size:24,node:[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]};og.node;const A_=mt(og),lg={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};lg.node;const uf=mt(lg),cg={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};cg.node;const ug=mt(cg);function nm(){const{mystery:s,navigateTo:e,currentStep:t,difficulty:r}=Jn(),[o,l]=tt.useState(""),[u,f]=tt.useState(!1),[p,m]=tt.useState([]),_=["what happened","blackout",s.engineer.name,s.engineer.location.split(" ")[0],s.daughter,"Project Aether"],S=M=>{lt.playClick();const C=(M||o).trim().toLowerCase();if(!C)return;f(!0);const x=s.searchDatabase.filter(v=>{const N=v.keywords.some(U=>C.includes(U)||U.includes(C)),F=v.title.toLowerCase().includes(C),L=v.snippet.toLowerCase().includes(C);return N||F||L});m(x)},y=M=>{M.key==="Enter"&&S()},E=s.storylineSteps[t-1];return h.jsxs("div",{className:"h-full flex flex-col bg-transparent text-slate-200 overflow-y-auto font-mono",children:[h.jsxs("div",{className:"border-b border-cyber-border bg-[#04070f]/90 px-5 py-2 flex items-center justify-between text-[11px]",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-cyber-cyan",children:[h.jsx(g_,{className:"w-3.5 h-3.5 animate-spin",style:{animationDuration:"8s"}}),h.jsxs("span",{children:["CRAWLER_NODE://PARTITION_",s.seed.slice(-4).toUpperCase()]})]}),h.jsxs("div",{className:"flex items-center space-x-2 text-amber-400",children:[h.jsx(Ll,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:r.label})]})]}),h.jsxs("div",{className:"flex-1 max-w-4xl w-full mx-auto px-5 py-6 flex flex-col justify-start",children:[h.jsxs("div",{className:"text-center my-4",children:[h.jsxs("div",{className:"inline-flex items-center space-x-3 mb-1.5",children:[h.jsxs("span",{className:"text-3xl md:text-4xl font-bold tracking-tight text-white glow-cyan",children:["SEARCH",h.jsx("span",{className:"text-cyber-cyan",children:".NET"})]}),h.jsx("span",{className:"px-2 py-0.5 text-[10px] tracking-widest bg-cyber-cyan/10 border border-cyber-cyan/50 text-cyber-cyan",children:"CACHED_INDEX"})]}),h.jsx("p",{className:"text-xs text-slate-400 max-w-md mx-auto font-sans",children:"Emergency decentralized query engine. Accessing surviving fiber memory banks."})]}),h.jsxs("div",{className:"mb-5 p-4 bg-[#071020]/90 border-l-4 border-l-cyber-cyan border border-cyber-border flex items-start space-x-3",children:[h.jsx(f_,{className:"w-5 h-5 text-cyber-cyan shrink-0 mt-0.5 animate-pulse"}),h.jsxs("div",{className:"flex-1 text-xs",children:[h.jsxs("div",{className:"text-cyber-cyan font-bold tracking-widest uppercase text-[10px] mb-0.5",children:["ACTIVE_OBJECTIVE [PHASE_0",t,"]"]}),h.jsx("div",{className:"text-white font-bold font-sans text-sm",children:E==null?void 0:E.name}),h.jsx("div",{className:"text-slate-300 font-sans text-xs mt-0.5",children:E==null?void 0:E.objective}),h.jsxs("div",{className:"text-amber-300 text-[11px] mt-2",children:["[HINT]: ",E==null?void 0:E.targetHint]})]})]}),h.jsxs("div",{className:"relative mb-5",children:[h.jsxs("div",{className:"flex items-center bg-[#040812] border-2 border-cyber-cyan/60 focus-within:border-cyber-cyan px-4 py-3 transition-all shadow-[0_0_20px_rgba(6,182,212,0.1)]",children:[h.jsx(lf,{className:"w-5 h-5 text-cyber-cyan mr-3 shrink-0"}),h.jsx("input",{type:"text",value:o,onChange:M=>l(M.target.value),onKeyDown:y,placeholder:`QUERY_DB >> 'blackout', '${s.engineer.name}', '${s.daughter}'...`,className:"w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-mono",autoFocus:!0}),o&&h.jsxs("button",{onClick:()=>S(),className:"bg-cyber-cyan hover:bg-cyan-400 text-black px-4 py-1.5 text-xs font-bold transition flex items-center space-x-1.5 shrink-0 ml-2",children:[h.jsx("span",{children:"EXECUTE"}),h.jsx(h_,{className:"w-3 h-3"})]})]}),h.jsxs("div",{className:"flex flex-wrap gap-1.5 mt-3 items-center text-xs",children:[h.jsxs("span",{className:"text-slate-500 text-[11px] flex items-center mr-1",children:[h.jsx(w_,{className:"w-3 h-3 mr-1 text-amber-400"})," TAGS:"]}),_.map(M=>h.jsx("button",{onClick:()=>{l(M),S(M)},className:"px-2.5 py-1 bg-[#081020] hover:bg-cyber-cyan/20 border border-cyber-border hover:border-cyber-cyan text-slate-300 hover:text-cyan-200 transition text-[11px]",children:M},M))]})]}),u&&h.jsxs("div",{className:"mt-2 space-y-3",children:[h.jsxs("div",{className:"flex items-center justify-between pb-2 border-b border-cyber-border text-[11px] text-slate-400",children:[h.jsxs("span",{children:["[",p.length,"] PARTITION MATCHES"]}),h.jsxs("span",{className:"text-slate-500",children:["SEED: ",s.seed]})]}),p.length===0?h.jsxs("div",{className:"p-8 text-center border border-dashed border-cyber-border bg-[#060b16]/80",children:[h.jsx(Ll,{className:"w-8 h-8 text-amber-400 mx-auto mb-2 opacity-80"}),h.jsx("h4",{className:"text-sm text-slate-300 font-bold",children:"NO PERSISTENT LOGS MATCHED"}),h.jsxs("p",{className:"text-xs text-slate-500 mt-1 max-w-sm mx-auto font-sans",children:["Try broader terms like ",h.jsx("code",{className:"text-cyber-cyan",children:"blackout"}),", ",h.jsx("code",{className:"text-cyber-cyan",children:s.engineer.name}),", or ",h.jsx("code",{className:"text-cyber-cyan",children:s.daughter}),"."]})]}):p.map((M,C)=>h.jsxs("div",{onClick:()=>e(M.url),className:"group p-4 bg-[#070e1d]/90 hover:bg-[#0c1830] border border-cyber-border hover:border-cyber-cyan cursor-pointer transition",children:[h.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[h.jsx("span",{className:"text-[10px] tracking-wider text-cyber-cyan px-2 py-0.5 bg-cyber-cyan/10 border border-cyber-cyan/30",children:M.category}),h.jsxs("span",{className:"text-[11px] text-slate-400 group-hover:text-cyber-cyan transition flex items-center",children:[M.url,h.jsx(Jd,{className:"w-3 h-3 ml-1 transition group-hover:translate-x-1"})]})]}),h.jsx("h3",{className:"text-sm font-semibold text-white group-hover:text-cyan-300 transition mb-1 font-sans",children:M.title}),h.jsx("p",{className:"text-xs text-slate-400 leading-relaxed font-sans",children:M.snippet})]},C))]}),!u&&h.jsxs("div",{className:"mt-4 p-5 bg-[#060c18]/90 border border-cyber-border",children:[h.jsxs("h4",{className:"text-xs uppercase tracking-widest text-cyber-cyan font-bold mb-2 flex items-center",children:[h.jsx("span",{className:"w-2 h-2 bg-cyber-cyan mr-2 animate-ping"}),"INVESTIGATION_PROTOCOL"]}),h.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-3 font-sans",children:"Over 94% of the global internet collapsed within 48 minutes. Trace the surviving fragments before the remaining relay shuts down."}),h.jsxs("ol",{className:"text-xs text-slate-400 space-y-1.5 list-decimal list-inside font-sans",children:[h.jsxs("li",{children:["Query ",h.jsx("span",{className:"text-cyan-300 font-mono font-bold",children:'"blackout"'})," to inspect survivor reports on ",h.jsx("strong",{className:"text-white",children:"news.net"}),"."]}),h.jsxs("li",{children:["Locate ",h.jsx("span",{className:"text-cyan-300 font-mono",children:s.engineer.name})," and descramble the corrupted memo on ",s.engineer.location,"."]}),h.jsxs("li",{children:["Check whistleblower leaks on ",h.jsx("strong",{className:"text-white",children:"forum.net"})," (#404) for email & password ciphers."]})]})]})]})]})}function C_(){var x;const{mystery:s,currentUrl:e,navigateTo:t,addClue:r,discoveredClues:o,difficulty:l}=Jn(),u=(x=e.split("news.net/")[1])==null?void 0:x.split("?")[0],f=s.newsArticles.find(v=>v.id===u)||s.newsArticles[0],[p,m]=tt.useState(f),[_,S]=tt.useState(!1),[y,E]=tt.useState(!1),M=v=>{lt.playClick(),m(v),t(v.url),v.cluesEarned.forEach(N=>{r(N)})},C=()=>{lt.playGlitch(),E(!0),setTimeout(()=>{lt.playAccessGranted(),S(!0),E(!1),r({id:"clue_thorne_email",category:"Credentials",label:s.targetEmail,description:`Recovered from ${s.engineer.location} optical buffer frequency descrambler.`})},1200)};return h.jsxs("div",{className:"h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono",children:[h.jsxs("div",{className:"w-full md:w-80 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0",children:[h.jsxs("div",{className:"p-3.5 border-b border-cyber-border flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(af,{className:"w-4 h-4 text-cyber-cyan"}),h.jsxs("span",{className:"font-bold text-white tracking-wider text-xs",children:["NEWS",h.jsx("span",{className:"text-cyber-cyan",children:".NET"})]})]}),h.jsx("span",{className:"px-2 py-0.5 text-[9px] bg-red-950 border border-red-500/60 text-red-400 animate-pulse",children:"WIRE_FEED"})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-2.5 space-y-2",children:s.newsArticles.map(v=>{const N=p.id===v.id,F=v.cluesEarned.every(L=>o.some(U=>U.id===L.id));return h.jsxs("div",{onClick:()=>M(v),className:`p-3 border cursor-pointer transition ${N?"bg-[#0c1830] border-cyber-cyan":"bg-[#060b16] border-cyber-border/70 hover:border-slate-500"}`,children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 mb-1",children:[h.jsx("span",{className:"text-cyber-cyan font-bold",children:v.author}),F&&v.cluesEarned.length>0&&h.jsxs("span",{className:"text-emerald-400 flex items-center",children:[h.jsx(ld,{className:"w-3 h-3 mr-0.5"})," LOGGED"]})]}),h.jsx("h4",{className:"text-xs font-semibold text-white line-clamp-2 mb-1.5 font-sans",children:v.title}),h.jsxs("div",{className:"flex items-center text-[10px] text-slate-500",children:[h.jsx(_0,{className:"w-3 h-3 mr-1"}),h.jsx("span",{children:v.timestamp})]})]},v.id)})})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-6 md:p-10 flex flex-col items-center",children:h.jsxs("div",{className:"max-w-3xl w-full",children:[h.jsxs("div",{className:"border-b border-cyber-border pb-5 mb-6",children:[h.jsx("div",{className:"flex flex-wrap items-center gap-1.5 mb-3",children:p.tags.map(v=>h.jsxs("span",{className:"px-2 py-0.5 text-[10px] bg-[#0a1324] text-cyan-300 border border-cyber-border",children:["#",v]},v))}),h.jsx("h1",{className:"text-xl md:text-2xl font-bold font-sans text-white mb-3 leading-snug",children:p.title}),h.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400",children:[h.jsxs("span",{className:"flex items-center text-cyber-cyan",children:[h.jsx(q0,{className:"w-3.5 h-3.5 mr-1 text-amber-400"}),"BYLINE: ",p.author]}),h.jsx("span",{children:p.timestamp})]})]}),h.jsx("div",{className:"space-y-4 text-slate-300 leading-relaxed text-xs md:text-sm",children:p.content.map((v,N)=>v.includes("[DATA CORRUPTED")&&p.hasCorruptedBlock?h.jsxs("div",{className:"my-4 p-4 bg-[#120d16] border-2 border-red-500/60",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-red-400 font-bold text-xs mb-2",children:[h.jsx(p_,{className:"w-4 h-4 animate-spin"}),h.jsxs("span",{children:["CORRUPTED OPTICAL BUFFER (",l.id.toUpperCase(),")"]})]}),_?h.jsx("div",{className:"p-3 bg-emerald-950/60 border border-emerald-500 text-emerald-200 text-xs leading-relaxed",children:p.corruptedDecrypted}):h.jsxs("div",{children:[h.jsxs("div",{className:"p-3 bg-black/70 border border-red-500/30 text-[11px] font-mono text-red-300/80 mb-3 tracking-widest break-all",children:[p.corruptedCipher," ... [CARRIER PARITY ERROR]"]}),h.jsxs("button",{onClick:C,disabled:y,className:"px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition flex items-center space-x-2",children:[h.jsx(tf,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:y?"DESCRAMBLING FREQUENCY...":"ACTIVATE DESCRAMBLER"})]})]})]},N):h.jsx("p",{className:"bg-[#081020]/70 p-3.5 border border-cyber-border/50 font-sans leading-relaxed",children:v},N))}),p.cluesEarned.length>0&&h.jsxs("div",{className:"mt-8 p-4 bg-[#081224] border border-cyber-cyan/50",children:[h.jsxs("h4",{className:"text-xs text-cyber-cyan font-bold tracking-wider mb-2 flex items-center",children:[h.jsx(ld,{className:"w-4 h-4 mr-1.5 text-cyber-cyan"}),"EXTRACTED_EVIDENCE"]}),h.jsx("div",{className:"space-y-2",children:p.cluesEarned.map(v=>h.jsxs("div",{className:"flex items-start justify-between bg-[#040812] p-2.5 border border-cyber-border text-xs",children:[h.jsxs("div",{children:[h.jsxs("span",{className:"text-cyan-300 font-bold mr-2",children:["[",v.category,"]"]}),h.jsx("span",{className:"text-white font-semibold",children:v.label}),h.jsx("p",{className:"text-slate-400 text-[11px] mt-0.5 font-sans",children:v.description})]}),h.jsx("button",{onClick:()=>r(v),className:"px-2.5 py-1 bg-cyber-cyan/20 hover:bg-cyber-cyan text-cyber-cyan hover:text-black font-bold text-[10px] transition",children:"LOGGED"})]},v.id))})]})]})})]})}function R_(){const{mystery:s,navigateTo:e,addClue:t}=Jn(),[r,o]=tt.useState(s.forumThreads[0].id),l=s.forumThreads.find(f=>f.id===r)||s.forumThreads[0],u=f=>{var p;lt.playClick(),o(f.id),e(f.url),(p=f.cluesEarned)==null||p.forEach(m=>t(m))};return h.jsxs("div",{className:"h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono",children:[h.jsxs("div",{className:"w-full md:w-72 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0",children:[h.jsxs("div",{className:"p-3.5 border-b border-cyber-border flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(sf,{className:"w-4 h-4 text-cyber-cyan"}),h.jsxs("span",{className:"font-bold text-white text-xs",children:["FORUM",h.jsx("span",{className:"text-cyber-cyan",children:".NET"})]})]}),h.jsxs("span",{className:"text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-500/50 px-2 py-0.5 flex items-center",children:[h.jsx("span",{className:"w-1.5 h-1.5 bg-emerald-400 mr-1 animate-pulse"}),"1_USER"]})]}),h.jsxs("div",{className:"p-3 border-b border-cyber-border/40 text-[10px] text-slate-400 flex items-center justify-between",children:[h.jsxs("span",{children:["THREADS (",s.forumThreads.length,")"]}),h.jsx("span",{className:"text-red-400",children:"P2P_MESH"})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-2.5 space-y-2",children:s.forumThreads.map(f=>{const p=f.id===r;return h.jsxs("div",{onClick:()=>u(f),className:`p-3 border cursor-pointer transition ${p?"bg-[#0c1830] border-cyber-cyan":"bg-[#060b16] border-cyber-border/70 hover:border-slate-500"}`,children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] text-cyber-cyan mb-1",children:[h.jsxs("span",{children:["#",f.id," // ",f.category]}),h.jsx("span",{className:"text-slate-500",children:f.posts.length})]}),h.jsx("h4",{className:"text-xs font-semibold text-white leading-snug line-clamp-2 font-sans",children:f.title})]},f.id)})})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center",children:h.jsxs("div",{className:"max-w-3xl w-full",children:[h.jsxs("div",{className:"bg-[#081020] border border-cyber-border p-4 md:p-6 mb-5",children:[h.jsxs("div",{className:"flex items-center justify-between text-xs mb-2",children:[h.jsxs("span",{className:"text-cyber-cyan font-bold",children:["THREAD #",l.id," // ",l.category]}),h.jsxs("span",{className:"text-amber-400 text-[11px] flex items-center",children:[h.jsx(g0,{className:"w-3.5 h-3.5 mr-1"})," EPHEMERAL_STREAM"]})]}),h.jsx("h1",{className:"text-lg md:text-xl font-bold font-sans text-white mb-2",children:l.title}),h.jsx("p",{className:"text-xs text-slate-400 font-sans",children:"Host node responding from localized sub-mesh. External routing tables blackholed."})]}),h.jsx("div",{className:"space-y-3",children:l.posts.map(f=>h.jsxs("div",{className:"bg-[#070e1d]/90 border border-cyber-border/80 hover:border-cyber-cyan/50 p-4 transition",children:[h.jsxs("div",{className:"flex items-center justify-between pb-2.5 border-b border-cyber-border/50 mb-3 text-xs",children:[h.jsxs("div",{className:"flex items-center space-x-2.5",children:[h.jsx("div",{className:"w-7 h-7 bg-[#0c1830] border border-cyber-cyan/50 flex items-center justify-center font-bold text-xs text-cyber-cyan",children:f.avatar}),h.jsxs("div",{children:[h.jsx("span",{className:"font-bold text-white mr-2",children:f.author}),h.jsx("span",{className:"px-1.5 py-0.5 text-[9px] bg-cyber-cyan/10 text-cyan-300 border border-cyber-cyan/30",children:f.badge})]})]}),h.jsx("span",{className:"text-slate-500 text-[11px]",children:f.timestamp})]}),h.jsx("div",{className:"text-xs md:text-sm text-slate-300 leading-relaxed font-mono",children:f.body})]},f.id))}),l.cluesEarned&&l.cluesEarned.length>0&&h.jsxs("div",{className:"mt-6 p-4 bg-[#081428] border border-cyber-cyan/60",children:[h.jsx("div",{className:"flex items-center justify-between mb-2",children:h.jsxs("h4",{className:"text-xs text-cyber-cyan font-bold tracking-wider flex items-center",children:[h.jsx(cf,{className:"w-4 h-4 mr-1.5 text-cyber-cyan"}),"WHISTLEBLOWER_TELEMETRY"]})}),l.cluesEarned.map(f=>h.jsxs("div",{className:"flex items-center justify-between bg-[#040812] p-3 border border-cyber-border text-xs",children:[h.jsxs("div",{children:[h.jsxs("span",{className:"text-emerald-400 font-bold mr-2",children:["[",f.category,"]"]}),h.jsx("span",{className:"text-white",children:f.label}),h.jsx("p",{className:"text-slate-400 text-[11px] mt-0.5 font-sans",children:f.description})]}),h.jsx("button",{onClick:()=>t(f),className:"px-3 py-1 bg-cyber-cyan text-black font-bold text-[11px] hover:bg-cyan-300 transition",children:"LOG CLUE"})]},f.id))]})]})})]})}function N_(){const{mystery:s,difficulty:e,mailLoggedIn:t,setMailLoggedIn:r,addClue:o,showToast:l}=Jn(),[u,f]=tt.useState(""),[p,m]=tt.useState(""),[_,S]=tt.useState(""),[y,E]=tt.useState("sent"),[M,C]=tt.useState(s.webmail.folders.sent[0]),x=async N=>{N==null||N.preventDefault(),S("");const F=u.trim().toLowerCase()===s.targetEmail.toLowerCase(),L=p.trim().toLowerCase()===s.targetPassword.toLowerCase();try{const O=await(await fetch("/api/verify-clue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"mail-login",seed:s.seed,difficulty:e.id,payload:{email:u,password:p}})})).json();if(O.success||F&&L){lt.playAccessGranted(),r(!0),s.webmail.cluesEarnedOnLogin.forEach(w=>o(w)),l(`AUTHENTICATION GRANTED: ${s.engineer.name} webmail decrypted.`);return}else lt.playAccessDenied(),S(O.message||"Invalid credentials.")}catch{F&&L?(lt.playAccessGranted(),r(!0),s.webmail.cluesEarnedOnLogin.forEach(O=>o(O)),l(`AUTHENTICATION GRANTED: ${s.engineer.name} webmail decrypted.`)):(lt.playAccessDenied(),S("ACCESS DENIED: Username or Password incorrect. Check forum & news archives."))}};if(!t)return h.jsx("div",{className:"h-full flex items-center justify-center bg-transparent p-6 text-slate-200 font-mono",children:h.jsxs("div",{className:"max-w-md w-full bg-[#060b16] border-2 border-cyber-cyan/50 p-7 shadow-2xl relative",children:[h.jsx("div",{className:"h-1 w-full hazard-stripes mb-5"}),h.jsxs("div",{className:"text-center mb-6",children:[h.jsx("div",{className:"w-12 h-12 bg-cyber-cyan/10 border border-cyber-cyan/60 flex items-center justify-center mx-auto mb-3 text-cyber-cyan",children:h.jsx(nf,{className:"w-6 h-6"})}),h.jsx("h2",{className:"text-lg font-bold text-white tracking-widest uppercase",children:"AETHER_WEBMAIL_GATEWAY"}),h.jsx("p",{className:"text-xs text-slate-400 mt-1 font-sans",children:"Surviving intranet node. 2FA bypassed under Directive Zero override."})]}),h.jsxs("form",{onSubmit:x,autoComplete:"off",className:"space-y-4",children:[h.jsxs("div",{children:[h.jsx("label",{className:"block text-[11px] text-cyber-cyan mb-1",children:"CORPORATE_USER_ADDRESS"}),h.jsx("input",{type:"text",name:"aether_user",autoComplete:"off",value:u,onChange:N=>f(N.target.value),placeholder:"user@aether.net",className:"w-full bg-[#03060c] border border-cyber-border focus:border-cyber-cyan px-3.5 py-2.5 text-xs text-white focus:outline-none"})]}),h.jsxs("div",{children:[h.jsx("label",{className:"block text-[11px] text-cyber-cyan mb-1",children:"ACCESS_CIPHER // PASSWORD"}),h.jsx("input",{type:"password",name:"aether_cipher",autoComplete:"new-password",value:p,onChange:N=>m(N.target.value),placeholder:"••••••••••••",className:"w-full bg-[#03060c] border border-cyber-border focus:border-cyber-cyan px-3.5 py-2.5 text-xs text-white focus:outline-none"})]}),_&&h.jsxs("div",{className:"p-3 bg-red-950/70 border border-red-500 text-xs text-red-300 flex items-center space-x-2",children:[h.jsx(Ll,{className:"w-4 h-4 text-red-400 shrink-0"}),h.jsx("span",{children:_})]}),h.jsxs("button",{type:"submit",className:"w-full bg-cyber-cyan hover:bg-cyan-400 text-black font-bold py-2.5 text-xs transition tracking-widest flex items-center justify-center space-x-2",children:[h.jsx(tf,{className:"w-4 h-4"}),h.jsx("span",{children:"AUTHENTICATE_SESSION"})]})]}),h.jsx("div",{className:"mt-5 pt-4 border-t border-cyber-border text-center",children:h.jsxs("p",{className:"text-[11px] text-slate-400 font-sans",children:["Hint: Find the email address on ",h.jsx("span",{className:"text-cyber-cyan",children:"forum.net"})," & password mnemonic in ",h.jsx("span",{className:"text-cyber-cyan",children:"news.net"})," archives."]})})]})});const v=s.webmail.folders[y]||[];return h.jsxs("div",{className:"h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono",children:[h.jsxs("div",{className:"w-full md:w-56 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0",children:[h.jsxs("div",{className:"p-3.5 border-b border-cyber-border flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(rf,{className:"w-4 h-4 text-cyber-cyan"}),h.jsx("span",{className:"font-bold text-white text-xs",children:"MAIL.NET"})]}),h.jsx("span",{className:"px-1.5 py-0.5 text-[9px] bg-emerald-950 border border-emerald-500/50 text-emerald-400",children:"AUTH_OK"})]}),h.jsxs("div",{className:"p-3 text-[11px] text-slate-400 border-b border-cyber-border/50",children:["USER: ",h.jsx("span",{className:"text-cyber-cyan font-bold block truncate",children:s.targetEmail})]}),h.jsxs("div",{className:"p-2 space-y-1",children:[h.jsxs("button",{onClick:()=>{lt.playClick(),E("inbox"),C(s.webmail.folders.inbox[0])},className:`w-full flex items-center justify-between px-3 py-2 text-xs transition border ${y==="inbox"?"bg-[#0c1830] text-cyber-cyan border-cyber-cyan":"text-slate-400 border-transparent hover:bg-[#081020]"}`,children:[h.jsxs("span",{className:"flex items-center",children:[h.jsx(x_,{className:"w-3.5 h-3.5 mr-2"})," INBOX"]}),h.jsx("span",{className:"text-[10px] bg-red-950 border border-red-500/40 px-1.5 text-red-300",children:"2"})]}),h.jsxs("button",{onClick:()=>{lt.playClick(),E("sent"),C(s.webmail.folders.sent[0])},className:`w-full flex items-center justify-between px-3 py-2 text-xs transition border ${y==="sent"?"bg-[#0c1830] text-cyber-cyan border-cyber-cyan":"text-slate-400 border-transparent hover:bg-[#081020]"}`,children:[h.jsxs("span",{className:"flex items-center",children:[h.jsx(M_,{className:"w-3.5 h-3.5 mr-2"})," SENT"]}),h.jsx("span",{className:"text-[10px] bg-cyan-950 border border-cyan-500/40 px-1.5 text-cyan-300",children:"1"})]}),h.jsxs("button",{onClick:()=>{lt.playClick(),E("drafts"),C(s.webmail.folders.drafts[0])},className:`w-full flex items-center justify-between px-3 py-2 text-xs transition border ${y==="drafts"?"bg-[#0c1830] text-cyber-cyan border-cyber-cyan":"text-slate-400 border-transparent hover:bg-[#081020]"}`,children:[h.jsxs("span",{className:"flex items-center",children:[h.jsx(w0,{className:"w-3.5 h-3.5 mr-2"})," DRAFTS"]}),h.jsx("span",{className:"text-[10px] text-slate-500",children:"1"})]})]})]}),h.jsxs("div",{className:"w-full md:w-80 border-r border-cyber-border bg-[#060b16]/90 flex flex-col shrink-0",children:[h.jsxs("div",{className:"p-3 border-b border-cyber-border text-[11px] text-slate-400 uppercase tracking-wider",children:["DIR://",y," (",v.length,")"]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-2",children:v.map(N=>{const F=(M==null?void 0:M.id)===N.id;return h.jsxs("div",{onClick:()=>{lt.playClick(),C(N)},className:`p-3 border cursor-pointer transition ${F?"bg-[#0c1830] border-cyber-cyan":"bg-[#040812] border-cyber-border/70 hover:border-slate-500"}`,children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 mb-1",children:[h.jsx("span",{className:"text-cyber-cyan truncate max-w-[140px] font-bold",children:N.from||N.to}),h.jsx("span",{children:N.date})]}),h.jsx("h4",{className:"text-xs font-semibold text-white truncate mb-1 font-sans",children:N.subject}),h.jsxs("p",{className:"text-[11px] text-slate-400 line-clamp-1",children:[N.body.slice(0,80),"..."]})]},N.id)})})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-6 md:p-8 flex flex-col",children:M?h.jsx("div",{className:"max-w-3xl w-full mx-auto space-y-5",children:h.jsxs("div",{className:"bg-[#081020] border border-cyber-border p-5",children:[h.jsx("h2",{className:"text-lg font-bold text-white mb-3 font-sans",children:M.subject}),h.jsxs("div",{className:"grid grid-cols-2 gap-2 text-xs text-slate-400 border-t border-b border-cyber-border/60 py-3 mb-4",children:[h.jsxs("div",{children:[h.jsx("span",{className:"text-slate-500",children:"FROM: "}),h.jsx("span",{className:"text-white",children:M.from||s.targetEmail})]}),h.jsxs("div",{children:[h.jsx("span",{className:"text-slate-500",children:"TO: "}),h.jsx("span",{className:"text-white",children:M.to||s.targetEmail})]}),h.jsxs("div",{children:[h.jsx("span",{className:"text-slate-500",children:"DATE: "}),h.jsx("span",{className:"text-white",children:M.date})]}),h.jsxs("div",{children:[h.jsx("span",{className:"text-slate-500",children:"SECURITY: "}),h.jsx("span",{className:"text-amber-400",children:"UNENCRYPTED_DISPATCH"})]})]}),h.jsx("div",{className:"text-xs md:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed bg-[#040812] p-4 border border-cyber-border/60 font-mono",children:M.body}),M.id==="mail-3"&&h.jsxs("div",{className:"mt-5 p-4 bg-[#0a182e] border border-cyber-cyan/60",children:[h.jsxs("h4",{className:"text-xs text-cyber-cyan font-bold tracking-wider mb-2 flex items-center",children:[h.jsx(N0,{className:"w-4 h-4 mr-2 text-cyber-cyan"}),"CRITICAL_DISCOVERY: COORDINATES & DRIVE_KEY"]}),h.jsxs("p",{className:"text-xs text-slate-300 mb-3 font-sans",children:["Discovered cold vault coordinates (",h.jsx("span",{className:"text-amber-400 font-bold",children:s.vault.coords}),") and master key (",h.jsx("span",{className:"text-cyan-300 font-bold",children:s.passphrase}),")."]}),h.jsx("button",{onClick:()=>{o(s.webmail.cluesEarnedOnLogin[0]),o(s.webmail.cluesEarnedOnLogin[1])},className:"px-3 py-1.5 bg-cyber-cyan hover:bg-cyan-400 text-black text-xs font-bold transition",children:"LOG CLUES TO LOCKER"})]})]})}):h.jsx("div",{className:"flex-1 flex items-center justify-center text-slate-500 text-xs",children:"SELECT_MESSAGE"})})]})}function P_(){const{mystery:s,difficulty:e,mapNodeUnlocked:t,setMapNodeUnlocked:r,addClue:o,showToast:l}=Jn(),[u,f]=tt.useState(""),[p,m]=tt.useState(s.mapData.nodes[0]),[_,S]=tt.useState(null),y=async M=>{M==null||M.preventDefault(),S(null),lt.playClick();const C=u.replace(/\s+/g,"").toLowerCase(),x=s.vault.coords.replace(/\s+/g,"").toLowerCase();try{const N=await(await fetch("/api/verify-clue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"maps-coords",seed:s.seed,difficulty:e.id,payload:{coords:u}})})).json();if(N.success||C.includes(x)){lt.playAccessGranted(),r(!0),o(s.mapData.clueEarnedOnDiscover);const F=s.mapData.nodes.find(L=>L.id==="vault-node");m(F),S({success:!0,text:N.success?N.message:`Satellite lock acquired: ${s.vault.name} synchronized.`}),l(`SATELLITE LOCK: ${s.vault.name} acquired!`);return}else lt.playAccessDenied(),S({success:!1,text:N.message})}catch{if(C.includes(x)){lt.playAccessGranted(),r(!0),o(s.mapData.clueEarnedOnDiscover);const N=s.mapData.nodes.find(F=>F.id==="vault-node");m(N),S({success:!0,text:`Satellite lock acquired: ${s.vault.name} synchronized.`}),l(`SATELLITE LOCK: ${s.vault.name} acquired!`)}else lt.playAccessDenied(),S({success:!1,text:"No active carrier wave or relay found at these coordinates."})}},E=s.mapData.nodes.filter(M=>!M.secret||t);return h.jsxs("div",{className:"h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono",children:[h.jsxs("div",{className:"w-full md:w-80 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0",children:[h.jsxs("div",{className:"p-3.5 border-b border-cyber-border flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(y_,{className:"w-4 h-4 text-cyber-cyan animate-pulse"}),h.jsxs("span",{className:"font-bold text-white text-xs",children:["MAPS",h.jsx("span",{className:"text-cyber-cyan",children:".NET"})]})]}),h.jsx("span",{className:"px-2 py-0.5 text-[9px] bg-amber-950/70 border border-amber-500/50 text-amber-300",children:"RADAR_ACTIVE"})]}),h.jsxs("div",{className:"p-3.5 border-b border-cyber-border bg-[#070d1c]",children:[h.jsxs("label",{className:"block text-[10px] text-cyber-cyan mb-1.5 flex items-center font-bold",children:[h.jsx(m_,{className:"w-3.5 h-3.5 mr-1"}),"TRIANGULATE_COORDINATES"]}),h.jsxs("form",{onSubmit:y,className:"space-y-2",children:[h.jsxs("div",{className:"flex space-x-1",children:[h.jsx("input",{type:"text",value:u,onChange:M=>f(M.target.value),placeholder:`e.g. ${s.vault.coords}`,className:"flex-1 bg-[#03060c] border border-cyber-border focus:border-cyber-cyan px-2.5 py-1.5 text-xs text-white focus:outline-none"}),h.jsx("button",{type:"submit",className:"bg-cyber-cyan hover:bg-cyan-400 text-black px-3 py-1.5 text-xs font-bold transition shrink-0",children:"LOCK"})]}),_&&h.jsx("p",{className:`text-[10px] mt-1 ${_.success?"text-emerald-400":"text-red-400"}`,children:_.text}),e.allowQuickFill&&h.jsxs("button",{type:"button",onClick:()=>f(s.vault.coords),className:"text-[10px] text-slate-400 hover:text-cyber-cyan underline block mt-1",children:["[PASTE_COORDS: ",s.vault.coords,"]"]})]})]}),h.jsxs("div",{className:"flex-1 overflow-y-auto p-2 space-y-1.5",children:[h.jsxs("div",{className:"text-[10px] text-slate-500 px-2 py-1 uppercase",children:["BACKBONE_NODES (",E.length,")"]}),E.map(M=>{const C=(p==null?void 0:p.id)===M.id,x=M.id==="vault-node";return h.jsxs("div",{onClick:()=>{lt.playClick(),m(M)},className:`p-2.5 border cursor-pointer transition ${C?x?"bg-[#0b201c] border-emerald-400 text-emerald-200":"bg-[#0c1830] border-cyber-cyan text-white":"bg-[#060b16] border-cyber-border/70 hover:border-slate-500 text-slate-300"}`,children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] mb-1",children:[h.jsx("span",{className:x?"text-emerald-400 font-bold":"text-cyber-cyan",children:M.region}),h.jsx("span",{className:`px-1 text-[9px] border ${M.status.includes("STANDBY")?"bg-emerald-950 border-emerald-500/40 text-emerald-300":"bg-red-950 border-red-500/40 text-red-400"}`,children:M.status})]}),h.jsx("div",{className:"text-xs font-bold leading-tight mb-1 font-sans",children:M.name}),h.jsxs("div",{className:"text-[10px] text-slate-500 flex items-center justify-between",children:[h.jsx("span",{children:M.coords}),h.jsxs("span",{children:["PING: ",M.ping]})]})]},M.id)})]})]}),h.jsxs("div",{className:"flex-1 flex flex-col p-5 bg-[#03060d]/90 relative overflow-hidden",children:[h.jsxs("div",{className:"flex items-center justify-between z-10 mb-3 bg-[#060c18] p-2.5 border border-cyber-border",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-xs",children:[h.jsx("span",{className:"text-slate-400",children:"DOWNLINK:"}),h.jsxs("span",{className:"text-emerald-400 font-bold flex items-center",children:[h.jsx(ug,{className:"w-3.5 h-3.5 mr-1"})," ORBITAL_MESH_ACTIVE"]})]}),h.jsxs("div",{className:"text-[11px] text-slate-400",children:["RES: ",e.id.toUpperCase()]})]}),h.jsxs("div",{className:"flex-1 relative border border-cyber-border bg-[#040914] overflow-hidden flex items-center justify-center",children:[h.jsx("div",{className:"absolute inset-0 tactical-grid"}),h.jsxs("svg",{className:"w-full h-full max-h-[500px] select-none",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[h.jsx("path",{d:"M15,25 Q25,20 35,30 Q40,45 35,65 Q30,80 32,85 M45,20 Q55,20 60,35 Q65,55 58,75 M70,25 Q85,25 90,40 Q92,60 85,80",fill:"none",stroke:"#1b2842",strokeWidth:"1.5",strokeDasharray:"2,2"}),h.jsx("line",{x1:"26",y1:"38",x2:"48",y2:"35",stroke:"#ef4444",strokeWidth:"0.5",strokeDasharray:"1,2",opacity:"0.6"}),h.jsx("line",{x1:"48",y1:"35",x2:"78",y2:"42",stroke:"#ef4444",strokeWidth:"0.5",strokeDasharray:"1,2",opacity:"0.6"}),h.jsx("line",{x1:"33",y1:"72",x2:"26",y2:"38",stroke:"#ef4444",strokeWidth:"0.5",strokeDasharray:"1,2",opacity:"0.6"}),t&&h.jsx("line",{x1:"48",y1:"35",x2:s.vault.x,y2:s.vault.y,stroke:"#10b981",strokeWidth:"1",strokeDasharray:"1,1",className:"animate-pulse"}),E.map(M=>{const C=(p==null?void 0:p.id)===M.id,x=M.id==="vault-node";return h.jsxs("g",{onClick:()=>{lt.playClick(),m(M)},className:"cursor-pointer",children:[C&&h.jsx("circle",{cx:M.x,cy:M.y,r:"4",fill:"none",stroke:x?"#10b981":"#06b6d4",strokeWidth:"0.5",className:"animate-ping"}),h.jsx("circle",{cx:M.x,cy:M.y,r:C?"2.5":"1.8",fill:x?"#10b981":M.status.includes("STANDBY")?"#06b6d4":"#ef4444",stroke:"#0B0F19",strokeWidth:"0.6"}),h.jsx("text",{x:M.x+2.5,y:M.y+1,fill:C?"#ffffff":"#94a3b8",fontSize:"2.5",fontFamily:"monospace",className:"font-bold",children:M.name.split("(")[0].trim()})]},M.id)})]})]}),p&&h.jsxs("div",{className:"mt-3 p-4 bg-[#070d1c] border border-cyber-border",children:[h.jsxs("div",{className:"flex items-center justify-between mb-2",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(__,{className:"w-4 h-4 text-cyber-cyan"}),h.jsx("h3",{className:"text-sm font-bold text-white font-sans",children:p.name})]}),h.jsx("span",{className:`px-2 py-0.5 text-[10px] font-bold border ${p.id==="vault-node"?"bg-emerald-950 text-emerald-300 border-emerald-500/50":"bg-red-950 text-red-300 border-red-500/50"}`,children:p.status})]}),h.jsx("p",{className:"text-xs text-slate-300 mb-2 font-sans",children:p.notes}),h.jsxs("div",{className:"grid grid-cols-3 gap-2 text-[10px] text-slate-400 border-t border-cyber-border/50 pt-2",children:[h.jsxs("div",{children:["COORDS: ",h.jsx("span",{className:"text-white",children:p.coords})]}),h.jsxs("div",{children:["REGION: ",h.jsx("span",{className:"text-white",children:p.region})]}),h.jsxs("div",{children:["PING: ",h.jsx("span",{className:"text-white",children:p.ping})]})]}),p.id==="vault-node"&&h.jsxs("div",{className:"mt-3 p-2.5 bg-emerald-950/60 border border-emerald-500/60 flex items-center justify-between",children:[h.jsxs("div",{children:[h.jsx("span",{className:"text-emerald-400 font-bold text-xs block",children:"MASTER_DOSSIER_KEY:"}),h.jsx("span",{className:"text-white text-xs font-bold",children:s.dossierKey})]}),h.jsx("button",{onClick:()=>o(s.mapData.clueEarnedOnDiscover),className:"px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition",children:"SAVE CLUE"})]})]})]})]})}function L_(){const{mystery:s,difficulty:e,driveUnlocked:t,setDriveUnlocked:r,setIsVictoryModalOpen:o,setIsCaseSolved:l,showToast:u}=Jn(),[f,p]=tt.useState(""),[m,_]=tt.useState(""),[S,y]=tt.useState(s.driveData.files[0]),[E,M]=tt.useState(null),[C,x]=tt.useState(null),v=async L=>{L==null||L.preventDefault(),_("");const U=f.trim().toUpperCase()===s.passphrase;try{const w=await(await fetch("/api/verify-clue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"drive-unlock",seed:s.seed,difficulty:e.id,payload:{passphrase:f}})})).json();if(w.success||U){lt.playAccessGranted(),r(!0),u("VAULT DECRYPTED: Cold Storage archive unlocked.");return}else lt.playAccessDenied(),_(w.message||"Invalid passphrase.")}catch{U?(lt.playAccessGranted(),r(!0),u("VAULT DECRYPTED: Cold Storage archive unlocked.")):(lt.playAccessDenied(),_("ACCESS FORBIDDEN: Passphrase incorrect. Reference architect's urgent sent mail."))}},N=()=>{lt.playClick(),p(s.passphrase)},F=async()=>{if(E){lt.playClick();try{const U=await(await fetch("/api/verify-clue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"submit-hypothesis",seed:s.seed,difficulty:e.id,payload:{hypothesisId:E}})})).json();x(U),U.isVictory?(l(!0),o(!0)):lt.playAccessDenied()}catch{const U=s.hypotheses.find(O=>O.id===E);x({success:U.correct,isVictory:U.correct,feedback:U.feedback}),U.correct?(l(!0),o(!0)):lt.playAccessDenied()}}};return t?h.jsxs("div",{className:"h-full flex flex-col md:flex-row bg-transparent text-slate-200 overflow-hidden font-mono",children:[h.jsxs("div",{className:"w-full md:w-80 border-r border-cyber-border bg-[#040812]/90 flex flex-col shrink-0",children:[h.jsxs("div",{className:"p-3.5 border-b border-cyber-border flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(ef,{className:"w-4 h-4 text-cyber-cyan"}),h.jsxs("span",{className:"font-bold text-white text-xs",children:["DRIVE",h.jsx("span",{className:"text-cyber-cyan",children:".NET"})]})]}),h.jsx("span",{className:"px-2 py-0.5 text-[9px] bg-emerald-950 border border-emerald-500/50 text-emerald-400",children:"UNLOCKED"})]}),h.jsxs("div",{className:"p-3 text-[11px] text-slate-400 border-b border-cyber-border/50",children:["MOUNT: ",h.jsx("span",{className:"text-cyber-cyan font-bold",children:"/quarantine/archive"})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-2.5 space-y-2",children:s.driveData.files.map(L=>{const U=(S==null?void 0:S.id)===L.id,O=L.id===s.dossierKey;return h.jsxs("div",{onClick:()=>{lt.playClick(),y(L)},className:`p-3 border cursor-pointer transition ${U?O?"bg-[#1a180d] border-amber-400":"bg-[#0c1830] border-cyber-cyan":"bg-[#060b16] border-cyber-border/70 hover:border-slate-500"}`,children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 mb-1",children:[h.jsxs("span",{className:"flex items-center",children:[L.type==="dossier"?h.jsx(N0,{className:"w-3.5 h-3.5 mr-1 text-amber-400"}):h.jsx(w0,{className:"w-3.5 h-3.5 mr-1 text-cyber-cyan"}),L.type.toUpperCase()]}),h.jsx("span",{children:L.size})]}),h.jsx("div",{className:`text-xs font-bold truncate ${O?"text-amber-300":"text-white"}`,children:L.name}),h.jsx("div",{className:"text-[10px] text-slate-500 mt-1",children:L.date})]},L.id)})})]}),h.jsx("div",{className:"flex-1 overflow-y-auto p-6 md:p-8 flex flex-col",children:h.jsxs("div",{className:"max-w-4xl w-full mx-auto space-y-6",children:[h.jsxs("div",{className:"bg-[#081020] border border-cyber-border p-5",children:[h.jsxs("div",{className:"flex items-center justify-between mb-3 border-b border-cyber-border/60 pb-3",children:[h.jsxs("div",{children:[h.jsxs("span",{className:"text-[10px] text-cyber-cyan uppercase tracking-wider block",children:["FILE_INSPECTOR // ",S.type]}),h.jsx("h2",{className:"text-base font-bold text-white font-sans",children:S.id===s.dossierKey?S.decryptedName:S.name})]}),h.jsx("span",{className:"text-xs text-slate-400",children:S.size})]}),h.jsx("div",{className:"bg-[#040812] border border-cyber-border/60 p-4 text-xs md:text-sm text-slate-300 whitespace-pre-wrap leading-relaxed",children:S.content})]}),S.id===s.dossierKey&&h.jsxs("div",{className:"bg-[#0a1326] border-2 border-amber-500/70 p-6 relative",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[h.jsx(q0,{className:"w-5 h-5 animate-pulse"}),h.jsx("h3",{className:"text-sm font-bold tracking-wider",children:"FINAL_VERDICT: SELECT VERIFIED HYPOTHESIS"})]}),h.jsx("p",{className:"text-xs text-slate-300 mb-4 font-sans",children:"Before the dying network cuts out permanently, select the verified truth to broadcast across the global historical archive."}),h.jsx("div",{className:"space-y-2.5 mb-5",children:s.hypotheses.map(L=>{const U=E===L.id;return h.jsxs("div",{onClick:()=>{lt.playClick(),M(L.id)},className:`p-3.5 border cursor-pointer transition ${U?"bg-[#16223c] border-amber-400 text-white":"bg-[#050914] border-cyber-border hover:border-slate-500 text-slate-300"}`,children:[h.jsxs("div",{className:"flex items-center space-x-2 mb-1",children:[h.jsx("input",{type:"radio",name:"hypothesis",checked:U,onChange:()=>M(L.id),className:"accent-amber-400"}),h.jsx("span",{className:"text-xs font-bold text-amber-300",children:L.title})]}),h.jsx("p",{className:"text-xs text-slate-400 pl-5 font-sans",children:L.description})]},L.id)})}),C&&h.jsxs("div",{className:`p-4 mb-4 text-xs border ${C.isVictory?"bg-emerald-950/80 border-emerald-500 text-emerald-200":"bg-red-950/80 border-red-500 text-red-200"}`,children:[h.jsx("div",{className:"font-bold mb-1",children:C.isVictory?"✓ CASE SOLVED - TRUTH RESTORED":"✗ REJECTED BY LOG TELEMETRY"}),h.jsx("p",{children:C.feedback})]}),h.jsxs("button",{onClick:F,disabled:!E,className:`w-full py-3 font-bold text-xs tracking-wider transition flex items-center justify-center space-x-2 ${E?"bg-amber-400 hover:bg-amber-300 text-black":"bg-slate-800 text-slate-500 cursor-not-allowed"}`,children:[h.jsx(l0,{className:"w-4 h-4"}),h.jsx("span",{children:"SUBMIT_HYPOTHESIS & BROADCAST"})]})]})]})})]}):h.jsx("div",{className:"h-full flex items-center justify-center bg-transparent p-6 text-slate-200 font-mono",children:h.jsxs("div",{className:"max-w-md w-full bg-[#060b16] border-2 border-red-500/60 p-7 shadow-2xl relative",children:[h.jsx("div",{className:"h-1 w-full hazard-stripes mb-5"}),h.jsxs("div",{className:"text-center mb-6",children:[h.jsx("div",{className:"w-12 h-12 bg-red-950/60 border border-red-500/60 flex items-center justify-center mx-auto mb-3 text-red-400",children:h.jsx(nf,{className:"w-6 h-6"})}),h.jsx("h2",{className:"text-lg font-bold text-white tracking-widest uppercase",children:"COLD_STORAGE_DRIVE"}),h.jsx("p",{className:"text-xs text-slate-400 mt-1 font-sans",children:"Encrypted quarantine vault. Master AES-4096 Passphrase required."})]}),h.jsxs("form",{onSubmit:v,className:"space-y-4",children:[h.jsxs("div",{children:[h.jsx("label",{className:"block text-[11px] text-cyber-cyan mb-1",children:"ENTER_MASTER_PASSPHRASE"}),h.jsx("input",{type:"text",value:f,onChange:L=>p(L.target.value),placeholder:"e.g. OMEGA-****",className:"w-full bg-[#03060c] border border-cyber-border focus:border-cyber-cyan px-3.5 py-2.5 text-xs text-white focus:outline-none uppercase tracking-wider"})]}),m&&h.jsxs("div",{className:"p-3 bg-red-950/70 border border-red-500 text-xs text-red-300 flex items-center space-x-2",children:[h.jsx(Ll,{className:"w-4 h-4 text-red-400 shrink-0"}),h.jsx("span",{children:m})]}),h.jsxs("button",{type:"submit",className:"w-full bg-cyber-cyan hover:bg-cyan-400 text-black font-bold py-2.5 text-xs transition tracking-widest flex items-center justify-center space-x-2",children:[h.jsx(tf,{className:"w-4 h-4"}),h.jsx("span",{children:"DECRYPT_COLD_VAULT"})]})]}),e.allowQuickFill?h.jsxs("div",{className:"mt-5 pt-4 border-t border-cyber-border text-center",children:[h.jsxs("p",{className:"text-[11px] text-slate-400 mb-2 font-sans",children:["Hint: Discovered in sent dispatch on ",h.jsx("span",{className:"text-cyber-cyan",children:"mail.net"})]}),h.jsxs("button",{onClick:N,className:"text-[10px] text-cyan-400 hover:text-cyan-300 underline tracking-wide",children:["[AUTO-FILL: ",s.passphrase,"]"]})]}):h.jsx("div",{className:"mt-5 pt-4 border-t border-cyber-border text-center text-[10px] text-red-400",children:"HARD MODE: Auto-fill disabled. Input master passphrase manually."})]})})}function D_(){var K;const{mystery:s,difficulty:e,activeTab:t,currentUrl:r,navigateTo:o,goBack:l,goForward:u,canGoBack:f,canGoForward:p,countdown:m,currentStep:_,isEvidenceDrawerOpen:S,setIsEvidenceDrawerOpen:y,setIsHintModalOpen:E,setIsSettingsModalOpen:M,is3DMode:C,setIs3DMode:x,isAudioMuted:v,toggleMute:N,resetGame:F,discoveredClues:L,isCaseSolved:U}=Jn(),O=[{id:"search.net",code:"01",name:"SEARCH.NET",icon:lf,url:"https://search.net",status:U?"REVIVED":"DEGRADED",badgeColor:U?"text-emerald-400":"text-amber-400"},{id:"news.net",code:"02",name:"NEWS.NET",icon:af,url:"https://news.net/blackout-report",status:U?"REVIVED":"FRAGMENTED",badgeColor:U?"text-emerald-400":"text-amber-400"},{id:"forum.net",code:"03",name:"FORUM.NET",icon:sf,url:"https://forum.net/thread/404",status:U?"REVIVED":"1 USER",badgeColor:"text-emerald-400"},{id:"mail.net",code:"04",name:"MAIL.NET",icon:rf,url:"https://mail.net",status:U?"REVIVED":"ENCRYPTED",badgeColor:U?"text-emerald-400":"text-cyan-400"},{id:"maps.net",code:"05",name:"MAPS.NET",icon:F0,url:"https://maps.net",status:U?"REVIVED":"PARTIAL",badgeColor:U?"text-emerald-400":"text-amber-400"},{id:"drive.net",code:"06",name:"DRIVE.NET",icon:ef,url:"https://drive.net",status:U?"REVIVED":"LOCKED",badgeColor:U?"text-emerald-400":"text-red-400"}],w=z=>{const q=Math.floor(z/60),ee=z%60;return`${q.toString().padStart(2,"0")}:${ee.toString().padStart(2,"0")}`},P=s.storylineSteps[_-1];return h.jsxs("header",{className:"bg-[#040812] border-b-2 border-cyan-500/30 select-none shrink-0 z-20 font-mono",children:[h.jsxs("div",{className:"flex items-center justify-between px-3 py-1.5 bg-[#03050b] border-b border-cyber-border/70 text-xs",children:[h.jsxs("div",{className:"flex items-center space-x-3",children:[h.jsxs("div",{className:"flex items-center space-x-2 px-2 py-0.5 bg-cyan-950/50 border border-cyber-cyan/40",children:[h.jsx(cf,{className:"w-3.5 h-3.5 text-cyber-cyan"}),h.jsx("span",{className:"text-[11px] font-bold tracking-widest text-cyber-cyan hidden sm:inline",children:"LAST_NET://OS_4.19"})]}),h.jsxs("button",{onClick:()=>{lt.playClick(),y(!0)},className:"flex items-center space-x-2 px-2.5 py-0.5 bg-[#081020] border border-cyan-500/40 hover:border-cyber-cyan text-[10px] transition",title:"Inspect Active Mission Objective",children:[h.jsx(tg,{className:"w-3 h-3 text-cyber-cyan animate-pulse"}),h.jsx("div",{className:"hidden md:flex items-center space-x-0.5",children:[1,2,3,4,5].map(z=>h.jsx("span",{className:`w-2 h-2.5 border ${z<_?"bg-emerald-400 border-emerald-400":z===_?"bg-cyber-cyan border-cyber-cyan animate-pulse":"bg-transparent border-slate-600"}`},z))}),h.jsxs("span",{className:"text-cyber-cyan font-bold",children:["OBJ ",_,"/5:"]}),h.jsx("span",{className:"text-white max-w-[140px] sm:max-w-[220px] truncate uppercase",children:P==null?void 0:P.name})]})]}),h.jsxs("div",{className:"flex items-center space-x-1.5 md:space-x-2",children:[h.jsxs("button",{onClick:()=>{lt.playClick(),M(!0)},className:`px-2 py-0.5 border text-[10px] font-bold flex items-center space-x-1 transition ${(e==null?void 0:e.id)==="hard"?"bg-red-950/70 border-red-500/70 text-red-300 hover:bg-red-900/70":(e==null?void 0:e.id)==="easy"?"bg-emerald-950/70 border-emerald-500/70 text-emerald-300 hover:bg-emerald-900/70":"bg-cyan-950/70 border-cyber-cyan/70 text-cyan-300 hover:bg-cyan-900/70"}`,title:"Change Difficulty Mode",children:[h.jsx(b_,{className:"w-3 h-3"}),h.jsx("span",{children:(K=e==null?void 0:e.id)==null?void 0:K.toUpperCase()})]}),h.jsx("button",{onClick:()=>{lt.playClick(),M(!0)},className:"p-1 bg-[#0a1120] hover:bg-[#132038] border border-cyber-border text-slate-300 transition",title:"Terminal Settings",children:h.jsx(X0,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:N,className:`p-1 border transition ${v?"bg-red-950/50 border-red-500/50 text-red-400":"bg-[#0a1120] border-cyber-border text-cyber-cyan hover:bg-[#132038]"}`,title:v?"Unmute SFX":"Mute SFX",children:v?h.jsx(T_,{className:"w-3.5 h-3.5"}):h.jsx(sg,{className:"w-3.5 h-3.5"})}),h.jsxs("button",{onClick:()=>{lt.playClick(),x(!C)},className:`px-2 py-0.5 border text-[10px] flex items-center space-x-1 transition ${C?"bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan font-bold":"bg-[#0a1120] border-cyber-border text-slate-400"}`,title:"Toggle 3D WebGL Grid",children:[h.jsx(u0,{className:"w-3 h-3"}),h.jsx("span",{className:"hidden sm:inline",children:"3D_GRID"})]}),h.jsxs("div",{className:`hidden lg:flex items-center space-x-1.5 px-2 py-0.5 bg-[#0a1120] border text-[10px] ${U?"border-emerald-500/50 text-emerald-400":"border-amber-500/40 text-amber-400"}`,children:[h.jsx(A_,{className:"w-3 h-3 animate-pulse"}),h.jsx("span",{className:"font-bold",children:U?"REVIVED":"FRAGMENTED"})]}),h.jsxs("div",{className:"flex items-center space-x-1.5 px-2.5 py-0.5 bg-red-950/90 border border-red-500 text-red-200 text-[11px] font-bold glow-red",children:[h.jsx(_0,{className:"w-3.5 h-3.5 text-red-400 animate-pulse"}),h.jsxs("span",{children:["T-",w(m)]})]})]})]}),h.jsxs("div",{className:"flex items-center justify-between px-2 pt-1.5 bg-[#040812] overflow-x-auto no-scrollbar",children:[h.jsx("div",{className:"flex space-x-1",children:O.map(z=>{const q=z.icon,ee=t===z.id;return h.jsxs("button",{onClick:()=>o(z.url),className:`group flex items-center space-x-1.5 px-3 py-1.5 text-[11px] transition-all border-t-2 border-l border-r ${ee?"bg-[#0a1324] text-cyber-cyan border-t-cyber-cyan border-l-cyan-500/40 border-r-cyan-500/40 font-bold":"bg-[#050914] text-slate-400 border-t-transparent border-l-cyber-border/50 border-r-cyber-border/50 hover:bg-[#091122] hover:text-slate-200"}`,children:[h.jsxs("span",{className:`text-[9px] ${ee?"text-cyber-cyan":"text-slate-600"}`,children:["[",z.code,"]"]}),h.jsx(q,{className:`w-3.5 h-3.5 ${ee?"text-cyber-cyan":"text-slate-500 group-hover:text-slate-300"}`}),h.jsx("span",{className:"tracking-wider",children:z.name}),h.jsx("span",{className:`text-[8px] px-1 py-0.2 bg-black/60 border border-current/30 ${z.badgeColor} hidden xl:inline`,children:z.status})]},z.id)})}),h.jsxs("div",{className:"flex items-center space-x-1.5 pb-1 pr-1 shrink-0",children:[h.jsxs("button",{onClick:()=>{lt.playClick(),y(!S)},className:"flex items-center space-x-1.5 px-2.5 py-1 bg-[#0b182e] hover:bg-cyber-cyan/20 border border-cyber-cyan/60 text-cyber-cyan text-[11px] font-bold transition",children:[h.jsx(f0,{className:"w-3.5 h-3.5"}),h.jsx("span",{className:"hidden md:inline",children:"LOCKER"}),h.jsx("span",{className:"px-1.5 bg-cyber-cyan text-black text-[10px] font-extrabold",children:L.length})]}),h.jsx("button",{onClick:()=>{lt.playClick(),E(!0)},className:"p-1 bg-[#0b1324] hover:bg-amber-950 border border-amber-500/50 text-amber-400 transition",title:"Case Walkthrough / Debug",children:h.jsx(d_,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:F,className:"p-1 bg-[#0b1324] hover:bg-red-950 border border-red-500/50 text-red-400 transition",title:"Re-seed Mystery",children:h.jsx(of,{className:"w-3.5 h-3.5"})})]})]}),h.jsxs("div",{className:"flex items-center space-x-2 px-2.5 py-1.5 bg-[#081020] border-t border-cyan-500/25",children:[h.jsxs("div",{className:"flex items-center space-x-1",children:[h.jsx("button",{onClick:l,disabled:!f,className:`px-1.5 py-1 border text-[10px] ${f?"border-cyber-border hover:border-cyber-cyan text-white bg-[#040812]":"border-cyber-border/30 text-slate-600 cursor-not-allowed"}`,title:"Back",children:h.jsx(u_,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:u,disabled:!p,className:`px-1.5 py-1 border text-[10px] ${p?"border-cyber-border hover:border-cyber-cyan text-white bg-[#040812]":"border-cyber-border/30 text-slate-600 cursor-not-allowed"}`,title:"Forward",children:h.jsx(Jd,{className:"w-3.5 h-3.5"})}),h.jsx("button",{onClick:()=>{lt.playGlitch(),o(r)},className:"px-1.5 py-1 border border-cyber-border hover:border-cyber-cyan text-white bg-[#040812] text-[10px]",title:"Resync Node",children:h.jsx(S_,{className:"w-3.5 h-3.5"})})]}),h.jsxs("div",{className:"flex-1 flex items-center bg-[#03060c] border border-cyan-500/30 px-3 py-1 text-xs",children:[h.jsx(K0,{className:"w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0"}),h.jsx("span",{className:"text-cyber-cyan mr-2 font-bold select-none",children:"URI>>"}),h.jsx("span",{className:"text-white font-medium truncate select-all",children:r}),h.jsx("span",{className:"ml-auto text-[10px] text-amber-400/80 shrink-0 select-none hidden sm:inline",children:"[MESH_TUNNEL_ACTIVE]"})]})]})]})}function dg({compact:s=!1,onNavigate:e}){const{navigateTo:t}=Jn(),r=[{id:"search.net",label:"search.net",sub:"Search Engine",url:"https://search.net",icon:lf,x:9,y:26,color:"#06b6d4"},{id:"news.net",label:"news.net",sub:"News Wire",url:"https://news.net/blackout-report",icon:af,x:25,y:62,color:"#10b981"},{id:"forum.net",label:"forum.net",sub:"Tech Forum",url:"https://forum.net/thread/404",icon:sf,x:42,y:78,color:"#38bdf8"},{id:"mail.net",label:"mail.net",sub:"Webmail",url:"https://mail.net",icon:rf,x:58,y:50,color:"#34d399"},{id:"maps.net",label:"maps.net",sub:"Relay Maps",url:"https://maps.net",icon:F0,x:75,y:26,color:"#22d3ee"},{id:"drive.net",label:"drive.net",sub:"Cloud Drive",url:"https://drive.net",icon:ef,x:91,y:66,color:"#10b981"}],o="M 90 83 C 150 83, 180 198, 250 198 C 320 198, 350 250, 420 250 C 490 250, 520 160, 580 160 C 640 160, 680 83, 750 83 C 820 83, 850 211, 910 211",l=u=>{lt.playClick(),t(u),e&&e()};return h.jsxs("div",{className:"w-full bg-[#03060d] border border-emerald-500/40 p-4 font-mono relative overflow-hidden",children:[h.jsxs("div",{className:"flex items-center justify-between mb-2",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-[11px] text-emerald-400 font-bold tracking-widest uppercase",children:[h.jsx(ld,{className:"w-4 h-4 text-emerald-400"}),h.jsx("span",{children:"NETWORK_REVIVAL_PATH // ALL 6 SERVICES RESTORED"})]}),h.jsx("span",{className:"text-[10px] px-2 py-0.5 bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 font-bold",children:"100% ONLINE"})]}),h.jsxs("div",{className:`relative w-full ${s?"h-48":"h-64 sm:h-72"} select-none`,children:[h.jsxs("svg",{className:"absolute inset-0 w-full h-full pointer-events-none",viewBox:"0 0 1000 320",preserveAspectRatio:"none",children:[h.jsx("path",{d:o,fill:"none",stroke:"rgba(16, 185, 129, 0.18)",strokeWidth:"12",strokeLinecap:"round"}),h.jsx("path",{d:o,fill:"none",stroke:"#1e293b",strokeWidth:"6",strokeLinecap:"round"}),h.jsx("path",{d:o,fill:"none",stroke:"#10b981",strokeWidth:"4",strokeDasharray:"16 14",strokeLinecap:"round",children:h.jsx("animate",{attributeName:"stroke-dashoffset",from:"120",to:"0",dur:"2.4s",repeatCount:"indefinite"})})]}),r.map(u=>{const f=u.icon;return h.jsxs("button",{type:"button",onClick:()=>l(u.url),style:{left:`${u.x}%`,top:`${u.y}%`},className:"group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none z-10",title:`Open ${u.label} (REVIVED)`,children:[h.jsxs("div",{className:"relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center transition-transform duration-200 group-hover:scale-110",children:[h.jsxs("svg",{className:"absolute inset-0 w-full h-full -rotate-90",viewBox:"0 0 64 64",children:[h.jsx("circle",{cx:"32",cy:"32",r:"28",fill:"#060c18",stroke:"#334155",strokeWidth:"5",strokeDasharray:"36 6"}),h.jsx("circle",{cx:"32",cy:"32",r:"28",fill:"none",stroke:u.color,strokeWidth:"3",strokeDasharray:"36 6",className:"opacity-90 group-hover:opacity-100"})]}),h.jsx(f,{className:"w-5 h-5 sm:w-6 sm:h-6 relative z-10 transition-colors",style:{color:u.color}}),h.jsx("span",{className:"absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#03060d] shadow-[0_0_8px_#10b981]"})]}),h.jsxs("div",{className:"mt-1 px-1.5 py-0.5 bg-[#040812]/90 border border-emerald-500/30 text-center",children:[h.jsx("div",{className:"text-[10px] sm:text-[11px] font-bold text-white group-hover:text-emerald-300 leading-tight",children:u.label}),!s&&h.jsx("div",{className:"text-[9px] text-emerald-400 leading-tight hidden sm:block",children:"REVIVED"})]})]},u.id)})]})]})}function I_(){var y,E,M;const{mystery:s,difficulty:e,isEvidenceDrawerOpen:t,setIsEvidenceDrawerOpen:r,currentStep:o,discoveredClues:l,userNotes:u,setUserNotes:f,isCaseSolved:p,autoSolveUpTo:m}=Jn(),[_,S]=tt.useState(p?"revived":"chain");return tt.useEffect(()=>{p&&S("revived")},[p]),t?h.jsxs("div",{className:"fixed inset-y-0 right-0 w-full sm:w-[420px] bg-[#040812]/98 border-l-2 border-cyber-cyan shadow-[-20px_0_50px_rgba(0,0,0,0.9)] z-50 flex flex-col font-mono text-slate-200",children:[h.jsxs("div",{className:"p-3.5 border-b border-cyber-cyan/40 flex items-center justify-between bg-[#03050b]",children:[h.jsxs("div",{className:"flex items-center space-x-2",children:[h.jsx(f0,{className:"w-4 h-4 text-cyber-cyan animate-pulse"}),h.jsx("h3",{className:"font-bold text-cyber-cyan text-xs tracking-widest uppercase",children:"EVIDENCE_LOCKER // CASE_FILE"})]}),h.jsx("button",{onClick:()=>{lt.playClick(),r(!1)},className:"p-1 border border-cyber-border hover:border-cyber-cyan text-slate-400 hover:text-white transition",children:h.jsx(uf,{className:"w-4 h-4"})})]}),h.jsxs("div",{className:"flex border-b border-cyber-border text-[11px] bg-[#060b16]",children:[p&&h.jsxs("button",{onClick:()=>{lt.playClick(),S("revived")},className:`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1 border-r border-cyber-border/50 ${_==="revived"?"border-b-2 border-b-emerald-400 text-emerald-400 bg-[#081a18]":"text-emerald-300/70 hover:text-emerald-300"}`,children:[h.jsx(c_,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"REVIVED"})]}),h.jsxs("button",{onClick:()=>{lt.playClick(),S("chain")},className:`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1.5 border-r border-cyber-border/50 ${_==="chain"?"border-b-2 border-b-cyber-cyan text-cyber-cyan bg-[#0c162b]":"text-slate-400 hover:text-white"}`,children:[h.jsx(tg,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"OBJECTIVE"})]}),h.jsx("button",{onClick:()=>{lt.playClick(),S("clues")},className:`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1.5 border-r border-cyber-border/50 ${_==="clues"?"border-b-2 border-b-cyber-cyan text-cyber-cyan bg-[#0c162b]":"text-slate-400 hover:text-white"}`,children:h.jsxs("span",{children:["CLUES [",l.length,"]"]})}),h.jsx("button",{onClick:()=>{lt.playClick(),S("notes")},className:`flex-1 py-2.5 text-center transition font-bold flex items-center justify-center space-x-1.5 ${_==="notes"?"border-b-2 border-b-cyber-cyan text-cyber-cyan bg-[#0c162b]":"text-slate-400 hover:text-white"}`,children:h.jsx("span",{children:"LOGBOOK"})})]}),h.jsxs("div",{className:"flex-1 overflow-y-auto p-4 space-y-4",children:[_==="revived"&&p&&h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{className:"p-3 bg-[#061816] border-l-4 border-l-emerald-400 border border-emerald-500/40 text-xs",children:[h.jsx("div",{className:"text-emerald-400 font-bold tracking-widest text-[10px] mb-1",children:"REVIEW_SECTION // NETWORK_RESTORED"}),h.jsx("p",{className:"text-slate-300 font-sans leading-relaxed",children:"All 6 core services have been revived along the emergency mesh path. Click any node below to jump directly to that restored service."})]}),h.jsx(dg,{compact:!0,onNavigate:()=>r(!1)})]}),_==="chain"&&h.jsxs("div",{className:"space-y-4",children:[h.jsxs("div",{className:"p-3.5 bg-[#081020] border-l-4 border-l-cyber-cyan border border-cyber-border",children:[h.jsxs("span",{className:"text-[10px] text-cyber-cyan font-bold tracking-widest uppercase block mb-1",children:["ACTIVE MISSION (",e.label,")"]}),h.jsxs("h4",{className:"text-sm font-bold text-white font-sans mb-1",children:["STEP 0",o,": ",(y=s.storylineSteps[o-1])==null?void 0:y.name]}),h.jsx("p",{className:"text-xs text-slate-300 font-sans leading-relaxed mb-2",children:(E=s.storylineSteps[o-1])==null?void 0:E.objective}),h.jsxs("div",{className:"p-2 bg-black/60 border border-amber-500/30 text-[11px] text-amber-300",children:["[HINT]: ",(M=s.storylineSteps[o-1])==null?void 0:M.targetHint]})]}),h.jsxs("div",{className:"space-y-2",children:[h.jsx("span",{className:"text-[10px] text-slate-400 uppercase tracking-widest block font-bold",children:"5-PHASE INVESTIGATION CHAIN"}),s.storylineSteps.map(C=>{const x=C.step<o,v=C.step===o;return h.jsxs("div",{className:`p-3 border transition ${x?"bg-[#060f1a] border-emerald-500/40 opacity-80":v?"bg-[#0c182e] border-cyber-cyan":"bg-[#04070e] border-cyber-border/40 opacity-50"}`,children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] mb-1",children:[h.jsxs("span",{className:x?"text-emerald-400 font-bold":v?"text-cyber-cyan font-bold":"text-slate-500",children:["PHASE_0",C.step]}),x?h.jsxs("span",{className:"text-emerald-400 flex items-center font-bold",children:[h.jsx(tm,{className:"w-3 h-3 mr-1"})," VERIFIED"]}):v?h.jsx("span",{className:"text-cyber-cyan animate-pulse font-bold",children:"ACTIVE"}):h.jsxs("span",{className:"text-slate-600 flex items-center",children:[h.jsx(nf,{className:"w-3 h-3 mr-1"})," LOCKED"]})]}),h.jsx("h5",{className:"text-xs font-bold text-white font-sans",children:C.name}),h.jsx("p",{className:"text-[11px] text-slate-400 font-sans mt-0.5",children:C.objective})]},C.step)})]})]}),_==="clues"&&h.jsx("div",{className:"space-y-2.5",children:l.length===0?h.jsxs("div",{className:"p-8 text-center border border-dashed border-cyber-border",children:[h.jsx(g0,{className:"w-6 h-6 text-slate-500 mx-auto mb-2"}),h.jsx("p",{className:"text-xs text-slate-400 font-bold",children:"NO EVIDENCE LOGGED"}),h.jsxs("p",{className:"text-[11px] text-slate-500 mt-1 font-sans",children:["Inspect news wires on ",h.jsx("code",{className:"text-cyber-cyan",children:"news.net"})," and leaks on ",h.jsx("code",{className:"text-cyber-cyan",children:"forum.net"}),"."]})]}):l.map((C,x)=>h.jsxs("div",{className:"p-3 bg-[#081020] border border-cyber-border hover:border-cyber-cyan/60 transition",children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] text-cyber-cyan mb-1",children:[h.jsxs("span",{className:"font-bold",children:["[",C.category||"EVIDENCE","]"]}),h.jsx(tm,{className:"w-3.5 h-3.5 text-emerald-400"})]}),h.jsx("div",{className:"text-xs font-bold text-white mb-0.5",children:C.label}),h.jsx("div",{className:"text-[11px] text-slate-400 font-sans leading-relaxed",children:C.description})]},C.id||x))}),_==="notes"&&h.jsxs("div",{className:"h-full flex flex-col space-y-2",children:[h.jsx("label",{className:"text-[11px] text-cyber-cyan uppercase tracking-wider",children:"INVESTIGATOR_SCRATCHPAD.TXT"}),h.jsx("textarea",{value:u,onChange:C=>f(C.target.value),placeholder:"> Log coordinates, ciphers, and deductions...",className:"flex-1 min-h-[320px] w-full bg-[#03060c] border border-cyber-border p-3 text-xs text-white focus:outline-none focus:border-cyber-cyan font-mono resize-none leading-relaxed"}),h.jsx("span",{className:"text-[10px] text-slate-500 text-right",children:"SYNCED TO LOCAL_STORAGE"})]})]}),h.jsxs("div",{className:"p-3 bg-[#03050b] border-t border-cyber-border text-center",children:[h.jsx("span",{className:"text-[10px] text-slate-500 block mb-1.5 font-bold tracking-widest",children:"DEMO_OVERRIDE_CONTROLS:"}),h.jsxs("div",{className:"flex justify-center space-x-1.5",children:[h.jsx("button",{onClick:()=>m(2),className:"px-2.5 py-1 bg-[#0a1324] hover:bg-cyber-cyan/20 border border-cyber-border text-[10px] text-slate-300 transition",children:"STEP 1-2"}),h.jsx("button",{onClick:()=>m(4),className:"px-2.5 py-1 bg-[#0a1324] hover:bg-cyber-cyan/20 border border-cyber-border text-[10px] text-slate-300 transition",children:"STEP 3-4"}),h.jsx("button",{onClick:()=>m(5),className:"px-2.5 py-1 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/60 text-[10px] text-amber-300 font-bold transition",children:"UNLOCK_ALL"})]})]})]}):null}function U_(){const{mystery:s,isHintModalOpen:e,setIsHintModalOpen:t,autoSolveUpTo:r,resetGame:o}=Jn();return e?h.jsx("div",{className:"fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 font-mono select-none",children:h.jsxs("div",{className:"max-w-xl w-full bg-[#050914] border-2 border-amber-500/60 p-6 shadow-2xl relative text-slate-200",children:[h.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-cyber-border mb-4",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-amber-400",children:[h.jsx(v_,{className:"w-4 h-4"}),h.jsxs("h3",{className:"font-bold text-xs tracking-widest text-white uppercase",children:["WALKTHROUGH_BRIEF // SEED_",s.seed.toUpperCase()]})]}),h.jsx("button",{onClick:()=>t(!1),className:"p-1 border border-cyber-border hover:border-amber-400 text-slate-400 hover:text-white",children:h.jsx(uf,{className:"w-4 h-4"})})]}),h.jsx("div",{className:"space-y-2.5 text-xs leading-relaxed max-h-[60vh] overflow-y-auto pr-1",children:s.storylineSteps.map(l=>h.jsxs("div",{className:"p-3 bg-[#080f1e] border border-cyber-border/80",children:[h.jsxs("span",{className:"text-cyber-cyan font-bold block mb-0.5",children:["STEP 0",l.step,": ",l.name.toUpperCase()]}),h.jsx("p",{className:"text-slate-300 font-sans text-[11px]",children:l.objective}),h.jsxs("p",{className:"text-amber-300 text-[11px] mt-1",children:["→ ",l.targetHint]})]},l.step))}),h.jsxs("div",{className:"mt-5 pt-4 border-t border-cyber-border flex items-center justify-between",children:[h.jsx("button",{onClick:()=>{o(),t(!1)},className:"px-3 py-1.5 bg-red-950 hover:bg-red-900 border border-red-500/60 text-red-300 text-xs transition",children:"RESET SEED"}),h.jsxs("button",{onClick:()=>{r(5),t(!1)},className:"px-4 py-1.5 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition flex items-center space-x-1",children:[h.jsx("span",{children:"AUTO-UNLOCK ALL (DEMO)"}),h.jsx(Jd,{className:"w-3.5 h-3.5"})]})]})]})}):null}var df={};(function s(e,t,r,o){var l=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),u=typeof Path2D=="function"&&typeof DOMMatrix=="function",f=(function(){if(!e.OffscreenCanvas)return!1;try{var D=new OffscreenCanvas(1,1),b=D.getContext("2d");b.fillRect(0,0,1,1);var H=D.transferToImageBitmap();b.createPattern(H,"no-repeat")}catch{return!1}return!0})();function p(){}function m(D){var b=t.exports.Promise,H=b!==void 0?b:e.Promise;return typeof H=="function"?new H(D):(D(p,p),null)}var _=(function(D,b){return{transform:function(H){if(D)return H;if(b.has(H))return b.get(H);var me=new OffscreenCanvas(H.width,H.height),j=me.getContext("2d");return j.drawImage(H,0,0),b.set(H,me),me},clear:function(){b.clear()}}})(f,new Map),S=(function(){var D=Math.floor(16.666666666666668),b,H,me={},j=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(b=function(oe){var fe=Math.random();return me[fe]=requestAnimationFrame(function xe(ue){j===ue||j+D-1<ue?(j=ue,delete me[fe],oe()):me[fe]=requestAnimationFrame(xe)}),fe},H=function(oe){me[oe]&&cancelAnimationFrame(me[oe])}):(b=function(oe){return setTimeout(oe,D)},H=function(oe){return clearTimeout(oe)}),{frame:b,cancel:H}})(),y=(function(){var D,b,H={};function me(j){function oe(fe,xe){j.postMessage({options:fe||{},callback:xe})}j.init=function(xe){var ue=xe.transferControlToOffscreen();j.postMessage({canvas:ue},[ue])},j.fire=function(xe,ue,be){if(b)return oe(xe,null),b;var nt=Math.random().toString(36).slice(2);return b=m(function(ke){function Qe(st){st.data.callback===nt&&(delete H[nt],j.removeEventListener("message",Qe),b=null,_.clear(),be(),ke())}j.addEventListener("message",Qe),oe(xe,nt),H[nt]=Qe.bind(null,{data:{callback:nt}})}),b},j.reset=function(){j.postMessage({reset:!0});for(var xe in H)H[xe](),delete H[xe]}}return function(){if(D)return D;if(!r&&l){var j=["var CONFETTI, SIZE = {}, module = {};","("+s.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{D=new Worker(URL.createObjectURL(new Blob([j])))}catch(oe){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",oe),null}me(D)}return D}})(),E={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function M(D,b){return b?b(D):D}function C(D){return D!=null}function x(D,b,H){return M(D&&C(D[b])?D[b]:E[b],H)}function v(D){return D<0?0:Math.floor(D)}function N(D,b){return Math.floor(Math.random()*(b-D))+D}function F(D){return parseInt(D,16)}function L(D){return D.map(U)}function U(D){var b=String(D).replace(/[^0-9a-f]/gi,"");return b.length<6&&(b=b[0]+b[0]+b[1]+b[1]+b[2]+b[2]),{r:F(b.substring(0,2)),g:F(b.substring(2,4)),b:F(b.substring(4,6))}}function O(D){var b=x(D,"origin",Object);return b.x=x(b,"x",Number),b.y=x(b,"y",Number),b}function w(D){D.width=document.documentElement.clientWidth,D.height=document.documentElement.clientHeight}function P(D){var b=D.getBoundingClientRect();D.width=b.width,D.height=b.height}function K(D){var b=document.createElement("canvas");return b.style.position="fixed",b.style.top="0px",b.style.left="0px",b.style.pointerEvents="none",b.style.zIndex=D,b}function z(D,b,H,me,j,oe,fe,xe,ue){D.save(),D.translate(b,H),D.rotate(oe),D.scale(me,j),D.arc(0,0,1,fe,xe,ue),D.restore()}function q(D){var b=D.angle*(Math.PI/180),H=D.spread*(Math.PI/180);return{x:D.x,y:D.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:D.startVelocity*.5+Math.random()*D.startVelocity,angle2D:-b+(.5*H-Math.random()*H),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:D.color,shape:D.shape,tick:0,totalTicks:D.ticks,decay:D.decay,drift:D.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:D.gravity*3,ovalScalar:.6,scalar:D.scalar,flat:D.flat}}function ee(D,b){b.x+=Math.cos(b.angle2D)*b.velocity+b.drift,b.y+=Math.sin(b.angle2D)*b.velocity+b.gravity,b.velocity*=b.decay,b.flat?(b.wobble=0,b.wobbleX=b.x+10*b.scalar,b.wobbleY=b.y+10*b.scalar,b.tiltSin=0,b.tiltCos=0,b.random=1):(b.wobble+=b.wobbleSpeed,b.wobbleX=b.x+10*b.scalar*Math.cos(b.wobble),b.wobbleY=b.y+10*b.scalar*Math.sin(b.wobble),b.tiltAngle+=.1,b.tiltSin=Math.sin(b.tiltAngle),b.tiltCos=Math.cos(b.tiltAngle),b.random=Math.random()+2);var H=b.tick++/b.totalTicks,me=b.x+b.random*b.tiltCos,j=b.y+b.random*b.tiltSin,oe=b.wobbleX+b.random*b.tiltCos,fe=b.wobbleY+b.random*b.tiltSin;if(D.fillStyle="rgba("+b.color.r+", "+b.color.g+", "+b.color.b+", "+(1-H)+")",D.beginPath(),u&&b.shape.type==="path"&&typeof b.shape.path=="string"&&Array.isArray(b.shape.matrix))D.fill(Z(b.shape.path,b.shape.matrix,b.x,b.y,Math.abs(oe-me)*.1,Math.abs(fe-j)*.1,Math.PI/10*b.wobble));else if(b.shape.type==="bitmap"){var xe=Math.PI/10*b.wobble,ue=Math.abs(oe-me)*.1,be=Math.abs(fe-j)*.1,nt=b.shape.bitmap.width*b.scalar,ke=b.shape.bitmap.height*b.scalar,Qe=new DOMMatrix([Math.cos(xe)*ue,Math.sin(xe)*ue,-Math.sin(xe)*be,Math.cos(xe)*be,b.x,b.y]);Qe.multiplySelf(new DOMMatrix(b.shape.matrix));var st=D.createPattern(_.transform(b.shape.bitmap),"no-repeat");st.setTransform(Qe),D.globalAlpha=1-H,D.fillStyle=st,D.fillRect(b.x-nt/2,b.y-ke/2,nt,ke),D.globalAlpha=1}else if(b.shape==="circle")D.ellipse?D.ellipse(b.x,b.y,Math.abs(oe-me)*b.ovalScalar,Math.abs(fe-j)*b.ovalScalar,Math.PI/10*b.wobble,0,2*Math.PI):z(D,b.x,b.y,Math.abs(oe-me)*b.ovalScalar,Math.abs(fe-j)*b.ovalScalar,Math.PI/10*b.wobble,0,2*Math.PI);else if(b.shape==="star")for(var He=Math.PI/2*3,Et=4*b.scalar,bt=8*b.scalar,Nt=b.x,yt=b.y,$t=5,Le=Math.PI/$t;$t--;)Nt=b.x+Math.cos(He)*bt,yt=b.y+Math.sin(He)*bt,D.lineTo(Nt,yt),He+=Le,Nt=b.x+Math.cos(He)*Et,yt=b.y+Math.sin(He)*Et,D.lineTo(Nt,yt),He+=Le;else D.moveTo(Math.floor(b.x),Math.floor(b.y)),D.lineTo(Math.floor(b.wobbleX),Math.floor(j)),D.lineTo(Math.floor(oe),Math.floor(fe)),D.lineTo(Math.floor(me),Math.floor(b.wobbleY));return D.closePath(),D.fill(),b.tick<b.totalTicks}function de(D,b,H,me,j){var oe=b.slice(),fe=D.getContext("2d"),xe,ue,be=m(function(nt){function ke(){xe=ue=null,fe.clearRect(0,0,me.width,me.height),_.clear(),j(),nt()}function Qe(){r&&!(me.width===o.width&&me.height===o.height)&&(me.width=D.width=o.width,me.height=D.height=o.height),!me.width&&!me.height&&(H(D),me.width=D.width,me.height=D.height),fe.clearRect(0,0,me.width,me.height),oe=oe.filter(function(st){return ee(fe,st)}),oe.length?xe=S.frame(Qe):ke()}xe=S.frame(Qe),ue=ke});return{addFettis:function(nt){return oe=oe.concat(nt),be},canvas:D,promise:be,reset:function(){xe&&S.cancel(xe),ue&&ue()}}}function W(D,b){var H=!D,me=!!x(b||{},"resize"),j=!1,oe=x(b,"disableForReducedMotion",Boolean),fe=l&&!!x(b||{},"useWorker"),xe=fe?y():null,ue=H?w:P,be=D&&xe?!!D.__confetti_initialized:!1,nt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,ke;function Qe(He,Et,bt){for(var Nt=x(He,"particleCount",v),yt=x(He,"angle",Number),$t=x(He,"spread",Number),Le=x(He,"startVelocity",Number),Ge=x(He,"decay",Number),Ft=x(He,"gravity",Number),sn=x(He,"drift",Number),X=x(He,"colors",L),Sn=x(He,"ticks",Number),kt=x(He,"shapes"),Bt=x(He,"scalar"),Ie=!!x(He,"flat"),Wt=O(He),it=Nt,ot=[],I=D.width*Wt.x,A=D.height*Wt.y;it--;)ot.push(q({x:I,y:A,angle:yt,spread:$t,startVelocity:Le,color:X[it%X.length],shape:kt[N(0,kt.length)],ticks:Sn,decay:Ge,gravity:Ft,drift:sn,scalar:Bt,flat:Ie}));return ke?ke.addFettis(ot):(ke=de(D,ot,ue,Et,bt),ke.promise)}function st(He){var Et=oe||x(He,"disableForReducedMotion",Boolean),bt=x(He,"zIndex",Number);if(Et&&nt)return m(function(Le){Le()});H&&ke?D=ke.canvas:H&&!D&&(D=K(bt),document.body.appendChild(D)),me&&!be&&ue(D);var Nt={width:D.width,height:D.height};xe&&!be&&xe.init(D),be=!0,xe&&(D.__confetti_initialized=!0);function yt(){if(xe){var Le={getBoundingClientRect:function(){if(!H)return D.getBoundingClientRect()}};ue(Le),xe.postMessage({resize:{width:Le.width,height:Le.height}});return}Nt.width=Nt.height=null}function $t(){ke=null,me&&(j=!1,e.removeEventListener("resize",yt)),H&&D&&(document.body.contains(D)&&document.body.removeChild(D),D=null,be=!1)}return me&&!j&&(j=!0,e.addEventListener("resize",yt,!1)),xe?xe.fire(He,Nt,$t):Qe(He,Nt,$t)}return st.reset=function(){xe&&xe.reset(),ke&&ke.reset()},st}var ae;function pe(){return ae||(ae=W(null,{useWorker:!0,resize:!0})),ae}function Z(D,b,H,me,j,oe,fe){var xe=new Path2D(D),ue=new Path2D;ue.addPath(xe,new DOMMatrix(b));var be=new Path2D;return be.addPath(ue,new DOMMatrix([Math.cos(fe)*j,Math.sin(fe)*j,-Math.sin(fe)*oe,Math.cos(fe)*oe,H,me])),be}function Q(D){if(!u)throw new Error("path confetti are not supported in this browser");var b,H;typeof D=="string"?b=D:(b=D.path,H=D.matrix);var me=new Path2D(b),j=document.createElement("canvas"),oe=j.getContext("2d");if(!H){for(var fe=1e3,xe=fe,ue=fe,be=0,nt=0,ke,Qe,st=0;st<fe;st+=2)for(var He=0;He<fe;He+=2)oe.isPointInPath(me,st,He,"nonzero")&&(xe=Math.min(xe,st),ue=Math.min(ue,He),be=Math.max(be,st),nt=Math.max(nt,He));ke=be-xe,Qe=nt-ue;var Et=10,bt=Math.min(Et/ke,Et/Qe);H=[bt,0,0,bt,-Math.round(ke/2+xe)*bt,-Math.round(Qe/2+ue)*bt]}return{type:"path",path:b,matrix:H}}function Y(D){var b,H=1,me="#000000",j='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof D=="string"?b=D:(b=D.text,H="scalar"in D?D.scalar:H,j="fontFamily"in D?D.fontFamily:j,me="color"in D?D.color:me);var oe=10*H,fe=""+oe+"px "+j,xe=new OffscreenCanvas(oe,oe),ue=xe.getContext("2d");ue.font=fe;var be=ue.measureText(b),nt=Math.ceil(be.actualBoundingBoxRight+be.actualBoundingBoxLeft),ke=Math.ceil(be.actualBoundingBoxAscent+be.actualBoundingBoxDescent),Qe=2,st=be.actualBoundingBoxLeft+Qe,He=be.actualBoundingBoxAscent+Qe;nt+=Qe+Qe,ke+=Qe+Qe,xe=new OffscreenCanvas(nt,ke),ue=xe.getContext("2d"),ue.font=fe,ue.fillStyle=me,ue.fillText(b,st,He);var Et=1/H;return{type:"bitmap",bitmap:xe.transferToImageBitmap(),matrix:[Et,0,0,Et,-nt*Et/2,-ke*Et/2]}}t.exports=function(){return pe().apply(this,arguments)},t.exports.reset=function(){pe().reset()},t.exports.create=W,t.exports.shapeFromPath=Q,t.exports.shapeFromText=Y})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),df,!1);const O_=df.exports;df.exports.create;function F_(){const{mystery:s,isVictoryModalOpen:e,setIsVictoryModalOpen:t,setIsEvidenceDrawerOpen:r,resetGame:o}=Jn();return tt.useEffect(()=>{if(e){lt.playVictory();try{O_({particleCount:120,spread:70,origin:{y:.6},colors:["#06B6D4","#10B981","#F59E0B","#3B82F6"]})}catch{}}},[e]),e?h.jsx("div",{className:"fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 font-mono select-none overflow-y-auto",children:h.jsxs("div",{className:"max-w-3xl w-full bg-[#050914] border-2 border-emerald-500 p-6 md:p-7 shadow-[0_0_60px_rgba(16,185,129,0.25)] relative text-slate-200 text-center my-auto",children:[h.jsx("div",{className:"w-12 h-12 bg-emerald-950 border border-emerald-400 flex items-center justify-center mx-auto mb-3 text-emerald-400",children:h.jsx(l0,{className:"w-7 h-7 animate-bounce"})}),h.jsx("span",{className:"px-3 py-1 bg-emerald-950/80 border border-emerald-400 text-emerald-300 text-[10px] font-bold tracking-widest uppercase",children:"CASE CLOSED // ALL SERVICES REVIVED"}),h.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white mt-2.5 mb-2 tracking-wide glow-emerald",children:"THE TRUTH IS PRESERVED"}),h.jsxs("p",{className:"text-xs text-slate-300 max-w-xl mx-auto mb-4 leading-relaxed font-sans",children:["You assembled the scattered fragments before shutdown. The global Internet was intentionally severed by"," ",h.jsx("span",{className:"text-emerald-400 font-bold",children:"OMEGA Directive Zero"})," to contain a polymorphic AI worm. Emergency mesh relays have now restored all 6 core services."]}),h.jsx("div",{className:"mb-4 text-left",children:h.jsx(dg,{onNavigate:()=>t(!1)})}),h.jsxs("div",{className:"bg-[#03060c] border border-cyber-border p-3 text-left text-xs mb-5",children:[h.jsxs("div",{className:"flex items-center text-cyber-cyan font-bold text-[10px] border-b border-cyber-border/60 pb-1.5 mb-2",children:[h.jsx(cf,{className:"w-3.5 h-3.5 mr-1.5"})," OFFICIAL ARCHIVE CLASSIFICATION"]}),h.jsxs("div",{className:"grid grid-cols-2 gap-1.5 text-slate-400 text-[11px]",children:[h.jsxs("div",{children:["WITNESS: ",h.jsx("span",{className:"text-white",children:s.engineer.name})]}),h.jsxs("div",{children:["VAULT: ",h.jsx("span",{className:"text-white",children:s.vault.name})]}),h.jsxs("div",{children:["THREAT: ",h.jsx("span",{className:"text-white",children:"Polymorphic Autonomous Worm"})]}),h.jsxs("div",{children:["NETWORK: ",h.jsx("span",{className:"text-emerald-400 font-bold",children:"ALL 6 SERVICES REVIVED"})]})]})]}),h.jsxs("div",{className:"flex flex-col sm:flex-row items-center justify-center gap-3",children:[h.jsx("button",{onClick:()=>{lt.playClick(),t(!1),r(!0)},className:"w-full sm:w-auto px-5 py-2.5 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition",children:"REVIEW REVIVED NETWORK & LOCKER"}),h.jsxs("button",{onClick:o,className:"w-full sm:w-auto px-5 py-2.5 bg-[#0a1324] hover:bg-[#14233f] border border-cyber-border text-white font-bold text-xs transition flex items-center justify-center space-x-1.5",children:[h.jsx(of,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"PLAY NEW SEED"})]})]})]})}):null}function k_({isOpen:s,onClose:e}){const{difficulty:t,changeDifficulty:r,regenerateNewMystery:o,is3DMode:l,setIs3DMode:u,isAudioMuted:f,toggleMute:p}=Jn();if(!s)return null;const m=[{id:"easy",label:"EASY // RECON CADET",icon:K0,timer:"60:00 TIMER",color:"border-emerald-500 text-emerald-300",activeBg:"bg-emerald-950/60",desc:"60-minute network survivability. Simplified deciphering, direct clue hints, and quick-fill assistant enabled."},{id:"medium",label:"MEDIUM // INVESTIGATOR",icon:ug,timer:"47:12 TIMER",color:"border-cyber-cyan text-cyber-cyan",activeBg:"bg-cyan-950/60",desc:"Standard 47:12 shutdown clock. Binary buffer descrambler minigames and balanced cryptographic deduction."},{id:"hard",label:"HARD // BLACK-HAT SYSADMIN",icon:E_,timer:"30:00 TIMER",color:"border-red-500 text-red-400",activeBg:"bg-red-950/60",desc:"30-minute blackout countdown. Scrambled packet noise, zero auto-fill shortcuts, strict manual cipher input."}];return h.jsx("div",{className:"fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 font-mono select-none",children:h.jsxs("div",{className:"max-w-xl w-full bg-[#050914] border-2 border-cyber-cyan/60 p-6 shadow-[0_0_50px_rgba(6,182,212,0.2)] relative text-slate-200",children:[h.jsx("div",{className:"absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyber-cyan"}),h.jsx("div",{className:"absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyber-cyan"}),h.jsx("div",{className:"absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyber-cyan"}),h.jsx("div",{className:"absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyber-cyan"}),h.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-cyber-border mb-4",children:[h.jsxs("div",{className:"flex items-center space-x-2 text-cyber-cyan",children:[h.jsx(X0,{className:"w-4 h-4 animate-spin",style:{animationDuration:"12s"}}),h.jsx("h3",{className:"font-bold text-xs tracking-widest text-white uppercase",children:"SYSTEM_CONFIG // DIFFICULTY_MATRIX"})]}),h.jsx("button",{onClick:()=>{lt.playClick(),e()},className:"p-1 border border-cyber-border hover:border-cyber-cyan text-slate-400 hover:text-white",children:h.jsx(uf,{className:"w-4 h-4"})})]}),h.jsxs("div",{className:"space-y-3 mb-5",children:[h.jsx("label",{className:"text-[11px] font-bold text-cyber-cyan block tracking-wider",children:"SELECT SIMULATION DIFFICULTY:"}),h.jsx("div",{className:"space-y-2",children:m.map(_=>{const S=(t==null?void 0:t.id)===_.id,y=_.icon;return h.jsxs("div",{onClick:()=>{lt.playClick(),r(_.id)},className:`p-3.5 border cursor-pointer transition flex items-start space-x-3 ${S?`${_.color} ${_.activeBg}`:"border-cyber-border/70 bg-[#070d1a] hover:border-slate-500 text-slate-400"}`,children:[h.jsx(y,{className:`w-5 h-5 shrink-0 mt-0.5 ${S?"":"text-slate-500"}`}),h.jsxs("div",{className:"flex-1 text-xs",children:[h.jsxs("div",{className:"flex items-center justify-between mb-1",children:[h.jsx("span",{className:"font-bold text-white tracking-wide",children:_.label}),h.jsx("span",{className:"text-[10px] font-bold px-2 py-0.5 bg-black/60 border border-current",children:_.timer})]}),h.jsx("p",{className:"text-[11px] leading-relaxed text-slate-300 font-sans",children:_.desc})]})]},_.id)})})]}),h.jsxs("div",{className:"p-3 bg-[#070d1a] border border-cyber-border mb-5 flex items-center justify-between",children:[h.jsxs("div",{className:"text-xs",children:[h.jsx("span",{className:"font-bold text-white block",children:"RE-SEED PROCEDURAL MYSTERY"}),h.jsx("span",{className:"text-[11px] text-slate-400 font-sans",children:"Randomizes engineers, passwords, coordinates & keys."})]}),h.jsxs("button",{onClick:()=>{o(),e()},className:"px-3.5 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyber-cyan text-cyan-300 text-xs font-bold transition flex items-center space-x-1.5 shrink-0",children:[h.jsx(of,{className:"w-3.5 h-3.5"}),h.jsx("span",{children:"NEW SEED"})]})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-3 text-xs",children:[h.jsxs("button",{onClick:p,className:`p-2.5 border flex items-center justify-center space-x-2 transition ${f?"bg-red-950/40 border-red-500/50 text-red-300":"bg-[#081020] border-cyber-border text-cyber-cyan"}`,children:[h.jsx(sg,{className:"w-4 h-4"}),h.jsxs("span",{children:["SFX: ",f?"MUTED":"ENABLED"]})]}),h.jsxs("button",{onClick:()=>u(!l),className:`p-2.5 border flex items-center justify-center space-x-2 transition ${l?"bg-cyan-950/40 border-cyber-cyan text-cyber-cyan font-bold":"bg-[#081020] border-cyber-border text-slate-400"}`,children:[h.jsx(u0,{className:"w-4 h-4"}),h.jsxs("span",{children:["3D_GRID: ",l?"ACTIVE":"OFF"]})]})]}),h.jsx("div",{className:"mt-5 pt-3 border-t border-cyber-border flex justify-end",children:h.jsx("button",{onClick:e,className:"px-5 py-2 bg-cyber-cyan hover:bg-cyan-400 text-black font-bold text-xs transition",children:"APPLY & RESUME"})})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ff="187",B_=0,im=1,z_=2,wl=1,H_=2,Fa=3,Kr=0,jn=1,Qi=2,zs=0,za=1,rm=2,sm=3,am=4,G_=5,Bs=100,V_=101,W_=102,j_=103,X_=104,$_=200,q_=201,Y_=202,K_=203,fg=204,hg=205,Z_=206,Q_=207,J_=208,ey=209,ty=210,ny=211,iy=212,ry=213,sy=214,cd=0,ud=1,dd=2,Ha=3,fd=4,hd=5,pd=6,md=7,pg=0,ay=1,oy=2,er=0,mg=1,gg=2,xg=3,vg=4,_g=5,yg=6,Sg=7,Mg=300,Gs=301,Ga=302,Lu=303,Du=304,gd=1e3,Ji=1001,xd=1002,bn=1003,ly=1004,tl=1005,Wn=1006,Iu=1007,Ar=1008,li=1009,Eg=1010,bg=1011,Va=1012,hf=1013,Fi=1014,Ii=1015,ki=1016,pf=1017,mf=1018,Vs=1020,wg=35902,Tg=35899,Ag=1021,Cg=1022,Ui=1023,Rr=1026,Cr=1027,Rg=1028,gf=1029,Zr=1030,xf=1031,vf=1033,Tl=33776,Al=33777,Cl=33778,Rl=33779,vd=35840,_d=35841,yd=35842,Sd=35843,Md=36196,Ed=37492,bd=37496,wd=37488,Td=37489,Dl=37490,Ad=37491,Cd=37808,Rd=37809,Nd=37810,Pd=37811,Ld=37812,Dd=37813,Id=37814,Ud=37815,Od=37816,Fd=37817,kd=37818,Bd=37819,zd=37820,Hd=37821,Gd=36492,Vd=36494,Wd=36495,jd=36283,Xd=36284,Il=36285,$d=36286,cy=3200,om=0,uy=1,Tr="",oi="srgb",Ul="srgb-linear",Ol="linear",Ht="srgb",Uu=7680,dy=519,fy=512,hy=513,py=514,Ng=515,my=516,gy=517,Pg=518,Lg=519,xy=35044,lm="300 es",Si=2e3,Fl=2001;function vy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function kl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _y(){const s=kl("canvas");return s.style.display="block",s}const cm={};function um(...s){const e="THREE."+s.shift();console.log(e,...s)}function Dg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ft(...s){s=Dg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ut(...s){s=Dg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Nl(...s){const e=s.join(" ");e in cm||(cm[e]=!0,ft(...s))}function yy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const Sy={[cd]:cd,[dd]:pd,[fd]:fd,[Ha]:hd,[ud]:ud,[pd]:dd,[md]:md,[hd]:Ha};class es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=Math.PI/180,qd=180/Math.PI;function Wa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function My(s,e){return(s%e+e)%e}function Fu(s,e,t){return(1-t)*s+t*e}function Ey(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _f(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function by(s,e){if(e.constructor===Float32Array)return s;const t=_f(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function wy(s,e){if(e.constructor===Float32Array)return s;const t=_f(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const wf=class wf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Ct(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;let Ot=wf;class Xs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let p=r[o+0],m=r[o+1],_=r[o+2],S=r[o+3],y=l[u+0],E=l[u+1],M=l[u+2],C=l[u+3];if(S!==C||p!==y||m!==E||_!==M){let x=p*y+m*E+_*M+S*C;x<0&&(y=-y,E=-E,M=-M,C=-C,x=-x);let v=1-f;if(x<.9995){const N=Math.acos(x),F=Math.sin(N);v=Math.sin(v*N)/F,f=Math.sin(f*N)/F,p=p*v+y*f,m=m*v+E*f,_=_*v+M*f,S=S*v+C*f}else{p=p*v+y*f,m=m*v+E*f,_=_*v+M*f,S=S*v+C*f;const N=1/Math.sqrt(p*p+m*m+_*_+S*S);p*=N,m*=N,_*=N,S*=N}}e[t]=p,e[t+1]=m,e[t+2]=_,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],p=r[o+1],m=r[o+2],_=r[o+3],S=l[u],y=l[u+1],E=l[u+2],M=l[u+3];return e[t]=f*M+_*S+p*E-m*y,e[t+1]=p*M+_*y+m*S-f*E,e[t+2]=m*M+_*E+f*y-p*S,e[t+3]=_*M-f*S-p*y-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,p=Math.sin,m=f(r/2),_=f(o/2),S=f(l/2),y=p(r/2),E=p(o/2),M=p(l/2);switch(u){case"XYZ":this._x=y*_*S+m*E*M,this._y=m*E*S-y*_*M,this._z=m*_*M+y*E*S,this._w=m*_*S-y*E*M;break;case"YXZ":this._x=y*_*S+m*E*M,this._y=m*E*S-y*_*M,this._z=m*_*M-y*E*S,this._w=m*_*S+y*E*M;break;case"ZXY":this._x=y*_*S-m*E*M,this._y=m*E*S+y*_*M,this._z=m*_*M+y*E*S,this._w=m*_*S-y*E*M;break;case"ZYX":this._x=y*_*S-m*E*M,this._y=m*E*S+y*_*M,this._z=m*_*M-y*E*S,this._w=m*_*S+y*E*M;break;case"YZX":this._x=y*_*S+m*E*M,this._y=m*E*S+y*_*M,this._z=m*_*M-y*E*S,this._w=m*_*S-y*E*M;break;case"XZY":this._x=y*_*S-m*E*M,this._y=m*E*S-y*_*M,this._z=m*_*M+y*E*S,this._w=m*_*S+y*E*M;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],p=t[9],m=t[2],_=t[6],S=t[10],y=r+f+S;if(y>0){const E=.5/Math.sqrt(y+1);this._w=.25/E,this._x=(_-p)*E,this._y=(l-m)*E,this._z=(u-o)*E}else if(r>f&&r>S){const E=2*Math.sqrt(1+r-f-S);this._w=(_-p)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+m)/E}else if(f>S){const E=2*Math.sqrt(1+f-r-S);this._w=(l-m)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(p+_)/E}else{const E=2*Math.sqrt(1+S-r-f);this._w=(u-o)/E,this._x=(l+m)/E,this._y=(p+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,p=t._y,m=t._z,_=t._w;return this._x=r*_+u*f+o*m-l*p,this._y=o*_+u*p+l*f-r*m,this._z=l*_+u*m+r*p-o*f,this._w=u*_-r*f-o*p-l*m,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,u=-u,f=-f);let p=1-t;if(f<.9995){const m=Math.acos(f),_=Math.sin(m);p=Math.sin(p*m)/_,t=Math.sin(t*m)/_,this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this._onChangeCallback()}else this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tf=class Tf{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,p=e.w,m=2*(u*o-f*r),_=2*(f*t-l*o),S=2*(l*r-u*t);return this.x=t+p*m+u*S-f*_,this.y=r+p*_+f*m-l*S,this.z=o+p*S+l*_-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,p=t.z;return this.x=o*p-l*f,this.y=l*u-r*p,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Ct(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tf.prototype.isVector3=!0;let le=Tf;const ku=new le,dm=new Xs,Af=class Af{constructor(e,t,r,o,l,u,f,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,p,m)}set(e,t,r,o,l,u,f,p,m){const _=this.elements;return _[0]=e,_[1]=o,_[2]=f,_[3]=t,_[4]=l,_[5]=p,_[6]=r,_[7]=u,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],p=r[6],m=r[1],_=r[4],S=r[7],y=r[2],E=r[5],M=r[8],C=o[0],x=o[3],v=o[6],N=o[1],F=o[4],L=o[7],U=o[2],O=o[5],w=o[8];return l[0]=u*C+f*N+p*U,l[3]=u*x+f*F+p*O,l[6]=u*v+f*L+p*w,l[1]=m*C+_*N+S*U,l[4]=m*x+_*F+S*O,l[7]=m*v+_*L+S*w,l[2]=y*C+E*N+M*U,l[5]=y*x+E*F+M*O,l[8]=y*v+E*L+M*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],m=e[7],_=e[8];return t*u*_-t*f*m-r*l*_+r*f*p+o*l*m-o*u*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],m=e[7],_=e[8],S=_*u-f*m,y=f*p-_*l,E=m*l-u*p,M=t*S+r*y+o*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/M;return e[0]=S*C,e[1]=(o*m-_*r)*C,e[2]=(f*r-o*u)*C,e[3]=y*C,e[4]=(_*t-o*p)*C,e[5]=(o*l-f*t)*C,e[6]=E*C,e[7]=(r*p-m*t)*C,e[8]=(u*t-r*l)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const p=Math.cos(l),m=Math.sin(l);return this.set(r*p,r*m,-r*(p*u+m*f)+u+e,-o*m,o*p,-o*(-m*u+p*f)+f+t,0,0,1),this}scale(e,t){return Nl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return Nl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return Nl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Af.prototype.isMatrix3=!0;let gt=Af;const Bu=new gt,fm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ty(){const s={enabled:!0,workingColorSpace:Ul,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ht&&(o.r=tr(o.r),o.g=tr(o.g),o.b=tr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ht&&(o.r=Hs(o.r),o.g=Hs(o.g),o.b=Hs(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Tr?Ol:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Ul]:{primaries:e,whitePoint:r,transfer:Ol,toXYZ:fm,fromXYZ:hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:r,transfer:Ht,toXYZ:fm,fromXYZ:hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),s}const At=Ty();function tr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let As;class Ay{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{As===void 0&&(As=kl("canvas")),As.width=e.width,As.height=e.height;const o=As.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=As}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=tr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(tr(t[r]/255)*255):t[r]=tr(t[r]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cy=0;class yf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(zu(o[u].image)):l.push(zu(o[u]))}else l=zu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function zu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ay.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let Ry=0;const Hu=new le;class On extends es{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=Ji,o=Ji,l=Wn,u=Ar,f=Ui,p=li,m=On.DEFAULT_ANISOTROPY,_=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Wa(),this.name="",this.source=new yf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gd:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case xd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gd:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case xd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Mg;On.DEFAULT_ANISOTROPY=1;const Cf=class Cf{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const p=e.elements,m=p[0],_=p[4],S=p[8],y=p[1],E=p[5],M=p[9],C=p[2],x=p[6],v=p[10];if(Math.abs(_-y)<.01&&Math.abs(S-C)<.01&&Math.abs(M-x)<.01){if(Math.abs(_+y)<.1&&Math.abs(S+C)<.1&&Math.abs(M+x)<.1&&Math.abs(m+E+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const F=(m+1)/2,L=(E+1)/2,U=(v+1)/2,O=(_+y)/4,w=(S+C)/4,P=(M+x)/4;return F>L&&F>U?F<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(F),o=O/r,l=w/r):L>U?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=O/o,l=P/o):U<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(U),r=w/l,o=P/l),this.set(r,o,l,t),this}let N=Math.sqrt((x-M)*(x-M)+(S-C)*(S-C)+(y-_)*(y-_));return Math.abs(N)<.001&&(N=1),this.x=(x-M)/N,this.y=(S-C)/N,this.z=(y-_)/N,this.w=Math.acos((m+E+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cf.prototype.isVector4=!0;let nn=Cf;class Ny extends es{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new On({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new yf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends Ny{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Ig extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Py extends On{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vl=class Vl{constructor(e,t,r,o,l,u,f,p,m,_,S,y,E,M,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,p,m,_,S,y,E,M,C,x)}set(e,t,r,o,l,u,f,p,m,_,S,y,E,M,C,x){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=l,v[5]=u,v[9]=f,v[13]=p,v[2]=m,v[6]=_,v[10]=S,v[14]=y,v[3]=E,v[7]=M,v[11]=C,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vl().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Cs.setFromMatrixColumn(e,0).length(),l=1/Cs.setFromMatrixColumn(e,1).length(),u=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),p=Math.cos(o),m=Math.sin(o),_=Math.cos(l),S=Math.sin(l);if(e.order==="XYZ"){const y=u*_,E=u*S,M=f*_,C=f*S;t[0]=p*_,t[4]=-p*S,t[8]=m,t[1]=E+M*m,t[5]=y-C*m,t[9]=-f*p,t[2]=C-y*m,t[6]=M+E*m,t[10]=u*p}else if(e.order==="YXZ"){const y=p*_,E=p*S,M=m*_,C=m*S;t[0]=y+C*f,t[4]=M*f-E,t[8]=u*m,t[1]=u*S,t[5]=u*_,t[9]=-f,t[2]=E*f-M,t[6]=C+y*f,t[10]=u*p}else if(e.order==="ZXY"){const y=p*_,E=p*S,M=m*_,C=m*S;t[0]=y-C*f,t[4]=-u*S,t[8]=M+E*f,t[1]=E+M*f,t[5]=u*_,t[9]=C-y*f,t[2]=-u*m,t[6]=f,t[10]=u*p}else if(e.order==="ZYX"){const y=u*_,E=u*S,M=f*_,C=f*S;t[0]=p*_,t[4]=M*m-E,t[8]=y*m+C,t[1]=p*S,t[5]=C*m+y,t[9]=E*m-M,t[2]=-m,t[6]=f*p,t[10]=u*p}else if(e.order==="YZX"){const y=u*p,E=u*m,M=f*p,C=f*m;t[0]=p*_,t[4]=C-y*S,t[8]=M*S+E,t[1]=S,t[5]=u*_,t[9]=-f*_,t[2]=-m*_,t[6]=E*S+M,t[10]=y-C*S}else if(e.order==="XZY"){const y=u*p,E=u*m,M=f*p,C=f*m;t[0]=p*_,t[4]=-S,t[8]=m*_,t[1]=y*S+C,t[5]=u*_,t[9]=E*S-M,t[2]=M*S-E,t[6]=f*_,t[10]=C*S+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ly,e,Dy)}lookAt(e,t,r){const o=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),yr.crossVectors(r,Zn),yr.lengthSq()===0&&(Math.abs(r.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),yr.crossVectors(r,Zn)),yr.normalize(),nl.crossVectors(Zn,yr),o[0]=yr.x,o[4]=nl.x,o[8]=Zn.x,o[1]=yr.y,o[5]=nl.y,o[9]=Zn.y,o[2]=yr.z,o[6]=nl.z,o[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],p=r[8],m=r[12],_=r[1],S=r[5],y=r[9],E=r[13],M=r[2],C=r[6],x=r[10],v=r[14],N=r[3],F=r[7],L=r[11],U=r[15],O=o[0],w=o[4],P=o[8],K=o[12],z=o[1],q=o[5],ee=o[9],de=o[13],W=o[2],ae=o[6],pe=o[10],Z=o[14],Q=o[3],Y=o[7],D=o[11],b=o[15];return l[0]=u*O+f*z+p*W+m*Q,l[4]=u*w+f*q+p*ae+m*Y,l[8]=u*P+f*ee+p*pe+m*D,l[12]=u*K+f*de+p*Z+m*b,l[1]=_*O+S*z+y*W+E*Q,l[5]=_*w+S*q+y*ae+E*Y,l[9]=_*P+S*ee+y*pe+E*D,l[13]=_*K+S*de+y*Z+E*b,l[2]=M*O+C*z+x*W+v*Q,l[6]=M*w+C*q+x*ae+v*Y,l[10]=M*P+C*ee+x*pe+v*D,l[14]=M*K+C*de+x*Z+v*b,l[3]=N*O+F*z+L*W+U*Q,l[7]=N*w+F*q+L*ae+U*Y,l[11]=N*P+F*ee+L*pe+U*D,l[15]=N*K+F*de+L*Z+U*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],p=e[9],m=e[13],_=e[2],S=e[6],y=e[10],E=e[14],M=e[3],C=e[7],x=e[11],v=e[15],N=p*E-m*y,F=f*E-m*S,L=f*y-p*S,U=u*E-m*_,O=u*y-p*_,w=u*S-f*_;return t*(C*N-x*F+v*L)-r*(M*N-x*U+v*O)+o*(M*F-C*U+v*w)-l*(M*L-C*O+x*w)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],f=e[9],p=e[2],m=e[6],_=e[10];return t*(u*_-f*m)-r*(l*_-f*p)+o*(l*m-u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],m=e[7],_=e[8],S=e[9],y=e[10],E=e[11],M=e[12],C=e[13],x=e[14],v=e[15],N=t*f-r*u,F=t*p-o*u,L=t*m-l*u,U=r*p-o*f,O=r*m-l*f,w=o*m-l*p,P=_*C-S*M,K=_*x-y*M,z=_*v-E*M,q=S*x-y*C,ee=S*v-E*C,de=y*v-E*x,W=N*de-F*ee+L*q+U*z-O*K+w*P;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ae=1/W;return e[0]=(f*de-p*ee+m*q)*ae,e[1]=(o*ee-r*de-l*q)*ae,e[2]=(C*w-x*O+v*U)*ae,e[3]=(y*O-S*w-E*U)*ae,e[4]=(p*z-u*de-m*K)*ae,e[5]=(t*de-o*z+l*K)*ae,e[6]=(x*L-M*w-v*F)*ae,e[7]=(_*w-y*L+E*F)*ae,e[8]=(u*ee-f*z+m*P)*ae,e[9]=(r*z-t*ee-l*P)*ae,e[10]=(M*O-C*L+v*N)*ae,e[11]=(S*L-_*O-E*N)*ae,e[12]=(f*K-u*q-p*P)*ae,e[13]=(t*q-r*K+o*P)*ae,e[14]=(C*F-M*U-x*N)*ae,e[15]=(_*U-S*F+y*N)*ae,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,p=e.z,m=l*u,_=l*f;return this.set(m*u+r,m*f-o*p,m*p+o*f,0,m*f+o*p,_*f+r,_*p-o*u,0,m*p-o*f,_*p+o*u,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,p=t._w,m=l+l,_=u+u,S=f+f,y=l*m,E=l*_,M=l*S,C=u*_,x=u*S,v=f*S,N=p*m,F=p*_,L=p*S,U=r.x,O=r.y,w=r.z;return o[0]=(1-(C+v))*U,o[1]=(E+L)*U,o[2]=(M-F)*U,o[3]=0,o[4]=(E-L)*O,o[5]=(1-(y+v))*O,o[6]=(x+N)*O,o[7]=0,o[8]=(M+F)*w,o[9]=(x-N)*w,o[10]=(1-(y+C))*w,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Cs.set(o[0],o[1],o[2]).length();const f=Cs.set(o[4],o[5],o[6]).length(),p=Cs.set(o[8],o[9],o[10]).length();l<0&&(u=-u),gi.copy(this);const m=1/u,_=1/f,S=1/p;return gi.elements[0]*=m,gi.elements[1]*=m,gi.elements[2]*=m,gi.elements[4]*=_,gi.elements[5]*=_,gi.elements[6]*=_,gi.elements[8]*=S,gi.elements[9]*=S,gi.elements[10]*=S,t.setFromRotationMatrix(gi),r.x=u,r.y=f,r.z=p,this}makePerspective(e,t,r,o,l,u,f=Si,p=!1){const m=this.elements,_=2*l/(t-e),S=2*l/(r-o),y=(t+e)/(t-e),E=(r+o)/(r-o);let M,C;if(p)M=l/(u-l),C=u*l/(u-l);else if(f===Si)M=-(u+l)/(u-l),C=-2*u*l/(u-l);else if(f===Fl)M=-u/(u-l),C=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return m[0]=_,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=S,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=Si,p=!1){const m=this.elements,_=2/(t-e),S=2/(r-o),y=-(t+e)/(t-e),E=-(r+o)/(r-o);let M,C;if(p)M=1/(u-l),C=u/(u-l);else if(f===Si)M=-2/(u-l),C=-(u+l)/(u-l);else if(f===Fl)M=-1/(u-l),C=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return m[0]=_,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=S,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=M,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Vl.prototype.isMatrix4=!0;let rn=Vl;const Cs=new le,gi=new rn,Ly=new le(0,0,0),Dy=new le(1,1,1),yr=new le,nl=new le,Zn=new le,pm=new rn,mm=new Xs;class Qr{constructor(e=0,t=0,r=0,o=Qr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],p=o[1],m=o[5],_=o[9],S=o[2],y=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(f,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-S,l),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-S,E),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Ct(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(y,E),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-S,l)):(this._x=0,this._y=Math.atan2(f,E));break;case"XZY":this._z=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-_,E),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qr.DEFAULT_ORDER="XYZ";class Ug{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Iy=0;const gm=new le,Rs=new Xs,$i=new rn,il=new le,Na=new le,Uy=new le,Oy=new Xs,xm=new le(1,0,0),vm=new le(0,1,0),_m=new le(0,0,1),ym={type:"added"},Fy={type:"removed"},Ns={type:"childadded",child:null},Gu={type:"childremoved",child:null};class Fn extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fn.DEFAULT_UP.clone();const e=new le,t=new Qr,r=new Xs,o=new le(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new rn},normalMatrix:{value:new gt}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ug,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(xm,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(_m,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xm,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(_m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?il.copy(e):il.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Na,il,this.up):$i.lookAt(il,Na,this.up),this.quaternion.setFromRotationMatrix($i),o&&($i.extractRotation(o.matrixWorld),Rs.setFromRotationMatrix($i),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ym),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fy),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ym),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,Uy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,Oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const S=p[m];l(e.shapes,S)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,m=this.material.length;p<m;p++)f.push(l(e.materials,this.material[p]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(l(e.animations,p))}}if(t){const f=u(e.geometries),p=u(e.materials),m=u(e.textures),_=u(e.images),S=u(e.shapes),y=u(e.skeletons),E=u(e.animations),M=u(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),S.length>0&&(r.shapes=S),y.length>0&&(r.skeletons=y),E.length>0&&(r.animations=E),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(f){const p=[];for(const m in f){const _=f[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Fn.DEFAULT_UP=new le(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ka extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ky={type:"move"};class Vu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ka,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ka,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ka,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const C of e.hand.values()){const x=t.getJointPose(C,r),v=this._getHandJoint(m,C);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const _=m.joints["index-finger-tip"],S=m.joints["thumb-tip"],y=_.position.distanceTo(S.position),E=.02,M=.005;m.inputState.pinching&&y>E+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=E-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ka;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Wu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Rt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=My(e,1),t=Ct(t,0,1),r=Ct(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Wu(u,l,e+1/3),this.g=Wu(u,l,e),this.b=Wu(u,l,e-1/3)}return At.colorSpaceToWorking(this,o),this}setStyle(e,t=oi){function r(l){l!==void 0&&parseFloat(l)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const r=Og[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return At.workingToColorSpace(Pn.copy(this),e),Math.round(Ct(Pn.r*255,0,255))*65536+Math.round(Ct(Pn.g*255,0,255))*256+Math.round(Ct(Pn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Pn.copy(this),t);const r=Pn.r,o=Pn.g,l=Pn.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let p,m;const _=(f+u)/2;if(f===u)p=0,m=0;else{const S=u-f;switch(m=_<=.5?S/(u+f):S/(2-u-f),u){case r:p=(o-l)/S+(o<l?6:0);break;case o:p=(l-r)/S+2;break;case l:p=(r-o)/S+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=oi){At.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,r=Pn.g,o=Pn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(rl);const r=Fu(Sr.h,rl.h,t),o=Fu(Sr.s,rl.s,t),l=Fu(Sr.l,rl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Rt;Rt.NAMES=Og;class Sf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(e),this.density=t}clone(){return new Sf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class By extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qr,this.environmentIntensity=1,this.environmentRotation=new Qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new le,qi=new le,ju=new le,Yi=new le,Ps=new le,Ls=new le,Sm=new le,Xu=new le,$u=new le,qu=new le,Yu=new nn,Ku=new nn,Zu=new nn;class yi{constructor(e=new le,t=new le,r=new le){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){xi.subVectors(o,t),qi.subVectors(r,t),ju.subVectors(e,t);const u=xi.dot(xi),f=xi.dot(qi),p=xi.dot(ju),m=qi.dot(qi),_=qi.dot(ju),S=u*m-f*f;if(S===0)return l.set(0,0,0),null;const y=1/S,E=(m*p-f*_)*y,M=(u*_-f*p)*y;return l.set(1-E-M,M,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,r,o,l,u,f,p){return this.getBarycoord(e,t,r,o,Yi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Yi.x),p.addScaledVector(u,Yi.y),p.addScaledVector(f,Yi.z),p)}static getInterpolatedAttribute(e,t,r,o,l,u){return Yu.setScalar(0),Ku.setScalar(0),Zu.setScalar(0),Yu.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,r),Zu.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Yu,l.x),u.addScaledVector(Ku,l.y),u.addScaledVector(Zu,l.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),qi.subVectors(e,t),xi.cross(qi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return yi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;Ps.subVectors(o,r),Ls.subVectors(l,r),Xu.subVectors(e,r);const p=Ps.dot(Xu),m=Ls.dot(Xu);if(p<=0&&m<=0)return t.copy(r);$u.subVectors(e,o);const _=Ps.dot($u),S=Ls.dot($u);if(_>=0&&S<=_)return t.copy(o);const y=p*S-_*m;if(y<=0&&p>=0&&_<=0&&p-_>0)return u=p/(p-_),t.copy(r).addScaledVector(Ps,u);qu.subVectors(e,l);const E=Ps.dot(qu),M=Ls.dot(qu);if(M>=0&&E<=M)return t.copy(l);const C=E*m-p*M;if(C<=0&&m>=0&&M<=0)return f=m/(m-M),t.copy(r).addScaledVector(Ls,f);const x=_*M-E*S;if(x<=0&&S-_>=0&&E-M>=0)return Sm.subVectors(l,o),f=(S-_)/(S-_+(E-M)),t.copy(o).addScaledVector(Sm,f);const v=1/(x+C+y);return u=C*v,f=y*v,t.copy(r).addScaledVector(Ps,u).addScaledVector(Ls,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ja{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),sl.copy(r.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),al.subVectors(this.max,Pa),Ds.subVectors(e.a,Pa),Is.subVectors(e.b,Pa),Us.subVectors(e.c,Pa),Mr.subVectors(Is,Ds),Er.subVectors(Us,Is),jr.subVectors(Ds,Us);let t=[0,-Mr.z,Mr.y,0,-Er.z,Er.y,0,-jr.z,jr.y,Mr.z,0,-Mr.x,Er.z,0,-Er.x,jr.z,0,-jr.x,-Mr.y,Mr.x,0,-Er.y,Er.x,0,-jr.y,jr.x,0];return!Qu(t,Ds,Is,Us,al)||(t=[1,0,0,0,1,0,0,0,1],!Qu(t,Ds,Is,Us,al))?!1:(ol.crossVectors(Mr,Er),t=[ol.x,ol.y,ol.z],Qu(t,Ds,Is,Us,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new le,new le,new le,new le,new le,new le,new le,new le],vi=new le,sl=new ja,Ds=new le,Is=new le,Us=new le,Mr=new le,Er=new le,jr=new le,Pa=new le,al=new le,ol=new le,Xr=new le;function Qu(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Xr.fromArray(s,l);const f=o.x*Math.abs(Xr.x)+o.y*Math.abs(Xr.y)+o.z*Math.abs(Xr.z),p=e.dot(Xr),m=t.dot(Xr),_=r.dot(Xr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>f)return!1}return!0}const cn=new le,ll=new Ot;let zy=0;class Yr extends es{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=xy,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?_f(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):by(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):wy(e,this.array)}}class Fg extends Yr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class kg extends Yr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Ln extends Yr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Hy=new ja,La=new le,Ju=new le;class Wl{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Hy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);const t=La.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(La,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(Ju)),this.expandByPoint(La.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gy=0;const ai=new rn,ed=new Fn,Os=new le,Qn=new ja,Da=new ja,yn=new le;class Mi extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vy(e)?kg:Fg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new gt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,r){return ai.makeTranslation(e,t,r),this.applyMatrix4(ai),this}scale(e,t,r){return ai.makeScale(e,t,r),this.applyMatrix4(ai),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ln(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Qn.setFromBufferAttribute(l),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Da.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(Qn.min,Da.min),Qn.expandByPoint(yn),yn.addVectors(Qn.max,Da.max),Qn.expandByPoint(yn)):(Qn.expandByPoint(Da.min),Qn.expandByPoint(Da.max))}Qn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)yn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(yn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],p=this.morphTargetsRelative;for(let m=0,_=f.count;m<_;m++)yn.fromBufferAttribute(f,m),p&&(Os.fromBufferAttribute(e,m),yn.add(Os)),o=Math.max(o,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Yr(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],p=[],m=new Uint8Array(r.count);for(let K=0;K<r.count;K++)f[K]=new le,p[K]=new le;const _=new le,S=new le,y=new le,E=new Ot,M=new Ot,C=new Ot,x=new le,v=new le;function N(K,z,q){m[K]=m[z]=m[q]=1,_.fromBufferAttribute(r,K),S.fromBufferAttribute(r,z),y.fromBufferAttribute(r,q),E.fromBufferAttribute(l,K),M.fromBufferAttribute(l,z),C.fromBufferAttribute(l,q),S.sub(_),y.sub(_),M.sub(E),C.sub(E);const ee=1/(M.x*C.y-C.x*M.y);isFinite(ee)&&(x.copy(S).multiplyScalar(C.y).addScaledVector(y,-M.y).multiplyScalar(ee),v.copy(y).multiplyScalar(M.x).addScaledVector(S,-C.x).multiplyScalar(ee),f[K].add(x),f[z].add(x),f[q].add(x),p[K].add(v),p[z].add(v),p[q].add(v))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let K=0,z=F.length;K<z;++K){const q=F[K],ee=q.start,de=q.count;for(let W=ee,ae=ee+de;W<ae;W+=3)N(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const L=new le,U=new le,O=new le,w=new le;function P(K){O.fromBufferAttribute(o,K),w.copy(O);const z=f[K];L.copy(z),L.sub(O.multiplyScalar(O.dot(z))).normalize(),U.crossVectors(w,z);const ee=U.dot(p[K])<0?-1:1;u.setXYZW(K,L.x,L.y,L.z,ee)}for(let K=0,z=r.count;K<z;++K)m[K]&&P(K);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Yr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,E=r.count;y<E;y++)r.setXYZ(y,0,0,0);const o=new le,l=new le,u=new le,f=new le,p=new le,m=new le,_=new le,S=new le;if(e)for(let y=0,E=e.count;y<E;y+=3){const M=e.getX(y+0),C=e.getX(y+1),x=e.getX(y+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,C),u.fromBufferAttribute(t,x),_.subVectors(u,l),S.subVectors(o,l),_.cross(S),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,x),f.add(_),p.add(_),m.add(_),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let y=0,E=t.count;y<E;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),_.subVectors(u,l),S.subVectors(o,l),_.cross(S),r.setXYZ(y+0,_.x,_.y,_.z),r.setXYZ(y+1,_.x,_.y,_.z),r.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(f,p){const m=f.array,_=f.itemSize,S=f.normalized,y=new m.constructor(p.length*_);let E=0,M=0;for(let C=0,x=p.length;C<x;C++){f.isInterleavedBufferAttribute?E=p[C]*f.data.stride+f.offset:E=p[C]*_;for(let v=0;v<_;v++)y[M++]=m[E++]}return new Yr(y,_,S)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mi,r=this.index.array,o=this.attributes;for(const f in o){const p=o[f],m=e(p,r);t.setAttribute(f,m)}const l=this.morphAttributes;for(const f in l){const p=[],m=l[f];for(let _=0,S=m.length;_<S;_++){const y=m[_],E=e(y,r);p.push(E)}t.morphAttributes[f]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,p=u.length;f<p;f++){const m=u[f];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let S=0,y=m.length;S<y;S++){const E=m[S];_.push(E.toJSON(e.data))}_.length>0&&(o[p]=_,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const m in o){const _=o[m];this.setAttribute(m,_.clone(t))}const l=e.morphAttributes;for(const m in l){const _=[],S=l[m];for(let y=0,E=S.length;y<E;y++)_.push(S[y].clone(t));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,_=u.length;m<_;m++){const S=u[m];this.addGroup(S.start,S.count,S.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new le,Vy=new le,Wy=new gt;class wr{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=td.subVectors(r,t).cross(Vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(td),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Wy.getNormalMatrix(e),o=this.coplanarPoint(td).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jy=0;class Xa extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Wa(),this.name="",this.type="Material",this.blending=za,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fg,this.blendDst=hg,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uu,this.stencilZFail=Uu,this.stencilZPass=Uu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const p=l[f];delete p.metadata,u.push(p)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new wr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ot().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new le,nd=new le,cl=new le,ul=new le;class Bg{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){nd.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(nd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(cl),f=ul.dot(this.direction),p=-ul.dot(cl),m=ul.lengthSq(),_=Math.abs(1-u*u);let S,y,E,M;if(_>0)if(S=u*p-f,y=u*f-p,M=l*_,S>=0)if(y>=-M)if(y<=M){const C=1/_;S*=C,y*=C,E=S*(S+u*y+2*f)+y*(u*S+y+2*p)+m}else y=l,S=Math.max(0,-(u*y+f)),E=-S*S+y*(y+2*p)+m;else y=-l,S=Math.max(0,-(u*y+f)),E=-S*S+y*(y+2*p)+m;else y<=-M?(S=Math.max(0,-(-u*l+f)),y=S>0?-l:Math.min(Math.max(-l,-p),l),E=-S*S+y*(y+2*p)+m):y<=M?(S=0,y=Math.min(Math.max(-l,-p),l),E=y*(y+2*p)+m):(S=Math.max(0,-(u*l+f)),y=S>0?l:Math.min(Math.max(-l,-p),l),E=-S*S+y*(y+2*p)+m);else y=u>0?-l:l,S=Math.max(0,-(u*y+f)),E=-S*S+y*(y+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(nd).addScaledVector(cl,y),E}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const r=Zi.dot(this.direction),o=Zi.dot(Zi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,p=r+u;return p<0?null:f<0?this.at(p,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,p;const m=1/this.direction.x,_=1/this.direction.y,S=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,o=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,o=(e.min.x-y.x)*m),_>=0?(l=(e.min.y-y.y)*_,u=(e.max.y-y.y)*_):(l=(e.max.y-y.y)*_,u=(e.min.y-y.y)*_),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),S>=0?(f=(e.min.z-y.z)*S,p=(e.max.z-y.z)*S):(f=(e.max.z-y.z)*S,p=(e.min.z-y.z)*S),r>p||f>o)||((f>r||r!==r)&&(r=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,f=this.direction,p=f.x,m=f.y,_=f.z,S=e.x-u.x,y=e.y-u.y,E=e.z-u.z,M=t.x-u.x,C=t.y-u.y,x=t.z-u.z,v=r.x-u.x,N=r.y-u.y,F=r.z-u.z,L=Math.abs(p),U=Math.abs(m),O=Math.abs(_);let w,P,K,z,q,ee,de,W,ae,pe,Z,Q;if(L>=U&&L>=O?(K=p,ee=S,ae=M,Q=v,p>=0?(w=m,P=_,z=y,q=E,de=C,W=x,pe=N,Z=F):(w=_,P=m,z=E,q=y,de=x,W=C,pe=F,Z=N)):U>=O?(K=m,ee=y,ae=C,Q=N,m>=0?(w=_,P=p,z=E,q=S,de=x,W=M,pe=F,Z=v):(w=p,P=_,z=S,q=E,de=M,W=x,pe=v,Z=F)):(K=_,ee=E,ae=x,Q=F,_>=0?(w=p,P=m,z=S,q=y,de=M,W=C,pe=v,Z=N):(w=m,P=p,z=y,q=S,de=C,W=M,pe=N,Z=v)),K===0)return null;const Y=w/K,D=P/K,b=1/K,H=z-Y*ee,me=q-D*ee,j=de-Y*ae,oe=W-D*ae,fe=pe-Y*Q,xe=Z-D*Q,ue=fe*oe-xe*j,be=H*xe-me*fe,nt=j*me-oe*H;if(o){if(ue<0||be<0||nt<0)return null}else if((ue<0||be<0||nt<0)&&(ue>0||be>0||nt>0))return null;const ke=ue+be+nt;if(ke===0)return null;const Qe=b*(ue*ee+be*ae+nt*Q);return(ke>0?Qe<0:Qe>0)?null:this.at(Qe/ke,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yd extends Xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.combine=pg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mm=new rn,$r=new Bg,dl=new Wl,Em=new le,fl=new le,hl=new le,pl=new le,id=new le,ml=new le,bm=new le,gl=new le;class Nr extends Fn{constructor(e=new Mi,t=new Yd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){ml.set(0,0,0);for(let p=0,m=l.length;p<m;p++){const _=f[p],S=l[p];_!==0&&(id.fromBufferAttribute(S,e),u?ml.addScaledVector(id,_):ml.addScaledVector(id.sub(t),_))}t.add(ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),dl.copy(r.boundingSphere),dl.applyMatrix4(l),$r.copy(e.ray).recast(e.near),!(dl.containsPoint($r.origin)===!1&&($r.intersectSphere(dl,Em)===null||$r.origin.distanceToSquared(Em)>(e.far-e.near)**2))&&(Mm.copy(l).invert(),$r.copy(e.ray).applyMatrix4(Mm),!(r.boundingBox!==null&&$r.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,p=l.attributes.position,m=l.attributes.uv,_=l.attributes.uv1,S=l.attributes.normal,y=l.groups,E=l.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,C=y.length;M<C;M++){const x=y[M],v=u[x.materialIndex],N=Math.max(x.start,E.start),F=Math.min(f.count,Math.min(x.start+x.count,E.start+E.count));for(let L=N,U=F;L<U;L+=3){const O=f.getX(L),w=f.getX(L+1),P=f.getX(L+2);o=xl(this,v,e,r,m,_,S,O,w,P),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),C=Math.min(f.count,E.start+E.count);for(let x=M,v=C;x<v;x+=3){const N=f.getX(x),F=f.getX(x+1),L=f.getX(x+2);o=xl(this,u,e,r,m,_,S,N,F,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(u))for(let M=0,C=y.length;M<C;M++){const x=y[M],v=u[x.materialIndex],N=Math.max(x.start,E.start),F=Math.min(p.count,Math.min(x.start+x.count,E.start+E.count));for(let L=N,U=F;L<U;L+=3){const O=L,w=L+1,P=L+2;o=xl(this,v,e,r,m,_,S,O,w,P),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),C=Math.min(p.count,E.start+E.count);for(let x=M,v=C;x<v;x+=3){const N=x,F=x+1,L=x+2;o=xl(this,u,e,r,m,_,S,N,F,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Xy(s,e,t,r,o,l,u,f){let p;if(e.side===jn?p=r.intersectTriangle(u,l,o,!0,f):p=r.intersectTriangle(o,l,u,e.side===Kr,f),p===null)return null;gl.copy(f),gl.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(gl);return m<t.near||m>t.far?null:{distance:m,point:gl.clone(),object:s}}function xl(s,e,t,r,o,l,u,f,p,m){s.getVertexPosition(f,fl),s.getVertexPosition(p,hl),s.getVertexPosition(m,pl);const _=Xy(s,e,t,r,fl,hl,pl,bm);if(_){const S=new le;yi.getBarycoord(bm,fl,hl,pl,S),o&&(_.uv=yi.getInterpolatedAttribute(o,f,p,m,S,new Ot)),l&&(_.uv1=yi.getInterpolatedAttribute(l,f,p,m,S,new Ot)),u&&(_.normal=yi.getInterpolatedAttribute(u,f,p,m,S,new le),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const y={a:f,b:p,c:m,normal:new le,materialIndex:0};yi.getNormal(fl,hl,pl,y.normal),_.face=y,_.barycoord=S}return _}class $y extends On{constructor(e=null,t=1,r=1,o,l,u,f,p,m=bn,_=bn,S,y){super(null,u,f,p,m,_,o,l,S,y),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qr=new Wl,qy=new Ot(.5,.5),vl=new le;class Bl{constructor(e=new wr,t=new wr,r=new wr,o=new wr,l=new wr,u=new wr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Si,r=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],p=l[2],m=l[3],_=l[4],S=l[5],y=l[6],E=l[7],M=l[8],C=l[9],x=l[10],v=l[11],N=l[12],F=l[13],L=l[14],U=l[15];if(o[0].setComponents(m-u,E-_,v-M,U-N).normalize(),o[1].setComponents(m+u,E+_,v+M,U+N).normalize(),o[2].setComponents(m+f,E+S,v+C,U+F).normalize(),o[3].setComponents(m-f,E-S,v-C,U-F).normalize(),r)o[4].setComponents(p,y,x,L).normalize(),o[5].setComponents(m-p,E-y,v-x,U-L).normalize();else if(o[4].setComponents(m-p,E-y,v-x,U-L).normalize(),t===Si)o[5].setComponents(m+p,E+y,v+x,U+L).normalize();else if(t===Fl)o[5].setComponents(p,y,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);const t=qy.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(vl.x=o.normal.x>0?e.max.x:e.min.x,vl.y=o.normal.y>0?e.max.y:e.min.y,vl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wm=new rn;class Mf{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];wm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new Bl),r[o].setFromProjectionMatrix(wm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Bl),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Mf().copy(this)}}class jl extends Xa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zl=new le,Hl=new le,Tm=new rn,Ia=new Bg,_l=new Wl,rd=new le,Am=new le;class zg extends Fn{constructor(e=new Mi,t=new jl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)zl.fromBufferAttribute(t,o-1),Hl.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=zl.distanceTo(Hl);e.setAttribute("lineDistance",new Ln(r,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_l.copy(r.boundingSphere),_l.applyMatrix4(o),_l.radius+=l,e.ray.intersectsSphere(_l)===!1)return;Tm.copy(o).invert(),Ia.copy(e.ray).applyMatrix4(Tm);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,m=this.isLineSegments?2:1,_=r.index,y=r.attributes.position;if(_!==null){const E=Math.max(0,u.start),M=Math.min(_.count,u.start+u.count);for(let C=E,x=M-1;C<x;C+=m){const v=_.getX(C),N=_.getX(C+1),F=yl(this,e,Ia,p,v,N,C);F&&t.push(F)}if(this.isLineLoop){const C=_.getX(M-1),x=_.getX(E),v=yl(this,e,Ia,p,C,x,M-1);v&&t.push(v)}}else{const E=Math.max(0,u.start),M=Math.min(y.count,u.start+u.count);for(let C=E,x=M-1;C<x;C+=m){const v=yl(this,e,Ia,p,C,C+1,C);v&&t.push(v)}if(this.isLineLoop){const C=yl(this,e,Ia,p,M-1,E,M-1);C&&t.push(C)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function yl(s,e,t,r,o,l,u){const f=s.geometry.attributes.position;if(zl.fromBufferAttribute(f,o),Hl.fromBufferAttribute(f,l),t.distanceSqToSegment(zl,Hl,rd,Am)>r)return;rd.applyMatrix4(s.matrixWorld);const m=e.ray.origin.distanceTo(rd);if(!(m<e.near||m>e.far))return{distance:m,point:Am.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const Cm=new le,Rm=new le;class Yy extends zg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)Cm.fromBufferAttribute(t,o),Rm.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Cm.distanceTo(Rm);e.setAttribute("lineDistance",new Ln(r,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hg extends On{constructor(e=[],t=Gs,r,o,l,u,f,p,m,_){super(e,t,r,o,l,u,f,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ws extends On{constructor(e,t,r=Fi,o,l,u,f=bn,p=bn,m,_=Rr,S=1){if(_!==Rr&&_!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:t,depth:S};super(y,o,l,u,f,p,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Gg extends Ws{constructor(e,t=Fi,r=Gs,o,l,u=bn,f=bn,p,m=Rr){const _={width:e,height:e,depth:1},S=[_,_,_,_,_,_];super(e,e,t,r,o,l,u,f,p,m),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vg extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $a extends Mi{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const p=[],m=[],_=[],S=[];let y=0,E=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(p),this.setAttribute("position",new Ln(m,3)),this.setAttribute("normal",new Ln(_,3)),this.setAttribute("uv",new Ln(S,2));function M(C,x,v,N,F,L,U,O,w,P,K){const z=L/w,q=U/P,ee=L/2,de=U/2,W=O/2,ae=w+1,pe=P+1;let Z=0,Q=0;const Y=new le;for(let D=0;D<pe;D++){const b=D*q-de;for(let H=0;H<ae;H++){const me=H*z-ee;Y[C]=me*N,Y[x]=b*F,Y[v]=W,m.push(Y.x,Y.y,Y.z),Y[C]=0,Y[x]=0,Y[v]=O>0?1:-1,_.push(Y.x,Y.y,Y.z),S.push(H/w),S.push(1-D/P),Z+=1}}for(let D=0;D<P;D++)for(let b=0;b<w;b++){const H=y+b+ae*D,me=y+b+ae*(D+1),j=y+(b+1)+ae*(D+1),oe=y+(b+1)+ae*D;p.push(H,me,oe),p.push(me,j,oe),Q+=6}f.addGroup(E,Q,K),E+=Q,y+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xl extends Mi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),p=Math.floor(o),m=f+1,_=p+1,S=e/f,y=t/p,E=[],M=[],C=[],x=[];for(let v=0;v<_;v++){const N=v*y-u;for(let F=0;F<m;F++){const L=F*S-l;M.push(L,-N,0),C.push(0,0,1),x.push(F/f),x.push(1-v/p)}}for(let v=0;v<p;v++)for(let N=0;N<f;N++){const F=N+m*v,L=N+m*(v+1),U=N+1+m*(v+1),O=N+1+m*v;E.push(F,L,O),E.push(L,U,O)}this.setIndex(E),this.setAttribute("position",new Ln(M,3)),this.setAttribute("normal",new Ln(C,3)),this.setAttribute("uv",new Ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ef extends Mi{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(u+f,Math.PI);let m=0;const _=[],S=new le,y=new le,E=[],M=[],C=[],x=[];for(let v=0;v<=r;v++){const N=[],F=v/r,L=u+F*f,U=e*Math.cos(L),O=Math.sqrt(e*e-U*U);let w=0;v===0&&u===0?w=.5/t:v===r&&p===Math.PI&&(w=-.5/t);for(let P=0;P<=t;P++){const K=P/t,z=o+K*l;S.x=-O*Math.cos(z),S.y=U,S.z=O*Math.sin(z),M.push(S.x,S.y,S.z),y.copy(S).normalize(),C.push(y.x,y.y,y.z),x.push(K+w,1-F),N.push(m++)}_.push(N)}for(let v=0;v<r;v++)for(let N=0;N<t;N++){const F=_[v][N+1],L=_[v][N],U=_[v+1][N],O=_[v+1][N+1];(v!==0||u>0)&&E.push(F,L,O),(v!==r-1||p<Math.PI)&&E.push(L,U,O)}this.setIndex(E),this.setAttribute("position",new Ln(M,3)),this.setAttribute("normal",new Ln(C,3)),this.setAttribute("uv",new Ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function js(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Nm(o))o.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Nm(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Un(s){const e={};for(let t=0;t<s.length;t++){const r=js(s[t]);for(const o in r)e[o]=r[o]}return e}function Nm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ky(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Zy={clone:js,merge:Un};var Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jr extends Xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=Jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Rt().setHex(o.value);break;case"v2":this.uniforms[r].value=new Ot().fromArray(o.value);break;case"v3":this.uniforms[r].value=new le().fromArray(o.value);break;case"v4":this.uniforms[r].value=new nn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new gt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new rn().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class eS extends Jr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tS extends Xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nS extends Xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class iS extends jl{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class rS extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Sl=new le,Ml=new Xs,Pi=new le;class jg extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,Ml,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Sl,Ml,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new le,Pm=new Ot,Lm=new Ot;class _i extends jg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ou*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qd*2*Math.atan(Math.tan(Ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Pm,Lm),t.subVectors(Lm,Pm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ou*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/p,t-=u.offsetY*r/m,o*=u.width/p,r*=u.height/m}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sS extends jg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,f-=_*this.view.offsetY,p=f-_*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class aS extends rS{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Fs=-90,ks=1;class Kd extends Fn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new _i(Fs,ks,e,t);o.layers=this.layers,this.add(o);const l=new _i(Fs,ks,e,t);l.layers=this.layers,this.add(l);const u=new _i(Fs,ks,e,t);u.layers=this.layers,this.add(u);const f=new _i(Fs,ks,e,t);f.layers=this.layers,this.add(f);const p=new _i(Fs,ks,e,t);p.layers=this.layers,this.add(p);const m=new _i(Fs,ks,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,p]=t;for(const m of t)this.remove(m);if(e===Si)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,p,m,_]=this.children,S=e.getRenderTarget(),y=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),r.texture.mipmapsAutoUpdate=C,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(S,y,E),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class oS extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class lS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ft("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Dm extends Yy{constructor(e=10,t=10,r=4473924,o=8947848){r=new Rt(r),o=new Rt(o);const l=t/2,u=e/t,f=e/2,p=[],m=[];for(let y=0,E=0,M=-f;y<=t;y++,M+=u){p.push(-f,0,M,f,0,M),p.push(M,0,-f,M,0,f);const C=y===l?r:o;C.toArray(m,E),E+=3,C.toArray(m,E),E+=3,C.toArray(m,E),E+=3,C.toArray(m,E),E+=3}const _=new Mi;_.setAttribute("position",new Ln(p,3)),_.setAttribute("color",new Ln(m,3));const S=new jl({vertexColors:!0,toneMapped:!1});super(_,S),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function Im(s,e,t,r){const o=cS(r);switch(t){case Ag:return s*e;case Rg:return s*e/o.components*o.byteLength;case gf:return s*e/o.components*o.byteLength;case Zr:return s*e*2/o.components*o.byteLength;case xf:return s*e*2/o.components*o.byteLength;case Cg:return s*e*3/o.components*o.byteLength;case Ui:return s*e*4/o.components*o.byteLength;case vf:return s*e*4/o.components*o.byteLength;case Tl:case Al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _d:case Sd:return Math.max(s,16)*Math.max(e,8)/4;case vd:case yd:return Math.max(s,8)*Math.max(e,8)/2;case Md:case Ed:case wd:case Td:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bd:case Dl:case Ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Gd:case Vd:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jd:case Xd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Il:case $d:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cS(s){switch(s){case li:case Eg:return{byteLength:1,components:1};case Va:case bg:case ki:return{byteLength:2,components:1};case pf:case mf:return{byteLength:2,components:4};case Fi:case hf:case Ii:return{byteLength:4,components:1};case wg:case Tg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ff}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ff);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xg(){let s=null,e=!1,t=null,r=null;function o(l,u){r=s.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function uS(s){const e=new WeakMap;function t(f,p){const m=f.array,_=f.usage,S=m.byteLength,y=s.createBuffer();s.bindBuffer(p,y),s.bufferData(p,m,_),f.onUploadCallback();let E;if(m instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=s.HALF_FLOAT;else if(m instanceof Uint16Array)f.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=s.SHORT;else if(m instanceof Uint32Array)E=s.UNSIGNED_INT;else if(m instanceof Int32Array)E=s.INT;else if(m instanceof Int8Array)E=s.BYTE;else if(m instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:S}}function r(f,p,m){const _=p.array,S=p.updateRanges;if(s.bindBuffer(m,f),S.length===0)s.bufferSubData(m,0,_);else{S.sort((E,M)=>E.start-M.start);let y=0;for(let E=1;E<S.length;E++){const M=S[y],C=S[E];C.start<=M.start+M.count+1?M.count=Math.max(M.count,C.start+C.count-M.start):(++y,S[y]=C)}S.length=y+1;for(let E=0,M=S.length;E<M;E++){const C=S[E];s.bufferSubData(m,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function u(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=e.get(f);(!_||_.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const m=e.get(f);if(m===void 0)e.set(f,t(f,p));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,f,p),m.version=f.version}}return{get:o,remove:l,update:u}}var dS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_S=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ES=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,PS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,LS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,IS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,US=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,OS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zS="gl_FragColor = linearToOutputTexel( gl_FragColor );",HS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,VS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$S=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,QS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,nM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_M=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,EM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,RM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,NM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,IM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,YM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,KM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,QM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,e1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,w1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,R1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,P1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:dS,alphahash_pars_fragment:fS,alphamap_fragment:hS,alphamap_pars_fragment:pS,alphatest_fragment:mS,alphatest_pars_fragment:gS,aomap_fragment:xS,aomap_pars_fragment:vS,batching_pars_vertex:_S,batching_vertex:yS,begin_vertex:SS,beginnormal_vertex:MS,bsdfs:ES,iridescence_fragment:bS,bumpmap_pars_fragment:wS,clipping_planes_fragment:TS,clipping_planes_pars_fragment:AS,clipping_planes_pars_vertex:CS,clipping_planes_vertex:RS,color_fragment:NS,color_pars_fragment:PS,color_pars_vertex:LS,color_vertex:DS,common:IS,defaultnormal_vertex:US,displacementmap_pars_vertex:OS,displacementmap_vertex:FS,emissivemap_fragment:kS,emissivemap_pars_fragment:BS,colorspace_fragment:zS,colorspace_pars_fragment:HS,envmap_fragment:GS,envmap_common_pars_fragment:VS,envmap_pars_fragment:WS,envmap_pars_vertex:jS,envmap_physical_pars_fragment:nM,envmap_vertex:XS,fog_vertex:$S,fog_pars_vertex:qS,fog_fragment:YS,fog_pars_fragment:KS,gradientmap_pars_fragment:ZS,lightmap_pars_fragment:QS,lights_lambert_fragment:JS,lights_lambert_pars_fragment:eM,lights_pars_begin:tM,lights_toon_fragment:iM,lights_toon_pars_fragment:rM,lights_phong_fragment:sM,lights_phong_pars_fragment:aM,lights_physical_fragment:oM,lights_physical_pars_fragment:lM,lights_fragment_begin:cM,lights_fragment_maps:uM,lights_fragment_end:dM,lightprobes_pars_fragment:fM,logdepthbuf_fragment:hM,logdepthbuf_pars_fragment:pM,logdepthbuf_pars_vertex:mM,logdepthbuf_vertex:gM,map_fragment:xM,map_pars_fragment:vM,map_particle_fragment:_M,map_particle_pars_fragment:yM,metalnessmap_fragment:SM,metalnessmap_pars_fragment:MM,morphinstance_vertex:EM,morphcolor_vertex:bM,morphnormal_vertex:wM,morphtarget_pars_vertex:TM,morphtarget_vertex:AM,normal_fragment_begin:CM,normal_fragment_maps:RM,normal_pars_fragment:NM,normal_pars_vertex:PM,normal_vertex:LM,normalmap_pars_fragment:DM,clearcoat_normal_fragment_begin:IM,clearcoat_normal_fragment_maps:UM,clearcoat_pars_fragment:OM,iridescence_pars_fragment:FM,opaque_fragment:kM,packing:BM,premultiplied_alpha_fragment:zM,project_vertex:HM,dithering_fragment:GM,dithering_pars_fragment:VM,roughnessmap_fragment:WM,roughnessmap_pars_fragment:jM,shadowmap_pars_fragment:XM,shadowmap_pars_vertex:$M,shadowmap_vertex:qM,shadowmask_pars_fragment:YM,skinbase_vertex:KM,skinning_pars_vertex:ZM,skinning_vertex:QM,skinnormal_vertex:JM,specularmap_fragment:e1,specularmap_pars_fragment:t1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:r1,transmission_pars_fragment:s1,uv_pars_fragment:a1,uv_pars_vertex:o1,uv_vertex:l1,worldpos_vertex:c1,background_vert:u1,background_frag:d1,backgroundCube_vert:f1,backgroundCube_frag:h1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:x1,distance_vert:v1,distance_frag:_1,equirect_vert:y1,equirect_frag:S1,linedashed_vert:M1,linedashed_frag:E1,meshbasic_vert:b1,meshbasic_frag:w1,meshlambert_vert:T1,meshlambert_frag:A1,meshmatcap_vert:C1,meshmatcap_frag:R1,meshnormal_vert:N1,meshnormal_frag:P1,meshphong_vert:L1,meshphong_frag:D1,meshphysical_vert:I1,meshphysical_frag:U1,meshtoon_vert:O1,meshtoon_frag:F1,points_vert:k1,points_frag:B1,shadow_vert:z1,shadow_frag:H1,sprite_vert:G1,sprite_frag:V1},Ve={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Di={basic:{uniforms:Un([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Un([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Un([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Un([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Un([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Rt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Un([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Un([Ve.points,Ve.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Un([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Un([Ve.common,Ve.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Un([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Un([Ve.sprite,Ve.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Un([Ve.common,Ve.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Un([Ve.lights,Ve.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Di.physical={uniforms:Un([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const El={r:0,b:0,g:0},W1=new rn,$g=new gt;$g.set(-1,0,0,0,1,0,0,0,1);function j1(s,e,t,r,o,l){const u=new Rt(0);let f=o===!0?0:1,p,m,_=null,S=0,y=null;function E(N){let F=N.isScene===!0?N.background:null;if(F&&F.isTexture){const L=N.backgroundBlurriness>0;F=e.get(F,L)}return F}function M(N){let F=!1;const L=E(N);L===null?x(u,f):L&&L.isColor&&(x(L,1),F=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function C(N,F){const L=E(F);L&&L.isCubeTexture?(m===void 0&&(m=new Nr(new $a(1,1,1),new Jr({name:"BackgroundCubeMaterial",uniforms:js(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(U,O,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=L,m.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(F.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply($g),m.material.toneMapped=At.getTransfer(L.colorSpace)!==Ht,(_!==L||S!==L.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,_=L,S=L.version,y=s.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null)):L&&L.isTexture&&(p===void 0&&(p=new Nr(new Xl(2,2),new Jr({name:"BackgroundMaterial",uniforms:js(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=L,p.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,p.material.toneMapped=At.getTransfer(L.colorSpace)!==Ht,L.matrixAutoUpdate===!0&&L.updateMatrix(),p.material.uniforms.uvTransform.value.copy(L.matrix),(_!==L||S!==L.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,_=L,S=L.version,y=s.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function x(N,F){N.getRGB(El,Wg(s)),t.buffers.color.setClear(El.r,El.g,El.b,F,l)}function v(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return u},setClearColor:function(N,F=1){u.set(N),f=F,x(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(N){f=N,x(u,f)},render:M,addToRenderList:C,dispose:v}}function X1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let l=o,u=!1;function f(q,ee,de,W,ae){let pe=!1;const Z=S(q,W,de,ee);l!==Z&&(l=Z,m(l.object)),pe=E(q,W,de,ae),pe&&M(q,W,de,ae),ae!==null&&e.update(ae,s.ELEMENT_ARRAY_BUFFER),(pe||u)&&(u=!1,L(q,ee,de,W),ae!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function p(){return s.createVertexArray()}function m(q){return s.bindVertexArray(q)}function _(q){return s.deleteVertexArray(q)}function S(q,ee,de,W){const ae=W.wireframe===!0;let pe=r[ee.id];pe===void 0&&(pe={},r[ee.id]=pe);const Z=q.isInstancedMesh===!0?q.id:0;let Q=pe[Z];Q===void 0&&(Q={},pe[Z]=Q);let Y=Q[de.id];Y===void 0&&(Y={},Q[de.id]=Y);let D=Y[ae];return D===void 0&&(D=y(p()),Y[ae]=D),D}function y(q){const ee=[],de=[],W=[];for(let ae=0;ae<t;ae++)ee[ae]=0,de[ae]=0,W[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:de,attributeDivisors:W,object:q,attributes:{},index:null}}function E(q,ee,de,W){const ae=l.attributes,pe=ee.attributes;let Z=0;const Q=de.getAttributes();for(const Y in Q)if(Q[Y].location>=0){const b=ae[Y];let H=pe[Y];if(H===void 0&&(Y==="instanceMatrix"&&q.instanceMatrix&&(H=q.instanceMatrix),Y==="instanceColor"&&q.instanceColor&&(H=q.instanceColor)),b===void 0||b.attribute!==H||H&&b.data!==H.data)return!0;Z++}return l.attributesNum!==Z||l.index!==W}function M(q,ee,de,W){const ae={},pe=ee.attributes;let Z=0;const Q=de.getAttributes();for(const Y in Q)if(Q[Y].location>=0){let b=pe[Y];b===void 0&&(Y==="instanceMatrix"&&q.instanceMatrix&&(b=q.instanceMatrix),Y==="instanceColor"&&q.instanceColor&&(b=q.instanceColor));const H={};H.attribute=b,b&&b.data&&(H.data=b.data),ae[Y]=H,Z++}l.attributes=ae,l.attributesNum=Z,l.index=W}function C(){const q=l.newAttributes;for(let ee=0,de=q.length;ee<de;ee++)q[ee]=0}function x(q){v(q,0)}function v(q,ee){const de=l.newAttributes,W=l.enabledAttributes,ae=l.attributeDivisors;de[q]=1,W[q]===0&&(s.enableVertexAttribArray(q),W[q]=1),ae[q]!==ee&&(s.vertexAttribDivisor(q,ee),ae[q]=ee)}function N(){const q=l.newAttributes,ee=l.enabledAttributes;for(let de=0,W=ee.length;de<W;de++)ee[de]!==q[de]&&(s.disableVertexAttribArray(de),ee[de]=0)}function F(q,ee,de,W,ae,pe,Z){Z===!0?s.vertexAttribIPointer(q,ee,de,ae,pe):s.vertexAttribPointer(q,ee,de,W,ae,pe)}function L(q,ee,de,W){C();const ae=W.attributes,pe=de.getAttributes(),Z=ee.defaultAttributeValues;for(const Q in pe){const Y=pe[Q];if(Y.location>=0){let D=ae[Q];if(D===void 0&&(Q==="instanceMatrix"&&q.instanceMatrix&&(D=q.instanceMatrix),Q==="instanceColor"&&q.instanceColor&&(D=q.instanceColor)),D!==void 0){const b=D.normalized,H=D.itemSize,me=e.get(D);if(me===void 0)continue;const j=me.buffer,oe=me.type,fe=me.bytesPerElement,xe=oe===s.INT||oe===s.UNSIGNED_INT||D.gpuType===hf;if(D.isInterleavedBufferAttribute){const ue=D.data,be=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,nt=D.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ke=0;ke<Y.locationSize;ke++)v(Y.location+ke,ue.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ke=0;ke<Y.locationSize;ke++)x(Y.location+ke);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ke=0;ke<Y.locationSize;ke++)F(Y.location+ke,H/Y.locationSize,oe,b,be*fe,(nt+H/Y.locationSize*ke)*fe,xe)}else{if(D.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)v(Y.location+ue,D.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ue=0;ue<Y.locationSize;ue++)x(Y.location+ue);s.bindBuffer(s.ARRAY_BUFFER,j);for(let ue=0;ue<Y.locationSize;ue++)F(Y.location+ue,H/Y.locationSize,oe,b,H*fe,H/Y.locationSize*ue*fe,xe)}}else if(Z!==void 0){const b=Z[Q];if(b!==void 0)switch(b.length){case 2:s.vertexAttrib2fv(Y.location,b);break;case 3:s.vertexAttrib3fv(Y.location,b);break;case 4:s.vertexAttrib4fv(Y.location,b);break;default:s.vertexAttrib1fv(Y.location,b)}}}}N()}function U(){K();for(const q in r){const ee=r[q];for(const de in ee){const W=ee[de];for(const ae in W){const pe=W[ae];for(const Z in pe)_(pe[Z].object),delete pe[Z];delete W[ae]}}delete r[q]}}function O(q){if(r[q.id]===void 0)return;const ee=r[q.id];for(const de in ee){const W=ee[de];for(const ae in W){const pe=W[ae];for(const Z in pe)_(pe[Z].object),delete pe[Z];delete W[ae]}}delete r[q.id]}function w(q){for(const ee in r){const de=r[ee];for(const W in de){const ae=de[W];if(ae[q.id]===void 0)continue;const pe=ae[q.id];for(const Z in pe)_(pe[Z].object),delete pe[Z];delete ae[q.id]}}}function P(q){for(const ee in r){const de=r[ee],W=q.isInstancedMesh===!0?q.id:0,ae=de[W];if(ae!==void 0){for(const pe in ae){const Z=ae[pe];for(const Q in Z)_(Z[Q].object),delete Z[Q];delete ae[pe]}delete de[W],Object.keys(de).length===0&&delete r[ee]}}}function K(){z(),u=!0,l!==o&&(l=o,m(l.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:K,resetDefaultState:z,dispose:U,releaseStatesOfGeometry:O,releaseStatesOfObject:P,releaseStatesOfProgram:w,initAttributes:C,enableAttribute:x,disableUnusedAttributes:N}}function $1(s,e,t){let r;function o(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,_){_!==0&&(s.drawArraysInstanced(r,p,m,_),t.update(m,r,_))}function f(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,_);let y=0;for(let E=0;E<_;E++)y+=m[E];t.update(y,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function q1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(w){return!(w!==Ui&&r.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(w){const P=w===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==li&&w!==Ii&&!P&&r.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function p(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const _=p(m);_!==m&&(ft("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),F=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),O=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:y,reversedDepthBuffer:S,maxTextures:E,maxVertexTextures:M,maxTextureSize:C,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:N,maxVaryings:F,maxFragmentUniforms:L,maxSamples:U,samples:O}}function Y1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new wr,f=new gt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(S,y){const E=S.length!==0||y||r!==0||o;return o=y,r=S.length,E},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(S,y){t=_(S,y,0)},this.setState=function(S,y,E){const M=S.clippingPlanes,C=S.clipIntersection,x=S.clipShadows,v=s.get(S);if(!o||M===null||M.length===0||l&&!x)l?_(null):m();else{const N=l?0:r,F=N*4;let L=v.clippingState||null;p.value=L,L=_(M,y,F,E);for(let U=0;U!==F;++U)L[U]=t[U];v.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(S,y,E,M){const C=S!==null?S.length:0;let x=null;if(C!==0){if(x=p.value,M!==!0||x===null){const v=E+C*4,N=y.matrixWorldInverse;f.getNormalMatrix(N),(x===null||x.length<v)&&(x=new Float32Array(v));for(let F=0,L=E;F!==C;++F,L+=4)u.copy(S[F]).applyMatrix4(N,f),u.normal.toArray(x,L),x[L+3]=u.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}class bf extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Hg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new $a(5,5,5),l=new Jr({name:"CubemapFromEquirect",uniforms:js(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:zs});l.uniforms.tEquirect.value=t;const u=new Nr(o,l),f=t.minFilter;return t.minFilter===Ar&&(t.minFilter=Wn),new Kd(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Um=256,K1=3,Z1=20,qg=256,Yg=16,Q1=3,J1=new le,eE=new Rt;class Gl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kd(1,10,null),this._boxMesh=new Nr(new $a(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:f=J1}=l,p=this._renderer;this._setSize(u);const m=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);const S=p.autoClear,y=p.autoClearColor,E=p.autoClearDepth,M=p.autoClearStencil,C=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,C===null&&(e.background=p.getClearColor(eE));const x=new Kd(r,o,_);return x.position.copy(f),x.update(p,e),p.autoClear=S,p.autoClearColor=y,p.autoClearDepth=E,p.autoClearStencil=M,e.background=C,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=km(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Um,Ey(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Ga?this._setSize(e.image.length===0?Um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Om(e,!1,!1),r=Math.log2(e)-K1;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Om(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=km()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tE(),this._integrationMaterial=nE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/Yg);for(let u=0;u<=r;u++){const f=Gl.lodToRoughness(u,r);if(u>r-Q1)l.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{const p=f>0?Math.log2(t)+.5*Math.log2(6/(qg*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=p,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function Om(s,e,t){return new bf(s,{minFilter:Ar,generateMipmaps:e,type:ki,colorSpace:Ul,depthBuffer:t})}function qa(s,e,t){return new Jr({name:s,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:jn,blending:zs,depthTest:!1,depthWrite:!1})}function tE(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nE(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iE(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fm(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function km(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(y,E=!1){return y==null?null:E?u(y):l(y)}function l(y){if(y&&y.isTexture){const E=y.mapping;if(E===Lu||E===Du)if(e.has(y)){const M=e.get(y).texture;return f(M,y.mapping)}else{const M=y.image;if(M&&M.height>0){const C=new bf(M.height);return C.fromEquirectangularTexture(s,y),e.set(y,C),y.addEventListener("dispose",m),f(C.texture,y.mapping)}else return null}}return y}function u(y){if(y&&y.isTexture&&y.isPMREMTexture!==!0){const E=y.mapping,M=E===Lu||E===Du,C=E===Gs||E===Ga;if(M||C){let x=t.get(y);const v=x!==void 0?x.texture.pmremVersion:0;if(y.isRenderTargetTexture&&y.pmremVersion!==v)return r===null&&(r=new Gl(s)),x=M?r.fromEquirectangular(y,x):r.fromCubemap(y,x),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),x.texture;if(x!==void 0)return x.texture;{const N=y.image;return M&&N&&N.height>0||C&&N&&p(N)?(r===null&&(r=new Gl(s)),x=M?r.fromEquirectangular(y):r.fromCubemap(y),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),y.addEventListener("dispose",_),x.texture):null}}}return y}function f(y,E){return E===Lu?y.mapping=Gs:E===Du&&(y.mapping=Ga),y}function p(y){let E=0;const M=6;for(let C=0;C<M;C++)y[C]!==void 0&&E++;return E===M}function m(y){const E=y.target;E.removeEventListener("dispose",m);const M=e.get(E);M!==void 0&&(e.delete(E),M.dispose())}function _(y){const E=y.target;E.removeEventListener("dispose",_);const M=t.get(E);M!==void 0&&(t.delete(E),M.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function sE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Nl("WebGLRenderer: "+r+" extension not supported."),o}}}function aE(s,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(M=>delete o[M]);function f(M){p(M.target)}function p(M){M.index!==null&&e.remove(M.index);for(const x in M.attributes)e.remove(M.attributes[x]);M.removeEventListener("dispose",f),delete o[M.id],u.unregister(M);const C=l.get(M);C&&(e.remove(C),l.delete(M)),r.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function m(M,C){return o[C.id]!==void 0||(C.addEventListener("dispose",f),o[C.id]=new WeakRef(C),u.register(C,C.id,C),t.memory.geometries++),C}function _(M){const C=M.attributes;for(const x in C)e.update(C[x],s.ARRAY_BUFFER)}function S(M){const C=M.index,x=M.attributes.position;let v=0;if(x===void 0)return;const N=C!==null?C.array.length:x.array.length/3-1,F=x.count>=65535?kg:Fg,L=new F(Math.ceil(N/3)*6,1),U=L.array;if(C!==null){const w=C.array;v=C.version;for(let P=0,K=0;P<N;P+=3){const z=w[P+0],q=w[P+1],ee=w[P+2];U[K++]=z,U[K++]=q,U[K++]=q,U[K++]=ee,U[K++]=ee,U[K++]=z}}else{v=x.version;for(let w=0,P=0;w<N;w+=3){const K=w+0,z=w+1,q=w+2;U[P++]=K,U[P++]=z,U[P++]=z,U[P++]=q,U[P++]=q,U[P++]=K}}L.version=v;const O=l.get(M);O&&e.remove(O),l.set(M,L)}function y(M){const C=l.get(M);if(C){const x=M.index;x!==null&&C.version<x.version&&S(M)}else S(M);return l.get(M)}function E(){for(const M in o){const C=o[M].deref();C!==void 0&&p(C)}}return{get:m,update:_,getWireframeAttribute:y,dispose:E}}function oE(s,e,t){let r;function o(S){r=S}let l,u;function f(S){l=S.type,u=S.bytesPerElement}function p(S,y){s.drawElements(r,y,l,S*u),t.update(y,r,1)}function m(S,y,E){E!==0&&(s.drawElementsInstanced(r,y,l,S*u,E),t.update(y,r,E))}function _(S,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,S,0,E);let C=0;for(let x=0;x<E;x++)C+=y[x];t.update(C,r,1)}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function lE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:Ut("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function cE(s,e,t){const r=new WeakMap,o=new nn;function l(u,f,p){const m=u.morphTargetInfluences,_=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,S=_!==void 0?_.length:0;let y=r.get(f);if(y===void 0||y.count!==S){let z=function(){P.dispose(),r.delete(f),f.removeEventListener("dispose",z)};var E=z;y!==void 0&&y.texture.dispose();const M=f.morphAttributes.position!==void 0,C=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,v=f.morphAttributes.position||[],N=f.morphAttributes.normal||[],F=f.morphAttributes.color||[];let L=0;M===!0&&(L=1),C===!0&&(L=2),x===!0&&(L=3);let U=f.attributes.position.count*L,O=1;U>e.maxTextureSize&&(O=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const w=new Float32Array(U*O*4*S),P=new Ig(w,U,O,S);P.type=Ii,P.needsUpdate=!0;const K=L*4;for(let q=0;q<S;q++){const ee=v[q],de=N[q],W=F[q],ae=U*O*4*q;for(let pe=0;pe<ee.count;pe++){const Z=pe*K;M===!0&&(o.fromBufferAttribute(ee,pe),w[ae+Z+0]=o.x,w[ae+Z+1]=o.y,w[ae+Z+2]=o.z,w[ae+Z+3]=0),C===!0&&(o.fromBufferAttribute(de,pe),w[ae+Z+4]=o.x,w[ae+Z+5]=o.y,w[ae+Z+6]=o.z,w[ae+Z+7]=0),x===!0&&(o.fromBufferAttribute(W,pe),w[ae+Z+8]=o.x,w[ae+Z+9]=o.y,w[ae+Z+10]=o.z,w[ae+Z+11]=W.itemSize===4?o.w:1)}}y={count:S,texture:P,size:new Ot(U,O)},r.set(f,y),f.addEventListener("dispose",z)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let x=0;x<m.length;x++)M+=m[x];const C=f.morphTargetsRelative?1:1-M;p.getUniforms().setValue(s,"morphTargetBaseInfluence",C),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function uE(s,e,t,r,o){let l=new WeakMap;function u(m){const _=o.render.frame,S=m.geometry,y=e.get(m,S);if(l.get(y)!==_&&(e.update(y),l.set(y,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),l.get(m)!==_&&(t.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,s.ARRAY_BUFFER),l.set(m,_))),m.isSkinnedMesh){const E=m.skeleton;l.get(E)!==_&&(E.update(),l.set(E,_))}return y}function f(){l=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),r.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:u,dispose:f}}const dE={[mg]:"LINEAR_TONE_MAPPING",[gg]:"REINHARD_TONE_MAPPING",[xg]:"CINEON_TONE_MAPPING",[vg]:"ACES_FILMIC_TONE_MAPPING",[yg]:"AGX_TONE_MAPPING",[Sg]:"NEUTRAL_TONE_MAPPING",[_g]:"CUSTOM_TONE_MAPPING"};function fE(s,e,t,r,o,l){const u=new Oi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,p=null,m=null;const _=new Mi;_.setAttribute("position",new Ln([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Ln([0,2,0,0,2,0],2));const S=new eS({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),y=new Nr(_,S),E=new sS(-1,1,1,-1,0,1);let M=null,C=null,x=!1,v,N=null,F=[],L=!1;this.setSize=function(U,O){u.setSize(U,O),f!==null&&f.setSize(U,O),p!==null&&p.setSize(U,O);for(let w=0;w<F.length;w++){const P=F[w];P.setSize&&P.setSize(U,O)}},this.setEffects=function(U){F=U,L=F.length>0&&F[0].isRenderPass===!0;const O=u.width,w=u.height;F.length>0&&f===null&&(f=new Oi(O,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}),p=new Oi(O,w,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const P=o===!0&&F.some(K=>K.needsDepthTexture===!0);P!==(u.depthTexture!==null)&&(P===!0&&m===null&&(m=new Ws(O,w),l===!0&&(m.format=Cr,m.type=Vs)),u.dispose(),u.depthTexture=P?m:null,u.resolveDepthBuffer=P,u.storeMultisampledDepthBuffer=P);for(let K=0;K<F.length;K++){const z=F[K];z.setSize&&z.setSize(O,w),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(m)}},this.begin=function(U,O){if(x||U.toneMapping===er&&F.length===0)return!1;if(N=O,O!==null){const w=O.width,P=O.height;(u.width!==w||u.height!==P)&&this.setSize(w,P)}return L===!1&&U.setRenderTarget(u),v=U.toneMapping,U.toneMapping=er,!0},this.hasRenderPass=function(){return L},this.end=function(U,O){U.toneMapping=v,x=!0;let w=u,P=f;for(let K=0;K<F.length;K++){const z=F[K];z.enabled!==!1&&(z.render(U,P,w,O),z.needsSwap!==!1&&(w=P,P=P===f?p:f))}if(M!==U.outputColorSpace||C!==U.toneMapping){M=U.outputColorSpace,C=U.toneMapping,S.defines={},At.getTransfer(M)===Ht&&(S.defines.SRGB_TRANSFER="");const K=dE[C];K&&(S.defines[K]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=w.texture,U.setRenderTarget(N),U.render(y,E),N=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),_.dispose(),S.dispose()}}const Kg=new On,Zg=new Ws(1,1),Qg=new Gg(1),Jg=new Ig,ex=new Py,tx=new Hg,Bm=[],zm=[],Hm=new Float32Array(16),Gm=new Float32Array(9),Vm=new Float32Array(4);function $s(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Bm[o];if(l===void 0&&(l=new Float32Array(o),Bm[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function pn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function mn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function $l(s,e){let t=zm[e];t===void 0&&(t=new Int32Array(e),zm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function hE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function pE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2fv(this.addr,e),mn(t,e)}}function mE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;s.uniform3fv(this.addr,e),mn(t,e)}}function gE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4fv(this.addr,e),mn(t,e)}}function xE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Vm.set(r),s.uniformMatrix2fv(this.addr,!1,Vm),mn(t,r)}}function vE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Gm.set(r),s.uniformMatrix3fv(this.addr,!1,Gm),mn(t,r)}}function _E(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Hm.set(r),s.uniformMatrix4fv(this.addr,!1,Hm),mn(t,r)}}function yE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function SE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2iv(this.addr,e),mn(t,e)}}function ME(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3iv(this.addr,e),mn(t,e)}}function EE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4iv(this.addr,e),mn(t,e)}}function bE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function wE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2uiv(this.addr,e),mn(t,e)}}function TE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3uiv(this.addr,e),mn(t,e)}}function AE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4uiv(this.addr,e),mn(t,e)}}function ql(s){return s.version===0&&(s.compareFunction=Lg,s.needsUpdate=!0),s}function CE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=ql(Zg):l=Kg,t.setTexture2D(e||l,o)}function RE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ex,o)}function NE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=ql(Qg):l=tx,t.setTextureCube(e||l,o)}function PE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Jg,o)}function LE(s){switch(s){case 5126:return hE;case 35664:return pE;case 35665:return mE;case 35666:return gE;case 35674:return xE;case 35675:return vE;case 35676:return _E;case 5124:case 35670:return yE;case 35667:case 35671:return SE;case 35668:case 35672:return ME;case 35669:case 35673:return EE;case 5125:return bE;case 36294:return wE;case 36295:return TE;case 36296:return AE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return RE;case 35680:case 36300:case 36308:case 36293:return NE;case 36289:case 36303:case 36311:case 36292:return PE}}function DE(s,e){s.uniform1fv(this.addr,e)}function IE(s,e){const t=$s(e,this.size,2);s.uniform2fv(this.addr,t)}function UE(s,e){const t=$s(e,this.size,3);s.uniform3fv(this.addr,t)}function OE(s,e){const t=$s(e,this.size,4);s.uniform4fv(this.addr,t)}function FE(s,e){const t=$s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kE(s,e){const t=$s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function BE(s,e){const t=$s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zE(s,e){s.uniform1iv(this.addr,e)}function HE(s,e){s.uniform2iv(this.addr,e)}function GE(s,e){s.uniform3iv(this.addr,e)}function VE(s,e){s.uniform4iv(this.addr,e)}function WE(s,e){s.uniform1uiv(this.addr,e)}function jE(s,e){s.uniform2uiv(this.addr,e)}function XE(s,e){s.uniform3uiv(this.addr,e)}function $E(s,e){s.uniform4uiv(this.addr,e)}function qE(s,e,t){const r=this.cache,o=e.length,l=$l(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=ql(Zg):u=Kg;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function YE(s,e,t){const r=this.cache,o=e.length,l=$l(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||ex,l[u])}function KE(s,e,t){const r=this.cache,o=e.length,l=$l(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=ql(Qg):u=tx;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function ZE(s,e,t){const r=this.cache,o=e.length,l=$l(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Jg,l[u])}function QE(s){switch(s){case 5126:return DE;case 35664:return IE;case 35665:return UE;case 35666:return OE;case 35674:return FE;case 35675:return kE;case 35676:return BE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return GE;case 35669:case 35673:return VE;case 5125:return WE;case 36294:return jE;case 36295:return XE;case 36296:return $E;case 35678:case 36198:case 36298:case 36306:case 35682:return qE;case 35679:case 36299:case 36307:return YE;case 35680:case 36300:case 36308:case 36293:return KE;case 36289:case 36303:case 36311:case 36292:return ZE}}class JE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=LE(t.type)}}class eb{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QE(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const sd=/(\w+)(\])?(\[|\.)?/g;function Wm(s,e){s.seq.push(e),s.map[e.id]=e}function nb(s,e,t){const r=s.name,o=r.length;for(sd.lastIndex=0;;){const l=sd.exec(r),u=sd.lastIndex;let f=l[1];const p=l[2]==="]",m=l[3];if(p&&(f=f|0),m===void 0||m==="["&&u+2===o){Wm(t,m===void 0?new JE(f,s,e):new eb(f,s,e));break}else{let S=t.map[f];S===void 0&&(S=new tb(f),Wm(t,S)),t=S}}}class Pl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),p=e.getUniformLocation(t,f.name);nb(f,p,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function jm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const ib=37297;let rb=0;function sb(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const Xm=new gt;function ab(s){At._getMatrix(Xm,At.workingColorSpace,s);const e=`mat3( ${Xm.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case Ol:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $m(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+sb(s.getShaderSource(e),f)}else return l}function ob(s,e){const t=ab(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lb={[mg]:"Linear",[gg]:"Reinhard",[xg]:"Cineon",[vg]:"ACESFilmic",[yg]:"AgX",[Sg]:"Neutral",[_g]:"Custom"};function cb(s,e){const t=lb[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bl=new le;function ub(){At.getLuminanceCoefficients(bl);const s=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function fb(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function hb(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function Ba(s){return s!==""}function qm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ym(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(s){return s.replace(pb,mb)}function mb(s,e){const t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zd(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(s){return s.replace(gb,xb)}function xb(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Zm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const vb={[wl]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function _b(s){return vb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yb={[Ga]:"ENVMAP_MODE_REFRACTION"};function Sb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Mb={[pg]:"ENVMAP_BLENDING_MULTIPLY",[ay]:"ENVMAP_BLENDING_MIX",[oy]:"ENVMAP_BLENDING_ADD"};function Eb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Mb[s.combine]||"ENVMAP_BLENDING_NONE"}function bb(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const p=_b(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=Sb(t),S=Eb(t),y=db(t),E=fb(l),M=o.createProgram();let C,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ba).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ba).join(`
`),x.length>0&&(x+=`
`)):(C=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),x=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?_t.tonemapping_pars_fragment:"",t.toneMapping!==er?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),u=Zd(u),u=qm(u,t),u=Ym(u,t),f=Zd(f),f=qm(f,t),f=Ym(f,t),u=Km(u),f=Km(f),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,C=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",t.glslVersion===lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=v+C+u,F=v+x+f,L=jm(o,o.VERTEX_SHADER,N),U=jm(o,o.FRAGMENT_SHADER,F);o.attachShader(M,L),o.attachShader(M,U),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function O(z){if(s.debug.checkShaderErrors){const q=o.getProgramInfoLog(M)||"",ee=o.getShaderInfoLog(L)||"",de=o.getShaderInfoLog(U)||"",W=q.trim(),ae=ee.trim(),pe=de.trim();let Z=!0,Q=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,M,L,U);else{const Y=$m(o,L,"vertex"),D=$m(o,U,"fragment");Ut("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+W+`
`+Y+`
`+D)}else W!==""?ft("WebGLProgram: Program Info Log:",W):(ae===""||pe==="")&&(Q=!1);Q&&(z.diagnostics={runnable:Z,programLog:W,vertexShader:{log:ae,prefix:C},fragmentShader:{log:pe,prefix:x}})}o.deleteShader(L),o.deleteShader(U),w=new Pl(o,M),P=hb(o,M)}let w;this.getUniforms=function(){return w===void 0&&O(this),w};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let K=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=o.getProgramParameter(M,ib)),K},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=U,this}let wb=0;class Tb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Ab(e),t.set(e,r)),r}}class Ab{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}}function Cb(s){return s===Zr||s===Dl||s===Il}function Rb(s,e,t,r,o,l){const u=new Ug,f=new Tb,p=new Set,m=[],_=new Map,S=r.logarithmicDepthBuffer,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(w){return p.add(w),w===0?"uv":`uv${w}`}function M(w,P,K,z,q,ee){const de=z.fog,W=q.geometry,ae=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,pe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,Z=e.get(w.envMap||ae,pe),Q=y[w.type];let Y=r.precision;w.precision!==null&&(Y=r.getMaxPrecision(w.precision),Y!==w.precision&&ft("WebGLProgram.getParameters:",w.precision,"not supported, using",Y,"instead."));const D=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,b=D!==void 0?D.length:0;let H=0;W.morphAttributes.position!==void 0&&(H=1),W.morphAttributes.normal!==void 0&&(H=2),W.morphAttributes.color!==void 0&&(H=3);let me,j,oe,fe;if(Q){const ze=Di[Q];me=ze.vertexShader,j=ze.fragmentShader}else{me=w.vertexShader,j=w.fragmentShader;const ze=f.getVertexShaderStage(w),Tt=f.getFragmentShaderStage(w);f.update(w,ze,Tt),oe=ze.id,fe=Tt.id}const xe=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),be=q.isInstancedMesh===!0,nt=q.isBatchedMesh===!0,ke=!!w.map,Qe=!!w.matcap,st=!!Z,He=st&&Z.isPMREMTexture===!0,Et=!!w.aoMap,bt=!!w.lightMap,Nt=!!w.bumpMap&&w.wireframe===!1,yt=!!w.normalMap,$t=!!w.displacementMap,Le=!!w.emissiveMap,Ge=!!w.metalnessMap,Ft=!!w.roughnessMap,sn=w.anisotropy>0,X=w.clearcoat>0,Sn=w.diffuseRoughness>0,kt=w.dispersion>0,Bt=w.retroreflectivity>0,Ie=w.iridescence>0,Wt=w.sheen>0,it=w.transmission>0,ot=sn&&!!w.anisotropyMap,I=X&&!!w.clearcoatMap,A=X&&!!w.clearcoatNormalMap,ne=X&&!!w.clearcoatRoughnessMap,we=Sn&&!!w.diffuseRoughnessMap,ye=Ie&&!!w.iridescenceMap,Ne=Ie&&!!w.iridescenceThicknessMap,Ue=Wt&&!!w.sheenColorMap,ge=Wt&&!!w.sheenRoughnessMap,ve=!!w.specularMap,Ce=!!w.specularColorMap,B=!!w.specularIntensityMap,_e=it&&!!w.transmissionMap,he=it&&!!w.thicknessMap,De=!!w.gradientMap,Ae=!!w.alphaMap,Pe=w.alphaTest>0,Je=!!w.alphaHash,xt=!!w.extensions;let Ee=er;w.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ee=s.toneMapping);const at=He?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ht={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:me,fragmentShader:j,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:fe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:Y,batching:nt,batchingColor:nt&&q._colorsTexture!==null,instancing:be,instancingColor:be&&q.instanceColor!==null,instancingMorph:be&&q.morphTexture!==null,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:ke,matcap:Qe,envMap:st,envMapMode:st&&Z.mapping,envMapPMREM:He,envMapMaxLod:He?at.length-1:null,envMapSize:He?at[0].width:null,aoMap:Et,lightMap:bt,bumpMap:Nt,normalMap:yt,displacementMap:$t,emissiveMap:Le,normalMapObjectSpace:yt&&w.normalMapType===uy,normalMapTangentSpace:yt&&w.normalMapType===om,packedNormalMap:yt&&w.normalMapType===om&&Cb(w.normalMap.format),metalnessMap:Ge,roughnessMap:Ft,anisotropy:sn,anisotropyMap:ot,clearcoat:X,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:ne,diffuseRoughness:Sn,diffuseRoughnessMap:we,dispersion:kt,retroreflection:Bt,iridescence:Ie,iridescenceMap:ye,iridescenceThicknessMap:Ne,sheen:Wt,sheenColorMap:Ue,sheenRoughnessMap:ge,specularMap:ve,specularColorMap:Ce,specularIntensityMap:B,transmission:it,transmissionMap:_e,thicknessMap:he,gradientMap:De,opaque:w.transparent===!1&&w.blending===za&&w.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Pe,alphaHash:Je,combine:w.combine,mapUv:ke&&E(w.map.channel),aoMapUv:Et&&E(w.aoMap.channel),lightMapUv:bt&&E(w.lightMap.channel),bumpMapUv:Nt&&E(w.bumpMap.channel),normalMapUv:yt&&E(w.normalMap.channel),displacementMapUv:$t&&E(w.displacementMap.channel),emissiveMapUv:Le&&E(w.emissiveMap.channel),metalnessMapUv:Ge&&E(w.metalnessMap.channel),roughnessMapUv:Ft&&E(w.roughnessMap.channel),anisotropyMapUv:ot&&E(w.anisotropyMap.channel),clearcoatMapUv:I&&E(w.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&E(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&E(w.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&E(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&E(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&E(w.sheenColorMap.channel),sheenRoughnessMapUv:ge&&E(w.sheenRoughnessMap.channel),specularMapUv:ve&&E(w.specularMap.channel),specularColorMapUv:Ce&&E(w.specularColorMap.channel),specularIntensityMapUv:B&&E(w.specularIntensityMap.channel),transmissionMapUv:_e&&E(w.transmissionMap.channel),thicknessMapUv:he&&E(w.thicknessMap.channel),alphaMapUv:Ae&&E(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||sn),vertexNormals:!!W.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!W.attributes.uv&&(ke||Ae),fog:!!de,useFog:w.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||W.attributes.normal===void 0&&yt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:ue,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:b,morphTextureStride:H,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:ee.filter(ze=>ze.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&K.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ke&&w.map.isVideoTexture===!0&&At.getTransfer(w.map.colorSpace)===Ht,decodeVideoTextureEmissive:Le&&w.emissiveMap.isVideoTexture===!0&&At.getTransfer(w.emissiveMap.colorSpace)===Ht,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Qi,flipSided:w.side===jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:xt&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&w.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=p.has(1),ht.vertexUv2s=p.has(2),ht.vertexUv3s=p.has(3),p.clear(),ht}function C(w){const P=[];if(w.shaderID?P.push(w.shaderID):(P.push(w.customVertexShaderID),P.push(w.customFragmentShaderID)),w.defines!==void 0)for(const K in w.defines)P.push(K),P.push(w.defines[K]);return w.isRawShaderMaterial===!1&&(x(P,w),v(P,w),P.push(s.outputColorSpace)),P.push(w.customProgramCacheKey),P.join()}function x(w,P){w.push(P.precision),w.push(P.outputColorSpace),w.push(P.envMapMode),w.push(P.envMapPMREM),w.push(P.envMapMaxLod),w.push(P.envMapSize),w.push(P.mapUv),w.push(P.alphaMapUv),w.push(P.lightMapUv),w.push(P.aoMapUv),w.push(P.bumpMapUv),w.push(P.normalMapUv),w.push(P.displacementMapUv),w.push(P.emissiveMapUv),w.push(P.metalnessMapUv),w.push(P.roughnessMapUv),w.push(P.anisotropyMapUv),w.push(P.clearcoatMapUv),w.push(P.clearcoatNormalMapUv),w.push(P.clearcoatRoughnessMapUv),w.push(P.diffuseRoughnessMapUv),w.push(P.iridescenceMapUv),w.push(P.iridescenceThicknessMapUv),w.push(P.sheenColorMapUv),w.push(P.sheenRoughnessMapUv),w.push(P.specularMapUv),w.push(P.specularColorMapUv),w.push(P.specularIntensityMapUv),w.push(P.transmissionMapUv),w.push(P.thicknessMapUv),w.push(P.combine),w.push(P.fogExp2),w.push(P.sizeAttenuation),w.push(P.morphTargetsCount),w.push(P.numSunLights),w.push(P.numDirLights),w.push(P.numPointLights),w.push(P.numSpotLights),w.push(P.numSpotLightMaps),w.push(P.numHemiLights),w.push(P.numRectAreaLights),w.push(P.numSunLightShadows),w.push(P.numDirLightShadows),w.push(P.numPointLightShadows),w.push(P.numSpotLightShadows),w.push(P.numSpotLightShadowsWithMaps),w.push(P.numLightProbes),w.push(P.numLightProbeGrids),w.push(P.shadowMapType),w.push(P.toneMapping),w.push(P.numClippingPlanes),w.push(P.numClipIntersection),w.push(P.depthPacking)}function v(w,P){u.disableAll(),P.instancing&&u.enable(0),P.instancingColor&&u.enable(1),P.instancingMorph&&u.enable(2),P.matcap&&u.enable(3),P.envMap&&u.enable(4),P.normalMapObjectSpace&&u.enable(5),P.normalMapTangentSpace&&u.enable(6),P.clearcoat&&u.enable(7),P.iridescence&&u.enable(8),P.alphaTest&&u.enable(9),P.vertexColors&&u.enable(10),P.vertexAlphas&&u.enable(11),P.vertexUv1s&&u.enable(12),P.vertexUv2s&&u.enable(13),P.vertexUv3s&&u.enable(14),P.vertexTangents&&u.enable(15),P.anisotropy&&u.enable(16),P.alphaHash&&u.enable(17),P.batching&&u.enable(18),P.dispersion&&u.enable(19),P.retroreflection&&u.enable(24),P.diffuseRoughness&&u.enable(25),P.batchingColor&&u.enable(20),P.gradientMap&&u.enable(21),P.packedNormalMap&&u.enable(22),P.vertexNormals&&u.enable(23),w.push(u.mask),u.disableAll(),P.fog&&u.enable(0),P.useFog&&u.enable(1),P.flatShading&&u.enable(2),P.logarithmicDepthBuffer&&u.enable(3),P.reversedDepthBuffer&&u.enable(4),P.skinning&&u.enable(5),P.morphTargets&&u.enable(6),P.morphNormals&&u.enable(7),P.morphColors&&u.enable(8),P.premultipliedAlpha&&u.enable(9),P.shadowMapEnabled&&u.enable(10),P.doubleSided&&u.enable(11),P.flipSided&&u.enable(12),P.useDepthPacking&&u.enable(13),P.dithering&&u.enable(14),P.transmission&&u.enable(15),P.sheen&&u.enable(16),P.opaque&&u.enable(17),P.pointsUvs&&u.enable(18),P.decodeVideoTexture&&u.enable(19),P.decodeVideoTextureEmissive&&u.enable(20),P.alphaToCoverage&&u.enable(21),P.numLightProbeGrids>0&&u.enable(22),P.hasPositionAttribute&&u.enable(23),w.push(u.mask)}function N(w){const P=y[w.type];let K;if(P){const z=Di[P];K=Zy.clone(z.uniforms)}else K=w.uniforms;return K}function F(w,P){let K=_.get(P);return K!==void 0?++K.usedTimes:(K=new bb(s,P,w,o),m.push(K),_.set(P,K)),K}function L(w){if(--w.usedTimes===0){const P=m.indexOf(w);m[P]=m[m.length-1],m.pop(),_.delete(w.cacheKey),w.destroy()}}function U(w){f.remove(w)}function O(){f.dispose()}return{getParameters:M,getProgramCacheKey:C,getUniforms:N,acquireProgram:F,releaseProgram:L,releaseShaderCache:U,programs:m,dispose:O}}function Nb(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,p){s.get(u)[f]=p}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Pb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Qm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jm(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(y){let E=0;return y.isInstancedMesh&&(E+=2),y.isSkinnedMesh&&(E+=1),E}function f(y,E,M,C,x,v){let N=s[e];return N===void 0?(N={id:y.id,object:y,geometry:E,material:M,materialVariant:u(y),groupOrder:C,renderOrder:y.renderOrder,z:x,group:v},s[e]=N):(N.id=y.id,N.object=y,N.geometry=E,N.material=M,N.materialVariant=u(y),N.groupOrder=C,N.renderOrder=y.renderOrder,N.z=x,N.group=v),e++,N}function p(y,E,M,C,x,v,N){N.reversedDepth===!0&&(x=-x);const F=f(y,E,M,C,x,v);M.transmission>0?r.push(F):M.transparent===!0?o.push(F):t.push(F)}function m(y,E,M,C,x,v){const N=f(y,E,M,C,x,v);M.transmission>0?r.unshift(N):M.transparent===!0?o.unshift(N):t.unshift(N)}function _(y,E){t.length>1&&t.sort(y||Pb),r.length>1&&r.sort(E||Qm),o.length>1&&o.sort(E||Qm)}function S(){for(let y=e,E=s.length;y<E;y++){const M=s[y];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:p,unshift:m,finish:S,sort:_}}function Lb(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Jm,s.set(r,[u])):o>=l.length?(u=new Jm,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Db(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Rt};break;case"SpotLight":t={position:new le,direction:new le,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new le,halfWidth:new le,halfHeight:new le};break}return s[e.id]=t,t}}}function Ib(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ub=0;function Ob(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fb(s){const e=new Db,t=Ib(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new le);const o=new le,l=new rn,u=new rn;function f(m){let _=0,S=0,y=0;for(let ee=0;ee<9;ee++)r.probe[ee].set(0,0,0);let E=0,M=0,C=0,x=0,v=0,N=0,F=0,L=0,U=0,O=0,w=0,P=0,K=0,z=0;m.sort(Ob);for(let ee=0,de=m.length;ee<de;ee++){const W=m[ee],ae=W.color,pe=W.intensity,Z=W.distance;let Q=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Zr?Q=W.shadow.map.texture:Q=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)_+=ae.r*pe,S+=ae.g*pe,y+=ae.b*pe;else if(W.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(W.sh.coefficients[Y],pe);z++}else if(W.isSunLight){const Y=e.get(W);if(Y.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const D=W.shadow,b=t.get(W);b.shadowIntensity=D.intensity,b.shadowBias=D.bias,b.shadowNormalBias=D.normalBias,b.shadowRadius=D.radius,b.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),r.sunShadow[M]=b,r.sunShadowMap[M]=Q;const H=D.getViewportCount();for(let me=0;me<H;me++)r.sunShadowMatrix[C+me]=D.getMatrix(me),r.sunShadowCascade[C+me]=D._cascadeData[me];C+=H,M++}r.sun[E]=Y,E++}else if(W.isDirectionalLight){const Y=e.get(W);if(Y.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const D=W.shadow,b=t.get(W);b.shadowIntensity=D.intensity,b.shadowBias=D.bias,b.shadowNormalBias=D.normalBias,b.shadowRadius=D.radius,b.shadowMapSize=D.mapSize,r.directionalShadow[x]=b,r.directionalShadowMap[x]=Q,r.directionalShadowMatrix[x]=W.shadow.matrix,U++}r.directional[x]=Y,x++}else if(W.isSpotLight){const Y=e.get(W);Y.position.setFromMatrixPosition(W.matrixWorld),Y.color.copy(ae).multiplyScalar(pe),Y.distance=Z,Y.coneCos=Math.cos(W.angle),Y.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),Y.decay=W.decay,r.spot[N]=Y;const D=W.shadow;if(W.map&&(r.spotLightMap[P]=W.map,P++,D.updateMatrices(W),W.castShadow&&K++),r.spotLightMatrix[N]=D.matrix,W.castShadow){const b=t.get(W);b.shadowIntensity=D.intensity,b.shadowBias=D.bias,b.shadowNormalBias=D.normalBias,b.shadowRadius=D.radius,b.shadowMapSize=D.mapSize,r.spotShadow[N]=b,r.spotShadowMap[N]=Q,w++}N++}else if(W.isRectAreaLight){const Y=e.get(W);Y.color.copy(ae).multiplyScalar(pe),Y.halfWidth.set(W.width*.5,0,0),Y.halfHeight.set(0,W.height*.5,0),r.rectArea[F]=Y,F++}else if(W.isPointLight){const Y=e.get(W);if(Y.color.copy(W.color).multiplyScalar(W.intensity),Y.distance=W.distance,Y.decay=W.decay,W.castShadow){const D=W.shadow,b=t.get(W);b.shadowIntensity=D.intensity,b.shadowBias=D.bias,b.shadowNormalBias=D.normalBias,b.shadowRadius=D.radius,b.shadowMapSize=D.mapSize,b.shadowCameraNear=D.camera.near,b.shadowCameraFar=D.camera.far,r.pointShadow[v]=b,r.pointShadowMap[v]=Q,r.pointShadowMatrix[v]=W.shadow.matrix,O++}r.point[v]=Y,v++}else if(W.isHemisphereLight){const Y=e.get(W);Y.skyColor.copy(W.color).multiplyScalar(pe),Y.groundColor.copy(W.groundColor).multiplyScalar(pe),r.hemi[L]=Y,L++}}F>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ve.LTC_FLOAT_1,r.rectAreaLTC2=Ve.LTC_FLOAT_2):(r.rectAreaLTC1=Ve.LTC_HALF_1,r.rectAreaLTC2=Ve.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=S,r.ambient[2]=y;const q=r.hash;(q.sunLength!==E||q.directionalLength!==x||q.pointLength!==v||q.spotLength!==N||q.rectAreaLength!==F||q.hemiLength!==L||q.numSunShadows!==M||q.numDirectionalShadows!==U||q.numPointShadows!==O||q.numSpotShadows!==w||q.numSpotMaps!==P||q.numLightProbes!==z)&&(r.sun.length=E,r.directional.length=x,r.spot.length=N,r.rectArea.length=F,r.point.length=v,r.hemi.length=L,r.sunShadow.length=M,r.sunShadowMap.length=M,r.sunShadowMatrix.length=C,r.sunShadowCascade.length=C,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=O,r.pointShadowMap.length=O,r.pointShadowMatrix.length=O,r.spotShadow.length=w,r.spotShadowMap.length=w,r.spotLightMatrix.length=w+P-K,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=K,r.numLightProbes=z,q.sunLength=E,q.directionalLength=x,q.pointLength=v,q.spotLength=N,q.rectAreaLength=F,q.hemiLength=L,q.numSunShadows=M,q.numDirectionalShadows=U,q.numPointShadows=O,q.numSpotShadows=w,q.numSpotMaps=P,q.numLightProbes=z,r.version=Ub++)}function p(m,_){let S=0,y=0,E=0,M=0,C=0,x=0;const v=_.matrixWorldInverse;for(let N=0,F=m.length;N<F;N++){const L=m[N];if(L.isSunLight){const U=r.sun[S];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(v),S++}else if(L.isDirectionalLight){const U=r.directional[y];U.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(v),y++}else if(L.isSpotLight){const U=r.spot[M];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(v),U.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(v),M++}else if(L.isRectAreaLight){const U=r.rectArea[C];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(v),u.identity(),l.copy(L.matrixWorld),l.premultiply(v),u.extractRotation(l),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),C++}else if(L.isPointLight){const U=r.point[E];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(v),E++}else if(L.isHemisphereLight){const U=r.hemi[x];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(v),x++}}}return{setup:f,setupView:p,state:r}}function e0(s){const e=new Fb(s),t=[],r=[],o=[];function l(S){_.camera=S,t.length=0,r.length=0,o.length=0}function u(S){S.isLightProbeGrid?o.push(S):t.push(S)}function f(S){r.push(S)}function p(){e.setup(t),o.sort((S,y)=>S.priority-y.priority||S.id-y.id)}function m(S){e.setupView(t,S)}const _={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:_,setupLights:p,setupLightsView:m,pushLight:u,pushShadow:f}}function kb(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new e0(s),e.set(o,[f])):l>=u.length?(f=new e0(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const Bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hb=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],Gb=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],t0=new rn,Ua=new le,ad=new le;function Vb(s,e,t){let r=new Bl;const o=new Ot,l=new Ot,u=new nn,f=new tS,p=new nS,m={},_=t.maxTextureSize,S={[Kr]:jn,[jn]:Kr,[Qi]:Qi},y=new Jr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Bb,fragmentShader:zb}),E=y.clone();E.defines.HORIZONTAL_PASS=1;const M=new Mi;M.setAttribute("position",new Yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Nr(M,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let v=this.type;this.render=function(O,w,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;this.type===H_&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wl);const K=s.getRenderTarget(),z=s.getActiveCubeFace(),q=s.getActiveMipmapLevel(),ee=s.state;ee.setBlending(zs),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const de=v!==this.type;de&&w.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(ae=>ae.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,ae=O.length;W<ae;W++){const pe=O[W],Z=pe.shadow;if(Z===void 0){ft("WebGLShadowMap:",pe,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const Q=Z.getFrameExtents();o.multiply(Q),l.copy(Z.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(l.x=Math.floor(_/Q.x),o.x=l.x*Q.x,Z.mapSize.x=l.x),o.y>_&&(l.y=Math.floor(_/Q.y),o.y=l.y*Q.y,Z.mapSize.y=l.y));const Y=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Y,Z.map===null||de===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Fa){if(pe.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Oi(o.x,o.y,{format:Zr,type:ki,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),Z.map.texture.name=pe.name+".shadowMap",Z.map.depthTexture=new Ws(o.x,o.y,Ii),Z.map.depthTexture.name=pe.name+".shadowMapDepth",Z.map.depthTexture.format=Rr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=bn,Z.map.depthTexture.magFilter=bn}else pe.isPointLight?(Z.map=new bf(o.x),Z.map.depthTexture=new Gg(o.x,Fi)):(Z.map=new Oi(o.x,o.y),Z.map.depthTexture=new Ws(o.x,o.y,Fi)),Z.map.depthTexture.name=pe.name+".shadowMap",Z.map.depthTexture.format=Rr,this.type===wl?(Z.map.depthTexture.compareFunction=Y?Pg:Ng,Z.map.depthTexture.minFilter=Wn,Z.map.depthTexture.magFilter=Wn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=bn,Z.map.depthTexture.magFilter=bn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==o.x||Z.map.height!==o.y)&&Z.map.setSize(o.x,o.y);const D=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();pe.isPointLight!==!0&&Z.updateMatrices(pe,P);const b=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:P.layers;for(let H=0;H<D;H++){const me=Z.getCamera(H);if(pe.isPointLight){const j=Z.camera,oe=Z.matrix,fe=pe.distance||j.far;fe!==j.far&&(j.far=fe,j.updateProjectionMatrix()),Ua.setFromMatrixPosition(pe.matrixWorld),j.position.copy(Ua),ad.copy(j.position),ad.add(Hb[H]),j.up.copy(Gb[H]),j.lookAt(ad),j.updateMatrixWorld(),oe.makeTranslation(-Ua.x,-Ua.y,-Ua.z),t0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(t0,j.coordinateSystem,j.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,H),s.clear();else{H===0&&(s.setRenderTarget(Z.map),s.clear());const j=Z.getViewport(H);u.set(l.x*j.x,l.y*j.y,l.x*j.z,l.y*j.w),ee.viewport(u)}r=Z.getFrustum(H),L(w,P,me,pe,b,this.type)}Z.isPointLightShadow!==!0&&this.type===Fa&&N(Z,P),Z.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(K,z,q)};function N(O,w){const P=e.update(C);y.defines.VSM_SAMPLES!==O.blurSamples&&(y.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,y.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new Oi(o.x,o.y,{format:Zr,type:ki}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),y.uniforms.shadow_pass.value=O.map.depthTexture,y.uniforms.resolution.value.set(O.map.width,O.map.height),y.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(w,null,P,y,C,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(w,null,P,E,C,null)}function F(O,w,P,K){let z=null;const q=P.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(q!==void 0)z=q;else if(z=P.isPointLight===!0?p:f,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const ee=z.uuid,de=w.uuid;let W=m[ee];W===void 0&&(W={},m[ee]=W);let ae=W[de];ae===void 0&&(ae=z.clone(),W[de]=ae,w.addEventListener("dispose",U)),z=ae}if(z.visible=w.visible,z.wireframe=w.wireframe,K===Fa?z.side=w.shadowSide!==null?w.shadowSide:w.side:z.side=w.shadowSide!==null?w.shadowSide:S[w.side],z.alphaMap=w.alphaMap,z.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,z.map=w.map,z.clipShadows=w.clipShadows,z.clippingPlanes=w.clippingPlanes,z.clipIntersection=w.clipIntersection,z.displacementMap=w.displacementMap,z.displacementScale=w.displacementScale,z.displacementBias=w.displacementBias,z.wireframeLinewidth=w.wireframeLinewidth,z.linewidth=w.linewidth,P.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const ee=s.properties.get(z);ee.light=P}return z}function L(O,w,P,K,z,q){if(O.visible===!1)return;if(O.layers.test(z)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&q===Fa)&&(!O.frustumCulled||O.intersectsFrustum(r))){O.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,O.matrixWorld);const W=e.update(O),ae=O.material;if(Array.isArray(ae)){const pe=W.groups;for(let Z=0,Q=pe.length;Z<Q;Z++){const Y=pe[Z],D=ae[Y.materialIndex];if(D&&D.visible){const b=F(O,D,K,q);O.onBeforeShadow(s,O,w,P,W,b,Y),s.renderBufferDirect(P,null,W,b,O,Y),O.onAfterShadow(s,O,w,P,W,b,Y)}}}else if(ae.visible){const pe=F(O,ae,K,q);O.onBeforeShadow(s,O,w,P,W,pe,null),s.renderBufferDirect(P,null,W,pe,O,null),O.onAfterShadow(s,O,w,P,W,pe,null)}}const de=O.children;for(let W=0,ae=de.length;W<ae;W++)L(de[W],w,P,K,z,q)}function U(O){O.target.removeEventListener("dispose",U);for(const P in m){const K=m[P],z=O.target.uuid;z in K&&(K[z].dispose(),delete K[z])}}}function Wb(s,e){function t(){let B=!1;const _e=new nn;let he=null;const De=new nn(0,0,0,0);return{setMask:function(Ae){he!==Ae&&!B&&(s.colorMask(Ae,Ae,Ae,Ae),he=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,Pe,Je,xt,Ee){Ee===!0&&(Ae*=xt,Pe*=xt,Je*=xt),_e.set(Ae,Pe,Je,xt),De.equals(_e)===!1&&(s.clearColor(Ae,Pe,Je,xt),De.copy(_e))},reset:function(){B=!1,he=null,De.set(-1,0,0,0)}}}function r(){let B=!1,_e=!1,he=null,De=null,Ae=null;return{setReversed:function(Pe){if(_e!==Pe){const Je=e.get("EXT_clip_control");Pe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),_e=Pe;const xt=Ae;Ae=null,this.setClear(xt)}},getReversed:function(){return _e},setTest:function(Pe){Pe?ue(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(Pe){he!==Pe&&!B&&(s.depthMask(Pe),he=Pe)},setFunc:function(Pe){if(_e&&(Pe=Sy[Pe]),De!==Pe){switch(Pe){case cd:s.depthFunc(s.NEVER);break;case ud:s.depthFunc(s.ALWAYS);break;case dd:s.depthFunc(s.LESS);break;case Ha:s.depthFunc(s.LEQUAL);break;case fd:s.depthFunc(s.EQUAL);break;case hd:s.depthFunc(s.GEQUAL);break;case pd:s.depthFunc(s.GREATER);break;case md:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=Pe}},setLocked:function(Pe){B=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,_e&&(Pe=1-Pe),s.clearDepth(Pe))},reset:function(){B=!1,he=null,De=null,Ae=null,_e=!1}}}function o(){let B=!1,_e=null,he=null,De=null,Ae=null,Pe=null,Je=null,xt=null,Ee=null;return{setTest:function(at){B||(at?ue(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(at){_e!==at&&!B&&(s.stencilMask(at),_e=at)},setFunc:function(at,ht,ze){(he!==at||De!==ht||Ae!==ze)&&(s.stencilFunc(at,ht,ze),he=at,De=ht,Ae=ze)},setOp:function(at,ht,ze){(Pe!==at||Je!==ht||xt!==ze)&&(s.stencilOp(at,ht,ze),Pe=at,Je=ht,xt=ze)},setLocked:function(at){B=at},setClear:function(at){Ee!==at&&(s.clearStencil(at),Ee=at)},reset:function(){B=!1,_e=null,he=null,De=null,Ae=null,Pe=null,Je=null,xt=null,Ee=null}}}const l=new t,u=new r,f=new o;let p={};const m=new WeakMap;let _={},S={},y={},E=new WeakMap,M=[],C=null,x=!1,v=null,N=null,F=null,L=null,U=null,O=null,w=null,P=new Rt(0,0,0),K=0,z=!1,q=null,ee=null,de=null,W=null,ae=null;const pe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=Q>=2);let D=null,b={};const H=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),j=new nn().fromArray(H),oe=new nn().fromArray(me);function fe(B,_e,he,De){const Ae=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(B,Pe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<he;Je++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(_e+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Pe}const xe={};xe[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),ue(s.DEPTH_TEST),u.setFunc(Ha),Nt(!1),yt(im),ue(s.CULL_FACE),Et(zs);function ue(B){_[B]!==!0&&(s.enable(B),_[B]=!0)}function be(B){_[B]!==!1&&(s.disable(B),_[B]=!1)}function nt(B,_e){return y[B]!==_e?(s.bindFramebuffer(B,_e),y[B]=_e,B===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=_e),B===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function ke(B,_e){let he=M,De=!1;if(B){he=E.get(_e),he===void 0&&(he=[],E.set(_e,he));const Ae=B.textures;if(he.length!==Ae.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,Je=Ae.length;Pe<Je;Pe++)he[Pe]=s.COLOR_ATTACHMENT0+Pe;he.length=Ae.length,De=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,De=!0);De&&s.drawBuffers(he)}function Qe(B){return C!==B?(s.useProgram(B),C=B,!0):!1}const st={[Bs]:s.FUNC_ADD,[V_]:s.FUNC_SUBTRACT,[W_]:s.FUNC_REVERSE_SUBTRACT};st[j_]=s.MIN,st[X_]=s.MAX;const He={[$_]:s.ZERO,[q_]:s.ONE,[Y_]:s.SRC_COLOR,[fg]:s.SRC_ALPHA,[ty]:s.SRC_ALPHA_SATURATE,[J_]:s.DST_COLOR,[Z_]:s.DST_ALPHA,[K_]:s.ONE_MINUS_SRC_COLOR,[hg]:s.ONE_MINUS_SRC_ALPHA,[ey]:s.ONE_MINUS_DST_COLOR,[Q_]:s.ONE_MINUS_DST_ALPHA,[ny]:s.CONSTANT_COLOR,[iy]:s.ONE_MINUS_CONSTANT_COLOR,[ry]:s.CONSTANT_ALPHA,[sy]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(B,_e,he,De,Ae,Pe,Je,xt,Ee,at){if(B===zs){x===!0&&(be(s.BLEND),x=!1);return}if(x===!1&&(ue(s.BLEND),x=!0),B!==G_){if(B!==v||at!==z){if((N!==Bs||U!==Bs)&&(s.blendEquation(s.FUNC_ADD),N=Bs,U=Bs),at)switch(B){case za:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFunc(s.ONE,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",B);break}else switch(B){case za:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sm:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case am:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",B);break}F=null,L=null,O=null,w=null,P.set(0,0,0),K=0,v=B,z=at}return}Ae=Ae||_e,Pe=Pe||he,Je=Je||De,(_e!==N||Ae!==U)&&(s.blendEquationSeparate(st[_e],st[Ae]),N=_e,U=Ae),(he!==F||De!==L||Pe!==O||Je!==w)&&(s.blendFuncSeparate(He[he],He[De],He[Pe],He[Je]),F=he,L=De,O=Pe,w=Je),(xt.equals(P)===!1||Ee!==K)&&(s.blendColor(xt.r,xt.g,xt.b,Ee),P.copy(xt),K=Ee),v=B,z=!1}function bt(B,_e){B.side===Qi?be(s.CULL_FACE):ue(s.CULL_FACE);let he=B.side===jn;_e&&(he=!he),Nt(he),B.blending===za&&B.transparent===!1?Et(zs):Et(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const De=B.stencilWrite;f.setTest(De),De&&(f.setMask(B.stencilWriteMask),f.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),f.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Le(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(B){q!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),q=B)}function yt(B){B!==B_?(ue(s.CULL_FACE),B!==ee&&(B===im?s.cullFace(s.BACK):B===z_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),ee=B}function $t(B){B!==de&&(Z&&s.lineWidth(B),de=B)}function Le(B,_e,he){B?(ue(s.POLYGON_OFFSET_FILL),(W!==_e||ae!==he)&&(W=_e,ae=he,u.getReversed()&&(_e=-_e,he=-he),s.polygonOffset(_e,he))):be(s.POLYGON_OFFSET_FILL)}function Ge(B){B?ue(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function Ft(B){B===void 0&&(B=s.TEXTURE0+pe-1),D!==B&&(s.activeTexture(B),D=B)}function sn(B,_e,he){he===void 0&&(D===null?he=s.TEXTURE0+pe-1:he=D);let De=b[he];De===void 0&&(De={type:void 0,texture:void 0},b[he]=De),(De.type!==B||De.texture!==_e)&&(D!==he&&(s.activeTexture(he),D=he),s.bindTexture(B,_e||xe[B]),De.type=B,De.texture=_e)}function X(){const B=b[D];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Sn(){try{s.compressedTexImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function kt(){try{s.compressedTexImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Bt(){try{s.texSubImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Ie(){try{s.texSubImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Wt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function it(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function ot(){try{s.texStorage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function I(){try{s.texStorage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function A(){try{s.texImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function ne(){try{s.texImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function we(B){return S[B]!==void 0?S[B]:s.getParameter(B)}function ye(B,_e){S[B]!==_e&&(s.pixelStorei(B,_e),S[B]=_e)}function Ne(B){j.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),j.copy(B))}function Ue(B){oe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),oe.copy(B))}function ge(B,_e){let he=m.get(_e);he===void 0&&(he=new WeakMap,m.set(_e,he));let De=he.get(B);De===void 0&&(De=s.getUniformBlockIndex(_e,B.name),s.uniformBlockBinding(_e,De,De),he.set(B,De))}function ve(B,_e,he){const Ae=m.get(_e).get(B);p[Ae]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,he),p[Ae]=he)}function Ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),_={},S={},D=null,b={},y={},p={},E=new WeakMap,M=[],C=null,x=!1,v=null,N=null,F=null,L=null,U=null,O=null,w=null,P=new Rt(0,0,0),K=0,z=!1,q=null,ee=null,de=null,W=null,ae=null,j.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:ue,disable:be,bindFramebuffer:nt,drawBuffers:ke,useProgram:Qe,setBlending:Et,setMaterial:bt,setFlipSided:Nt,setCullFace:yt,setLineWidth:$t,setPolygonOffset:Le,setScissorTest:Ge,activeTexture:Ft,bindTexture:sn,unbindTexture:X,compressedTexImage2D:Sn,compressedTexImage3D:kt,texImage2D:A,texImage3D:ne,pixelStorei:ye,getParameter:we,updateUBOMapping:ge,uniformBlockBinding:ve,texStorage2D:ot,texStorage3D:I,texSubImage2D:Bt,texSubImage3D:Ie,compressedTexSubImage2D:Wt,compressedTexSubImage3D:it,scissor:Ne,viewport:Ue,reset:Ce}}function jb(s,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ot,_=new WeakMap,S=new Set;let y;const E=new WeakMap,M=new Set,C=new FinalizationRegistry(I=>M.delete(I));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,A){return x?new OffscreenCanvas(I,A):kl("canvas")}function N(I,A,ne){let we=1;const ye=ot(I);if((ye.width>ne||ye.height>ne)&&(we=ne/Math.max(ye.width,ye.height)),we<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ne=Math.floor(we*ye.width),Ue=Math.floor(we*ye.height);y===void 0&&(y=v(Ne,Ue));const ge=A?v(Ne,Ue):y;return ge.width=Ne,ge.height=Ue,ge.getContext("2d").drawImage(I,0,0,Ne,Ue),ft("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Ne+"x"+Ue+")."),ge}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),I;return I}function F(I){return I.generateMipmaps}function L(I){s.generateMipmap(I)}function U(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(I,A,ne,we,ye,Ne=!1){if(I!==null){if(s[I]!==void 0)return s[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ue;we&&(Ue=e.get("EXT_texture_norm16"),Ue||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=A;if(A===s.RED&&(ne===s.FLOAT&&(ge=s.R32F),ne===s.HALF_FLOAT&&(ge=s.R16F),ne===s.UNSIGNED_BYTE&&(ge=s.R8),ne===s.UNSIGNED_SHORT&&Ue&&(ge=Ue.R16_EXT),ne===s.SHORT&&Ue&&(ge=Ue.R16_SNORM_EXT)),A===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.R8UI),ne===s.UNSIGNED_SHORT&&(ge=s.R16UI),ne===s.UNSIGNED_INT&&(ge=s.R32UI),ne===s.BYTE&&(ge=s.R8I),ne===s.SHORT&&(ge=s.R16I),ne===s.INT&&(ge=s.R32I)),A===s.RG&&(ne===s.FLOAT&&(ge=s.RG32F),ne===s.HALF_FLOAT&&(ge=s.RG16F),ne===s.UNSIGNED_BYTE&&(ge=s.RG8),ne===s.UNSIGNED_SHORT&&Ue&&(ge=Ue.RG16_EXT),ne===s.SHORT&&Ue&&(ge=Ue.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RG8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RG16UI),ne===s.UNSIGNED_INT&&(ge=s.RG32UI),ne===s.BYTE&&(ge=s.RG8I),ne===s.SHORT&&(ge=s.RG16I),ne===s.INT&&(ge=s.RG32I)),A===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),ne===s.UNSIGNED_INT&&(ge=s.RGB32UI),ne===s.BYTE&&(ge=s.RGB8I),ne===s.SHORT&&(ge=s.RGB16I),ne===s.INT&&(ge=s.RGB32I)),A===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),ne===s.UNSIGNED_INT&&(ge=s.RGBA32UI),ne===s.BYTE&&(ge=s.RGBA8I),ne===s.SHORT&&(ge=s.RGBA16I),ne===s.INT&&(ge=s.RGBA32I)),A===s.RGB&&(ne===s.UNSIGNED_SHORT&&Ue&&(ge=Ue.RGB16_EXT),ne===s.SHORT&&Ue&&(ge=Ue.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(ge=s.R11F_G11F_B10F)),A===s.RGBA){const ve=Ne?Ol:At.getTransfer(ye);ne===s.FLOAT&&(ge=s.RGBA32F),ne===s.HALF_FLOAT&&(ge=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(ge=ve===Ht?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Ue&&(ge=Ue.RGBA16_EXT),ne===s.SHORT&&Ue&&(ge=Ue.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function w(I,A){let ne;return I?A===null||A===Fi||A===Vs?ne=s.DEPTH24_STENCIL8:A===Ii?ne=s.DEPTH32F_STENCIL8:A===Va&&(ne=s.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Fi||A===Vs?ne=s.DEPTH_COMPONENT24:A===Ii?ne=s.DEPTH_COMPONENT32F:A===Va&&(ne=s.DEPTH_COMPONENT16),ne}function P(I,A){return F(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==Wn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function K(I){const A=new WeakRef(I);r.get(I).__ref=A,M.add(A),C.register(I,A,A)}function z(I){const A=r.get(I).__ref;A!==void 0&&(M.delete(A),C.unregister(A))}function q(I){de(I.target)}function ee(I){W(I.target)}function de(I){I.removeEventListener("dispose",q),z(I),pe(I),I.isVideoTexture&&_.delete(I),I.isHTMLTexture&&S.delete(I)}function W(I){I.removeEventListener("dispose",ee),z(I),Q(I)}function ae(){for(const I of M){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):de(A))}M.clear(),S.clear()}function pe(I){const A=r.get(I);if(A.__webglInit===void 0)return;const ne=I.source,we=E.get(ne);if(we){const ye=we[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&Z(I),Object.keys(we).length===0&&E.delete(ne)}r.remove(I)}function Z(I){const A=r.get(I);s.deleteTexture(A.__webglTexture);const ne=I.source,we=E.get(ne);delete we[A.__cacheKey],u.memory.textures--}function Q(I){const A=r.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ne=I.depthTexture;if(ne&&ne.renderTarget===I&&de(ne),I.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let Ne=0;Ne<A.__webglFramebuffer[ye].length;Ne++)s.deleteFramebuffer(A.__webglFramebuffer[ye][Ne]);else s.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)s.deleteFramebuffer(A.__webglFramebuffer[ye]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const we=I.textures;for(let ye=0,Ne=we.length;ye<Ne;ye++){const Ue=r.get(we[ye]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),u.memory.textures--),r.remove(we[ye])}r.remove(I)}let Y=0;function D(){Y=0}function b(){return Y}function H(I){Y=I}function me(){const I=Y;return I>=o.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,I}function j(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function oe(I,A){const ne=r.get(I);if(I.isVideoTexture&&Wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ne.__version!==I.version){const we=I.image;if(we===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(ne,I,A);return}}else I.isExternalTexture&&(ne.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+A)}function fe(I,A){const ne=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ne.__version!==I.version){bt(ne,I,A);return}else I.isExternalTexture&&(ne.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+A)}function xe(I,A){const ne=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ne.__version!==I.version){bt(ne,I,A);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+A)}function ue(I,A){const ne=r.get(I);if(I.version>0&&ne.__version!==I.version){Nt(ne,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+A)}const be={[gd]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[xd]:s.MIRRORED_REPEAT},nt={[bn]:s.NEAREST,[ly]:s.NEAREST_MIPMAP_NEAREST,[tl]:s.NEAREST_MIPMAP_LINEAR,[Wn]:s.LINEAR,[Iu]:s.LINEAR_MIPMAP_NEAREST,[Ar]:s.LINEAR_MIPMAP_LINEAR},ke={[fy]:s.NEVER,[Lg]:s.ALWAYS,[hy]:s.LESS,[Ng]:s.LEQUAL,[py]:s.EQUAL,[Pg]:s.GEQUAL,[my]:s.GREATER,[gy]:s.NOTEQUAL};function Qe(I,A){if(A.type===Ii&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Wn||A.magFilter===Iu||A.magFilter===tl||A.magFilter===Ar||A.minFilter===Wn||A.minFilter===Iu||A.minFilter===tl||A.minFilter===Ar)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,be[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,be[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,be[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,nt[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,nt[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ke[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bn||A.minFilter!==tl&&A.minFilter!==Ar||A.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function st(I,A){let ne=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",q),K(A));const we=A.source;let ye=E.get(we);ye===void 0&&(ye={},E.set(we,ye));const Ne=j(A);if(Ne!==I.__cacheKey){ye[Ne]===void 0&&(ye[Ne]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),ye[Ne].usedTimes++;const Ue=ye[I.__cacheKey];Ue!==void 0&&(ye[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&Z(A)),I.__cacheKey=Ne,I.__webglTexture=ye[Ne].texture}return ne}function He(I,A,ne){return Math.floor(Math.floor(I/ne)/A)}function Et(I,A,ne,we){const Ne=I.updateRanges;if(Ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,ne,we,A.data);else{Ne.sort((B,_e)=>B.start-_e.start);let Ue=0;for(let B=1;B<Ne.length;B++){const _e=Ne[Ue],he=Ne[B],De=_e.start+_e.count,Ae=He(he.start,A.width,4),Pe=He(_e.start,A.width,4);he.start<=De+1&&Ae===Pe&&He(he.start+he.count-1,A.width,4)===Ae?_e.count=Math.max(_e.count,he.start+he.count-_e.start):(++Ue,Ne[Ue]=he)}Ne.length=Ue+1;const ge=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let B=0,_e=Ne.length;B<_e;B++){const he=Ne[B],De=Math.floor(he.start/4),Ae=Math.ceil(he.count/4),Pe=De%A.width,Je=Math.floor(De/A.width),xt=Ae,Ee=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(s.TEXTURE_2D,0,Pe,Je,xt,Ee,ne,we,A.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ge),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function bt(I,A,ne){let we=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(we=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(we=s.TEXTURE_3D);const ye=st(I,A),Ne=A.source;t.bindTexture(we,I.__webglTexture,s.TEXTURE0+ne);const Ue=r.get(Ne);if(Ne.version!==Ue.__version||ye===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Ee=At.getPrimaries(At.workingColorSpace),at=A.colorSpace===Tr?null:At.getPrimaries(A.colorSpace),ht=A.colorSpace===Tr||Ee===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ve=N(A.image,!1,o.maxTextureSize);ve=it(A,ve);const Ce=l.convert(A.format,A.colorSpace),B=l.convert(A.type);let _e=O(A.internalFormat,Ce,B,A.normalized,A.colorSpace,A.isVideoTexture);Qe(we,A);let he;const De=A.mipmaps,Ae=A.isVideoTexture!==!0,Pe=Ue.__version===void 0||ye===!0,Je=Ne.dataReady,xt=P(A,ve);if(A.isDepthTexture)_e=w(A.format===Cr,A.type),Pe&&(Ae?t.texStorage2D(s.TEXTURE_2D,1,_e,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,_e,ve.width,ve.height,0,Ce,B,null));else if(A.isDataTexture)if(De.length>0){Ae&&Pe&&t.texStorage2D(s.TEXTURE_2D,xt,_e,De[0].width,De[0].height);for(let Ee=0,at=De.length;Ee<at;Ee++)he=De[Ee],Ae?Je&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,he.width,he.height,Ce,B,he.data):t.texImage2D(s.TEXTURE_2D,Ee,_e,he.width,he.height,0,Ce,B,he.data);A.generateMipmaps=!1}else Ae?(Pe&&t.texStorage2D(s.TEXTURE_2D,xt,_e,ve.width,ve.height),Je&&Et(A,ve,Ce,B)):t.texImage2D(s.TEXTURE_2D,0,_e,ve.width,ve.height,0,Ce,B,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ae&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xt,_e,De[0].width,De[0].height,ve.depth);for(let Ee=0,at=De.length;Ee<at;Ee++)if(he=De[Ee],A.format!==Ui)if(Ce!==null)if(Ae){if(Je)if(A.layerUpdates.size>0){const ht=Im(he.width,he.height,A.format,A.type);for(const ze of A.layerUpdates){const Tt=he.data.subarray(ze*ht/he.data.BYTES_PER_ELEMENT,(ze+1)*ht/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,ze,he.width,he.height,1,Ce,Tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,ve.depth,Ce,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,_e,he.width,he.height,ve.depth,0,he.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,ve.depth,Ce,B,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,_e,he.width,he.height,ve.depth,0,Ce,B,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ae&&Pe&&t.texStorage2D(s.TEXTURE_2D,xt,_e,De[0].width,De[0].height);for(let Ee=0,at=De.length;Ee<at;Ee++)he=De[Ee],A.format!==Ui?Ce!==null?Ae?Je&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,_e,he.width,he.height,0,he.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Je&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,he.width,he.height,Ce,B,he.data):t.texImage2D(s.TEXTURE_2D,Ee,_e,he.width,he.height,0,Ce,B,he.data)}else if(A.isDataArrayTexture)if(Ae){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xt,_e,ve.width,ve.height,ve.depth),Je)if(A.layerUpdates.size>0){const Ee=Im(ve.width,ve.height,A.format,A.type);for(const at of A.layerUpdates){const ht=ve.data.subarray(at*Ee/ve.data.BYTES_PER_ELEMENT,(at+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,ve.width,ve.height,1,Ce,B,ht)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ce,B,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,_e,ve.width,ve.height,ve.depth,0,Ce,B,ve.data);else if(A.isData3DTexture)Ae?(Pe&&t.texStorage3D(s.TEXTURE_3D,xt,_e,ve.width,ve.height,ve.depth),Je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ce,B,ve.data)):t.texImage3D(s.TEXTURE_3D,0,_e,ve.width,ve.height,ve.depth,0,Ce,B,ve.data);else if(A.isFramebufferTexture){if(Pe)if(Ae)t.texStorage2D(s.TEXTURE_2D,xt,_e,ve.width,ve.height);else{let Ee=ve.width,at=ve.height;for(let ht=0;ht<xt;ht++)t.texImage2D(s.TEXTURE_2D,ht,_e,Ee,at,0,Ce,B,null),Ee>>=1,at>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const Ee=s.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),ve.parentNode!==Ee){Ee.appendChild(ve),S.add(A),Ee.onpaint=at=>{const ht=at.changedElements;for(const ze of S)ht.includes(ze.image)&&(ze.needsUpdate=!0)},Ee.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ve);else{const ht=s.RGBA,ze=s.RGBA,Tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ht,ze,Tt,ve)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ae&&Pe){const Ee=ot(De[0]);t.texStorage2D(s.TEXTURE_2D,xt,_e,Ee.width,Ee.height)}for(let Ee=0,at=De.length;Ee<at;Ee++)he=De[Ee],Ae?Je&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ce,B,he):t.texImage2D(s.TEXTURE_2D,Ee,_e,Ce,B,he);A.generateMipmaps=!1}else if(Ae){if(Pe){const Ee=ot(ve);t.texStorage2D(s.TEXTURE_2D,xt,_e,Ee.width,Ee.height)}Je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,B,ve)}else t.texImage2D(s.TEXTURE_2D,0,_e,Ce,B,ve);F(A)&&A.mipmapsAutoUpdate===!0&&L(we),Ue.__version=Ne.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Nt(I,A,ne){if(A.image.length!==6)return;const we=st(I,A),ye=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ne);const Ne=r.get(ye);if(ye.version!==Ne.__version||we===!0){t.activeTexture(s.TEXTURE0+ne);const Ue=At.getPrimaries(At.workingColorSpace),ge=A.colorSpace===Tr?null:At.getPrimaries(A.colorSpace),ve=A.colorSpace===Tr||Ue===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ce=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,_e=[];for(let ze=0;ze<6;ze++)!Ce&&!B?_e[ze]=N(A.image[ze],!0,o.maxCubemapSize):_e[ze]=B?A.image[ze].image:A.image[ze],_e[ze]=it(A,_e[ze]);const he=_e[0],De=l.convert(A.format,A.colorSpace),Ae=l.convert(A.type);let Pe=O(A.internalFormat,De,Ae,A.normalized,A.colorSpace);const Je=A.isVideoTexture!==!0,xt=Ne.__version===void 0||we===!0,Ee=ye.dataReady;let at=P(A,he);Qe(s.TEXTURE_CUBE_MAP,A);let ht;if(A.isDepthTexture){if(Pe=w(A.format===Cr,A.type),xt)if(Je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pe,he.width,he.height);else for(let ze=0;ze<6;ze++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Pe,he.width,he.height,0,De,Ae,null)}else if(Ce){Je&&xt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Pe,he.width,he.height);for(let ze=0;ze<6;ze++){ht=_e[ze].mipmaps;for(let Tt=0;Tt<ht.length;Tt++){const Zt=ht[Tt];A.format!==Ui?De!==null?Je?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt,0,0,Zt.width,Zt.height,De,Zt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt,Pe,Zt.width,Zt.height,0,Zt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt,0,0,Zt.width,Zt.height,De,Ae,Zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt,Pe,Zt.width,Zt.height,0,De,Ae,Zt.data)}}}else{if(ht=A.mipmaps,Je&&xt){ht.length>0&&at++;const ze=ot(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Pe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(B){Je?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,_e[ze].width,_e[ze].height,De,Ae,_e[ze].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Pe,_e[ze].width,_e[ze].height,0,De,Ae,_e[ze].data);for(let Tt=0;Tt<ht.length;Tt++){const Xn=ht[Tt].image[ze].image;Je?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt+1,0,0,Xn.width,Xn.height,De,Ae,Xn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt+1,Pe,Xn.width,Xn.height,0,De,Ae,Xn.data)}}else{Je?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,De,Ae,_e[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Pe,De,Ae,_e[ze]);for(let Tt=0;Tt<ht.length;Tt++){const Zt=ht[Tt];Je?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt+1,0,0,De,Ae,Zt.image[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Tt+1,Pe,De,Ae,Zt.image[ze])}}}F(A)&&A.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),Ne.__version=ye.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function yt(I,A,ne,we,ye,Ne){const Ue=l.convert(ne.format,ne.colorSpace),ge=l.convert(ne.type),ve=O(ne.internalFormat,Ue,ge,ne.normalized,ne.colorSpace),Ce=r.get(A),B=r.get(ne);if(B.__renderTarget=A,!Ce.__hasExternalTextures){const _e=Math.max(1,A.width>>Ne),he=Math.max(1,A.height>>Ne);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,Ne,ve,_e,he,A.depth,0,Ue,ge,null):t.texImage2D(ye,Ne,ve,_e,he,0,Ue,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Ie(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,ye,B.__webglTexture,0,Bt(A)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,we,ye,B.__webglTexture,Ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(I,A,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const we=A.depthTexture,ye=we&&we.isDepthTexture?we.type:null,Ne=w(A.stencilBuffer,ye),Ue=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ie(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt(A),Ne,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt(A),Ne,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,I)}else{const we=A.textures;for(let ye=0;ye<we.length;ye++){const Ne=we[ye],Ue=l.convert(Ne.format,Ne.colorSpace),ge=l.convert(Ne.type),ve=O(Ne.internalFormat,Ue,ge,Ne.normalized,Ne.colorSpace);Ie(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt(A),ve,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt(A),ve,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ve,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(I,A,ne){const we=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ye=r.get(A.depthTexture);ye.__renderTarget=A;const Ne=we?A.depthTexture.image[0]:A.depthTexture.image;(!ye.__webglTexture||Ne.width!==A.width||Ne.height!==A.height)&&(Ne.width=A.width,Ne.height=A.height,A.depthTexture.needsUpdate=!0),we?ue(A.depthTexture,0):oe(A.depthTexture,0);const Ue=ye.__webglTexture,ge=Bt(A),ve=we?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Ce=A.depthTexture.format===Cr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Rr)Ie(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,ve,Ue,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,ve,Ue,0);else if(A.depthTexture.format===Cr)Ie(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,ve,Ue,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,ve,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(I){const A=r.get(I),ne=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const we=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),we){const ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,we.removeEventListener("dispose",ye)};we.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=we}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(ne)for(let we=0;we<6;we++)Le(A.__webglFramebuffer[we],I,we);else I.texture.mipmaps.length>0?Le(A.__webglFramebuffer[0],I,0):Le(A.__webglFramebuffer,I,0);else if(ne){A.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[we]),A.__webglDepthbuffer[we]===void 0)A.__webglDepthbuffer[we]=s.createRenderbuffer(),$t(A.__webglDepthbuffer[we],I,!1);else{const ye=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=A.__webglDepthbuffer[we];s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Ne)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),$t(A.__webglDepthbuffer,I,!1);else{const ye=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(I,A,ne){const we=r.get(I);A!==void 0&&yt(we.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Ge(I)}function sn(I){const A=I.texture,ne=r.get(I),we=r.get(A);I.addEventListener("dispose",ee),K(I);const ye=I.textures,Ne=I.isWebGLCubeRenderTarget===!0,Ue=ye.length>1;if(Ue||(we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture()),we.__version=A.version,u.memory.textures++),Ne){ne.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(A.mipmaps.length>0){ne.__webglFramebuffer[ge]=[];for(let ve=0;ve<A.mipmaps.length;ve++)ne.__webglFramebuffer[ge][ve]=s.createFramebuffer()}else ne.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ge=0;ge<A.mipmaps.length;ge++)ne.__webglFramebuffer[ge]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ge=0,ve=ye.length;ge<ve;ge++){const Ce=r.get(ye[ge]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&Ie(I)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ge=0;ge<ye.length;ge++){const ve=ye[ge];ne.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);const Ce=l.convert(ve.format,ve.colorSpace),B=l.convert(ve.type),_e=O(ve.internalFormat,Ce,B,ve.normalized,ve.colorSpace,I.isXRRenderTarget===!0),he=Bt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,_e,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),$t(ne.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(s.TEXTURE_CUBE_MAP,we.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,A);for(let ge=0;ge<6;ge++)if(A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)yt(ne.__webglFramebuffer[ge][ve],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ve);else yt(ne.__webglFramebuffer[ge],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);F(A)?L(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let ge=0,ve=ye.length;ge<ve;ge++){const Ce=ye[ge],B=r.get(Ce);let _e=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,B.__webglTexture),Qe(_e,Ce),yt(ne.__webglFramebuffer,I,Ce,s.COLOR_ATTACHMENT0+ge,_e,0),F(Ce)&&L(_e)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,we.__webglTexture),Qe(ge,A),A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)yt(ne.__webglFramebuffer[ve],I,A,s.COLOR_ATTACHMENT0,ge,ve);else yt(ne.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,ge,0);F(A)?L(ge):A.mipmaps.length>0&&s.texParameteri(ge,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ge(I)}function X(I){const A=I.textures;for(let ne=0,we=A.length;ne<we;ne++){const ye=A[ne];if(F(ye)&&ye.mipmapsAutoUpdate===!0){const Ne=U(I),Ue=r.get(ye).__webglTexture;t.bindTexture(Ne,Ue),L(Ne),t.unbindTexture()}}}const Sn=[];function kt(I){if(I.samples>0){if(Ie(I)===!1){const A=I.textures,ne=I.width,we=I.height;let ye=s.COLOR_BUFFER_BIT;const Ne=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=r.get(I),ge=A.length>1;if(ge)for(let Ce=0;Ce<A.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<A.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const B=r.get(A[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,ne,we,0,0,ne,we,ye,s.NEAREST),p===!0&&(Sn.length=0,Sn.push(s.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Sn.push(Ne),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ce=0;Ce<A.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const B=r.get(A[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,B,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Bt(I){return Math.min(o.maxSamples,I.samples)}function Ie(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Wt(I){const A=u.render.frame;_.get(I)!==A&&(_.set(I,A),I.update())}function it(I,A){const ne=I.colorSpace,we=I.format,ye=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ne!==Ul&&ne!==Tr&&(At.getTransfer(ne)===Ht?(we!==Ui||ye!==li)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",ne)),A}function ot(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=me,this.resetTextureUnits=D,this.getTextureUnits=b,this.setTextureUnits=H,this.setTexture2D=oe,this.setTexture2DArray=fe,this.setTexture3D=xe,this.setTextureCube=ue,this.rebindTextures=Ft,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ie,this.dispose=ae}function Xb(s,e){function t(r,o=Tr){let l;const u=At.getTransfer(o);if(r===li)return s.UNSIGNED_BYTE;if(r===pf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===mf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===wg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Tg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Eg)return s.BYTE;if(r===bg)return s.SHORT;if(r===Va)return s.UNSIGNED_SHORT;if(r===hf)return s.INT;if(r===Fi)return s.UNSIGNED_INT;if(r===Ii)return s.FLOAT;if(r===ki)return s.HALF_FLOAT;if(r===Ag)return s.ALPHA;if(r===Cg)return s.RGB;if(r===Ui)return s.RGBA;if(r===Rr)return s.DEPTH_COMPONENT;if(r===Cr)return s.DEPTH_STENCIL;if(r===Rg)return s.RED;if(r===gf)return s.RED_INTEGER;if(r===Zr)return s.RG;if(r===xf)return s.RG_INTEGER;if(r===vf)return s.RGBA_INTEGER;if(r===Tl||r===Al||r===Cl||r===Rl)if(u===Ht)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Tl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Al)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Tl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Al)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vd||r===_d||r===yd||r===Sd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===vd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_d)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Md||r===Ed||r===bd||r===wd||r===Td||r===Dl||r===Ad)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Md||r===Ed)return u===Ht?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===bd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===wd)return l.COMPRESSED_R11_EAC;if(r===Td)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Dl)return l.COMPRESSED_RG11_EAC;if(r===Ad)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Cd||r===Rd||r===Nd||r===Pd||r===Ld||r===Dd||r===Id||r===Ud||r===Od||r===Fd||r===kd||r===Bd||r===zd||r===Hd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Cd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ld)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Id)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ud)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Od)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return u===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Gd||r===Vd||r===Wd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Gd)return u===Ht?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jd||r===Xd||r===Il||r===$d)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===jd)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Xd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Il)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$d)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vs?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const $b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Vg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Jr({vertexShader:$b,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nr(new Xl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kb extends es{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",p=1,m=null,_=null,S=null,y=null,E=null,M=null;const C=typeof XRWebGLBinding<"u",x=new Yb,v={},N=t.getContextAttributes();let F=null,L=null;const U=[],O=[],w=new Ot;let P=null,K=null;const z=new _i;z.viewport=new nn;const q=new _i;q.viewport=new nn;const ee=[z,q],de=new oS;let W=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=U[j];return oe===void 0&&(oe=new Vu,U[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=U[j];return oe===void 0&&(oe=new Vu,U[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=U[j];return oe===void 0&&(oe=new Vu,U[j]=oe),oe.getHandSpace()};function pe(j){const oe=O.indexOf(j.inputSource);if(oe===-1)return;const fe=U[oe];fe!==void 0&&(fe.update(j.inputSource,j.frame,m||u),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){o.removeEventListener("select",pe),o.removeEventListener("selectstart",pe),o.removeEventListener("selectend",pe),o.removeEventListener("squeeze",pe),o.removeEventListener("squeezestart",pe),o.removeEventListener("squeezeend",pe),o.removeEventListener("end",Z),o.removeEventListener("inputsourceschange",Q);for(let j=0;j<U.length;j++){const oe=O[j];oe!==null&&(O[j]=null,U[j].disconnect(oe))}W=null,ae=null,x.reset();for(const j in v)delete v[j];if(e.setRenderTarget(F),E=null,y=null,S=null,o=null,L=null,me.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(w.width,w.height,!1),K!==null){const j=K.camera;j.fov=K.fov,j.zoom=K.zoom,j.updateProjectionMatrix(),K=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){l=j,r.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){f=j,r.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(j){m=j},this.getBaseLayer=function(){return y!==null?y:E},this.getBinding=function(){return S===null&&C&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(j){if(o=j,o!==null){if(F=e.getRenderTarget(),o.addEventListener("select",pe),o.addEventListener("selectstart",pe),o.addEventListener("selectend",pe),o.addEventListener("squeeze",pe),o.addEventListener("squeezestart",pe),o.addEventListener("squeezeend",pe),o.addEventListener("end",Z),o.addEventListener("inputsourceschange",Q),N.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(w),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,xe=null,ue=null;N.depth&&(ue=N.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=N.stencil?Cr:Rr,xe=N.stencil?Vs:Fi);const be={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:l};S=this.getBinding(),y=S.createProjectionLayer(be),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new Oi(y.textureWidth,y.textureHeight,{format:Ui,type:li,depthTexture:new Ws(y.textureWidth,y.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}else{const fe={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new Oi(E.framebufferWidth,E.framebufferHeight,{format:Ui,type:li,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),m=null,u=await o.requestReferenceSpace(f),me.setContext(o),me.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(j){for(let oe=0;oe<j.removed.length;oe++){const fe=j.removed[oe],xe=O.indexOf(fe);xe>=0&&(O[xe]=null,U[xe].disconnect(fe))}for(let oe=0;oe<j.added.length;oe++){const fe=j.added[oe];let xe=O.indexOf(fe);if(xe===-1){for(let be=0;be<U.length;be++)if(be>=O.length){O.push(fe),xe=be;break}else if(O[be]===null){O[be]=fe,xe=be;break}if(xe===-1)break}const ue=U[xe];ue&&ue.connect(fe)}}function Y(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(o===null)return;let oe=j.near,fe=j.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),de.near=q.near=z.near=oe,de.far=q.far=z.far=fe,(W!==de.near||ae!==de.far)&&(o.updateRenderState({depthNear:de.near,depthFar:de.far}),W=de.near,ae=de.far),de.layers.mask=j.layers.mask|6,z.layers.mask=de.layers.mask&-5,q.layers.mask=de.layers.mask&-3;const xe=j.parent,ue=de.cameras;Y(de,xe);for(let be=0;be<ue.length;be++)Y(ue[be],xe);de.projectionMatrix.copy(z.projectionMatrix),de.projectionMatrixInverse.copy(z.projectionMatrixInverse),K===null&&j.isPerspectiveCamera&&(K={camera:j,fov:j.fov,zoom:j.zoom}),D(j,de,xe)};function D(j,oe,fe){fe===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qd*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return de},this.getFoveation=function(){if(!(y===null&&E===null))return p},this.setFoveation=function(j){p=j,y!==null&&(y.fixedFoveation=j),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(de)},this.getCameraTexture=function(j){return v[j]};let b=null;function H(j,oe){if(_=oe.getViewerPose(m||u),M=oe,_!==null){const fe=_.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let xe=!1;fe.length!==de.cameras.length&&(de.cameras.length=0,xe=!0);for(let ke=0;ke<fe.length;ke++){const Qe=fe[ke];let st=null;if(E!==null)st=E.getViewport(Qe);else{const Et=S.getViewSubImage(y,Qe);st=Et.viewport,ke===0&&(e.setRenderTargetTextures(L,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(L))}let He=ee[ke];He===void 0&&(He=new _i,He.layers.enable(ke),He.viewport=new nn,ee[ke]=He),He.matrix.fromArray(Qe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Qe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(st.x,st.y,st.width,st.height),ke===0&&(de.matrix.copy(He.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale)),xe===!0&&de.cameras.push(He)}const ue=o.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){S=r.getBinding();const ke=S.getDepthInformation(fe[0]);ke&&ke.isValid&&ke.texture&&x.init(ke,o.renderState)}if(ue&&ue.includes("camera-access")&&C){e.state.unbindTexture(),S=r.getBinding();for(let ke=0;ke<fe.length;ke++){const Qe=fe[ke].camera;if(Qe){let st=v[Qe];st||(st=new Vg,v[Qe]=st);const He=S.getCameraImage(Qe);st.sourceTexture=He}}}}for(let fe=0;fe<U.length;fe++){const xe=O[fe],ue=U[fe];xe!==null&&ue!==void 0&&ue.update(xe,oe,m||u)}b&&b(j,oe),oe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:oe}),M=null}const me=new Xg;me.setAnimationLoop(H),this.setAnimationLoop=function(j){b=j},this.dispose=function(){}}}const Zb=new rn,nx=new gt;nx.set(-1,0,0,0,1,0,0,0,1);function Qb(s,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function r(x,v){v.color.getRGB(x.fogColor.value,Wg(s)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function o(x,v,N,F,L){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?l(x,v):v.isMeshLambertMaterial?(l(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(l(x,v),S(x,v)):v.isMeshPhongMaterial?(l(x,v),_(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(l(x,v),y(x,v),v.isMeshPhysicalMaterial&&E(x,v,L)):v.isMeshMatcapMaterial?(l(x,v),M(x,v)):v.isMeshDepthMaterial?l(x,v):v.isMeshDistanceMaterial?(l(x,v),C(x,v)):v.isMeshNormalMaterial?l(x,v):v.isLineBasicMaterial?(u(x,v),v.isLineDashedMaterial&&f(x,v)):v.isPointsMaterial?p(x,v,N,F):v.isSpriteMaterial?m(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===jn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===jn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const N=e.get(v),F=N.envMap,L=N.envMapRotation;F&&(x.envMap.value=F,x.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(L)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(nx),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function u(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function f(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function p(x,v,N,F){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*N,x.scale.value=F*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function _(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function S(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function y(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function E(x,v,N){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===jn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,v){v.matcap&&(x.matcap.value=v.matcap)}function C(x,v){const N=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Jb(s,e,t,r){let o={},l={};function u(N,F){const L=F.program;r.uniformBlockBinding(N,L,o[N.id])}function f(N,F){let L=o[N.id];L===void 0&&(M(N),L=p(N),o[N.id]=L,N.addEventListener("dispose",x));const U=F.program;r.updateUBOMapping(N,U);const O=e.render.frame;l[N.id]!==O&&(m(N),l[N.id]=O)}function p(N){const F=s.createBuffer(),L=N.__size,U=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,F),s.bufferData(s.UNIFORM_BUFFER,L,U),s.bindBuffer(s.UNIFORM_BUFFER,null),F}function m(N){const F=o[N.id],L=N.uniforms,U=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,F);for(let O=0,w=L.length;O<w;O++){const P=L[O];if(Array.isArray(P))for(let K=0,z=P.length;K<z;K++)_(P[K],O,K,U);else _(P,O,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(N,F,L,U){if(y(N,F,L,U)===!0){const O=N.__offset,w=N.value;if(Array.isArray(w)){let P=0;for(let K=0;K<w.length;K++){const z=w[K],q=C(z,!0);S(z,N.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else S(w,N.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,O,N.__data)}}function S(N,F,L){typeof N=="number"||typeof N=="boolean"?F[L]=N:N.isMatrix3?(F[L]=N.elements[0],F[L+1]=N.elements[1],F[L+2]=N.elements[2],F[L+3]=0,F[L+4]=N.elements[3],F[L+5]=N.elements[4],F[L+6]=N.elements[5],F[L+7]=0,F[L+8]=N.elements[6],F[L+9]=N.elements[7],F[L+10]=N.elements[8],F[L+11]=0):ArrayBuffer.isView(N)?F.set(N.subarray(0,F.length-L),L):N.toArray(F,L)}function y(N,F,L,U){const O=N.value,w=F+"_"+L;if(Array.isArray(O)){U[w]===void 0&&(U[w]=[]);const P=U[w];let K=!1;for(let z=0;z<O.length;z++)E(O[z],P,z)===!0&&(K=!0);return K}return E(O,U,w)}function E(N,F,L){if(F[L]===void 0)return typeof N=="number"||typeof N=="boolean"?F[L]=N:ArrayBuffer.isView(N)?F[L]=N.slice():F[L]=N.clone(),!0;{const U=F[L];if(typeof N=="number"||typeof N=="boolean"){if(U!==N)return F[L]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(U.equals(N)===!1)return U.copy(N),!0}}return!1}function M(N){const F=N.uniforms;let L=0;const U=16;for(let w=0,P=F.length;w<P;w++){const K=Array.isArray(F[w])?F[w]:[F[w]];for(let z=0,q=K.length;z<q;z++){const ee=K[z],de=Array.isArray(ee.value)?ee.value:[ee.value],W=Array.isArray(F[w])||Array.isArray(ee.value);let ae=L;for(let Z=0,Q=de.length;Z<Q;Z++){const Y=de[Z],D=C(Y,W),b=L%U,H=b%D.boundary,me=b+H;L+=H,me!==0&&U-me<D.storage&&(L+=U-me),Z===0&&(ae=L),L+=D.storage}const pe=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new pe((L-ae)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=ae}}const O=L%U;return O>0&&(L+=U-O),N.__size=L,N.__cache={},this}function C(N,F){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=16,L.storage=48):N.isMatrix4?(L.boundary=16,L.storage=64):N.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(L.boundary=16,L.storage=N.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",N),F===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(N){const F=N.target;F.removeEventListener("dispose",x),s.deleteBuffer(o[F.id]),delete o[F.id],delete l[F.id]}function v(){for(const N in o)s.deleteBuffer(o[N]);o={},l={}}return{bind:u,update:f,dispose:v}}const ew=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function tw(){return Li===null&&(Li=new $y(ew,16,16,Zr,ki),Li.name="DFG_LUT",Li.minFilter=Wn,Li.magFilter=Wn,Li.wrapS=Ji,Li.wrapT=Ji,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class nw{constructor(e={}){const{canvas:t=_y(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:y=!1,outputBufferType:E=li}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const C=E,x=new Set([vf,xf,gf]),v=new Set([li,Fi,Va,Vs,pf,mf]),N=new Uint32Array(4),F=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let U=null,O=null;const w=[],P=[];let K=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let q=!1,ee=null,de=null,W=null,ae=null;this._outputColorSpace=oi;let pe=0,Z=0,Q=null,Y=-1,D=null;const b=new nn,H=new nn;let me=null;const j=new Rt(0);let oe=0,fe=t.width,xe=t.height,ue=1,be=null,nt=null;const ke=new nn(0,0,fe,xe),Qe=new nn(0,0,fe,xe);let st=!1;const He=new Bl,Et=new Mf;let bt=!1,Nt=!1;const yt=new rn,$t=new le,Le=new nn,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function sn(){return Q===null?ue:1}let X=r;function Sn(R,G){return t.getContext(R,G)}let kt,Bt,Ie,Wt,it,ot,I,A,ne,we,ye,Ne,Ue,ge,ve,Ce,B,_e,he,De,Ae,Pe,Je;try{const R={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ff}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",ze,!1),X===null){const G="webgl2";if(X=Sn(G,R),X===null)throw Sn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(R){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Ut("WebGLRenderer: "+R.message),R}function xt(){kt=new sE(X),kt.init(),Ae=new Xb(X,kt),Bt=new q1(X,kt,e,Ae),Ie=new Wb(X,kt),Bt.reversedDepthBuffer&&y&&Ie.buffers.depth.setReversed(!0),de=X.createFramebuffer(),W=X.createFramebuffer(),ae=X.createFramebuffer(),Wt=new lE(X),it=new Nb,ot=new jb(X,kt,Ie,it,Bt,Ae,Wt),I=new rE(z),A=new uS(X),Pe=new X1(X,A),ne=new aE(X,A,Wt,Pe),we=new uE(X,ne,A,Pe,Wt),_e=new cE(X,Bt,ot),ve=new Y1(it),ye=new Rb(z,I,kt,Bt,Pe,ve),Ne=new Qb(z,it),Ue=new Lb,ge=new kb(kt),B=new j1(z,I,Ie,we,M,p),Ce=new Vb(z,we,Bt),Je=new Jb(X,Wt,Bt,Ie),he=new $1(X,kt,Wt),De=new oE(X,kt,Wt),Wt.programs=ye.programs,z.capabilities=Bt,z.extensions=kt,z.properties=it,z.renderLists=Ue,z.shadowMap=Ce,z.state=Ie,z.info=Wt}C!==li&&(K=new fE(C,t.width,t.height,f,o,l));const Ee=new Kb(z,X);this.xr=Ee,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(R){R!==void 0&&(ue=R,this.setSize(fe,xe,!1))},this.getSize=function(R){return R.set(fe,xe)},this.setSize=function(R,G,re=!0){if(Ee.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=R,xe=G,t.width=Math.floor(R*ue),t.height=Math.floor(G*ue),re===!0&&(t.style.width=R+"px",t.style.height=G+"px"),K!==null&&K.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(fe*ue,xe*ue).floor()},this.setDrawingBufferSize=function(R,G,re){fe=R,xe=G,ue=re,t.width=Math.floor(R*re),t.height=Math.floor(G*re),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(C===li){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(ke)},this.setViewport=function(R,G,re,te){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,G,re,te),Ie.viewport(b.copy(ke).multiplyScalar(sn()).round())},this.getScissor=function(R){return R.copy(Qe)},this.setScissor=function(R,G,re,te){R.isVector4?Qe.set(R.x,R.y,R.z,R.w):Qe.set(R,G,re,te),Ie.scissor(H.copy(Qe).multiplyScalar(sn()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(R){Ie.setScissorTest(st=R)},this.setOpaqueSort=function(R){be=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,re=!0){let te=0;if(R){let J=!1;if(Q!==null){const Fe=Q.texture.format;J=x.has(Fe)}if(J){const Fe=Q.texture.type,je=v.has(Fe),Oe=B.getClearColor(),Be=B.getClearAlpha(),$e=Oe.r,dt=Oe.g,vt=Oe.b;je?(N[0]=$e,N[1]=dt,N[2]=vt,N[3]=Be,X.clearBufferuiv(X.COLOR,0,N)):(F[0]=$e,F[1]=dt,F[2]=vt,F[3]=Be,X.clearBufferiv(X.COLOR,0,F))}else te|=X.COLOR_BUFFER_BIT}G&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),ee=R},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),B.dispose(),Ue.dispose(),ge.dispose(),ot.dispose(),it.dispose(),I.dispose(),we.dispose(),ne.dispose(),Pe.dispose(),Je.dispose(),ye.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Ya),Ee.removeEventListener("sessionend",Ei),bi.stop()};function at(R){R.preventDefault(),um("WebGLRenderer: Context Lost."),q=!0}function ht(){um("WebGLRenderer: Context Restored."),q=!1;const R=Wt.autoReset,G=Ce.enabled,re=Ce.autoUpdate,te=Ce.needsUpdate,J=Ce.type;xt(),Wt.autoReset=R,Ce.enabled=G,Ce.autoUpdate=re,Ce.needsUpdate=te,Ce.type=J}function ze(R){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tt(R){const G=R.target;G.removeEventListener("dispose",Tt),Zt(G)}function Zt(R){Xn(R),it.remove(R)}function Xn(R){const G=it.get(R).programs;G!==void 0&&(G.forEach(function(re){ye.releaseProgram(re)}),R.isShaderMaterial&&ye.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,re,te,J,Fe){G===null&&(G=Ge);const je=J.isMesh&&J.matrixWorld.determinantAffine()<0,Oe=Qs(R,G,re,te,J);Ie.setMaterial(te,je);let Be=re.index,$e=1;if(te.wireframe===!0){if(Be=ne.getWireframeAttribute(re),Be===void 0)return;$e=2}const dt=re.drawRange,vt=re.attributes.position;let qe=dt.start*$e,St=(dt.start+dt.count)*$e;Fe!==null&&(qe=Math.max(qe,Fe.start*$e),St=Math.min(St,(Fe.start+Fe.count)*$e)),Be!==null?(qe=Math.max(qe,0),St=Math.min(St,Be.count)):vt!=null&&(qe=Math.max(qe,0),St=Math.min(St,vt.count));const Yt=St-qe;if(Yt<0||Yt===1/0)return;Pe.setup(J,te,Oe,re,Be);let zt,It=he;if(Be!==null&&(zt=A.get(Be),It=De,It.setIndex(zt)),J.isMesh)te.wireframe===!0?(Ie.setLineWidth(te.wireframeLinewidth*sn()),It.setMode(X.LINES)):It.setMode(X.TRIANGLES);else if(J.isLine){let en=te.linewidth;en===void 0&&(en=1),Ie.setLineWidth(en*sn()),J.isLineSegments?It.setMode(X.LINES):J.isLineLoop?It.setMode(X.LINE_LOOP):It.setMode(X.LINE_STRIP)}else J.isPoints?It.setMode(X.POINTS):J.isSprite&&It.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))It.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const en=J._multiDrawStarts,Ye=J._multiDrawCounts,un=J._multiDrawCount,et=Be?A.get(Be).bytesPerElement:1,wi=it.get(te).currentProgram.getUniforms();for(let dn=0;dn<un;dn++)wi.setValue(X,"_gl_DrawID",dn),It.render(en[dn]/et,Ye[dn])}else if(J.isInstancedMesh)It.renderInstances(qe,Yt,J.count);else if(re.isInstancedBufferGeometry){const en=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ye=Math.min(re.instanceCount,en);It.renderInstances(qe,Yt,Ye)}else It.render(qe,Yt)};function ts(R,G,re,te){ee!==null&&R.isNodeMaterial&&ee.setObject(te,R),bt===!0&&ve.setState(R,re,!1),R.transparent===!0&&R.side===Qi&&R.forceSinglePass===!1?(R.side=jn,R.needsUpdate=!0,Lr(R,G,te),R.side=Kr,R.needsUpdate=!0,Lr(R,G,te),R.side=Qi):Lr(R,G,te)}this.compile=function(R,G,re=null){re===null&&(re=R),ee!==null&&ee.renderStart(R,G,re),O=ge.get(re),O.init(G),P.push(O),re.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(O.pushLight(J),J.castShadow&&O.pushShadow(J))}),R!==re&&R.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(O.pushLight(J),J.castShadow&&O.pushShadow(J))}),O.setupLights(),ee!==null&&ee.updateLights(O.state.lightsArray),Nt=this.localClippingEnabled,bt=ve.init(this.clippingPlanes,Nt),bt===!0&&ve.setGlobalState(this.clippingPlanes,G),ee!==null&&Ce.render(O.state.shadowsArray,re,G);const te=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Fe=J.material;if(Fe)if(Array.isArray(Fe))for(let je=0;je<Fe.length;je++){const Oe=Fe[je];ts(Oe,re,G,J),te.add(Oe)}else ts(Fe,re,G,J),te.add(Fe)}),O=P.pop(),ee!==null&&ee.renderEnd(),te},this.compileAsync=function(R,G,re=null){const te=this.compile(R,G,re);return new Promise(J=>{function Fe(){if(te.forEach(function(je){const Be=it.get(je).currentProgram;(Be===void 0||Be.isReady())&&te.delete(je)}),te.size===0){J(R);return}setTimeout(Fe,10)}kt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let qs=null;function Yl(R){qs&&qs(R)}function Ya(){bi.stop()}function Ei(){bi.start()}const bi=new Xg;bi.setAnimationLoop(Yl),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(R){qs=R,Ee.setAnimationLoop(R),R===null?bi.stop():bi.start()},Ee.addEventListener("sessionstart",Ya),Ee.addEventListener("sessionend",Ei),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;ee!==null&&ee.renderStart(R,G);const re=Ee.enabled===!0&&Ee.isPresenting===!0,te=K!==null&&(Q===null||re)&&K.begin(z,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(G),G=Ee.getCamera()),R.isScene===!0&&R.onBeforeRender(z,R,G,Q),O=ge.get(R,P.length),O.init(G),O.state.textureUnits=ot.getTextureUnits(),P.push(O),yt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Et.setFromArrayCamera(G):He.setFromProjectionMatrix(yt,Si,G.reversedDepth),Nt=this.localClippingEnabled,bt=ve.init(this.clippingPlanes,Nt),U=Ue.get(R,w.length),U.init(),w.push(U),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const je=z.xr.getDepthSensingMesh();je!==null&&ns(je,G,-1/0,z.sortObjects)}ns(R,G,0,z.sortObjects),U.finish(),ee!==null&&ee.updateLights(O.state.lightsArray),z.sortObjects===!0&&U.sort(be,nt),Ft=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ft&&B.addToRenderList(U,R),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ve.beginShadows();const J=O.state.shadowsArray;if(Ce.render(J,R,G),bt===!0&&ve.endShadows(),(te&&K.hasRenderPass())===!1){const je=U.opaque,Oe=U.transmissive;if(O.setupLights(),G.isArrayCamera){const Be=G.cameras;if(Oe.length>0)for(let $e=0,dt=Be.length;$e<dt;$e++){const vt=Be[$e];Ys(je,Oe,R,vt)}Ft&&B.render(R);for(let $e=0,dt=Be.length;$e<dt;$e++){const vt=Be[$e];Ka(U,R,vt,vt.viewport)}}else Oe.length>0&&Ys(je,Oe,R,G),Ft&&B.render(R),Ka(U,R,G)}Q!==null&&Z===0&&(ot.updateMultisampleRenderTarget(Q),ot.updateRenderTargetMipmap(Q)),te&&K.end(z),R.isScene===!0&&R.onAfterRender(z,R,G),Pe.resetDefaultState(),Y=-1,D=null,P.pop(),P.length>0?(O=P[P.length-1],ot.setTextureUnits(O.state.textureUnits),bt===!0&&ve.setGlobalState(z.clippingPlanes,O.state.camera)):O=null,w.pop(),w.length>0?U=w[w.length-1]:U=null,ee!==null&&ee.renderEnd()};function ns(R,G,re,te){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const je=G.isArrayCamera?Et:He;if(!R.frustumCulled||R.intersectsFrustum(je)){te&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);const Oe=we.update(R),Be=R.material;Be.visible&&U.push(R,Oe,Be,re,Le.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const je=G.isArrayCamera?Et:He;if(!R.frustumCulled||R.intersectsFrustum(je)){const Oe=we.update(R),Be=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Le.copy(Oe.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Be)){const $e=Oe.groups;for(let dt=0,vt=$e.length;dt<vt;dt++){const qe=$e[dt],St=Be[qe.materialIndex];St&&St.visible&&U.push(R,Oe,St,re,Le.z,qe,G)}}else Be.visible&&U.push(R,Oe,Be,re,Le.z,null,G)}}}const Fe=R.children;for(let je=0,Oe=Fe.length;je<Oe;je++)ns(Fe[je],G,re,te)}function Ka(R,G,re,te){const{opaque:J,transmissive:Fe,transparent:je}=R;O.setupLightsView(re),bt===!0&&ve.setGlobalState(z.clippingPlanes,re),te&&Ie.viewport(b.copy(te)),J.length>0&&Pr(J,G,re),Fe.length>0&&Pr(Fe,G,re),je.length>0&&Pr(je,G,re),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ys(R,G,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[te.id]===void 0){const qe=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[te.id]=new Oi(1,1,{generateMipmaps:!0,type:qe?ki:li,minFilter:Ar,samples:Math.max(4,Bt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}const Fe=O.state.transmissionRenderTarget[te.id],je=te.viewport||b;Fe.setSize(je.z*z.transmissionResolutionScale,je.w*z.transmissionResolutionScale);const Oe=z.getRenderTarget(),Be=z.getActiveCubeFace(),$e=z.getActiveMipmapLevel();z.setRenderTarget(Fe),z.getClearColor(j),oe=z.getClearAlpha(),oe<1&&z.setClearColor(16777215,.5),z.clear(),Ft&&B.render(re);const dt=z.toneMapping;z.toneMapping=er;const vt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),O.setupLightsView(te),bt===!0&&ve.setGlobalState(z.clippingPlanes,te),Pr(R,re,te),ot.updateMultisampleRenderTarget(Fe),ot.updateRenderTargetMipmap(Fe),kt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let St=0,Yt=G.length;St<Yt;St++){const zt=G[St],{object:It,geometry:en,material:Ye,group:un}=zt;if(Ye.side===Qi&&It.layers.test(te.layers)){const et=Ye.side;Ye.side=jn,Ye.needsUpdate=!0,Ks(It,re,te,en,Ye,un),Ye.side=et,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(ot.updateMultisampleRenderTarget(Fe),ot.updateRenderTargetMipmap(Fe))}z.setRenderTarget(Oe,Be,$e),z.setClearColor(j,oe),vt!==void 0&&(te.viewport=vt),z.toneMapping=dt}function Pr(R,G,re){const te=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Fe=R.length;J<Fe;J++){const je=R[J],{object:Oe,geometry:Be,group:$e}=je;let dt=je.material;dt.allowOverride===!0&&te!==null&&(dt=te),Oe.layers.test(re.layers)&&Ks(Oe,G,re,Be,dt,$e)}}function Ks(R,G,re,te,J,Fe){ee!==null&&J.isNodeMaterial&&ee.setObject(R,J),R.onBeforeRender(z,G,re,te,J,Fe),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(z,G,re,te,R,Fe),J.transparent===!0&&J.side===Qi&&J.forceSinglePass===!1?(J.side=jn,J.needsUpdate=!0,z.renderBufferDirect(re,G,te,J,R,Fe),J.side=Kr,J.needsUpdate=!0,z.renderBufferDirect(re,G,te,J,R,Fe),J.side=Qi):z.renderBufferDirect(re,G,te,J,R,Fe),R.onAfterRender(z,G,re,te,J,Fe)}function Zs(R){let G=0;for(const re of R)re.texture!==null&&G++;return G}function Lr(R,G,re){G.isScene!==!0&&(G=Ge);const te=it.get(R),J=O.state.lights,Fe=O.state.shadowsArray,je=J.state.version,Oe=ye.getParameters(R,J.state,Fe,G,re,O.state.lightProbeGridArray),Be=ye.getProgramCacheKey(Oe);let $e=te.programs;te.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,te.fog=G.fog;const dt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;te.envMap=I.get(R.envMap||te.environment,dt),te.envMapRotation=te.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",Tt),$e=new Map,te.programs=$e,te.programVariants=new Map);let vt=$e.get(Be);if(vt!==void 0){if(te.currentProgram===vt&&te.lightsStateVersion===je)return Za(R,Oe),vt}else Oe.uniforms=ye.getUniforms(R),ee!==null&&R.isNodeMaterial&&ee.build(R,re,Oe),R.onBeforeCompile(Oe,z),vt=ye.acquireProgram(Oe,Be),$e.set(Be,vt),te.uniforms=Oe.uniforms;const qe=te.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=ve.uniform),Za(R,Oe),te.needsLights=is(R),te.lightsStateVersion=je,te.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.lightProbe.value=J.state.probe,qe.sunLights.value=J.state.sun,qe.sunLightShadows.value=J.state.sunShadow,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.sunShadowMatrix.value=J.state.sunShadowMatrix,qe.sunShadowCascade.value=J.state.sunShadowCascade,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),te.numLightProbeGrids=Zs(O.state.lightProbeGridArray),te.currentProgram=vt,te.uniformsList=null,vt}function Kl(R,G,re,te,J){const Fe=it.get(R),je=Fe.currentProgram.id+","+te+","+J;let Oe=Fe.programVariants.get(je);return Oe===void 0?(Oe=Lr(R,G,re),Fe.programVariants.set(je,Oe)):(Fe.currentProgram=Oe,Fe.uniformsList=null,Fe.outputColorSpace=te,Fe.toneMapping=J),Oe}function qt(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Pl.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Za(R,G){const re=it.get(R);re.outputColorSpace=G.outputColorSpace,re.batching=G.batching,re.batchingColor=G.batchingColor,re.instancing=G.instancing,re.instancingColor=G.instancingColor,re.instancingMorph=G.instancingMorph,re.skinning=G.skinning,re.morphTargets=G.morphTargets,re.morphNormals=G.morphNormals,re.morphColors=G.morphColors,re.morphTargetsCount=G.morphTargetsCount,re.numClippingPlanes=G.numClippingPlanes,re.numIntersection=G.numClipIntersection,re.vertexAlphas=G.vertexAlphas,re.vertexTangents=G.vertexTangents,re.toneMapping=G.toneMapping}function Qs(R,G,re,te,J){G.isScene!==!0&&(G=Ge),ot.resetTextureUnits();const Fe=G.fog,je=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?G.environment:null,Oe=Q===null?z.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:At.workingColorSpace,Be=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,$e=I.get(te.envMap||je,Be),dt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,vt=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,Yt=!!re.morphAttributes.color;let zt=er;te.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(zt=z.toneMapping);const It=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,en=It!==void 0?It.length:0,Ye=it.get(te),un=O.state.lights;if(bt===!0&&(Nt===!0||R!==D)){const Lt=R===D&&te.id===Y;ve.setState(te,R,Lt)}let et=!1,wi=!1;te.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==un.state.version||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==$e||te.fog===!0&&Ye.fog!==Fe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ve.numPlanes||Ye.numIntersection!==ve.numIntersection)||Ye.vertexAlphas!==dt||Ye.vertexTangents!==vt||Ye.morphTargets!==qe||Ye.morphNormals!==St||Ye.morphColors!==Yt||Ye.morphTargetsCount!==en||Ye.numLightProbeGrids!==Zs(O.state.lightProbeGridArray)?et=!0:(Ye.outputColorSpace!==Oe||Ye.toneMapping!==zt)&&(wi=!0):(et=!0,Ye.__version=te.version);let dn=Ye.currentProgram;(et===!0||wi===!0)&&(dn=wi===!0?Kl(te,G,J,Oe,zt):Lr(te,G,J),ee&&te.isNodeMaterial&&ee.onUpdateProgram(te,dn,Ye));let nr=!1,ci=!1,Ti=!1;const wt=dn.getUniforms(),an=Ye.uniforms;if(Ie.useProgram(dn.program)&&(nr=!0,ci=!0,Ti=!0),te.id!==Y&&(Y=te.id,ci=!0),nr||D!==R){Ie.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(X,"projectionMatrix",R.projectionMatrix),wt.setValue(X,"viewMatrix",R.matrixWorldInverse);const Gt=wt.map.cameraPosition;Gt!==void 0&&Gt.setValue(X,$t.setFromMatrixPosition(R.matrixWorld)),Bt.logarithmicDepthBuffer&&wt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&wt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,ci=!0,Ti=!0)}if(Ye.needsLights&&(un.state.sunShadowMap.length>0&&wt.setValue(X,"sunShadowMap",un.state.sunShadowMap,ot),un.state.directionalShadowMap.length>0&&wt.setValue(X,"directionalShadowMap",un.state.directionalShadowMap,ot),un.state.spotShadowMap.length>0&&wt.setValue(X,"spotShadowMap",un.state.spotShadowMap,ot),un.state.pointShadowMap.length>0&&wt.setValue(X,"pointShadowMap",un.state.pointShadowMap,ot)),J.isSkinnedMesh){wt.setOptional(X,J,"bindMatrix"),wt.setOptional(X,J,"bindMatrixInverse");const Lt=J.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),wt.setValue(X,"boneTexture",Lt.boneTexture,ot))}J.isBatchedMesh&&(wt.setOptional(X,J,"batchingTexture"),wt.setValue(X,"batchingTexture",J._matricesTexture,ot),wt.setOptional(X,J,"batchingIdTexture"),wt.setValue(X,"batchingIdTexture",J._indirectTexture,ot),wt.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&wt.setValue(X,"batchingColorTexture",J._colorsTexture,ot));const wn=re.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&_e.update(J,re,dn),(ci||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,wt.setValue(X,"receiveShadow",J.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=tw()),ci){if(wt.setValue(X,"toneMappingExposure",z.toneMappingExposure),Ye.needsLights&&Qa(an,Ti),Fe&&te.fog===!0&&Ne.refreshFogUniforms(an,Fe),Ne.refreshMaterialUniforms(an,te,ue,xe,O.state.transmissionRenderTarget[R.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Lt=L;let Gt=0;for(const gn of O.state.lightProbeGridArray)gn.texture!==null&&(Lt.textures[Gt]=gn.texture,Lt.min[Gt]=gn.boundingBox.min,Lt.max[Gt]=gn.boundingBox.max,Lt.resolution[Gt]=gn.resolution,Gt++);for(const gn in Lt)Lt[gn].length=Gt;an.probesSH.value=Lt.textures,an.probesMin.value=Lt.min,an.probesMax.value=Lt.max,an.probesResolution.value=Lt.resolution}Pl.upload(X,qt(Ye),an,ot)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Pl.upload(X,qt(Ye),an,ot),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&wt.setValue(X,"center",J.center),wt.setValue(X,"modelViewMatrix",J.modelViewMatrix),wt.setValue(X,"normalMatrix",J.normalMatrix),wt.setValue(X,"modelMatrix",J.matrixWorld),te.uniformsGroups!==void 0){const Lt=te.uniformsGroups;for(let Gt=0,gn=Lt.length;Gt<gn;Gt++){const ir=Lt[Gt];Je.update(ir,dn),Je.bind(ir,dn)}}return dn}function Qa(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function is(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,G,re){const te=it.get(R);te.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=G,it.get(R.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const re=it.get(R);re.__webglFramebuffer=G,re.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,re=0){Q=R,pe=G,Z=re;let te=null,J=!1,Fe=!1;if(R){const Oe=it.get(R);if(Oe.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(X.FRAMEBUFFER,Oe.__webglFramebuffer),b.copy(R.viewport),H.copy(R.scissor),me=R.scissorTest,Ie.viewport(b),Ie.scissor(H),Ie.setScissorTest(me),Y=-1;return}else if(Oe.__webglFramebuffer===void 0)ot.setupRenderTarget(R);else if(Oe.__hasExternalTextures)ot.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const dt=R.depthTexture;if(Oe.__boundDepthTexture!==dt){if(dt!==null&&it.has(dt)&&(R.width!==dt.image.width||R.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Fe=!0);const $e=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[G])?te=$e[G][re]:te=$e[G],J=!0):R.samples>0&&ot.useMultisampledRTT(R)===!1?te=it.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?te=$e[re]:te=$e,b.copy(R.viewport),H.copy(R.scissor),me=R.scissorTest}else b.copy(ke).multiplyScalar(ue).floor(),H.copy(Qe).multiplyScalar(ue).floor(),me=st;if(re!==0&&(te=de),Ie.bindFramebuffer(X.FRAMEBUFFER,te)&&Ie.drawBuffers(R,te),Ie.viewport(b),Ie.scissor(H),Ie.setScissorTest(me),J){const Oe=it.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,re)}else if(Fe){const Oe=G;for(let Be=0;Be<R.textures.length;Be++){const $e=it.get(R.textures[Be]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Be,$e.__webglTexture,re,Oe)}}else if(R!==null&&re!==0){const Oe=it.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Oe.__webglTexture,re)}Y=-1};function Ja(R){const G=it.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=Bt.textureFormatReadable(R.format),G.__typeReadable=Bt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,re,te,J,Fe,je,Oe=0){if(!(R&&R.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&je!==void 0&&(Be=Be[je],Array.isArray(Be)&&(Be=Be[0])),Be){Ie.bindFramebuffer(X.FRAMEBUFFER,Be);try{const $e=R.textures[Oe],dt=$e.format,vt=$e.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Oe);const qe=Ja($e);if(qe.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-te&&re>=0&&re<=R.height-J&&X.readPixels(G,re,te,J,Ae.convert(dt),Ae.convert(vt),Fe)}finally{const $e=Q!==null?it.get(Q).__webglFramebuffer:null;Ie.bindFramebuffer(X.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,G,re,te,J,Fe,je,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&je!==void 0&&(Be=Be[je],Array.isArray(Be)&&(Be=Be[0])),Be)if(G>=0&&G<=R.width-te&&re>=0&&re<=R.height-J){Ie.bindFramebuffer(X.FRAMEBUFFER,Be);const $e=R.textures[Oe],dt=$e.format,vt=$e.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Oe);const qe=Ja($e);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,St),X.bufferData(X.PIXEL_PACK_BUFFER,Fe.byteLength,X.STREAM_READ),X.readPixels(G,re,te,J,Ae.convert(dt),Ae.convert(vt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Yt=Q!==null?it.get(Q).__webglFramebuffer:null;Ie.bindFramebuffer(X.FRAMEBUFFER,Yt);const zt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await yy(X,zt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,St),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Fe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(St),X.deleteSync(zt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,re=0){const te=Math.pow(2,-re),J=Math.floor(R.image.width*te),Fe=Math.floor(R.image.height*te),je=G!==null?G.x:0,Oe=G!==null?G.y:0;ot.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,je,Oe,J,Fe),Ie.unbindTexture()},this.copyTextureToTexture=function(R,G,re=null,te=null,J=0,Fe=0){let je,Oe,Be,$e,dt,vt,qe,St,Yt;const zt=R.isCompressedTexture?R.mipmaps[Fe]:R.image;if(re!==null)je=re.max.x-re.min.x,Oe=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,$e=re.min.x,dt=re.min.y,vt=re.isBox3?re.min.z:0;else{const wt=Math.pow(2,-J);je=Math.floor(zt.width*wt),Oe=Math.floor(zt.height*wt),R.isDataArrayTexture?Be=zt.depth:R.isData3DTexture?Be=Math.floor(zt.depth*wt):Be=1,$e=0,dt=0,vt=0}te!==null?(qe=te.x,St=te.y,Yt=te.z):(qe=0,St=0,Yt=0);const It=Ae.convert(G.format),en=Ae.convert(G.type);let Ye;G.isData3DTexture?(ot.setTexture3D(G,0),Ye=X.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ot.setTexture2DArray(G,0),Ye=X.TEXTURE_2D_ARRAY):(ot.setTexture2D(G,0),Ye=X.TEXTURE_2D),Ie.activeTexture(X.TEXTURE0),Ie.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,G.flipY),Ie.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ie.pixelStorei(X.UNPACK_ALIGNMENT,G.unpackAlignment);const un=Ie.getParameter(X.UNPACK_ROW_LENGTH),et=Ie.getParameter(X.UNPACK_IMAGE_HEIGHT),wi=Ie.getParameter(X.UNPACK_SKIP_PIXELS),dn=Ie.getParameter(X.UNPACK_SKIP_ROWS),nr=Ie.getParameter(X.UNPACK_SKIP_IMAGES);Ie.pixelStorei(X.UNPACK_ROW_LENGTH,zt.width),Ie.pixelStorei(X.UNPACK_IMAGE_HEIGHT,zt.height),Ie.pixelStorei(X.UNPACK_SKIP_PIXELS,$e),Ie.pixelStorei(X.UNPACK_SKIP_ROWS,dt),Ie.pixelStorei(X.UNPACK_SKIP_IMAGES,vt);const ci=R.isDataArrayTexture||R.isData3DTexture,Ti=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const wt=it.get(R),an=it.get(G),wn=it.get(wt.__renderTarget),Lt=it.get(an.__renderTarget);Ie.bindFramebuffer(X.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ie.bindFramebuffer(X.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Gt=0;Gt<Be;Gt++)ci&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,it.get(R).__webglTexture,J,vt+Gt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,it.get(G).__webglTexture,Fe,Yt+Gt)),X.blitFramebuffer($e,dt,$e+je,dt+Oe,qe,St,qe+je,St+Oe,X.DEPTH_BUFFER_BIT,X.NEAREST);Ie.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||it.has(R)){const wt=it.get(R),an=it.get(G);Ie.bindFramebuffer(X.READ_FRAMEBUFFER,W),Ie.bindFramebuffer(X.DRAW_FRAMEBUFFER,ae);for(let wn=0;wn<Be;wn++)ci?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wt.__webglTexture,J,vt+wn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wt.__webglTexture,J),Ti?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,an.__webglTexture,Fe,Yt+wn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,an.__webglTexture,Fe),J!==0?X.blitFramebuffer($e,dt,$e+je,dt+Oe,qe,St,qe+je,St+Oe,X.COLOR_BUFFER_BIT,X.NEAREST):Ti?X.copyTexSubImage3D(Ye,Fe,qe,St,Yt+wn,$e,dt,je,Oe):X.copyTexSubImage2D(Ye,Fe,qe,St,$e,dt,je,Oe);Ie.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ti?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ye,Fe,qe,St,Yt,je,Oe,Be,It,en,zt.data):G.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,Fe,qe,St,Yt,je,Oe,Be,It,zt.data):X.texSubImage3D(Ye,Fe,qe,St,Yt,je,Oe,Be,It,en,zt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Fe,qe,St,je,Oe,It,en,zt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Fe,qe,St,zt.width,zt.height,It,zt.data):X.texSubImage2D(X.TEXTURE_2D,Fe,qe,St,je,Oe,It,en,zt);Ie.pixelStorei(X.UNPACK_ROW_LENGTH,un),Ie.pixelStorei(X.UNPACK_IMAGE_HEIGHT,et),Ie.pixelStorei(X.UNPACK_SKIP_PIXELS,wi),Ie.pixelStorei(X.UNPACK_SKIP_ROWS,dn),Ie.pixelStorei(X.UNPACK_SKIP_IMAGES,nr),Fe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&X.generateMipmap(Ye),Ie.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&ot.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ot.setTextureCube(R,0):R.isData3DTexture?ot.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ot.setTexture2DArray(R,0):ot.setTexture2D(R,0),Ie.unbindTexture()},this.resetState=function(){pe=0,Z=0,Q=null,Ie.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}function iw({glitchIntensity:s=.1}){const e=tt.useRef(null);return tt.useEffect(()=>{const t=e.current;if(!t)return;const r=new By;r.fog=new Sf(395539,.015);const o=new _i(60,t.clientWidth/t.clientHeight,.1,1e3);o.position.set(0,5,22);const l=new nw({alpha:!0,antialias:!0,powerPreference:"high-performance"});l.setSize(t.clientWidth,t.clientHeight),l.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.appendChild(l.domElement);const u=new Dm(120,60,440020,1121328);u.position.y=-6,r.add(u);const f=new Dm(120,60,3900150,791330);f.position.y=16,r.add(f);const p=45,m=new Ef(.35,12,12),_=new Yd({color:440020,wireframe:!0}),S=new Yd({color:15680580,wireframe:!0}),y=[];for(let P=0;P<p;P++){const K=P%4===0,z=new Nr(m,K?_:S);z.position.set((Math.random()-.5)*60,(Math.random()-.5)*20+2,(Math.random()-.5)*40),z.userData={speed:Math.random()*.005+.002,baseY:z.position.y,offset:Math.random()*Math.PI*2,isOnline:K},r.add(z),y.push(z)}const E=new jl({color:440020,transparent:!0,opacity:.5}),M=new iS({color:3359061,dashSize:.8,gapSize:.4,transparent:!0,opacity:.3}),C=new ka;for(let P=0;P<y.length-1;P+=2){const K=y[P].position,z=y[P+1].position,q=new Mi().setFromPoints([K,z]),ee=new zg(q,y[P].userData.isOnline?E:M);C.add(ee)}r.add(C);const x=new aS(661807,1);r.add(x);let v=0,N=0;const F=P=>{const{innerWidth:K,innerHeight:z}=window;v=(P.clientX/K-.5)*2,N=(P.clientY/z-.5)*2};window.addEventListener("mousemove",F);let L,U=new lS;const O=()=>{L=requestAnimationFrame(O);const P=U.getElapsedTime();u.position.z=P*2.5%2,f.position.z=P*1.5%2,y.forEach(K=>{K.position.y=K.userData.baseY+Math.sin(P*2+K.userData.offset)*.6,K.rotation.x+=.01,K.rotation.y+=.015}),o.position.x+=(v*4-o.position.x)*.04,o.position.y+=(-N*2+5-o.position.y)*.04,o.lookAt(0,2,0),l.render(r,o)};O();const w=()=>{t&&(o.aspect=t.clientWidth/t.clientHeight,o.updateProjectionMatrix(),l.setSize(t.clientWidth,t.clientHeight))};return window.addEventListener("resize",w),()=>{cancelAnimationFrame(L),window.removeEventListener("mousemove",F),window.removeEventListener("resize",w),t&&l.domElement&&t.removeChild(l.domElement),l.dispose()}},[]),h.jsx("div",{ref:e,className:"absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-60"})}function rw(){const{activeTab:s,toastMessage:e,is3DMode:t,isSettingsModalOpen:r,setIsSettingsModalOpen:o,mystery:l,currentStep:u,discoveredClues:f}=Jn(),p=()=>{switch(s){case"search.net":return h.jsx(nm,{});case"news.net":return h.jsx(C_,{});case"forum.net":return h.jsx(R_,{});case"mail.net":return h.jsx(N_,{});case"maps.net":return h.jsx(P_,{});case"drive.net":return h.jsx(L_,{});default:return h.jsx(nm,{})}};return h.jsxs("div",{className:"w-screen h-screen flex flex-col bg-[#03060c] text-[#E2E8F0] overflow-hidden relative select-none",children:[t&&h.jsx(iw,{}),h.jsx("div",{className:"crt-overlay absolute inset-0 z-40 pointer-events-none"}),h.jsx("div",{className:"crt-vignette absolute inset-0 z-40 pointer-events-none"}),h.jsxs("div",{className:"flex-1 flex flex-col overflow-hidden relative z-10 border-2 border-cyan-500/25 m-0 sm:m-1.5 bg-[#040811]/85 shadow-[inset_0_0_40px_rgba(6,182,212,0.06)]",children:[h.jsx("div",{className:"pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyber-cyan z-30"}),h.jsx("div",{className:"pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyber-cyan z-30"}),h.jsx("div",{className:"pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyber-cyan z-30"}),h.jsx("div",{className:"pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyber-cyan z-30"}),h.jsx(D_,{}),h.jsx("main",{className:"flex-1 overflow-hidden relative bg-[#050914]/80 tactical-grid",children:p()}),h.jsxs("footer",{className:"h-7 bg-[#03060c] border-t border-cyan-500/25 px-3 flex items-center justify-between text-[10px] font-mono text-slate-400 shrink-0 z-20",children:[h.jsxs("div",{className:"flex items-center space-x-3",children:[h.jsxs("span",{className:"flex items-center text-cyber-cyan font-bold",children:[h.jsx("span",{className:"w-1.5 h-1.5 bg-cyber-cyan mr-1.5 animate-pulse"}),"CYBER-DECK://ACTIVE"]}),h.jsx("span",{className:"hidden sm:inline text-slate-600",children:"|"}),h.jsxs("span",{className:"hidden sm:inline",children:["SEED: ",h.jsx("span",{className:"text-slate-300",children:l.seed.toUpperCase()})]}),h.jsx("span",{className:"hidden md:inline text-slate-600",children:"|"}),h.jsxs("span",{className:"hidden md:inline",children:["PACKETS: ",h.jsx("span",{className:"text-amber-400",children:"6% SURVIVING"})]})]}),h.jsxs("div",{className:"flex items-center space-x-3",children:[h.jsxs("span",{children:["PHASE: ",h.jsxs("span",{className:"text-cyber-cyan font-bold",children:["0",u,"/05"]})]}),h.jsx("span",{className:"text-slate-600",children:"|"}),h.jsxs("span",{children:["CLUES: ",h.jsx("span",{className:"text-emerald-400 font-bold",children:f.length})]})]})]})]}),h.jsx(I_,{}),h.jsx(U_,{}),h.jsx(F_,{}),h.jsx(k_,{isOpen:r,onClose:()=>o(!1)}),e&&h.jsxs("div",{className:"fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-[#071120] border-2 border-cyber-cyan text-cyan-200 px-5 py-2 text-xs font-mono shadow-[0_0_25px_rgba(6,182,212,0.35)] flex items-center space-x-2.5 animate-pulse",children:[h.jsx("span",{className:"w-2 h-2 bg-cyber-cyan"}),h.jsx("span",{className:"font-bold tracking-wider uppercase",children:e})]})]})}function sw(){return h.jsx(Qv,{children:h.jsx(rw,{})})}jv.createRoot(document.getElementById("root")).render(h.jsx(kv.StrictMode,{children:h.jsx(sw,{})}));
