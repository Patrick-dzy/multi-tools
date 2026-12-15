import{Ft as e,Ht as t,Kt as n,L as r,Nt as i,St as a,Ut as o,Vt as s,Zt as c,bt as l,ft as u,lt as d,qt as f,tn as p,xt as m,yt as h}from"./index-CSJWGakK.js";var g=p(c(),1);function _(e){return t(`MuiLinearProgress`,e)}s(`MuiLinearProgress`,[`root`,`colorPrimary`,`colorSecondary`,`determinate`,`indeterminate`,`buffer`,`query`,`dashed`,`bar`,`bar1`,`bar2`]);var v=n(),y=4,b={},x=f.keyframes`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`,S=typeof x==`string`?null:f.css`
        animation: ${x} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
      `,C=f.keyframes`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`,w=typeof C==`string`?null:f.css`
        animation: ${C} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
      `,T=f.keyframes`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`,E=typeof T==`string`?null:f.css`
        animation: ${T} 3s infinite linear;
      `,D=e=>{let{classes:t,variant:n,color:r}=e,a={root:[`root`,`color${h(r)}`,n],dashed:[`dashed`],bar1:[`bar`,`bar1`],bar2:[`bar`,`bar2`,n===`buffer`&&`color${h(r)}`]};return i(a,_,t)},O=(e,t)=>e.vars?e.vars.palette.LinearProgress[`${t}Bg`]:e.palette.mode===`light`?e.lighten(e.palette[t].main,.62):e.darken(e.palette[t].main,.5),k=a(`span`,{name:`MuiLinearProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[`color${h(n.color)}`],t[n.variant]]}})(m(({theme:e})=>({position:`relative`,overflow:`hidden`,display:`block`,height:4,zIndex:0,"@media print":{colorAdjust:`exact`},variants:[...Object.entries(e.palette).filter(r()).map(([t])=>({props:{color:t},style:{backgroundColor:O(e,t)}})),{props:({ownerState:e})=>e.color===`inherit`&&e.variant!==`buffer`,style:{"&::before":{content:`""`,position:`absolute`,left:0,top:0,right:0,bottom:0,backgroundColor:`currentColor`,opacity:.3}}},{props:{variant:`buffer`},style:{backgroundColor:`transparent`}},{props:{variant:`query`},style:{transform:`rotate(180deg)`}}]}))),A=a(`span`,{name:`MuiLinearProgress`,slot:`Dashed`})(m(({theme:e})=>({position:`absolute`,marginTop:0,height:`100%`,width:`100%`,backgroundSize:`10px 10px`,backgroundPosition:`0 -23px`,variants:[{props:{color:`inherit`},style:{opacity:.3,backgroundImage:`radial-gradient(currentColor 0%, currentColor 16%, transparent 42%)`}},...Object.entries(e.palette).filter(r()).map(([t])=>{let n=O(e,t);return{props:{color:t},style:{backgroundImage:`radial-gradient(${n} 0%, ${n} 16%, transparent 42%)`}}})]})),E||{animation:`${T} 3s infinite linear`},m(({theme:e})=>d(e,{animation:`none`})||b)),j=a(`span`,{name:`MuiLinearProgress`,slot:`Bar1`,overridesResolver:(e,t)=>[t.bar,t.bar1]})(m(({theme:e})=>{let t=d(e,{animation:`none`,left:`30%`,right:`auto`,width:`40%`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...u(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[{props:{color:`inherit`},style:{backgroundColor:`currentColor`}},...Object.entries(e.palette).filter(r()).map(([t])=>({props:{color:t},style:{backgroundColor:(e.vars||e).palette[t].main}})),{props:{variant:`determinate`},style:{...u(e,`transform`,{duration:`.${y}s`,easing:`linear`})}},{props:{variant:`buffer`},style:{zIndex:1,...u(e,`transform`,{duration:`.${y}s`,easing:`linear`})}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:S||{animation:`${x} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),M=a(`span`,{name:`MuiLinearProgress`,slot:`Bar2`,overridesResolver:(e,t)=>[t.bar,t.bar2]})(m(({theme:e})=>{let t=d(e,{animation:`none`,display:`none`});return{width:`100%`,position:`absolute`,left:0,bottom:0,top:0,...u(e,`transform`,{duration:`0.2s`,easing:`linear`}),transformOrigin:`left`,variants:[...Object.entries(e.palette).filter(r()).map(([t])=>({props:{color:t},style:{"--LinearProgressBar2-barColor":(e.vars||e).palette[t].main}})),{props:({ownerState:e})=>e.variant!==`buffer`&&e.color!==`inherit`,style:{backgroundColor:`var(--LinearProgressBar2-barColor, currentColor)`}},{props:({ownerState:e})=>e.variant!==`buffer`&&e.color===`inherit`,style:{backgroundColor:`currentColor`}},{props:{color:`inherit`},style:{opacity:.3}},...Object.entries(e.palette).filter(r()).map(([t])=>({props:{color:t,variant:`buffer`},style:{backgroundColor:O(e,t),...u(e,`transform`,{duration:`.${y}s`,easing:`linear`})}})),{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:{width:`auto`}},{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:w||{animation:`${C} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`||e.variant===`query`,style:t}]:[]]}})),N=g.forwardRef(function(t,n){let r=l({props:t,name:`MuiLinearProgress`}),{className:i,color:a=`primary`,max:s,min:c,value:u,valueBuffer:d,variant:f=`indeterminate`,...p}=r,m={...r,color:a,variant:f},h=c??0,g=s??100,_=D(m),y=e(),b={},x={bar1:{},bar2:{}};if((f===`determinate`||f===`buffer`)&&u!==void 0){let e=g-h,t=(u-h)/e*100-100;y&&(t=-t),x.bar1.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`,b[`aria-valuenow`]=u,b[`aria-valuemin`]=h,b[`aria-valuemax`]=g}if(f===`buffer`&&d!==void 0){let e=g-h,t=(d-h)/e*100-100;y&&(t=-t),x.bar2.transform=e>0?`translateX(${t}%)`:`translateX(-100%)`}return(0,v.jsxs)(k,{className:o(_.root,i),ownerState:m,role:`progressbar`,...b,ref:n,...p,children:[f===`buffer`?(0,v.jsx)(A,{className:_.dashed,ownerState:m}):null,(0,v.jsx)(j,{className:_.bar1,ownerState:m,style:x.bar1}),f===`determinate`?null:(0,v.jsx)(M,{className:_.bar2,ownerState:m,style:x.bar2})]})});export{N as t};