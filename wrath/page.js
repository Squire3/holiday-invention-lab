var pf=Object.create;var bh=Object.defineProperty;var mf=Object.getOwnPropertyDescriptor;var gf=Object.getOwnPropertyNames;var xf=Object.getPrototypeOf,yf=Object.prototype.hasOwnProperty;var Th=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ef=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of gf(e))!yf.call(s,i)&&i!==t&&bh(s,i,{get:()=>e[i],enumerable:!(n=mf(e,i))||n.enumerable});return s};var oo=(s,e,t)=>(t=s!=null?pf(xf(s)):{},Ef(e||!s||!s.__esModule?bh(t,"default",{value:s,enumerable:!0}):t,s));var sf=Th(Al=>{"use strict";var Uy=Symbol.for("react.transitional.element"),Oy=Symbol.for("react.fragment");function nf(s,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var i in e)i!=="key"&&(t[i]=e[i])}else t=e;return e=t.ref,{$$typeof:Uy,type:s,key:n,ref:e!==void 0?e:null,props:t}}Al.Fragment=Oy;Al.jsx=nf;Al.jsxs=nf});var io=Th((B1,rf)=>{"use strict";rf.exports=sf()});var Xy=globalThis.Audio,Yy=globalThis.Avatar,qy=globalThis.AvatarStack,Zy=globalThis.Await,Jy=globalThis.BackToTop,$y=globalThis.Bars,Ky=globalThis.BulletList,jy=globalThis.Button,Qy=globalThis.CalendarHeatmap,eE=globalThis.Callout,tE=globalThis.CardCarousel,nE=globalThis.CardGrid,iE=globalThis.Checkbox,sE=globalThis.Checklist,rE=globalThis.CodeBlock,oE=globalThis.ColumnSeries,aE=globalThis.Columns,lE=globalThis.Confirm,cE=globalThis.ConfirmButton,hE=globalThis.DayView,uE=globalThis.Diagram,dE=globalThis.Divider,fE=globalThis.Equation,pE=globalThis.Floating,mE=globalThis.Footnote,gE=globalThis.Frac,xE=globalThis.Fragment,yE=globalThis.Gallery,EE=globalThis.Grid,ME=globalThis.Heatmap,_E=globalThis.Image,vE=globalThis.Input,bE=globalThis.Legend,TE=globalThis.LineChart,SE=globalThis.LinkButton,wE=globalThis.LinkCards,RE=globalThis.MapView,AE=globalThis.Matrix2x2,CE=globalThis.Metrics,PE=globalThis.MonthView,IE=globalThis.NumberedList,LE=globalThis.Page,HE=globalThis.PageHero,DE=globalThis.PageMeta,NE=globalThis.Paren,BE=globalThis.PhotoStrip,FE=globalThis.Pie,UE=globalThis.Pow,OE=globalThis.ProductCard,GE=globalThis.ProductRows,kE=globalThis.Properties,zE=globalThis.ProsCons,VE=globalThis.Quote,WE=globalThis.RatingSummary,XE=globalThis.ReplyButton,YE=globalThis.Rows,qE=globalThis.Scatter,ZE=globalThis.Section,JE=globalThis.Segmented,$E=globalThis.Select,KE=globalThis.Sequence,jE=globalThis.SourceStamp,QE=globalThis.Sqrt,eM=globalThis.StackedBars,tM=globalThis.Stamp,nM=globalThis.Status,iM=globalThis.Stepper,sM=globalThis.Steps,rM=globalThis.Suggestions,oM=globalThis.Sum,aM=globalThis.SvgArrow,lM=globalThis.Table,cM=globalThis.TableOfContents,hM=globalThis.Text,uM=globalThis.TextLink,dM=globalThis.Toggle,fM=globalThis.Venn,pM=globalThis.Video,mM=globalThis.WatchCard,gM=globalThis.WeekView,xM=globalThis.YearInReview,yM=globalThis.computeDAGLayout,EM=globalThis.definePage,MM=globalThis.refreshSources,gn=globalThis.useCallback,Vi=globalThis.useEffect,_M=globalThis.useGrokTheme,vM=globalThis.useMemo,bM=globalThis.useReducer,Kt=globalThis.useRef,TM=globalThis.useSource,rs=globalThis.useState;var Ke=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function ao(s){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,s)))/250)));return Ke[e]}var li=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],sr=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function Sh(s,e,t,n,i,r,o="outer"){let a=[];for(let l=0;l<r;l++){let c=n+(i-n)*(l/r),u=n+(i-n)*((l+1)/r);a.push({x1:s+Math.cos(c)*t,y1:e+Math.sin(c)*t,x2:s+Math.cos(u)*t,y2:e+Math.sin(u)*t,rest:.5,kind:o})}return a}var lo=[...Sh(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...Sh(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],vi=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],bi=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],co=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],Ti=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],ho=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],en={x:197,y:322,r:15},rr=8,wh=[{side:-1,x1:22,x2:100,y1:1530,y2:1852},{side:1,x1:294,x2:372,y1:1530,y2:1852}],Hl=-860,Rh=5200,Ah=1.6;var gu=0,Mc=1,xu=2;var Wr=1,yu=2,Vs=3,Bi=0,cn=1,St=2,ji=0,Ws=1,Rt=2,_c=3,vc=4,Eu=5;var Qi=100,Mu=101,_u=102,vu=103,bu=104,Tu=200,Su=201,wu=202,Ru=203,bc=204,Tc=205,Au=206,Cu=207,Pu=208,Iu=209,Lu=210,Hu=211,Du=212,Nu=213,Bu=214,qo=0,Zo=1,Jo=2,vs=3,$o=4,Ko=5,jo=6,Qo=7,Sc=0,Fu=1,Uu=2,ti=0,wc=1,Rc=2,Ac=3,Xr=4,Cc=5,Pc=6,Ic=7;var Lc=300,yi=301,Fi=302,Yr=303,qr=304,Mn=1e3,En=1001,ea=1002,Ft=1003,Ca=1004;var Hc=1005;var ln=1006,Ou=1007;var es=1008;var pn=1009,Dc=1010,Nc=1011,Xs=1012,Pa=1013,Un=1014,hn=1015,On=1016,Ia=1017,La=1018,ts=1020,Bc=35902,Fc=35899,Uc=1021,Oc=1022,Gn=1023,Zn=1026,ni=1027,Ha=1028,Da=1029,Ui=1030,Na=1031;var Ba=1033,Zr=33776,Jr=33777,$r=33778,Kr=33779,Fa=35840,Ua=35841,Oa=35842,Ga=35843,ka=36196,za=37492,Va=37496,Wa=37488,Xa=37489,jr=37490,Ya=37491,qa=37808,Za=37809,Ja=37810,$a=37811,Ka=37812,ja=37813,Qa=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,Qr=36285,dl=36286;var gr=2300,ta=2301,Wo=2302,lc=2303,cc=2400,hc=2401,uc=2402;var Gu=3200;var fl=0,ku=1,Ei="",Vt="srgb",xr="srgb-linear",yr="linear",Tt="srgb";var Xo=7680;var zu=519,Vu=512,Wu=513,Xu=514,Gc=515,Yu=516,qu=517,kc=518,zc=519,Zu=35044,pl=35048;var Vc="300 es",Rn=2e3,bs=2001;function Mf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var _f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_f.Float16Array=Float16Array);function vf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ju(){let s=Ts("canvas");return s.style.display="block",s}var Ch={},Ss=null;function Wc(...s){let e="THREE."+s.shift();Ss?Ss("log",e,...s):console.log(e,...s)}function $u(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function et(...s){s=$u(s);let e="THREE."+s.shift();if(Ss)Ss("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=$u(s);let e="THREE."+s.shift();if(Ss)Ss("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function qn(...s){let e=s.join(" ");e in Ch||(Ch[e]=!0,et(...s))}function Ku(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ju={[qo]:qo,[Jo]:jo,[$o]:$o,[vs]:Ko,[Zo]:Zo,[jo]:Jo,[Qo]:Qo,[Ko]:vs},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,na=180/Math.PI;function Ys(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function bf(s,e){return(s%e+e)%e}function Nl(s,e,t){return(1-t)*s+t*e}function ml(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Xc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Sf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+f*y;m<0&&(h=-h,p=-p,g=-g,y=-y,m=-m);let d=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);d=Math.sin(d*M)/T,a=Math.sin(a*M)/T,l=l*d+h*a,c=c*d+p*a,u=u*d+g*a,f=f*d+y*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+g*a,f=f*d+y*a;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-a*p,e[t+2]=c*g+u*p+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),h=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new z,Ph=new dn,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],M=i[1],T=i[4],E=i[7],S=i[2],b=i[5],x=i[8];return r[0]=o*y+a*M+l*S,r[3]=o*m+a*T+l*b,r[6]=o*d+a*E+l*x,r[1]=c*y+u*M+f*S,r[4]=c*m+u*T+f*b,r[7]=c*d+u*E+f*x,r[2]=h*y+p*M+g*S,r[5]=h*m+p*T+g*b,r[8]=h*d+p*E+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=t*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(i*c-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=h*y,e[4]=(u*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new rt,Ih=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let s={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xr]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}var Et=wf();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var os,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=Ts("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ul(i[o].image)):r.push(Ul(i[o]))}else r=Ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ia.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Af=0,Ol=new z,rn=class s extends Jn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=En,i=En,r=ln,o=es,a=Gn,l=pn,c=s.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Ys(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Lc;rn.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(p+1)/2,S=(d+1)/2,b=(u+h)/4,x=(f+y)/4,v=(g+m)/4;return T>E&&T>S?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=b/n,r=x/n):E>S?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=b/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=v/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,f,h,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,f,h,p,g,y,m)}set(e,t,n,i,r,o,a,l,c,u,f,h,p,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,g=c*u,y=c*f;t[0]=h+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,g=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,Pf)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Si.crossVectors(n,xn),Si.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Si.crossVectors(n,xn)),Si.normalize(),uo.crossVectors(xn,Si),i[0]=Si.x,i[4]=uo.x,i[8]=xn.x,i[1]=Si.y,i[5]=uo.y,i[9]=xn.y,i[2]=Si.z,i[6]=uo.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],M=n[3],T=n[7],E=n[11],S=n[15],b=i[0],x=i[4],v=i[8],C=i[12],_=i[1],F=i[5],O=i[9],U=i[13],Y=i[2],H=i[6],Z=i[10],V=i[14],k=i[3],J=i[7],Q=i[11],G=i[15];return r[0]=o*b+a*_+l*Y+c*k,r[4]=o*x+a*F+l*H+c*J,r[8]=o*v+a*O+l*Z+c*Q,r[12]=o*C+a*U+l*V+c*G,r[1]=u*b+f*_+h*Y+p*k,r[5]=u*x+f*F+h*H+p*J,r[9]=u*v+f*O+h*Z+p*Q,r[13]=u*C+f*U+h*V+p*G,r[2]=g*b+y*_+m*Y+d*k,r[6]=g*x+y*F+m*H+d*J,r[10]=g*v+y*O+m*Z+d*Q,r[14]=g*C+y*U+m*V+d*G,r[3]=M*b+T*_+E*Y+S*k,r[7]=M*x+T*F+E*H+S*J,r[11]=M*v+T*O+E*Z+S*Q,r[15]=M*C+T*U+E*V+S*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15],M=l*p-c*h,T=a*p-c*f,E=a*h-l*f,S=o*p-c*u,b=o*h-l*u,x=o*f-a*u;return t*(y*M-m*T+d*E)-n*(g*M-m*S+d*b)+i*(g*T-y*S+d*x)-r*(g*E-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],M=t*a-n*o,T=t*l-i*o,E=t*c-r*o,S=n*l-i*a,b=n*c-r*a,x=i*c-r*l,v=u*y-f*g,C=u*m-h*g,_=u*d-p*g,F=f*m-h*y,O=f*d-p*y,U=h*d-p*m,Y=M*U-T*O+E*F+S*_-b*C+x*v;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/Y;return e[0]=(a*U-l*O+c*F)*H,e[1]=(i*O-n*U-r*F)*H,e[2]=(y*x-m*b+d*S)*H,e[3]=(h*b-f*x-p*S)*H,e[4]=(l*_-o*U-c*C)*H,e[5]=(t*U-i*_+r*C)*H,e[6]=(m*E-g*x-d*T)*H,e[7]=(u*x-h*E+p*T)*H,e[8]=(o*O-a*_+c*v)*H,e[9]=(n*_-t*O-r*v)*H,e[10]=(g*b-y*E+d*M)*H,e[11]=(f*E-u*b-p*M)*H,e[12]=(a*C-o*F-l*v)*H,e[13]=(t*F-n*C+i*v)*H,e[14]=(y*T-g*S-m*M)*H,e[15]=(u*S-f*T+h*M)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,g=r*f,y=o*u,m=o*f,d=a*f,M=l*c,T=l*u,E=l*f,S=n.x,b=n.y,x=n.z;return i[0]=(1-(y+d))*S,i[1]=(p+E)*S,i[2]=(g-T)*S,i[3]=0,i[4]=(p-E)*b,i[5]=(1-(h+d))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(g+T)*x,i[9]=(m-M)*x,i[10]=(1-(h+y))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=as.set(i[0],i[1],i[2]).length(),a=as.set(i[4],i[5],i[6]).length(),l=as.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Hn.copy(this);let c=1/o,u=1/a,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,t.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Rn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Rn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===bs)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Rn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),p=-(n+i)/(n-i),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Rn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===bs)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new z,Hn=new Mt,Cf=new z(0,0,0),Pf=new z(1,1,1),Si=new z,uo=new z,xn=new z,Hh=new Mt,Dh=new dn,vn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Nh=new z,ls=new dn,ci=new Mt,fo=new z,or=new z,Lf=new z,Hf=new dn,Bh=new z(1,0,0),Fh=new z(0,1,0),Uh=new z(0,0,1),Oh={type:"added"},Df={type:"removed"},cs={type:"childadded",child:null},Gl={type:"childremoved",child:null},kl=!0,zl=!0,kt=class s extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new vn,n=new dn,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mt},normalMatrix:{value:new rt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=kl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(or,fo,this.up):ci.lookAt(fo,or,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(ci),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),cs.child=e,this.dispatchEvent(cs),cs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};kt.DEFAULT_UP=new z(0,1,0);var ze=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Vl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Et.workingColorSpace){if(e=bf(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return Et.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Et.workingToColorSpace(nn.copy(this),e),Math.round(mt(nn.r*255,0,255))*65536+Math.round(mt(nn.g*255,0,255))*256+Math.round(mt(nn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(nn.copy(this),t);let n=nn.r,i=nn.g,r=nn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Vt){Et.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,i=nn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Wi),Dn.s===0&&(Dn.h=Wi.h),Wi.s===0&&(Wi.h=Dn.h);let n=Nl(Dn.h,Wi.h,t),i=Nl(Dn.s,Wi.s,t),r=Nl(Dn.l,Wi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Fe;Fe.NAMES=Qu;var _r=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var As=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new z,hi=new z,Wl=new z,ui=new z,hs=new z,us=new z,Gh=new z,Xl=new z,Yl=new z,ql=new z,Zl=new Pt,Jl=new Pt,$l=new Pt,vr=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nn.subVectors(e,t),i.cross(Nn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Nn.subVectors(i,t),hi.subVectors(n,t),Wl.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(hi),l=Nn.dot(Wl),c=hi.dot(hi),u=hi.dot(Wl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Zl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(Jl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,n,i){return Nn.subVectors(n,t),hi.subVectors(e,t),Nn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Nn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;hs.subVectors(i,n),us.subVectors(r,n),Xl.subVectors(e,n);let l=hs.dot(Xl),c=us.dot(Xl);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,i);let u=hs.dot(Yl),f=us.dot(Yl);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(hs,o);ql.subVectors(e,r);let p=hs.dot(ql),g=us.dot(ql);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(us,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Gh.subVectors(r,i),a=(f-u)/(f-u+(p-g)),t.copy(i).addScaledVector(Gh,a);let d=1/(m+y+h);return o=y*d,a=h*d,t.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ar),mo.subVectors(this.max,ar),ds.subVectors(e.a,ar),fs.subVectors(e.b,ar),ps.subVectors(e.c,ar),!Kl(Bf,ds,fs,ps,mo)))return!1;wi.subVectors(fs,ds),Ri.subVectors(ps,fs),Xi.subVectors(ds,ps);let t=[0,-wi.z,wi.y,0,-Ri.z,Ri.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ri.z,0,-Ri.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ri.y,Ri.x,0,-Xi.y,Xi.x,0];return Kl(t,ds,fs,ps,mo)?(go.crossVectors(wi,Ri),t=[go.x,go.y,go.z],Kl(t,ds,fs,ps,mo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new z,new z,new z,new z,new z,new z,new z,new z],Bn=new z,po=new $n,ds=new z,fs=new z,ps=new z,wi=new z,Ri=new z,Xi=new z,ar=new z,mo=new z,go=new z,Yi=new z,Bf=[1,0,0,0,1,0,0,0,1];function Kl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);let a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Yt=new z,xo=new Se,Ff=0,Wt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.array)}};var Cs=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uf=new $n,lr=new z,jl=new z,Kn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(lr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(jl)),this.expandByPoint(lr.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,wn=new Mt,Ql=new kt,ms=new z,yn=new $n,cr=new $n,Xn=new z,yo=new z,Eo=new z,Ht=class s extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?Ps:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,yn.min),Eo.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(yo.addVectors(yn.min,cr.min),Eo.addVectors(yn.max,cr.max),yn.expandByPoint(yo),yn.expandByPoint(Eo)):(yn.expandByPoint(cr.min),yn.expandByPoint(cr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xn.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),Xn.add(ms)),i=Math.max(i,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let u=new z,f=new z,h=new z,p=new Se,g=new Se,y=new Se,m=new z,d=new z;function M(C,_,F){c[C]=c[_]=c[F]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,_),h.fromBufferAttribute(n,F),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,_),y.fromBufferAttribute(r,F),f.sub(u),h.sub(u),g.sub(p),y.sub(p);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(O),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(O),a[C].add(m),a[_].add(m),a[F].add(m),l[C].add(d),l[_].add(d),l[F].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,_=T.length;C<_;++C){let F=T[C],O=F.start,U=F.count;for(let Y=O,H=Math.min(e.count,O+U);Y<H;Y+=3)M(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let E=new z,S=new z,b=new z,x=new z;function v(C){b.fromBufferAttribute(i,C),x.copy(b);let _=a[C];E.copy(_),E.sub(b.multiplyScalar(b.dot(_))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),S.crossVectors(x,_);let O=S.dot(l[C])<0?-1:1;o.setXYZW(C,E.x,E.y,E.z,O)}for(let C=0,_=n.count;C<_;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new Wt(h,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new z,Gf=new z,kf=new rt,Fn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ec.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kf.getNormalMatrix(e),i=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zf=0,jn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ws,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Tc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new z,tc=new z,Mo=new z,_o=new z,Is=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tc.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=_o.dot(this.direction),l=-_o.dot(Mo),c=_o.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(tc).addScaledVector(Mo,h),p}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,d=n.x-o.x,M=n.y-o.y,T=n.z-o.z,E=Math.abs(l),S=Math.abs(c),b=Math.abs(u),x,v,C,_,F,O,U,Y,H,Z,V,k;if(E>=S&&E>=b?(C=l,O=f,H=g,k=d,l>=0?(x=c,v=u,_=h,F=p,U=y,Y=m,Z=M,V=T):(x=u,v=c,_=p,F=h,U=m,Y=y,Z=T,V=M)):S>=b?(C=c,O=h,H=y,k=M,c>=0?(x=u,v=l,_=p,F=f,U=m,Y=g,Z=T,V=d):(x=l,v=u,_=f,F=p,U=g,Y=m,Z=d,V=T)):(C=u,O=p,H=m,k=T,u>=0?(x=l,v=c,_=f,F=h,U=g,Y=y,Z=d,V=M):(x=c,v=l,_=h,F=f,U=y,Y=g,Z=M,V=d)),C===0)return null;let J=x/C,Q=v/C,G=1/C,P=_-J*O,re=F-Q*O,q=U-J*H,le=Y-Q*H,te=Z-J*k,Pe=V-Q*k,xe=te*le-Pe*q,Ce=P*Pe-re*te,Xe=q*re-le*P;if(i){if(xe<0||Ce<0||Xe<0)return null}else if((xe<0||Ce<0||Xe<0)&&(xe>0||Ce>0||Xe>0))return null;let N=xe+Ce+Xe;if(N===0)return null;let D=G*(xe*O+Ce*H+Xe*k);return(N>0?D<0:D>0)?null:this.at(D/N,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new Mt,qi=new Is,vo=new Kn,zh=new z,bo=new z,To=new z,So=new z,Vh=new z,Wh=new z,Xh=new z,wo=new Se,Ro=new Se,Ao=new Se,nc=new Pt,Co=new Pt,Yh=new z,Po=new z,L=class extends kt{constructor(e=new Ht,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Co.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(nc.fromBufferAttribute(o[c],t),a?Co.addScaledVector(nc,f):Co.addScaledVector(nc.sub(n),f))}n.add(Co)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(vo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(vo,zh)===null||qi.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),qi.copy(e.ray).applyMatrix4(kh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let E=M,S=T;E<S;E+=3){let b=a.getX(E),x=a.getX(E+1),v=a.getX(E+2);i=Io(this,d,e,n,c,u,f,b,x,v),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let M=a.getX(m),T=a.getX(m+1),E=a.getX(m+2);i=Io(this,o,e,n,c,u,f,M,T,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=M,S=T;E<S;E+=3){let b=E,x=E+1,v=E+2;i=Io(this,d,e,n,c,u,f,b,x,v),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let M=m,T=m+1,E=m+2;i=Io(this,o,e,n,c,u,f,M,T,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Vf(s,e,t,n,i,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Bi,a),l===null)return null;Po.copy(a),Po.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:s}}function Io(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,bo),s.getVertexAttribute("position",l,To),s.getVertexAttribute("position",c,So);let u=Vf(s,e,t,n,bo,To,So,Yh);if(u){let f=new z;vr.getBarycoord(Yh,bo,To,So,f),i&&(s.getVertexAttribute("uv",a,wo),s.getVertexAttribute("uv",l,Ro),s.getVertexAttribute("uv",c,Ao),u.uv=new Se().addScaledVector(wo,f.x).addScaledVector(Ro,f.y).addScaledVector(Ao,f.z)),r&&(s.getVertexAttribute("uv1",a,wo),s.getVertexAttribute("uv1",l,Ro),s.getVertexAttribute("uv1",c,Ao),u.uv1=new Se().addScaledVector(wo,f.x).addScaledVector(Ro,f.y).addScaledVector(Ao,f.z)),o&&(s.getVertexAttribute("normal",a,Vh),s.getVertexAttribute("normal",l,Wh),s.getVertexAttribute("normal",c,Xh),u.normal=new z().addScaledVector(Vh,f.x).addScaledVector(Wh,f.y).addScaledVector(Xh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new z,materialIndex:0};vr.getNormal(bo,To,So,h.normal),u.face=h,u.barycoord=f}return u}var br=class extends rn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ft,u=Ft,f,h){super(null,o,a,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends Wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new Mt,qh=new Mt,Lo=[],Zh=new $n,Wf=new Mt,hr=new L,ur=new Kn,Hs=class extends L{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Zh.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),ur.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),qh.multiplyMatrices(n,gs),hr.matrixWorld=qh,hr.raycast(e,Lo);for(let o=0,a=Lo.length;o<a;o++){let l=Lo[o];l.instanceId=r,l.object=this,t.push(l)}Lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(i*this.count),i,this.count,Ha,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new Kn,Xf=new Se(.5,.5),Ho=new z,Ci=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],y=r[9],m=r[10],d=r[11],M=r[12],T=r[13],E=r[14],S=r[15];if(i[0].setComponents(c-o,p-u,d-g,S-M).normalize(),i[1].setComponents(c+o,p+u,d+g,S+M).normalize(),i[2].setComponents(c+a,p+f,d+y,S+T).normalize(),i[3].setComponents(c-a,p-f,d-y,S-T).normalize(),n)i[4].setComponents(l,h,m,E).normalize(),i[5].setComponents(c-l,p-h,d-m,S-E).normalize();else if(i[4].setComponents(c-l,p-h,d-m,S-E).normalize(),t===Rn)i[5].setComponents(c+l,p+h,d+m,S+E).normalize();else if(t===bs)i[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=Xf.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ho.x=i.normal.x>0?e.max.x:e.min.x,Ho.y=i.normal.y>0?e.max.y:e.min.y,Ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jh=new Mt,oa=class s{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ci),n[i].setFromProjectionMatrix(Jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ci),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Pi=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},aa=new z,la=new z,$h=new Mt,dr=new Is,Do=new Kn,ic=new z,Kh=new z,Ds=class extends kt{constructor(e=new Ht,t=new Pi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)aa.fromBufferAttribute(t,i-1),la.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=aa.distanceTo(la);e.setAttribute("lineDistance",new lt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;$h.copy(i).invert(),dr.copy(e.ray).applyMatrix4($h);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let d=u.getX(y),M=u.getX(y+1),T=No(this,e,dr,l,d,M,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(p),d=No(this,e,dr,l,y,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,m=g-1;y<m;y+=c){let d=No(this,e,dr,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){let y=No(this,e,dr,l,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function No(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(aa.fromBufferAttribute(a,i),la.fromBufferAttribute(a,r),t.distanceSqToSegment(aa,la,ic,Kh)>n)return;ic.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ic);if(!(c<e.near||c>e.far))return{distance:c,point:Kh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var jh=new z,Qh=new z,Ns=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)jh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jh.distanceTo(Qh);e.setAttribute("lineDistance",new lt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ca=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new Mt,dc=new Is,Bo=new Kn,Fo=new z,Tr=class extends kt{constructor(e=new Ht,t=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;eu.copy(i).invert(),dc.copy(e.ray).applyMatrix4(eu);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,y=p;g<y;g++){let m=c.getX(g);Fo.fromBufferAttribute(f,m),tu(Fo,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,y=p;g<y;g++)Fo.fromBufferAttribute(f,g),tu(Fo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tu(s,e,t,n,i,r,o){let a=dc.distanceSqToPoint(s);if(a<t){let l=new z;dc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends rn{constructor(e=[],t=yi,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mi=class extends rn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends rn{constructor(e,t,n=Un,i,r,o,a=Ft,l=Ft,c,u=Zn,f=1){if(u!==Zn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends gi{constructor(e,t=Un,n=yi,i,r,o=Ft,a=Ft,l,c=Zn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ae=class s extends Ht{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function g(y,m,d,M,T,E,S,b,x,v,C){let _=E/x,F=S/v,O=E/2,U=S/2,Y=b/2,H=x+1,Z=v+1,V=0,k=0,J=new z;for(let Q=0;Q<Z;Q++){let G=Q*F-U;for(let P=0;P<H;P++){let re=P*_-O;J[y]=re*M,J[m]=G*T,J[d]=Y,c.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[d]=b>0?1:-1,u.push(J.x,J.y,J.z),f.push(P/x),f.push(1-Q/v),V+=1}}for(let Q=0;Q<v;Q++)for(let G=0;G<x;G++){let P=h+G+H*Q,re=h+G+H*(Q+1),q=h+(G+1)+H*(Q+1),le=h+(G+1)+H*Q;l.push(P,re,le),l.push(re,q,le),k+=6}a.addGroup(p,k,C),p+=k,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ut=class s extends Ht{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,g=n*2+r,y=i+1,m=new z,d=new z;for(let M=0;M<=g;M++){let T=0,E=0,S=0,b=0;if(M<=n){let C=M/n,_=C*Math.PI/2;E=-u-e*Math.cos(_),S=e*Math.sin(_),b=-e*Math.cos(_),T=C*f}else if(M<=n+r){let C=(M-n)/r;E=-u+C*t,S=e,b=0,T=f+C*h}else{let C=(M-n-r)/n,_=C*Math.PI/2;E=u+e*Math.sin(_),S=e*Math.cos(_),b=e*Math.sin(_),T=f+h+C*f}let x=Math.max(0,Math.min(1,T/p)),v=0;M===0?v=-.5/i:M===g&&(v=.5/i);for(let C=0;C<=i;C++){let _=C/i,F=_*Math.PI*2,O=Math.sin(F),U=Math.cos(F);d.x=-S*U,d.y=E,d.z=S*O,a.push(d.x,d.y,d.z),m.set(-S*U,b,S*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(_+v,x)}if(M>0){let C=(M-1)*y;for(let _=0;_<i;_++){let F=C+_,O=C+_+1,U=M*y+_,Y=M*y+_+1;o.push(F,O,U),o.push(O,Y,U)}}}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},fn=class s extends Ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,u=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let p=n+f/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},me=class s extends Ht{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],p=[],g=0,y=[],m=n/2,d=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(p,2));function M(){let E=new z,S=new z,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let C=[],_=v/r,F=_*(t-e)+e;for(let O=0;O<=i;O++){let U=O/i,Y=U*l+a,H=Math.sin(Y),Z=Math.cos(Y);S.x=F*H,S.y=-_*n+m,S.z=F*Z,f.push(S.x,S.y,S.z),E.set(H,x,Z).normalize(),h.push(E.x,E.y,E.z),p.push(U,1-_),C.push(g++)}y.push(C)}for(let v=0;v<i;v++)for(let C=0;C<r;C++){let _=y[C][v],F=y[C+1][v],O=y[C+1][v+1],U=y[C][v+1];(e>0||C!==0)&&(u.push(_,F,U),b+=3),(t>0||C!==r-1)&&(u.push(F,O,U),b+=3)}c.addGroup(d,b,0),d+=b}function T(E){let S=g,b=new Se,x=new z,v=0,C=E===!0?e:t,_=E===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,m*_,0),h.push(0,_,0),p.push(.5,.5),g++;let F=g;for(let O=0;O<=i;O++){let Y=O/i*l+a,H=Math.cos(Y),Z=Math.sin(Y);x.x=C*Z,x.y=m*_,x.z=C*H,f.push(x.x,x.y,x.z),h.push(0,_,0),b.x=H*.5+.5,b.y=Z*.5*_+.5,p.push(b.x,b.y),g++}for(let O=0;O<i;O++){let U=S+O,Y=F+O;E===!0?u.push(Y,Y+1,U):u.push(Y+1,Y,U),v+=3}c.addGroup(d,v,E===!0?1:2),d+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ot=class s extends me{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class s extends Ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new z,E=new z,S=new z;for(let b=0;b<t.length;b+=3)p(t[b+0],T),p(t[b+1],E),p(t[b+2],S),l(T,E,S,M)}function l(M,T,E,S){let b=S+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let C=M.clone().lerp(E,v/b),_=T.clone().lerp(E,v/b),F=b-v;for(let O=0;O<=F;O++)O===0&&v===b?x[v][O]=C:x[v][O]=C.clone().lerp(_,O/F)}for(let v=0;v<b;v++)for(let C=0;C<2*(b-v)-1;C++){let _=Math.floor(C/2);C%2===0?(h(x[v][_+1]),h(x[v+1][_]),h(x[v][_])):(h(x[v][_+1]),h(x[v+1][_+1]),h(x[v+1][_]))}}function c(M){let T=new z;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(M),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function u(){let M=new z;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let E=m(M)/2/Math.PI+.5,S=d(M)/Math.PI+.5;o.push(E,1-S)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let T=o[M+0],E=o[M+2],S=o[M+4],b=Math.max(T,E,S),x=Math.min(T,E,S);b>.9&&x<.1&&(T<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function p(M,T){let E=M*3;T.x=e[E+0],T.y=e[E+1],T.z=e[E+2]}function g(){let M=new z,T=new z,E=new z,S=new z,b=new Se,x=new Se,v=new Se;for(let C=0,_=0;C<r.length;C+=9,_+=6){M.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),E.set(r[C+6],r[C+7],r[C+8]),b.set(o[_+0],o[_+1]),x.set(o[_+2],o[_+3]),v.set(o[_+4],o[_+5]),S.copy(M).add(T).add(E).divideScalar(3);let F=m(S);y(b,_+0,M,F),y(x,_+2,T,F),y(v,_+4,E,F)}}function y(M,T,E,S){S<0&&M.x===1&&(o[T]=M.x-1),E.x===0&&E.z===0&&(o[T]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},bn=class s extends Bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Se:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,l=new Mt;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(mt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends Tn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends Fs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var nu=new z,iu=new z,sc=new Yc,rc=new Yc,oc=new Yc,Qn=class extends Tn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(iu.subVectors(i[0],i[1]).add(i[0]),c=iu);let f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(nu.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),sc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,y,m),rc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,y,m),oc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),rc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),oc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(sc.calc(l),rc.calc(l),oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Yf(s,e){let t=1-s;return t*t*e}function qf(s,e){return 2*(1-s)*s*e}function Zf(s,e){return s*s*e}function pr(s,e,t,n){return Yf(s,e)+qf(s,t)+Zf(s,n)}function Jf(s,e){let t=1-s;return t*t*t*e}function $f(s,e){let t=1-s;return 3*t*t*s*e}function Kf(s,e){return 3*(1-s)*s*s*e}function jf(s,e){return s*s*s*e}function mr(s,e,t,n,i){return Jf(s,e)+$f(s,t)+Kf(s,n)+jf(s,i)}var Ar=class extends Tn{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,i.x,r.x,o.x,a.x),mr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Tn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,i.x,r.x,o.x,a.x),mr(e,i.y,r.y,o.y,a.y),mr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends Tn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Tn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends Tn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,i.x,r.x,o.x),pr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xi=class extends Tn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,i.x,r.x,o.x),pr(e,i.y,r.y,o.y),pr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(su(a,l.x,c.x,u.x,f.x),su(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:Qn,CubicBezierCurve:Ar,CubicBezierCurve3:ua,EllipseCurve:Fs,LineCurve:Cr,LineCurve3:da,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:xi,SplineCurve:Ir}),pa=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new fa[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Lr=class extends pa{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Pr(this.currentPoint.clone(),new Se(e,t),new Se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ar(this.currentPoint.clone(),new Se(e,t),new Se(n,i),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Fs(e,t,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends Lr{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Lr().fromJSON(i))}return this}};function Qf(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ed(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sp(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,f=l;for(let h=t;h<i;h+=t){let p=s[h],g=s[h+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Hr(r,o,t,a,l,c,0),o}function ed(s,e,t,n,i){let r;if(i===mp(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=ru(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ru(o/n|0,s[o],s[o+1],r);return r&&Us(r,r.next)&&(Nr(r),r=r.next),r}function $i(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&cp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?tp(s,n,i,r):ep(s)){e.push(l.i,s.i,c.i),Nr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=np($i(s),e),Hr(s,e,t,n,i,r,2)):o===2&&ip(s,e,t,n,i,r):Hr($i(s),e,t,n,i,r,1);break}}}function ep(s){let e=s.prev,t=s,n=s.next;if(Bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),f=Math.min(a,l,c),h=Math.max(i,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&fr(i,a,r,l,o,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tp(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Bt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,f=r.y,h=o.y,p=Math.min(a,l,c),g=Math.min(u,f,h),y=Math.max(a,l,c),m=Math.max(u,f,h),d=fc(p,g,e,t,n),M=fc(y,m,e,t,n),T=s.prevZ,E=s.nextZ;for(;T&&T.z>=d&&E&&E.z<=M;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=m&&T!==i&&T!==o&&fr(a,u,l,f,c,h,T.x,T.y)&&Bt(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=p&&E.x<=y&&E.y>=g&&E.y<=m&&E!==i&&E!==o&&fr(a,u,l,f,c,h,E.x,E.y)&&Bt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=d;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=m&&T!==i&&T!==o&&fr(a,u,l,f,c,h,T.x,T.y)&&Bt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=M;){if(E.x>=p&&E.x<=y&&E.y>=g&&E.y<=m&&E!==i&&E!==o&&fr(a,u,l,f,c,h,E.x,E.y)&&Bt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function np(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Us(n,i)&&nd(n,t,t.next,i)&&Dr(n,i)&&Dr(i,n)&&(e.push(n.i,t.i,i.i),Nr(t),Nr(t.next),t=s=i),t=t.next}while(t!==s);return $i(t)}function ip(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dp(o,a)){let l=id(o,a);o=$i(o,o.next),l=$i(l,l.next),Hr(o,e,t,n,i,r,0),Hr(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sp(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=ed(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(up(c))}i.sort(rp);for(let r=0;r<i.length;r++)t=op(i[r],t);return t}function rp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function op(s,e){let t=ap(s,e);if(!t)return e;let n=id(t,s);return $i(n,n.next),$i(t,t.next)}function ap(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Us(s,t))return t;do{if(Us(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&td(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Dr(t,s)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&lp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function lp(s,e){return Bt(s.prev,s,e.prev)<0&&Bt(e.next,s,s.next)<0}function cp(s,e,t,n){let i=s;do i.z===0&&(i.z=fc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hp(i)}function hp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function fc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function up(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function td(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function fr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&td(s,e,t,n,i,r,o,a)}function dp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fp(s,e)&&(Dr(s,e)&&Dr(e,s)&&pp(s,e)&&(Bt(s.prev,s,e.prev)||Bt(s,e.prev,e))||Us(s,e)&&Bt(s.prev,s,s.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Us(s,e){return s.x===e.x&&s.y===e.y}function nd(s,e,t,n){let i=Oo(Bt(s,e,t)),r=Oo(Bt(s,e,n)),o=Oo(Bt(t,n,s)),a=Oo(Bt(t,n,e));return!!(i!==r&&o!==a||i===0&&Uo(s,t,e)||r===0&&Uo(s,n,e)||o===0&&Uo(t,s,n)||a===0&&Uo(t,e,n))}function Uo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oo(s){return s>0?1:s<0?-1:0}function fp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&nd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Dr(s,e){return Bt(s.prev,s,s.next)<0?Bt(s,e,s.next)>=0&&Bt(s,s.prev,e)>=0:Bt(s,e,s.prev)<0||Bt(s,s.next,e)<0}function pp(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function id(s,e){let t=pc(s.i,s.x,s.y),n=pc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ru(s,e,t,n){let i=pc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var mc=class{static triangulate(e,t,n=2){return Qf(e,t,n)}},Ji=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ou(e),au(n,e);let o=e.length;t.forEach(ou);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,au(n,t[l]);let a=mc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ou(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function au(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Li=class s extends Ht{constructor(e=new Ii([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:gp,T,E=!1,S,b,x,v;if(d){T=d.getSpacedPoints(u),E=!0,h=!1;let A=d.isCatmullRomCurve3?d.closed:!1;S=d.computeFrenetFrames(u,A),b=new z,x=new z,v=new z}h||(m=0,p=0,g=0,y=0);let C=a.extractPoints(c),_=C.shape,F=C.holes;!Ji.isClockWise(_)&&(_=_.reverse());for(let A=0,I=F.length;A<I;A++){let $=F[A];Ji.isClockWise($)&&(F[A]=$.reverse())}function U(A){let $=10000000000000001e-36,ie=A[0];for(let j=1;j<=A.length;j++){let oe=j%A.length,ue=A[oe],Te=ue.x-ie.x,Ee=ue.y-ie.y,Ve=Te*Te+Ee*Ee,X=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(ie.x),Math.abs(ie.y)),wt=$*X*X;if(Ve<=wt){A.splice(oe,1),j--;continue}ie=ue}}U(_),F.forEach(U);let Y=F.length,H=_;for(let A=0;A<Y;A++){let I=F[A];_=_.concat(I)}function Z(A,I,$){return I||tt("ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(I,$)}let V=_.length;function k(A,I,$){let ie,j,oe,ue=A.x-I.x,Te=A.y-I.y,Ee=$.x-A.x,Ve=$.y-A.y,X=ue*ue+Te*Te,wt=ue*Ve-Te*Ee;if(Math.abs(wt)>Number.EPSILON){let st=Math.sqrt(X),pt=Math.sqrt(Ee*Ee+Ve*Ve),we=I.x-Te/st,At=I.y+ue/st,Ze=$.x-Ve/pt,Qe=$.y+Ee/pt,B=((Ze-we)*Ve-(Qe-At)*Ee)/(ue*Ve-Te*Ee);ie=we+ue*B-A.x,j=At+Te*B-A.y;let w=ie*ie+j*j;if(w<=2)return new Se(ie,j);oe=Math.sqrt(w/2)}else{let st=!1;ue>Number.EPSILON?Ee>Number.EPSILON&&(st=!0):ue<-Number.EPSILON?Ee<-Number.EPSILON&&(st=!0):Math.sign(Te)===Math.sign(Ve)&&(st=!0),st?(ie=-Te,j=ue,oe=Math.sqrt(X)):(ie=ue,j=Te,oe=Math.sqrt(X/2))}return new Se(ie/oe,j/oe)}let J=[];for(let A=0,I=H.length,$=I-1,ie=A+1;A<I;A++,$++,ie++)$===I&&($=0),ie===I&&(ie=0),J[A]=k(H[A],H[$],H[ie]);let Q=[],G,P=J.concat();for(let A=0,I=Y;A<I;A++){let $=F[A];G=[];for(let ie=0,j=$.length,oe=j-1,ue=ie+1;ie<j;ie++,oe++,ue++)oe===j&&(oe=0),ue===j&&(ue=0),G[ie]=k($[ie],$[oe],$[ue]);Q.push(G),P=P.concat(G)}let re;if(m===0)re=Ji.triangulateShape(H,F);else{let A=[],I=[];for(let $=0;$<m;$++){let ie=$/m,j=p*Math.cos(ie*Math.PI/2),oe=g*Math.sin(ie*Math.PI/2)+y;for(let ue=0,Te=H.length;ue<Te;ue++){let Ee=Z(H[ue],J[ue],oe);Ce(Ee.x,Ee.y,-j),ie===0&&A.push(Ee)}for(let ue=0,Te=Y;ue<Te;ue++){let Ee=F[ue];G=Q[ue];let Ve=[];for(let X=0,wt=Ee.length;X<wt;X++){let st=Z(Ee[X],G[X],oe);Ce(st.x,st.y,-j),ie===0&&Ve.push(st)}ie===0&&I.push(Ve)}}re=Ji.triangulateShape(A,I)}let q=re.length,le=g+y;for(let A=0;A<V;A++){let I=h?Z(_[A],P[A],le):_[A];E?(x.copy(S.normals[0]).multiplyScalar(I.x),b.copy(S.binormals[0]).multiplyScalar(I.y),v.copy(T[0]).add(x).add(b),Ce(v.x,v.y,v.z)):Ce(I.x,I.y,0)}for(let A=1;A<=u;A++)for(let I=0;I<V;I++){let $=h?Z(_[I],P[I],le):_[I];E?(x.copy(S.normals[A]).multiplyScalar($.x),b.copy(S.binormals[A]).multiplyScalar($.y),v.copy(T[A]).add(x).add(b),Ce(v.x,v.y,v.z)):Ce($.x,$.y,f/u*A)}for(let A=m-1;A>=0;A--){let I=A/m,$=p*Math.cos(I*Math.PI/2),ie=g*Math.sin(I*Math.PI/2)+y;for(let j=0,oe=H.length;j<oe;j++){let ue=Z(H[j],J[j],ie);Ce(ue.x,ue.y,f+$)}for(let j=0,oe=F.length;j<oe;j++){let ue=F[j];G=Q[j];for(let Te=0,Ee=ue.length;Te<Ee;Te++){let Ve=Z(ue[Te],G[Te],ie);E?Ce(Ve.x,Ve.y+T[u-1].y,T[u-1].x+$):Ce(Ve.x,Ve.y,f+$)}}}te(),Pe();function te(){let A=i.length/3;if(h){let I=0,$=V*I;for(let ie=0;ie<q;ie++){let j=re[ie];Xe(j[2]+$,j[1]+$,j[0]+$)}I=u+m*2,$=V*I;for(let ie=0;ie<q;ie++){let j=re[ie];Xe(j[0]+$,j[1]+$,j[2]+$)}}else{for(let I=0;I<q;I++){let $=re[I];Xe($[2],$[1],$[0])}for(let I=0;I<q;I++){let $=re[I];Xe($[0]+V*u,$[1]+V*u,$[2]+V*u)}}n.addGroup(A,i.length/3-A,0)}function Pe(){let A=i.length/3,I=0;xe(H,I),I+=H.length;for(let $=0,ie=F.length;$<ie;$++){let j=F[$];xe(j,I),I+=j.length}n.addGroup(A,i.length/3-A,1)}function xe(A,I){let $=A.length;for(;--$>=0;){let ie=$,j=$-1;j<0&&(j=A.length-1);for(let oe=0,ue=u+m*2;oe<ue;oe++){let Te=V*oe,Ee=V*(oe+1),Ve=I+ie+Te,X=I+j+Te,wt=I+j+Ee,st=I+ie+Ee;N(Ve,X,wt,st)}}}function Ce(A,I,$){l.push(A),l.push(I),l.push($)}function Xe(A,I,$){D(A),D(I),D($);let ie=i.length/3,j=M.generateTopUV(n,i,ie-3,ie-2,ie-1);ee(j[0]),ee(j[1]),ee(j[2])}function N(A,I,$,ie){D(A),D(I),D(ie),D(I),D($),D(ie);let j=i.length/3,oe=M.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);ee(oe[0]),ee(oe[1]),ee(oe[3]),ee(oe[1]),ee(oe[2]),ee(oe[3])}function D(A){i.push(l[A*3+0]),i.push(l[A*3+1]),i.push(l[A*3+2])}function ee(A){r.push(A.x),r.push(A.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new fa[i.type]().fromJSON(i)),new s(n,e.options)}},gp={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Se(r,o),new Se(a,l),new Se(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],g=e[i*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-f),new Se(h,1-g),new Se(y,1-d)]:[new Se(a,1-l),new Se(u,1-f),new Se(p,1-g),new Se(m,1-d)]}};function xp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ki=class s extends Bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Br=class s extends Ht{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=mt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,f=new z,h=new Se,p=new z,g=new z,y=new z,m=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let M=0;M<=t;M++){let T=n+M*u*i,E=Math.sin(T),S=Math.cos(T);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*E,f.y=e[b].y,f.z=e[b].x*S,o.push(f.x,f.y,f.z),h.x=M/t,h.y=b/(e.length-1),a.push(h.x,h.y);let x=l[3*b+0]*E,v=l[3*b+1],C=l[3*b+0]*S;c.push(x,v,C)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let E=T+M*e.length,S=E,b=E+e.length,x=E+e.length+1,v=E+1;r.push(S,b,v),r.push(x,v,b)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Os=class s extends Bs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},It=class s extends Ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,p=[],g=[],y=[],m=[];for(let d=0;d<u;d++){let M=d*h-o;for(let T=0;T<c;T++){let E=T*f-r;g.push(E,-M,0),y.push(0,0,1),m.push(T/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let T=M+c*d,E=M+c*(d+1),S=M+1+c*(d+1),b=M+1+c*d;p.push(T,E,b),p.push(E,S,b)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Me=class s extends Ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new z,h=new z,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let M=[],T=d/n,E=o+T*a,S=e*Math.cos(E),b=Math.sqrt(e*e-S*S),x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let C=v/t,_=i+C*r;f.x=-b*Math.cos(_),f.y=S,f.z=b*Math.sin(_),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(C+x,1-T),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let T=u[d][M+1],E=u[d][M],S=u[d+1][M],b=u[d+1][M+1];(d!==0||o>0)&&p.push(T,E,b),(d!==n-1||l<Math.PI)&&p.push(E,S,b)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var at=class s extends Ht{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],h=new z,p=new z,g=new z;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let d=0;d<=i;d++){let M=d/i*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),g.subVectors(p,h).normalize(),u.push(g.x,g.y,g.z),f.push(d/i),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=i;m++){let d=(i+1)*y+m-1,M=(i+1)*(y-1)+m-1,T=(i+1)*(y-1)+m,E=(i+1)*y+m;l.push(d,M,E),l.push(M,T,E)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var An=class s extends Ht{constructor(e=new xi(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Se,u=new z,f=[],h=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(p,2));function y(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),M(),d()}function m(T){u=e.getPointAt(T/t,u);let E=o.normals[T],S=o.binormals[T];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,v=Math.sin(x),C=-Math.cos(x);l.x=C*E.x+v*S.x,l.y=C*E.y+v*S.y,l.z=C*E.z+v*S.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let T=1;T<=t;T++)for(let E=1;E<=i;E++){let S=(i+1)*(T-1)+(E-1),b=(i+1)*T+(E-1),x=(i+1)*T+E,v=(i+1)*(T-1)+E;g.push(S,b,v),g.push(b,x,v)}}function M(){for(let T=0;T<=t;T++)for(let E=0;E<=i;E++)c.x=T/t,c.y=E/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new fa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ns(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(lu(i))i.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(lu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function on(s){let e={};for(let t=0;t<s.length;t++){let n=ns(s[t]);for(let i in n)e[i]=n[i]}return e}function lu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function yp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function qc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var sd={clone:ns,merge:on},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ma=class extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ga=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Go(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ya=class extends Hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hc:r=e,a=2*t-n;break;case uc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:o=e,l=2*n-t;break;case uc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-h*m+2*h*y-h*g,M=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,T=(-1-p)*m+(1.5+p)*y+.5*g,E=p*m-p*y;for(let S=0;S!==a;++S)r[S]=d*o[u+S]+M*o[c+S]+T*o[l+S]+E*o[f+S];return r}},Ea=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Ma=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},_a=class extends Hi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(i-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let h=a*2,p=e-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],d=p*h+g*2,M=f[d],T=f[d+1],E=e*h+g*2,S=u[E],b=u[E+1],x=vp(n,t,M,S,i);r[g]=rd(x,y,T,b,m)}return r}};function rd(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function _p(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function vp(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=rd(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=_p(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Go(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Go(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Go(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&vf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[h+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Go(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function cu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function hu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ta;var Di=class extends Sn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}};va.prototype.ValueTypeName="color";var ba=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}};ba.prototype.ValueTypeName="number";var Ta=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fr=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=gr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}};Sa.prototype.ValueTypeName="vector";var Yo={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(uu(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!uu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function uu(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new wa,Gs=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,Ra=class extends Gs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=ys.get(o);f===void 0&&(f=[],ys.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Ts("img");function l(){u(),t&&t(this);let f=ys.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}ys.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),Yo.remove(`image:${e}`);let h=ys.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(f)}ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ur=class extends Gs{constructor(e){super(e)}load(e,t,n,i){let r=new rn,o=new Ra(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ks=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Or=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ac=new Mt,du=new z,fu=new z,Gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new z,zo=new dn,Yn=new z,kr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,zo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,zo,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ko,zo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,zo,Yn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ai=new z,pu=new Se,mu=new Se,sn=class extends kr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gc=class extends Gr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},ei=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zr=class extends kr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xc=class extends Gr{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Es=-90,Ms=1,zs=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Es,Ms,e,t);i.layers=this.layers,this.add(i);let r=new sn(Es,Ms,e,t);r.layers=this.layers,this.add(r);let o=new sn(Es,Ms,e,t);o.layers=this.layers,this.add(o);let a=new sn(Es,Ms,e,t);a.layers=this.layers,this.add(a);let l=new sn(Es,Ms,e,t);l.layers=this.layers,this.add(l);let c=new sn(Es,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Aa=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",bp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Tp="[^"+Zc.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),wp=/(WCOD+)?/.source.replace("WCOD",Tp),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Cp=new RegExp("^"+Sp+wp+Rp+Ap+"$"),Pp=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(n)||Vo.includes(t.objectIndex)||Vo.includes(i)||Vo.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=yc;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var Ec=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function $c(s,e,t,n){let i=Ip(n);switch(t){case Uc:return s*e;case Ha:return s*e/i.components*i.byteLength;case Da:return s*e/i.components*i.byteLength;case Ui:return s*e*2/i.components*i.byteLength;case Na:return s*e*2/i.components*i.byteLength;case Oc:return s*e*3/i.components*i.byteLength;case Gn:return s*e*4/i.components*i.byteLength;case Ba:return s*e*4/i.components*i.byteLength;case Zr:case Jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $r:case Kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Ga:return Math.max(s,16)*Math.max(e,8)/4;case Fa:case Oa:return Math.max(s,8)*Math.max(e,8)/2;case ka:case za:case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Va:case jr:case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qr:case dl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(s){switch(s){case pn:case Dc:return{byteLength:1,components:1};case Xs:case Nc:case On:return{byteLength:2,components:1};case Ia:case La:return{byteLength:2,components:4};case Un:case Pa:case hn:return{byteLength:4,components:1};case Bc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ad(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Op(s){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=s.HALF_FLOAT;else if(u instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,f);else{h.sort(i);let p=0;for(let g=1;g<h.length;g++){let y=h[p],m=h[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,h[p]=m)}h.length=p+1;for(let g=0,y=h.length;g<y;g++){let m=h[g];s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,F0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,U0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,dg=`#define TOON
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
}`,fg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Gp,alphahash_pars_fragment:kp,alphamap_fragment:zp,alphamap_pars_fragment:Vp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:Yp,aomap_pars_fragment:qp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:$p,beginnormal_vertex:Kp,bsdfs:jp,iridescence_fragment:Qp,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:y0,envmap_pars_fragment:E0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:I0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:b0,fog_fragment:T0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:R0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:H0,lights_phong_fragment:D0,lights_phong_pars_fragment:N0,lights_physical_fragment:B0,lights_physical_pars_fragment:F0,lights_fragment_begin:U0,lights_fragment_maps:O0,lights_fragment_end:G0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:Y0,map_pars_fragment:q0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:em,morphtarget_pars_vertex:tm,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:bm,shadowmask_pars_fragment:Tm,skinbase_vertex:Sm,skinning_pars_vertex:wm,skinning_vertex:Rm,skinnormal_vertex:Am,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Im,tonemapping_pars_fragment:Lm,transmission_fragment:Hm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Bm,uv_vertex:Fm,worldpos_vertex:Um,background_vert:Om,background_frag:Gm,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Wm,depth_vert:Xm,depth_frag:Ym,distance_vert:qm,distance_frag:Zm,equirect_vert:Jm,equirect_frag:$m,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:dg,points_vert:fg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:yg},no=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ae(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ji});r.uniforms.tEquirect.value=t;let o=new L(i,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=ln),new zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zs(1,10,null),this._boxMesh=new L(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(s,e,t){return new no(s,{minFilter:es,generateMipmaps:e,type:On,colorSpace:xr,depthBuffer:t})}function Js(s,e,t){return new Cn({name:s,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:cn,blending:ji,depthTest:!1,depthWrite:!1})}function ad(s){return Js(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(s){return Js(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eg=256,cd=256,Mg=512,Qc=class{constructor(e){this._cubeMapGenerator=new yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ml(6/r),16),Eg),a=Math.min(2*o,cd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=El(o,!1,!1),n.texture.minFilter=ln);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_g());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===yi||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ml(i),cd),Mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _g(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ge={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},si={basic:{uniforms:on([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:on([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:on([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:on([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:on([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:on([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:on([Ge.points,Ge.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:on([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:on([Ge.common,Ge.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:on([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:on([Ge.sprite,Ge.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:on([Ge.common,Ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:on([Ge.lights,Ge.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};si.physical={uniforms:on([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var gl={r:0,b:0,g:0},vg=new Mt,Cd=new rt;Cd.set(-1,0,0,0,1,0,0,0,1);function bg(s,e,t,n,i,r){let o=new Fe(0),a=i===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,g=null;function y(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===yi||x===Fi||x===Yr||x===qr)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=e.get(b)}return b}function m(S){let b=S.background,x=p.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(S,x));let v=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==v){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Qc(s)),x.renderTarget=g.fromTexture(b,v,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function d(S){let b=!1,x=y(S);x===null?T(o,a):x&&x.isColor&&(T(x,1),b=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(S,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new L(new Ae(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:ns(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,(u!==x||f!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new L(new It(2,2),new Cn({name:"BackgroundMaterial",uniforms:ns(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,b){S.getRGB(gl,qc(s)),t.buffers.color.setClear(gl.r,gl.g,gl.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:d,addToRenderList:M,dispose:E}}function Tg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(F,O,U,Y,H){let Z=!1,V=f(F,Y,U,O);r!==V&&(r=V,c(r.object)),Z=p(F,Y,U,H),Z&&g(F,Y,U,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,E(F,O,U,Y),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function u(F){return s.deleteVertexArray(F)}function f(F,O,U,Y){let H=Y.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let V=F.isInstancedMesh===!0?F.id:0,k=Z[V];k===void 0&&(k={},Z[V]=k);let J=k[U.id];J===void 0&&(J={},k[U.id]=J);let Q=J[H];return Q===void 0&&(Q=h(l()),J[H]=Q),Q}function h(F){let O=[],U=[],Y=[];for(let H=0;H<t;H++)O[H]=0,U[H]=0,Y[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:Y,object:F,attributes:{},index:null}}function p(F,O,U,Y){let H=r.attributes,Z=O.attributes,V=0,k=U.getAttributes();for(let J in k)if(k[J].location>=0){let G=H[J],P=Z[J];if(P===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(P=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(P=F.instanceColor)),G===void 0||G.attribute!==P||P&&G.data!==P.data)return!0;V++}return r.attributesNum!==V||r.index!==Y}function g(F,O,U,Y){let H={},Z=O.attributes,V=0,k=U.getAttributes();for(let J in k)if(k[J].location>=0){let G=Z[J];G===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(G=F.instanceColor));let P={};P.attribute=G,G&&G.data&&(P.data=G.data),H[J]=P,V++}r.attributes=H,r.attributesNum=V,r.index=Y}function y(){let F=r.newAttributes;for(let O=0,U=F.length;O<U;O++)F[O]=0}function m(F){d(F,0)}function d(F,O){let U=r.newAttributes,Y=r.enabledAttributes,H=r.attributeDivisors;U[F]=1,Y[F]===0&&(s.enableVertexAttribArray(F),Y[F]=1),H[F]!==O&&(s.vertexAttribDivisor(F,O),H[F]=O)}function M(){let F=r.newAttributes,O=r.enabledAttributes;for(let U=0,Y=O.length;U<Y;U++)O[U]!==F[U]&&(s.disableVertexAttribArray(U),O[U]=0)}function T(F,O,U,Y,H,Z,V){V===!0?s.vertexAttribIPointer(F,O,U,H,Z):s.vertexAttribPointer(F,O,U,Y,H,Z)}function E(F,O,U,Y){y();let H=Y.attributes,Z=U.getAttributes(),V=O.defaultAttributeValues;for(let k in Z){let J=Z[k];if(J.location>=0){let Q=H[k];if(Q===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let G=Q.normalized,P=Q.itemSize,re=e.get(Q);if(re===void 0)continue;let q=re.buffer,le=re.type,te=re.bytesPerElement,Pe=le===s.INT||le===s.UNSIGNED_INT||Q.gpuType===Pa;if(Q.isInterleavedBufferAttribute){let xe=Q.data,Ce=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Xe=Q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let N=0;N<J.locationSize;N++)d(J.location+N,xe.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let N=0;N<J.locationSize;N++)m(J.location+N);s.bindBuffer(s.ARRAY_BUFFER,q);for(let N=0;N<J.locationSize;N++)T(J.location+N,P/J.locationSize,le,G,Ce*te,(Xe+P/J.locationSize*N)*te,Pe)}else{if(Q.isInstancedBufferAttribute){for(let xe=0;xe<J.locationSize;xe++)d(J.location+xe,Q.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xe=0;xe<J.locationSize;xe++)m(J.location+xe);s.bindBuffer(s.ARRAY_BUFFER,q);for(let xe=0;xe<J.locationSize;xe++)T(J.location+xe,P/J.locationSize,le,G,P*te,P/J.locationSize*xe*te,Pe)}}else if(V!==void 0){let G=V[k];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(J.location,G);break;case 3:s.vertexAttrib3fv(J.location,G);break;case 4:s.vertexAttrib4fv(J.location,G);break;default:s.vertexAttrib1fv(J.location,G)}}}}M()}function S(){C();for(let F in n){let O=n[F];for(let U in O){let Y=O[U];for(let H in Y){let Z=Y[H];for(let V in Z)u(Z[V].object),delete Z[V];delete Y[H]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let U in O){let Y=O[U];for(let H in Y){let Z=Y[H];for(let V in Z)u(Z[V].object),delete Z[V];delete Y[H]}}delete n[F.id]}function x(F){for(let O in n){let U=n[O];for(let Y in U){let H=U[Y];if(H[F.id]===void 0)continue;let Z=H[F.id];for(let V in Z)u(Z[V].object),delete Z[V];delete H[F.id]}}}function v(F){for(let O in n){let U=n[O],Y=F.isInstancedMesh===!0?F.id:0,H=U[Y];if(H!==void 0){for(let Z in H){let V=H[Z];for(let k in V)u(V[k].object),delete V[k];delete H[Z]}delete U[Y],Object.keys(U).length===0&&delete n[O]}}}function C(){_(),o=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Sg(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Gn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==hn&&!v&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:S,samples:b}}function Rg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Fn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,T=M*4,E=d.clippingState||null;l.value=E,E=u(g,h,T,p);for(let S=0;S!==T;++S)E[S]=t[S];d.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=p+y*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,E=p;T!==y;++T,E+=4)o.copy(f[T]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var hd=256,Ag=3,Cg=20,Pd=256,Id=16,Pg=3,Ig=new z,Lg=new Fe,Zs=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ig}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Lg));let m=new zs(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hd,ml(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===Fi?this._setSize(e.image.length===0?hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=El(e,!1,!1),n=Math.log2(e)-Ag;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=El(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Id);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Pg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ng());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Hg(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function Dg(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function Ng(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cg}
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
	`)}function Bg(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Yr||p===qr)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new no(g.height);return y.fromEquirectangularTexture(s,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===Yr||p===qr,y=p===yi||p===Fi;if(g||y){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Zs(s)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Zs(s)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===Yr?h.mapping=yi:p===qr&&(h.mapping=Fi),h}function l(h){let p=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Fg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qn("WebGLRenderer: "+n+" extension not supported."),i}}}function Ug(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],s.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,T=m.count>=65535?Ps:Cs,E=new T(Math.ceil(M/3)*6,1),S=E.array;if(y!==null){let x=y.array;d=y.version;for(let v=0,C=0;v<M;v+=3){let _=x[v+0],F=x[v+1],O=x[v+2];S[C++]=_,S[C++]=F,S[C++]=F,S[C++]=O,S[C++]=O,S[C++]=_}}else{d=m.version;for(let x=0,v=0;x<M;x+=3){let C=x+0,_=x+1,F=x+2;S[v++]=C,S[v++]=_,S[v++]=_,S[v++]=F,S[v++]=F,S[v++]=C}}E.version=d;let b=r.get(g);b&&e.remove(b),r.set(g,E)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in i){let y=i[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Og(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,p){p!==0&&(s.drawElementsInstanced(n,h,r,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=h[m];t.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kg(s,e,t){let n=new WeakMap,i=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let E=a.attributes.position.count*T,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*S*4*f),x=new Er(b,E,S,f);x.type=hn,x.needsUpdate=!0;let v=T*4;for(let _=0;_<f;_++){let F=m[_],O=d[_],U=M[_],Y=E*S*4*_;for(let H=0;H<F.count;H++){let Z=H*v;p===!0&&(i.fromBufferAttribute(F,H),b[Y+Z+0]=i.x,b[Y+Z+1]=i.y,b[Y+Z+2]=i.z,b[Y+Z+3]=0),g===!0&&(i.fromBufferAttribute(O,H),b[Y+Z+4]=i.x,b[Y+Z+5]=i.y,b[Y+Z+6]=i.z,b[Y+Z+7]=0),y===!0&&(i.fromBufferAttribute(U,H),b[Y+Z+8]=i.x,b[Y+Z+9]=i.y,b[Y+Z+10]=i.z,b[Y+Z+11]=U.itemSize===4?i.w:1)}}h={count:f,texture:x,size:new Se(E,S)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function zg(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Vg={[wc]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function Wg(s,e,t,n,i,r){let o=new _n(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let f=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new L(u,f),p=new zr(-1,1,1,-1,0,1),g=null,y=null,m=!1,d,M=null,T=[],E=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let v=0;v<T.length;v++){let C=T[v];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let x=o.width,v=o.height;T.length>0&&a===null&&(a=new _n(x,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&T.some(_=>_.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new gi(x,v),r===!0&&(c.format=ni,c.type=ts)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let _=0;_<T.length;_++){let F=T[_];F.setSize&&F.setSize(x,v),C&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===ti&&T.length===0)return!1;if(M=x,x!==null){let v=x.width,C=x.height;(o.width!==v||o.height!==C)&&this.setSize(v,C)}return E===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=ti,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=d,m=!0;let x=performance.now(),v=(x-S)/1e3;S=x;let C=o,_=a;for(let F=0;F<T.length;F++){let O=T[F];O.enabled!==!1&&(O.render(b,_,C,v),O.needsSwap!==!1&&(C=_,_=_===a?l:a))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,f.defines={},Et.getTransfer(g)===Tt&&(f.defines.SRGB_TRANSFER="");let F=Vg[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(M),b.render(h,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Ld=new rn,Hd=new gi(1,1),Dd=new wr(1),Nd=new Er,Bd=new ra,Fd=new Sr,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function $s(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _l(s,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),Jt(t,e)}}function qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),Jt(t,e)}}function Zg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),Jt(t,e)}}function Jg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;md.set(n),s.uniformMatrix2fv(this.addr,!1,md),Jt(t,n)}}function $g(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;pd.set(n),s.uniformMatrix3fv(this.addr,!1,pd),Jt(t,n)}}function Kg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;fd.set(n),s.uniformMatrix4fv(this.addr,!1,fd),Jt(t,n)}}function jg(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),Jt(t,e)}}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),Jt(t,e)}}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),Jt(t,e)}}function nx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),Jt(t,e)}}function sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),Jt(t,e)}}function rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),Jt(t,e)}}function vl(s){return s.version===0&&(s.compareFunction=zc,s.needsUpdate=!0),s}function ox(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=vl(Hd):r=Ld,t.setTexture2D(e||r,i)}function ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Bd,i)}function lx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vl(Dd):r=Fd,t.setTextureCube(e||r,i)}function cx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Nd,i)}function hx(s){switch(s){case 5126:return Xg;case 35664:return Yg;case 35665:return qg;case 35666:return Zg;case 35674:return Jg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(s,e){s.uniform1fv(this.addr,e)}function dx(s,e){let t=$s(e,this.size,2);s.uniform2fv(this.addr,t)}function fx(s,e){let t=$s(e,this.size,3);s.uniform3fv(this.addr,t)}function px(s,e){let t=$s(e,this.size,4);s.uniform4fv(this.addr,t)}function mx(s,e){let t=$s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function gx(s,e){let t=$s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xx(s,e){let t=$s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function yx(s,e){s.uniform1iv(this.addr,e)}function Ex(s,e){s.uniform2iv(this.addr,e)}function Mx(s,e){s.uniform3iv(this.addr,e)}function _x(s,e){s.uniform4iv(this.addr,e)}function vx(s,e){s.uniform1uiv(this.addr,e)}function bx(s,e){s.uniform2uiv(this.addr,e)}function Tx(s,e){s.uniform3uiv(this.addr,e)}function Sx(s,e){s.uniform4uiv(this.addr,e)}function wx(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=vl(Hd):o=Ld;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Rx(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Bd,r[o])}function Ax(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=vl(Dd):o=Fd;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Cx(s,e,t){let n=this.cache,i=e.length,r=_l(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Nd,r[o])}function Px(s){switch(s){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return yx;case 35667:case 35671:return Ex;case 35668:case 35672:return Mx;case 35669:case 35673:return _x;case 5125:return vx;case 36294:return bx;case 36295:return Tx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Cx}}var eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}},th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function gd(s,e){s.seq.push(e),s.map[e.id]=e}function Ix(s,e,t){let n=s.name,i=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),o=Kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){gd(t,c===void 0?new eh(a,s,e):new th(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new nh(a),gd(t,f)),t=f}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ix(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function xd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Lx=37297,Hx=0;function Dx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yd=new rt;function Nx(s){Et._getMatrix(yd,Et.workingColorSpace,s);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(s)){case yr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ed(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dx(s.getShaderSource(e),a)}else return r}function Bx(s,e){let t=Nx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fx={[wc]:"Linear",[Rc]:"Reinhard",[Ac]:"Cineon",[Xr]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};function Ux(s,e){let t=Fx[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new z;function Ox(){Et.getLuminanceCoefficients(xl);let s=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function kx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function to(s){return s!==""}function Md(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _d(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(s){return s.replace(Vx,Wx)}function Wx(s,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(t)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(s){return s.replace(Xx,Yx)}function Yx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var qx={[Wr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Zx(s){return qx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[Fi]:"ENVMAP_MODE_REFRACTION"};function $x(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function jx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[s.combine]||"ENVMAP_BLENDING_NONE"}function Qx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$x(t),f=jx(t),h=Gx(t),p=kx(r),g=i.createProgram(),y,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(to).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(to).join(`
`),m.length>0&&(m+=`
`)):(y=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?dt.tonemapping_pars_fragment:"",t.toneMapping!==ti?Ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),Ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=ih(o),o=Md(o,t),o=_d(o,t),a=ih(a),a=Md(a,t),a=_d(a,t),o=vd(o),a=vd(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=d+y+o,T=d+m+a,E=xd(i,i.VERTEX_SHADER,M),S=xd(i,i.FRAGMENT_SHADER,T);i.attachShader(g,E),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(_){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(g)||"",O=i.getShaderInfoLog(E)||"",U=i.getShaderInfoLog(S)||"",Y=F.trim(),H=O.trim(),Z=U.trim(),V=!0,k=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,S);else{let J=Ed(i,E,"vertex"),Q=Ed(i,S,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+Y+`
`+J+`
`+Q)}else Y!==""?et("WebGLProgram: Program Info Log:",Y):(H===""||Z==="")&&(k=!1);k&&(_.diagnostics={runnable:V,programLog:Y,vertexShader:{log:H,prefix:y},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(E),i.deleteShader(S),x=new qs(i,g),v=zx(i,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Lx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var ey=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(s){return s===Ui||s===jr||s===Qr}function ny(s,e,t,n,i,r){let o=new Mr,a=new sh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,C,_,F,O){let U=_.fog,Y=F.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?_.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,Z),k=h[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let Q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,G=Q!==void 0?Q.length:0,P=0;Y.morphAttributes.position!==void 0&&(P=1),Y.morphAttributes.normal!==void 0&&(P=2),Y.morphAttributes.color!==void 0&&(P=3);let re,q,le,te;if(k){let Oe=si[k];re=Oe.vertexShader,q=Oe.fragmentShader}else{re=x.vertexShader,q=x.fragmentShader;let Oe=a.getVertexShaderStage(x),ut=a.getFragmentShaderStage(x);a.update(x,Oe,ut),le=Oe.id,te=ut.id}let Pe=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),Ce=F.isInstancedMesh===!0,Xe=F.isBatchedMesh===!0,N=!!x.map,D=!!x.matcap,ee=!!V,A=ee&&V.isPMREMTexture===!0,I=!!x.aoMap,$=!!x.lightMap,ie=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,oe=!!x.displacementMap,ue=!!x.emissiveMap,Te=!!x.metalnessMap,Ee=!!x.roughnessMap,Ve=x.anisotropy>0,X=x.clearcoat>0,wt=x.diffuseRoughness>0,st=x.dispersion>0,pt=x.retroreflectivity>0,we=x.iridescence>0,At=x.sheen>0,Ze=x.transmission>0,Qe=Ve&&!!x.anisotropyMap,B=X&&!!x.clearcoatMap,w=X&&!!x.clearcoatNormalMap,ne=X&&!!x.clearcoatRoughnessMap,_e=wt&&!!x.diffuseRoughnessMap,ge=we&&!!x.iridescenceMap,Re=we&&!!x.iridescenceThicknessMap,Le=At&&!!x.sheenColorMap,de=At&&!!x.sheenRoughnessMap,pe=!!x.specularMap,He=!!x.specularColorMap,We=!!x.specularIntensityMap,W=Ze&&!!x.transmissionMap,fe=Ze&&!!x.thicknessMap,ve=!!x.gradientMap,Ie=!!x.alphaMap,Be=x.alphaTest>0,Ue=!!x.alphaHash,nt=!!x.extensions,be=ti;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(be=s.toneMapping);let ht=A?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,$e={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:q,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Xe,batchingColor:Xe&&F._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&F.instanceColor!==null,instancingMorph:Ce&&F.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:N,matcap:D,envMap:ee,envMapMode:ee&&V.mapping,envMapPMREM:A,envMapMaxLod:A?ht.length-1:null,envMapSize:A?ht[0].width:null,aoMap:I,lightMap:$,bumpMap:ie,normalMap:j,displacementMap:oe,emissiveMap:ue,normalMapObjectSpace:j&&x.normalMapType===ku,normalMapTangentSpace:j&&x.normalMapType===fl,packedNormalMap:j&&x.normalMapType===fl&&ty(x.normalMap.format),metalnessMap:Te,roughnessMap:Ee,anisotropy:Ve,anisotropyMap:Qe,clearcoat:X,clearcoatMap:B,clearcoatNormalMap:w,clearcoatRoughnessMap:ne,diffuseRoughness:wt,diffuseRoughnessMap:_e,dispersion:st,retroreflection:pt,iridescence:we,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:At,sheenColorMap:Le,sheenRoughnessMap:de,specularMap:pe,specularColorMap:He,specularIntensityMap:We,transmission:Ze,transmissionMap:W,thicknessMap:fe,gradientMap:ve,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Be,alphaHash:Ue,combine:x.combine,mapUv:N&&p(x.map.channel),aoMapUv:I&&p(x.aoMap.channel),lightMapUv:$&&p(x.lightMap.channel),bumpMapUv:ie&&p(x.bumpMap.channel),normalMapUv:j&&p(x.normalMap.channel),displacementMapUv:oe&&p(x.displacementMap.channel),emissiveMapUv:ue&&p(x.emissiveMap.channel),metalnessMapUv:Te&&p(x.metalnessMap.channel),roughnessMapUv:Ee&&p(x.roughnessMap.channel),anisotropyMapUv:Qe&&p(x.anisotropyMap.channel),clearcoatMapUv:B&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(x.sheenRoughnessMap.channel),specularMapUv:pe&&p(x.specularMap.channel),specularColorMapUv:He&&p(x.specularColorMap.channel),specularIntensityMapUv:We&&p(x.specularIntensityMap.channel),transmissionMapUv:W&&p(x.transmissionMap.channel),thicknessMapUv:fe&&p(x.thicknessMap.channel),alphaMapUv:Ie&&p(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(j||Ve),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(N||Ie),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:P,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:N&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:ue&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===St,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(v,x),d(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function d(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let v=h[x.type],C;if(v){let _=si[v];C=sd.clone(_.uniforms)}else C=x.uniforms;return C}function T(x,v){let C=u.get(v);return C!==void 0?++C.usedTimes:(C=new Qx(s,v,x,i),c.push(C),u.set(v,C)),C}function E(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:b}}function iy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function sy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Td(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,y,m,d){let M=s[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:d},s[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=g,M.materialVariant=o(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=m,M.group=d),e++,M}function l(h,p,g,y,m,d,M){M.reversedDepth===!0&&(m=-m);let T=a(h,p,g,y,m,d);g.transmission>0?n.push(T):g.transparent===!0?i.push(T):t.push(T)}function c(h,p,g,y,m,d){let M=a(h,p,g,y,m,d);g.transmission>0?n.unshift(M):g.transparent===!0?i.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||sy),n.length>1&&n.sort(p||Td),i.length>1&&i.sort(p||Td)}function f(){for(let h=e,p=s.length;h<p;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function ry(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Sd,s.set(n,[o])):i>=r.length?(o=new Sd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function oy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function ay(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ly=0;function cy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hy(s){let e=new oy,t=ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new Mt,o=new Mt;function a(c){let u=0,f=0,h=0,p=0,g=0,y=0,m=0,d=0,M=0,T=0,E=0,S=0,b=0,x=0,v=0,C=0;c.sort(cy);for(let F=0,O=c.length;F<O;F++){let U=c[F],Y=U.color,H=U.intensity,Z=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ui?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=Y.r*H,f+=Y.g*H,h+=Y.b*H;else if(U.isSunLight){let k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,Q=t.get(U);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=V;let G=J.getViewportCount();for(let P=0;P<G;P++)n.sunShadowMatrix[y+P]=J.getMatrix(P),n.sunShadowCascade[y+P]=J._cascadeData[P];y+=G,g++}n.sun[p]=k,p++}else if(U.isDirectionalLight){let k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,Q=t.get(U);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=U.shadow.matrix,S++}n.directional[m]=k,m++}else if(U.isSpotLight){let k=e.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(Y).multiplyScalar(H),k.distance=Z,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,n.spot[M]=k;let J=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,J.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[M]=J.matrix,U.castShadow){let Q=t.get(U);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=V,x++}M++}else if(U.isRectAreaLight){let k=e.get(U);k.color.copy(Y).multiplyScalar(H),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=k,T++}else if(U.isPointLight){let k=e.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){let J=U.shadow,Q=t.get(U);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=V,n.pointShadowMatrix[d]=U.shadow.matrix,b++}n.point[d]=k,d++}else if(U.isHemisphereLight){let k=e.get(U);k.skyColor.copy(U.color).multiplyScalar(H),k.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[E]=k,E++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let _=n.hash;(_.sunLength!==p||_.directionalLength!==m||_.pointLength!==d||_.spotLength!==M||_.rectAreaLength!==T||_.hemiLength!==E||_.numSunShadows!==g||_.numDirectionalShadows!==S||_.numPointShadows!==b||_.numSpotShadows!==x||_.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=d,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,_.sunLength=p,_.directionalLength=m,_.pointLength=d,_.spotLength=M,_.rectAreaLength=T,_.hemiLength=E,_.numSunShadows=g,_.numDirectionalShadows=S,_.numPointShadows=b,_.numSpotShadows=x,_.numSpotMaps=v,n.version=ly++)}function l(c,u){let f=0,h=0,p=0,g=0,y=0,m=0,d=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let E=c[M];if(E.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(d),f++}else if(E.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),h++}else if(E.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(d),g++}else if(E.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(E.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(E.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(d),p++}else if(E.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function wd(s){let e=new hy(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new wd(s),e.set(i,[a])):r>=o.length?(a=new wd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,py=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],my=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Rd=new Mt,eo=new z,jc=new z;function gy(s,e,t){let n=new Ci,i=new Se,r=new Se,o=new Pt,a=new ga,l=new xa,c={},u=t.maxTextureSize,f={[Bi]:cn,[cn]:Bi,[St]:St},h=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:dy,fragmentShader:fy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new L(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let d=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===yu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let C=s.getRenderTarget(),_=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),O=s.state;O.setBlending(ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=d!==this.type;U&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(H=>H.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,H=b.length;Y<H;Y++){let Z=b[Y],V=Z.shadow;if(V===void 0){et("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let k=V.getFrameExtents();i.multiply(k),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/k.x),i.x=r.x*k.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/k.y),i.y=r.y*k.y,V.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vs){if(Z.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new _n(i.x,i.y,{format:Ui,type:On,minFilter:ln,magFilter:ln,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new gi(i.x,i.y,hn),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=Zn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ft,V.map.depthTexture.magFilter=Ft}else Z.isPointLight?(V.map=new no(i.x),V.map.depthTexture=new wr(i.x,Un)):(V.map=new _n(i.x,i.y),V.map.depthTexture=new gi(i.x,i.y,Un)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=Zn,this.type===Wr?(V.map.depthTexture.compareFunction=J?kc:Gc,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ft,V.map.depthTexture.magFilter=Ft);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,v);let G=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let P=0;P<Q;P++){let re=V.getCamera(P);if(Z.isPointLight){let q=V.camera,le=V.matrix,te=Z.distance||q.far;te!==q.far&&(q.far=te,q.updateProjectionMatrix()),eo.setFromMatrixPosition(Z.matrixWorld),q.position.copy(eo),jc.copy(q.position),jc.add(py[P]),q.up.copy(my[P]),q.lookAt(jc),q.updateMatrixWorld(),le.makeTranslation(-eo.x,-eo.y,-eo.z),Rd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Rd,q.coordinateSystem,q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,P),s.clear();else{P===0&&(s.setRenderTarget(V.map),s.clear());let q=V.getViewport(P);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(o)}n=V.getFrustum(P),E(x,v,re,Z,G,this.type)}V.isPointLightShadow!==!0&&this.type===Vs&&M(V,v),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(C,_,F)};function M(b,x){let v=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(i.x,i.y,{format:Ui,type:On}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,v,h,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,v,p,y,null)}function T(b,x,v,C){let _=null,F=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)_=F;else if(_=v.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=_.uuid,U=x.uuid,Y=c[O];Y===void 0&&(Y={},c[O]=Y);let H=Y[U];H===void 0&&(H=_.clone(),Y[U]=H,x.addEventListener("dispose",S)),_=H}if(_.visible=x.visible,_.wireframe=x.wireframe,C===Vs?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:f[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,v.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=s.properties.get(_);O.light=v}return _}function E(b,x,v,C,_,F){if(b.visible===!1)return;if(b.layers.test(_)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Vs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let Y=e.update(b),H=b.material;if(Array.isArray(H)){let Z=Y.groups;for(let V=0,k=Z.length;V<k;V++){let J=Z[V],Q=H[J.materialIndex];if(Q&&Q.visible){let G=T(b,Q,C,F);b.onBeforeShadow(s,b,x,v,Y,G,J),s.renderBufferDirect(v,null,Y,G,b,J),b.onAfterShadow(s,b,x,v,Y,G,J)}}}else if(H.visible){let Z=T(b,H,C,F);b.onBeforeShadow(s,b,x,v,Y,Z,null),s.renderBufferDirect(v,null,Y,Z,b,null),b.onAfterShadow(s,b,x,v,Y,Z,null)}}let U=b.children;for(let Y=0,H=U.length;Y<H;Y++)E(U[Y],x,v,C,_,F)}function S(b){b.target.removeEventListener("dispose",S);for(let v in c){let C=c[v],_=b.target.uuid;_ in C&&(C[_].dispose(),delete C[_])}}}function xy(s,e){function t(){let W=!1,fe=new Pt,ve=null,Ie=new Pt(0,0,0,0);return{setMask:function(Be){ve!==Be&&!W&&(s.colorMask(Be,Be,Be,Be),ve=Be)},setLocked:function(Be){W=Be},setClear:function(Be,Ue,nt,be,ht){ht===!0&&(Be*=be,Ue*=be,nt*=be),fe.set(Be,Ue,nt,be),Ie.equals(fe)===!1&&(s.clearColor(Be,Ue,nt,be),Ie.copy(fe))},reset:function(){W=!1,ve=null,Ie.set(-1,0,0,0)}}}function n(){let W=!1,fe=!1,ve=null,Ie=null,Be=null;return{setReversed:function(Ue){if(fe!==Ue){let nt=e.get("EXT_clip_control");Ue?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),fe=Ue;let be=Be;Be=null,this.setClear(be)}},getReversed:function(){return fe},setTest:function(Ue){Ue?xe(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Ue){ve!==Ue&&!W&&(s.depthMask(Ue),ve=Ue)},setFunc:function(Ue){if(fe&&(Ue=ju[Ue]),Ie!==Ue){switch(Ue){case qo:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case Jo:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Ko:s.depthFunc(s.GEQUAL);break;case jo:s.depthFunc(s.GREATER);break;case Qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ie=Ue}},setLocked:function(Ue){W=Ue},setClear:function(Ue){Be!==Ue&&(Be=Ue,fe&&(Ue=1-Ue),s.clearDepth(Ue))},reset:function(){W=!1,ve=null,Ie=null,Be=null,fe=!1}}}function i(){let W=!1,fe=null,ve=null,Ie=null,Be=null,Ue=null,nt=null,be=null,ht=null;return{setTest:function($e){W||($e?xe(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function($e){fe!==$e&&!W&&(s.stencilMask($e),fe=$e)},setFunc:function($e,Oe,ut){(ve!==$e||Ie!==Oe||Be!==ut)&&(s.stencilFunc($e,Oe,ut),ve=$e,Ie=Oe,Be=ut)},setOp:function($e,Oe,ut){(Ue!==$e||nt!==Oe||be!==ut)&&(s.stencilOp($e,Oe,ut),Ue=$e,nt=Oe,be=ut)},setLocked:function($e){W=$e},setClear:function($e){ht!==$e&&(s.clearStencil($e),ht=$e)},reset:function(){W=!1,fe=null,ve=null,Ie=null,Be=null,Ue=null,nt=null,be=null,ht=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],y=null,m=!1,d=null,M=null,T=null,E=null,S=null,b=null,x=null,v=new Fe(0,0,0),C=0,_=!1,F=null,O=null,U=null,Y=null,H=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,k=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=k>=2);let Q=null,G={},P=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),q=new Pt().fromArray(P),le=new Pt().fromArray(re);function te(W,fe,ve,Ie){let Be=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(W,Ue),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ve;nt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,Ie,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(fe+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return Ue}let Pe={};Pe[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(s.DEPTH_TEST),o.setFunc(vs),j(!1),oe(Mc),xe(s.CULL_FACE),$(ji);function xe(W){u[W]!==!0&&(s.enable(W),u[W]=!0)}function Ce(W){u[W]!==!1&&(s.disable(W),u[W]=!1)}function Xe(W,fe){return W===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===fe&&h[s.READ_FRAMEBUFFER]===fe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,fe),h[s.DRAW_FRAMEBUFFER]=fe,h[s.READ_FRAMEBUFFER]=fe,!0):h[W]===fe?!1:(s.bindFramebuffer(W,fe),h[W]=fe,!0)}function N(W){return W===s.FRAMEBUFFER&&(W=s.DRAW_FRAMEBUFFER),h[W]||null}function D(W,fe){let ve=g,Ie=!1;if(W){ve=p.get(fe),ve===void 0&&(ve=[],p.set(fe,ve));let Be=W.textures;if(ve.length!==Be.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,nt=Be.length;Ue<nt;Ue++)ve[Ue]=s.COLOR_ATTACHMENT0+Ue;ve.length=Be.length,Ie=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Ie=!0);Ie&&s.drawBuffers(ve)}function ee(W){return y!==W?(s.useProgram(W),y=W,!0):!1}let A={[Qi]:s.FUNC_ADD,[Mu]:s.FUNC_SUBTRACT,[_u]:s.FUNC_REVERSE_SUBTRACT};A[vu]=s.MIN,A[bu]=s.MAX;let I={[Tu]:s.ZERO,[Su]:s.ONE,[wu]:s.SRC_COLOR,[bc]:s.SRC_ALPHA,[Lu]:s.SRC_ALPHA_SATURATE,[Pu]:s.DST_COLOR,[Au]:s.DST_ALPHA,[Ru]:s.ONE_MINUS_SRC_COLOR,[Tc]:s.ONE_MINUS_SRC_ALPHA,[Iu]:s.ONE_MINUS_DST_COLOR,[Cu]:s.ONE_MINUS_DST_ALPHA,[Hu]:s.CONSTANT_COLOR,[Du]:s.ONE_MINUS_CONSTANT_COLOR,[Nu]:s.CONSTANT_ALPHA,[Bu]:s.ONE_MINUS_CONSTANT_ALPHA};function $(W,fe,ve,Ie,Be,Ue,nt,be,ht,$e){if(W===ji){m===!0&&(Ce(s.BLEND),m=!1);return}if(m===!1&&(xe(s.BLEND),m=!0),W!==Eu){if(W!==d||$e!==_){if((M!==Qi||S!==Qi)&&(s.blendEquation(s.FUNC_ADD),M=Qi,S=Qi),$e)switch(W){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rt:s.blendFunc(s.ONE,s.ONE);break;case _c:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",W);break}else switch(W){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _c:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",W);break}T=null,E=null,b=null,x=null,v.set(0,0,0),C=0,d=W,_=$e}return}Be=Be||fe,Ue=Ue||ve,nt=nt||Ie,(fe!==M||Be!==S)&&(s.blendEquationSeparate(A[fe],A[Be]),M=fe,S=Be),(ve!==T||Ie!==E||Ue!==b||nt!==x)&&(s.blendFuncSeparate(I[ve],I[Ie],I[Ue],I[nt]),T=ve,E=Ie,b=Ue,x=nt),(be.equals(v)===!1||ht!==C)&&(s.blendColor(be.r,be.g,be.b,ht),v.copy(be),C=ht),d=W,_=!1}function ie(W,fe){W.side===St?Ce(s.CULL_FACE):xe(s.CULL_FACE);let ve=W.side===cn;fe&&(ve=!ve),j(ve),W.blending===Ws&&W.transparent===!1?$(ji):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ie=W.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Te(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(W){F!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),F=W)}function oe(W){W!==gu?(xe(s.CULL_FACE),W!==O&&(W===Mc?s.cullFace(s.BACK):W===xu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),O=W}function ue(W){W!==U&&(V&&s.lineWidth(W),U=W)}function Te(W,fe,ve){W?(xe(s.POLYGON_OFFSET_FILL),(Y!==fe||H!==ve)&&(Y=fe,H=ve,o.getReversed()&&(fe=-fe,ve=-ve),s.polygonOffset(fe,ve))):Ce(s.POLYGON_OFFSET_FILL)}function Ee(W){W?xe(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function Ve(W){W===void 0&&(W=s.TEXTURE0+Z-1),Q!==W&&(s.activeTexture(W),Q=W)}function X(W,fe,ve){ve===void 0&&(Q===null?ve=s.TEXTURE0+Z-1:ve=Q);let Ie=G[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},G[ve]=Ie),(Ie.type!==W||Ie.texture!==fe)&&(Q!==ve&&(s.activeTexture(ve),Q=ve),s.bindTexture(W,fe||Pe[W]),Ie.type=W,Ie.texture=fe)}function wt(){let W=G[Q];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function pt(){try{s.compressedTexImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function we(){try{s.texSubImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function At(){try{s.texSubImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function B(){try{s.texStorage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function w(){try{s.texStorage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function ne(){try{s.texImage2D(...arguments)}catch(W){tt("WebGLState:",W)}}function _e(){try{s.texImage3D(...arguments)}catch(W){tt("WebGLState:",W)}}function ge(W){return f[W]!==void 0?f[W]:s.getParameter(W)}function Re(W,fe){f[W]!==fe&&(s.pixelStorei(W,fe),f[W]=fe)}function Le(W){q.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),q.copy(W))}function de(W){le.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),le.copy(W))}function pe(W,fe){let ve=c.get(fe);ve===void 0&&(ve=new WeakMap,c.set(fe,ve));let Ie=ve.get(W);Ie===void 0&&(Ie=s.getUniformBlockIndex(fe,W.name),s.uniformBlockBinding(fe,Ie,Ie),ve.set(W,Ie))}function He(W,fe,ve){let Be=c.get(fe).get(W);l[Be]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,Be,ve),l[Be]=ve)}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,G={},h={},l={},p=new WeakMap,g=[],y=null,m=!1,d=null,M=null,T=null,E=null,S=null,b=null,x=null,v=new Fe(0,0,0),C=0,_=!1,F=null,O=null,U=null,Y=null,H=null,q.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Ce,bindFramebuffer:Xe,getBoundFramebuffer:N,drawBuffers:D,useProgram:ee,setBlending:$,setMaterial:ie,setFlipSided:j,setCullFace:oe,setLineWidth:ue,setPolygonOffset:Te,setScissorTest:Ee,activeTexture:Ve,bindTexture:X,unbindTexture:wt,compressedTexImage2D:st,compressedTexImage3D:pt,texImage2D:ne,texImage3D:_e,pixelStorei:Re,getParameter:ge,updateUBOMapping:pe,uniformBlockBinding:He,texStorage2D:B,texStorage3D:w,texSubImage2D:we,texSubImage3D:At,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Qe,scissor:Le,viewport:de,reset:We}}function yy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,y=new FinalizationRegistry(B=>g.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(B,w){return m?new OffscreenCanvas(B,w):Ts("canvas")}function M(B,w,ne){let _e=1,ge=Qe(B);if((ge.width>ne||ge.height>ne)&&(_e=ne/Math.max(ge.width,ge.height)),_e<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Re=Math.floor(_e*ge.width),Le=Math.floor(_e*ge.height);h===void 0&&(h=d(Re,Le));let de=w?d(Re,Le):h;return de.width=Re,de.height=Le,de.getContext("2d").drawImage(B,0,0,Re,Le),et("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Re+"x"+Le+")."),de}else return"data"in B&&et("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),B;return B}function T(B){return B.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function E(B){s.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(B,w,ne,_e,ge,Re=!1){if(B!==null){if(s[B]!==void 0)return s[B];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Le;_e&&(Le=e.get("EXT_texture_norm16"),Le||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=w;if(w===s.RED&&(ne===s.FLOAT&&(de=s.R32F),ne===s.HALF_FLOAT&&(de=s.R16F),ne===s.UNSIGNED_BYTE&&(de=s.R8),ne===s.UNSIGNED_SHORT&&Le&&(de=Le.R16_EXT),ne===s.SHORT&&Le&&(de=Le.R16_SNORM_EXT)),w===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.R8UI),ne===s.UNSIGNED_SHORT&&(de=s.R16UI),ne===s.UNSIGNED_INT&&(de=s.R32UI),ne===s.BYTE&&(de=s.R8I),ne===s.SHORT&&(de=s.R16I),ne===s.INT&&(de=s.R32I)),w===s.RG&&(ne===s.FLOAT&&(de=s.RG32F),ne===s.HALF_FLOAT&&(de=s.RG16F),ne===s.UNSIGNED_BYTE&&(de=s.RG8),ne===s.UNSIGNED_SHORT&&Le&&(de=Le.RG16_EXT),ne===s.SHORT&&Le&&(de=Le.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RG8UI),ne===s.UNSIGNED_SHORT&&(de=s.RG16UI),ne===s.UNSIGNED_INT&&(de=s.RG32UI),ne===s.BYTE&&(de=s.RG8I),ne===s.SHORT&&(de=s.RG16I),ne===s.INT&&(de=s.RG32I)),w===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGB16UI),ne===s.UNSIGNED_INT&&(de=s.RGB32UI),ne===s.BYTE&&(de=s.RGB8I),ne===s.SHORT&&(de=s.RGB16I),ne===s.INT&&(de=s.RGB32I)),w===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),ne===s.UNSIGNED_INT&&(de=s.RGBA32UI),ne===s.BYTE&&(de=s.RGBA8I),ne===s.SHORT&&(de=s.RGBA16I),ne===s.INT&&(de=s.RGBA32I)),w===s.RGB&&(ne===s.UNSIGNED_SHORT&&Le&&(de=Le.RGB16_EXT),ne===s.SHORT&&Le&&(de=Le.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),w===s.RGBA){let pe=Re?yr:Et.getTransfer(ge);ne===s.FLOAT&&(de=s.RGBA32F),ne===s.HALF_FLOAT&&(de=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(de=pe===Tt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Le&&(de=Le.RGBA16_EXT),ne===s.SHORT&&Le&&(de=Le.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function x(B,w){let ne;return B?w===null||w===Un||w===ts?ne=s.DEPTH24_STENCIL8:w===hn?ne=s.DEPTH32F_STENCIL8:w===Xs&&(ne=s.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===ts?ne=s.DEPTH_COMPONENT24:w===hn?ne=s.DEPTH_COMPONENT32F:w===Xs&&(ne=s.DEPTH_COMPONENT16),ne}function v(B,w){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ft&&B.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function C(B){let w=new WeakRef(B);n.get(B).__ref=w,g.add(w),y.register(B,w,w)}function _(B){let w=n.get(B).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function F(B){U(B.target)}function O(B){Y(B.target)}function U(B){B.removeEventListener("dispose",F),_(B),Z(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&f.delete(B)}function Y(B){B.removeEventListener("dispose",O),_(B),k(B)}function H(){for(let B of g){let w=B.deref();w!==void 0&&(w.isRenderTarget===!0?Y(w):U(w))}g.clear(),f.clear()}function Z(B){let w=n.get(B);if(w.__webglInit===void 0)return;let ne=B.source,_e=p.get(ne);if(_e){let ge=_e[w.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&V(B),Object.keys(_e).length===0&&p.delete(ne)}n.remove(B)}function V(B){let w=n.get(B);s.deleteTexture(w.__webglTexture);let ne=B.source,_e=p.get(ne);delete _e[w.__cacheKey],o.memory.textures--}function k(B){let w=n.get(B);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ne=B.depthTexture;if(ne&&ne.renderTarget===B&&U(ne),B.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(w.__webglFramebuffer[ge]))for(let Re=0;Re<w.__webglFramebuffer[ge].length;Re++)s.deleteFramebuffer(w.__webglFramebuffer[ge][Re]);else s.deleteFramebuffer(w.__webglFramebuffer[ge]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ge])}else{if(Array.isArray(w.__webglFramebuffer))for(let ge=0;ge<w.__webglFramebuffer.length;ge++)s.deleteFramebuffer(w.__webglFramebuffer[ge]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ge=0;ge<w.__webglColorRenderbuffer.length;ge++)w.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ge]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let _e=B.textures;for(let ge=0,Re=_e.length;ge<Re;ge++){let Le=n.get(_e[ge]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(_e[ge])}n.remove(B)}let J=0;function Q(){J=0}function G(){return J}function P(B){J=B}function re(){let B=J;return B>=i.maxTextures&&et("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,B}function q(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.mipmapsAutoUpdate),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function le(B,w){let ne=n.get(B);if(B.isVideoTexture&&At(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ne.__version!==B.version){let _e=B.image;if(_e===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{$(ne,B,w);return}}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+w)}function te(B,w){let ne=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){$(ne,B,w);return}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+w)}function Pe(B,w){let ne=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){$(ne,B,w);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+w)}function xe(B,w){let ne=n.get(B);if(B.version>0&&ne.__version!==B.version){ie(ne,B,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+w)}let Ce={[Mn]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},Xe={[Ft]:s.NEAREST,[Ca]:s.NEAREST_MIPMAP_NEAREST,[Hc]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Ou]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},N={[Vu]:s.NEVER,[zc]:s.ALWAYS,[Wu]:s.LESS,[Gc]:s.LEQUAL,[Xu]:s.EQUAL,[kc]:s.GEQUAL,[Yu]:s.GREATER,[qu]:s.NOTEQUAL};function D(B,w){let ne=w.magFilter,_e=w.minFilter;if(w.type===hn&&w.format!==Zn&&w.format!==ni&&e.has("OES_texture_float_linear")===!1&&((ne!==Ft||_e!==Ft&&_e!==Ca)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Ft,_e=_e!==Ft&&_e!==ln&&w.mipmaps.length>0?Ca:Ft),s.texParameteri(B,s.TEXTURE_WRAP_S,Ce[w.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,Ce[w.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,Ce[w.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,Xe[ne]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,Xe[_e]),w.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ft||w.minFilter!==Hc&&w.minFilter!==es||w.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ee(B,w){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",F),C(w));let _e=w.source,ge=p.get(_e);ge===void 0&&(ge={},p.set(_e,ge));let Re=q(w);if(Re!==B.__cacheKey){ge[Re]===void 0&&(ge[Re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),ge[Re].usedTimes++;let Le=ge[B.__cacheKey];Le!==void 0&&(ge[B.__cacheKey].usedTimes--,Le.usedTimes===0&&V(w)),B.__cacheKey=Re,B.__webglTexture=ge[Re].texture}return ne}function A(B,w,ne){return Math.floor(Math.floor(B/ne)/w)}function I(B,w,ne,_e){let Re=B.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,ne,_e,w.data);else{Re.sort((We,W)=>We.start-W.start);let Le=0;for(let We=1;We<Re.length;We++){let W=Re[Le],fe=Re[We],ve=W.start+W.count,Ie=A(fe.start,w.width,4),Be=A(W.start,w.width,4);fe.start<=ve+1&&Ie===Be&&A(fe.start+fe.count-1,w.width,4)===Ie?W.count=Math.max(W.count,fe.start+fe.count-W.start):(++Le,Re[Le]=fe)}Re.length=Le+1;let de=t.getParameter(s.UNPACK_ROW_LENGTH),pe=t.getParameter(s.UNPACK_SKIP_PIXELS),He=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let We=0,W=Re.length;We<W;We++){let fe=Re[We],ve=Math.floor(fe.start/4),Ie=Math.ceil(fe.count/4),Be=ve%w.width,Ue=Math.floor(ve/w.width),nt=Ie,be=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,Be,Ue,nt,be,ne,_e,w.data)}B.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,He)}}function $(B,w,ne){let _e=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_e=s.TEXTURE_3D);let ge=ee(B,w),Re=w.source;t.bindTexture(_e,B.__webglTexture,s.TEXTURE0+ne);let Le=n.get(Re);if(Re.version!==Le.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let be=Et.getPrimaries(Et.workingColorSpace),ht=w.colorSpace===Ei?null:Et.getPrimaries(w.colorSpace),$e=w.colorSpace===Ei||be===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let pe=M(w.image,!1,i.maxTextureSize);pe=Ze(w,pe);let He=r.convert(w.format,w.colorSpace),We=r.convert(w.type),W=b(w.internalFormat,He,We,w.normalized,w.colorSpace,w.isVideoTexture);D(_e,w);let fe,ve=w.mipmaps,Ie=w.isVideoTexture!==!0,Be=Le.__version===void 0||ge===!0,Ue=Re.dataReady,nt=v(w,pe);if(w.isDepthTexture)W=x(w.format===ni,w.type),Be&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,W,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,W,pe.width,pe.height,0,He,We,null));else if(w.isDataTexture)if(ve.length>0){Ie&&Be&&t.texStorage2D(s.TEXTURE_2D,nt,W,ve[0].width,ve[0].height);for(let be=0,ht=ve.length;be<ht;be++)fe=ve[be],Ie?Ue&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,fe.width,fe.height,He,We,fe.data):t.texImage2D(s.TEXTURE_2D,be,W,fe.width,fe.height,0,He,We,fe.data);w.generateMipmaps=!1}else Ie?(Be&&t.texStorage2D(s.TEXTURE_2D,nt,W,pe.width,pe.height),Ue&&I(w,pe,He,We)):t.texImage2D(s.TEXTURE_2D,0,W,pe.width,pe.height,0,He,We,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ie&&Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,W,ve[0].width,ve[0].height,pe.depth);for(let be=0,ht=ve.length;be<ht;be++)if(fe=ve[be],w.format!==Gn)if(He!==null)if(Ie){if(Ue)if(w.layerUpdates.size>0){let $e=$c(fe.width,fe.height,w.format,w.type);for(let Oe of w.layerUpdates){let ut=fe.data.subarray(Oe*$e/fe.data.BYTES_PER_ELEMENT,(Oe+1)*$e/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Oe,fe.width,fe.height,1,He,ut)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,fe.width,fe.height,pe.depth,He,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,W,fe.width,fe.height,pe.depth,0,fe.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,fe.width,fe.height,pe.depth,He,We,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,W,fe.width,fe.height,pe.depth,0,He,We,fe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ie&&Be&&t.texStorage2D(s.TEXTURE_2D,nt,W,ve[0].width,ve[0].height);for(let be=0,ht=ve.length;be<ht;be++)fe=ve[be],w.format!==Gn?He!==null?Ie?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,fe.width,fe.height,He,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,be,W,fe.width,fe.height,0,fe.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ue&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,fe.width,fe.height,He,We,fe.data):t.texImage2D(s.TEXTURE_2D,be,W,fe.width,fe.height,0,He,We,fe.data)}else if(w.isDataArrayTexture)if(Ie){if(Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,W,pe.width,pe.height,pe.depth),Ue)if(w.layerUpdates.size>0){let be=$c(pe.width,pe.height,w.format,w.type);for(let ht of w.layerUpdates){let $e=pe.data.subarray(ht*be/pe.data.BYTES_PER_ELEMENT,(ht+1)*be/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,pe.width,pe.height,1,He,We,$e)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,He,We,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,W,pe.width,pe.height,pe.depth,0,He,We,pe.data);else if(w.isData3DTexture)Ie?(Be&&t.texStorage3D(s.TEXTURE_3D,nt,W,pe.width,pe.height,pe.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,He,We,pe.data)):t.texImage3D(s.TEXTURE_3D,0,W,pe.width,pe.height,pe.depth,0,He,We,pe.data);else if(w.isFramebufferTexture){if(Be)if(Ie)t.texStorage2D(s.TEXTURE_2D,nt,W,pe.width,pe.height);else{let be=pe.width,ht=pe.height;for(let $e=0;$e<nt;$e++)t.texImage2D(s.TEXTURE_2D,$e,W,be,ht,0,He,We,null),be>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let be=s.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==be){be.appendChild(pe),f.add(w),be.onpaint=ut=>{let Xt=ut.changedElements;for(let In of f)Xt.includes(In.image)&&(In.needsUpdate=!0)},be.requestPaint();return}let ht;try{ht=be.getElementImageDefaultSize(pe)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;be.requestPaint();return}let $e=Math.ceil(ht.width),Oe=Math.ceil(ht.height);if($e===0||Oe===0)return;(Be||B.__width!==$e||B.__height!==Oe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,$e,Oe,0,s.RGBA,s.UNSIGNED_BYTE,null),B.__width=$e,B.__height=Oe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,pe,{width:$e,height:Oe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Ie&&Be){let be=Qe(ve[0]);t.texStorage2D(s.TEXTURE_2D,nt,W,be.width,be.height)}for(let be=0,ht=ve.length;be<ht;be++)fe=ve[be],Ie?Ue&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,He,We,fe):t.texImage2D(s.TEXTURE_2D,be,W,He,We,fe);w.generateMipmaps=!1}else if(Ie){if(Be){let be=Qe(pe);t.texStorage2D(s.TEXTURE_2D,nt,W,be.width,be.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,He,We,pe)}else t.texImage2D(s.TEXTURE_2D,0,W,He,We,pe);T(w)&&w.mipmapsAutoUpdate===!0&&E(_e),Le.__version=Re.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function ie(B,w,ne){if(w.image.length!==6)return;let _e=ee(B,w),ge=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+ne);let Re=n.get(ge);if(ge.version!==Re.__version||_e===!0){t.activeTexture(s.TEXTURE0+ne);let Le=Et.getPrimaries(Et.workingColorSpace),de=w.colorSpace===Ei?null:Et.getPrimaries(w.colorSpace),pe=w.colorSpace===Ei||Le===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let He=w.isCompressedTexture||w.image[0].isCompressedTexture,We=w.image[0]&&w.image[0].isDataTexture,W=[];for(let Oe=0;Oe<6;Oe++)!He&&!We?W[Oe]=M(w.image[Oe],!0,i.maxCubemapSize):W[Oe]=We?w.image[Oe].image:w.image[Oe],W[Oe]=Ze(w,W[Oe]);let fe=W[0],ve=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),Be=b(w.internalFormat,ve,Ie,w.normalized,w.colorSpace),Ue=w.isVideoTexture!==!0,nt=Re.__version===void 0||_e===!0,be=ge.dataReady,ht=v(w,fe);D(s.TEXTURE_CUBE_MAP,w);let $e;if(w.isDepthTexture){if(Be=x(w.format===ni,w.type),nt)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Be,fe.width,fe.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Be,fe.width,fe.height,0,ve,Ie,null)}else if(He){Ue&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Be,fe.width,fe.height);for(let Oe=0;Oe<6;Oe++){$e=W[Oe].mipmaps;for(let ut=0;ut<$e.length;ut++){let Xt=$e[ut];w.format!==Gn?ve!==null?Ue?be&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut,0,0,Xt.width,Xt.height,ve,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut,Be,Xt.width,Xt.height,0,Xt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut,0,0,Xt.width,Xt.height,ve,Ie,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut,Be,Xt.width,Xt.height,0,ve,Ie,Xt.data)}}}else{if($e=w.mipmaps,Ue&&nt){$e.length>0&&ht++;let Oe=Qe(W[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Be,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(We){Ue?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,W[Oe].width,W[Oe].height,ve,Ie,W[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Be,W[Oe].width,W[Oe].height,0,ve,Ie,W[Oe].data);for(let ut=0;ut<$e.length;ut++){let In=$e[ut].image[Oe].image;Ue?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut+1,0,0,In.width,In.height,ve,Ie,In.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut+1,Be,In.width,In.height,0,ve,Ie,In.data)}}else{Ue?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ve,Ie,W[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Be,ve,Ie,W[Oe]);for(let ut=0;ut<$e.length;ut++){let Xt=$e[ut];Ue?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut+1,0,0,ve,Ie,Xt.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ut+1,Be,ve,Ie,Xt.image[Oe])}}}T(w)&&w.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),Re.__version=ge.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function j(B,w,ne,_e,ge,Re){let Le=r.convert(ne.format,ne.colorSpace),de=r.convert(ne.type),pe=b(ne.internalFormat,Le,de,ne.normalized,ne.colorSpace),He=n.get(w),We=n.get(ne);if(We.__renderTarget=w,!He.__hasExternalTextures){let W=Math.max(1,w.width>>Re),fe=Math.max(1,w.height>>Re);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Re,pe,W,fe,w.depth,0,Le,de,null):t.texImage2D(ge,Re,pe,W,fe,0,Le,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),we(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ge,We.__webglTexture,0,pt(w)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,ge,We.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(B,w,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,B),w.depthBuffer){let _e=w.depthTexture,ge=_e&&_e.isDepthTexture?_e.type:null,Re=x(w.stencilBuffer,ge),Le=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;we(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(w),Re,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(w),Re,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Re,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,B)}else{let _e=w.textures;for(let ge=0;ge<_e.length;ge++){let Re=_e[ge],Le=r.convert(Re.format,Re.colorSpace),de=r.convert(Re.type),pe=b(Re.internalFormat,Le,de,Re.normalized,Re.colorSpace);we(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(w),pe,w.width,w.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(w),pe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(B,w,ne){let _e=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(w.depthTexture);ge.__renderTarget=w;let Re=_e?w.depthTexture.image[0]:w.depthTexture.image;(!ge.__webglTexture||Re.width!==w.width||Re.height!==w.height)&&(Re.width=w.width,Re.height=w.height,w.depthTexture.needsUpdate=!0),_e?xe(w.depthTexture,0):le(w.depthTexture,0);let Le=ge.__webglTexture,de=pt(w),pe=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,He=w.depthTexture.format===ni?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zn)we(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,He,pe,Le,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,He,pe,Le,0);else if(w.depthTexture.format===ni)we(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,He,pe,Le,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,He,pe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(B){let w=n.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let _e=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_e){let ge=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_e.removeEventListener("dispose",ge)};_e.addEventListener("dispose",ge),w.__depthDisposeCallback=ge}w.__boundDepthTexture=_e}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)ue(w.__webglFramebuffer[_e],B,_e);else B.texture.mipmaps.length>0?ue(w.__webglFramebuffer[0],B,0):ue(w.__webglFramebuffer,B,0);else if(ne){w.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[_e]),w.__webglDepthbuffer[_e]===void 0)w.__webglDepthbuffer[_e]=s.createRenderbuffer(),oe(w.__webglDepthbuffer[_e],B,!1);else{let ge=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Re)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),oe(w.__webglDepthbuffer,B,!1);else{let ge=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(B,w,ne){let _e=n.get(B);w!==void 0&&j(_e.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Te(B)}function Ve(B){let w=B.texture,ne=n.get(B),_e=n.get(w);B.addEventListener("dispose",O),C(B);let ge=B.textures,Re=B.isWebGLCubeRenderTarget===!0,Le=ge.length>1;if(Le||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=w.version,o.memory.textures++),Re){ne.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps.length>0){ne.__webglFramebuffer[de]=[];for(let pe=0;pe<w.mipmaps.length;pe++)ne.__webglFramebuffer[de][pe]=s.createFramebuffer()}else ne.__webglFramebuffer[de]=s.createFramebuffer()}else{if(w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)ne.__webglFramebuffer[de]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Le)for(let de=0,pe=ge.length;de<pe;de++){let He=n.get(ge[de]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&we(B)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let de=0;de<ge.length;de++){let pe=ge[de];ne.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[de]);let He=r.convert(pe.format,pe.colorSpace),We=r.convert(pe.type),W=b(pe.internalFormat,He,We,pe.normalized,pe.colorSpace,B.isXRRenderTarget===!0),fe=pt(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,W,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,ne.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(ne.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),D(s.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)j(ne.__webglFramebuffer[de][pe],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else j(ne.__webglFramebuffer[de],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);T(w)?E(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let de=0,pe=ge.length;de<pe;de++){let He=ge[de],We=n.get(He),W=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(W=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(W,We.__webglTexture),D(W,He),j(ne.__webglFramebuffer,B,He,s.COLOR_ATTACHMENT0+de,W,0),T(He)&&E(W)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(de=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,_e.__webglTexture),D(de,w),w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)j(ne.__webglFramebuffer[pe],B,w,s.COLOR_ATTACHMENT0,de,pe);else j(ne.__webglFramebuffer,B,w,s.COLOR_ATTACHMENT0,de,0);T(w)?E(de):w.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&Te(B)}function X(B){let w=B.textures;for(let ne=0,_e=w.length;ne<_e;ne++){let ge=w[ne];if(T(ge)&&ge.mipmapsAutoUpdate===!0){let Re=S(B),Le=n.get(ge).__webglTexture;t.bindTexture(Re,Le),E(Re),t.unbindTexture()}}}let wt=[];function st(B){if(B.samples>0){if(we(B)===!1){let w=B.textures,ne=B.width,_e=B.height,ge=s.COLOR_BUFFER_BIT,Re=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(B),de=w.length>1;if(de)for(let He=0;He<w.length;He++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let He=0;He<w.length;He++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[He]);let We=n.get(w[He]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,ge,s.NEAREST),l===!0&&(wt.length=0,wt.push(s.COLOR_ATTACHMENT0+He),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&wt.push(Re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let He=0;He<w.length;He++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,Le.__webglColorRenderbuffer[He]);let We=n.get(w[He]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let w=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function pt(B){return Math.min(i.maxSamples,B.samples)}function we(B){let w=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(B){let w=o.render.frame;u.get(B)!==w&&(u.set(B,w),B.update())}function Ze(B,w){let ne=B.colorSpace,_e=B.format,ge=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ne!==xr&&ne!==Ei&&(Et.getTransfer(ne)===Tt?(_e!==Gn||ge!==pn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",ne)),w}function Qe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=Q,this.getTextureUnits=G,this.setTextureUnits=P,this.setTexture2D=le,this.setTexture2DArray=te,this.setTexture3D=Pe,this.setTextureCube=xe,this.rebindTextures=Ee,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=j,this.useMultisampledRTT=we,this.dispose=H}function Ey(s,e){function t(n,i=Ei){let r,o=Et.getTransfer(i);if(n===pn)return s.UNSIGNED_BYTE;if(n===Ia)return s.UNSIGNED_SHORT_4_4_4_4;if(n===La)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return s.BYTE;if(n===Nc)return s.SHORT;if(n===Xs)return s.UNSIGNED_SHORT;if(n===Pa)return s.INT;if(n===Un)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===On)return s.HALF_FLOAT;if(n===Uc)return s.ALPHA;if(n===Oc)return s.RGB;if(n===Gn)return s.RGBA;if(n===Zn)return s.DEPTH_COMPONENT;if(n===ni)return s.DEPTH_STENCIL;if(n===Ha)return s.RED;if(n===Da)return s.RED_INTEGER;if(n===Ui)return s.RG;if(n===Na)return s.RG_INTEGER;if(n===Ba)return s.RGBA_INTEGER;if(n===Zr||n===Jr||n===$r||n===Kr)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Ua||n===Oa||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===za||n===Va||n===Wa||n===Xa||n===jr||n===Ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===za)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Qr||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:My,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Jn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new oh,d={},M=t.getContextAttributes(),T=null,E=null,S=[],b=[],x=new Se,v=null,C=null,_=new sn;_.viewport=new Pt;let F=new sn;F.viewport=new Pt;let O=[_,F],U=new Aa,Y=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=S[q];return le===void 0&&(le=new Rs,S[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=S[q];return le===void 0&&(le=new Rs,S[q]=le),le.getGripSpace()},this.getHand=function(q){let le=S[q];return le===void 0&&(le=new Rs,S[q]=le),le.getHandSpace()};function Z(q){let le=b.indexOf(q.inputSource);if(le===-1)return;let te=S[le];te!==void 0&&(te.update(q.inputSource,q.frame,c||o),te.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",k);for(let q=0;q<S.length;q++){let le=b[q];le!==null&&(b[q]=null,S[q].disconnect(le))}Y=null,H=null,m.reset();for(let q in d)delete d[q];if(e.setRenderTarget(T),p=null,h=null,f=null,i=null,E=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,Pe=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=M.stencil?ni:Zn,Pe=M.stencil?ts:Un);let Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ce),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new _n(h.textureWidth,h.textureHeight,{format:Gn,type:pn,depthTexture:new gi(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new _n(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(q){for(let le=0;le<q.removed.length;le++){let te=q.removed[le],Pe=b.indexOf(te);Pe>=0&&(b[Pe]=null,S[Pe].disconnect(te))}for(let le=0;le<q.added.length;le++){let te=q.added[le],Pe=b.indexOf(te);if(Pe===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=b.length){b.push(te),Pe=Ce;break}else if(b[Ce]===null){b[Ce]=te,Pe=Ce;break}if(Pe===-1)break}let xe=S[Pe];xe&&xe.connect(te)}}function J(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let le=q.near,te=q.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(te=m.depthFar)),U.near=F.near=_.near=le,U.far=F.far=_.far=te,(Y!==U.near||H!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),Y=U.near,H=U.far),U.layers.mask=q.layers.mask|6,_.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Pe=q.parent,xe=U.cameras;J(U,Pe);for(let Ce=0;Ce<xe.length;Ce++)J(xe[Ce],Pe);U.projectionMatrix.copy(_.projectionMatrix),U.projectionMatrixInverse.copy(_.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,U,Pe)};function Q(q,le,te){te===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(te.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return d[q]};let G=null;function P(q,le){if(u=le.getViewerPose(c||o),g=le,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let Pe=!1;te.length!==U.cameras.length&&(U.cameras.length=0,Pe=!0);for(let N=0;N<te.length;N++){let D=te[N],ee=null;if(p!==null)ee=p.getViewport(D);else{let I=f.getViewSubImage(h,D);ee=I.viewport,N===0&&(e.setRenderTargetTextures(E,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(E))}let A=O[N];A===void 0&&(A=new sn,A.layers.enable(N),A.viewport=new Pt,O[N]=A),A.matrix.fromArray(D.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(D.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(ee.x,ee.y,ee.width,ee.height),N===0&&(U.matrix.copy(A.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pe===!0&&U.cameras.push(A)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let N=f.getDepthInformation(te[0]);N&&N.isValid&&N.texture&&m.init(N,i.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<te.length;N++){let D=te[N].camera;if(D){let ee=d[D];ee||(ee=new Rr,d[D]=ee);let A=f.getCameraImage(D);ee.sourceTexture=A}}}}for(let te=0;te<S.length;te++){let Pe=b[te],xe=S[te];Pe!==null&&xe!==void 0&&xe.update(Pe,le,c||o)}G&&G(q,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let re=new Ad;re.setAnimationLoop(P),this.setAnimationLoop=function(q){G=q},this.dispose=function(){}}},vy=new Mt,Ud=new rt;Ud.set(-1,0,0,0,1,0,0,0,1);function by(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,qc(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,M,T,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,E)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===cn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===cn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),T=M.envMap,E=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ud),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===cn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ty(s,e,t,n){let i={},r={};function o(M,T){let E=T.program;n.uniformBlockBinding(M,E,i[M.id])}function a(M,T){let E=i[M.id];E===void 0&&(g(M),E=l(M),i[M.id]=E,M.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(M,S);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=s.createBuffer(),E=M.__size,S=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(M){let T=i[M.id],E=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,x=E.length;b<x;b++){let v=E[b];if(Array.isArray(v))for(let C=0,_=v.length;C<_;C++)u(v[C],b,C,S);else u(v,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,T,E,S){if(h(M,T,E,S)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let C=0;C<x.length;C++){let _=x[C],F=y(_,!0);f(_,M.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,M.__data)}}function f(M,T,E){typeof M=="number"||typeof M=="boolean"?T[E]=M:M.isMatrix3?(T[E]=M.elements[0],T[E+1]=M.elements[1],T[E+2]=M.elements[2],T[E+3]=0,T[E+4]=M.elements[3],T[E+5]=M.elements[4],T[E+6]=M.elements[5],T[E+7]=0,T[E+8]=M.elements[6],T[E+9]=M.elements[7],T[E+10]=M.elements[8],T[E+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-E),E):M.toArray(T,E)}function h(M,T,E,S){let b=M.value,x=T+"_"+E;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let v=S[x],C=!1;for(let _=0;_<b.length;_++)p(b[_],v,_)===!0&&(C=!0);return C}return p(b,S,x)}function p(M,T,E){if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:ArrayBuffer.isView(M)?T[E]=M.slice():T[E]=M.clone(),!0;{let S=T[E];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function g(M){let T=M.uniforms,E=0,S=16;for(let x=0,v=T.length;x<v;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let _=0,F=C.length;_<F;_++){let O=C[_],U=Array.isArray(O.value)?O.value:[O.value],Y=Array.isArray(T[x])||Array.isArray(O.value),H=E;for(let V=0,k=U.length;V<k;V++){let J=U[V],Q=y(J,Y),G=E%S,P=G%Q.boundary,re=G+P;E+=P,re!==0&&S-re<Q.storage&&(E+=S-re),V===0&&(H=E),E+=Q.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((E-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let b=E%S;return b>0&&(E+=S-b),M.__size=E,M.__cache={},this}function y(M,T){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let T=M.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function d(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:o,update:a,dispose:d}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function wy(){return ii===null&&(ii=new br(Sy,16,16,Ui,On),ii.name="DFG_LUT",ii.minFilter=ln,ii.magFilter=ln,ii.wrapS=En,ii.wrapT=En,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Ml=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=p,m=new Set([Ba,Na,Da]),d=new Set([pn,Un,Xs,ts,Ia,La]),M=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],v=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,F=!1,O=null,U=null,Y=null,H=null;this._outputColorSpace=Vt;let Z=0,V=0,k=null,J=-1,Q=null,G=new Pt,P=new Pt,re=null,q=new Fe(0),le=0,te=t.width,Pe=t.height,xe=1,Ce=null,Xe=null,N=new Pt(0,0,te,Pe),D=new Pt(0,0,te,Pe),ee=!1,A=new Ci,I=new oa,$=!1,ie=!1,j=new Mt,oe=new z,ue=new Pt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ve(){return k===null?xe:1}let X=n;function wt(R,K){return t.getContext(R,K)}let st,pt,we,At,Ze,Qe,B,w,ne,_e,ge,Re,Le,de,pe,He,We,W,fe,ve,Ie,Be,Ue;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),X===null){let K="webgl2";if(X=wt(K,R),X===null)throw wt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(R){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),tt("WebGLRenderer: "+R.message),R}function nt(){st=new Fg(X),st.init(),Ie=new Ey(X,st),pt=new wg(X,st,e,Ie),we=new xy(X,st),pt.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),U=X.createFramebuffer(),Y=X.createFramebuffer(),H=X.createFramebuffer(),At=new Gg(X),Ze=new iy,Qe=new yy(X,st,we,Ze,pt,Ie,At),B=new Bg(_),w=new Op(X),Be=new Tg(X,w),ne=new Ug(X,w,At,Be),_e=new zg(X,ne,w,Be,At),W=new kg(X,pt,Qe),pe=new Rg(Ze),ge=new ny(_,B,st,pt,Be,pe),Re=new by(_,Ze),Le=new ry,de=new uy(st),We=new bg(_,B,we,_e,g,l),He=new gy(_,_e,pt),Ue=new Ty(X,At,pt,we),fe=new Sg(X,st,At),ve=new Og(X,st,At),At.programs=ge.programs,_.capabilities=pt,_.extensions=st,_.properties=Ze,_.renderLists=Le,_.shadowMap=He,_.state=we,_.info=At}y!==pn&&(C=new Wg(y,t.width,t.height,a,i,r));let be=new ah(_,X);this.xr=be,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(R){R===void 0||R===xe||(xe=R,this.setSize(te,Pe,!1))},this.getSize=function(R){return R.set(te,Pe)},this.setSize=function(R,K,he=!0){if(be.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}te=R,Pe=K,t.width=Math.floor(R*xe),t.height=Math.floor(K*xe),he===!0&&(t.style.width=R+"px",t.style.height=K+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(te*xe,Pe*xe).floor()},this.setDrawingBufferSize=function(R,K,he){te=R,Pe=K,xe=he,t.width=Math.floor(R*he),t.height=Math.floor(K*he),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(y===pn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(N)},this.setViewport=function(R,K,he,se){R.isVector4?N.set(R.x,R.y,R.z,R.w):N.set(R,K,he,se),we.viewport(G.copy(N).multiplyScalar(Ve()).round())},this.getScissor=function(R){return R.copy(D)},this.setScissor=function(R,K,he,se){R.isVector4?D.set(R.x,R.y,R.z,R.w):D.set(R,K,he,se),we.scissor(P.copy(D).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){we.setScissorTest(ee=R)},this.setOpaqueSort=function(R){Ce=R},this.setTransparentSort=function(R){Xe=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,he=!0){let se=0;if(R){let ae=!1;if(k!==null){let De=k.texture.format;ae=m.has(De)}if(ae){let De=k.texture.type,Ye=d.has(De),Ne=We.getClearColor(),ke=We.getClearAlpha(),je=Ne.r,it=Ne.g,yt=Ne.b;Ye?(M[0]=je,M[1]=it,M[2]=yt,M[3]=ke,X.clearBufferuiv(X.COLOR,0,M)):(T[0]=je,T[1]=it,T[2]=yt,T[3]=ke,X.clearBufferiv(X.COLOR,0,T))}else se|=X.COLOR_BUFFER_BIT}K&&(se|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(se|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&X.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),C!==null&&C.dispose(),We.dispose(),Le.dispose(),de.dispose(),Qe.dispose(),Ze.dispose(),B.dispose(),_e.dispose(),ne.dispose(),Be.dispose(),Ue.dispose(),ge.dispose(),be.dispose(),be.removeEventListener("sessionstart",fh),be.removeEventListener("sessionend",ph),Gi.stop()};function ht(R){R.preventDefault(),Wc("WebGLRenderer: Context Lost."),F=!0}function $e(){Wc("WebGLRenderer: Context Restored."),F=!1;let R=At.autoReset,K=He.enabled,he=He.autoUpdate,se=He.needsUpdate,ae=He.type;nt(),At.autoReset=R,He.enabled=K,He.autoUpdate=he,He.needsUpdate=se,He.type=ae}function Oe(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){let K=R.target;K.removeEventListener("dispose",ut),Xt(K)}function Xt(R){In(R),Ze.remove(R)}function In(R){let K=Ze.get(R).programs;K!==void 0&&(K.forEach(function(he){ge.releaseProgram(he)}),(R.isShaderMaterial||R.isNodeMaterial)&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,he,se,ae,De){K===null&&(K=Te);let Ye=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ne=uf(R,K,he,se,ae);we.setMaterial(se,Ye);let ke=he.index,je=1;if(se.wireframe===!0){if(ke=ne.getWireframeAttribute(he),ke===void 0)return;je=2}let it=he.drawRange,yt=he.attributes.position,Je=it.start*je,gt=(it.start+it.count)*je;De!==null&&(Je=Math.max(Je,De.start*je),gt=Math.min(gt,(De.start+De.count)*je)),ke!==null?(Je=Math.max(Je,0),gt=Math.min(gt,ke.count)):yt!=null&&(Je=Math.max(Je,0),gt=Math.min(gt,yt.count));let Gt=gt-Je;if(Gt<0||Gt===1/0)return;Be.setup(ae,se,Ne,he,ke);let Lt,Ct=fe;if(ke!==null&&(Lt=w.get(ke),Ct=ve,Ct.setIndex(Lt)),ae.isMesh)se.wireframe===!0?(we.setLineWidth(se.wireframeLinewidth*Ve()),Ct.setMode(X.LINES)):Ct.setMode(X.TRIANGLES);else if(ae.isLine){let jt=se.linewidth;jt===void 0&&(jt=1),we.setLineWidth(jt*Ve()),ae.isLineSegments?Ct.setMode(X.LINES):ae.isLineLoop?Ct.setMode(X.LINE_LOOP):Ct.setMode(X.LINE_STRIP)}else ae.isPoints?Ct.setMode(X.POINTS):ae.isSprite&&Ct.setMode(X.TRIANGLES);if(ae.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let jt=ae._multiDrawStarts,qe=ae._multiDrawCounts,an=ae._multiDrawCount,vt=ke?w.get(ke).bytesPerElement:1,ki=Ze.get(se).currentProgram.getUniforms();for(let Qt=0;Qt<an;Qt++)ki.setValue(X,"_gl_DrawID",Qt),Ct.render(jt[Qt]/vt,qe[Qt])}else if(ae.isInstancedMesh)Ct.renderInstances(Je,Gt,ae.count);else if(he.isInstancedBufferGeometry){let jt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,qe=Math.min(he.instanceCount,jt);Ct.renderInstances(Je,Gt,qe)}else Ct.render(Je,Gt)};function dh(R,K,he,se){O!==null&&R.isNodeMaterial&&O.setObject(se,R),$===!0&&pe.setState(R,he,!1),R.transparent===!0&&R.side===St&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,ir(R,K,se),R.side=Bi,R.needsUpdate=!0,ir(R,K,se),R.side=St):ir(R,K,se)}this.compile=function(R,K,he=null){he===null&&(he=R),O!==null&&O.renderStart(R,K,he),b=de.get(he),b.init(K),v.push(b),he.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),R!==he&&R.traverseVisible(function(ae){ae.isLight&&ae.layers.test(K.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),ie=this.localClippingEnabled,$=pe.init(this.clippingPlanes,ie),$===!0&&pe.setGlobalState(this.clippingPlanes,K),O!==null&&He.render(b.state.shadowsArray,he,K);let se=new Set;return R.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let De=ae.material;if(De)if(Array.isArray(De))for(let Ye=0;Ye<De.length;Ye++){let Ne=De[Ye];dh(Ne,he,K,ae),se.add(Ne)}else dh(De,he,K,ae),se.add(De)}),b=v.pop(),O!==null&&O.renderEnd(),se},this.compileAsync=function(R,K,he=null){let se=this.compile(R,K,he);return new Promise(ae=>{function De(){if(se.forEach(function(Ye){let ke=Ze.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&se.delete(Ye)}),se.size===0){ae(R);return}setTimeout(De,10)}st.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Il=null;function cf(R){Il&&Il(R)}function fh(){Gi.stop()}function ph(){Gi.start()}let Gi=new Ad;Gi.setAnimationLoop(cf),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(R){Il=R,be.setAnimationLoop(R),R===null?Gi.stop():Gi.start()},be.addEventListener("sessionstart",fh),be.addEventListener("sessionend",ph),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(R,K);let he=be.enabled===!0&&be.isPresenting===!0,se=C!==null&&(k===null||he)&&C.begin(_,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(K),K=be.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,K,k),b=de.get(R,v.length),b.init(K),b.state.textureUnits=Qe.getTextureUnits(),v.push(b),j.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?I.setFromArrayCamera(K):A.setFromProjectionMatrix(j,Rn,K.reversedDepth),ie=this.localClippingEnabled,$=pe.init(this.clippingPlanes,ie),S=Le.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Ye=_.xr.getDepthSensingMesh();Ye!==null&&Ll(Ye,K,-1/0,_.sortObjects)}Ll(R,K,0,_.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),_.sortObjects===!0&&S.sort(Ce,Xe),Ee=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ee&&We.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),$===!0&&pe.beginShadows();let ae=b.state.shadowsArray;if(He.render(ae,R,K),$===!0&&pe.endShadows(),(se&&C.hasRenderPass())===!1){let Ye=S.opaque,Ne=S.transmissive;if(b.setupLights(),K.isArrayCamera){let ke=K.cameras;if(Ne.length>0)for(let je=0,it=ke.length;je<it;je++){let yt=ke[je];gh(Ye,Ne,R,yt)}Ee&&We.render(R);for(let je=0,it=ke.length;je<it;je++){let yt=ke[je];mh(S,R,yt,yt.viewport)}}else Ne.length>0&&gh(Ye,Ne,R,K),Ee&&We.render(R),mh(S,R,K)}k!==null&&V===0&&(Qe.updateMultisampleRenderTarget(k),Qe.updateRenderTargetMipmap(k)),se&&C.end(_),R.isScene===!0&&R.onAfterRender(_,R,K),Be.resetDefaultState(),J=-1,Q=null,v.pop(),v.length>0?(b=v[v.length-1],Qe.setTextureUnits(b.state.textureUnits),$===!0&&pe.setGlobalState(_.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,O!==null&&O.renderEnd()};function Ll(R,K,he,se){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)he=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ye=K.isArrayCamera?I:A;if(!R.frustumCulled||R.intersectsFrustum(Ye)){se&&ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let Ne=_e.update(R),ke=R.material;ke.visible&&S.push(R,Ne,ke,he,ue.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let Ye=K.isArrayCamera?I:A;if(!R.frustumCulled||R.intersectsFrustum(Ye)){let Ne=_e.update(R),ke=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ue.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ue.copy(Ne.boundingSphere.center)),ue.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(ke)){let je=Ne.groups;for(let it=0,yt=je.length;it<yt;it++){let Je=je[it],gt=ke[Je.materialIndex];gt&&gt.visible&&S.push(R,Ne,gt,he,ue.z,Je,K)}}else ke.visible&&S.push(R,Ne,ke,he,ue.z,null,K)}}}let De=R.children;for(let Ye=0,Ne=De.length;Ye<Ne;Ye++)Ll(De[Ye],K,he,se)}function mh(R,K,he,se){let{opaque:ae,transmissive:De,transparent:Ye}=R;b.setupLightsView(he),$===!0&&pe.setGlobalState(_.clippingPlanes,he),se&&we.viewport(G.copy(se)),ae.length>0&&so(ae,K,he),De.length>0&&so(De,K,he),Ye.length>0&&so(Ye,K,he),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function gh(R,K,he,se){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[se.id]===void 0){let Je=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[se.id]=new _n(1,1,{generateMipmaps:!0,type:Je?On:pn,minFilter:es,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let De=b.state.transmissionRenderTarget[se.id],Ye=se.viewport||G;De.setSize(Ye.z*_.transmissionResolutionScale,Ye.w*_.transmissionResolutionScale);let Ne=_.getRenderTarget(),ke=_.getActiveCubeFace(),je=_.getActiveMipmapLevel();_.setRenderTarget(De),_.getClearColor(q),le=_.getClearAlpha(),le<1&&_.setClearColor(16777215,.5),_.clear(),Ee&&We.render(he);let it=_.toneMapping;_.toneMapping=ti;let yt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),b.setupLightsView(se),$===!0&&pe.setGlobalState(_.clippingPlanes,se),so(R,he,se),Qe.updateMultisampleRenderTarget(De),Qe.updateRenderTargetMipmap(De),st.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let gt=0,Gt=K.length;gt<Gt;gt++){let Lt=K[gt],{object:Ct,geometry:jt,material:qe,group:an}=Lt;if(qe.side===St&&Ct.layers.test(se.layers)){let vt=qe.side;qe.side=cn,qe.needsUpdate=!0,xh(Ct,he,se,jt,qe,an),qe.side=vt,qe.needsUpdate=!0,Je=!0}}Je===!0&&(Qe.updateMultisampleRenderTarget(De),Qe.updateRenderTargetMipmap(De))}_.setRenderTarget(Ne,ke,je),_.setClearColor(q,le),yt!==void 0&&(se.viewport=yt),_.toneMapping=it}function so(R,K,he){let se=K.isScene===!0?K.overrideMaterial:null;for(let ae=0,De=R.length;ae<De;ae++){let Ye=R[ae],{object:Ne,geometry:ke,group:je}=Ye,it=Ye.material;it.allowOverride===!0&&se!==null&&(it=se),Ne.layers.test(he.layers)&&xh(Ne,K,he,ke,it,je)}}function xh(R,K,he,se,ae,De){O!==null&&ae.isNodeMaterial&&O.setObject(R,ae),R.onBeforeRender(_,K,he,se,ae,De),R.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ae.onBeforeRender(_,K,he,se,R,De),ae.transparent===!0&&ae.side===St&&ae.forceSinglePass===!1?(ae.side=cn,ae.needsUpdate=!0,_.renderBufferDirect(he,K,se,ae,R,De),ae.side=Bi,ae.needsUpdate=!0,_.renderBufferDirect(he,K,se,ae,R,De),ae.side=St):_.renderBufferDirect(he,K,se,ae,R,De),R.onAfterRender(_,K,he,se,ae,De)}function yh(R){let K=0;for(let he of R)he.texture!==null&&K++;return K}function ir(R,K,he){K.isScene!==!0&&(K=Te);let se=Ze.get(R),ae=b.state.lights,De=b.state.shadowsArray,Ye=ae.state.version,Ne=ge.getParameters(R,ae.state,De,K,he,b.state.lightProbeGridArray),ke=ge.getProgramCacheKey(Ne),je=se.programs;se.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,se.fog=K.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;se.envMap=B.get(R.envMap||se.environment,it),se.envMapRotation=se.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",ut),je=new Map,se.programs=je,se.programVariants=new Map);let yt=je.get(ke);if(yt!==void 0){if(se.currentProgram===yt&&se.lightsStateVersion===Ye)return Mh(R,Ne),yt}else Ne.uniforms=ge.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,he,Ne),R.onBeforeCompile(Ne,_),yt=ge.acquireProgram(Ne,ke),je.set(ke,yt),se.uniforms=Ne.uniforms;let Je=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=pe.uniform),Mh(R,Ne),se.needsLights=ff(R),se.lightsStateVersion=Ye,se.needsLights&&(Je.ambientLightColor.value=ae.state.ambient,Je.sunLights.value=ae.state.sun,Je.sunLightShadows.value=ae.state.sunShadow,Je.directionalLights.value=ae.state.directional,Je.directionalLightShadows.value=ae.state.directionalShadow,Je.spotLights.value=ae.state.spot,Je.spotLightShadows.value=ae.state.spotShadow,Je.rectAreaLights.value=ae.state.rectArea,Je.ltc_1.value=ae.state.rectAreaLTC1,Je.ltc_2.value=ae.state.rectAreaLTC2,Je.pointLights.value=ae.state.point,Je.pointLightShadows.value=ae.state.pointShadow,Je.hemisphereLights.value=ae.state.hemi,Je.sunShadowMatrix.value=ae.state.sunShadowMatrix,Je.sunShadowCascade.value=ae.state.sunShadowCascade,Je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Je.spotLightMatrix.value=ae.state.spotLightMatrix,Je.spotLightMap.value=ae.state.spotLightMap,Je.pointShadowMatrix.value=ae.state.pointShadowMatrix),se.numLightProbeGrids=yh(b.state.lightProbeGridArray),se.currentProgram=yt,se.uniformsList=null,yt}function hf(R,K,he,se,ae){let De=Ze.get(R),Ye=De.currentProgram.id+","+se+","+ae,Ne=De.programVariants.get(Ye);return Ne===void 0?(Ne=ir(R,K,he),De.programVariants.set(Ye,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=se,De.toneMapping=ae),Ne}function Eh(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=qs.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Mh(R,K){let he=Ze.get(R);he.outputColorSpace=K.outputColorSpace,he.batching=K.batching,he.batchingColor=K.batchingColor,he.instancing=K.instancing,he.instancingColor=K.instancingColor,he.instancingMorph=K.instancingMorph,he.skinning=K.skinning,he.morphTargets=K.morphTargets,he.morphNormals=K.morphNormals,he.morphColors=K.morphColors,he.morphTargetsCount=K.morphTargetsCount,he.numClippingPlanes=K.numClippingPlanes,he.numIntersection=K.numClipIntersection,he.vertexAlphas=K.vertexAlphas,he.vertexTangents=K.vertexTangents,he.toneMapping=K.toneMapping}function uf(R,K,he,se,ae){K.isScene!==!0&&(K=Te),Qe.resetTextureUnits();let De=K.fog,Ye=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?K.environment:null,Ne=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Et.workingColorSpace,ke=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,je=B.get(se.envMap||Ye,ke),it=se.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,yt=!!he.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Je=!!he.morphAttributes.position,gt=!!he.morphAttributes.normal,Gt=!!he.morphAttributes.color,Lt=ti;se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Lt=_.toneMapping);let Ct=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,jt=Ct!==void 0?Ct.length:0,qe=Ze.get(se),an=b.state.lights;if($===!0&&(ie===!0||R!==Q)){let Dt=R===Q&&se.id===J;pe.setState(se,R,Dt)}let vt=!1,ki=!1;se.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==an.state.version||ae.isBatchedMesh&&qe.batching===!1||!ae.isBatchedMesh&&qe.batching===!0||ae.isBatchedMesh&&qe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&qe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&qe.instancing===!1||!ae.isInstancedMesh&&qe.instancing===!0||ae.isSkinnedMesh&&qe.skinning===!1||!ae.isSkinnedMesh&&qe.skinning===!0||ae.isInstancedMesh&&qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&qe.instancingMorph===!1&&ae.morphTexture!==null||qe.envMap!==je||se.fog===!0&&qe.fog!==De||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==pe.numPlanes||qe.numIntersection!==pe.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==yt||qe.morphTargets!==Je||qe.morphNormals!==gt||qe.morphColors!==Gt||qe.morphTargetsCount!==jt||qe.numLightProbeGrids!==yh(b.state.lightProbeGridArray)?vt=!0:(qe.outputColorSpace!==Ne||qe.toneMapping!==Lt)&&(ki=!0):(vt=!0,qe.__version=se.version);let Qt=qe.currentProgram;(vt===!0||ki===!0)&&(Qt=ki===!0?hf(se,K,ae,Ne,Lt):ir(se,K,ae),O&&se.isNodeMaterial&&O.onUpdateProgram(se,Qt,qe));let ro=!1,_i=!1,zi=!1,_t=Qt.getUniforms(),$t=qe.uniforms;if(we.useProgram(Qt.program)&&(ro=!0,_i=!0,zi=!0),se.id!==J&&(J=se.id,_i=!0),ro||Q!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_t.setValue(X,"projectionMatrix",R.projectionMatrix),_t.setValue(X,"viewMatrix",R.matrixWorldInverse);let qt=_t.map.cameraPosition;qt!==void 0&&qt.setValue(X,oe.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&_t.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&_t.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,_i=!0,zi=!0)}if(qe.needsLights&&(an.state.sunShadowMap.length>0&&_t.setValue(X,"sunShadowMap",an.state.sunShadowMap,Qe),an.state.directionalShadowMap.length>0&&_t.setValue(X,"directionalShadowMap",an.state.directionalShadowMap,Qe),an.state.spotShadowMap.length>0&&_t.setValue(X,"spotShadowMap",an.state.spotShadowMap,Qe),an.state.pointShadowMap.length>0&&_t.setValue(X,"pointShadowMap",an.state.pointShadowMap,Qe)),ae.isSkinnedMesh){_t.setOptional(X,ae,"bindMatrix"),_t.setOptional(X,ae,"bindMatrixInverse");let Dt=ae.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(X,"boneTexture",Dt.boneTexture,Qe))}ae.isBatchedMesh&&(_t.setOptional(X,ae,"batchingTexture"),_t.setValue(X,"batchingTexture",ae._matricesTexture,Qe),_t.setOptional(X,ae,"batchingIdTexture"),_t.setValue(X,"batchingIdTexture",ae._indirectTexture,Qe),_t.setOptional(X,ae,"batchingColorTexture"),ae._colorsTexture!==null&&_t.setValue(X,"batchingColorTexture",ae._colorsTexture,Qe));let Ln=he.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&W.update(ae,he,Qt),(_i||qe.receiveShadow!==ae.receiveShadow)&&(qe.receiveShadow=ae.receiveShadow,_t.setValue(X,"receiveShadow",ae.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&K.environment!==null&&($t.envMapIntensity.value=K.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=wy()),_i){if(_t.setValue(X,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&df($t,zi),De&&se.fog===!0&&Re.refreshFogUniforms($t,De),Re.refreshMaterialUniforms($t,se,xe,Pe,b.state.transmissionRenderTarget[R.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Dt=E,qt=0;for(let Wn of b.state.lightProbeGridArray)Wn.texture!==null&&(Dt.textures[qt]=Wn.texture,Dt.min[qt]=Wn.boundingBox.min,Dt.max[qt]=Wn.boundingBox.max,Dt.resolution[qt]=Wn.resolution,Dt.intensity[qt]=Wn.intensity,qt++);for(let Wn in Dt)Dt[Wn].length=qt;$t.probesSH.value=Dt.textures,$t.probesMin.value=Dt.min,$t.probesMax.value=Dt.max,$t.probesResolution.value=Dt.resolution,$t.probesIntensity.value=Dt.intensity}qs.upload(X,Eh(qe),$t,Qe)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(qs.upload(X,Eh(qe),$t,Qe),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&_t.setValue(X,"center",ae.center),_t.setValue(X,"modelViewMatrix",ae.modelViewMatrix),_t.setValue(X,"normalMatrix",ae.normalMatrix),_t.setValue(X,"modelMatrix",ae.matrixWorld),se.uniformsGroups!==void 0){let Dt=se.uniformsGroups;for(let qt=0,Wn=Dt.length;qt<Wn;qt++){let vh=Dt[qt];Ue.update(vh,Qt),Ue.bind(vh,Qt)}}return Qt}function df(R,K){R.ambientLightColor.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function ff(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,K,he){let se=Ze.get(R);se.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=K,Ze.get(R.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:he,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let he=Ze.get(R);he.__webglFramebuffer=K,he.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,he=0){k=R,Z=K,V=he;let se=null,ae=!1,De=!1;if(R){let Ne=Ze.get(R);if(Ne.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(X.FRAMEBUFFER,Ne.__webglFramebuffer),G.copy(R.viewport),P.copy(R.scissor),re=R.scissorTest,we.viewport(G),we.scissor(P),we.setScissorTest(re),J=-1;return}else if(Ne.__webglFramebuffer===void 0)Qe.setupRenderTarget(R);else if(Ne.__hasExternalTextures)Qe.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(Ne.__boundDepthTexture!==it){if(it!==null&&Ze.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(R)}}let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let je=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[K])?se=je[K][he]:se=je[K],ae=!0):R.samples>0&&Qe.useMultisampledRTT(R)===!1?se=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?se=je[he]:se=je,G.copy(R.viewport),P.copy(R.scissor),re=R.scissorTest}else G.copy(N).multiplyScalar(xe).round(),P.copy(D).multiplyScalar(xe).round(),re=ee;if(he!==0&&(se=U),we.bindFramebuffer(X.FRAMEBUFFER,se)&&we.drawBuffers(R,se),we.viewport(G),we.scissor(P),we.setScissorTest(re),ae){let Ne=Ze.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ne.__webglTexture,he)}else if(De){let Ne=K;for(let ke=0;ke<R.textures.length;ke++){let je=Ze.get(R.textures[ke]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ke,je.__webglTexture,he,Ne)}}else if(R!==null&&he!==0){let Ne=Ze.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ne.__webglTexture,he)}J=-1};function _h(R){let K=Ze.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=pt.textureFormatReadable(R.format),K.__typeReadable=pt.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,he,se,ae,De,Ye,Ne=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye]),Array.isArray(ke)&&(ke=ke[0]),ke){let je=we.getBoundFramebuffer(X.READ_FRAMEBUFFER);we.bindFramebuffer(X.READ_FRAMEBUFFER,ke);try{let it=R.textures[Ne],yt=it.format,Je=it.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ne);let gt=_h(it);if(gt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-se&&he>=0&&he<=R.height-ae&&X.readPixels(K,he,se,ae,Ie.convert(yt),Ie.convert(Je),De)}finally{we.bindFramebuffer(X.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,K,he,se,ae,De,Ye,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye]),Array.isArray(ke)&&(ke=ke[0]),ke)if(K>=0&&K<=R.width-se&&he>=0&&he<=R.height-ae){let je=we.getBoundFramebuffer(X.READ_FRAMEBUFFER);we.bindFramebuffer(X.READ_FRAMEBUFFER,ke);let it=R.textures[Ne],yt=it.format,Je=it.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ne);let gt=_h(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Gt),X.bufferData(X.PIXEL_PACK_BUFFER,De.byteLength,X.STREAM_READ),X.readPixels(K,he,se,ae,Ie.convert(yt),Ie.convert(Je),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(X.READ_FRAMEBUFFER,je);let Lt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ku(X,Lt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Gt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,De),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Gt),X.deleteSync(Lt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,he=0){let se=Math.pow(2,-he),ae=Math.floor(R.image.width*se),De=Math.floor(R.image.height*se),Ye=K!==null?K.x:0,Ne=K!==null?K.y:0;Qe.setTexture2D(R,0),we.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,he,0,0,Ye,Ne,ae,De),we.unbindTexture()},this.copyTextureToTexture=function(R,K,he=null,se=null,ae=0,De=0){let Ye,Ne,ke,je,it,yt,Je,gt,Gt,Lt=R.isCompressedTexture?R.mipmaps[De]:R.image;if(he!==null)Ye=he.max.x-he.min.x,Ne=he.max.y-he.min.y,ke=he.isBox3?he.max.z-he.min.z:1,je=he.min.x,it=he.min.y,yt=he.isBox3?he.min.z:0;else{let _t=Math.pow(2,-ae);Ye=Math.floor(R.width*_t),Ne=Math.floor(R.height*_t),R.isDataArrayTexture?ke=Lt.depth:R.isData3DTexture?ke=Math.floor(Lt.depth*_t):ke=1,je=0,it=0,yt=0}se!==null?(Je=se.x,gt=se.y,Gt=se.z):(Je=0,gt=0,Gt=0);let Ct=Ie.convert(K.format),jt=Ie.convert(K.type),qe;K.isData3DTexture?(Qe.setTexture3D(K,0),qe=X.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Qe.setTexture2DArray(K,0),qe=X.TEXTURE_2D_ARRAY):(Qe.setTexture2D(K,0),qe=X.TEXTURE_2D),we.activeTexture(X.TEXTURE0),we.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,K.flipY),we.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),we.pixelStorei(X.UNPACK_ALIGNMENT,K.unpackAlignment);let an=we.getParameter(X.UNPACK_ROW_LENGTH),vt=we.getParameter(X.UNPACK_IMAGE_HEIGHT),ki=we.getParameter(X.UNPACK_SKIP_PIXELS),Qt=we.getParameter(X.UNPACK_SKIP_ROWS),ro=we.getParameter(X.UNPACK_SKIP_IMAGES);we.pixelStorei(X.UNPACK_ROW_LENGTH,Lt.width),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Lt.height),we.pixelStorei(X.UNPACK_SKIP_PIXELS,je),we.pixelStorei(X.UNPACK_SKIP_ROWS,it),we.pixelStorei(X.UNPACK_SKIP_IMAGES,yt);let _i=R.isDataArrayTexture||R.isData3DTexture,zi=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let _t=Ze.get(R),$t=Ze.get(K),Ln=Ze.get(_t.__renderTarget),Dt=Ze.get($t.__renderTarget);we.bindFramebuffer(X.READ_FRAMEBUFFER,Ln.__webglFramebuffer),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let qt=0;qt<ke;qt++)_i&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,ae,yt+qt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(K).__webglTexture,De,Gt+qt)),X.blitFramebuffer(je,it,je+Ye,it+Ne,Je,gt,Je+Ye,gt+Ne,X.DEPTH_BUFFER_BIT,X.NEAREST);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ae!==0||R.isRenderTargetTexture||Ze.has(R)){let _t=Ze.get(R),$t=Ze.get(K);we.bindFramebuffer(X.READ_FRAMEBUFFER,Y),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,H);for(let Ln=0;Ln<ke;Ln++)_i?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,_t.__webglTexture,ae,yt+Ln):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_t.__webglTexture,ae),zi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$t.__webglTexture,De,Gt+Ln):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,$t.__webglTexture,De),ae!==0?X.blitFramebuffer(je,it,je+Ye,it+Ne,Je,gt,Je+Ye,gt+Ne,X.COLOR_BUFFER_BIT,X.NEAREST):zi?X.copyTexSubImage3D(qe,De,Je,gt,Gt+Ln,je,it,Ye,Ne):X.copyTexSubImage2D(qe,De,Je,gt,je,it,Ye,Ne);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else zi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(qe,De,Je,gt,Gt,Ye,Ne,ke,Ct,jt,Lt.data):K.isCompressedArrayTexture?X.compressedTexSubImage3D(qe,De,Je,gt,Gt,Lt.width,Lt.height,ke,Ct,Lt.data):X.texSubImage3D(qe,De,Je,gt,Gt,Ye,Ne,ke,Ct,jt,Lt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,De,Je,gt,Ye,Ne,Ct,jt,Lt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,De,Je,gt,Lt.width,Lt.height,Ct,Lt.data):X.texSubImage2D(X.TEXTURE_2D,De,Je,gt,Ye,Ne,Ct,jt,Lt);we.pixelStorei(X.UNPACK_ROW_LENGTH,an),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,vt),we.pixelStorei(X.UNPACK_SKIP_PIXELS,ki),we.pixelStorei(X.UNPACK_SKIP_ROWS,Qt),we.pixelStorei(X.UNPACK_SKIP_IMAGES,ro),De===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&X.generateMipmap(qe),we.unbindTexture()},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&Qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Qe.setTextureCube(R,0):R.isData3DTexture?Qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Qe.setTexture2DArray(R,0):Qe.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){Z=0,V=0,k=null,we.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function Pn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){let f=s[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,f=[];for(let h=0;h<s.length;++h){let p=s[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=s[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Od(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);let g=Od(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Od(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?hn:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){let y=u.getComponent(h,g);a.setComponent(h+f,g,y)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var Ry=new Float64Array(1),E1=new Int32Array(Ry.buffer);var Jd=.05,Ks=s=>(s-420*.5)*Jd,js=s=>(s-2500*.5)*Jd,un={x:197,y:2112},$d=30,ch=1.45,Kd=8,is=[{name:"HADES",x:197,y:2300},{name:"POSEIDON",x:197,y:2185},{name:"HOT GATES",x:197,y:1690},{name:"APOLLO",x:197,y:1372},{name:"ARTEMIS",x:197,y:1190},{name:"HERCULES",x:197,y:872},{name:"TROY",x:197,y:700},{name:"ITHACA",x:262,y:652},{name:"OLYMPUS",x:150,y:196}],bl={x:80,y:716},Tl={x:322,y:712},Gd={x:300,y:500},kd={x:62,y:1198};function er(s,e,t,n=!0){let i=document.createElement("canvas");i.width=s,i.height=e;let r=i.getContext("2d");t(r,s,e);let o=new mi(i);return o.colorSpace=Vt,n&&(o.wrapS=Mn,o.wrapT=Mn),o}function jd(s){let e=s;return()=>(e=e*16807%2147483647,e/2147483647)}var zd=new z,Vd=new dn,Wd=new vn,Xd=new z,Yd=new Mt;function ye(s,e,t,n,i=0,r=0,o=0,a=1,l=1,c=1){let u=s.index?s.toNonIndexed():s;return zd.set(e,t,n),Wd.set(i,r,o),Vd.setFromEuler(Wd),Xd.set(a,l,c),Yd.compose(zd,Vd,Xd),u.applyMatrix4(Yd),u}function qd(s,e,t=9){return er(128,128,(n,i,r)=>{n.fillStyle=s,n.fillRect(0,0,i,r);let o=jd(7);for(let a=0;a<160;a++)n.fillStyle=`rgba(60,35,15,${.05+o()*.12})`,n.fillRect(o()*i,o()*r,6+o()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let a=1;a<t;a++){let l=r/t*a;n.beginPath(),n.moveTo(0,l),n.lineTo(i,l+(o()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let a=1;a<t;a++)for(let l=0;l<4;l++)n.beginPath(),n.arc(12+l*34,r/t*a+r/t/2,1.6,0,Math.PI*2),n.fill()})}function Zd(){return er(128,128,(s,e,t)=>{s.fillStyle="#b9ad95",s.fillRect(0,0,e,t);let n=jd(11),i=6,r=t/i;for(let o=0;o<i;o++){let a=o%2*16;for(let l=-1;l<5;l++){let c=l*32+a,u=.82+n()*.3;s.fillStyle=`rgb(${Math.floor(185*u)},${Math.floor(173*u)},${Math.floor(149*u)})`,s.fillRect(c+1.5,o*r+1.5,29,r-3)}}})}function Ay(){return er(128,128,(s,e,t)=>{s.fillStyle="#f3ecdc",s.fillRect(0,0,e,t),s.fillStyle="#a8202a";for(let n=0;n<4;n++)s.fillRect(0,10+n*32,e,13);s.strokeStyle="rgba(90,70,40,0.35)",s.lineWidth=1;for(let n=0;n<8;n++)s.beginPath(),s.moveTo(n*16,0),s.lineTo(n*16,t),s.stroke()},!1)}function Cy(){return er(64,64,(s,e,t)=>{s.fillStyle="#1f7a45",s.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=i*8+n%2*4,o=n*8;s.fillStyle=(i+n)%3===0?"#123d24":"#2f9a58",s.beginPath(),s.arc(r+4,o+4,3.4,0,Math.PI),s.fill()}})}function Py(){return er(64,64,(s,e,t)=>{let n=s.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,e,t)},!1)}function Iy(){return er(64,64,(s,e,t)=>{let n=s.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,e,t)},!1)}var Sl=class{scene;mats={};glowTex;foamTex;horseRoot=new ze;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new ze;shipBob=new ze;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=Py(),this.foamTex=Iy();let t=qd("#8a5a2e","rgba(45,25,10,0.7)"),n=qd("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new ce({map:t,color:16777215,roughness:.78}),woodDark:new ce({map:n,roughness:.82}),woodLight:new ce({map:t,color:14268810,roughness:.72}),stone:new ce({map:Zd(),roughness:.9}),stoneDark:new ce({map:Zd(),color:10129534,roughness:.92}),marble:new ce({color:15657178,roughness:.42}),bronze:new ce({color:12158268,roughness:.32,metalness:.9}),gold:new ce({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new ce({color:13209962,roughness:.7}),skinDark:new ce({color:11565650,roughness:.7}),crimson:new ce({color:10688027,roughness:.8,side:St}),darkCloak:new ce({color:2301994,roughness:.85,side:St}),black:new ce({color:1315350,roughness:.6}),iron:new ce({color:7170662,roughness:.45,metalness:.7}),lion:new ce({color:14065738,roughness:.85}),lionDark:new ce({color:10119718,roughness:.9}),olive:new ce({color:8018482,roughness:.8}),leaf:new ce({color:6257978,roughness:.9,flatShading:!0}),cypress:new ce({color:3101235,roughness:.9,flatShading:!0}),terra:new ce({color:11883823,roughness:.8}),rock:new ce({color:11049080,roughness:.95,flatShading:!0}),sea:new ce({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new ce({map:Ay(),roughness:.9,side:St}),hydra:new ce({map:Cy(),color:16777215,roughness:.55}),hydraBelly:new ce({color:1711386,roughness:.6}),hydraEye:new ce({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new ce({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,i,r,o){let a=new L(e,t);return a.position.set(n,i,r),o.add(a),a}merged(e,t,n){let i=Pn(e,!1),r=new L(i,t);return n.add(r),r}warrior(e,t){let n=this.mats,i=new ze,r=[];r.push(ye(new me(.035,.03,.34,5),-.06,.17,0)),r.push(ye(new me(.035,.03,.34,5),.06,.17,0)),r.push(ye(new me(.1,.085,.3,7),0,.5,0)),r.push(ye(new Me(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(ye(new me(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,i);let o=[];o.push(ye(new me(.1,.13,.12,7),0,.33,0)),o.push(ye(new It(.24,.55),0,.42,-.1,.1,0,0)),this.merged(o,t.cloak,i);let a=[];a.push(ye(new Me(.07,7,5),0,.76,.005)),this.merged(a,n.skin,i);let l=[];l.push(ye(new Me(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),l.push(ye(new me(.08,.076,.1,8,1,!0),0,.745,.004)),l.push(ye(new Ae(.018,.07,.02),0,.745,.075)),this.merged(l,t.armor,i);let c=[];c.push(ye(new Ae(.03,.09,.2),0,.9,-.01)),c.push(ye(new Ae(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(c,t.crest,i),t.crest2&&this.merged([ye(new Ae(.034,.025,.2),0,.95,-.01)],t.crest2,i);let u=new ze;return u.position.set(.13,.63,0),this.merged([ye(new me(.028,.026,.26,5),0,-.12,0),ye(new Me(.032,6,4),0,-.26,0)],n.skin,u),i.add(u),i.scale.setScalar(t.scale??1),e.add(i),{g:i,arm:u}}shield(e,t,n,i,r,o){let a=this.mesh(new me(n,n,.025,14),t,i,r,o,e);a.rotation.x=Math.PI/2;let l=this.mesh(new Me(n*.22,6,4),this.mats.gold,i,r,o+.02,e);return l.scale.z=.6,a}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(Ks(bl.x),0,js(bl.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],i=[];n.push(ye(new Ae(1.9,.1,.78),-.05,.3,0));for(let[f,h]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){i.push(ye(new me(.2,.2,.06,12),f,.2,h,Math.PI/2,0,0)),i.push(ye(new me(.045,.045,.09,6),f,.2,h,Math.PI/2,0,0));for(let p=0;p<3;p++)i.push(ye(new Ae(.36,.025,.065),f,.2,h,0,0,p*Math.PI/3))}i.push(ye(new me(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(ye(new me(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(ye(new Me(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(ye(new Me(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[f,h]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(ye(new Ae(.13,.62,.12),f,.64,h)),i.push(ye(new Ae(.16,.06,.15),f,.37,h));n.push(ye(new Ae(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(ye(new Ae(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(ye(new Ae(.2,.22,.24),1.2,1.8,0)),n.push(ye(new ot(.05,.18,4),.8,2.06,.08)),n.push(ye(new ot(.05,.18,4),.8,2.06,-.08)),i.push(ye(new Ae(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(i,e.woodDark,t);let r=[];for(let f=0;f<6;f++)r.push(ye(new Ae(.07,.16,.1),.5+f*.065,1.32+f*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let o=[];o.push(ye(new Me(.03,6,4),1.02,1.9,.135)),o.push(ye(new Me(.03,6,4),1.02,1.9,-.135)),o.push(ye(new at(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),o.push(ye(new at(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(o,e.bronze,t);let a=new ze;a.position.set(-.1,.74,.12);for(let f=0;f<3;f++){let h=this.warrior(a,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});h.g.position.set(-.26+f*.26,0,0),this.merged([ye(new me(.012,.012,1,4),.1,.45,.06,.25,0,0),ye(new ot(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,h.g)}let l=this.mesh(new Ae(.86,.5,.04),e.black,-.1,1,.2,t);t.add(a),a.visible=!1,this.horseSoldiers=a;let c=new ze;c.position.set(-.1,1.24,.285);let u=this.mesh(new Ae(.86,.46,.035),e.woodLight,0,-.23,0,c);this.mesh(new Ae(.8,.03,.04),e.iron,0,-.23,.005,c),t.add(c),this.horseDoor=c}buildTroyDuel(){let e=this.mats,t=new ze;t.name="v12-troy",t.position.set(Ks(Tl.x),0,js(Tl.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],i=.42;n.push(ye(new Ae(.34,1.05,4.6),i,.52,0));for(let h=0;h<9;h++){let p=-2.1+h*.52;Math.abs(p)<.3||n.push(ye(new Ae(.36,.22,.26),i,1.15,p))}n.push(ye(new Ae(.5,1.55,.5),i-.02,.78,-.62)),n.push(ye(new Ae(.5,1.55,.5),i-.02,.78,.62));for(let h of[-.62,.62])for(let p of[-.16,.16])n.push(ye(new Ae(.52,.18,.14),i-.02,1.64,h+p));this.merged(n,e.stone,t),this.mesh(new Ae(.06,.95,.7),e.black,i-.18,.47,0,t);let r=[];r.push(ye(new Ae(.05,.72,.3),i-.2,.36,-.17)),r.push(ye(new Ae(.05,.72,.3),i-.2,.36,.17)),this.merged(r,e.woodDark,t);let o=[];for(let h of[.2,.52])o.push(ye(new Ae(.055,.04,.66),i-.2,h,0));this.merged(o,e.bronze,t);let a=this.mesh(new at(.35,.06,5,10,Math.PI),e.stoneDark,i-.19,.72,0,t);a.rotation.y=Math.PI/2;let l=this.mesh(new fn(1.25,16),e.stoneDark,-.55,.012,0,t);l.rotation.x=-Math.PI/2,l.scale.set(.8,1.2,1);let c=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});c.g.position.set(-.5,0,-.62),c.g.rotation.y=0,this.shield(c.g,e.gold,.24,-.17,.5,.12),this.merged([ye(new me(.014,.014,1.5,4),0,-.1,0,.35,0,0),ye(new ot(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,c.arm),this.achilles=c.g,this.achArm=c.arm;let u=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});u.g.position.set(-.5,0,.62),u.g.rotation.y=Math.PI,this.shield(u.g,e.bronze,.24,-.17,.5,.12);let f=[];f.push(ye(new Ae(.035,.5,.012),0,-.5,.02,0,0,0)),f.push(ye(new Ae(.035,.22,.012),.03,-.82,.02,0,0,-.45)),f.push(ye(new Ae(.12,.025,.03),0,-.27,.02)),this.merged(f,e.iron,u.arm),this.hector=u.g,this.hecArm=u.arm;for(let h=0;h<7;h++){let p=new xt({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:Rt}),g=new L(new It(.16,.16),p);g.position.set(-.5,.75,0),g.visible=!1,t.add(g),this.duelSparks.push(g),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new ze;t.name="v12-ithaca",t.position.set(Ks(Gd.x),0,js(Gd.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new fn(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let i=[];i.push(ye(new me(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),i.push(ye(new bn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),i.push(ye(new bn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),i.push(ye(new me(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(i,e.rock,t);let r=0,o=-.12,a=[];a.push(ye(new Ae(.86,.08,.6),r,.57,o)),a.push(ye(new Ae(.76,.06,.52),r,.64,o));for(let m=0;m<4;m++)a.push(ye(new me(.04,.045,.5,7),r-.3+m*.2,.92,o+.2));for(let m=0;m<4;m++)a.push(ye(new me(.04,.045,.5,7),r-.3+m*.2,.92,o-.2));a.push(ye(new Ae(.84,.08,.58),r,1.21,o)),a.push(ye(new Ae(.5,.46,.36),r,.9,o-.02)),this.merged(a,e.marble,t);let l=[];l.push(ye(new me(0,.5,.26,4,1),r,1.38,o,0,Math.PI/4,0,1.25,1,.9)),this.merged(l,e.terra,t),this.mesh(new Ae(.12,.26,.02),e.woodDark,r,.8,o+.17,t);let c=[],u=[],f=[],h=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[m,d]of h)c.push(ye(new me(.025,.035,.26,5),m,.62,d)),u.push(ye(new Ki(.15,0),m,.82,d,0,0,0,1.1,.8,1));for(let[m,d]of[[.46,-.4],[.3,.55]])f.push(ye(new ot(.09,.62,6),m,.8,d));this.merged(c,e.olive,t),this.merged(u,e.leaf,t),this.merged(f,e.cypress,t);let p=-.12,g=.52;this.merged([ye(new me(.05,.08,.36,6),p,.66,g),ye(new me(.13,.07,.1,8),p,.88,g)],e.bronze,t),this.beaconMat=new ce({color:16757051,emissive:16742928,emissiveIntensity:2.4});let y=this.mesh(new ot(.09,.28,6),this.beaconMat,p,1.05,g,t);this.beaconGlowMat=new xt({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:Rt}),this.mesh(new It(.7,.7),this.beaconGlowMat,p,1.06,g+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(Ks(un.x),0,js(un.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let i=[];i.push(ye(new Me(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),i.push(ye(new Ae(1.7,.16,.62),0,.3,0)),i.push(ye(new Ae(.12,.7,.1),-1.12,.55,0,0,0,.55)),i.push(ye(new Ae(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(i,e.wood,n);let r=[];r.push(ye(new Ae(1.62,.03,.56),0,.39,0)),r.push(ye(new Ae(1.9,.04,.05),-.02,.4,.34)),r.push(ye(new Ae(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let o=[];o.push(ye(new ot(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),o.push(ye(new Me(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(o,e.bronze,n),this.mesh(new Me(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new Me(.025,5,4),e.black,1.02,.33,.315,n),this.merged([ye(new me(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([ye(new me(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new It(1.15,.95,6,1),e.sail,0,1.22,.03,n);let l=new ze;l.position.set(0,.4,-.1),n.add(l);let c=this.warrior(l,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});c.g.rotation.y=Math.PI,this.merged([ye(new at(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),ye(new at(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,l);let u=Pn([ye(new me(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),ye(new Ae(.07,.012,.18),0,0,.66)],!1);for(let f of[1,-1])for(let h=0;h<4;h++){let p=new ze;p.position.set(-.6+h*.38,.38,f*.33);let g=new L(u,e.woodLight);g.rotation.y=f>0?0:Math.PI,g.rotation.x=f>0?.55:-.55,p.add(g),n.add(p),this.oars.push(p)}for(let f=0;f<3;f++){let h=new xt({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new L(new It(.5+f*.2,.5+f*.2),h);p.rotation.x=-Math.PI/2,p.position.set(-1.35-f*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(h)}this.deckGlowMat=new xt({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:Rt}),this.deckGlow=this.mesh(new It(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new ze;t.name="v12-hercules",t.position.set(Ks(kd.x),0,js(kd.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new fn(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let i=new ze;i.position.set(-.05,0,-.55),i.scale.setScalar(1.15),t.add(i);let r=[];r.push(ye(new me(.055,.045,.42,6),-.08,.21,0)),r.push(ye(new me(.055,.045,.42,6),.08,.21,.02)),r.push(ye(new me(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(ye(new Me(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(ye(new Me(.06,6,4),-.17,.78,0)),r.push(ye(new Me(.06,6,4),.17,.78,0)),r.push(ye(new me(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,i),this.merged([ye(new me(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,i),this.merged([ye(new Me(.085,7,5),0,.92,.01),ye(new Me(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,i);let o=[];o.push(ye(new Me(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),o.push(ye(new Me(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),o.push(ye(new Me(.025,5,4),-.07,1.06,.02)),o.push(ye(new Me(.025,5,4),.07,1.06,.02)),this.merged(o,e.lion,i);let a=[];for(let h=0;h<9;h++){let p=h/9*Math.PI*2;a.push(ye(new ot(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}a.push(ye(new It(.34,.62),0,.5,-.13,.08,0,0)),a.push(ye(new Me(.05,5,4),-.1,.2,-.15)),this.merged(a,e.lionDark,i),this.merged([ye(new me(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),ye(new me(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,i);let l=new ze;l.position.set(.19,.78,0),this.merged([ye(new me(.045,.038,.32,6),0,-.15,0),ye(new Me(.045,6,4),0,-.32,0)],e.skinDark,l);let c=[];c.push(ye(new me(.03,.045,.4,6),0,-.5,.02)),c.push(ye(new me(.085,.05,.42,7),0,-.88,.02));for(let h=0;h<4;h++)c.push(ye(new Me(.025,4,3),Math.cos(h*1.7)*.08,-.8-h*.06,Math.sin(h*1.7)*.08+.02));this.merged(c,e.olive,l),l.rotation.x=-2.2,i.add(l),this.hercArm=l;let u=new ze;u.position.set(.08,0,.75),t.add(u);let f=[];f.push(ye(new at(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),f.push(ye(new at(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),f.push(ye(new Me(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(f,e.hydra,u);for(let h=0;h<5;h++){let p=new ze,g=-.9+h/4*1.8;p.position.set(Math.sin(g)*.16,.42,-Math.cos(g)*.12),p.rotation.y=g;let y=[];y.push(ye(new me(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),y.push(ye(new Me(.05,6,4),0,.6,-.14)),p.add(new L(Pn(y,!1),e.hydra));let m=new ze;m.position.set(0,.62,-.16);let d=[];d.push(ye(new Me(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),d.push(ye(new ot(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),m.add(new L(Pn(d,!1),e.hydra));let M=new ze;M.position.set(0,-.03,-.02),M.add(new L(ye(new ot(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),m.add(M);let T=[];T.push(ye(new Me(.018,5,4),-.045,.035,-.04)),T.push(ye(new Me(.018,5,4),.045,.035,-.04)),m.add(new L(Pn(T,!1),e.hydraEye)),p.add(m),u.add(p),this.hydraNecks.push(p),this.hydraJaws.push(M)}}update(e,t){let n=e.time,i=1e9,r=1e9;for(let o=0;o<e.balls.length;o++){let a=e.balls[o];if(!(a.dead||a.shooter)){i=a.x,r=a.y;break}}{let o=i-bl.x,a=r-bl.y,l=o*o+a*a<12100,c=n%7/7,u=c>.55&&c<.85?1:0,f=l?1:u;this.horseDoorOpen+=(f-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let o=i-Tl.x,a=r-Tl.y,l=o*o+a*a<14400,u=n*(l?1.7:1)*1.6,f=Math.sin(u),h=Math.max(0,Math.sin(u*2+.6));if(this.achilles.position.z=-.62+Math.max(0,f)*.22,this.hector.position.z=.62-Math.max(0,-f)*.22,this.achilles.rotation.x=Math.max(0,f)*.18,this.hector.rotation.x=Math.max(0,-f)*.18,this.achArm.rotation.x=-1.9+h*1.5,this.hecArm.rotation.x=-.6-h*1.2,this.achilles.rotation.z=Math.sin(u*2)*.05,this.hector.rotation.z=-Math.sin(u*2)*.05,h>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=h,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let g=0;g<this.duelSparks.length;g++){let y=this.duelSparks[g];if(p>=1){y.visible=!1;continue}let m=g/this.duelSparks.length*Math.PI*2;y.visible=!0,y.position.set(-.5+Math.cos(m)*p*.35,.78+Math.sin(m)*p*.3-p*p*.1,Math.sin(m*1.3)*p*.12),this.duelSparkMat[g].opacity=(1-p)*(l?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let o=e.odyssey,a=o?o.x:un.x+Math.sin(n*.5)*26,l=o?o.y:un.y+Math.cos(n*.37)*10,c=o?o.heading:Math.cos(n*.5)>=0?0:Math.PI,u=o?o.phase:0,f=o?o.rowRate:1,h=o?o.carry:!1;this.ship.position.x=Ks(a),this.ship.position.z=js(l);let p=Math.cos(c),g=Math.sin(c);this.ship.rotation.y=p>=0?-g*.55:Math.PI+g*.55,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*f;for(let m=0;m<this.oars.length;m++){let d=this.oars[m];d.rotation.z=Math.sin(this.rowPhase+m*.15)*.28,d.rotation.y=Math.cos(this.rowPhase+m*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let y=u===1?1:u===2?.6:.25;for(let m=0;m<this.wake.length;m++)this.wakeMat[m].opacity=y*(.7-m*.18)*(.85+Math.sin(n*6+m)*.15),this.wake[m].rotation.y=-c;this.deckGlowMat.opacity=h?.75+Math.sin(n*10)*.2:0}{let o=Math.sin(n*2.4);this.hercArm.rotation.x=-2+o*.9,this.hercArm.rotation.z=-.3+Math.max(0,-o)*.3;for(let a=0;a<this.hydraNecks.length;a++){let l=this.hydraNecks[a],c=n*1.9+a*1.25;l.rotation.x=-.35+Math.sin(c)*.28-Math.max(0,o)*.12,l.rotation.z=Math.sin(c*.7+a)*.22,this.hydraJaws[a].rotation.x=.15+Math.max(0,Math.sin(c*1.6))*.5}}}};var tf=.05,ri=s=>(s-420*.5)*tf,oi=s=>(s-2500*.5)*tf;function Mi(s,e,t,n=!0){let i=document.createElement("canvas");i.width=s,i.height=e;let r=i.getContext("2d");t(r,s,e);let o=new mi(i);return o.colorSpace=Vt,n&&(o.wrapS=Mn,o.wrapT=Mn),o}function ss(s){let e=s;return()=>(e=e*16807%2147483647,e/2147483647)}function Qd(){return Mi(128,256,(s,e,t)=>{let n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),s.fillStyle=n,s.fillRect(0,0,e,t);let i=ss(7);for(let r=0;r<70;r++){let o=i()*e,a=i()*t,l=30+i()*90,c=.25+i()*.6;s.strokeStyle="rgba(255,255,255,"+c.toFixed(2)+")",s.lineWidth=1+i()*3,s.beginPath(),s.moveTo(o,a),s.lineTo(o+(i()-.5)*4,a+l),s.stroke(),a+l>t&&(s.beginPath(),s.moveTo(o,a-t),s.lineTo(o,a+l-t),s.stroke())}for(let r=0;r<26;r++){let o=i()*e,a=i()*t;s.fillStyle="rgba(230,252,255,"+(.2+i()*.4).toFixed(2)+")",s.beginPath(),s.ellipse(o,a,2+i()*4,4+i()*8,0,0,Math.PI*2),s.fill()}})}function ef(s,e,t){return Mi(128,128,(n,i,r)=>{let o=n.createRadialGradient(i/2,r/2,4,i/2,r/2,i/2);o.addColorStop(0,s),o.addColorStop(.6,e),o.addColorStop(1,t),n.fillStyle=o,n.fillRect(0,0,i,r);let a=ss(11);n.lineWidth=1.4;for(let l=0;l<22;l++){let c=a()*i,u=a()*r,f=4+a()*14;n.strokeStyle="rgba(225,255,250,"+(.18+a()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(c,u,f,f*.45,a()*3,0,Math.PI*1.3),n.stroke()}},!1)}function Ly(){return Mi(256,64,(s,e,t)=>{let n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),s.fillStyle=n,s.fillRect(0,0,e,t);let i=ss(23);for(let r=0;r<40;r++){let o=i()*e,a=i()*t,l=i()<.5?"80,230,190":"170,120,255";s.strokeStyle="rgba("+l+","+(.25+i()*.45).toFixed(2)+")",s.lineWidth=1+i()*1.6;let c=14+i()*40;s.beginPath(),s.moveTo(o,a),s.quadraticCurveTo(o+c/2,a+(i()-.5)*6,o+c,a),s.stroke(),o+c>e&&(s.beginPath(),s.moveTo(o-e,a),s.lineTo(o+c-e,a),s.stroke())}})}function Hy(){return Mi(64,64,(s,e,t)=>{let n=s.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),s.fillStyle=n,s.fillRect(0,0,e,t)},!1)}function Dy(s){return Mi(64,64,(e,t,n)=>{let i=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);i.addColorStop(0,"rgba("+s+",0.9)"),i.addColorStop(.4,"rgba("+s+",0.35)"),i.addColorStop(1,"rgba("+s+",0)"),e.fillStyle=i,e.fillRect(0,0,t,n)},!1)}function Ny(){return Mi(128,128,(s,e,t)=>{s.fillStyle="#3a2a24",s.fillRect(0,0,e,t);let n=ss(5);for(let i=0;i<160;i++){let r=40+n()*40;s.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",s.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}s.lineCap="round";for(let i=0;i<9;i++){let r=n()*e,o=n()*t;s.strokeStyle="rgba(255,110,30,0.95)",s.lineWidth=2.2,s.beginPath(),s.moveTo(r,o);for(let a=0;a<6;a++)r+=(n()-.5)*30,o+=8+n()*16,s.lineTo(r,o);s.stroke(),s.strokeStyle="rgba(255,220,120,0.8)",s.lineWidth=.9,s.stroke()}})}function By(){return Mi(128,64,(s,e,t)=>{let n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),s.fillStyle=n,s.fillRect(0,0,e,t);let i=ss(3);for(let r=0;r<90;r++){s.fillStyle="rgba(255,250,220,"+(.4+i()*.6).toFixed(2)+")";let o=i()<.15?2:1;s.fillRect(i()*e,i()*t,o,o)}s.strokeStyle="rgba(255,215,120,0.55)",s.lineWidth=1,s.beginPath();for(let r=0;r<=e;r+=4){let o=t/2+Math.sin(r*.1)*10;r===0?s.moveTo(r,o):s.lineTo(r,o)}s.stroke()})}function Fy(){return Mi(128,64,(s,e,t)=>{s.fillStyle="#3b2a1e",s.fillRect(0,0,e,t);let n=ss(31);for(let i=0;i<40;i++){let r=n()*t;s.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",s.lineWidth=.8+n()*1.5,s.beginPath(),s.moveTo(0,r),s.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),s.stroke()}})}var wl=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=Hy(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,i,r,o){let a=new L(e,t);return a.position.set(n,i,r),o.add(a),a}addMist(e,t,n,i,r,o,a,l,c=.2){for(let u=0;u<i;u++){let f=new xt({map:this.foamTex,color:a,transparent:!0,opacity:l,depthWrite:!1,blending:Rt}),h=new L(new It(1,1),f);h.position.set(e,t,n),this.scene.add(h),this.mist.push({mesh:h,mat:f,base:new z(e+(u-(i-1)/2)*r*.45,t,n),phase:u/i,rise:o,size:r,drift:c})}}buildPoseidonFountain(){let e=new ze,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(ri(t),0,oi(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let i=new ce({color:15328212,roughness:.42,metalness:.03}),r=new ce({color:13222576,roughness:.6,metalness:.03}),o=new ce({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),a=new ce({color:4147017,roughness:.95,flatShading:!0}),l=new ce({color:12159548,roughness:.32,metalness:.9}),c=new ce({color:15122261,roughness:.25,metalness:.95}),u=new ce({color:14674404,roughness:.4,metalness:.03}),f=-1.55,h=new L(new Ae(1.9,3.6,.7),o);h.position.set(.05,1.8,f),e.add(h);let p=ss(17);for(let ee=0;ee<9;ee++){let A=new L(new bn(.28+p()*.22,0),ee%2?a:o);A.position.set(-.8+p()*1.7,.3+p()*3.1,f+.3+p()*.12),A.rotation.set(p()*3,p()*3,p()*3),e.add(A)}let g=new L(new Ae(2.05,.22,.85),r);g.position.set(.05,3.62,f),e.add(g);let y=Qd();y.repeat.set(1,1.6);let m=new xt({map:y,transparent:!0,opacity:.9,depthWrite:!1}),d=new L(new It(.95,2.75),m);d.position.set(.05,2.05,f+.37),e.add(d);let M=Qd();M.repeat.set(.6,1.4);for(let ee of[-.62,.72]){let A=new L(new It(.26,2.2),new xt({map:M,transparent:!0,opacity:.72,depthWrite:!1}));A.position.set(ee,1.8,f+.38),e.add(A)}this.anim.push(ee=>{y.offset.y=ee*.85%1,M.offset.y=ee*.7%1});let T=ef("#d8fffa","#3fd6d0","#0f7f96"),E=new ce({map:T,emissive:2086607,emissiveMap:T,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),S=new L(new fn(1,28),E);S.rotation.x=-Math.PI/2,S.scale.set(1,.62,1),S.position.set(.05,.035,f+.95),e.add(S);let b=new L(new at(.98,.07,6,28),a);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(S.position),e.add(b),this.anim.push(ee=>{T.offset.x=Math.sin(ee*.6)*.04,T.offset.y=ee*.08%1,E.emissiveIntensity=.5+Math.sin(ee*2.3)*.12+this.splash*.8}),this.addMist(ri(t)+.05,.25,oi(n)+f+.55,4,.55,.55,14679295,.55,.25),this.addMist(ri(t)+.05,.2,oi(n)+f+.9,3,.7,.9,12580095,.28,.3);let x=0,v=.55,C=new L(new me(.92,.8,.3,24),i);C.position.set(x,.15,v),e.add(C);let _=new L(new at(.9,.06,8,28),r);_.rotation.x=Math.PI/2,_.position.set(x,.3,v),e.add(_);let F=ef("#e6fffb","#49d8e6","#1689b5"),O=new ce({map:F,emissive:2279648,emissiveMap:F,emissiveIntensity:.6,roughness:.1,metalness:.1}),U=new L(new fn(.84,24),O);U.rotation.x=-Math.PI/2,U.position.set(x,.305,v),e.add(U),this.anim.push(ee=>{F.rotation=ee*.25,O.emissiveIntensity=.55+Math.sin(ee*3.1)*.12+this.splash*.9}),this.fountainGlow=O;let Y=new L(new me(.2,.28,.75,12),i);Y.position.set(x,.66,v),e.add(Y);let H=new L(new me(.56,.34,.2,22),i);H.position.set(x,1.1,v),e.add(H);let Z=new L(new at(.55,.045,8,24),r);Z.rotation.x=Math.PI/2,Z.position.set(x,1.2,v),e.add(Z);let V=new L(new fn(.5,22),O);V.rotation.x=-Math.PI/2,V.position.set(x,1.205,v),e.add(V);let k=new L(new me(.2,.24,.22,12),r);k.position.set(x,1.3,v),e.add(k);let J=new xt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:Rt});for(let ee=0;ee<4;ee++){let A=ee/4*Math.PI*2+Math.PI/4,I=x+Math.cos(A)*.5,$=v+Math.sin(A)*.5,ie=x+Math.cos(A)*.78,j=v+Math.sin(A)*.78,oe=new xi(new z(I,1.18,$),new z((I+ie)/2+Math.cos(A)*.12,1.05,($+j)/2+Math.sin(A)*.12),new z(ie,.33,j)),ue=new L(new An(oe,10,.028,5,!1),J);e.add(ue)}this.anim.push(ee=>{J.opacity=.6+Math.sin(ee*7)*.12+this.splash*.25});for(let ee=0;ee<3;ee++){let A=Math.PI*.5+(ee-1)*.95,I=x+Math.cos(A)*.9,$=v+Math.sin(A)*.9,ie=new L(new Me(.1,8,6),l);ie.scale.set(1,.85,1.25),ie.position.set(I,.4,$),e.add(ie);let j=new L(new ot(.06,.14,6),l);j.position.set(I+Math.cos(A)*.1,.37,$+Math.sin(A)*.1),j.rotation.z=-Math.cos(A)*Math.PI/2,j.rotation.x=Math.sin(A)*Math.PI/2,e.add(j);let oe=new xi(new z(I+Math.cos(A)*.15,.37,$+Math.sin(A)*.15),new z(I+Math.cos(A)*.34,.42,$+Math.sin(A)*.34),new z(I+Math.cos(A)*.42,.02,$+Math.sin(A)*.42));e.add(new L(new An(oe,8,.022,5,!1),J))}let Q=new ze;Q.position.set(x,1.41,v),Q.rotation.y=.35,e.add(Q);for(let ee of[-1,1]){let A=new L(new Ut(.065,.34,3,8),u);A.position.set(ee*.075,.24,ee*.02),Q.add(A)}let G=new L(new me(.13,.2,.42,10),u);G.position.y=.5,Q.add(G);let P=new L(new me(.16,.13,.36,10),u);P.position.y=.86,Q.add(P);let re=new L(new at(.15,.045,6,14,Math.PI*1.2),r);re.position.set(0,.98,0),re.rotation.set(Math.PI/2.3,0,.6),Q.add(re);let q=new L(new at(.135,.02,6,14),c);q.rotation.x=Math.PI/2,q.position.y=.7,Q.add(q);let le=new L(new Ut(.045,.3,3,6),u);le.position.set(.2,1,.02),le.rotation.z=-.35,Q.add(le);let te=new L(new Ut(.045,.28,3,6),u);te.position.set(-.2,.86,.04),te.rotation.z=.5,Q.add(te);let Pe=new L(new Me(.105,10,8),u);Pe.position.y=1.15,Q.add(Pe);let xe=new L(new ot(.085,.24,8),r);xe.position.set(0,1.02,.06),xe.rotation.x=Math.PI,Q.add(xe);let Ce=new L(new Me(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);Ce.position.y=1.17,Q.add(Ce);let Xe=new L(new me(.1,.1,.05,10),c);Xe.position.y=1.26,Q.add(Xe);for(let ee=0;ee<5;ee++){let A=ee/5*Math.PI*2,I=new L(new ot(.018,.07,4),c);I.position.set(Math.cos(A)*.09,1.31,Math.sin(A)*.09),Q.add(I)}let N=new L(new me(.018,.018,1.75,6),l);N.position.set(.28,.95,.05),Q.add(N);let D=new L(new Ae(.22,.025,.025),c);D.position.set(.28,1.72,.05),Q.add(D);for(let ee of[-.1,0,.1]){let A=new L(new me(.012,.012,ee===0?.26:.2,5),c);A.position.set(.28+ee,1.72+(ee===0?.13:.1),.05),Q.add(A);let I=new L(new ot(.022,.07,5),c);I.position.set(.28+ee,1.72+(ee===0?.29:.23),.05),Q.add(I)}Q.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new ze;e.position.set(ri(118),0,oi(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=Ly(),this.styxTex.repeat.set(1.5,1);let t=new ce({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new L(new It(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let i=new xt({color:9071871,transparent:!0,opacity:.35,blending:Rt,depthWrite:!1});for(let U of[-1,1]){let Y=new L(new It(3.3,.06),i);Y.rotation.x=-Math.PI/2,Y.position.set(0,.03,U*.53),e.add(Y)}this.anim.push(U=>{this.styxTex.offset.x=-(U*.06)%1,t.emissiveIntensity=.7+Math.sin(U*1.7)*.15}),this.addMist(ri(74),.12,oi(2464),4,.6,.7,10485728,.22,.35);let r=new ze;e.add(r),this.charonBoat=r;let o=new ce({map:Fy(),color:9074016,roughness:.85,metalness:.02}),a=new ce({color:2365971,roughness:.9}),l=new ce({color:3816e3,roughness:.5,metalness:.8}),c=new L(new Me(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);c.scale.set(2.3,.62,.78),c.position.y=.3,r.add(c);let u=new L(new Me(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);u.scale.set(2.2,.5,.66),u.position.y=.33,r.add(u);let f=new L(new at(.5,.035,6,28),a);f.rotation.x=Math.PI/2,f.scale.set(2.3,.78,1),f.position.y=.3,r.add(f);let h=new L(new at(.28,.035,6,12,Math.PI*.7),o);h.position.set(1.02,.3,0),h.rotation.z=-Math.PI*.25,r.add(h);let p=new L(new me(.03,.04,.35,6),o);p.position.set(-1.08,.42,0),r.add(p);let g=Dy("150,255,170"),y=new L(new It(.7,.7),new xt({map:g,transparent:!0,depthWrite:!1,blending:Rt}));y.position.set(1.2,.62,0),r.add(y),this.lanternMat=new ce({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let m=new L(new me(.055,.07,.13,6),this.lanternMat);m.position.set(1.2,.5,0),r.add(m);let d=new L(new ot(.075,.06,6),l);d.position.set(1.2,.59,0),r.add(d);let M=new L(new me(.008,.008,.12,4),l);M.position.set(1.2,.67,0),r.add(M);let T=new ce({color:1841186,roughness:.9}),E=new ce({color:14209728,roughness:.6}),S=new ze;S.position.set(-.78,.3,0),r.add(S);let b=new L(new me(.1,.2,.62,8),T);b.position.y=.31,S.add(b);let x=new L(new Me(.13,10,8,0,Math.PI*2,0,Math.PI*.7),T);x.position.y=.7,S.add(x);let v=new L(new Me(.075,8,6),E);v.position.set(.05,.66,0),S.add(v);let C=new xt({color:10354623});for(let U of[-1,1]){let Y=new L(new Me(.016,5,4),C);Y.position.set(.11,.68,U*.03),S.add(Y)}let _=new L(new me(.016,.02,1.7,6),o);_.position.set(.12,.55,.16),_.rotation.z=.28,_.rotation.x=-.12,S.add(_);let F=new xt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:Rt}),O=new xt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:Rt});for(let U=0;U<4;U++){let Y=new ze,H=-.42+U*.3;Y.position.set(H,.26,U%2?.1:-.1);let Z=new L(new ot(.12,.36,8),F);Z.position.y=.18,Y.add(Z);let V=new L(new Me(.07,8,6),O);V.position.y=.38,Y.add(V),r.add(Y),this.souls.push(Y)}this.anim.push(U=>{let Y=Math.sin(U*.35);r.position.x=Y*.75,r.position.y=.04+Math.sin(U*1.6)*.025,r.rotation.z=Math.cos(U*1.6)*.035,r.rotation.x=Math.sin(U*1.1)*.05,r.rotation.y=Math.cos(U*.35)*.08,y.quaternion.copy(this.camera.quaternion),y.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(U*9)*.25+Math.sin(U*23)*.12;for(let H=0;H<this.souls.length;H++){let Z=this.souls[H];Z.position.y=.26+Math.sin(U*2.2+H*1.3)*.035,Z.rotation.z=Math.sin(U*1.4+H)*.08}S.rotation.z=Math.sin(U*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new ce({color:5919050,roughness:.95,flatShading:!0}),t=new ce({color:14998731,roughness:.45}),n=new ce({color:11039802,roughness:.38,metalness:.85}),i=new ce({color:14726734,roughness:.28,metalness:.95}),r=(o,a,l)=>{let c=new L(new bn(l,0),a);c.scale.set(1,.55,.8),c.position.y=.25,o.add(c)};{let o=new ze;o.position.set(ri(58),0,oi(1110)),o.rotation.y=.9,o.scale.setScalar(1.15),this.scene.add(o),r(o,e,.75);let a=new ze;a.position.y=.45,o.add(a);let l=new L(new Ut(.11,.45,3,8),n);l.rotation.x=Math.PI/2,l.position.set(-.16,.12,-.12),a.add(l);let c=new L(new Ut(.12,.36,3,8),n);c.position.set(.17,.3,.2),c.rotation.x=-.2,a.add(c);let u=new L(new Ut(.1,.34,3,8),n);u.position.set(.17,.25,.42),a.add(u);let f=new L(new me(.24,.27,.26,10),t);f.position.y=.62,a.add(f);let h=new L(new me(.34,.24,.7,10),n);h.position.set(0,1.08,.02),h.rotation.x=.18,a.add(h);let p=new L(new Me(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),a.add(p);for(let x of[-1,1]){let v=new L(new Ut(.1,.42,3,8),n);v.position.set(x*.4,1.5,.02),v.rotation.z=x*.35,a.add(v);let C=new L(new Ut(.085,.4,3,8),n);C.position.set(x*.36,1.95,.1),C.rotation.x=-.25,a.add(C)}let g=new L(new Me(.17,10,8),n);g.position.set(0,1.62,.12),g.rotation.x=-.35,a.add(g);let y=new L(new ot(.11,.26,7),t);y.position.set(0,1.46,.24),y.rotation.x=Math.PI,a.add(y);let m=new L(new Me(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);m.position.set(0,1.65,.1),a.add(m);let d=new ze;d.position.set(0,2.55,.08),a.add(d),this.atlasGlobe=d;let M=By(),T=new L(new Me(.52,20,14),new ce({map:M,emissive:7314687,emissiveMap:M,emissiveIntensity:.9,roughness:.3}));d.add(T);let E=new xt({color:16767352,transparent:!0,opacity:.85,blending:Rt,depthWrite:!1}),S=new L(new at(.72,.018,6,40),E);S.rotation.x=Math.PI/2.4,d.add(S);let b=new L(new at(.64,.012,6,40),new xt({color:10475775,transparent:!0,opacity:.7,blending:Rt,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,d.add(b),this.anim.push(x=>{T.rotation.y=x*.35,S.rotation.z=x*.5,b.rotation.z=-x*.4,a.position.y=.45+Math.sin(x*1.1)*.02})}{let o=new ze;o.position.set(ri(322),0,oi(2196)),o.scale.setScalar(1.45),o.rotation.y=-1,this.scene.add(o),this.kronos=o;let a=new ce({color:2038306,roughness:.35,metalness:.3}),l=new ce({color:5914404,roughness:.45,metalness:.8});r(o,new ce({color:2893356,roughness:.95,flatShading:!0}),.8);let c=new ze;c.position.y=.45,o.add(c);for(let b of[-1,1]){let x=new L(new Ut(.13,.75,3,8),l);x.position.set(b*.17,.5,0),c.add(x)}let u=new L(new me(.28,.42,.9,10),a);u.position.y=.75,c.add(u);let f=new L(new me(.36,.27,.75,10),l);f.position.y=1.45,c.add(f);let h=new L(new Me(.34,10,8),l);h.scale.set(1.25,.6,.8),h.position.y=1.75,c.add(h);let p=new L(new Me(.18,10,8),l);p.position.set(0,2.05,.03),c.add(p);let g=new L(new ot(.13,.38,7),a);g.position.set(0,1.84,.14),g.rotation.x=Math.PI,c.add(g);let y=new L(new me(.17,.18,.1,8),i);y.position.y=2.22,c.add(y);for(let b=0;b<6;b++){let x=b/6*Math.PI*2,v=new L(new ot(.035,.16,4),i);v.position.set(Math.cos(x)*.16,2.33,Math.sin(x)*.16),c.add(v)}let m=new L(new Ut(.1,.6,3,8),l);m.position.set(.46,1.45,.12),m.rotation.x=-.5,c.add(m);let d=new L(new Ut(.1,.6,3,8),l);d.position.set(-.44,1.4,.1),d.rotation.x=-.35,c.add(d);let M=new L(new me(.035,.04,3,6),new ce({color:3811868,roughness:.8}));M.position.set(.5,1.55,.38),M.rotation.z=-.08,c.add(M);let T=new xi(new z(.5,3,.38),new z(-.2,3.35,.38),new z(-.95,2.75,.38)),E=new L(new An(T,14,.055,5,!1),new ce({color:13225170,roughness:.22,metalness:.95}));E.scale.z=.35,c.add(E);let S=new xt({color:16734778});for(let b of[-1,1]){let x=new L(new Me(.025,5,4),S);x.position.set(b*.06,2.07,.19),c.add(x)}this.anim.push(b=>{c.rotation.z=Math.sin(b*.8)*.025,c.scale.y=1+Math.sin(b*1.3)*.012,M.rotation.x=Math.sin(b*.8)*.03})}{let o=new ze;o.position.set(ri(320),0,oi(880)),o.scale.setScalar(1.45),o.rotation.y=-1.1,this.scene.add(o),this.hyperion=o;let a=Ny();this.lavaMat=new ce({map:a,color:11575448,emissive:16734740,emissiveMap:a,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let l=this.lavaMat;r(o,l,.85);let c=new ze;c.position.y=.4,o.add(c);for(let g of[-1,1]){let y=new L(new me(.16,.2,.9,7),l);y.position.set(g*.2,.45,0),c.add(y)}let u=new L(new me(.42,.3,.95,7),l);u.position.y=1.35,c.add(u);for(let g of[-1,1]){let y=new L(new me(.12,.15,.95,6),l);y.position.set(g*.55,1.35,.05),y.rotation.z=g*.55,c.add(y);let m=new L(new bn(.16,0),l);m.position.set(g*.8,.95,.1),c.add(m)}let f=new L(new bn(.22,0),l);f.position.y=2.05,c.add(f);let h=new xt({color:16757306});for(let g=0;g<7;g++){let y=-Math.PI*.1+g/6*Math.PI*1.2,m=new L(new ot(.035,.28,4),h);m.position.set(Math.cos(y)*.26,2.1+Math.sin(y)*.26,-.02),m.rotation.z=y-Math.PI/2,c.add(m)}let p=new xt({color:16769162});for(let g of[-1,1]){let y=new L(new Me(.03,5,4),p);y.position.set(g*.07,2.07,.2),c.add(y)}this.anim.push(g=>{c.position.y=.4+Math.sin(g*.7)*.05,c.rotation.x=Math.sin(g*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(g*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new kt;spartanPart=new Mt;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new ce({color:12158268,roughness:.34,metalness:.9}),t=new ce({color:10688027,roughness:.8,side:St}),n=new ce({color:9071173,roughness:.55,metalness:.35}),i=Mi(64,64,(d,M,T)=>{d.fillStyle="#b9853c",d.fillRect(0,0,M,T);let E=d.createRadialGradient(M/2,T/2,2,M/2,T/2,M/2);E.addColorStop(0,"#e2b25a"),E.addColorStop(1,"#8a5e24"),d.fillStyle=E,d.beginPath(),d.arc(M/2,T/2,M/2-2,0,Math.PI*2),d.fill(),d.strokeStyle="#7a1418",d.lineWidth=6,d.lineCap="round",d.beginPath(),d.moveTo(M*.5,T*.22),d.lineTo(M*.28,T*.78),d.stroke(),d.beginPath(),d.moveTo(M*.5,T*.22),d.lineTo(M*.72,T*.78),d.stroke()},!1);this.spartanShieldMat=new ce({map:i,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(d,M,T,E,S=0,b=0,x=0)=>{let v=d.index?d.toNonIndexed():d,C=new Mt().compose(new z(M,T,E),new dn().setFromEuler(new vn(S,b,x)),new z(1,1,1));return v.applyMatrix4(C),v},o=Pn([r(new me(.045,.04,.36,5),-.06,.18,0),r(new me(.045,.04,.36,5),.06,.18,0),r(new me(.13,.1,.32,6),0,.62,0),r(new Me(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new me(.084,.078,.1,7,1,!0),0,.8,0)],!1),a=Pn([r(new me(.1,.14,.16,6),0,.4,0),r(new It(.26,.62),0,.46,-.12,.08,0,0),r(new Ae(.04,.07,.22),0,.98,-.01),r(new at(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),l=Pn([r(new me(.21,.21,.03,10),0,0,0)],!1),c=Pn([r(new me(.012,.012,1.25,4),0,.35,0),r(new ot(.028,.12,4),0,1.03,0)],!1),u=[o,a,l,c],f=[e,t,this.spartanShieldMat,n],h=["bronze","crimson","shield","spear"];for(let d=0;d<4;d++){let M=new Hs(u[d],f[d],300);M.name="spartan300-"+h[d],M.frustumCulled=!0,M.castShadow=!1,M.receiveShadow=!1,M.instanceMatrix.setUsage(pl),this.scene.add(M),this.spartanMeshes.push(M)}for(let d=0;d<4;d++)this.spartanLocal.push([]);for(let d of[-1,1])for(let M=0;M<4;M++){let T=new kt;M===2&&(T.position.set(0,.55,.2),T.rotation.set(Math.PI/2,0,0)),M===3&&(T.position.set(d<0?.14:-.14,.55,.02),T.rotation.set(-.12,0,d<0?-.42:.42)),T.updateMatrix(),this.spartanLocal[M].push(T.matrix.clone())}let p=5,g=30,y=1500,m=1904;for(let d of[-1,1])for(let M=0;M<p;M++)for(let T=0;T<g;T++){let E=d<0?27+M*11:367-M*11,S=y+(T+M%2*.5)*((m-y)/g);this.spartanRoot.push({x:E,y:S,side:d,rank:M,phase:T*.37+M*.9+(d>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let d of this.spartanMeshes)d.computeBoundingSphere(),d.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(d=>({name:d.name,count:d.count})),left:this.spartanRoot.filter(d=>d.side<0).length,right:this.spartanRoot.filter(d=>d.side>0).length}}arrowMesh;arrows=[];arrowDummy=new kt;arrowDir=new z;arrowUp=new z(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new kt;spearObj=new kt;buildArrows(){let t=new me(.045,.045,1.15,5).toNonIndexed(),n=new ot(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let i=new It(.16,.28).toNonIndexed();i.translate(0,-.46,0);let r=i.clone();r.rotateY(Math.PI/2);let o=Pn([t,n,i,r],!1),a=o.getAttribute("position"),l=new Float32Array(a.count*3),c=new Fe(3810838),u=new Fe(16761434),f=new Fe(12852772),h=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let y=0;y<a.count;y++){let m=y<h?c:y<h+p?u:f;l[y*3]=m.r,l[y*3+1]=m.g,l[y*3+2]=m.b}o.setAttribute("color",new Wt(l,3));let g=new ce({vertexColors:!0,roughness:.6,side:St,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new Hs(o,g,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(pl),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let y=0;y<32;y++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(y,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let i=this.arrows[n];if(i.active)continue;let r=t%2===0,o=t*37%11/10-.5,a=e-40+o*150+(r?0:25);i.active=!0,i.t=-t*.045,i.dur=.95+t%3*.08,i.x0=r?40:354,i.x1=r?350:44,i.y0=a,i.z0=1.3,i.z1=.35,i.h=3.4+t%4*.35,i.y1=a-70-o*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let i=0;i<this.arrows.length;i++){let r=this.arrows[i];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(i,t.matrix);continue}let o=r.t/r.dur;if(o>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(i,t.matrix);continue}let a=r.y1,l=h=>ri(r.x0+(r.x1-r.x0)*h),c=h=>oi(r.y0+(a-r.y0)*h),u=h=>r.z0+(r.z1-r.z0)*h+r.h*4*h*(1-h),f=Math.min(1,o+.02);this.arrowDir.set(l(f)-l(o),u(f)-u(o),c(f)-c(o)).normalize(),t.position.set(l(o),u(o),c(o)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(i,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,i=1/60){let r=this.spartanDummy,o=1.55,a=0,l=1700;for(let y of t)y.dead||y.y>1500&&y.y<1930&&(y.x<110||y.x>284)&&(a=1,l=y.y);this.shellTimer+=i;let c=this.shellTimer%11<3.2?1:0,u=Math.max(a,c,n>.05?1:0),f=this.shellAmt;this.shellAmt+=(u-this.shellAmt)*Math.min(1,i*5),this.arrowVolleyCd-=i,u>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(a?l:1700),this.arrowVolleyCd=1.35);let h=this.shellAmt,p=this.shieldObj,g=this.spearObj;for(let y=0;y<this.spartanRoot.length;y++){let m=this.spartanRoot[y],d=0;for(let O of t){if(O.dead||!(m.side<0?O.x<120:O.x>274))continue;let Y=m.y-O.y,H=Math.exp(-(Y*Y)/9800);H>d&&(d=H)}d*=.55+.45*a;let M=Math.sin(e*1.8+m.phase*.15),T=m.side<0?1:-1,E=d*(1-m.rank*.12),S=m.rank===4,b=S?h*.22:h*.05;r.position.set(ri(m.x+T*E*7),M*.012+E*.05,oi(m.y-E*9)),r.rotation.set(-E*.32,m.side<0?Math.PI/2:-Math.PI/2,T*M*.02),r.scale.set(o,o*(1+M*.015)*(1-b),o),r.updateMatrix();let x=m.side<0?0:1;for(let O=0;O<2;O++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[O][x]),this.spartanMeshes[O].setMatrixAt(y,this.spartanPart);S?(p.position.set(0,.55-h*.04,.2+h*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+h*.12)):(p.position.set(0,.55+h*.62,.2-h*.18),p.rotation.set(Math.PI/2-h*(Math.PI/2),0,0),p.scale.setScalar(1+h*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(y,this.spartanPart);let v=e*11-m.y*.02+m.rank*.6,C=Math.max(h,d)*Math.max(0,Math.sin(v)),_=C*C,F=m.side<0?.14:-.14;g.position.set(F,.55+_*.02,.02+_*.42),g.rotation.set(-.12-(1-h)*0+h*1.25-_*.1,0,(O=>O<0?-.42*(1-h):.42*(1-h))(m.side)),g.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,g.matrix),this.spartanMeshes[3].setMatrixAt(y,this.spartanPart)}for(let y of this.spartanMeshes)y.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(a*.25,n,h*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(i)}update(e,t,n=0){let i=e.time;for(let o of this.anim)o(i,t);for(let o of this.mist){let a=(i*.35+o.phase)%1;o.mesh.position.set(o.base.x+Math.sin(i*.9+o.phase*6)*o.drift,o.base.y+a*o.rise,o.base.z);let l=o.size*(.6+a*.8);o.mesh.scale.set(l,l,1),o.mesh.quaternion.copy(this.camera.quaternion);let c=Math.sin(a*Math.PI);o.mat.opacity=c*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let o of e.balls)o.dead||Math.abs(o.y-this.fountainPos.y)<90&&o.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(i,e.balls,n,t)}};var zt=.05,ct=s=>(s-420*.5)*zt,ft=s=>(s-2500*.5)*zt,Rl=class s{renderer;scene;camera;envRT=null;morphPrimary=new Fe(Ke[0].primary);morphAccent=new Fe(Ke[0].accent);morphAmbient=new Fe(Ke[0].ambient);targetPrimary=new Fe(Ke[0].primary);targetAccent=new Fe(Ke[0].accent);targetAmbient=new Fe(Ke[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Fe(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new Ml({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=Xr,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Vt,this.renderer.shadowMap.enabled=!1,this.scene=new As,this.scene.background=new Fe(395020),this.scene.fog=new _r(461074,.0095),this.camera=new sn(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new wl(this.scene,this.camera),this.v12=new Sl(this.scene)}v12;keyLight;v10;ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,i=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");n(o,e,t);let a=new mi(r);return i&&(a.colorSpace=Vt),a.wrapS=Mn,a.wrapT=Mn,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a}noiseCanvas(e,t,n,i=1,r=0){return this.makeCanvasTexture(e,e,(o,a,l)=>{let c=o.createImageData(a,l),u=12345,f=()=>(u=u*16807%2147483647,u/2147483647);for(let h=0;h<l;h++){let p=r?Math.sin(h*.35)*r+Math.sin(h*1.7)*r*.5:0;for(let g=0;g<a;g++){let y=(f()-.5)*n*i+p,m=(h*a+g)*4;c.data[m]=Math.max(0,Math.min(255,t[0]+y)),c.data[m+1]=Math.max(0,Math.min(255,t[1]+y)),c.data[m+2]=Math.max(0,Math.min(255,t[2]+y)),c.data[m+3]=255}}o.putImageData(c,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let i=99,r=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<160;o++){let a=r()*t,l=20+r()*50;e.strokeStyle="rgba("+Math.round(l+30)+","+Math.round(l*.62+12)+","+Math.round(l*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(a,0);for(let c=0;c<=n;c+=16)e.lineTo(a+Math.sin(c*.02+o)*3+Math.sin(c*.007+o*2)*5,c);e.stroke()}for(let o=0;o<4;o++){let a=r()*t,l=r()*n,c=e.createRadialGradient(a,l,1,a,l,14);c.addColorStop(0,"rgba(10,5,2,0.8)"),c.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=c,e.fillRect(a-16,l-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(i,r,o)=>{i.clearRect(0,0,r,o);let a=i.createLinearGradient(0,0,r,o);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.3,"rgba(255,255,255,0)"),a.addColorStop(.4,"rgba(220,235,255,0.16)"),a.addColorStop(.46,"rgba(255,255,255,0.05)"),a.addColorStop(.52,"rgba(255,250,235,0.20)"),a.addColorStop(.6,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,r,o);let l=i.createLinearGradient(0,0,r,0);l.addColorStop(0,"rgba(180,210,255,0.10)"),l.addColorStop(.12,"rgba(180,210,255,0)"),l.addColorStop(.88,"rgba(180,210,255,0)"),l.addColorStop(1,"rgba(180,210,255,0.10)"),i.fillStyle=l,i.fillRect(0,0,r,o)});e.wrapS=En,e.wrapT=En;let t=new xt({map:e,transparent:!0,opacity:.85,blending:Rt,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new L(new It(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],i=!1;for(let r of n){let o=r;(o.transparent||o.isMeshBasicMaterial)&&(i=!0)}t!==this.glassSheen&&(t.castShadow=!i,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new Zs(this.renderer);e.compileEquirectangularShader();let t=new As;t.background=new Fe(723986);let n=(i,r,o,a,l,c,u,f,h)=>{let p=new Fe(i).multiplyScalar(r),g=new L(new It(o,a),new xt({color:p,side:St}));g.position.set(l,c,u),g.rotation.set(f,h,0),t.add(g)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new Or(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new Vr(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new ei(Ke[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new ei(Ke[0].accent,16,44,1.6),this.rimLightR=new ei(Ke[0].primary,16,44,1.6),this.summitLight=new ei(16769696,30,38,1.5),this.summitLight.position.set(ct(197),11,ft(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*zt,t=2500*zt,i=new Ur().load("./playfield.jpg?v=9");i.colorSpace=Vt,i.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new ce({map:i,bumpMap:i,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),o=new L(new It(e,t),r);o.rotation.x=-Math.PI/2,this.scene.add(o);let a=this.woodTexture();a.repeat.set(1,6);let l=new ce({color:4862498,map:a,roughness:.48,metalness:.05}),c=new ce({color:14923865,roughness:.24,metalness:.88}),u=new Ae(1.1,2.3,t+2.2),f=new L(u,l);f.position.set(ct(22)-.65,.95,0),this.scene.add(f);let h=new L(u,l);h.position.set(ct(404)+.65,.95,0),this.scene.add(h);let p=new Ae(.45,.22,t+2.2),g=new L(p,c);g.position.set(ct(22)-.55,2.15,0),this.scene.add(g);let y=new L(p,c);y.position.set(ct(404)+.55,2.15,0),this.scene.add(y),this.neonStripMat=new ce({color:Ke[0].primary,emissive:new Fe(Ke[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let m=new Ae(.18,.3,t),d=new L(m,this.neonStripMat);d.position.set(ct(22)-.04,.82,0),this.scene.add(d);let M=new L(m,this.neonStripMat);M.position.set(ct(404)+.04,.82,0),this.scene.add(M);for(let E=0;E<Ke.length;E++){let S=Ke[E],b=new ce({color:S.primary,emissive:new Fe(S.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),S.level>1&&S.level<10){let x=new L(new Ae(338*zt,.05,.16),b);x.position.set(ct(394*.5),.03,ft(S.yBot)),this.scene.add(x);let v=new me(.24,.34,1.2,8),C=new L(v,b);C.position.set(ct(28),.62,ft(S.yBot)),this.scene.add(C);let _=new L(v,b);_.position.set(ct(366),.62,ft(S.yBot)),this.scene.add(_)}}let T=new L(new Ae(e+1.2,.5,4),new ce({color:3811356,map:a,roughness:.45,metalness:.05}));T.position.set(0,.2,ft(2528)),this.scene.add(T)}buildWallsAndRails(){let e=new ce({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new ce({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new ce({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),i=new ce({color:15262418,roughness:.7,metalness:0}),r=new ce({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),o=new Set,a=(c,u)=>{let f=Math.round(c)+","+Math.round(u);if(o.has(f))return;o.add(f);let h=ct(c),p=ft(u),g=new L(new me(.07,.07,1,10),e);g.position.set(h,.5,p);let y=new L(new at(.15,.075,8,16),i);y.rotation.x=Math.PI/2,y.position.set(h,.42,p);let m=new L(new Me(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);m.position.set(h,1,p),this.scene.add(g,y,m)};for(let c=0;c<4;c++){let u=c<2?Ke[0].primary:Ke[8].primary;this.slingMats.push(new ce({color:u,emissive:new Fe(u),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let c of lo){let u=(c.x2-c.x1)*zt,f=(c.y2-c.y1)*zt,h=Math.hypot(u,f);if(h<.01)continue;let p=ct((c.x1+c.x2)*.5),g=ft((c.y1+c.y2)*.5),y=Math.atan2(f,u),m=e,d=.85,M=.22;c.kind==="guide"?(m=t,d=.72,M=.24):c.kind==="lane"?(m=n,d=.95,M=.24):c.kind==="sling"?(m=c.sling&&c.slingId!==void 0?this.slingMats[c.slingId]:t,d=.82,M=c.sling?.28:.22):c.kind==="outer"&&(m=e,d=1.05,M=.26);let T=c.kind==="outer"?.12:M*.5,E=new L(new me(T,T,h,10),m);E.rotation.z=Math.PI/2,E.rotation.y=-y,E.position.set(p,Math.max(d*.55,T+.28),g),this.scene.add(E),c.kind!=="sling"&&h>.35&&(a(c.x1,c.y1),a(c.x2,c.y2))}let l=(c,u)=>{let f=new Ii;f.moveTo(ct(c[0][0]),-ft(c[0][1]));for(let g=1;g<c.length;g++)f.lineTo(ct(c[g][0]),-ft(c[g][1]));f.closePath();let h=new Li(f,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});h.rotateX(-Math.PI/2);let p=new L(h,new ce({color:1972520,emissive:new Fe(u),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};l([[66,2208],[66,2266],[108,2292]],Ke[0].primary),l([[328,2208],[328,2266],[286,2292]],Ke[0].primary),l([[68,258],[68,310],[108,334]],Ke[8].primary),l([[326,258],[326,310],[286,334]],Ke[8].primary)}buildFlippers(){this.flipperCoreMat=new ce({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new ce({color:11739164,roughness:.72,metalness:0}),n=new ce({color:14212580,roughness:.22,metalness:.95}),i=new ce({color:3816772,roughness:.4,metalness:.8});for(let r of li){let o=new ze;o.position.set(ct(r.px),.45,ft(r.py));let a=r.len*zt,l=r.rBase*zt,c=r.rTip*zt,u=T=>{let E=l+T,S=c+T,b=new Ii;return b.absarc(0,0,E,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(a,-S),b.absarc(a,0,S,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},f=new Li(u(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});f.rotateX(Math.PI/2);let h=new L(f,t);h.position.y=.31,o.add(h);let p=new Li(u(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let g=new L(p,e);g.position.y=.4,o.add(g);let y=new L(new Ae(a*.7,.035,c*.55),new ce({color:14273972,roughness:.45}));y.position.set(a*.46,.455,0),o.add(y);let m=new L(new me(l*.4,l*.4,.14,18),n);m.position.set(0,.47,0),o.add(m);let d=new L(new Ae(l*.62,.03,.045),i);d.position.set(0,.545,0),o.add(d);let M=new L(new me(l*.56,l*.56,.03,18),n);M.position.set(0,.41,0),o.add(M),o.rotation.y=-r.restAngle,this.scene.add(o),this.flipperGroups.push(o)}}buildBumpers(){let e=new ce({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new ce({color:13226202,roughness:.25,metalness:.9}),n=new ce({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let i of vi){let r=Ke[i.realm-1],o=new Fe(r.primary),a=new Fe(r.primary).lerp(new Fe(r.accent),.35),l=i.r*zt,c=new ze;c.position.set(ct(i.x),0,ft(i.y));let u=new L(new me(l*1.12,l*1.16,.08,28),t);u.position.y=.04,c.add(u);let f=new ce({color:o,emissive:o,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(f);let h=new L(new at(l*.98,.07,8,30),f);h.rotation.x=Math.PI/2,h.position.y=.11,c.add(h);let p=new L(new me(l*.8,l*1.02,.34,28,1,!0),e);p.material.side=St,p.position.y=.27,c.add(p);let g=new ce({color:a,emissive:o,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),y=new L(new me(l*.84,l*.8,.4,28),g);y.position.y=.62,c.add(y);let m=new L(new me(l*.92,l*.92,.05,28),n);m.position.y=.845,c.add(m);let d=new ce({color:new Fe(r.accent).lerp(a,.4),emissive:o,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),M=new L(new Me(l*.8,28,14,0,Math.PI*2,0,Math.PI*.42),d);M.scale.y=.55,M.position.y=.86,c.add(M);let T=new L(new me(l*.3,l*.34,.07,20),e);T.position.y=.93,c.add(T);let E=new L(new Me(l*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);E.scale.y=.35,E.position.y=.965,c.add(E),this.scene.add(c),this.bumperMeshes.push({group:c,ringMat:g,capMat:d,baseColor:o})}}buildTargets(){for(let e of bi){let t=Ke[e.realm-1],n=new ze,i=.5;n.position.set(ct(e.x),i,ft(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let o=new ce({color:r,emissive:new Fe(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),a=new L(new Ae(e.w*zt,.92,e.h*zt),o);if(n.add(a),e.kind==="pegasus"){let l=new ce({color:16777215,emissive:new Fe(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),c=new L(new Ae(.18,.7,1.3),l);c.position.set(0,.65,0),c.rotation.z=.25,n.add(c)}this.scene.add(n),this.targetMeshes.push({group:n,mat:o,baseY:i,kind:e.kind})}}buildBoostStrips(){for(let e of co){let t=Ke[e.realm-1],n=new ce({color:t.primary,emissive:new Fe(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),i=[];for(let r=0;r<4;r++){let o=e.y+e.h*.36-r*(e.h*.24),a=new L(new Ae(e.w*zt*.55,.08,.2),n);a.position.set(ct(e.x)-e.w*zt*.18,.06,ft(o)),a.rotation.y=.5,this.scene.add(a),i.push(a);let l=new L(new Ae(e.w*zt*.55,.08,.2),n);l.position.set(ct(e.x)+e.w*zt*.18,.06,ft(o)),l.rotation.y=-.5,this.scene.add(l),i.push(l)}this.boostMeshes.push({chevrons:i,mat:n})}}buildCheckpoints(){for(let e of sr){let t=Ke[e.realm-1],n=new ce({color:t.accent,emissive:new Fe(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),i=new L(new Ae((e.x2-e.x1)*zt,.34,.24),n);i.position.set(ct((e.x1+e.x2)*.5),.22,ft(e.y)),this.scene.add(i),this.checkpointMeshes.push({bar:i,mat:n})}}buildPlunger(){let e=new ce({color:14279148,roughness:.18,metalness:.92}),t=new ce({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new L(new me(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(ct(776*.5),.45,ft(2462));let n=new L(new me(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new ce({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new ce({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new ce({color:12897494,roughness:.34,metalness:.9}),i=new ce({color:7041669,roughness:.3,metalness:.85});for(let r of Ti){let o=r.points3d.map(k=>new z(ct(k.x),k.z,ft(k.y))),a=new Qn(o,!1,"catmullrom",.35),l=new ce({color:r.color,emissive:new Fe(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(l);let c=r.kind==="express"?72:44,u=a.getPoints(c),f=[],h=[],p=[],g=new z(0,1,0);for(let k=0;k<u.length;k++){let J=u[k],Q=a.getTangent(k/c).normalize(),G=new z().crossVectors(Q,g).normalize();f.push(J.clone().addScaledVector(G,-.46)),h.push(J.clone().addScaledVector(G,.46)),p.push(J.clone().add(new z(0,-.34,0)))}let y=r.kind==="express"?t:e,m=new L(new An(new Qn(f),c,.06,8,!1),y),d=new L(new An(new Qn(h),c,.06,8,!1),y);this.scene.add(m,d);let M=new Fe(r.color).lerp(new Fe(16757850),.45),T=new ce({color:M,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:St,depthWrite:!1}),E=[],S=[];for(let k=0;k<u.length;k++){let J=f[k],Q=h[k];if(E.push(J.x,J.y-.4,J.z,Q.x,Q.y-.4,Q.z),k<u.length-1){let G=k*2;S.push(G,G+1,G+2,G+1,G+3,G+2)}}let b=new Ht;b.setAttribute("position",new lt(E,3)),b.setIndex(S),b.computeVertexNormals();let x=new L(b,T);x.renderOrder=5,this.scene.add(x);let v=new L(new An(new Qn(p),c,.035,6,!1),l);this.scene.add(v);let C=r.kind==="express"?6:5;for(let k=2;k<u.length-2;k+=C){let J=u[k],Q=a.getTangent(k/c).normalize(),G=Math.atan2(Q.z,Q.x),P=new L(new Ae(.1,.08,.98),y);if(P.position.set(J.x,J.y-.34,J.z),P.rotation.y=-G,this.scene.add(P),k%(C*2)===0&&J.y>.8){let re=new L(new me(.05,.06,J.y-.3,8),n);re.position.set(J.x,(J.y-.3)*.5,J.z),this.scene.add(re);let q=new L(new Ae(.34,.04,.22),n);q.position.set(J.x,.02,J.z),this.scene.add(q)}}let _=new ze;_.position.set(ct(r.mouthX),0,ft(r.mouthY));let F=o[0],O=o[1],U=Math.atan2(O.z-F.z,O.x-F.x);_.rotation.y=-U+Math.PI*.5;let Y=new me(.12,.16,1.85,8),H=new L(Y,e);H.position.set(-.78,.92,0);let Z=new L(Y,e);Z.position.set(.78,.92,0);let V=new L(new at(.78,.12,8,16,Math.PI),l);V.position.set(0,1.75,0),_.add(H,Z,V),this.scene.add(_)}}buildZeusGateway(){let e=new ce({color:16052456,roughness:.25,metalness:.18}),t=new ce({color:16766822,roughness:.18,metalness:.92}),n=new ce({color:7533311,emissive:new Fe(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let o=new ze;o.position.set(ct(r),0,ft(252));let a=new L(new Ae(.72,.35,.72),t);a.position.y=.18;let l=new L(new me(.24,.28,2.2,12),e);l.position.y=1.4;let c=new L(new Ae(.68,.24,.68),t);c.position.y=2.55;let u=new L(new Os(.32,0),n);u.position.y=3,o.add(a,l,c,u),this.scene.add(o)}let i=new ce({color:16771453,emissive:new Fe(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(i);for(let r of[296,266,236]){let o=new L(new Ae(1.15,.08,.22),i);o.position.set(ct(197)-.42,.06,ft(r)),o.rotation.y=.48;let a=new L(new Ae(1.15,.08,.22),i);a.position.set(ct(197)+.42,.06,ft(r)),a.rotation.y=-.48,this.scene.add(o,a)}}buildGodStatues(){let e=new ce({color:15657180,roughness:.38,metalness:.02}),t=new ce({color:15127472,roughness:.42,metalness:.02}),n=new ce({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),i=new ce({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new ce({color:6177574,roughness:.48,metalness:.8}),o=new ce({color:5214080,roughness:.62,metalness:.45}),a=new ce({color:9274746,roughness:.85,metalness:.02}),l=new ce({color:1709336,roughness:.22,metalness:.15}),c=new ce({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),u=new ce({color:3882308,roughness:.38,metalness:.9}),f=new ce({color:3811868,roughness:.7,metalness:.1}),h=new ce({color:13616822,roughness:.7,metalness:.03}),p=new ce({color:8017196,roughness:.42,metalness:.85}),g=(y,m,d,M)=>new L(new Ut(Math.max(y,m),d,4,10),M);for(let y of ho){let m=Ke[y.level-1],d=new ze,M=y.level===10,T=M?1.55:2.35;d.position.set(ct(y.x),T,ft(y.y)),d.rotation.y=y.facing;let E=new ce({color:m.accent,emissive:new Fe(m.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),S=i,b=r,x=r,v=n;y.level===1?(S=l,b=new ce({color:2365986,roughness:.75,metalness:.05}),x=l,v=r):y.level===2?(S=o,b=o,x=o,v=i):y.level===3?(S=i,b=r,x=r,v=i):y.level===4?(S=i,b=n,x=r,v=n):y.level===5?(S=t,b=e,x=n,v=n):y.level===6?(S=e,b=e,x=t,v=c):y.level===7?(S=r,b=i,x=r,v=u):y.level===8?(S=e,b=t,x=t,v=n):y.level===9?(S=e,b=new ce({color:14208998,roughness:.45,metalness:.02}),x=t,v=n):y.level===10&&(S=e,b=e,x=e,v=n);let C=M?1.7:.95,_=new L(new Ae(C*2.1,.22,C*2.1),h);_.position.y=-.62,d.add(_);let F=new L(new Ae(C*1.8,.16,C*1.8),h);F.position.y=-.43,d.add(F);let O=new L(new me(C*.78,C*.86,.42,24),y.level===1||y.level===7?p:h);O.position.y=-.14,d.add(O);let U=new L(new at(C*.84,.045,8,28),v);U.rotation.x=Math.PI/2,U.position.y=-.14,d.add(U);let Y=new L(new at(C*.8,.05,8,28),E);Y.rotation.x=Math.PI/2,Y.position.y=.08,d.add(Y);let H=new ze;H.scale.setScalar(M?1.38:1.08);for(let A of[-1,1]){let I=g(.15,.13,.55,S);I.position.set(A*.17,.72,A===1?.04:-.02),H.add(I);let $=g(.12,.08,.55,S);$.position.set(A*.18,.3,A===1?.06:-.03),H.add($);let ie=new L(new Ae(.16,.08,.34),S);ie.position.set(A*.18,.05,.06),H.add(ie);let j=new L(new at(.08,.015,6,10),v);j.rotation.x=Math.PI/2,j.position.set(A*.18,.12,0),H.add(j)}let Z=new L(new Me(.3,16,12),S);Z.scale.set(1.05,.7,.8),Z.position.y=1.08,H.add(Z);let V=[new Se(.24,0),new Se(.27,.12),new Se(.25,.28),new Se(.31,.46),new Se(.36,.62),new Se(.34,.74),new Se(.22,.82),new Se(.12,.86)],k=new L(new Br(V,20),S);k.scale.z=.72,k.position.y=1.12,H.add(k);for(let A of[-1,1]){let I=new L(new Me(.15,12,10),S);I.scale.set(1.1,.75,.55),I.position.set(A*.15,1.66,.17),H.add(I)}let J=new L(new Me(.16,10,8),S);J.scale.set(.9,1.2,.45),J.position.set(0,1.36,.15),H.add(J);let Q=new L(new me(.1,.12,.18,10),S);Q.position.y=2.02,H.add(Q);let G=new L(new Me(.25,18,14),S);G.scale.set(.92,1.12,1),G.position.y=2.28,H.add(G);let P=new L(new Me(.17,12,10),S);P.scale.set(.95,.8,.9),P.position.set(0,2.14,.06),H.add(P);let re=new L(new ot(.045,.13,6),S);re.rotation.x=Math.PI/2+.3,re.position.set(0,2.27,.25),H.add(re);let q=new L(new Ae(.3,.05,.08),S);q.position.set(0,2.36,.2),H.add(q);let le=new L(new Me(.265,14,10,0,Math.PI*2,0,Math.PI*.62),x);le.position.set(0,2.31,-.03),le.rotation.x=-.25,H.add(le);for(let A of[-1,1]){let I=new L(new Me(.16,12,10),S);I.position.set(A*.4,1.86,0),H.add(I)}let te=g(.1,.085,.42,S);te.position.set(-.47,1.58,.02),te.rotation.z=.18,H.add(te);let Pe=g(.08,.065,.4,S);Pe.position.set(-.56,1.2,.16),Pe.rotation.x=-.55,H.add(Pe);let xe=new L(new Me(.085,10,8),S);xe.scale.set(.8,1.1,.6),xe.position.set(-.58,.98,.32),H.add(xe);let Ce=g(.1,.085,.4,S);Ce.position.set(.5,1.72,.05),Ce.rotation.z=-.9,H.add(Ce);let Xe=g(.08,.065,.42,S);Xe.position.set(.72,1.98,.16),Xe.rotation.z=-.15,H.add(Xe);let N=new L(new Me(.085,10,8),S);if(N.position.set(.76,2.22,.2),H.add(N),y.level===6||y.level===8||y.level===9){let A=new L(new me(.3,.5,1.75,22,1,!0),b);A.material.side=St,A.position.y=.95,H.add(A);let I=new L(new me(.37,.31,.62,20,1,!0),b);I.scale.z=.8,I.position.y=1.55,H.add(I);for(let ie=0;ie<10;ie++){let j=ie/10*Math.PI*2,oe=new L(new me(.025,.04,1.7,6),b);oe.position.set(Math.cos(j)*.41,.95,Math.sin(j)*.41),oe.rotation.z=-Math.cos(j)*.11,oe.rotation.x=Math.sin(j)*.11,H.add(oe)}let $=new L(new at(.33,.035,6,20),v);$.rotation.x=Math.PI/2,$.scale.z=.82,$.position.y=1.3,H.add($)}else{let A=new L(new me(.32,.46,.62,18,1,!0),b);A.material.side=St,A.position.y=.86,H.add(A);for(let ie=0;ie<8;ie++){let j=ie/8*Math.PI*2,oe=new L(new Ae(.05,.58,.06),b);oe.position.set(Math.cos(j)*.4,.86,Math.sin(j)*.4),H.add(oe)}let I=new L(new at(.3,.09,8,18,Math.PI*1.1),b);I.rotation.x=Math.PI/2,I.rotation.z=.6,I.position.set(-.08,1.78,.02),I.scale.z=.8,H.add(I);let $=new L(new at(.31,.035,6,18),v);$.rotation.x=Math.PI/2,$.position.y=1.16,H.add($)}let ee=(A,I,$,ie,j,oe)=>{let ue=new L(new me(j,j,ie,10),oe);return ue.position.set(A,I,$),H.add(ue),ue};if(y.level===1){let A=new L(new Me(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);A.position.set(0,2.36,-.05),A.scale.set(1,1.15,1.05),H.add(A);let I=new L(new me(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);I.material.side=St,I.position.set(0,1.05,-.05),H.add(I);let $=new ce({color:16726554,emissive:16722440,emissiveIntensity:3});for(let j of[-.09,.09]){let oe=new L(new Me(.04,8,6),$);oe.position.set(j,2.3,.22),H.add(oe)}ee(.78,1.55,.22,2.9,.035,r);let ie=new L(new Ae(.34,.05,.05),r);ie.position.set(.78,2.95,.22),H.add(ie);for(let j of[-.15,.15]){let oe=new L(new me(.022,.022,.42,6),r);oe.position.set(.78+j,3.16,.22),H.add(oe);let ue=new L(new ot(.04,.16,6),E);ue.position.set(.78+j,3.44,.22),H.add(ue)}}else if(y.level===2){let A=new L(new ot(.2,.5,10),x);A.rotation.x=Math.PI,A.position.set(0,2,.17),H.add(A);let I=new L(new at(.24,.04,8,18),v);I.rotation.x=Math.PI/2,I.position.y=2.5,H.add(I);for(let ie=0;ie<5;ie++){let j=-.9+ie*.45,oe=new L(new ot(.035,.2,5),v);oe.position.set(Math.sin(j)*.24,2.6,Math.cos(j)*.24),H.add(oe)}ee(.78,1.6,.22,3.1,.035,v);let $=new L(new Ae(.5,.05,.05),v);$.position.set(.78,3.05,.22),H.add($);for(let ie of[-.22,0,.22]){let j=new L(new me(.02,.02,.36,6),v);j.position.set(.78+ie,3.24,.22),H.add(j);let oe=new L(new ot(.04,.18,6),v);oe.position.set(.78+ie,3.5,.22),H.add(oe)}}else if(y.level===3){let A=new L(new me(.38,.3,.7,18),i);A.scale.z=.78,A.position.y=1.55,H.add(A);let I=new L(new Me(.29,16,12),i);I.scale.set(1,1.15,1.05),I.position.y=2.32,H.add(I);let $=new L(new Ae(.06,.26,.06),i);$.position.set(0,2.24,.28),H.add($);for(let Ee of[-.13,.13]){let Ve=new L(new Ae(.08,.24,.18),i);Ve.position.set(Ee,2.2,.18),H.add(Ve)}let ie=new L(new Ae(.08,.12,.5),i);ie.position.set(0,2.64,-.02),H.add(ie);let j=new L(new Me(.2,12,8),new ce({color:9313302,roughness:.85}));j.scale.set(.35,.9,1.9),j.position.set(0,2.78,-.06),H.add(j);let oe=new L(new Me(.55,20,10,0,Math.PI*2,0,Math.PI*.5),i);oe.rotation.x=Math.PI/2,oe.scale.z=.35,oe.position.set(-.66,1.25,.34),H.add(oe);let ue=new L(new Me(.1,10,8),n);ue.position.set(-.66,1.25,.55),H.add(ue),ee(.8,1.7,.22,3.2,.028,r);let Te=new L(new ot(.07,.36,8),i);Te.position.set(.8,3.45,.22),H.add(Te)}else if(y.level===4){let A=new L(new me(.42,.42,.04,20),v);A.position.y=2.5,H.add(A);let I=new L(new Me(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);I.position.y=2.5,H.add(I);for(let ie of[-1,1]){let j=new L(new Me(.16,10,6),e);j.scale.set(1.6,.25,.6),j.position.set(ie*.36,2.6,-.02),j.rotation.z=ie*-.5,H.add(j);let oe=new L(new Me(.08,8,6),e);oe.scale.set(1.6,.25,.6),oe.position.set(ie*.26,.16,-.08),H.add(oe)}ee(.78,1.55,.22,2.4,.028,v);let $=new L(new Me(.08,10,8),v);$.position.set(.78,2.78,.22),H.add($);for(let ie of[-1,1]){let j=new L(new at(.09,.022,6,12,Math.PI*1.5),v);j.position.set(.78+ie*.05,2.55,.22),j.rotation.y=ie*.6,H.add(j)}}else if(y.level===5){for(let ie=0;ie<9;ie++){let j=-.2+ie/8*(Math.PI+.4),oe=new L(new ot(.035,.34,5),E);oe.position.set(Math.cos(j)*.36,2.34+Math.sin(j)*.36,-.08),oe.rotation.z=j-Math.PI*.5,H.add(oe)}let A=new L(new at(.25,.03,6,18),n);A.rotation.x=Math.PI/2,A.position.y=2.46,H.add(A);let I=new ze;for(let ie of[-1,1]){let j=new L(new at(.2,.025,6,12,Math.PI),v);j.rotation.z=ie>0?-Math.PI/2:Math.PI/2,j.position.x=ie*.02,I.add(j)}let $=new L(new Ae(.42,.03,.03),v);$.position.y=.2,I.add($);for(let ie=-2;ie<=2;ie++){let j=new L(new me(.005,.005,.36,4),c);j.position.set(ie*.06,.02,0),I.add(j)}I.position.set(-.6,1.1,.34),H.add(I)}else if(y.level===6){let A=new L(new at(.18,.035,8,16,Math.PI*1.3),c);A.position.set(0,2.62,.02),A.rotation.z=-Math.PI*.65,H.add(A);let I=new L(new at(.62,.028,8,20,Math.PI*1.2),v);I.position.set(.72,1.55,.3),I.rotation.z=-Math.PI*.6,H.add(I);let $=new L(new me(.006,.006,1.15,4),c);$.position.set(.5,1.55,.3),H.add($);let ie=new L(new me(.08,.07,.6,10),r);ie.position.set(-.2,1.6,-.28),ie.rotation.z=.4,H.add(ie)}else if(y.level===7){let A=new L(new ot(.2,.46,10),x);A.rotation.x=Math.PI,A.position.set(0,2.02,.17),H.add(A);let I=new L(new me(.22,.27,.16,12),r);I.position.y=2.52,H.add(I),ee(.78,2,.22,1.2,.03,new ce({color:5913118,roughness:.7}));let $=new L(new Ae(.5,.22,.22),u);$.position.set(.78,2.64,.22),H.add($);let ie=new L(new Ae(.4,.3,.3),u);ie.position.set(-.72,.2,.3),H.add(ie);let j=new L(new Ae(.8,.14,.28),u);j.position.set(-.72,.42,.3),H.add(j);let oe=new L(new ot(.1,.3,8),u);oe.rotation.z=Math.PI/2,oe.position.set(-1.22,.42,.3),H.add(oe)}else if(y.level===8){let A=new L(new Me(.28,16,12),n);A.scale.set(1,1.05,1.1),A.position.set(0,2.4,-.08),H.add(A);let I=new L(new Me(.2,12,8),new ce({color:2838428,roughness:.8}));I.scale.set(.3,.8,1.8),I.position.set(0,2.72,-.12),H.add(I);let $=new L(new me(.5,.5,.06,24),n);$.rotation.x=Math.PI/2,$.position.set(-.66,1.2,.34),H.add($);let ie=new L(new Me(.14,10,8),r);ie.scale.z=.5,ie.position.set(-.66,1.2,.39),H.add(ie);let j=new ze,oe=new L(new Me(.15,12,10),t);oe.scale.set(.85,1.3,.85),j.add(oe);let ue=new L(new Me(.11,10,8),t);ue.position.y=.2,j.add(ue);for(let Te of[-.05,.05]){let Ee=new L(new ot(.03,.08,5),t);Ee.position.set(Te,.31,0),j.add(Ee);let Ve=new L(new Me(.03,6,6),E);Ve.position.set(Te,.21,.09),j.add(Ve)}j.position.set(.74,2.36,.2),H.add(j)}else if(y.level===9){let A=new L(new me(.27,.22,.3,16),n);A.position.y=2.62,H.add(A);let I=new L(new Me(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);I.position.set(0,2.34,-.08),I.scale.set(1.05,1.1,1.1),H.add(I);for(let j=-4;j<=4;j++){let oe=j*.24,ue=new L(new Me(.1,8,6),j%2===0?o:n);ue.scale.set(.55,2.6,.18),ue.position.set(Math.sin(oe)*.62,1.95+Math.cos(oe)*.36,-.34),ue.rotation.z=-oe,H.add(ue);let Te=new L(new Me(.045,6,6),new ce({color:1912698,roughness:.3,metalness:.3}));Te.position.set(Math.sin(oe)*.84,1.95+Math.cos(oe)*.5,-.33),H.add(Te)}let $=ee(.78,1.5,.22,2.5,.028,n),ie=new L(new Me(.09,8,6),n);ie.scale.y=1.4,ie.position.set(.78,2.8,.22),H.add(ie)}else if(y.level===10){let A=new L(new Ae(1.7,2.6,.22),e);A.position.set(0,1.4,-.62),H.add(A);let I=new L(new Ae(1.86,.18,.3),n);I.position.set(0,2.76,-.62),H.add(I);for(let ue of[-1,1]){let Te=new L(new me(.09,.11,1.2,10),e);Te.position.set(ue*.85,.7,-.1),H.add(Te);let Ee=new L(new Me(.12,10,8),n);Ee.position.set(ue*.85,1.36,-.1),H.add(Ee);let Ve=new L(new Ae(.16,.1,.9),e);Ve.position.set(ue*.85,1.25,-.2),H.add(Ve)}let $=new L(new ot(.22,.62,12),e);$.rotation.x=Math.PI,$.position.set(0,1.98,.17),H.add($);for(let ue=0;ue<3;ue++){let Te=new L(new Me(.07,8,6),e);Te.position.set((ue-1)*.1,1.78-(ue===1?.08:0),.2),H.add(Te)}let ie=new L(new at(.25,.035,6,18),n);ie.rotation.x=Math.PI/2,ie.position.y=2.48,H.add(ie);let j=new Ii;j.moveTo(0,.55),j.lineTo(-.16,.05),j.lineTo(-.04,.05),j.lineTo(-.14,-.55),j.lineTo(.18,.02),j.lineTo(.05,.02),j.lineTo(.16,.55),j.closePath();let oe=new L(new Li(j,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),E);oe.position.set(.8,2.55,.22),oe.rotation.z=-.2,H.add(oe)}d.add(H),this.scene.add(d),this.godStatueGroups.push({group:d,baseY:T,glowMat:E,level:y.level,fig:H})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new ze,this.zeusCrownGroup.position.set(ct(197),1.35,ft(66));let e=new ce({color:16771189,emissive:new Fe(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new L(new at(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let i=0;i<8;i++){let r=i/8*Math.PI*2,o=new L(new ot(.22,.95,6),e);o.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(o)}this.scene.add(this.zeusCrownGroup);let n=new Pi({color:11466495,transparent:!0,opacity:0});for(let i=0;i<3;i++){let r=[];for(let a=0;a<=10;a++)r.push(new z((i-1)*4+(Math.random()-.5)*2.2,4.5-a*.25,ft(40+a*32)));let o=new Ds(new Ht().setFromPoints(r),n.clone());this.scene.add(o),this.lightningBolts.push(o)}}buildPegasus(){this.pegasusGroup=new ze;let e=new ce({color:16183782,roughness:.32,metalness:.02}),t=new ce({color:16769658,emissive:new Fe(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new ce({color:16512746,roughness:.45,metalness:0,side:St}),i=new L(new Ut(.46,1.35,8,14),e);i.rotation.x=Math.PI/2,this.pegasusGroup.add(i);let r=new L(new Me(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let o=new L(new me(.24,.38,1.05,10),e);o.position.set(0,.62,-1.05),o.rotation.x=.52,this.pegasusGroup.add(o);let a=new L(new Me(.26,16,12),e);a.scale.set(.8,.8,1.5),a.position.set(0,1.02,-1.48),a.rotation.x=.32,this.pegasusGroup.add(a);let l=new L(new Me(.16,12,8),e);l.scale.set(.85,.75,1.2),l.position.set(0,.9,-1.82),this.pegasusGroup.add(l);for(let m of[-1,1]){let d=new L(new ot(.06,.24,6),e);d.position.set(m*.12,1.3,-1.36),d.rotation.x=-.2,this.pegasusGroup.add(d);let M=new L(new Me(.035,8,6),new ce({color:2760984,roughness:.2}));M.position.set(m*.19,1.08,-1.55),this.pegasusGroup.add(M)}for(let m=0;m<5;m++){let d=new L(new Me(.12,8,6),m%2?t:e);d.scale.set(.45,1.6,.9),d.position.set(0,.95-m*.1,-.72-m*.12),d.rotation.x=.7,this.pegasusGroup.add(d)}let c=new me(.1,.08,.85,8),u=new me(.09,.11,.16,8),f=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[m,d,M,T]of f){let E=new L(c,e);E.position.set(m,d,M),E.rotation.x=T;let S=new L(u,t);S.position.y=-.44,E.add(S),this.pegasusGroup.add(E)}this.pegasusTail=new ze,this.pegasusTail.position.set(0,.1,.92);let h=new L(new Me(.22,10,8),e);h.scale.set(.8,.7,3.2),h.rotation.x=Math.PI*.62,h.position.set(0,-.18,.62),this.pegasusTail.add(h),this.pegasusGroup.add(this.pegasusTail);let p=m=>{let d=new ze;d.position.set(m*.36,.36,-.25);for(let E=0;E<4;E++){let S=1.65-E*.14,b=new L(new Me(.5,10,6),n);b.scale.set(S,.07,.36),b.position.set(m*(S*.5),0,E*.28-.25),b.rotation.y=m*(-.12-E*.08),d.add(b)}let M=new L(new Ae(1.75,.13,.16),t);M.position.set(m*.85,.04,-.36),d.add(M);let T=new ze;T.position.set(m*1.62,0,-.2);for(let E=0;E<5;E++){let S=1.85-E*.22,b=new L(new Me(.5,10,6),E===0?t:n);b.scale.set(S,.055,.3),b.position.set(m*(S*.5),0,E*.24-.15),b.rotation.y=m*(-.2-E*.12),T.add(b)}return d.add(T),this.pegasusGroup.add(d),{inner:d,outer:T}},g=p(-1),y=p(1);this.pegasusWingLInner=g.inner,this.pegasusWingLOuter=g.outer,this.pegasusWingRInner=y.inner,this.pegasusWingROuter=y.outer,this.pegasusAuraLight=new ei(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(ct(260),3.4,ft(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new ce({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new ce({color:16769126,emissive:new Fe(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Me(9.5*zt,40,28),t=new fn(9.5*zt*1.15,16);t.rotateX(-Math.PI/2);let n=new xt({color:0,transparent:!0,opacity:.42});for(let i=0;i<2;i++){let r=new L(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let o=new L(t,n);o.position.y=.03,o.visible=!1,this.scene.add(o),this.ballShadowPool.push(o)}}placeBeam(e,t,n,i,r,o,a,l,c){let u=r-t,f=o-n,h=a-i,p=Math.max(.2,Math.hypot(u,f,h));e.visible=!0,e.position.set((t+r)/2,(n+o)/2,(i+a)/2),e.scale.set(l,p,c),e.quaternion.setFromUnitVectors(new z(0,1,0),new z(u/p,f/p,h/p))}buildGodPowerFX(){let e=(r,o)=>new xt({color:r,transparent:!0,opacity:o,blending:Rt,depthWrite:!1,side:St});this.attackBeamMat=e(6221567,.9),this.attackBeam=new L(new me(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new L(new me(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new L(new Me(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new ze;let t=new xt({color:14221298,transparent:!0,opacity:.95,blending:Rt,depthWrite:!1}),n=new L(new me(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let i=new L(new ot(.3,.7,6),t);i.rotation.z=Math.PI/2,i.position.x=-1.35,this.attackArrow.add(n,i),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new xt({color:14089215,transparent:!0,opacity:.95,blending:Rt,depthWrite:!1}),this.attackBolt=new L(new me(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new ei(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=s.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new Ht;t.setAttribute("position",new Wt(this.powerPos,3)),t.setAttribute("pcolor",new Wt(this.powerCol,3)),t.setAttribute("psize",new Wt(this.powerSize,1)),t.setAttribute("palpha",new Wt(this.powerAlpha,1));let n=new Cn({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:Rt});this.powerPts=new Tr(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let i=(l,c)=>new xt({color:l,transparent:!0,opacity:c,blending:Rt,depthWrite:!1,side:St});this.powerJetMat=new xt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:St}),this.powerJet=new L(new me(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new xt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:Rt}),this.powerJetCore=new L(new me(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let l=0;l<4;l++){let c=i(r[l],.55-l*.06);this.powerFlameMats.push(c)}for(let l=0;l<28;l++){let c=l%4,u=new L(new ot(1,1,9,1,!0),this.powerFlameMats[c]);u.visible=!1,u.renderOrder=21+c,this.scene.add(u),this.powerFlames.push(u)}for(let l=0;l<4;l++){let c=new xt({color:l%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:St,blending:Rt}),u=new L(new It(1,.22,24,1),c);u.visible=!1,u.renderOrder=22,this.scene.add(u),this.powerRibbons.push(u),this.powerRibbonMats.push(c)}this.powerShieldMat=i(16765286,.8),this.powerShield=new L(new at(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let o=48;this.powerBoltPos=new Float32Array(o*3);let a=new Ht;a.setAttribute("position",new Wt(this.powerBoltPos,3)),this.powerBoltGlowMat=new Pi({color:5032191,transparent:!0,opacity:.55,blending:Rt,depthWrite:!1}),this.powerBoltGlow=new Ns(a,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new Pi({color:15924991,transparent:!0,opacity:1,blending:Rt,depthWrite:!1}),this.powerBoltLine=new Ns(a,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=i(15269880,.55),this.powerArrowTrail=new L(new me(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,i,r,o,a){let l=r-t,c=o-n,u=a-i;e.position.set((t+r)/2,(n+o)/2,(i+a)/2),e.quaternion.setFromUnitVectors(new z(0,1,0),new z(l,c,u).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,i=e.time,r=ct(t.originX),o=ft(t.originY),a=n===10?5:4.4,l=ct(t.targetX),c=ft(t.targetY),u=1,f=t.phase==="charge",h=t.progress;!f&&(n===2||n===4||n===6)&&(l=ct(t.projX),n===6&&(c=ft(t.projY)));let p=f?.12:Math.min(1,.25+h*3),g=r+(l-r)*p,y=a+(u-a)*p,m=o+(c-o)*p,d=f?.8:Math.max(.2,1-Math.max(0,h-.6)*2),M=g-r,T=m-o,E=Math.max(.001,Math.hypot(M,T)),S=-T/E,b=M/E,x=s.POWER_N,v=0,C=(H,Z,V,k,J,Q,G,P)=>{v>=x||(this.powerPos[v*3]=H,this.powerPos[v*3+1]=Z,this.powerPos[v*3+2]=V,this.powerCol[v*3]=k,this.powerCol[v*3+1]=J,this.powerCol[v*3+2]=Q,this.powerSize[v]=G,this.powerAlpha[v]=P,v++)},_=(H,Z)=>{let V=Math.sin(H*12.9898+Z*78.233)*43758.5453;return V-Math.floor(V)},F=n===1||n===3||n===5||n===7;if(F){let Z=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let k=0;k<7;k++){let J=k/7,Q=Math.min(1,(k+1.6)/7);for(let G=0;G<4;G++){let P=this.powerFlames[k*4+G],re=.8+.2*Math.sin(i*23+k*1.7+G)+.08*Math.sin(i*41+k*3.1),q=Math.sin(i*13+k*2.2+G)*.18*(J+.3),le=r+(g-r)*J,te=a+(y-a)*J+Math.sin(i*9+k)*.12,Pe=o+(m-o)*J,xe=r+(g-r)*Q,Ce=a+(y-a)*Q,Xe=o+(m-o)*Q;this.orientAlong(P,le+S*q,te,Pe+b*q,xe+S*q,Ce,Xe+b*q);let N=Math.max(.3,Math.hypot(xe-le,Ce-te,Xe-Pe)),D=(.55+Q*1.25)*(1-G*.22)*re;P.scale.set(D,N,D),P.visible=p>.05}}for(let k=0;k<4;k++){this.powerFlameMats[k].opacity=(.5-k*.05)*d;let J=new Fe(this.powerFlameMats[k].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let V=f?30:150;for(let k=0;k<V;k++){let J=.55+_(k,1)*.6,Q=(i*J+_(k,2))%1,G=.25+Q*1.3,P=(_(k,3)-.5)*2*G,re=(_(k,4)-.5)*2*G,q=Q*Q*(1.2+_(k,5)*2.2),le=r+(g-r)*Q+S*P*.7+re*.3,te=o+(m-o)*Q+b*P*.7,Pe=a+(y-a)*Q+q+(_(k,6)-.5)*.6,xe=1-Q,Ce=n===7&&_(k,7)>.6;C(le,Pe,te,1,Ce?.95:.45+xe*.5,Ce?.6:.08+xe*.25,(Ce?.35:.55)+_(k,8)*.5,(.9-Q*.6)*d)}if(!f&&h>.2)for(let k=0;k<40;k++){let J=_(k,9)*Math.PI*2,Q=(i*2.2+_(k,10))%1*2.6;C(l+Math.cos(J)*Q,u+Q*.6+_(k,11)*1.2,c+Math.sin(J)*Q,1,.55+_(k,12)*.4,.15,.7+_(k,13)*.6,.8*d)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,a,o,g,y,m,1+.12*Math.sin(i*17),1+.12*Math.cos(i*15)),this.placeBeam(this.powerJetCore,r,a+.05,o,g,y+.05,m,1+.2*Math.sin(i*26),1),this.powerJetMat.opacity=.38*d,this.powerJetCoreMat.opacity=.8*d);let H=f?30:170;for(let Z=0;Z<H;Z++){let V=.8+_(Z,1)*.7,k=(i*V+_(Z,2))%1,J=_(Z,3)>.45,Q=.3+k*1.1,G=(_(Z,4)-.5)*2*Q,P=Math.sin(k*Math.PI)*(.4+_(Z,5)*1),re=r+(g-r)*k+S*G,q=o+(m-o)*k+b*G,le=a+(y-a)*k+P+(_(Z,6)-.5)*.5;J?C(re,le,q,.92,.98,1,.5+_(Z,7)*.6,(.85-k*.3)*d):C(re,le,q,.25,.65+_(Z,8)*.25,1,.6+_(Z,7)*.7,(.8-k*.3)*d)}if(!f)for(let Z=0;Z<50;Z++){let V=_(Z,9)*Math.PI*2,k=(i*1.8+_(Z,10))%1,J=k*3,Q=u+Math.sin(k*Math.PI)*(1.5+_(Z,11)*1.5);C(l+Math.cos(V)*J,Q,c+Math.sin(V)*J*.8,.85,.95,1,.55+_(Z,12)*.6,(1-k)*d)}}else if(n===4){let H=Math.max(.3,Math.hypot(g-r,m-o));for(let Z=0;Z<this.powerRibbons.length;Z++){let V=this.powerRibbons[Z];this.orientAlong(V,r,a-.6+Z*.4,o,g,y+.2+Z*.25,m),V.rotateY(Math.PI/2+Z*.8+i*(3+Z)),V.scale.set(H,1+Z*.3,1);let k=V.geometry.getAttribute("position");for(let J=0;J<k.count;J++){let Q=k.getX(J);k.setZ(J,Math.sin(Q*9+i*14+Z*1.6)*.45)}k.needsUpdate=!0,V.visible=p>.05,this.powerRibbonMats[Z].opacity=.5*d}for(let Z=0;Z<(f?20:90);Z++){let V=(i*1.3+_(Z,2))%1,k=V*14+Z,J=.4+V*1;C(r+(g-r)*V+Math.cos(k)*J*S,a+(y-a)*V+Math.sin(k)*J,o+(m-o)*V+Math.cos(k)*J*b,.9,1,.96,.35+_(Z,3)*.3,.6*d)}}else if(n===6){if(!f){this.attackArrow.visible=!0,this.attackArrow.position.set(l,1.7,c),this.attackArrow.scale.setScalar(1.6);let H=l-r,Z=c-o;this.attackArrow.rotation.y=Math.atan2(-Z,H)+Math.PI,this.placeBeam(this.powerArrowTrail,r,a,o,l,1.7,c,1,1),this.powerArrowTrailMat.opacity=.45*d}for(let H=0;H<(f?16:70);H++){let Z=f?_(H,1)*.15:_(H,1),V=.4+.6*Math.abs(Math.sin(i*9+H));C(r+(l-r)*Z+(_(H,2)-.5)*.6,a+(1.7-a)*Z+(_(H,3)-.5)*.6,o+(c-o)*Z+(_(H,4)-.5)*.6,.85,1,.95,.25+_(H,5)*.35,V*.8*d)}}else if(n===8){let H=ct(197),Z=ft(525);this.powerShield.visible=!0,this.powerShield.position.set(H,.6,Z+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let V=f?.5+h*.5:1+.04*Math.sin(i*10);this.powerShield.scale.set(V*1.25,V,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(i*12))*d;for(let k=0;k<80;k++){let J=Math.PI*.025+_(k,1)*Math.PI*.95,Q=2.4*V+(_(k,2)-.5)*.5;C(H+Math.cos(J)*Q*1.25,.6+Math.sin(J)*Q,Z+.4+(_(k,3)-.5)*.4,1,.85,.4,.3+_(k,4)*.4,(.5+.5*Math.sin(i*8+k))*d)}}else if(n===9){let H=f?r:l,Z=f?o:c,V=f?a:1.8;for(let k=0;k<200;k++){let J=_(k,1),Q=J*Math.PI*7+i*(5+_(k,2)*3)+k*.3,G=(.3+J*3)*(f?.5:1),P=_(k,3)>.6,re=H+Math.cos(Q)*G,q=Z+Math.sin(Q)*G,le=V+(J-.3)*3.2+Math.sin(i*6+k)*.15;P?C(re,le,q,1,.82,.35,.35+_(k,4)*.4,.85*d):C(re,le,q,.72,.35,1,.5+_(k,4)*.6,.8*d)}}else if(n===10){let Z=Math.sin(i*47)>-.6?1:.35,V=r,k=a+2,J=o,Q=f?r+(l-r)*.2:l,G=f?o+(c-o)*.2:c,P=f?a:u,re=0,q=[];for(let le=0;le<14;le++){let te=(le+1)/14,Pe=le===13?0:1.1,xe=Math.floor(i*24),Ce=r+(Q-r)*te+(_(le,xe)-.5)*2*Pe,Xe=o+(G-o)*te+(_(le+50,xe)-.5)*2*Pe,N=Y(a,P,te)+(le===13?0:(_(le+90,xe)-.5)*.8);this.powerBoltPos[re++]=V,this.powerBoltPos[re++]=k,this.powerBoltPos[re++]=J,this.powerBoltPos[re++]=Ce,this.powerBoltPos[re++]=N,this.powerBoltPos[re++]=Xe,le>2&&le<12&&le%3===0&&q.push(Ce,N,Xe,le),V=Ce,k=N,J=Xe}for(let le=0;le<q.length&&re<this.powerBoltPos.length-12;le+=4){let te=q[le],Pe=q[le+1],xe=q[le+2],Ce=q[le+3];for(let Xe=0;Xe<3;Xe++){let N=te+(_(Ce+Xe,le)-.3)*2.2,D=Pe-.8-_(Xe,Ce)*.6,ee=xe+(_(Ce+Xe+7,le)-.5)*2.2;this.powerBoltPos[re++]=te,this.powerBoltPos[re++]=Pe,this.powerBoltPos[re++]=xe,this.powerBoltPos[re++]=N,this.powerBoltPos[re++]=D,this.powerBoltPos[re++]=ee,te=N,Pe=D,xe=ee}}for(;re<this.powerBoltPos.length;)this.powerBoltPos[re]=V,re++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=Z*d,this.powerBoltGlowMat.opacity=.55*Z*d;for(let le=0;le<60;le++){let te=_(le,1);C(r+(Q-r)*te+(_(le,2)-.5)*2.4,Y(a,P,te)+(_(le,3)-.5)*2,o+(G-o)*te+(_(le,4)-.5)*2.4,.75,.92,1,.3+_(le,5)*.4,Z*d*_(le,6))}}for(let H=v;H<x;H++)this.powerAlpha[H]=0;let O=this.powerPts.geometry;O.getAttribute("position").needsUpdate=!0,O.getAttribute("pcolor").needsUpdate=!0,O.getAttribute("psize").needsUpdate=!0,O.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let U=this.powerPts.material;U.uniforms.uScale.value=700,this.attackLight.position.set(f?r:l,f?a:3,f?o:c),this.attackLight.intensity=(f?40:80)*d,this.attackLight.color.setHex(F?16742954:n===2?4245759:n===9?12611839:14678271);function Y(H,Z,V){return H+(Z-H)*V}}buildSisyphus(){let e=new ce({color:14471096,roughness:.5,metalness:.02}),t=new ce({color:11116687,roughness:.78,metalness:.02}),n=new ce({color:10129535,roughness:.85}),i=new ce({color:11569733,roughness:.38,metalness:.85}),r=new ze,o=776*.5;r.position.set(ct(o),0,ft(2470));let a=new ze;r.add(a);let l=new L(new me(.42,.5,.5,10),t);l.position.y=1.25,a.add(l);let c=new L(new me(.62,.42,1.15,12),e);c.position.y=2,a.add(c);let u=new L(new me(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);u.position.y=2.05,u.rotation.y=.6,a.add(u);let f=new L(new me(.5,.66,.8,12,1,!0),t);f.position.y=.95,a.add(f);let h=new L(new at(.47,.07,6,16),i);h.rotation.x=Math.PI/2,h.position.y=1.45,a.add(h);let p=new L(new Me(.36,14,12),e);p.position.y=2.85,a.add(p);let g=new L(new Me(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);g.position.y=2.9,a.add(g);let y=new L(new ot(.22,.42,8),n);y.position.set(0,2.58,-.22),y.rotation.x=Math.PI,a.add(y);let m=x=>{let v=new ze;v.position.set(x*.66,2.45,0);let C=new L(new Ut(.19,.62,4,8),e);C.position.y=-.42,v.add(C);let _=new L(new Ut(.16,.6,4,8),e);_.position.set(0,-.78,-.38),_.rotation.x=-.9,v.add(_);let F=new L(new Me(.17,8,8),e);return F.position.set(0,-.95,-.72),v.add(F),a.add(v),v};this.sisyphusArmL=m(-1),this.sisyphusArmR=m(1);let d=x=>{let v=new ze;v.position.set(x*.24,1.1,0);let C=new L(new Ut(.2,.8,4,8),e);C.position.y=-.55,v.add(C);let _=new L(new Ae(.3,.14,.5),n);return _.position.set(0,-1.02,-.1),v.add(_),r.add(v),v};this.sisyphusLegL=d(-1),this.sisyphusLegR=d(1);let M=new ce({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),T=new Ki(.95,2),E=T.getAttribute("position");for(let x=0;x<E.count;x++){let v=E.getX(x),C=E.getY(x),_=E.getZ(x),F=1+.09*Math.sin(v*7.1+C*3.3)*Math.cos(_*5.7-C*2.1)+.05*Math.sin(_*11+v*4);E.setXYZ(x,v*F,C*F*.92,_*F)}T.computeVertexNormals();let S=new L(T,M);S.position.set(0,1.05,-1.75),r.add(S);let b=new L(new me(.8,.95,.18,14),new ce({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=a}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),i=e.sisyphusPush||0,r=e.sisyphusReturn||0,o=776*.5,a=n*.9,l=.12+n*.25;if(i>0){let f=1-i;a=-Math.sin(f*Math.PI)*2.4,l=.45-f*.15}else r>0&&(a=0,l=.1);this.sisyphusGroup.position.set(ct(312),0,ft(2380)-n*.5+(i>0?-Math.sin((1-i)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-l,this.sisyphusBody.position.y=-(n*.35+(i>0?.1:0));let c=r>0?Math.sin(e.time*9)*.45:i>0?.6:n*.3;this.sisyphusLegL.rotation.x=c,this.sisyphusLegR.rotation.x=-c;let u=i>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(u-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(u-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=vi[rr],t=new ce({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new ce({color:11565637,roughness:.38,metalness:.85}),i=new ce({color:7168600,roughness:.42,metalness:.9}),r=new ce({color:13616301,roughness:.8}),o=new ze;o.position.set(ct(e.x),0,ft(e.y));let a=new L(new bn(1,1),t);a.scale.set(.75,1.7,.6),a.position.set(0,1.6,-.55),o.add(a);let l=new ze;l.position.set(0,0,.25);let c=new L(new me(.3,.24,.95,10),n);c.position.y=1.75,l.add(c);let u=new L(new me(.27,.34,.45,10),r);u.position.y=1.15,l.add(u);let f=new L(new Me(.24,12,10),n);f.position.y=2.45,l.add(f);let h=new L(new Me(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new ce({color:2825234,roughness:.8}));h.position.y=2.48,l.add(h);for(let C of[-1,1]){let _=new L(new Ut(.09,.7,3,6),n);_.position.set(C*.62,2.12,-.1),_.rotation.z=C*1.25,l.add(_);let F=new L(new Ut(.11,.8,3,6),n);F.position.set(C*.14,.55,0),l.add(F)}for(let C=0;C<3;C++){let _=new L(new at(.33,.045,6,14),i);_.rotation.x=Math.PI/2,_.rotation.y=.25*C,_.position.y=1.5+C*.26,l.add(_)}for(let C of[-1,1]){let _=new L(new me(.035,.035,.7,6),i);_.position.set(C*.75,2.35,-.35),_.rotation.x=1.1,_.rotation.z=C*.5,l.add(_)}o.add(l),this.scene.add(o),this.prometheusGroup=o;let p=new ce({color:4861462,roughness:.75,metalness:0}),g=new ce({color:9068076,roughness:.7}),y=new ce({color:14206884,roughness:.7}),m=new ce({color:15909424,roughness:.4}),d=new ze,M=new L(new Me(.28,10,8),p);M.scale.set(.8,.7,1.5),d.add(M);let T=new L(new Me(.17,12,10),y);T.position.set(0,.12,.42),d.add(T);let E=new L(new Me(.2,10,8),g);E.scale.set(.8,.7,1),E.position.set(0,-.08,.18),d.add(E);for(let C of[-1,1]){let _=new L(new Me(.035,6,6),new ce({color:15909424,roughness:.3}));_.position.set(C*.1,.16,.52),d.add(_)}let S=new L(new Me(.2,8,6),y);S.scale.set(.9,.15,1.4),S.position.set(0,0,-.62),d.add(S);let b=new L(new ot(.07,.24,6),m);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,d.add(b);let x=new L(new Ae(.3,.04,.4),g);x.position.set(0,.02,-.55),d.add(x);let v=C=>{let _=new ze;_.position.set(C*.18,.08,0);let F=new L(new Me(.36,10,6),p);F.scale.set(1.05,.1,.62),F.position.x=C*.38,_.add(F);for(let O=0;O<5;O++){let U=new L(new Me(.2,8,5),O%2?g:p);U.scale.set(1.9-O*.12,.07,.28),U.position.set(C*(.95+O*.02),-.01,.16-O*.09),U.rotation.y=C*(.1+O*.12),_.add(U)}return d.add(_),_};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(d),this.eagleGroup=d}updatePrometheus(e,t){let n=vi[rr],i=e.prometheusFlash||0,r=e.prometheusPeck||0,o=e.time,a=(Math.sin(o*1.3)+1)*.5,l=o*1.6,c=2.6-a*1.55-r*.4,u=ct(n.x),f=ft(n.y),h=u+Math.cos(l)*c,p=f+Math.sin(l)*c*.8,g=3.4-a*1.3+Math.sin(o*5)*.12+i*.8;this.eagleGroup.position.set(h,g,p),this.eagleGroup.rotation.y=-l+Math.PI;let y=Math.sin(o*(14+r*12))*(.75+i*.3);this.eagleWingL.rotation.z=-y,this.eagleWingR.rotation.z=y,this.eagleGroup.rotation.x=a>.7?Math.sin(o*18)*.35:.05,this.prometheusGroup.rotation.z=i>.05?Math.sin(o*40)*.05*i:0}buildLabyrinthSink(){let e=new ze;e.position.set(ct(en.x),0,ft(en.y));let t=en.r*zt,n=new L(new fn(t,28),new xt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new xt({color:14725184,transparent:!0,opacity:.95,blending:Rt,depthWrite:!1});let i=new L(new at(t+.06,.07,8,32),new ce({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));i.rotation.x=Math.PI/2,i.position.y=.05,e.add(i);let r=[];for(let o=0;o<=60;o++){let a=o/60,l=a*Math.PI*5,c=t*(1-a*.9);r.push(new z(Math.cos(l)*c,.04,Math.sin(l)*c))}this.labyrinthSpiral=new L(new An(new Qn(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new Os(.16,0);for(let t=0;t<56;t++){let n=new xt({color:16771200,transparent:!0,opacity:0}),i=new L(e,n);i.visible=!1,this.scene.add(i),this.sparks.push({mesh:i,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}spawnBurst(e,t,n,i=8,r=3.5){for(let o=0;o<i;o++){let a=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,a.mesh.position.set(ct(e),.7+Math.random()*.6,ft(t));let l=Math.random()*Math.PI*2,c=2.2+Math.random()*5.2;a.vx=Math.cos(l)*c,a.vy=r+Math.random()*4.5,a.vz=Math.sin(l)*c,a.maxLife=.35+Math.random()*.32,a.life=a.maxLife;let u=a.mesh.material;u.color.setHex(n),u.opacity=1,a.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=Ke[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let i=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,i),this.morphAccent.lerp(this.targetAccent,i),this.morphAmbient.lerp(this.targetAmbient,i),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=ft(e.camY);this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let h=0;h<this.realmGateMats.length;h++){let p=h===e.activeRealm-1;this.realmGateMats[h].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let h=0;h<e.flippers.length&&h<this.flipperGroups.length;h++)this.flipperGroups[h].rotation.y=-e.flippers[h].angle;for(let h=0;h<this.bumperMeshes.length;h++){let p=this.bumperMeshes[h],g=e.bumperFlash[h]||0,y=1+g*.16;p.group.scale.set(y,1+g*.12,y),p.ringMat.emissiveIntensity=1.25+g*3.8,p.capMat.emissiveIntensity=.8+g*3.2}for(let h=0;h<this.targetMeshes.length;h++){let p=this.targetMeshes[h],g=e.targetDown[h],y=e.targetFlash[h]||0,m=g?-.32:p.baseY;p.group.position.y+=(m-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+y*3.5}for(let h=0;h<this.slingMats.length;h++)this.slingMats[h].emissiveIntensity=1+(e.slingFlash[h]||0)*4;for(let h of this.boostMeshes)h.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let h=0;h<this.rampMats.length;h++){let p=e.rampFlash[h]||0;this.rampMats[h].emissiveIntensity=1.35+Math.sin(e.time*5.5+h)*.35+p*3.5}for(let h of this.zeusGateMats)h.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let h=0;h<this.godStatueGroups.length;h++){let p=this.godStatueGroups[h],g=e.godFlash[h]||0,y=e.activeRealm===p.level,m=e.godAttack,d=!!m&&m.level===p.level&&m.phase!=="idle",M=d&&m.phase==="charge",T=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+h)*.14+g*.25+(d?.55+(M?T*.35:.2):0),p.fig){let E=d?.32:0;p.fig.rotation.x+=(E-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(d?1.12+(M?T*.08:0):1)}p.glowMat.emissiveIntensity=(y?2.1:1.1)+g*3.2+(d?4.5+T*4:0),p.glowMat.emissive.setHex(M?16765514:Ke[p.level-1].primary)}for(let h=0;h<this.checkpointMeshes.length;h++){let p=this.checkpointMeshes[h],g=e.checkpointArmed[h],y=e.checkpointFlash[h]||0;p.bar.visible=g||y>.02,p.mat.opacity=g?.58+Math.sin(e.time*5+h)*.16:y*.9,p.mat.emissiveIntensity=(g?1.5:.4)+y*4}this.plungerRod.position.z=ft(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let l=e.lightningFlash;this.summitLight.intensity=30+l*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,l));for(let h=0;h<this.lightningBolts.length;h++){let p=this.lightningBolts[h].material;p.opacity=l>.05?Math.min(1,l*(.7+.3*Math.sin(e.time*50+h*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(ct(c.x),c.z,ft(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let u=Math.sin(c.wingPhase)*(c.active?.72:.46),f=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-u,this.pegasusWingLOuter.rotation.z=-f,this.pegasusWingRInner.rotation.z=u,this.pegasusWingROuter.rotation.z=f,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);for(let h=0;h<this.ballPool.length;h++){let p=this.ballPool[h],g=this.ballShadowPool[h];if(h<e.balls.length){let y=e.balls[h],m=y.z!==void 0&&y.z>.5?y.z:y.pegasusCarry?1.85:y.odysseyCarry?.92:9.5*zt;p.visible=!0,p.material=y.gold||y.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(ct(y.x),m,ft(y.y)),g.visible=!0,g.position.set(ct(y.x)+m*.18,.03,ft(y.y)+m*.22)}else p.visible=!1,g.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v12.update(e,t);for(let h of this.sparks){if(h.life<=0)continue;if(h.life-=t,h.life<=0){h.mesh.visible=!1;continue}h.vy-=12*t,h.mesh.position.x+=h.vx*t,h.mesh.position.y=Math.max(.1,h.mesh.position.y+h.vy*t),h.mesh.position.z+=h.vz*t,h.mesh.rotation.x+=8*t,h.mesh.rotation.y+=6*t;let p=h.life/h.maxLife;h.mesh.material.opacity=p,h.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var ai=oo(io()),nr=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],Oi=nr[0].length,tr=nr.length;function of({onExit:s}){let e=Kt(null),t=Kt({x:0,y:0,active:!1}),n=Kt({x:0,y:0,active:!1,ox:0,oy:0}),i=Kt({x:0,y:0}),r=Kt(!1),o=Kt(s);o.current=s;let[a,l]=rs("unknown"),[c,u]=rs(25);Vi(()=>{let m=T=>{if(T.beta==null&&T.gamma==null)return;let E=T.gamma??0,S=T.beta??0;t.current.x=Math.max(-1,Math.min(1,E/22)),t.current.y=Math.max(-1,Math.min(1,(S-45)/22)),t.current.active=!0,l(b=>b==="on"?b:"on")},d=window.DeviceOrientationEvent;return!!d&&typeof d.requestPermission=="function"?l("needs"):d&&window.addEventListener("deviceorientation",m),window.__labOrient=m,()=>window.removeEventListener("deviceorientation",m)},[]);let f=()=>{let m=window.DeviceOrientationEvent;m&&typeof m.requestPermission=="function"?m.requestPermission().then(d=>{if(d==="granted"){let M=window.__labOrient;window.addEventListener("deviceorientation",M),l("on")}else l("denied")}).catch(()=>l("denied")):l("on")};Vi(()=>{let m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},d=new Set,M=()=>{let S=0,b=0;d.forEach(x=>{let v=m[x];v&&(S+=v[0],b+=v[1])}),i.current={x:Math.max(-1,Math.min(1,S)),y:Math.max(-1,Math.min(1,b))}},T=S=>{m[S.code]&&(d.add(S.code),M(),S.preventDefault())},E=S=>{m[S.code]&&(d.delete(S.code),M())};return window.addEventListener("keydown",T),window.addEventListener("keyup",E),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",E)}},[]),Vi(()=>{let m=e.current;if(!m)return;let d=m.getContext("2d");if(!d)return;let M={c:1,r:1},T={c:Oi-2,r:tr-2};for(let V=0;V<tr;V++)for(let k=0;k<Oi;k++)nr[V][k]==="S"&&(M={c:k,r:V}),nr[V][k]==="E"&&(T={c:k,r:V});let E={x:M.c+.5,y:M.r+.5,vx:0,vy:0},S=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],x=0,v={x:b[0].x,y:b[0].y,stun:0},C=0,_=performance.now(),F=_,O=25,U=(V,k)=>V<0||k<0||V>=Oi||k>=tr||nr[k][V]==="#",Y=()=>{let V=Math.floor(E.x-S),k=Math.floor(E.x+S),J=Math.floor(E.y-S),Q=Math.floor(E.y+S);for(let G=J;G<=Q;G++)for(let P=V;P<=k;P++){if(!U(P,G))continue;let re=Math.max(P,Math.min(E.x,P+1)),q=Math.max(G,Math.min(E.y,G+1)),le=E.x-re,te=E.y-q,Pe=Math.hypot(le,te);if(Pe<S)if(Pe>1e-6){let xe=le/Pe,Ce=te/Pe;E.x=re+xe*S,E.y=q+Ce*S;let Xe=E.vx*xe+E.vy*Ce;Xe<0&&(E.vx-=1.4*Xe*xe,E.vy-=1.4*Xe*Ce)}else{let xe=E.x-P,Ce=P+1-E.x,Xe=E.y-G,N=G+1-E.y,D=Math.min(xe,Ce,Xe,N);D===xe?(E.x=P-S,E.vx=-Math.abs(E.vx)*.4):D===Ce?(E.x=P+1+S,E.vx=Math.abs(E.vx)*.4):D===Xe?(E.y=G-S,E.vy=-Math.abs(E.vy)*.4):(E.y=G+1+S,E.vy=Math.abs(E.vy)*.4)}}},H=V=>{r.current||(r.current=!0,o.current(V))},Z=V=>{let k=Math.min(.033,Math.max(.001,(V-_)/1e3));_=V;let J=(V-F)/1e3,Q=Math.max(0,25-J);Math.ceil(Q)!==O&&(O=Math.ceil(Q),u(O)),Q<=0&&H(!0);let G=0,P=0;t.current.active&&(G+=t.current.x,P+=t.current.y),n.current.active&&(G+=n.current.x,P+=n.current.y),G+=i.current.x,P+=i.current.y,G=Math.max(-1.4,Math.min(1.4,G)),P=Math.max(-1.4,Math.min(1.4,P));let re=9.5;E.vx+=G*re*k,E.vy+=P*re*k;let q=Math.exp(-2.2*k);E.vx*=q,E.vy*=q;let le=Math.hypot(E.vx,E.vy);le>5.5&&(E.vx*=5.5/le,E.vy*=5.5/le);let te=3;for(let oe=0;oe<te;oe++)E.x+=E.vx*k/te,E.y+=E.vy*k/te,Y();v.stun>0&&(v.stun-=k);let Pe=b[(x+1)%b.length],xe=Pe.x-v.x,Ce=Pe.y-v.y,Xe=Math.hypot(xe,Ce);Xe<.08?x=(x+1)%b.length:(v.x+=xe/Xe*1.15*k,v.y+=Ce/Xe*1.15*k);let N=Math.hypot(E.x-v.x,E.y-v.y);if(N<.62&&v.stun<=0){let oe=N>1e-4?(E.x-v.x)/N:0,ue=N>1e-4?(E.y-v.y)/N:-1;E.vx=oe*4.2,E.vy=ue*4.2,v.stun=.8}Math.hypot(E.x-(T.c+.5),E.y-(T.r+.5))<.42&&H(!0);let D=Math.min(window.devicePixelRatio||1,2),ee=m.clientWidth,A=m.clientHeight;(m.width!==Math.floor(ee*D)||m.height!==Math.floor(A*D))&&(m.width=Math.floor(ee*D),m.height=Math.floor(A*D)),d.setTransform(D,0,0,D,0,0),d.fillStyle="#050407",d.fillRect(0,0,ee,A);let I=Math.min((ee-24)/Oi,(A-150)/tr),$=(ee-I*Oi)/2,ie=92+Math.max(0,(A-150-I*tr)/2),j=J;for(let oe=0;oe<tr;oe++)for(let ue=0;ue<Oi;ue++){let Te=$+ue*I,Ee=ie+oe*I;if(nr[oe][ue]==="#"){let Ve=d.createLinearGradient(Te,Ee,Te,Ee+I);Ve.addColorStop(0,"#4a4036"),Ve.addColorStop(1,"#241d17"),d.fillStyle=Ve,d.fillRect(Te,Ee,I+.5,I+.5),d.strokeStyle="rgba(0,0,0,0.55)",d.lineWidth=1,d.strokeRect(Te+.5,Ee+.5,I-1,I-1),d.fillStyle="rgba(255,220,160,0.06)",d.fillRect(Te+2,Ee+2,I-4,I*.18)}else d.fillStyle=(oe+ue)%2===0?"#1a1512":"#171310",d.fillRect(Te,Ee,I+.5,I+.5)}for(let[oe,ue]of[[0,2],[Oi-1,4],[0,8],[Oi-1,10],[5,0]]){let Te=$+(oe+.5)*I,Ee=ie+(ue+.5)*I,Ve=.75+.25*Math.sin(j*13+oe*2+ue),X=d.createRadialGradient(Te,Ee,1,Te,Ee,I*2.2*Ve);X.addColorStop(0,"rgba(255,170,60,0.55)"),X.addColorStop(1,"rgba(255,120,20,0)"),d.fillStyle=X,d.beginPath(),d.arc(Te,Ee,I*2.2*Ve,0,Math.PI*2),d.fill(),d.fillStyle=`rgba(255,${Math.floor(190+40*Ve)},90,0.95)`,d.beginPath(),d.ellipse(Te,Ee-2,I*.12,I*.22*Ve,0,0,Math.PI*2),d.fill()}{let oe=$+(T.c+.5)*I,ue=ie+(T.r+.5)*I,Te=.8+.2*Math.sin(j*5),Ee=d.createRadialGradient(oe,ue,1,oe,ue,I*1.1);Ee.addColorStop(0,`rgba(255,236,150,${.95*Te})`),Ee.addColorStop(.6,"rgba(255,190,60,0.55)"),Ee.addColorStop(1,"rgba(255,170,40,0)"),d.fillStyle=Ee,d.beginPath(),d.arc(oe,ue,I*1.1,0,Math.PI*2),d.fill(),d.strokeStyle="#ffe27a",d.lineWidth=3,d.beginPath(),d.arc(oe,ue,I*.38,0,Math.PI*2),d.stroke(),d.save(),d.translate(oe,ue),d.rotate(j*1.8),d.strokeStyle="rgba(255,245,200,0.8)",d.lineWidth=2,d.beginPath(),d.arc(0,0,I*.26,0,Math.PI*1.3),d.stroke(),d.restore()}{let oe=$+v.x*I,ue=ie+v.y*I,Te=d.createRadialGradient(oe,ue,1,oe,ue,I*.7);Te.addColorStop(0,"rgba(10,0,0,0.95)"),Te.addColorStop(.7,"rgba(60,10,10,0.55)"),Te.addColorStop(1,"rgba(80,0,0,0)"),d.fillStyle=Te,d.beginPath(),d.arc(oe,ue,I*.7,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(210,180,140,0.75)",d.lineWidth=2.5,d.beginPath(),d.arc(oe-I*.2,ue-I*.18,I*.16,Math.PI*.9,Math.PI*1.9),d.stroke(),d.beginPath(),d.arc(oe+I*.2,ue-I*.18,I*.16,Math.PI*1.1,Math.PI*2.1),d.stroke(),d.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",d.beginPath(),d.arc(oe-I*.1,ue-I*.05,I*.045,0,Math.PI*2),d.fill(),d.beginPath(),d.arc(oe+I*.1,ue-I*.05,I*.045,0,Math.PI*2),d.fill()}{let oe=$+E.x*I,ue=ie+E.y*I,Te=S*I;d.fillStyle="rgba(0,0,0,0.45)",d.beginPath(),d.ellipse(oe+2,ue+3,Te,Te*.8,0,0,Math.PI*2),d.fill();let Ee=d.createRadialGradient(oe-Te*.35,ue-Te*.4,Te*.1,oe,ue,Te);Ee.addColorStop(0,"#ffffff"),Ee.addColorStop(.35,"#f1d59a"),Ee.addColorStop(.75,"#b8862f"),Ee.addColorStop(1,"#5a3d12"),d.fillStyle=Ee,d.beginPath(),d.arc(oe,ue,Te,0,Math.PI*2),d.fill()}n.current.active&&(d.strokeStyle="rgba(255,220,140,0.5)",d.lineWidth=2,d.beginPath(),d.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),d.stroke()),C=requestAnimationFrame(Z)};return C=requestAnimationFrame(Z),()=>cancelAnimationFrame(C)},[]);let h=m=>{m.preventDefault(),m.stopPropagation();try{m.currentTarget.setPointerCapture(m.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:m.clientX,oy:m.clientY}},p=m=>{if(!n.current.active)return;m.stopPropagation();let d=(m.clientX-n.current.ox)/60,M=(m.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,d)),n.current.y=Math.max(-1,Math.min(1,M))},g=m=>{m.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},y={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,ai.jsxs)("div",{onPointerDown:h,onPointerMove:p,onPointerUp:g,onPointerCancel:g,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,ai.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,ai.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,ai.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,ai.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",c,"s"]})]}),(0,ai.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[a!=="on"&&(0,ai.jsx)("button",{style:y,onPointerDown:m=>{m.stopPropagation(),f()},children:a==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,ai.jsx)("button",{style:{...y,opacity:.8},onPointerDown:m=>{m.stopPropagation(),r.current||(r.current=!0,o.current(!0))},children:"Escape"})]})]})}var bt=oo(io()),Gy=Ti.map(s=>{let e=[0],t=0;for(let n=1;n<s.points3d.length;n++){let i=s.points3d[n-1],r=s.points3d[n];t+=Math.hypot(r.x-i.x,r.y-i.y),e.push(t)}return{cum:e,total:t}});function ky(s,e){let t=Ti[s],n=Gy[s],i=Math.max(0,Math.min(n.total,e));for(let o=1;o<n.cum.length;o++)if(i<=n.cum[o]||o===n.cum.length-1){let a=Math.max(1e-4,n.cum[o]-n.cum[o-1]),l=Math.max(0,Math.min(1,(i-n.cum[o-1])/a)),c=t.points3d[o-1],u=t.points3d[o];return{x:c.x+(u.x-c.x)*l,y:c.y+(u.y-c.y)*l,z:c.z+(u.z-c.z)*l,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var hh=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),i.gain.setValueAtTime(e?.24:.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(i),i.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(i),i.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((i,r)=>{if(!this.ctx)return;let o=t+r*.065,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(i,o),l.gain.setValueAtTime(.13,o),l.gain.exponentialRampToValueAtTime(.001,o+.24),a.connect(l),l.connect(this.ctx.destination),a.start(o),a.stop(o+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>{if(!this.ctx)return;let r=e+i*.055,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.14,r),a.gain.exponentialRampToValueAtTime(.001,r+.36),o.connect(a),a.connect(this.ctx.destination),o.start(r),o.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/(n.length*.32));let i=this.ctx.createBufferSource();i.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let o=this.ctx.createGain();o.gain.setValueAtTime(.32,e),o.gain.exponentialRampToValueAtTime(.001,e+.45),i.connect(r),r.connect(o),o.connect(this.ctx.destination),i.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((i,r)=>{if(!this.ctx)return;let o=t+r*.06,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(i,o),l.gain.setValueAtTime(.14,o),l.gain.exponentialRampToValueAtTime(.001,o+.25),a.connect(l),l.connect(this.ctx.destination),a.start(o),a.stop(o+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type=t?"sawtooth":"sine";let o=Ke[Math.max(0,Math.min(9,e-1))].noteHz;i.frequency.setValueAtTime(t?o*2:o*.75,n),i.frequency.exponentialRampToValueAtTime(t?o*.55:o*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),i.connect(r),r.connect(this.ctx.destination),i.start(n),i.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(1750,n),i.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),i.connect(r),r.connect(this.ctx.destination),i.start(n),i.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((i,r)=>{let o=t+r*.12,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=e?"triangle":"sine",a.frequency.setValueAtTime(i,o),l.gain.setValueAtTime(.14,o),l.gain.exponentialRampToValueAtTime(.001,o+.3),a.connect(l),l.connect(this.ctx.destination),a.start(o),a.stop(o+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++){let l=a/this.ctx.sampleRate;n[a]=(Math.random()*2-1)*Math.exp(-l*26)*.6+Math.sin(2*Math.PI*1860*l)*Math.exp(-l*14)*.25+Math.sin(2*Math.PI*2740*l)*Math.exp(-l*18)*.18}let i=this.ctx.createBufferSource();i.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let o=this.ctx.createGain();o.gain.setValueAtTime(.5,e),i.connect(r),r.connect(o),o.connect(this.ctx.destination),i.start(e),[98,98,130.8].forEach((a,l)=>{if(!this.ctx)return;let c=e+.05+l*.13,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type="sawtooth",u.frequency.setValueAtTime(a,c),u.frequency.linearRampToValueAtTime(a*.94,c+.11),f.gain.setValueAtTime(1e-4,c),f.gain.exponentialRampToValueAtTime(.16,c+.02),f.gain.exponentialRampToValueAtTime(.001,c+.12);let h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.value=700,u.connect(h),h.connect(f),f.connect(this.ctx.destination),u.start(c),u.stop(c+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,o)=>{if(!this.ctx)return;let a=e+o*.11,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle",l.frequency.setValueAtTime(r,a),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(.2,a+.015),c.gain.exponentialRampToValueAtTime(.001,a+.45),l.connect(c),c.connect(this.ctx.destination),l.start(a),l.stop(a+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=600,t.connect(i),i.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},lf="wrath_pinball_best_v1";function uh(){try{let s=window.localStorage.getItem(lf),e=s?parseInt(s,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Cl(s){try{window.localStorage.setItem(lf,String(Math.floor(s)))}catch{}}function af(){return{mode:"attract",time:0,score:0,best:uh(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:li.map(s=>({id:s.id,side:s.side,angle:s.restAngle,prevAngle:s.restAngle,omega:0,pressed:!1})),bumperFlash:vi.map(()=>0),targetDown:bi.map(()=>!1),targetFlash:bi.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:Ti.map(()=>0),godFlash:Ke.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:un.x,y:un.y,heading:0,phase:0,t:0,dur:ch,fromX:un.x,fromY:un.y,toX:un.x,toY:un.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1},labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function Pl(s,e,t,n,i,r){let o=i-t,a=r-n,l=o*o+a*a,c=0;return l>1e-6&&(c=Math.max(0,Math.min(1,((s-t)*o+(e-n)*a)/l))),{cx:t+c*o,cy:n+c*a,t:c}}function zy({hud:s,onStart:e,onSound:t}){let n=Ke[Math.max(0,Math.min(9,s.realm-1))],i="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",r={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,bt.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,bt.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,bt.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:i,flexShrink:0}}),(0,bt.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${n.cssPrimary}44`},children:[(0,bt.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,bt.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,bt.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${n.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,bt.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:i,flexShrink:0}})]}),(0,bt.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,bt.jsxs)("div",{style:{fontFamily:'"Courier New", ui-monospace, monospace',fontSize:11,fontWeight:700,color:"#d9c28a",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:["BEST ",s.best>0?Math.round(s.best).toLocaleString("en-US"):"---",s.summits>0?` \xB7 \u2605${s.summits}`:""]}),(0,bt.jsxs)("div",{style:{display:"flex",gap:5,flexShrink:0},children:[(0,bt.jsx)("button",{type:"button",style:r,onClick:e,children:"New"}),(0,bt.jsx)("button",{type:"button",style:r,onClick:t,children:s.sound?"Sound On":"Muted"})]})]}),(0,bt.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${n.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${n.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,bt.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,bt.jsx)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:Math.round(s.score).toLocaleString("en-US")}),(0,bt.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:s.tilted?"#ff4d4d":n.cssPrimary,textShadow:`0 0 7px ${n.cssPrimary}aa`,whiteSpace:"nowrap"},children:s.tilted?"TILT!":`LVL ${n.level}/10 ${n.name}`})]}),(0,bt.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,bt.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,bt.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,s.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${n.cssPrimary}, ${n.cssAccent})`,boxShadow:`0 0 8px ${n.cssPrimary}`,transition:"width 120ms linear"}})}),(0,bt.jsx)("span",{style:{fontSize:10,fontWeight:800,color:s.pegasusActive?"#fff5a8":s.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:s.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(s.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-s.pegasusCharge))}`}),(0,bt.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",s.ballNum,"/",s.maxBalls]}),s.mult>1&&(0,bt.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[s.mult,"X"]})]})]})]})}function Vy(){let s=Kt(null),e=Kt(null),t=Kt(null),n=Kt(af()),i=Kt(null),r=Kt(!1),o=Kt(new hh),a=Kt(new Map),l=Kt({L:!1,R:!1}),[c,u]=rs(!1),[f,h]=rs({score:0,best:uh(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),p=gn(()=>{let C=n.current,_=l.current.L,F=l.current.R;a.current.forEach(Y=>{Y==="L"&&(_=!0),Y==="R"&&(F=!0)}),C.tilted&&(_=!1,F=!1);let O=!1,U=!1;for(let Y of C.flippers){let H=Y.side==="L"?_:F;H&&!Y.pressed&&(O=!0),!H&&Y.pressed&&(U=!0),Y.pressed=H}O?o.current.flipper(!0):U&&o.current.flipper(!1)},[]),g=gn(()=>{a.current.clear(),l.current.L=!1,l.current.R=!1;let C=n.current;for(let _ of C.flippers)_.pressed=!1},[]),y=gn((C,_,F,O=1.8)=>{let U=n.current;U.bannerText=C,U.bannerSub=_,U.bannerColor=F,U.bannerT=O},[]),m=gn((C=!0)=>{let _=n.current,F={id:_.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};_.balls.push(F),C&&(_.autoLaunchTimer=.42)},[]),d=gn((C=1)=>{let _=n.current,F=!1;for(let O of _.balls)O.shooter&&(O.shooter=!1,O.vy=-(1020+C*240+Math.random()*80),O.vx=-15,F=!0);F&&(_.sisyphusPush=1,_.sisyphusReturn=0,_.plungerPull=0,_.plungerCharging=!1,o.current.launch())},[]),M=gn(()=>{o.current.unlock();let C=Math.max(n.current.best,uh()),_=af();_.mode="playing",_.best=C,_.camY=2225,n.current=_,globalThis.__wrathGame=_,m(!0),y("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",Ke[0].cssPrimary,2)},[m,y]),T=gn(C=>{let _=n.current;if(!_.labyrinthActive)return;_.labyrinthActive=!1,_.labyrinthCooldown=12;let F=_.balls.find(O=>O.id===_.labyrinthBallId)??_.balls.find(O=>!O.dead);C&&(_.score+=15e3*_.mult,_.score>_.best&&(_.best=_.score,Cl(_.best)),_.labyrinthShield=3,y("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),o.current.labyrinthTone(!0)),F&&(F.x=en.x,F.y=en.y-6,F.vx=(Math.random()-.5)*60,F.vy=-980,F.stuckT=0,F.stuckX=F.x,F.stuckY=F.y,F.rampCooldown=Math.max(F.rampCooldown,.6)),i.current?.spawnBurst(en.x,en.y,16769658,22,4.5),_.lightningFlash=.6,u(!1),r.current=!1},[y]),E=gn(()=>{o.current.enabled=!o.current.enabled,o.current.enabled&&o.current.unlock(),h(C=>({...C,sound:o.current.enabled}))},[]),S=gn(C=>{let _=n.current;if(!(_.mode!=="playing"||_.tilted)){_.tiltCount+=1,_.tiltDecay=3.5,_.shakeX=C*10,_.shakeY=-6,_.shakeT=.16;for(let F of _.balls)!F.shooter&&!F.pegasusCarry&&(F.vx+=C*115,F.vy-=75);_.tiltCount>=3?(_.tilted=!0,g(),y("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):y("NUDGE!",_.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[g,y]),b=gn(C=>{let _=n.current,F=_.pegasus;F.cooldown>0||C.pegasusCarry||(F.cooldown=4.5,F.charge+=1,F.active=!0,F.carryBallId=C.id,F.x=C.x,F.y=C.y,F.z=2.6,C.pegasusCarry=!0,C.pegasusTargetY=Math.max(135,C.y-500),C.vx=0,C.vy=-440,o.current.pegasusSwoop(),i.current?.spawnBurst(C.x,C.y,16771189,18,4.5),F.charge>=2?(F.charge=0,_.mult=Math.min(8,_.mult+1),_.score+=5e4*_.mult,_.score>_.best&&(_.best=_.score,Cl(_.best)),y("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${_.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(_.score+=2e4*_.mult,_.score>_.best&&(_.best=_.score,Cl(_.best)),y("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[y]),x=gn(C=>{C.preventDefault(),o.current.unlock();let _=n.current;if(_.mode==="attract"||_.mode==="gameover"){M();return}let F=s.current;if(!F)return;try{F.setPointerCapture(C.pointerId)}catch{}let O=F.getBoundingClientRect(),U=(C.clientX-O.left)/Math.max(1,O.width),Y=(C.clientY-O.top)/Math.max(1,O.height);if(_.balls.some(Z=>Z.shooter)&&d(1),Y<.22){S(U<.5?-1:1);return}let H=U<.5?"L":"R";a.current.set(C.pointerId,H),p()},[M,d,S,p]),v=gn(C=>{a.current.has(C.pointerId)&&(a.current.delete(C.pointerId),p())},[p]);return Vi(()=>{let C=U=>{o.current.unlock();let Y=n.current;U.code==="ShiftLeft"||U.code==="ArrowLeft"||U.code==="KeyZ"?(l.current.L=!0,p()):U.code==="ShiftRight"||U.code==="ArrowRight"||U.code==="Slash"?(l.current.R=!0,p()):U.code==="Space"||U.code==="Enter"?Y.mode!=="playing"?M():d(1):U.code==="KeyX"?S(-1):U.code==="Period"&&S(1)},_=U=>{U.code==="ShiftLeft"||U.code==="ArrowLeft"||U.code==="KeyZ"?(l.current.L=!1,p()):(U.code==="ShiftRight"||U.code==="ArrowRight"||U.code==="Slash")&&(l.current.R=!1,p())},F=U=>{U.touches.length===0&&(a.current.clear(),p())},O=()=>{document.hidden&&g()};return window.addEventListener("keydown",C),window.addEventListener("keyup",_),window.addEventListener("blur",g),window.addEventListener("touchend",F,{passive:!0}),window.addEventListener("touchcancel",g,{passive:!0}),document.addEventListener("visibilitychange",O),()=>{window.removeEventListener("keydown",C),window.removeEventListener("keyup",_),window.removeEventListener("blur",g),window.removeEventListener("touchend",F),window.removeEventListener("touchcancel",g),document.removeEventListener("visibilitychange",O)}},[p,g,M,d,S]),Vi(()=>{let C=e.current,_=t.current,F=s.current;if(!C||!_||!F)return;let O=null;try{O=new Rl(C),i.current=O,globalThis.__wrathWebGL=!0}catch(G){console.error("WebGL init failed:",G),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let U=new ResizeObserver(()=>{let G=F.getBoundingClientRect(),P=Math.max(1,Math.floor(G.width)),re=Math.max(1,Math.floor(G.height));O?.resize(P,re);let q=Math.min(window.devicePixelRatio||1,2);_.width=Math.floor(P*q),_.height=Math.floor(re*q)});U.observe(F);let Y=0,H=performance.now(),Z=0,V=G=>{let P=n.current;P.score+=G*P.mult,P.score>P.best&&(P.best=P.score,Cl(P.best))},k=G=>{let P=n.current;P.time+=G;for(let N=0;N<P.bumperFlash.length;N++)P.bumperFlash[N]=Math.max(0,P.bumperFlash[N]-G*4.5);for(let N=0;N<P.targetFlash.length;N++)P.targetFlash[N]=Math.max(0,P.targetFlash[N]-G*4);for(let N=0;N<P.slingFlash.length;N++)P.slingFlash[N]=Math.max(0,P.slingFlash[N]-G*5);for(let N=0;N<P.checkpointFlash.length;N++)P.checkpointFlash[N]=Math.max(0,P.checkpointFlash[N]-G*3);for(let N=0;N<P.checkpointCooldown.length;N++)P.checkpointCooldown[N]=Math.max(0,P.checkpointCooldown[N]-G);for(let N=0;N<P.rampFlash.length;N++)P.rampFlash[N]=Math.max(0,P.rampFlash[N]-G*2.2);for(let N=0;N<P.godFlash.length;N++)P.godFlash[N]=Math.max(0,P.godFlash[N]-G*2.8);P.lightningFlash=Math.max(0,P.lightningFlash-G*1.4),P.realmFlash=Math.max(0,P.realmFlash-G*1.8),P.bannerT>0&&(P.bannerT=Math.max(0,P.bannerT-G)),P.pegasus.cooldown>0&&(P.pegasus.cooldown=Math.max(0,P.pegasus.cooldown-G)),P.odyssey.cooldown>0&&(P.odyssey.cooldown=Math.max(0,P.odyssey.cooldown-G));{let N=P.odyssey;if(N.phase===0){let D=un.x+Math.sin(P.time*.5)*26,ee=un.y+Math.cos(P.time*.37)*10,A=D-N.x;N.x+=(D-N.x)*Math.min(1,G*3),N.y+=(ee-N.y)*Math.min(1,G*3);let $=(A>=0?0:Math.PI)-N.heading;for(;$>Math.PI;)$-=Math.PI*2;for(;$<-Math.PI;)$+=Math.PI*2;N.heading+=$*Math.min(1,G*2.5),N.rowRate=1,N.carry=!1}else if(N.phase===1){N.t+=G;let D=Math.min(1,N.t/N.dur),ee=D*D*(3-2*D),A=N.toX-N.fromX,I=N.toY-N.fromY,$=Math.hypot(A,I)||1,ie=Math.sin(D*Math.PI)*Math.min(70,$*.18)*(N.toX>=N.fromX?-1:1),j=N.fromX+A*ee+-I/$*ie,oe=N.fromY+I*ee+A/$*ie,ue=j-N.x,Te=oe-N.y;ue*ue+Te*Te>.01&&(N.heading=Math.atan2(Te,ue)),N.x=j,N.y=oe,N.rowRate=2.6,N.carry=!0;let Ee=P.balls.find(Ve=>Ve.id===N.ballId);Ee&&!Ee.dead&&(Ee.x=N.x+7,Ee.y=N.y,Ee.vx=0,Ee.vy=0,Ee.z=.92,Ee.odysseyCarry=!0),D>=1&&(Ee&&!Ee.dead&&(Ee.odysseyCarry=!1,Ee.x=N.destX,Ee.y=N.destY,Ee.z=0,Ee.vx=(Math.random()-.5)*120,Ee.vy=N.destName==="OLYMPUS"?-150:190,Ee.stuckT=0,Ee.stuckX=Ee.x,Ee.stuckY=Ee.y,Ee.boxT=0,Ee.boxMinX=Ee.boxMaxX=Ee.x,Ee.boxMinY=Ee.boxMaxY=Ee.y,Ee.rampCooldown=Math.max(Ee.rampCooldown,.8),O?.spawnBurst(Ee.x,Ee.y,8382719,18,4)),N.ballId=null,N.carry=!1,N.cooldown=Kd,N.phase=2,N.t=0,N.dur=1.3,N.fromX=N.x,N.fromY=N.y,y(`LANDED AT ${N.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{N.t+=G;let D=Math.min(1,N.t/N.dur),ee=D*D*(3-2*D),A=un.x+Math.sin(P.time*.5)*26,I=un.y+Math.cos(P.time*.37)*10,$=N.fromX+(A-N.fromX)*ee,ie=N.fromY+(I-N.fromY)*ee,j=$-N.x,oe=ie-N.y;j*j+oe*oe>.01&&(N.heading=Math.atan2(oe,j)),N.x=$,N.y=ie,N.rowRate=1.6,D>=1&&(N.phase=0,N.t=0)}}if(P.shakeT>0&&(P.shakeT=Math.max(0,P.shakeT-G),P.shakeT<=0&&(P.shakeX=0,P.shakeY=0)),P.tiltDecay>0&&(P.tiltDecay-=G,P.tiltDecay<=0&&(P.tiltCount=Math.max(0,P.tiltCount-1))),P.mode==="attract"){let N=(Math.sin(P.time*.28-Math.PI*.5)+1)*.5;P.camY=2160-N*1780,P.activeRealm=ao(P.camY).level,P.pegasus.wingPhase+=G*7.2,P.pegasus.x=197+Math.sin(P.time*.9)*115,P.pegasus.y=P.camY-120+Math.cos(P.time*1.1)*45,P.pegasus.z=3.6+Math.sin(P.time*2.2)*.45,P.pegasus.heading=Math.cos(P.time*.9)*.42;return}if(P.autoLaunchTimer>0&&(P.autoLaunchTimer-=G,P.plungerPull=Math.min(1,(.42-P.autoLaunchTimer)*2.4),P.autoLaunchTimer<=0&&d(1)),P.labyrinthActive){P.labyrinthTime+=G;return}let re=8,q=G/re,le=570;for(let N=0;N<re;N++){for(let D=0;D<P.flippers.length;D++){let ee=P.flippers[D],A=li[D];ee.prevAngle=ee.angle;let I=ee.pressed?A.upAngle:A.restAngle,$=ee.pressed?25:14,ie=I-ee.angle,j=$*q;Math.abs(ie)<=j?ee.angle=I:ee.angle+=Math.sign(ie)*j,ee.omega=(ee.angle-ee.prevAngle)/q}for(let D of P.balls){if(D.dead)continue;if(D.odysseyCarry){D.vx=0,D.vy=0,D.z=.92;continue}if(D.pegasusCarry){D.x+=(197-D.x)*Math.min(1,q*6),D.y-=520*q,D.vx=0,D.vy=-520,P.pegasus.x=D.x,P.pegasus.y=D.y-10,P.pegasus.z=3.2,P.pegasus.heading=0,D.y<=D.pegasusTargetY&&(D.pegasusCarry=!1,D.vy=-260,D.vx=(Math.random()-.5)*90,P.pegasus.active=!1,P.pegasus.carryBallId=null,O?.spawnBurst(D.x,D.y,16771189,16,4));continue}if(D.rampId!==null){let A=Ti[D.rampId];D.rampDist+=A.speed*q;let I=ky(D.rampId,D.rampDist);D.x=I.x,D.y=I.y,D.z=I.z,D.vx=0,D.vy=A.kind==="climb"?-A.speed:A.speed,P.rampFlash[D.rampId]=Math.max(P.rampFlash[D.rampId],.85),N===0&&Math.random()<.4&&O?.spawnBurst(D.x,D.y,A.color,1,2),I.done&&(D.rampId=null,D.rampDist=0,D.z=0,D.vx=A.exitVx,D.vy=A.exitVy,D.rampCooldown=1.2,O?.spawnBurst(D.x,D.y,A.color,10,3));continue}if(D.rampCooldown>0&&(D.rampCooldown=Math.max(0,D.rampCooldown-q)),D.z=0,D.shooter){D.x=776*.5,D.y=2436,D.vx=0,D.vy=0;continue}D.vy+=le*q;let ee=Math.hypot(D.vx,D.vy);if(ee>1380){let A=1380/ee;D.vx*=A,D.vy*=A}if(D.x+=D.vx*q,D.y+=D.vy*q,D.rampCooldown<=0){for(let A of Ti){let I=D.x-A.mouthX,$=D.y-A.mouthY;if(I*I+$*$<=A.mouthR*A.mouthR&&(A.minVy===0?Math.hypot(D.vx,D.vy)>=90:D.vy<=A.minVy)){D.rampId=A.id,D.rampDist=0,P.rampFlash[A.id]=1,V(A.points),o.current.rampRide(A.kind),O?.spawnBurst(A.mouthX,A.mouthY,A.color,12,3.5),y(A.name,A.subtitle,A.cssColor,2);break}}if(D.rampId!==null)continue}if(P.labyrinthCooldown<=0&&!P.labyrinthActive&&Math.hypot(D.x-en.x,D.y-en.y)<en.r+9.5*.4){P.labyrinthActive=!0,P.labyrinthBallId=D.id,P.labyrinthTime=0,D.vx=0,D.vy=0,D.x=en.x,D.y=en.y,o.current.labyrinthTone(!1),O?.spawnBurst(en.x,en.y,13935671,18,3.5),y("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2);continue}{let A=P.odyssey;if(A.phase===0&&A.cooldown<=0&&P.mode==="playing"&&!D.dead&&!D.shooter&&!D.pegasusCarry&&D.rampId===null&&Math.hypot(D.x-A.x,D.y-A.y)<$d){let I=Math.floor(Math.random()*is.length);I===A.lastDrop&&(I=(I+1+Math.floor(Math.random()*(is.length-1)))%is.length),Math.abs(is[I].y-D.y)<160&&(I=(I+3)%is.length),A.lastDrop=I;let $=is[I];A.phase=1,A.t=0,A.dur=ch,A.fromX=A.x,A.fromY=A.y,A.destName=$.name,A.destX=$.x,A.destY=$.y,A.toX=$.x-7,A.toY=$.y,A.ballId=D.id,A.carry=!0,D.odysseyCarry=!0,D.vx=0,D.vy=0,D.x=A.x+7,D.y=A.y,D.z=.92,D.stuckT=0,V(500),o.current.odysseyVoyage(),O?.spawnBurst(A.x,A.y,8382719,16,3.5),y("ODYSSEY VOYAGE! +500",`SAILING TO ${$.name}!`,"#7fe8ff",1.6);continue}}for(let A of co)Math.abs(D.x-A.x)<A.w*.5+9.5*.5&&Math.abs(D.y-A.y)<A.h*.5&&(D.vy=Math.min(D.vy-1800*q,A.vy),D.vx+=A.vx*q*4,N===0&&Math.random()<.35&&O?.spawnBurst(D.x,D.y,Ke[A.realm-1].primary,2,2.2));if(!D.shooter&&!D.pegasusCarry&&D.rampId===null){for(let A of wh)if(D.x>=A.x1&&D.x<=A.x2&&D.y>=A.y1&&D.y<=A.y2){D.vy>Hl&&(D.vy=Math.max(Hl,D.vy-Rh*q)),D.vx+=(A.side<0?1:-1)*60*q,P.phalanxCooldown<=0&&(P.phalanxCooldown=Ah,P.phalanxFlash=1,V(300),o.current.phalanx(),y("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),O?.spawnBurst(D.x,D.y,14726734,12,3.2));break}}for(let A=0;A<sr.length;A++){let I=sr[A];D.y<I.y-165&&D.vy<-80&&!P.checkpointArmed[A]&&P.checkpointCooldown[A]<=0&&(P.checkpointArmed[A]=!0,P.checkpointFlash[A]=.8),P.checkpointArmed[A]&&D.vy>0&&D.x>=I.x1-9.5&&D.x<=I.x2+9.5&&D.y+9.5>=I.y-6&&D.y-9.5<=I.y+10&&(D.y=I.y-9.5-6,D.vy=-Math.max(460,Math.abs(D.vy)*.85),D.vx+=(Math.random()-.5)*110,P.checkpointArmed[A]=!1,P.checkpointCooldown[A]=4,P.checkpointFlash[A]=1,V(2500),o.current.bumper(420),O?.spawnBurst(D.x,I.y,Ke[I.realm-1].primary,10,3))}for(let A of lo){let{cx:I,cy:$}=Pl(D.x,D.y,A.x1,A.y1,A.x2,A.y2),ie=D.x-I,j=D.y-$,oe=Math.hypot(ie,j);if(oe<9.5&&oe>1e-5){let ue=ie/oe,Te=j/oe;D.x=I+ue*9.5,D.y=$+Te*9.5;let Ee=D.vx*ue+D.vy*Te;if(Ee<0){let Ve=A.rest??.55;D.vx-=(1+Ve)*Ee*ue,D.vy-=(1+Ve)*Ee*Te,A.sling&&A.slingId!==void 0&&Math.abs(Ee)>65&&(D.vx+=ue*380,D.vy+=Te*380-110,P.slingFlash[A.slingId]=1,V(1200),o.current.bumper(310),O?.spawnBurst(I,$,Ke[P.activeRealm-1].primary,6,2.5))}}}for(let A=0;A<P.flippers.length;A++){let I=li[A],$=P.flippers[A],ie=I.px+Math.cos($.angle)*I.len,j=I.py+Math.sin($.angle)*I.len,{cx:oe,cy:ue,t:Te}=Pl(D.x,D.y,I.px,I.py,ie,j),Ee=I.rBase+(I.rTip-I.rBase)*Te,Ve=9.5+Ee,X=D.x-oe,wt=D.y-ue,st=Math.hypot(X,wt);if(st<Ve&&st>1e-5){let pt=X/st,we=wt/st;D.x=oe+pt*(Ve+.3),D.y=ue+we*(Ve+.3);let At=oe-I.px,Ze=ue-I.py,Qe=-$.omega*Ze,B=$.omega*At,w=D.vx-Qe,ne=D.vy-B,_e=w*pt+ne*we,ge=$.pressed&&Math.abs($.omega)<1.5&&Math.abs($.angle-I.upAngle)<.06&&we<-.2;if(_e<0){let Re=Math.abs($.omega)>2?.85:.42;if(ge&&(Re=.1),D.vx-=(1+Re)*_e*pt,D.vy-=(1+Re)*_e*we,I.side==="L"&&$.omega<-4||I.side==="R"&&$.omega>4){let Le=230+Te*290;D.vx+=pt*Le*.55,D.vy=Math.min(D.vy-Le*.88,-680-Te*340)}else Te<.25&&Math.hypot(D.vx,D.vy)<95&&!$.pressed&&(D.vx+=(I.side==="L"?1:-1)*55)}if(ge){let Re=Math.cos($.angle),Le=Math.sin($.angle),de=D.vx*Re+D.vy*Le;Math.abs(de)<260&&(D.vx-=Re*de*.16,D.vy-=Le*de*.16)}}}for(let A=0;A<vi.length;A++){let I=vi[A],$=D.x-I.x,ie=D.y-I.y,j=Math.hypot($,ie),oe=9.5+I.r;if(j<oe&&j>1e-5){let ue=$/j,Te=ie/j;D.x=I.x+ue*(oe+.5),D.y=I.y+Te*(oe+.5),D.vx=ue*I.kick,D.vy=Te*I.kick-(I.kind==="anvil"?210:75),P.bumperFlash[A]=1,P.godFlash[I.realm-1]=1,V(I.points),o.current.bumper(Ke[I.realm-1].noteHz*1.4),O?.spawnBurst(I.x+ue*I.r,I.y+Te*I.r,Ke[I.realm-1].primary,8,3.2),A===rr&&(V(2500),P.prometheusFlash=1,P.prometheusPeck=1,o.current.eagleSquawk(),O?.spawnBurst(I.x,I.y-10,16761418,14,3.6),y("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let A=0;A<bi.length;A++){let I=bi[A];if(I.kind==="drop"&&P.targetDown[A])continue;let $=Math.max(I.w,I.h)*.48,ie=Math.min(I.w,I.h)*.5,j=I.w>I.h,oe=j?Math.cos(I.angle):-Math.sin(I.angle),ue=j?Math.sin(I.angle):Math.cos(I.angle),{cx:Te,cy:Ee}=Pl(D.x,D.y,I.x-oe*$,I.y-ue*$,I.x+oe*$,I.y+ue*$),Ve=D.x-Te,X=D.y-Ee,wt=ie+9.5;if(Ve*Ve+X*X<wt*wt){let st=Math.max(1e-4,Math.hypot(Ve,X)),pt=Ve/st,we=X/st;if(I.x<90&&pt<.25?(pt=.92,we=we*.35):I.x>300&&pt>-.25&&(pt=-.92,we=we*.35),D.x=Te+pt*(wt+.8),D.y=Ee+we*(wt+.8),D.vx=pt*420,D.vy=we*420,P.targetFlash[A]=1,V(I.points),I.kind==="pegasus")b(D);else if(I.kind==="crown")P.summits+=1,P.mult=Math.min(8,P.mult+1),P.lightningFlash=1,P.realmFlash=1,o.current.zeusThunder(),O?.spawnBurst(I.x,I.y,16771189,24,5.5),y("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*P.mult).toLocaleString()} \xB7 ${P.mult}X`,"#ffe97d",3),P.godFlash[9]=1,D.gold=!0,D.vx=220,D.vy=180;else if(I.kind==="shield")P.checkpointArmed=[!0,!0,!0,!0],o.current.realmUp(Ke[7].noteHz),O?.spawnBurst(I.x,I.y,Ke[7].primary,12,3.5),y("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",Ke[7].cssPrimary,1.8);else if(I.kind==="drop"){P.targetDown[A]=!0,o.current.bumper(Ke[I.realm-1].noteHz*1.8),O?.spawnBurst(I.x,I.y,Ke[I.realm-1].primary,10,3);let At=bi.map((Ze,Qe)=>({d:Ze,idx:Qe})).filter(Ze=>Ze.d.kind==="drop"&&Ze.d.realm===I.realm);At.every(Ze=>P.targetDown[Ze.idx])&&(V(25e3),y(`${Ke[I.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",Ke[I.realm-1].cssPrimary,1.6),At.forEach(Ze=>P.targetDown[Ze.idx]=!1))}}}D.x<22+9.5&&(D.x=22+9.5,D.vx=Math.abs(D.vx)*.6),D.x>404-9.5&&(D.x=404-9.5,D.vx=-Math.abs(D.vx)*.6),D.y<24&&(D.y=24,D.vy=Math.abs(D.vy)*.6),D.y>2535&&(D.dead=!0)}}for(let N of P.balls){let D=!1;for(let ee=0;ee<P.flippers.length&&!D;ee++){let A=P.flippers[ee];if(!A.pressed)continue;let I=li[ee],$=I.px+Math.cos(A.angle)*I.len,ie=I.py+Math.sin(A.angle)*I.len,{cx:j,cy:oe}=Pl(N.x,N.y,I.px,I.py,$,ie);(Math.hypot(N.x-j,N.y-oe)<55||Math.hypot(N.x-I.px,N.y-I.py)<55)&&(D=!0)}if(D||N.dead||N.shooter||N.pegasusCarry||N.odysseyCarry||N.rampId!==null||P.labyrinthActive){N.stuckT=0,N.stuckX=N.x,N.stuckY=N.y,N.boxT=0,N.boxMinX=N.boxMaxX=N.x,N.boxMinY=N.boxMaxY=N.y;continue}if(Math.hypot(N.x-N.stuckX,N.y-N.stuckY)>32?(N.stuckX=N.x,N.stuckY=N.y,N.stuckT=0):N.stuckT+=G,N.stuckT>=.9){let ee=N.x<197?1:-1,A=!1;for(let I of li)Math.abs(N.y-(I.py-8))<26&&Math.abs(N.x-I.px)<92&&Math.abs(N.x-I.px)>8&&(I.side==="L"?N.x<I.px:N.x>I.px)&&(A=!0);if(A){let I=li.find($=>Math.abs(N.y-($.py-8))<26&&Math.abs(N.x-$.px)<92&&($.side==="L"?N.x<$.px:N.x>$.px));I&&(N.x=I.side==="L"?I.px+44:I.px-44,N.y=I.py+34),N.vx=ee*200,N.vy=220}else N.x=Math.max(22+9.5+10,Math.min(372-9.5-10,N.x+ee*14)),N.y=Math.max(55,N.y-8),N.vx=ee*280,N.vy=-260;N.stuckT=0,N.stuckX=N.x,N.stuckY=N.y,N.boxT=0,N.boxMinX=N.boxMaxX=N.x,N.boxMinY=N.boxMaxY=N.y,O?.spawnBurst(N.x,N.y,Ke[P.activeRealm-1].primary,6,2.2)}}P.sisyphusPush>0?(P.sisyphusPush=Math.max(0,P.sisyphusPush-G*2.6),P.sisyphusPush===0&&(P.sisyphusReturn=1)):P.sisyphusReturn>0&&(P.sisyphusReturn=Math.max(0,P.sisyphusReturn-G*.55)),P.prometheusFlash=Math.max(0,P.prometheusFlash-G*1.6),P.prometheusPeck=Math.max(0,P.prometheusPeck-G*1.2),P.labyrinthCooldown>0&&(P.labyrinthCooldown=Math.max(0,P.labyrinthCooldown-G)),P.phalanxCooldown>0&&(P.phalanxCooldown=Math.max(0,P.phalanxCooldown-G)),P.phalanxFlash>0&&(P.phalanxFlash=Math.max(0,P.phalanxFlash-G*1.4)),P.labyrinthShield>0&&(P.labyrinthShield=Math.max(0,P.labyrinthShield-G));let te=P.godAttack,Pe=P.balls.find(N=>!N.dead&&!N.shooter),xe=P.balls.find(N=>!N.dead&&!N.shooter&&!N.pegasusCarry&&N.rampId===null);if(!P.labyrinthActive){if(te.phase==="idle"){if(Pe&&(te.cooldown-=G,te.cooldown<=0)){let N=xe??Pe,D=ao(N.y).level,ee=ho[D-1],A=Ke[D-1];te.level=D,te.phase="charge",te.dur=.75,te.timer=te.dur,te.originX=ee.x,te.originY=ee.y,te.targetX=Math.max(58,Math.min(336,N.x)),te.targetY=Math.max(A.yTop+45,Math.min(A.yBot-45,N.y)),te.projX=ee.x,te.projY=te.targetY,te.hitApplied=!1,P.godFlash[D-1]=1,o.current.godPower(D,!1),y(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][D-1],`${A.name} CHARGES POWER\u2026`,A.cssPrimary,1.1)}}else if(te.phase==="charge")te.timer-=G,P.godFlash[te.level-1]=1,te.timer<=0&&(te.phase="fire",te.dur=te.level===8?1.8:1.2,te.timer=te.dur,te.hitApplied=!1,o.current.godPower(te.level,!0),O?.spawnBurst(te.originX,te.originY,Ke[te.level-1].primary,14,3.5),te.level===7&&(P.shakeX=8,P.shakeY=6,P.shakeT=.24),te.level===10&&(P.lightningFlash=.95),y(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][te.level-1],`${Ke[te.level-1].name} ATTACKS \u2014 DODGE!`,Ke[te.level-1].cssAccent,1.4));else if(te.phase==="fire"){te.timer-=G;let N=Math.max(0,Math.min(1,1-te.timer/te.dur));P.godFlash[te.level-1]=Math.max(P.godFlash[te.level-1],.85);let ee=P.labyrinthShield>0?void 0:xe;if(te.level===2||te.level===4||te.level===6)te.projX=390-N*380,te.projY=te.targetY,ee&&!te.hitApplied&&Math.abs(ee.x-te.projX)<34&&Math.abs(ee.y-te.projY)<(te.level===6?32:85)&&(te.hitApplied=!0,ee.vx-=250,ee.vy+=te.level===6?140:40,O?.spawnBurst(ee.x,ee.y,Ke[te.level-1].primary,12,2.8));else if(te.level===5)te.projX=te.targetX,te.projY=te.targetY,ee&&!te.hitApplied&&N<.55&&Math.abs(ee.y-te.targetY)<34&&(te.hitApplied=!0,ee.vx+=230,ee.vy-=90,O?.spawnBurst(ee.x,ee.y,Ke[4].primary,12,2.8));else if(te.level===1)ee&&ee.y>2200&&(ee.vy+=240*G);else if(te.level===3||te.level===7){let A=30+N*180;if(ee&&!te.hitApplied&&Math.hypot(ee.x-te.targetX,ee.y-te.targetY)<A){te.hitApplied=!0;let I=ee.x<197?1:-1;ee.vx+=I*200,ee.vy+=te.level===3?120:-130}}else if(te.level===8)ee&&ee.vy<0&&ee.x>=136&&ee.x<=258&&Math.abs(ee.y-525)<16&&(ee.y=542,ee.vy=Math.abs(ee.vy)*.75+140,ee.vx+=(ee.x<197?-1:1)*140,O?.spawnBurst(ee.x,525,Ke[7].primary,8,2.5));else if(te.level===9){if(ee&&Math.hypot(ee.x-te.targetX,ee.y-te.targetY)<130){let A=Math.atan2(ee.y-te.targetY,ee.x-te.targetX)+Math.PI*.5;ee.vx+=Math.cos(A)*300*G,ee.vy+=Math.sin(A)*220*G}}else te.level===10&&ee&&!te.hitApplied&&N<.35&&Math.hypot(ee.x-te.targetX,ee.y-te.targetY)<62&&(te.hitApplied=!0,ee.vy=Math.max(ee.vy+320,300),ee.vx+=(Math.random()-.5)*180,O?.spawnBurst(ee.x,ee.y,16771189,18,4.2));te.timer<=0&&(te.phase="idle",te.level=0,te.cooldown=1.55+Math.random()*1)}}let Ce=P.balls.filter(N=>!N.dead);Ce.length<P.balls.length&&(P.balls=Ce,P.balls.length===0&&(o.current.drain(),P.tilted=!1,P.tiltCount=0,P.ballNum<P.maxBalls?(P.ballNum+=1,m(!0),y(`BALL ${P.ballNum} OF ${P.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(P.mode="gameover",y("GAME OVER",`FINAL SCORE ${Math.round(P.score).toLocaleString("en-US")}`,"#ff7b54",6))));let Xe=P.camY;if(P.balls.length>0){let N=2500;for(let ee of P.balls)ee.y<N&&(N=ee.y);Xe=Math.max(320,Math.min(2235,N-100));let D=ao(N);if(D.level!==P.activeRealm){let ee=D.level>P.activeRealm;P.activeRealm=D.level,ee&&(P.realmFlash=1,D.level===10?(P.lightningFlash=.9,o.current.zeusThunder()):o.current.realmUp(D.noteHz),D.level>P.highestRealm&&(P.highestRealm=D.level,V(D.level*5e3)),P.odyssey.phase===1&&P.odyssey.carry||y(`LVL ${D.level} \xB7 ${D.name}`,D.title,D.cssPrimary,1.7))}}if(P.camY+=(Xe-P.camY)*Math.min(1,G*6.8),P.pegasus.wingPhase+=G*(P.pegasus.active?15:6.5),!P.pegasus.active){let N=197+Math.sin(P.time*.85)*125,D=Math.max(150,P.camY-210+Math.cos(P.time*1.05)*40);P.pegasus.x+=(N-P.pegasus.x)*Math.min(1,G*3),P.pegasus.y+=(D-P.pegasus.y)*Math.min(1,G*3),P.pegasus.z=3.8+Math.sin(P.time*2.4)*.45,P.pegasus.heading=Math.cos(P.time*.85)*.45}},J=()=>{let G=_.getContext("2d");if(!G)return;let P=_.width,re=_.height,q=Math.min(window.devicePixelRatio||1,2);G.clearRect(0,0,P,re);let le=n.current,te=Ke[Math.max(0,Math.min(9,le.activeRealm-1))],Pe=P-16*q,xe=26*q,Ce=re-30*q,Xe=Math.max(60,Ce-xe);G.save(),G.fillStyle="rgba(8, 10, 18, 0.62)",G.strokeStyle="rgba(218, 180, 92, 0.45)",G.lineWidth=1*q,G.beginPath(),G.roundRect(Pe-8*q,xe-8*q,16*q,Xe+16*q,8*q),G.fill(),G.stroke();for(let N=0;N<10;N++){let D=1-N/9,ee=xe+D*Xe,A=le.activeRealm===N+1;G.fillStyle=A?Ke[N].cssPrimary:"rgba(255,255,255,0.28)",G.beginPath(),G.arc(Pe,ee,(A?4.2:2.3)*q,0,Math.PI*2),G.fill()}if(le.balls.length>0){let N=2500;for(let A of le.balls)A.y<N&&(N=A.y);let D=Math.max(0,Math.min(1,N/2500)),ee=xe+D*Xe;G.fillStyle="#ffffff",G.shadowColor=te.cssPrimary,G.shadowBlur=8*q,G.beginPath(),G.arc(Pe,ee,3.6*q,0,Math.PI*2),G.fill(),G.shadowBlur=0}if(G.restore(),le.bannerT>0&&le.bannerText){let N=Math.min(1,le.bannerT*1.8);G.save(),G.globalAlpha=N;let D=re*.19;G.fillStyle="rgba(8, 9, 16, 0.78)",G.strokeStyle=le.bannerColor,G.lineWidth=1.6*q;let ee=Math.min(P-44*q,300*q),A=48*q;G.beginPath(),G.roundRect((P-ee)*.5,D-A*.5,ee,A,10*q),G.fill(),G.stroke(),G.textAlign="center",G.textBaseline="middle",G.fillStyle=le.bannerColor,G.font=`900 ${15*q}px Georgia, serif`,G.fillText(le.bannerText,P*.5,D-8*q),G.fillStyle="#f4ebd0",G.font=`700 ${10.5*q}px "Helvetica Neue", Arial, sans-serif`,G.fillText(le.bannerSub,P*.5,D+11*q),G.restore()}if(le.mode==="attract"||le.mode==="gameover"){G.save();let N=re*.78,D=.78+.22*Math.sin(le.time*5.2);G.globalAlpha=D,G.fillStyle="rgba(10, 10, 18, 0.82)",G.strokeStyle="#f0c869",G.lineWidth=1.8*q;let ee=Math.min(P-48*q,286*q),A=58*q;G.beginPath(),G.roundRect((P-ee)*.5,N-A*.5,ee,A,12*q),G.fill(),G.stroke(),G.textAlign="center",G.textBaseline="middle",G.fillStyle="#ffe89e",G.font=`900 ${15*q}px Georgia, serif`,G.fillText(le.mode==="gameover"?"TAP TO CLIMB AGAIN":"TAP TO CLIMB OLYMPUS",P*.5,N-10*q),G.fillStyle="#cbd6e8",G.font=`600 ${10.5*q}px "Helvetica Neue", Arial, sans-serif`,G.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",P*.5,N+12*q),G.restore()}},Q=G=>{let P=Math.min(.033,Math.max(.001,(G-H)/1e3));H=G,k(P);let re=n.current,q={time:re.time,activeRealm:re.activeRealm,camY:re.camY,balls:re.balls,flippers:re.flippers,bumperFlash:re.bumperFlash,targetDown:re.targetDown,targetFlash:re.targetFlash,slingFlash:re.slingFlash,checkpointArmed:re.checkpointArmed,checkpointFlash:re.checkpointFlash,rampFlash:re.rampFlash,godFlash:re.godFlash,godAttack:{level:re.godAttack.level,phase:re.godAttack.phase,progress:re.godAttack.dur>0?Math.max(0,Math.min(1,1-re.godAttack.timer/re.godAttack.dur)):0,originX:re.godAttack.originX,originY:re.godAttack.originY,targetX:re.godAttack.targetX,targetY:re.godAttack.targetY,projX:re.godAttack.projX,projY:re.godAttack.projY},pegasus:re.pegasus,plungerPull:re.plungerPull,sisyphusPush:re.sisyphusPush,sisyphusReturn:re.sisyphusReturn,prometheusFlash:re.prometheusFlash,prometheusPeck:re.prometheusPeck,labyrinthActive:re.labyrinthActive,labyrinthCooldown:re.labyrinthCooldown,phalanxFlash:re.phalanxFlash,labyrinthShield:re.labyrinthShield,shooterWaiting:re.balls.some(le=>le.shooter),odyssey:re.odyssey,lightningFlash:re.lightningFlash,realmFlash:re.realmFlash,shakeX:re.shakeX,shakeY:re.shakeY};if(O?.render(q,P),J(),re.labyrinthActive!==r.current&&(r.current=re.labyrinthActive,u(re.labyrinthActive)),Z+=P,Z>=.08){Z=0;let le=re.camY;re.balls.length>0&&(le=Math.min(...re.balls.map(Pe=>Pe.y)));let te=Math.round((2500-le)/2500*100);h({score:re.score,best:re.best,ballNum:re.ballNum,maxBalls:re.maxBalls,realm:re.activeRealm,altitude:te,pegasusCharge:re.pegasus.charge,pegasusActive:re.pegasus.active,summits:re.summits,mult:re.mult,mode:re.mode,tilted:re.tilted,sound:o.current.enabled})}Y=requestAnimationFrame(Q)};return Y=requestAnimationFrame(Q),()=>{cancelAnimationFrame(Y),U.disconnect(),O?.dispose(),i.current=null}},[d,m,b,y]),(0,bt.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[(0,bt.jsx)(zy,{hud:f,onStart:M,onSound:E}),(0,bt.jsxs)("div",{ref:s,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:x,onPointerUp:v,onPointerCancel:v,onLostPointerCapture:v,onContextMenu:C=>C.preventDefault(),children:[(0,bt.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,bt.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}})]}),c&&(0,bt.jsx)(of,{onExit:T})]})}export{Vy as default};
/*! Bundled license information:

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
