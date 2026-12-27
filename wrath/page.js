var Ap=Object.create;var Mu=Object.defineProperty;var Cp=Object.getOwnPropertyDescriptor;var Pp=Object.getOwnPropertyNames;var Ip=Object.getPrototypeOf,Hp=Object.prototype.hasOwnProperty;var vu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Lp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Pp(e))!Hp.call(i,s)&&s!==t&&Mu(i,s,{get:()=>e[s],enumerable:!(n=Cp(e,s))||n.enumerable});return i};var Yo=(i,e,t)=>(t=i!=null?Ap(Ip(i)):{},Lp(e||!i||!i.__esModule?Mu(t,"default",{value:i,enumerable:!0}):t,i));var Mp=vu(vc=>{"use strict";var fM=Symbol.for("react.transitional.element"),pM=Symbol.for("react.fragment");function Ep(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:fM,type:i,key:n,ref:e!==void 0?e:null,props:t}}vc.Fragment=pM;vc.jsx=Ep;vc.jsxs=Ep});var Vo=vu((AT,vp)=>{"use strict";vp.exports=Mp()});var RM=globalThis.Audio,AM=globalThis.Avatar,CM=globalThis.AvatarStack,PM=globalThis.Await,IM=globalThis.BackToTop,HM=globalThis.Bars,LM=globalThis.BulletList,DM=globalThis.Button,NM=globalThis.CalendarHeatmap,BM=globalThis.Callout,FM=globalThis.CardCarousel,OM=globalThis.CardGrid,UM=globalThis.Checkbox,GM=globalThis.Checklist,kM=globalThis.CodeBlock,zM=globalThis.ColumnSeries,VM=globalThis.Columns,WM=globalThis.Confirm,XM=globalThis.ConfirmButton,YM=globalThis.DayView,qM=globalThis.Diagram,ZM=globalThis.Divider,$M=globalThis.Equation,JM=globalThis.Floating,KM=globalThis.Footnote,QM=globalThis.Frac,jM=globalThis.Fragment,e1=globalThis.Gallery,t1=globalThis.Grid,n1=globalThis.Heatmap,i1=globalThis.Image,s1=globalThis.Input,r1=globalThis.Legend,o1=globalThis.LineChart,a1=globalThis.LinkButton,l1=globalThis.LinkCards,c1=globalThis.MapView,h1=globalThis.Matrix2x2,u1=globalThis.Metrics,d1=globalThis.MonthView,f1=globalThis.NumberedList,p1=globalThis.Page,m1=globalThis.PageHero,g1=globalThis.PageMeta,x1=globalThis.Paren,y1=globalThis.PhotoStrip,E1=globalThis.Pie,M1=globalThis.Pow,v1=globalThis.ProductCard,b1=globalThis.ProductRows,_1=globalThis.Properties,T1=globalThis.ProsCons,S1=globalThis.Quote,w1=globalThis.RatingSummary,R1=globalThis.ReplyButton,A1=globalThis.Rows,C1=globalThis.Scatter,P1=globalThis.Section,I1=globalThis.Segmented,H1=globalThis.Select,L1=globalThis.Sequence,D1=globalThis.SourceStamp,N1=globalThis.Sqrt,B1=globalThis.StackedBars,F1=globalThis.Stamp,O1=globalThis.Status,U1=globalThis.Stepper,G1=globalThis.Steps,k1=globalThis.Suggestions,z1=globalThis.Sum,V1=globalThis.SvgArrow,W1=globalThis.Table,X1=globalThis.TableOfContents,Y1=globalThis.Text,q1=globalThis.TextLink,Z1=globalThis.Toggle,$1=globalThis.Venn,J1=globalThis.Video,K1=globalThis.WatchCard,Q1=globalThis.WeekView,j1=globalThis.YearInReview,ev=globalThis.computeDAGLayout,tv=globalThis.definePage,nv=globalThis.refreshSources,xn=globalThis.useCallback,Oi=globalThis.useEffect,iv=globalThis.useGrokTheme,sv=globalThis.useMemo,rv=globalThis.useReducer,Zt=globalThis.useRef,ov=globalThis.useSource,Fn=globalThis.useState;var lt=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function qo(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return lt[e]}var kn=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Or=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function bu(i,e,t,n,s,r,o="outer"){let a=[];for(let c=0;c<r;c++){let l=n+(s-n)*(c/r),h=n+(s-n)*((c+1)/r);a.push({x1:i+Math.cos(l)*t,y1:e+Math.sin(l)*t,x2:i+Math.cos(h)*t,y2:e+Math.sin(h)*t,rest:.5,kind:o})}return a}var Zo=[...bu(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...bu(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],ii=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],gi=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],$o=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],es=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],Jo=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],Mn={x:312,y:1246,r:15},Ds=8,_u=[{side:-1,x1:22,x2:100,y1:1530,y2:1852},{side:1,x1:294,x2:372,y1:1530,y2:1852}],Ac=-860,Tu=5200,Su=1.6;var fd=0,mh=1,pd=2;var To=1,md=2,yr=3,hs=0,Nn=1,Ft=2,Ts=0,Er=1,Lt=2,gh=3,xh=4,gd=5;var Ss=100,xd=101,yd=102,Ed=103,Md=104,vd=200,bd=201,_d=202,Td=203,yh=204,Eh=205,Sd=206,wd=207,Rd=208,Ad=209,Cd=210,Pd=211,Id=212,Hd=213,Ld=214,Ha=0,La=1,Da=2,Ks=3,Na=4,Ba=5,Fa=6,Oa=7,Mh=0,Dd=1,Nd=2,Pi=0,vh=1,bh=2,_h=3,So=4,Th=5,Sh=6,wh=7;var Rh=300,qi=301,us=302,wo=303,Ro=304,Xn=1e3,Wn=1001,Ua=1002,un=1003,pl=1004;var Ah=1005;var Dn=1006,Bd=1007;var ws=1008;var Un=1009,Ch=1010,Ph=1011,Mr=1012,ml=1013,hi=1014,Bn=1015,ui=1016,gl=1017,xl=1018,Rs=1020,Ih=35902,Hh=35899,Lh=1021,Dh=1022,di=1023,Mi=1026,Ii=1027,yl=1028,El=1029,ds=1030,Ml=1031;var vl=1033,Ao=33776,Co=33777,Po=33778,Io=33779,bl=35840,_l=35841,Tl=35842,Sl=35843,wl=36196,Rl=37492,Al=37496,Cl=37488,Pl=37489,Ho=37490,Il=37491,Hl=37808,Ll=37809,Dl=37810,Nl=37811,Bl=37812,Fl=37813,Ol=37814,Ul=37815,Gl=37816,kl=37817,zl=37818,Vl=37819,Wl=37820,Xl=37821,Yl=36492,ql=36494,Zl=36495,$l=36283,Jl=36284,Lo=36285,Kl=36286;var $r=2300,Ga=2301,Ca=2302,ih=2303,sh=2400,rh=2401,oh=2402;var Fd=3200;var Ql=0,Od=1,Zi="",cn="srgb",Jr="srgb-linear",Kr="linear",qt="srgb";var Pa=7680;var Ud=519,Gd=512,kd=513,zd=514,Nh=515,Vd=516,Wd=517,Bh=518,Fh=519,Xd=35044,jl=35048;var Oh="300 es",Qn=2e3,Qs=2001;function Dp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=js("canvas");return i.style.display="block",i}var wu={},er=null;function Uh(...i){let e="THREE."+i.shift();er?er("log",e,...i):console.log(e,...i)}function qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Et(...i){i=qd(i);let e="THREE."+i.shift();if(er)er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function bt(...i){i=qd(i);let e="THREE."+i.shift();if(er)er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){let e=i.join(" ");e in wu||(wu[e]=!0,Et(...i))}function Zd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $d={[Ha]:Ha,[Da]:Fa,[Na]:Na,[Ks]:Ba,[La]:La,[Fa]:Da,[Oa]:Oa,[Ba]:Ks},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,ka=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Fp(i,e){return(i%e+e)%e}function Pc(i,e,t){return(1-t)*i+t*e}function ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Up(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==p||h!==m){let g=c*u+l*p+h*m+f*x;g<0&&(u=-u,p=-p,m=-m,x=-x,g=-g);let d=1-a;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);d=Math.sin(d*M)/_,a=Math.sin(a*M)/_,c=c*d+u*a,l=l*d+p*a,h=h*d+m*a,f=f*d+x*a}else{c=c*d+u*a,l=l*d+p*a,h=h*d+m*a,f=f*d+x*a;let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*f+c*p-l*u,e[t+1]=c*m+h*u+l*f-a*p,e[t+2]=l*m+h*p+a*u-c*f,e[t+3]=h*m-a*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f+u*p*m;break;case"YZX":this._x=u*h*f+l*p*m,this._y=l*p*f+u*h*m,this._z=l*h*m-u*p*f,this._w=l*h*f-u*p*m;break;case"XZY":this._x=u*h*f-l*p*m,this._y=l*p*f-u*h*m,this._z=l*h*m+u*p*f,this._w=l*h*f+u*p*m;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new k,Ru=new On,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],d=s[6],M=s[1],_=s[4],E=s[7],T=s[2],b=s[5],y=s[8];return r[0]=o*x+a*M+c*T,r[3]=o*g+a*_+c*b,r[6]=o*d+a*E+c*y,r[1]=l*x+h*M+f*T,r[4]=l*g+h*_+f*b,r[7]=l*d+h*E+f*y,r[2]=u*x+p*M+m*T,r[5]=u*g+p*_+m*b,r[8]=u*d+p*E+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,m=t*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new St,Au=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var Ot=Gp();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=js("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}var zp=0,Dc=new k,In=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Dn,o=ws,a=di,c=Un,l=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=vr(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Rh;In.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],m=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,E=(p+1)/2,T=(d+1)/2,b=(h+u)/4,y=(f+x)/4,v=(m+g)/4;return _>E&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=y/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,f,u,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,p,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,f,u,p,m,x,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+m*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,m=l*h,x=l*f;t[0]=u+x*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,m=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+m,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,p=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Wp)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ts.crossVectors(n,zn),ts.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ts.crossVectors(n,zn)),ts.normalize(),Ko.crossVectors(zn,ts),s[0]=ts.x,s[4]=Ko.x,s[8]=zn.x,s[1]=ts.y,s[5]=Ko.y,s[9]=zn.y,s[2]=ts.z,s[6]=Ko.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],M=n[3],_=n[7],E=n[11],T=n[15],b=s[0],y=s[4],v=s[8],I=s[12],S=s[1],G=s[5],F=s[9],B=s[13],Z=s[2],H=s[6],z=s[10],W=s[14],U=s[3],q=s[7],J=s[11],ue=s[15];return r[0]=o*b+a*S+c*Z+l*U,r[4]=o*y+a*G+c*H+l*q,r[8]=o*v+a*F+c*z+l*J,r[12]=o*I+a*B+c*W+l*ue,r[1]=h*b+f*S+u*Z+p*U,r[5]=h*y+f*G+u*H+p*q,r[9]=h*v+f*F+u*z+p*J,r[13]=h*I+f*B+u*W+p*ue,r[2]=m*b+x*S+g*Z+d*U,r[6]=m*y+x*G+g*H+d*q,r[10]=m*v+x*F+g*z+d*J,r[14]=m*I+x*B+g*W+d*ue,r[3]=M*b+_*S+E*Z+T*U,r[7]=M*y+_*G+E*H+T*q,r[11]=M*v+_*F+E*z+T*J,r[15]=M*I+_*B+E*W+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],m=e[3],x=e[7],g=e[11],d=e[15],M=c*p-l*u,_=a*p-l*f,E=a*u-c*f,T=o*p-l*h,b=o*u-c*h,y=o*f-a*h;return t*(x*M-g*_+d*E)-n*(m*M-g*T+d*b)+s*(m*_-x*T+d*y)-r*(m*E-x*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],m=e[12],x=e[13],g=e[14],d=e[15],M=t*a-n*o,_=t*c-s*o,E=t*l-r*o,T=n*c-s*a,b=n*l-r*a,y=s*l-r*c,v=h*x-f*m,I=h*g-u*m,S=h*d-p*m,G=f*g-u*x,F=f*d-p*x,B=u*d-p*g,Z=M*B-_*F+E*G+T*S-b*I+y*v;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/Z;return e[0]=(a*B-c*F+l*G)*H,e[1]=(s*F-n*B-r*G)*H,e[2]=(x*y-g*b+d*T)*H,e[3]=(u*b-f*y-p*T)*H,e[4]=(c*S-o*B-l*I)*H,e[5]=(t*B-s*S+r*I)*H,e[6]=(g*E-m*y-d*_)*H,e[7]=(h*y-u*E+p*_)*H,e[8]=(o*F-a*S+l*v)*H,e[9]=(n*S-t*F-r*v)*H,e[10]=(m*b-x*E+d*M)*H,e[11]=(f*E-h*b-p*M)*H,e[12]=(a*I-o*G-c*v)*H,e[13]=(t*G-n*I+s*v)*H,e[14]=(x*_-m*T-g*M)*H,e[15]=(h*T-f*_+u*M)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,m=r*f,x=o*h,g=o*f,d=a*f,M=c*l,_=c*h,E=c*f,T=n.x,b=n.y,y=n.z;return s[0]=(1-(x+d))*T,s[1]=(p+E)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(p-E)*b,s[5]=(1-(u+d))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+_)*y,s[9]=(g-M)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),c=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let l=1/o,h=1/a,f=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Qn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qs)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Qn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qs)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bs=new k,si=new Ut,Vp=new k(0,0,0),Wp=new k(1,1,1),ts=new k,Ko=new k,zn=new k,Pu=new Ut,Iu=new On,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Hu=new k,Fs=new On,Ui=new Ut,Qo=new k,Ur=new k,Yp=new k,qp=new On,Lu=new k(1,0,0),Du=new k(0,1,0),Nu=new k(0,0,1),Bu={type:"added"},Zp={type:"removed"},Os={type:"childadded",child:null},Nc={type:"childremoved",child:null},Bc=!0,Fc=!0,pn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new qn,n=new On,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new St}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Du,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Du,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Ur,Qo,this.up):Ui.lookAt(Qo,Ur,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),Os.child=e,this.dispatchEvent(Os),Os.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=e}};pn.DEFAULT_UP=new k(0,1,0);var ke=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=Fp(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Oc(o,r,e+1/3),this.g=Oc(o,r,e),this.b=Oc(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return Ot.workingToColorSpace(Cn.copy(this),e),Math.round(Nt(Cn.r*255,0,255))*65536+Math.round(Nt(Cn.g*255,0,255))*256+Math.round(Nt(Cn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=cn){Ot.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(gs),ri.s===0&&(ri.h=gs.h),gs.s===0&&(gs.h=ri.h);let n=Pc(ri.h,gs.h,t),s=Pc(ri.s,gs.s,t),r=Pc(ri.l,gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ze;Ze.NAMES=Jd;var eo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ir=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new k,Gi=new k,Uc=new k,ki=new k,Us=new k,Gs=new k,Fu=new k,Gc=new k,kc=new k,zc=new k,Vc=new Jt,Wc=new Jt,Xc=new Jt,to=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Gi.subVectors(n,t),Uc.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Gi),c=oi.dot(Uc),l=Gi.dot(Gi),h=Gi.dot(Uc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Gi.subVectors(e,t),oi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),oi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Gs.subVectors(r,n),Gc.subVectors(e,n);let c=Us.dot(Gc),l=Gs.dot(Gc);if(c<=0&&l<=0)return t.copy(n);kc.subVectors(e,s);let h=Us.dot(kc),f=Gs.dot(kc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Us,o);zc.subVectors(e,r);let p=Us.dot(zc),m=Gs.dot(zc);if(m>=0&&p<=m)return t.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Gs,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Fu.subVectors(r,s),a=(f-h)/(f-h+(p-m)),t.copy(s).addScaledVector(Fu,a);let d=1/(g+x+u);return o=x*d,a=u*d,t.copy(n).addScaledVector(Us,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gr),ea.subVectors(this.max,Gr),ks.subVectors(e.a,Gr),zs.subVectors(e.b,Gr),Vs.subVectors(e.c,Gr),!Yc(Jp,ks,zs,Vs,ea)))return!1;ns.subVectors(zs,ks),is.subVectors(Vs,zs),xs.subVectors(ks,Vs);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-xs.z,xs.y,ns.z,0,-ns.x,is.z,0,-is.x,xs.z,0,-xs.x,-ns.y,ns.x,0,-is.y,is.x,0,-xs.y,xs.x,0];return Yc(t,ks,zs,Vs,ea)?(ta.crossVectors(ns,is),t=[ta.x,ta.y,ta.z],Yc(t,ks,zs,Vs,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,jo=new bi,ks=new k,zs=new k,Vs=new k,ns=new k,is=new k,xs=new k,Gr=new k,ea=new k,ta=new k,ys=new k,Jp=[1,0,0,0,1,0,0,0,1];function Yc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var vn=new k,na=new Ne,Kp=0,yn=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Up(e,this.array)}};var sr=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qp=new bi,kr=new k,qc=new k,_i=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(qc)),this.expandByPoint(kr.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,Kn=new Ut,Zc=new pn,Ws=new k,Vn=new bi,zr=new bi,xi=new k,ia=new k,sa=new k,Kt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,Vn.min),sa.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(ia.addVectors(Vn.min,zr.min),sa.addVectors(Vn.max,zr.max),Vn.expandByPoint(ia),Vn.expandByPoint(sa)):(Vn.expandByPoint(zr.min),Vn.expandByPoint(zr.max))}Vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xi.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(e,l),xi.add(Ws)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new k,c[I]=new k;let h=new k,f=new k,u=new k,p=new Ne,m=new Ne,x=new Ne,g=new k,d=new k;function M(I,S,G){l[I]=l[S]=l[G]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,S),u.fromBufferAttribute(n,G),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),x.fromBufferAttribute(r,G),f.sub(h),u.sub(h),m.sub(p),x.sub(p);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(F),a[I].add(g),a[S].add(g),a[G].add(g),c[I].add(d),c[S].add(d),c[G].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,S=_.length;I<S;++I){let G=_[I],F=G.start,B=G.count;for(let Z=F,H=Math.min(e.count,F+B);Z<H;Z+=3)M(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let E=new k,T=new k,b=new k,y=new k;function v(I){b.fromBufferAttribute(s,I),y.copy(b);let S=a[I];E.copy(S),E.sub(b.multiplyScalar(b.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(y.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(y,E).normalize()),T.crossVectors(y,S);let F=T.dot(c[I])<0?-1:1;o.setXYZW(I,E.x,E.y,E.z,F)}for(let I=0,S=n.count;I<S;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)u[m++]=l[p++]}return new yn(u,h,f)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new k,e0=new k,t0=new St,li=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n0=0,Ti=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Er,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Eh,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new k,Jc=new k,ra=new k,oa=new k,or=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),c=-oa.dot(ra),l=oa.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*c-a,u=o*a-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(ra,u),p}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,d=n.x-o.x,M=n.y-o.y,_=n.z-o.z,E=Math.abs(c),T=Math.abs(l),b=Math.abs(h),y,v,I,S,G,F,B,Z,H,z,W,U;if(E>=T&&E>=b?(I=c,F=f,H=m,U=d,c>=0?(y=l,v=h,S=u,G=p,B=x,Z=g,z=M,W=_):(y=h,v=l,S=p,G=u,B=g,Z=x,z=_,W=M)):T>=b?(I=l,F=u,H=x,U=M,l>=0?(y=h,v=c,S=p,G=f,B=g,Z=m,z=_,W=d):(y=c,v=h,S=f,G=p,B=m,Z=g,z=d,W=_)):(I=h,F=p,H=g,U=_,h>=0?(y=c,v=l,S=f,G=u,B=m,Z=x,z=d,W=M):(y=l,v=c,S=u,G=f,B=x,Z=m,z=M,W=d)),I===0)return null;let q=y/I,J=v/I,ue=1/I,Te=S-q*F,Be=G-J*F,j=B-q*H,ae=Z-J*H,Re=z-q*U,Ae=W-J*U,Se=Re*ae-Ae*j,Ue=Te*Ae-Be*Re,at=j*Be-ae*Te;if(s){if(Se<0||Ue<0||at<0)return null}else if((Se<0||Ue<0||at<0)&&(Se>0||Ue>0||at>0))return null;let et=Se+Ue+at;if(et===0)return null;let ct=ue*(Se*F+Ue*H+at*U);return(et>0?ct<0:ct>0)?null:this.at(ct/et,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ou=new Ut,Es=new or,aa=new _i,Uu=new k,la=new k,ca=new k,ha=new k,Gu=new k,ku=new k,zu=new k,ua=new Ne,da=new Ne,fa=new Ne,Kc=new Jt,pa=new Jt,Vu=new k,ma=new k,A=class extends pn{constructor(e=new Kt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){pa.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(Kc.fromBufferAttribute(o[l],t),a?pa.addScaledVector(Kc,f):pa.addScaledVector(Kc.sub(n),f))}n.add(pa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(aa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(aa,Uu)===null||Es.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Ou.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=o[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let E=M,T=_;E<T;E+=3){let b=a.getX(E),y=a.getX(E+1),v=a.getX(E+2);s=ga(this,d,e,n,l,h,f,b,y,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let M=a.getX(g),_=a.getX(g+1),E=a.getX(g+2);s=ga(this,o,e,n,l,h,f,M,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=o[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=M,T=_;E<T;E+=3){let b=E,y=E+1,v=E+2;s=ga(this,d,e,n,l,h,f,b,y,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let M=g,_=g+1,E=g+2;s=ga(this,o,e,n,l,h,f,M,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function i0(i,e,t,n,s,r,o,a){let c;if(e.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hs,a),c===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,la),i.getVertexAttribute("position",c,ca),i.getVertexAttribute("position",l,ha);let h=i0(i,e,t,n,la,ca,ha,Vu);if(h){let f=new k;to.getBarycoord(Vu,la,ca,ha,f),s&&(i.getVertexAttribute("uv",a,ua),i.getVertexAttribute("uv",c,da),i.getVertexAttribute("uv",l,fa),h.uv=new Ne().addScaledVector(ua,f.x).addScaledVector(da,f.y).addScaledVector(fa,f.z)),r&&(i.getVertexAttribute("uv1",a,ua),i.getVertexAttribute("uv1",c,da),i.getVertexAttribute("uv1",l,fa),h.uv1=new Ne().addScaledVector(ua,f.x).addScaledVector(da,f.y).addScaledVector(fa,f.z)),o&&(i.getVertexAttribute("normal",a,Gu),i.getVertexAttribute("normal",c,ku),i.getVertexAttribute("normal",l,zu),h.normal=new k().addScaledVector(Gu,f.x).addScaledVector(ku,f.y).addScaledVector(zu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new k,materialIndex:0};to.getNormal(la,ca,ha,u.normal),h.face=u,h.barycoord=f}return h}var no=class extends In{constructor(e=null,t=1,n=1,s,r,o,a,c,l=un,h=un,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new Ut,Wu=new Ut,xa=[],Xu=new bi,s0=new Ut,Vr=new A,Wr=new _i,lr=class extends A{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Xu.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Wr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Wu.multiplyMatrices(n,Xs),Vr.matrixWorld=Wu,Vr.raycast(e,xa);for(let o=0,a=xa.length;o<a;o++){let c=xa[o];c.instanceId=r,c.object=this,t.push(c)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,yl,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new _i,r0=new Ne(.5,.5),ya=new k,rs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],x=r[9],g=r[10],d=r[11],M=r[12],_=r[13],E=r[14],T=r[15];if(s[0].setComponents(l-o,p-h,d-m,T-M).normalize(),s[1].setComponents(l+o,p+h,d+m,T+M).normalize(),s[2].setComponents(l+a,p+f,d+x,T+_).normalize(),s[3].setComponents(l-a,p-f,d-x,T-_).normalize(),n)s[4].setComponents(c,u,g,E).normalize(),s[5].setComponents(l-c,p-u,d-g,T-E).normalize();else if(s[4].setComponents(l-c,p-u,d-g,T-E).normalize(),t===Qn)s[5].setComponents(l+c,p+u,d+g,T+E).normalize();else if(t===Qs)s[5].setComponents(c,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=r0.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new Ut,Xa=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var os=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new k,qa=new k,qu=new Ut,Xr=new or,Ea=new _i,Qc=new k,Zu=new k,cr=class extends pn{constructor(e=new Kt,t=new os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(qa);e.setAttribute("lineDistance",new Tt(n,1))}else Et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;qu.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(qu);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=l){let d=h.getX(x),M=h.getX(x+1),_=Ma(this,e,Xr,c,d,M,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),d=Ma(this,e,Xr,c,x,g,m-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=l){let d=Ma(this,e,Xr,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Ma(this,e,Xr,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ya.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ya,qa,Qc,Zu)>n)return;Qc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qc);if(!(l<e.near||l>e.far))return{distance:l,point:Zu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $u=new k,Ju=new k,hr=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$u.fromBufferAttribute(t,s),Ju.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$u.distanceTo(Ju);e.setAttribute("lineDistance",new Tt(n,1))}else Et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Za=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ku=new Ut,ah=new or,va=new _i,ba=new k,io=class extends pn{constructor(e=new Kt,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Ku.copy(s).invert(),ah.copy(e.ray).applyMatrix4(Ku);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,x=p;m<x;m++){let g=l.getX(m);ba.fromBufferAttribute(f,g),Qu(ba,g,c,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,x=p;m<x;m++)ba.fromBufferAttribute(f,m),Qu(ba,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(i,e,t,n,s,r,o){let a=ah.distanceSqToPoint(i);if(a<t){let c=new k;ah.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var so=class extends In{constructor(e=[],t=qi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends In{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends In{constructor(e,t,n=hi,s,r,o,a=un,c=un,l,h=Mi,f=1){if(h!==Mi&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends Xi{constructor(e,t=hi,n=qi,s,r,o=un,a=un,c,l=Mi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oo=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},De=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(f,2));function m(x,g,d,M,_,E,T,b,y,v,I){let S=E/y,G=T/v,F=E/2,B=T/2,Z=b/2,H=y+1,z=v+1,W=0,U=0,q=new k;for(let J=0;J<z;J++){let ue=J*G-B;for(let Te=0;Te<H;Te++){let Be=Te*S-F;q[x]=Be*M,q[g]=ue*_,q[d]=Z,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[d]=b>0?1:-1,h.push(q.x,q.y,q.z),f.push(Te/y),f.push(1-J/v),W+=1}}for(let J=0;J<v;J++)for(let ue=0;ue<y;ue++){let Te=u+ue+H*J,Be=u+ue+H*(J+1),j=u+(ue+1)+H*(J+1),ae=u+(ue+1)+H*J;c.push(Te,Be,ae),c.push(Be,j,ae),U+=6}a.addGroup(p,U,I),p+=U,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},dn=class i extends Kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,m=n*2+r,x=s+1,g=new k,d=new k;for(let M=0;M<=m;M++){let _=0,E=0,T=0,b=0;if(M<=n){let I=M/n,S=I*Math.PI/2;E=-h-e*Math.cos(S),T=e*Math.sin(S),b=-e*Math.cos(S),_=I*f}else if(M<=n+r){let I=(M-n)/r;E=-h+I*t,T=e,b=0,_=f+I*u}else{let I=(M-n-r)/n,S=I*Math.PI/2;E=h+e*Math.sin(S),T=e*Math.cos(S),b=e*Math.sin(S),_=f+u+I*f}let y=Math.max(0,Math.min(1,_/p)),v=0;M===0?v=-.5/s:M===m&&(v=.5/s);for(let I=0;I<=s;I++){let S=I/s,G=S*Math.PI*2,F=Math.sin(G),B=Math.cos(G);d.x=-T*B,d.y=E,d.z=T*F,a.push(d.x,d.y,d.z),g.set(-T*B,b,T*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+v,y)}if(M>0){let I=(M-1)*x;for(let S=0;S<s;S++){let G=I+S,F=I+S+1,B=M*x+S,Z=M*x+S+1;o.push(G,F,B),o.push(F,Z,B)}}}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wn=class i extends Kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new k,h=new Ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},de=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,x=[],g=n/2,d=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(p,2));function M(){let E=new k,T=new k,b=0,y=(t-e)/n;for(let v=0;v<=r;v++){let I=[],S=v/r,G=S*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,Z=B*c+a,H=Math.sin(Z),z=Math.cos(Z);T.x=G*H,T.y=-S*n+g,T.z=G*z,f.push(T.x,T.y,T.z),E.set(H,y,z).normalize(),u.push(E.x,E.y,E.z),p.push(B,1-S),I.push(m++)}x.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let S=x[I][v],G=x[I+1][v],F=x[I+1][v+1],B=x[I][v+1];(e>0||I!==0)&&(h.push(S,G,B),b+=3),(t>0||I!==r-1)&&(h.push(G,F,B),b+=3)}l.addGroup(d,b,0),d+=b}function _(E){let T=m,b=new Ne,y=new k,v=0,I=E===!0?e:t,S=E===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;let G=m;for(let F=0;F<=s;F++){let Z=F/s*c+a,H=Math.cos(Z),z=Math.sin(Z);y.x=I*z,y.y=g*S,y.z=I*H,f.push(y.x,y.y,y.z),u.push(0,S,0),b.x=H*.5+.5,b.y=z*.5*S+.5,p.push(b.x,b.y),m++}for(let F=0;F<s;F++){let B=T+F,Z=G+F;E===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),v+=3}l.addGroup(d,v,E===!0?1:2),d+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_t=class i extends de{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class i extends Kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new k,E=new k,T=new k;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],E),p(t[b+2],T),c(_,E,T,M)}function c(M,_,E,T){let b=T+1,y=[];for(let v=0;v<=b;v++){y[v]=[];let I=M.clone().lerp(E,v/b),S=_.clone().lerp(E,v/b),G=b-v;for(let F=0;F<=G;F++)F===0&&v===b?y[v][F]=I:y[v][F]=I.clone().lerp(S,F/G)}for(let v=0;v<b;v++)for(let I=0;I<2*(b-v)-1;I++){let S=Math.floor(I/2);I%2===0?(u(y[v][S+1]),u(y[v+1][S]),u(y[v][S])):(u(y[v][S+1]),u(y[v+1][S+1]),u(y[v+1][S]))}}function l(M){let _=new k;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(M),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function h(){let M=new k;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let E=g(M)/2/Math.PI+.5,T=d(M)/Math.PI+.5;o.push(E,1-T)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){let _=o[M+0],E=o[M+2],T=o[M+4],b=Math.max(_,E,T),y=Math.min(_,E,T);b>.9&&y<.1&&(_<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,_){let E=M*3;_.x=e[E+0],_.y=e[E+1],_.z=e[E+2]}function m(){let M=new k,_=new k,E=new k,T=new k,b=new Ne,y=new Ne,v=new Ne;for(let I=0,S=0;I<r.length;I+=9,S+=6){M.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),E.set(r[I+6],r[I+7],r[I+8]),b.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),v.set(o[S+4],o[S+5]),T.copy(M).add(_).add(E).divideScalar(3);let G=g(T);x(b,S+0,M,G),x(y,S+2,_,G),x(v,S+4,E,G)}}function x(M,_,E,T){T<0&&M.x===1&&(o[_]=M.x-1),E.x===0&&E.z===0&&(o[_]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Zn=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new Ut;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ju=new k,ed=new k,jc=new kh,eh=new kh,th=new kh,Si=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),l=ed);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),jc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,x,g),eh.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,x,g),th.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),eh.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),th.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(jc.calc(c),eh.calc(c),th.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function o0(i,e){let t=1-i;return t*t*e}function a0(i,e){return 2*(1-i)*i*e}function l0(i,e){return i*i*e}function qr(i,e,t,n){return o0(i,e)+a0(i,t)+l0(i,n)}function c0(i,e){let t=1-i;return t*t*t*e}function h0(i,e){let t=1-i;return 3*t*t*i*e}function u0(i,e){return 3*(1-i)*i*i*e}function d0(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return c0(i,e)+h0(i,t)+u0(i,n)+d0(i,s)}var ao=class extends $n{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends $n{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y),Zr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends $n{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends $n{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends $n{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yi=class extends $n{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,s.x,r.x,o.x),qr(e,s.y,r.y,o.y),qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,c.x,l.x,h.x,f.x),td(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Si,CubicBezierCurve:ao,CubicBezierCurve3:Ja,EllipseCurve:dr,LineCurve:lo,LineCurve3:Ka,QuadraticBezierCurve:co,QuadraticBezierCurve3:Yi,SplineCurve:ho}),ja=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},uo=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new co(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ao(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new dr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wi=class extends uo{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new uo().fromJSON(s))}return this}};function f0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=y0(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,f=c;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<a&&(a=p),m<c&&(c=m),p>h&&(h=p),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return fo(r,o,t,a,c,l,0),o}function Kd(i,e,t,n,s){let r;if(s===C0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=nd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=nd(o/n|0,i[o],i[o+1],r);return r&&fr(r,r.next)&&(mo(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fr(t,t.next)||hn(t.prev,t,t.next)===0)){if(mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?m0(i,n,s,r):p0(i)){e.push(c.i,i.i,l.i),mo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=g0(bs(i),e),fo(i,e,t,n,s,r,2)):o===2&&x0(i,e,t,n,s,r):fo(bs(i),e,t,n,s,r,1);break}}}function p0(i){let e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),p=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&Yr(s,a,r,c,o,l,m.x,m.y)&&hn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(hn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,c,l),m=Math.min(h,f,u),x=Math.max(a,c,l),g=Math.max(h,f,u),d=lh(p,m,e,t,n),M=lh(x,g,e,t,n),_=i.prevZ,E=i.nextZ;for(;_&&_.z>=d&&E&&E.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Yr(a,h,c,f,l,u,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=p&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Yr(a,h,c,f,l,u,E.x,E.y)&&hn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Yr(a,h,c,f,l,u,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=M;){if(E.x>=p&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Yr(a,h,c,f,l,u,E.x,E.y)&&hn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function g0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fr(n,s)&&jd(n,t,t.next,s)&&po(n,s)&&po(s,n)&&(e.push(n.i,t.i,s.i),mo(t),mo(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function x0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w0(o,a)){let c=ef(o,a);o=bs(o,o.next),c=bs(c,c.next),fo(o,e,t,n,s,r,0),fo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function y0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Kd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(S0(l))}s.sort(E0);for(let r=0;r<s.length;r++)t=M0(s[r],t);return t}function E0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function M0(i,e){let t=v0(i,e);if(!t)return e;let n=ef(t,i);return bs(n,n.next),bs(t,t.next)}function v0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(fr(i,t))return t;do{if(fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Qd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);po(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&b0(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function b0(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function _0(i,e,t,n){let s=i;do s.z===0&&(s.z=lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T0(s)}function T0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function S0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qd(i,e,t,n,s,r,o,a)}function w0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!R0(i,e)&&(po(i,e)&&po(e,i)&&A0(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||fr(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fr(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=Ta(hn(i,e,t)),r=Ta(hn(i,e,n)),o=Ta(hn(t,n,i)),a=Ta(hn(t,n,e));return!!(s!==r&&o!==a||s===0&&_a(i,t,e)||r===0&&_a(i,n,e)||o===0&&_a(t,i,n)||a===0&&_a(t,e,n))}function _a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ta(i){return i>0?1:i<0?-1:0}function R0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function po(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function A0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ef(i,e){let t=ch(i.i,i.x,i.y),n=ch(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nd(i,e,t,n){let s=ch(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hh=class{static triangulate(e,t,n=2){return f0(e,t,n)}},vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];id(e),sd(n,e);let o=e.length;t.forEach(id);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,sd(n,t[c]);let a=hh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ri=class i extends Kt{constructor(e=new wi([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:P0,_,E=!1,T,b,y,v;if(d){_=d.getSpacedPoints(h),E=!0,u=!1;let X=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(h,X),b=new k,y=new k,v=new k}u||(g=0,p=0,m=0,x=0);let I=a.extractPoints(l),S=I.shape,G=I.holes;!vs.isClockWise(S)&&(S=S.reverse());for(let X=0,$=G.length;X<$;X++){let oe=G[X];vs.isClockWise(oe)&&(G[X]=oe.reverse())}function B(X){let oe=10000000000000001e-36,le=X[0];for(let Q=1;Q<=X.length;Q++){let fe=Q%X.length,ve=X[fe],$e=ve.x-le.x,it=ve.y-le.y,gt=$e*$e+it*it,P=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(le.x),Math.abs(le.y)),ce=oe*P*P;if(gt<=ce){X.splice(fe,1),Q--;continue}le=ve}}B(S),G.forEach(B);let Z=G.length,H=S;for(let X=0;X<Z;X++){let $=G[X];S=S.concat($)}function z(X,$,oe){return $||bt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector($,oe)}let W=S.length;function U(X,$,oe){let le,Q,fe,ve=X.x-$.x,$e=X.y-$.y,it=oe.x-X.x,gt=oe.y-X.y,P=ve*ve+$e*$e,ce=ve*gt-$e*it;if(Math.abs(ce)>Number.EPSILON){let we=Math.sqrt(P),be=Math.sqrt(it*it+gt*gt),me=$.x-$e/we,wt=$.y+ve/we,st=oe.x-gt/be,xt=oe.y+it/be,L=((st-me)*gt-(xt-wt)*it)/(ve*gt-$e*it);le=me+ve*L-X.x,Q=wt+$e*L-X.y;let R=le*le+Q*Q;if(R<=2)return new Ne(le,Q);fe=Math.sqrt(R/2)}else{let we=!1;ve>Number.EPSILON?it>Number.EPSILON&&(we=!0):ve<-Number.EPSILON?it<-Number.EPSILON&&(we=!0):Math.sign($e)===Math.sign(gt)&&(we=!0),we?(le=-$e,Q=ve,fe=Math.sqrt(P)):(le=ve,Q=$e,fe=Math.sqrt(P/2))}return new Ne(le/fe,Q/fe)}let q=[];for(let X=0,$=H.length,oe=$-1,le=X+1;X<$;X++,oe++,le++)oe===$&&(oe=0),le===$&&(le=0),q[X]=U(H[X],H[oe],H[le]);let J=[],ue,Te=q.concat();for(let X=0,$=Z;X<$;X++){let oe=G[X];ue=[];for(let le=0,Q=oe.length,fe=Q-1,ve=le+1;le<Q;le++,fe++,ve++)fe===Q&&(fe=0),ve===Q&&(ve=0),ue[le]=U(oe[le],oe[fe],oe[ve]);J.push(ue),Te=Te.concat(ue)}let Be;if(g===0)Be=vs.triangulateShape(H,G);else{let X=[],$=[];for(let oe=0;oe<g;oe++){let le=oe/g,Q=p*Math.cos(le*Math.PI/2),fe=m*Math.sin(le*Math.PI/2)+x;for(let ve=0,$e=H.length;ve<$e;ve++){let it=z(H[ve],q[ve],fe);Ue(it.x,it.y,-Q),le===0&&X.push(it)}for(let ve=0,$e=Z;ve<$e;ve++){let it=G[ve];ue=J[ve];let gt=[];for(let P=0,ce=it.length;P<ce;P++){let we=z(it[P],ue[P],fe);Ue(we.x,we.y,-Q),le===0&&gt.push(we)}le===0&&$.push(gt)}}Be=vs.triangulateShape(X,$)}let j=Be.length,ae=m+x;for(let X=0;X<W;X++){let $=u?z(S[X],Te[X],ae):S[X];E?(y.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),v.copy(_[0]).add(y).add(b),Ue(v.x,v.y,v.z)):Ue($.x,$.y,0)}for(let X=1;X<=h;X++)for(let $=0;$<W;$++){let oe=u?z(S[$],Te[$],ae):S[$];E?(y.copy(T.normals[X]).multiplyScalar(oe.x),b.copy(T.binormals[X]).multiplyScalar(oe.y),v.copy(_[X]).add(y).add(b),Ue(v.x,v.y,v.z)):Ue(oe.x,oe.y,f/h*X)}for(let X=g-1;X>=0;X--){let $=X/g,oe=p*Math.cos($*Math.PI/2),le=m*Math.sin($*Math.PI/2)+x;for(let Q=0,fe=H.length;Q<fe;Q++){let ve=z(H[Q],q[Q],le);Ue(ve.x,ve.y,f+oe)}for(let Q=0,fe=G.length;Q<fe;Q++){let ve=G[Q];ue=J[Q];for(let $e=0,it=ve.length;$e<it;$e++){let gt=z(ve[$e],ue[$e],le);E?Ue(gt.x,gt.y+_[h-1].y,_[h-1].x+oe):Ue(gt.x,gt.y,f+oe)}}}Re(),Ae();function Re(){let X=s.length/3;if(u){let $=0,oe=W*$;for(let le=0;le<j;le++){let Q=Be[le];at(Q[2]+oe,Q[1]+oe,Q[0]+oe)}$=h+g*2,oe=W*$;for(let le=0;le<j;le++){let Q=Be[le];at(Q[0]+oe,Q[1]+oe,Q[2]+oe)}}else{for(let $=0;$<j;$++){let oe=Be[$];at(oe[2],oe[1],oe[0])}for(let $=0;$<j;$++){let oe=Be[$];at(oe[0]+W*h,oe[1]+W*h,oe[2]+W*h)}}n.addGroup(X,s.length/3-X,0)}function Ae(){let X=s.length/3,$=0;Se(H,$),$+=H.length;for(let oe=0,le=G.length;oe<le;oe++){let Q=G[oe];Se(Q,$),$+=Q.length}n.addGroup(X,s.length/3-X,1)}function Se(X,$){let oe=X.length;for(;--oe>=0;){let le=oe,Q=oe-1;Q<0&&(Q=X.length-1);for(let fe=0,ve=h+g*2;fe<ve;fe++){let $e=W*fe,it=W*(fe+1),gt=$+le+$e,P=$+Q+$e,ce=$+Q+it,we=$+le+it;et(gt,P,ce,we)}}}function Ue(X,$,oe){c.push(X),c.push($),c.push(oe)}function at(X,$,oe){ct(X),ct($),ct(oe);let le=s.length/3,Q=M.generateTopUV(n,s,le-3,le-2,le-1);Fe(Q[0]),Fe(Q[1]),Fe(Q[2])}function et(X,$,oe,le){ct(X),ct($),ct(le),ct($),ct(oe),ct(le);let Q=s.length/3,fe=M.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Fe(fe[0]),Fe(fe[1]),Fe(fe[3]),Fe(fe[1]),Fe(fe[2]),Fe(fe[3])}function ct(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function Fe(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qa[s.type]().fromJSON(s)),new i(n,e.options)}},P0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ne(r,o),new Ne(a,c),new Ne(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ne(o,1-c),new Ne(l,1-f),new Ne(u,1-m),new Ne(x,1-d)]:[new Ne(a,1-c),new Ne(h,1-f),new Ne(p,1-m),new Ne(g,1-d)]}};function I0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},go=class i extends Kt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new k,u=new Ne,p=new k,m=new k,x=new k,g=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let M=0;M<=t;M++){let _=n+M*h*s,E=Math.sin(_),T=Math.cos(_);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*E,f.y=e[b].y,f.z=e[b].x*T,o.push(f.x,f.y,f.z),u.x=M/t,u.y=b/(e.length-1),a.push(u.x,u.y);let y=c[3*b+0]*E,v=c[3*b+1],I=c[3*b+0]*T;l.push(y,v,I)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let E=_+M*e.length,T=E,b=E+e.length,y=E+e.length+1,v=E+1;r.push(T,b,v),r.push(y,v,b)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},pr=class i extends ur{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vt=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,p=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let M=d*u-o;for(let _=0;_<l;_++){let E=_*f-r;m.push(E,-M,0),x.push(0,0,1),g.push(_/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){let _=M+l*d,E=M+l*(d+1),T=M+1+l*(d+1),b=M+1+l*d;p.push(_,E,b),p.push(E,T,b)}this.setIndex(p),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ai=class i extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,p=new k,m=new Ne;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let M=d+g,_=M,E=M+n+1,T=M+n+2,b=M+1;a.push(_,E,b),a.push(E,T,b)}}this.setIndex(a),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ee=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new k,u=new k,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let M=[],_=d/n,E=o+_*a,T=e*Math.cos(E),b=Math.sqrt(e*e-T*T),y=0;d===0&&o===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let I=v/t,S=s+I*r;f.x=-b*Math.cos(S),f.y=T,f.z=b*Math.sin(S),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(I+y,1-_),M.push(l++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let _=h[d][M+1],E=h[d][M],T=h[d+1][M],b=h[d+1][M+1];(d!==0||o>0)&&p.push(_,E,b),(d!==n-1||c<Math.PI)&&p.push(E,T,b)}this.setIndex(p),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mt=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new k,p=new k,m=new k;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let d=0;d<=s;d++){let M=d/s*r;p.x=(e+t*Math.cos(g))*Math.cos(M),p.y=(e+t*Math.cos(g))*Math.sin(M),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),f.push(d/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let d=(s+1)*x+g-1,M=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,E=(s+1)*x+g;c.push(d,M,E),c.push(M,_,E)}this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jn=class i extends Kt{constructor(e=new Yi(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Ne,h=new k,f=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(p,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),M(),d()}function g(_){h=e.getPointAt(_/t,h);let E=o.normals[_],T=o.binormals[_];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,v=Math.sin(y),I=-Math.cos(y);c.x=I*E.x+v*T.x,c.y=I*E.y+v*T.y,c.z=I*E.z+v*T.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=t;_++)for(let E=1;E<=s;E++){let T=(s+1)*(_-1)+(E-1),b=(s+1)*_+(E-1),y=(s+1)*_+E,v=(s+1)*(_-1)+E;m.push(T,b,v),m.push(b,y,v)}}function M(){for(let _=0;_<=t;_++)for(let E=0;E<=s;E++)l.x=_/t,l.y=E/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rd(s))s.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var tf={clone:As,merge:Hn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=H0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},el=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tl=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=e,a=2*t-n;break;case oh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:o=e,c=2*n-t;break;case oh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,d=-u*g+2*u*x-u*m,M=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,E=p*g-p*x;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+M*o[l+T]+_*o[c+T]+E*o[f+T];return r}},sl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},rl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*m;return r}let u=a*2,p=e-1;for(let m=0;m!==a;++m){let x=o[l+m],g=o[c+m],d=p*u+m*2,M=f[d],_=f[d+1],E=e*u+m*2,T=h[E],b=h[E+1],y=B0(n,t,M,T,s);r[m]=nf(y,x,_,b,g)}return r}};function nf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function N0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function B0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=nf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=N0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(bt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){bt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){bt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Bp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){bt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[u+m]||x!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ga;var ls=class extends Jn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$r;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="color";var ll=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="number";var cl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)On.slerpFlat(r,0,o,l-a,o,l,c);return r}},xo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Jn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$r;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="vector";var Ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ld(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ld(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ld(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sf=new ul,mr=class{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,dl=class extends mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ia.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=qs.get(o);f===void 0&&(f=[],qs.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=js("img");function c(){h(),t&&t(this);let f=qs.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),Ia.remove(`image:${e}`);let u=qs.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(f)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ia.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var yo=class extends mr{constructor(e){super(e)}load(e,t,n,s){let r=new In,o=new dl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},gr=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eo=class extends gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nh=new Ut,cd=new k,hd=new k,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wa=new k,Ra=new On,yi=new k,vo=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wa,Ra,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ra,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wa,Ra,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ra,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new k,ud=new Ne,dd=new Ne,Pn=class extends vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,ud,dd),t.subVectors(dd,ud)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uh=class extends Mo{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bo=class extends vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends Mo{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=-90,$s=1,xr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Zs,$s,e,t);s.layers=this.layers,this.add(s);let r=new Pn(Zs,$s,e,t);r.layers=this.layers,this.add(r);let o=new Pn(Zs,$s,e,t);o.layers=this.layers,this.add(o);let a=new Pn(Zs,$s,e,t);a.layers=this.layers,this.add(a);let c=new Pn(Zs,$s,e,t);c.layers=this.layers,this.add(c);let l=new Pn(Zs,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fl=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",F0=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",O0="[^"+Vh.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),G0=/(WCOD+)?/.source.replace("WCOD",O0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),V0=new RegExp("^"+U0+G0+k0+z0+"$"),W0=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],fh=class{constructor(e,t,n){let s=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(t.objectIndex)||Aa.includes(s)||Aa.includes(r)){bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=fh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Xh(i,e,t,n){let s=X0(n);switch(t){case Lh:return i*e;case yl:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case ds:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case Ao:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case bl:case Tl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Rl:case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Ho:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yl:case ql:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lo:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(i){switch(i){case Un:case Ch:return{byteLength:1,components:1};case Mr:case Ph:case ui:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case hi:case ml:case Bn:return{byteLength:4,components:1};case Ih:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function j0(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xm=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Rx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:em,alphahash_pars_fragment:tm,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:om,aomap_pars_fragment:am,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:ym,color_fragment:Em,color_pars_fragment:Mm,color_pars_vertex:vm,color_vertex:bm,common:_m,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Sm,displacementmap_vertex:wm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Am,colorspace_fragment:Cm,colorspace_pars_fragment:Pm,envmap_fragment:Im,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Xm,envmap_vertex:Nm,fog_vertex:Bm,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Um,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:km,lights_lambert_fragment:zm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Wm,lights_toon_fragment:Ym,lights_toon_pars_fragment:qm,lights_phong_fragment:Zm,lights_phong_pars_fragment:$m,lights_physical_fragment:Jm,lights_physical_pars_fragment:Km,lights_fragment_begin:Qm,lights_fragment_maps:jm,lights_fragment_end:eg,lightprobes_pars_fragment:tg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:og,map_pars_fragment:ag,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:xg,normal_fragment_maps:yg,normal_pars_fragment:Eg,normal_pars_vertex:Mg,normal_vertex:vg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:wg,opaque_fragment:Rg,packing:Ag,premultiplied_alpha_fragment:Cg,project_vertex:Pg,dithering_fragment:Ig,dithering_pars_fragment:Hg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Bg,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Ug,skinning_pars_vertex:Gg,skinning_vertex:kg,skinnormal_vertex:zg,specularmap_fragment:Vg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:Yg,transmission_fragment:qg,transmission_pars_fragment:Zg,uv_pars_fragment:$g,uv_pars_vertex:Jg,uv_vertex:Kg,worldpos_vertex:Qg,background_vert:jg,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:yx,meshnormal_vert:Ex,meshnormal_frag:Mx,meshphong_vert:vx,meshphong_frag:bx,meshphysical_vert:_x,meshphysical_frag:Tx,meshtoon_vert:Sx,meshtoon_frag:wx,points_vert:Rx,points_frag:Ax,shadow_vert:Cx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Hx},Bo=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Ts});r.uniforms.tEquirect.value=t;let o=new A(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=Dn),new xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ic=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new A(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,e,t){return new Bo(i,{minFilter:ws,generateMipmaps:e,type:ui,colorSpace:Jr,depthBuffer:t})}function Tr(i,e,t){return new ei({name:i,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:Nn,blending:Ts,depthTest:!1,depthWrite:!1})}function rf(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lx=256,af=256,Dx=512,Zh=class{constructor(e){this._cubeMapGenerator=new ic(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ec(6/r),16),Lx),a=Math.min(2*o,af),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sc(o,!1,!1),n.texture.minFilter=Dn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Nx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ec(s),af),Dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Nx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var nt={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Li={basic:{uniforms:Hn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Hn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Hn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Hn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Hn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Hn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Hn([nt.points,nt.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Hn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Hn([nt.common,nt.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Hn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Hn([nt.sprite,nt.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:Hn([nt.common,nt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:Hn([nt.lights,nt.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Li.physical={uniforms:Hn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var tc={r:0,b:0,g:0},Bx=new Ut,Rf=new St;Rf.set(-1,0,0,0,1,0,0,0,1);function Fx(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,p=new WeakMap,m=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let y=b.mapping;(y===qi||y===us||y===wo||y===Ro)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,y=p.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(T,y));let v=T.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==v){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Zh(i)),y.renderTarget=m.fromTexture(b,v,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function d(T){let b=!1,y=x(T);y===null?_(o,a):y&&y.isColor&&(_(y,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new A(new De(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:As(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rf),l.material.toneMapped=Ot.getTransfer(y.colorSpace)!==qt,(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new A(new Vt(2,2),new ei({name:"BackgroundMaterial",uniforms:As(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function _(T,b){T.getRGB(tc,zh(i)),t.buffers.color.setClear(tc.r,tc.g,tc.b,b,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,_(o,a)},render:d,addToRenderList:M,dispose:E}}function Ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(G,F,B,Z,H){let z=!1,W=f(G,Z,B,F);r!==W&&(r=W,l(r.object)),z=p(G,Z,B,H),z&&m(G,Z,B,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,E(G,F,B,Z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function f(G,F,B,Z){let H=Z.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let W=G.isInstancedMesh===!0?G.id:0,U=z[W];U===void 0&&(U={},z[W]=U);let q=U[B.id];q===void 0&&(q={},U[B.id]=q);let J=q[H];return J===void 0&&(J=u(c()),q[H]=J),J}function u(G){let F=[],B=[],Z=[];for(let H=0;H<t;H++)F[H]=0,B[H]=0,Z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:Z,object:G,attributes:{},index:null}}function p(G,F,B,Z){let H=r.attributes,z=F.attributes,W=0,U=B.getAttributes();for(let q in U)if(U[q].location>=0){let ue=H[q],Te=z[q];if(Te===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(Te=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(Te=G.instanceColor)),ue===void 0||ue.attribute!==Te||Te&&ue.data!==Te.data)return!0;W++}return r.attributesNum!==W||r.index!==Z}function m(G,F,B,Z){let H={},z=F.attributes,W=0,U=B.getAttributes();for(let q in U)if(U[q].location>=0){let ue=z[q];ue===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(ue=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(ue=G.instanceColor));let Te={};Te.attribute=ue,ue&&ue.data&&(Te.data=ue.data),H[q]=Te,W++}r.attributes=H,r.attributesNum=W,r.index=Z}function x(){let G=r.newAttributes;for(let F=0,B=G.length;F<B;F++)G[F]=0}function g(G){d(G,0)}function d(G,F){let B=r.newAttributes,Z=r.enabledAttributes,H=r.attributeDivisors;B[G]=1,Z[G]===0&&(i.enableVertexAttribArray(G),Z[G]=1),H[G]!==F&&(i.vertexAttribDivisor(G,F),H[G]=F)}function M(){let G=r.newAttributes,F=r.enabledAttributes;for(let B=0,Z=F.length;B<Z;B++)F[B]!==G[B]&&(i.disableVertexAttribArray(B),F[B]=0)}function _(G,F,B,Z,H,z,W){W===!0?i.vertexAttribIPointer(G,F,B,H,z):i.vertexAttribPointer(G,F,B,Z,H,z)}function E(G,F,B,Z){x();let H=Z.attributes,z=B.getAttributes(),W=F.defaultAttributeValues;for(let U in z){let q=z[U];if(q.location>=0){let J=H[U];if(J===void 0&&(U==="instanceMatrix"&&G.instanceMatrix&&(J=G.instanceMatrix),U==="instanceColor"&&G.instanceColor&&(J=G.instanceColor)),J!==void 0){let ue=J.normalized,Te=J.itemSize,Be=e.get(J);if(Be===void 0)continue;let j=Be.buffer,ae=Be.type,Re=Be.bytesPerElement,Ae=ae===i.INT||ae===i.UNSIGNED_INT||J.gpuType===ml;if(J.isInterleavedBufferAttribute){let Se=J.data,Ue=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,at=J.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let et=0;et<q.locationSize;et++)d(q.location+et,Se.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let et=0;et<q.locationSize;et++)g(q.location+et);i.bindBuffer(i.ARRAY_BUFFER,j);for(let et=0;et<q.locationSize;et++)_(q.location+et,Te/q.locationSize,ae,ue,Ue*Re,(at+Te/q.locationSize*et)*Re,Ae)}else{if(J.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)d(q.location+Se,J.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Se=0;Se<q.locationSize;Se++)g(q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Se=0;Se<q.locationSize;Se++)_(q.location+Se,Te/q.locationSize,ae,ue,Te*Re,Te/q.locationSize*Se*Re,Ae)}}else if(W!==void 0){let ue=W[U];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(q.location,ue);break;case 3:i.vertexAttrib3fv(q.location,ue);break;case 4:i.vertexAttrib4fv(q.location,ue);break;default:i.vertexAttrib1fv(q.location,ue)}}}}M()}function T(){I();for(let G in n){let F=n[G];for(let B in F){let Z=F[B];for(let H in Z){let z=Z[H];for(let W in z)h(z[W].object),delete z[W];delete Z[H]}}delete n[G]}}function b(G){if(n[G.id]===void 0)return;let F=n[G.id];for(let B in F){let Z=F[B];for(let H in Z){let z=Z[H];for(let W in z)h(z[W].object),delete z[W];delete Z[H]}}delete n[G.id]}function y(G){for(let F in n){let B=n[F];for(let Z in B){let H=B[Z];if(H[G.id]===void 0)continue;let z=H[G.id];for(let W in z)h(z[W].object),delete z[W];delete H[G.id]}}}function v(G){for(let F in n){let B=n[F],Z=G.isInstancedMesh===!0?G.id:0,H=B[Z];if(H!==void 0){for(let z in H){let W=H[z];for(let U in W)h(W[U].object),delete W[U];delete H[z]}delete B[Z],Object.keys(B).length===0&&delete n[F]}}}function I(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Ux(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==di&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let v=y===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Un&&y!==Bn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Et("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:E,maxSamples:T,samples:b}}function kx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,_=M*4,E=d.clippingState||null;c.value=E,E=h(m,u,_,p);for(let T=0;T!==_;++T)E[T]=t[T];d.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let d=p+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,E=p;_!==x;++_,E+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var lf=256,zx=3,Vx=20,Af=256,Cf=16,Wx=3,Xx=new k,Yx=new Ze,_r=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Yx));let g=new xr(n,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lf,ec(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===us?this._setSize(e.image.length===0?lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sc(e,!1,!1),n=Math.log2(e)-zx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Zx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function qx(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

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
	`)}function Zx(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function $x(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Jx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===wo||p===Ro)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Bo(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===wo||p===Ro,x=p===qi||p===us;if(m||x){let g=t.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new _r(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return m&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new _r(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,p){return p===wo?u.mapping=qi:p===Ro&&(u.mapping=us),u}function c(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Kx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let M=x!==null?x.count:g.count-1,_=g.count>=65535?rr:sr,E=new _(Math.ceil(M/3)*6,1),T=E.array;if(x!==null){let y=x.array;d=x.version;for(let v=0,I=0;v<M;v+=3){let S=y[v+0],G=y[v+1],F=y[v+2];T[I++]=S,T[I++]=G,T[I++]=G,T[I++]=F,T[I++]=F,T[I++]=S}}else{d=g.version;for(let y=0,v=0;y<M;y+=3){let I=y+0,S=y+1,G=y+2;T[v++]=I,T[v++]=S,T[v++]=S,T[v++]=G,T[v++]=G,T[v++]=I}}E.version=d;let b=r.get(m);b&&e.remove(b),r.set(m,E)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function jx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ey(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,e,t){let n=new WeakMap,s=new Jt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let E=a.attributes.position.count*_,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*T*4*f),y=new Qr(b,E,T,f);y.type=Bn,y.needsUpdate=!0;let v=_*4;for(let S=0;S<f;S++){let G=g[S],F=d[S],B=M[S],Z=E*T*4*S;for(let H=0;H<G.count;H++){let z=H*v;p===!0&&(s.fromBufferAttribute(G,H),b[Z+z+0]=s.x,b[Z+z+1]=s.y,b[Z+z+2]=s.z,b[Z+z+3]=0),m===!0&&(s.fromBufferAttribute(F,H),b[Z+z+4]=s.x,b[Z+z+5]=s.y,b[Z+z+6]=s.z,b[Z+z+7]=0),x===!0&&(s.fromBufferAttribute(B,H),b[Z+z+8]=s.x,b[Z+z+9]=s.y,b[Z+z+10]=s.z,b[Z+z+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new Ne(E,T)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ny(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var iy={[vh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function sy(i,e,t,n,s,r){let o=new Yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Kt;h.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let f=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,f),p=new bo(-1,1,1,-1,0,1),m=null,x=null,g=!1,d,M=null,_=[],E=!1,T=performance.now();this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),c!==null&&c.setSize(b,y);for(let v=0;v<_.length;v++){let I=_[v];I.setSize&&I.setSize(b,y)}},this.setEffects=function(b){_=b,E=_.length>0&&_[0].isRenderPass===!0;let y=o.width,v=o.height;_.length>0&&a===null&&(a=new Yn(y,v,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new Yn(y,v,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(S=>S.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Xi(y,v),r===!0&&(l.format=Ii,l.type=Rs)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let S=0;S<_.length;S++){let G=_[S];G.setSize&&G.setSize(y,v),I&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(l)}},this.begin=function(b,y){if(g||b.toneMapping===Pi&&_.length===0)return!1;if(M=y,y!==null){let v=y.width,I=y.height;(o.width!==v||o.height!==I)&&this.setSize(v,I)}return E===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=Pi,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=d,g=!0;let y=performance.now(),v=(y-T)/1e3;T=y;let I=o,S=a;for(let G=0;G<_.length;G++){let F=_[G];F.enabled!==!1&&(F.render(b,S,I,v),F.needsSwap!==!1&&(I=S,S=S===a?c:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},Ot.getTransfer(m)===qt&&(f.defines.SRGB_TRANSFER="");let G=iy[x];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(M),b.render(u,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Pf=new In,If=new Xi(1,1),Hf=new ro(1),Lf=new Qr,Df=new Wa,Nf=new so,cf=[],hf=[],uf=new Float32Array(16),df=new Float32Array(9),ff=new Float32Array(4);function Sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(_n(t,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),Tn(t,n)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(_n(t,n))return;df.set(n),i.uniformMatrix3fv(this.addr,!1,df),Tn(t,n)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(_n(t,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),Tn(t,n)}}function dy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function ac(i){return i.version===0&&(i.compareFunction=Fh,i.needsUpdate=!0),i}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ac(If):r=Pf,t.setTexture2D(e||r,s)}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Df,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ac(Hf):r=Nf,t.setTextureCube(e||r,s)}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lf,s)}function Ty(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return yy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return _y}}function Sy(i,e){i.uniform1fv(this.addr,e)}function wy(i,e){let t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ry(i,e){let t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ay(i,e){let t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Cy(i,e){let t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Py(i,e){let t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Iy(i,e){let t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hy(i,e){i.uniform1iv(this.addr,e)}function Ly(i,e){i.uniform2iv(this.addr,e)}function Dy(i,e){i.uniform3iv(this.addr,e)}function Ny(i,e){i.uniform4iv(this.addr,e)}function By(i,e){i.uniform1uiv(this.addr,e)}function Fy(i,e){i.uniform2uiv(this.addr,e)}function Oy(i,e){i.uniform3uiv(this.addr,e)}function Uy(i,e){i.uniform4uiv(this.addr,e)}function Gy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ac(If):o=Pf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ky(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Df,r[o])}function zy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ac(Hf):o=Nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Vy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lf,r[o])}function Wy(i){switch(i){case 5126:return Sy;case 35664:return wy;case 35665:return Ry;case 35666:return Ay;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Hy;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return By;case 36294:return Fy;case 36295:return Oy;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Vy}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ty(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wy(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function pf(i,e){i.seq.push(e),i.map[e.id]=e}function Xy(i,e,t){let n=i.name,s=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),o=Yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pf(t,l===void 0?new $h(a,i,e):new Jh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Kh(a),pf(t,f)),t=f}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Xy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yy=37297,qy=0;function Zy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gf=new St;function $y(i){Ot._getMatrix(gf,Ot.workingColorSpace,i);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zy(i.getShaderSource(e),a)}else return r}function Jy(i,e){let t=$y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[vh]:"Linear",[bh]:"Reinhard",[_h]:"Cineon",[So]:"ACESFilmic",[Sh]:"AgX",[wh]:"Neutral",[Th]:"Custom"};function Qy(i,e){let t=Ky[e];return t===void 0?(Et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new k;function jy(){Ot.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function tE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function No(i){return i!==""}function yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(iE,sE)}function sE(i,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(t)}var rE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(i){return i.replace(rE,oE)}function oE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var aE={[To]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function lE(i){return aE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cE={[us]:"ENVMAP_MODE_REFRACTION"};function hE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uE={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function dE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uE[i.combine]||"ENVMAP_BLENDING_NONE"}function fE(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=lE(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hE(t),f=dE(t),u=eE(t),p=tE(r),m=s.createProgram(),x,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(No).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(No).join(`
`),g.length>0&&(g+=`
`)):(x=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),g=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Dt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),o=Qh(o),o=yf(o,t),o=Ef(o,t),a=Qh(a),a=yf(a,t),a=Ef(a,t),o=Mf(o),a=Mf(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=d+x+o,_=d+g+a,E=mf(s,s.VERTEX_SHADER,M),T=mf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,E),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(S){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(T)||"",Z=G.trim(),H=F.trim(),z=B.trim(),W=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,T);else{let q=xf(s,E,"vertex"),J=xf(s,T,"fragment");bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Z+`
`+q+`
`+J)}else Z!==""?Et("WebGLProgram: Program Info Log:",Z):(H===""||z==="")&&(U=!1);U&&(S.diagnostics={runnable:W,programLog:Z,vertexShader:{log:H,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(E),s.deleteShader(T),y=new br(s,m),v=nE(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Yy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var pE=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=pE++,this.code=e,this.usedTimes=0}};function mE(i){return i===ds||i===Ho||i===Lo}function gE(i,e,t,n,s,r){let o=new jr,a=new jh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,I,S,G,F){let B=S.fog,Z=G.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||H,z),U=u[y.type],q=n.precision;y.precision!==null&&(q=n.getMaxPrecision(y.precision),q!==y.precision&&Et("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ue=J!==void 0?J.length:0,Te=0;Z.morphAttributes.position!==void 0&&(Te=1),Z.morphAttributes.normal!==void 0&&(Te=2),Z.morphAttributes.color!==void 0&&(Te=3);let Be,j,ae,Re;if(U){let je=Li[U];Be=je.vertexShader,j=je.fragmentShader}else{Be=y.vertexShader,j=y.fragmentShader;let je=a.getVertexShaderStage(y),Pt=a.getFragmentShaderStage(y);a.update(y,je,Pt),ae=je.id,Re=Pt.id}let Ae=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ue=G.isInstancedMesh===!0,at=G.isBatchedMesh===!0,et=!!y.map,ct=!!y.matcap,Fe=!!W,X=Fe&&W.isPMREMTexture===!0,$=!!y.aoMap,oe=!!y.lightMap,le=!!y.bumpMap&&y.wireframe===!1,Q=!!y.normalMap,fe=!!y.displacementMap,ve=!!y.emissiveMap,$e=!!y.metalnessMap,it=!!y.roughnessMap,gt=y.anisotropy>0,P=y.clearcoat>0,ce=y.diffuseRoughness>0,we=y.dispersion>0,be=y.retroreflectivity>0,me=y.iridescence>0,wt=y.sheen>0,st=y.transmission>0,xt=gt&&!!y.anisotropyMap,L=P&&!!y.clearcoatMap,R=P&&!!y.clearcoatNormalMap,ee=P&&!!y.clearcoatRoughnessMap,Ie=ce&&!!y.diffuseRoughnessMap,Me=me&&!!y.iridescenceMap,ze=me&&!!y.iridescenceThicknessMap,Je=wt&&!!y.sheenColorMap,ge=wt&&!!y.sheenRoughnessMap,ye=!!y.specularMap,Ve=!!y.specularColorMap,rt=!!y.specularIntensityMap,V=st&&!!y.transmissionMap,pe=st&&!!y.thicknessMap,He=!!y.gradientMap,Ge=!!y.alphaMap,Ke=y.alphaTest>0,Qe=!!y.alphaHash,yt=!!y.extensions,Le=Pi;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Ct=X?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ut={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:Be,fragmentShader:j,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:at,batchingColor:at&&G._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&G.instanceColor!==null,instancingMorph:Ue&&G.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:ct,envMap:Fe,envMapMode:Fe&&W.mapping,envMapPMREM:X,envMapMaxLod:X?Ct.length-1:null,envMapSize:X?Ct[0].width:null,aoMap:$,lightMap:oe,bumpMap:le,normalMap:Q,displacementMap:fe,emissiveMap:ve,normalMapObjectSpace:Q&&y.normalMapType===Od,normalMapTangentSpace:Q&&y.normalMapType===Ql,packedNormalMap:Q&&y.normalMapType===Ql&&mE(y.normalMap.format),metalnessMap:$e,roughnessMap:it,anisotropy:gt,anisotropyMap:xt,clearcoat:P,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:ee,diffuseRoughness:ce,diffuseRoughnessMap:Ie,dispersion:we,retroreflection:be,iridescence:me,iridescenceMap:Me,iridescenceThicknessMap:ze,sheen:wt,sheenColorMap:Je,sheenRoughnessMap:ge,specularMap:ye,specularColorMap:Ve,specularIntensityMap:rt,transmission:st,transmissionMap:V,thicknessMap:pe,gradientMap:He,opaque:y.transparent===!1&&y.blending===Er&&y.alphaToCoverage===!1,alphaMap:Ge,alphaTest:Ke,alphaHash:Qe,combine:y.combine,mapUv:et&&p(y.map.channel),aoMapUv:$&&p(y.aoMap.channel),lightMapUv:oe&&p(y.lightMap.channel),bumpMapUv:le&&p(y.bumpMap.channel),normalMapUv:Q&&p(y.normalMap.channel),displacementMapUv:fe&&p(y.displacementMap.channel),emissiveMapUv:ve&&p(y.emissiveMap.channel),metalnessMapUv:$e&&p(y.metalnessMap.channel),roughnessMapUv:it&&p(y.roughnessMap.channel),anisotropyMapUv:xt&&p(y.anisotropyMap.channel),clearcoatMapUv:L&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ie&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(y.sheenRoughnessMap.channel),specularMapUv:ye&&p(y.specularMap.channel),specularColorMapUv:Ve&&p(y.specularColorMap.channel),specularIntensityMapUv:rt&&p(y.specularIntensityMap.channel),transmissionMapUv:V&&p(y.transmissionMap.channel),thicknessMapUv:pe&&p(y.thicknessMap.channel),alphaMapUv:Ge&&p(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Q||gt),vertexNormals:!!Z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(et||Ge),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||Z.attributes.normal===void 0&&Q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Te,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(je=>je.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&Ot.getTransfer(y.map.colorSpace)===qt,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(y.emissiveMap.colorSpace)===qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ft,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:yt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&y.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)v.push(I),v.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(v,y),d(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function d(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function M(y){let v=u[y.type],I;if(v){let S=Li[v];I=tf.clone(S.uniforms)}else I=y.uniforms;return I}function _(y,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new fE(i,v,y,s),l.push(I),h.set(v,I)),I}function E(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:_,releaseProgram:E,releaseShaderCache:T,programs:l,dispose:b}}function xE(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _f(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,x,g,d){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:d},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=m,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=g,M.group=d),e++,M}function c(u,p,m,x,g,d,M){M.reversedDepth===!0&&(g=-g);let _=a(u,p,m,x,g,d);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(u,p,m,x,g,d){let M=a(u,p,m,x,g,d);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||yE),n.length>1&&n.sort(p||bf),s.length>1&&s.sort(p||bf)}function f(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function EE(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _f,i.set(n,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ME(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ze};break;case"SpotLight":t={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function vE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bE=0;function _E(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function TE(i){let e=new ME,t=vE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Ut,o=new Ut;function a(l){let h=0,f=0,u=0,p=0,m=0,x=0,g=0,d=0,M=0,_=0,E=0,T=0,b=0,y=0,v=0,I=0;l.sort(_E);for(let G=0,F=l.length;G<F;G++){let B=l[G],Z=B.color,H=B.intensity,z=B.distance,W=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ds?W=B.shadow.map.texture:W=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=Z.r*H,f+=Z.g*H,u+=Z.b*H;else if(B.isSunLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,J=t.get(B);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=W;let ue=q.getViewportCount();for(let Te=0;Te<ue;Te++)n.sunShadowMatrix[x+Te]=q.getMatrix(Te),n.sunShadowCascade[x+Te]=q._cascadeData[Te];x+=ue,m++}n.sun[p]=U,p++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,J=t.get(B);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=B.shadow.matrix,T++}n.directional[g]=U,g++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(Z).multiplyScalar(H),U.distance=z,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,n.spot[M]=U;let q=B.shadow;if(B.map&&(n.spotLightMap[v]=B.map,v++,q.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[M]=q.matrix,B.castShadow){let J=t.get(B);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=W,y++}M++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(Z).multiplyScalar(H),U.halfWidth.set(B.width*.5,0,0),U.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=U,_++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let q=B.shadow,J=t.get(B);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[d]=J,n.pointShadowMap[d]=W,n.pointShadowMatrix[d]=B.shadow.matrix,b++}n.point[d]=U,d++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(H),U.groundColor.copy(B.groundColor).multiplyScalar(H),n.hemi[E]=U,E++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.sunLength!==p||S.directionalLength!==g||S.pointLength!==d||S.spotLength!==M||S.rectAreaLength!==_||S.hemiLength!==E||S.numSunShadows!==m||S.numDirectionalShadows!==T||S.numPointShadows!==b||S.numSpotShadows!==y||S.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=d,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,S.sunLength=p,S.directionalLength=g,S.pointLength=d,S.spotLength=M,S.rectAreaLength=_,S.hemiLength=E,S.numSunShadows=m,S.numDirectionalShadows=T,S.numPointShadows=b,S.numSpotShadows=y,S.numSpotMaps=v,n.version=bE++)}function c(l,h){let f=0,u=0,p=0,m=0,x=0,g=0,d=h.matrixWorldInverse;for(let M=0,_=l.length;M<_;M++){let E=l[M];if(E.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(d),f++}else if(E.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),u++}else if(E.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),m++}else if(E.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(E.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(d),p++}else if(E.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:n}}function Tf(i){let e=new TE(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function SE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tf(i),e.set(s,[a])):r>=o.length?(a=new Tf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RE=`uniform sampler2D shadow_pass;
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
}`,AE=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],CE=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Sf=new Ut,Do=new k,qh=new k;function PE(i,e,t){let n=new rs,s=new Ne,r=new Ne,o=new Jt,a=new tl,c=new nl,l={},h=t.maxTextureSize,f={[hs]:Nn,[Nn]:hs,[Ft]:Ft},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:wE,fragmentShader:RE}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Kt;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new A(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let d=this.type;this.render=function(b,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===md&&(Et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let I=i.getRenderTarget(),S=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ts),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=d!==this.type;B&&y.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(H=>H.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,H=b.length;Z<H;Z++){let z=b[Z],W=z.shadow;if(W===void 0){Et("WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let U=W.getFrameExtents();s.multiply(U),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===yr){if(z.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Yn(s.x,s.y,{format:ds,type:ui,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),W.map.texture.name=z.name+".shadowMap",W.map.depthTexture=new Xi(s.x,s.y,Bn),W.map.depthTexture.name=z.name+".shadowMapDepth",W.map.depthTexture.format=Mi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un}else z.isPointLight?(W.map=new Bo(s.x),W.map.depthTexture=new ro(s.x,hi)):(W.map=new Yn(s.x,s.y),W.map.depthTexture=new Xi(s.x,s.y,hi)),W.map.depthTexture.name=z.name+".shadowMap",W.map.depthTexture.format=Mi,this.type===To?(W.map.depthTexture.compareFunction=q?Bh:Nh,W.map.depthTexture.minFilter=Dn,W.map.depthTexture.magFilter=Dn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let J=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();z.isPointLight!==!0&&W.updateMatrices(z,v);let ue=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let Te=0;Te<J;Te++){let Be=W.getCamera(Te);if(z.isPointLight){let j=W.camera,ae=W.matrix,Re=z.distance||j.far;Re!==j.far&&(j.far=Re,j.updateProjectionMatrix()),Do.setFromMatrixPosition(z.matrixWorld),j.position.copy(Do),qh.copy(j.position),qh.add(AE[Te]),j.up.copy(CE[Te]),j.lookAt(qh),j.updateMatrixWorld(),ae.makeTranslation(-Do.x,-Do.y,-Do.z),Sf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Sf,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(W.map),i.clear());let j=W.getViewport(Te);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(o)}n=W.getFrustum(Te),E(y,v,Be,z,ue,this.type)}W.isPointLightShadow!==!0&&this.type===yr&&M(W,v),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(I,S,G)};function M(b,y){let v=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Yn(s.x,s.y,{format:ds,type:ui}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,v,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,v,p,x,null)}function _(b,y,v,I){let S=null,G=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(G!==void 0)S=G;else if(S=v.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=S.uuid,B=y.uuid,Z=l[F];Z===void 0&&(Z={},l[F]=Z);let H=Z[B];H===void 0&&(H=S.clone(),Z[B]=H,y.addEventListener("dispose",T)),S=H}if(S.visible=y.visible,S.wireframe=y.wireframe,I===yr?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:f[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=v}return S}function E(b,y,v,I,S,G){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&G===yr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let Z=e.update(b),H=b.material;if(Array.isArray(H)){let z=Z.groups;for(let W=0,U=z.length;W<U;W++){let q=z[W],J=H[q.materialIndex];if(J&&J.visible){let ue=_(b,J,I,G);b.onBeforeShadow(i,b,y,v,Z,ue,q),i.renderBufferDirect(v,null,Z,ue,b,q),b.onAfterShadow(i,b,y,v,Z,ue,q)}}}else if(H.visible){let z=_(b,H,I,G);b.onBeforeShadow(i,b,y,v,Z,z,null),i.renderBufferDirect(v,null,Z,z,b,null),b.onAfterShadow(i,b,y,v,Z,z,null)}}let B=b.children;for(let Z=0,H=B.length;Z<H;Z++)E(B[Z],y,v,I,S,G)}function T(b){b.target.removeEventListener("dispose",T);for(let v in l){let I=l[v],S=b.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}}function IE(i,e){function t(){let V=!1,pe=new Jt,He=null,Ge=new Jt(0,0,0,0);return{setMask:function(Ke){He!==Ke&&!V&&(i.colorMask(Ke,Ke,Ke,Ke),He=Ke)},setLocked:function(Ke){V=Ke},setClear:function(Ke,Qe,yt,Le,Ct){Ct===!0&&(Ke*=Le,Qe*=Le,yt*=Le),pe.set(Ke,Qe,yt,Le),Ge.equals(pe)===!1&&(i.clearColor(Ke,Qe,yt,Le),Ge.copy(pe))},reset:function(){V=!1,He=null,Ge.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,He=null,Ge=null,Ke=null;return{setReversed:function(Qe){if(pe!==Qe){let yt=e.get("EXT_clip_control");Qe?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),pe=Qe;let Le=Ke;Ke=null,this.setClear(Le)}},getReversed:function(){return pe},setTest:function(Qe){Qe?Se(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(Qe){He!==Qe&&!V&&(i.depthMask(Qe),He=Qe)},setFunc:function(Qe){if(pe&&(Qe=$d[Qe]),Ge!==Qe){switch(Qe){case Ha:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=Qe}},setLocked:function(Qe){V=Qe},setClear:function(Qe){Ke!==Qe&&(Ke=Qe,pe&&(Qe=1-Qe),i.clearDepth(Qe))},reset:function(){V=!1,He=null,Ge=null,Ke=null,pe=!1}}}function s(){let V=!1,pe=null,He=null,Ge=null,Ke=null,Qe=null,yt=null,Le=null,Ct=null;return{setTest:function(ut){V||(ut?Se(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(ut){pe!==ut&&!V&&(i.stencilMask(ut),pe=ut)},setFunc:function(ut,je,Pt){(He!==ut||Ge!==je||Ke!==Pt)&&(i.stencilFunc(ut,je,Pt),He=ut,Ge=je,Ke=Pt)},setOp:function(ut,je,Pt){(Qe!==ut||yt!==je||Le!==Pt)&&(i.stencilOp(ut,je,Pt),Qe=ut,yt=je,Le=Pt)},setLocked:function(ut){V=ut},setClear:function(ut){Ct!==ut&&(i.clearStencil(ut),Ct=ut)},reset:function(){V=!1,pe=null,He=null,Ge=null,Ke=null,Qe=null,yt=null,Le=null,Ct=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],x=null,g=!1,d=null,M=null,_=null,E=null,T=null,b=null,y=null,v=new Ze(0,0,0),I=0,S=!1,G=null,F=null,B=null,Z=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,U=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=U>=1):q.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=U>=2);let J=null,ue={},Te=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),j=new Jt().fromArray(Te),ae=new Jt().fromArray(Be);function Re(V,pe,He,Ge){let Ke=new Uint8Array(4),Qe=i.createTexture();i.bindTexture(V,Qe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<He;yt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,Ke):i.texImage2D(pe+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ke);return Qe}let Ae={};Ae[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(Ks),Q(!1),fe(mh),Se(i.CULL_FACE),oe(Ts);function Se(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Ue(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function at(V,pe){return V===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pe&&u[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),u[i.DRAW_FRAMEBUFFER]=pe,u[i.READ_FRAMEBUFFER]=pe,!0):u[V]===pe?!1:(i.bindFramebuffer(V,pe),u[V]=pe,!0)}function et(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),u[V]||null}function ct(V,pe){let He=m,Ge=!1;if(V){He=p.get(pe),He===void 0&&(He=[],p.set(pe,He));let Ke=V.textures;if(He.length!==Ke.length||He[0]!==i.COLOR_ATTACHMENT0){for(let Qe=0,yt=Ke.length;Qe<yt;Qe++)He[Qe]=i.COLOR_ATTACHMENT0+Qe;He.length=Ke.length,Ge=!0}}else He[0]!==i.BACK&&(He[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(He)}function Fe(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let X={[Ss]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};X[Ed]=i.MIN,X[Md]=i.MAX;let $={[vd]:i.ZERO,[bd]:i.ONE,[_d]:i.SRC_COLOR,[yh]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(V,pe,He,Ge,Ke,Qe,yt,Le,Ct,ut){if(V===Ts){g===!0&&(Ue(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),V!==gd){if(V!==d||ut!==S){if((M!==Ss||T!==Ss)&&(i.blendEquation(i.FUNC_ADD),M=Ss,T=Ss),ut)switch(V){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:bt("WebGLState: Invalid blending: ",V);break}else switch(V){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",V);break}_=null,E=null,b=null,y=null,v.set(0,0,0),I=0,d=V,S=ut}return}Ke=Ke||pe,Qe=Qe||He,yt=yt||Ge,(pe!==M||Ke!==T)&&(i.blendEquationSeparate(X[pe],X[Ke]),M=pe,T=Ke),(He!==_||Ge!==E||Qe!==b||yt!==y)&&(i.blendFuncSeparate($[He],$[Ge],$[Qe],$[yt]),_=He,E=Ge,b=Qe,y=yt),(Le.equals(v)===!1||Ct!==I)&&(i.blendColor(Le.r,Le.g,Le.b,Ct),v.copy(Le),I=Ct),d=V,S=!1}function le(V,pe){V.side===Ft?Ue(i.CULL_FACE):Se(i.CULL_FACE);let He=V.side===Nn;pe&&(He=!He),Q(He),V.blending===Er&&V.transparent===!1?oe(Ts):oe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ge=V.stencilWrite;a.setTest(Ge),Ge&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){G!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),G=V)}function fe(V){V!==fd?(Se(i.CULL_FACE),V!==F&&(V===mh?i.cullFace(i.BACK):V===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),F=V}function ve(V){V!==B&&(W&&i.lineWidth(V),B=V)}function $e(V,pe,He){V?(Se(i.POLYGON_OFFSET_FILL),(Z!==pe||H!==He)&&(Z=pe,H=He,o.getReversed()&&(pe=-pe,He=-He),i.polygonOffset(pe,He))):Ue(i.POLYGON_OFFSET_FILL)}function it(V){V?Se(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function gt(V){V===void 0&&(V=i.TEXTURE0+z-1),J!==V&&(i.activeTexture(V),J=V)}function P(V,pe,He){He===void 0&&(J===null?He=i.TEXTURE0+z-1:He=J);let Ge=ue[He];Ge===void 0&&(Ge={type:void 0,texture:void 0},ue[He]=Ge),(Ge.type!==V||Ge.texture!==pe)&&(J!==He&&(i.activeTexture(He),J=He),i.bindTexture(V,pe||Ae[V]),Ge.type=V,Ge.texture=pe)}function ce(){let V=ue[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function me(){try{i.texSubImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function wt(){try{i.texSubImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function L(){try{i.texStorage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function R(){try{i.texStorage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function ee(){try{i.texImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function Ie(){try{i.texImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function Me(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function ze(V,pe){f[V]!==pe&&(i.pixelStorei(V,pe),f[V]=pe)}function Je(V){j.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),j.copy(V))}function ge(V){ae.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ae.copy(V))}function ye(V,pe){let He=l.get(pe);He===void 0&&(He=new WeakMap,l.set(pe,He));let Ge=He.get(V);Ge===void 0&&(Ge=i.getUniformBlockIndex(pe,V.name),i.uniformBlockBinding(pe,Ge,Ge),He.set(V,Ge))}function Ve(V,pe,He){let Ke=l.get(pe).get(V);c[Ke]!==He&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ke,He),c[Ke]=He)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,ue={},u={},c={},p=new WeakMap,m=[],x=null,g=!1,d=null,M=null,_=null,E=null,T=null,b=null,y=null,v=new Ze(0,0,0),I=0,S=!1,G=null,F=null,B=null,Z=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:Ue,bindFramebuffer:at,getBoundFramebuffer:et,drawBuffers:ct,useProgram:Fe,setBlending:oe,setMaterial:le,setFlipSided:Q,setCullFace:fe,setLineWidth:ve,setPolygonOffset:$e,setScissorTest:it,activeTexture:gt,bindTexture:P,unbindTexture:ce,compressedTexImage2D:we,compressedTexImage3D:be,texImage2D:ee,texImage3D:Ie,pixelStorei:ze,getParameter:Me,updateUBOMapping:ye,uniformBlockBinding:Ve,texStorage2D:L,texStorage3D:R,texSubImage2D:me,texSubImage3D:wt,compressedTexSubImage2D:st,compressedTexSubImage3D:xt,scissor:Je,viewport:ge,reset:rt}}function HE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,R){return g?new OffscreenCanvas(L,R):js("canvas")}function M(L,R,ee){let Ie=1,Me=xt(L);if((Me.width>ee||Me.height>ee)&&(Ie=ee/Math.max(Me.width,Me.height)),Ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ze=Math.floor(Ie*Me.width),Je=Math.floor(Ie*Me.height);u===void 0&&(u=d(ze,Je));let ge=R?d(ze,Je):u;return ge.width=ze,ge.height=Je,ge.getContext("2d").drawImage(L,0,0,ze,Je),Et("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+ze+"x"+Je+")."),ge}else return"data"in L&&Et("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),L;return L}function _(L){return L.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function E(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,R,ee,Ie,Me,ze=!1){if(L!==null){if(i[L]!==void 0)return i[L];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Je;Ie&&(Je=e.get("EXT_texture_norm16"),Je||Et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=R;if(R===i.RED&&(ee===i.FLOAT&&(ge=i.R32F),ee===i.HALF_FLOAT&&(ge=i.R16F),ee===i.UNSIGNED_BYTE&&(ge=i.R8),ee===i.UNSIGNED_SHORT&&Je&&(ge=Je.R16_EXT),ee===i.SHORT&&Je&&(ge=Je.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ge=i.R8UI),ee===i.UNSIGNED_SHORT&&(ge=i.R16UI),ee===i.UNSIGNED_INT&&(ge=i.R32UI),ee===i.BYTE&&(ge=i.R8I),ee===i.SHORT&&(ge=i.R16I),ee===i.INT&&(ge=i.R32I)),R===i.RG&&(ee===i.FLOAT&&(ge=i.RG32F),ee===i.HALF_FLOAT&&(ge=i.RG16F),ee===i.UNSIGNED_BYTE&&(ge=i.RG8),ee===i.UNSIGNED_SHORT&&Je&&(ge=Je.RG16_EXT),ee===i.SHORT&&Je&&(ge=Je.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ge=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ge=i.RG16UI),ee===i.UNSIGNED_INT&&(ge=i.RG32UI),ee===i.BYTE&&(ge=i.RG8I),ee===i.SHORT&&(ge=i.RG16I),ee===i.INT&&(ge=i.RG32I)),R===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),ee===i.UNSIGNED_INT&&(ge=i.RGB32UI),ee===i.BYTE&&(ge=i.RGB8I),ee===i.SHORT&&(ge=i.RGB16I),ee===i.INT&&(ge=i.RGB32I)),R===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ge=i.RGBA32UI),ee===i.BYTE&&(ge=i.RGBA8I),ee===i.SHORT&&(ge=i.RGBA16I),ee===i.INT&&(ge=i.RGBA32I)),R===i.RGB&&(ee===i.UNSIGNED_SHORT&&Je&&(ge=Je.RGB16_EXT),ee===i.SHORT&&Je&&(ge=Je.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),R===i.RGBA){let ye=ze?Kr:Ot.getTransfer(Me);ee===i.FLOAT&&(ge=i.RGBA32F),ee===i.HALF_FLOAT&&(ge=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ge=ye===qt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Je&&(ge=Je.RGBA16_EXT),ee===i.SHORT&&Je&&(ge=Je.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function y(L,R){let ee;return L?R===null||R===hi||R===Rs?ee=i.DEPTH24_STENCIL8:R===Bn?ee=i.DEPTH32F_STENCIL8:R===Mr&&(ee=i.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===hi||R===Rs?ee=i.DEPTH_COMPONENT24:R===Bn?ee=i.DEPTH_COMPONENT32F:R===Mr&&(ee=i.DEPTH_COMPONENT16),ee}function v(L,R){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==Dn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function I(L){let R=new WeakRef(L);n.get(L).__ref=R,m.add(R),x.register(L,R,R)}function S(L){let R=n.get(L).__ref;R!==void 0&&(m.delete(R),x.unregister(R))}function G(L){B(L.target)}function F(L){Z(L.target)}function B(L){L.removeEventListener("dispose",G),S(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function Z(L){L.removeEventListener("dispose",F),S(L),U(L)}function H(){for(let L of m){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?Z(R):B(R))}m.clear(),f.clear()}function z(L){let R=n.get(L);if(R.__webglInit===void 0)return;let ee=L.source,Ie=p.get(ee);if(Ie){let Me=Ie[R.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&W(L),Object.keys(Ie).length===0&&p.delete(ee)}n.remove(L)}function W(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let ee=L.source,Ie=p.get(ee);delete Ie[R.__cacheKey],o.memory.textures--}function U(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ee=L.depthTexture;if(ee&&ee.renderTarget===L&&B(ee),L.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(R.__webglFramebuffer[Me]))for(let ze=0;ze<R.__webglFramebuffer[Me].length;ze++)i.deleteFramebuffer(R.__webglFramebuffer[Me][ze]);else i.deleteFramebuffer(R.__webglFramebuffer[Me]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Me])}else{if(Array.isArray(R.__webglFramebuffer))for(let Me=0;Me<R.__webglFramebuffer.length;Me++)i.deleteFramebuffer(R.__webglFramebuffer[Me]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Me=0;Me<R.__webglColorRenderbuffer.length;Me++)R.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Me]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Ie=L.textures;for(let Me=0,ze=Ie.length;Me<ze;Me++){let Je=n.get(Ie[Me]);Je.__webglTexture&&(i.deleteTexture(Je.__webglTexture),o.memory.textures--),n.remove(Ie[Me])}n.remove(L)}let q=0;function J(){q=0}function ue(){return q}function Te(L){q=L}function Be(){let L=q;return L>=s.maxTextures&&Et("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function j(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function ae(L,R){let ee=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ee.__version!==L.version){let Ie=L.image;if(Ie===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)Et("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ee,L,R);return}}else L.isExternalTexture&&(ee.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+R)}function Re(L,R){let ee=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){oe(ee,L,R);return}else L.isExternalTexture&&(ee.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+R)}function Ae(L,R){let ee=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){oe(ee,L,R);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+R)}function Se(L,R){let ee=n.get(L);if(L.version>0&&ee.__version!==L.version){le(ee,L,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+R)}let Ue={[Xn]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},at={[un]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Ah]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Bd]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},et={[Gd]:i.NEVER,[Fh]:i.ALWAYS,[kd]:i.LESS,[Nh]:i.LEQUAL,[zd]:i.EQUAL,[Bh]:i.GEQUAL,[Vd]:i.GREATER,[Wd]:i.NOTEQUAL};function ct(L,R){let ee=R.magFilter,Ie=R.minFilter;if(R.type===Bn&&R.format!==Mi&&R.format!==Ii&&e.has("OES_texture_float_linear")===!1&&((ee!==un||Ie!==un&&Ie!==pl)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=un,Ie=Ie!==un&&Ie!==Dn&&R.mipmaps.length>0?pl:un),i.texParameteri(L,i.TEXTURE_WRAP_S,Ue[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ue[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ue[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,at[ee]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,at[Ie]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===un||R.minFilter!==Ah&&R.minFilter!==ws||R.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Fe(L,R){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",G),I(R));let Ie=R.source,Me=p.get(Ie);Me===void 0&&(Me={},p.set(Ie,Me));let ze=j(R);if(ze!==L.__cacheKey){Me[ze]===void 0&&(Me[ze]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),Me[ze].usedTimes++;let Je=Me[L.__cacheKey];Je!==void 0&&(Me[L.__cacheKey].usedTimes--,Je.usedTimes===0&&W(R)),L.__cacheKey=ze,L.__webglTexture=Me[ze].texture}return ee}function X(L,R,ee){return Math.floor(Math.floor(L/ee)/R)}function $(L,R,ee,Ie){let ze=L.updateRanges;if(ze.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ee,Ie,R.data);else{ze.sort((rt,V)=>rt.start-V.start);let Je=0;for(let rt=1;rt<ze.length;rt++){let V=ze[Je],pe=ze[rt],He=V.start+V.count,Ge=X(pe.start,R.width,4),Ke=X(V.start,R.width,4);pe.start<=He+1&&Ge===Ke&&X(pe.start+pe.count-1,R.width,4)===Ge?V.count=Math.max(V.count,pe.start+pe.count-V.start):(++Je,ze[Je]=pe)}ze.length=Je+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),ye=t.getParameter(i.UNPACK_SKIP_PIXELS),Ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let rt=0,V=ze.length;rt<V;rt++){let pe=ze[rt],He=Math.floor(pe.start/4),Ge=Math.ceil(pe.count/4),Ke=He%R.width,Qe=Math.floor(He/R.width),yt=Ge,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,Ke,Qe,yt,Le,ee,Ie,R.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function oe(L,R,ee){let Ie=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ie=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ie=i.TEXTURE_3D);let Me=Fe(L,R),ze=R.source;t.bindTexture(Ie,L.__webglTexture,i.TEXTURE0+ee);let Je=n.get(ze);if(ze.version!==Je.__version||Me===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Le=Ot.getPrimaries(Ot.workingColorSpace),Ct=R.colorSpace===Zi?null:Ot.getPrimaries(R.colorSpace),ut=R.colorSpace===Zi||Le===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ye=M(R.image,!1,s.maxTextureSize);ye=st(R,ye);let Ve=r.convert(R.format,R.colorSpace),rt=r.convert(R.type),V=b(R.internalFormat,Ve,rt,R.normalized,R.colorSpace,R.isVideoTexture);ct(Ie,R);let pe,He=R.mipmaps,Ge=R.isVideoTexture!==!0,Ke=Je.__version===void 0||Me===!0,Qe=ze.dataReady,yt=v(R,ye);if(R.isDepthTexture)V=y(R.format===Ii,R.type),Ke&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,V,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,V,ye.width,ye.height,0,Ve,rt,null));else if(R.isDataTexture)if(He.length>0){Ge&&Ke&&t.texStorage2D(i.TEXTURE_2D,yt,V,He[0].width,He[0].height);for(let Le=0,Ct=He.length;Le<Ct;Le++)pe=He[Le],Ge?Qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,pe.width,pe.height,Ve,rt,pe.data):t.texImage2D(i.TEXTURE_2D,Le,V,pe.width,pe.height,0,Ve,rt,pe.data);R.generateMipmaps=!1}else Ge?(Ke&&t.texStorage2D(i.TEXTURE_2D,yt,V,ye.width,ye.height),Qe&&$(R,ye,Ve,rt)):t.texImage2D(i.TEXTURE_2D,0,V,ye.width,ye.height,0,Ve,rt,ye.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ge&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,V,He[0].width,He[0].height,ye.depth);for(let Le=0,Ct=He.length;Le<Ct;Le++)if(pe=He[Le],R.format!==di)if(Ve!==null)if(Ge){if(Qe)if(R.layerUpdates.size>0){let ut=Xh(pe.width,pe.height,R.format,R.type);for(let je of R.layerUpdates){let Pt=pe.data.subarray(je*ut/pe.data.BYTES_PER_ELEMENT,(je+1)*ut/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,je,pe.width,pe.height,1,Ve,Pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,pe.width,pe.height,ye.depth,Ve,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,V,pe.width,pe.height,ye.depth,0,pe.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,pe.width,pe.height,ye.depth,Ve,rt,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,V,pe.width,pe.height,ye.depth,0,Ve,rt,pe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ge&&Ke&&t.texStorage2D(i.TEXTURE_2D,yt,V,He[0].width,He[0].height);for(let Le=0,Ct=He.length;Le<Ct;Le++)pe=He[Le],R.format!==di?Ve!==null?Ge?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,pe.width,pe.height,Ve,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,V,pe.width,pe.height,0,pe.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?Qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,pe.width,pe.height,Ve,rt,pe.data):t.texImage2D(i.TEXTURE_2D,Le,V,pe.width,pe.height,0,Ve,rt,pe.data)}else if(R.isDataArrayTexture)if(Ge){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,V,ye.width,ye.height,ye.depth),Qe)if(R.layerUpdates.size>0){let Le=Xh(ye.width,ye.height,R.format,R.type);for(let Ct of R.layerUpdates){let ut=ye.data.subarray(Ct*Le/ye.data.BYTES_PER_ELEMENT,(Ct+1)*Le/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,ye.width,ye.height,1,Ve,rt,ut)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ve,rt,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,ye.width,ye.height,ye.depth,0,Ve,rt,ye.data);else if(R.isData3DTexture)Ge?(Ke&&t.texStorage3D(i.TEXTURE_3D,yt,V,ye.width,ye.height,ye.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ve,rt,ye.data)):t.texImage3D(i.TEXTURE_3D,0,V,ye.width,ye.height,ye.depth,0,Ve,rt,ye.data);else if(R.isFramebufferTexture){if(Ke)if(Ge)t.texStorage2D(i.TEXTURE_2D,yt,V,ye.width,ye.height);else{let Le=ye.width,Ct=ye.height;for(let ut=0;ut<yt;ut++)t.texImage2D(i.TEXTURE_2D,ut,V,Le,Ct,0,Ve,rt,null),Le>>=1,Ct>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),ye.hasAttribute("drawable")||ye.setAttribute("drawable",""),ye.parentNode!==Le){Le.appendChild(ye),f.add(R),Le.onpaint=Pt=>{let N=Pt.changedElements;for(let C of f)N.includes(C.image)&&(C.needsUpdate=!0)},Le.requestPaint();return}let Ct;try{Ct=Le.getElementImageDefaultSize(ye)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;Le.requestPaint();return}let ut=Math.ceil(Ct.width),je=Math.ceil(Ct.height);if(ut===0||je===0)return;(Ke||L.__width!==ut||L.__height!==je)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ut,je,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=ut,L.__height=je),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ye,{width:ut,height:je}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ge&&Ke){let Le=xt(He[0]);t.texStorage2D(i.TEXTURE_2D,yt,V,Le.width,Le.height)}for(let Le=0,Ct=He.length;Le<Ct;Le++)pe=He[Le],Ge?Qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ve,rt,pe):t.texImage2D(i.TEXTURE_2D,Le,V,Ve,rt,pe);R.generateMipmaps=!1}else if(Ge){if(Ke){let Le=xt(ye);t.texStorage2D(i.TEXTURE_2D,yt,V,Le.width,Le.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,rt,ye)}else t.texImage2D(i.TEXTURE_2D,0,V,Ve,rt,ye);_(R)&&R.mipmapsAutoUpdate===!0&&E(Ie),Je.__version=ze.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function le(L,R,ee){if(R.image.length!==6)return;let Ie=Fe(L,R),Me=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ee);let ze=n.get(Me);if(Me.version!==ze.__version||Ie===!0){t.activeTexture(i.TEXTURE0+ee);let Je=Ot.getPrimaries(Ot.workingColorSpace),ge=R.colorSpace===Zi?null:Ot.getPrimaries(R.colorSpace),ye=R.colorSpace===Zi||Je===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ve=R.isCompressedTexture||R.image[0].isCompressedTexture,rt=R.image[0]&&R.image[0].isDataTexture,V=[];for(let je=0;je<6;je++)!Ve&&!rt?V[je]=M(R.image[je],!0,s.maxCubemapSize):V[je]=rt?R.image[je].image:R.image[je],V[je]=st(R,V[je]);let pe=V[0],He=r.convert(R.format,R.colorSpace),Ge=r.convert(R.type),Ke=b(R.internalFormat,He,Ge,R.normalized,R.colorSpace),Qe=R.isVideoTexture!==!0,yt=ze.__version===void 0||Ie===!0,Le=Me.dataReady,Ct=v(R,pe);ct(i.TEXTURE_CUBE_MAP,R);let ut;if(R.isDepthTexture){if(Ke=y(R.format===Ii,R.type),yt)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ke,pe.width,pe.height);else for(let je=0;je<6;je++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Ke,pe.width,pe.height,0,He,Ge,null)}else if(Ve){Qe&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ke,pe.width,pe.height);for(let je=0;je<6;je++){ut=V[je].mipmaps;for(let Pt=0;Pt<ut.length;Pt++){let N=ut[Pt];R.format!==di?He!==null?Qe?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt,0,0,N.width,N.height,He,N.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt,Ke,N.width,N.height,0,N.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt,0,0,N.width,N.height,He,Ge,N.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt,Ke,N.width,N.height,0,He,Ge,N.data)}}}else{if(ut=R.mipmaps,Qe&&yt){ut.length>0&&Ct++;let je=xt(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Ke,je.width,je.height)}for(let je=0;je<6;je++)if(rt){Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,0,0,V[je].width,V[je].height,He,Ge,V[je].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Ke,V[je].width,V[je].height,0,He,Ge,V[je].data);for(let Pt=0;Pt<ut.length;Pt++){let C=ut[Pt].image[je].image;Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt+1,0,0,C.width,C.height,He,Ge,C.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt+1,Ke,C.width,C.height,0,He,Ge,C.data)}}else{Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,0,0,He,Ge,V[je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Ke,He,Ge,V[je]);for(let Pt=0;Pt<ut.length;Pt++){let N=ut[Pt];Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt+1,0,0,He,Ge,N.image[je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Pt+1,Ke,He,Ge,N.image[je])}}}_(R)&&R.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ze.__version=Me.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Q(L,R,ee,Ie,Me,ze){let Je=r.convert(ee.format,ee.colorSpace),ge=r.convert(ee.type),ye=b(ee.internalFormat,Je,ge,ee.normalized,ee.colorSpace),Ve=n.get(R),rt=n.get(ee);if(rt.__renderTarget=R,!Ve.__hasExternalTextures){let V=Math.max(1,R.width>>ze),pe=Math.max(1,R.height>>ze);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,ze,ye,V,pe,R.depth,0,Je,ge,null):t.texImage2D(Me,ze,ye,V,pe,0,Je,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),me(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,Me,rt.__webglTexture,0,be(R)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ie,Me,rt.__webglTexture,ze),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(L,R,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let Ie=R.depthTexture,Me=Ie&&Ie.isDepthTexture?Ie.type:null,ze=y(R.stencilBuffer,Me),Je=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),ze,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),ze,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ze,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,L)}else{let Ie=R.textures;for(let Me=0;Me<Ie.length;Me++){let ze=Ie[Me],Je=r.convert(ze.format,ze.colorSpace),ge=r.convert(ze.type),ye=b(ze.internalFormat,Je,ge,ze.normalized,ze.colorSpace);me(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),ye,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),ye,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ye,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(L,R,ee){let Ie=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Me=n.get(R.depthTexture);Me.__renderTarget=R;let ze=Ie?R.depthTexture.image[0]:R.depthTexture.image;(!Me.__webglTexture||ze.width!==R.width||ze.height!==R.height)&&(ze.width=R.width,ze.height=R.height,R.depthTexture.needsUpdate=!0),Ie?Se(R.depthTexture,0):ae(R.depthTexture,0);let Je=Me.__webglTexture,ge=be(R),ye=Ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ve=R.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Mi)me(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ve,ye,Je,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ve,ye,Je,0);else if(R.depthTexture.format===Ii)me(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ve,ye,Je,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ve,ye,Je,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(L){let R=n.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let Ie=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ie){let Me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ie.removeEventListener("dispose",Me)};Ie.addEventListener("dispose",Me),R.__depthDisposeCallback=Me}R.__boundDepthTexture=Ie}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(ee)for(let Ie=0;Ie<6;Ie++)ve(R.__webglFramebuffer[Ie],L,Ie);else L.texture.mipmaps.length>0?ve(R.__webglFramebuffer[0],L,0):ve(R.__webglFramebuffer,L,0);else if(ee){R.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Ie]),R.__webglDepthbuffer[Ie]===void 0)R.__webglDepthbuffer[Ie]=i.createRenderbuffer(),fe(R.__webglDepthbuffer[Ie],L,!1);else{let Me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=R.__webglDepthbuffer[Ie];i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,ze)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),fe(R.__webglDepthbuffer,L,!1);else{let Me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,ze)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,R,ee){let Ie=n.get(L);R!==void 0&&Q(Ie.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&$e(L)}function gt(L){let R=L.texture,ee=n.get(L),Ie=n.get(R);L.addEventListener("dispose",F),I(L);let Me=L.textures,ze=L.isWebGLCubeRenderTarget===!0,Je=Me.length>1;if(Je||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture()),Ie.__version=R.version,o.memory.textures++),ze){ee.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(R.mipmaps.length>0){ee.__webglFramebuffer[ge]=[];for(let ye=0;ye<R.mipmaps.length;ye++)ee.__webglFramebuffer[ge][ye]=i.createFramebuffer()}else ee.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)ee.__webglFramebuffer[ge]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Je)for(let ge=0,ye=Me.length;ge<ye;ge++){let Ve=n.get(Me[ge]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&me(L)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ge=0;ge<Me.length;ge++){let ye=Me[ge];ee.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ge]);let Ve=r.convert(ye.format,ye.colorSpace),rt=r.convert(ye.type),V=b(ye.internalFormat,Ve,rt,ye.normalized,ye.colorSpace,L.isXRRenderTarget===!0),pe=be(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,V,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ze){t.bindTexture(i.TEXTURE_CUBE_MAP,Ie.__webglTexture),ct(i.TEXTURE_CUBE_MAP,R);for(let ge=0;ge<6;ge++)if(R.mipmaps.length>0)for(let ye=0;ye<R.mipmaps.length;ye++)Q(ee.__webglFramebuffer[ge][ye],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ye);else Q(ee.__webglFramebuffer[ge],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);_(R)?E(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Je){for(let ge=0,ye=Me.length;ge<ye;ge++){let Ve=Me[ge],rt=n.get(Ve),V=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,rt.__webglTexture),ct(V,Ve),Q(ee.__webglFramebuffer,L,Ve,i.COLOR_ATTACHMENT0+ge,V,0),_(Ve)&&E(V)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Ie.__webglTexture),ct(ge,R),R.mipmaps.length>0)for(let ye=0;ye<R.mipmaps.length;ye++)Q(ee.__webglFramebuffer[ye],L,R,i.COLOR_ATTACHMENT0,ge,ye);else Q(ee.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,ge,0);_(R)?E(ge):R.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&$e(L)}function P(L){let R=L.textures;for(let ee=0,Ie=R.length;ee<Ie;ee++){let Me=R[ee];if(_(Me)&&Me.mipmapsAutoUpdate===!0){let ze=T(L),Je=n.get(Me).__webglTexture;t.bindTexture(ze,Je),E(ze),t.unbindTexture()}}}let ce=[];function we(L){if(L.samples>0){if(me(L)===!1){let R=L.textures,ee=L.width,Ie=L.height,Me=i.COLOR_BUFFER_BIT,ze=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=n.get(L),ge=R.length>1;if(ge)for(let Ve=0;Ve<R.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ve=0;Ve<R.length;Ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Ve]);let rt=n.get(R[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,ee,Ie,0,0,ee,Ie,Me,i.NEAREST),c===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Ve),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ce.push(ze),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ve=0;Ve<R.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Ve]);let rt=n.get(R[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function be(L){return Math.min(s.maxSamples,L.samples)}function me(L){let R=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function wt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function st(L,R){let ee=L.colorSpace,Ie=L.format,Me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ee!==Jr&&ee!==Zi&&(Ot.getTransfer(ee)===qt?(Ie!==di||Me!==Un)&&Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",ee)),R}function xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Be,this.resetTextureUnits=J,this.getTextureUnits=ue,this.setTextureUnits=Te,this.setTexture2D=ae,this.setTexture2DArray=Re,this.setTexture3D=Ae,this.setTextureCube=Se,this.rebindTextures=it,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=me,this.dispose=H}function LE(i,e){function t(n,s=Zi){let r,o=Ot.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===di)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Ao||n===Co||n===Po||n===Io)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===_l||n===Tl||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Rl||n===Al||n===Cl||n===Pl||n===Ho||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Rl)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Ll||n===Dl||n===Nl||n===Bl||n===Fl||n===Ol||n===Ul||n===Gl||n===kl||n===zl||n===Vl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===ql||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Jl||n===Lo||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var DE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NE=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:DE,fragmentShader:NE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new tu,d={},M=t.getContextAttributes(),_=null,E=null,T=[],b=[],y=new Ne,v=null,I=null,S=new Pn;S.viewport=new Jt;let G=new Pn;G.viewport=new Jt;let F=[S,G],B=new fl,Z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=T[j];return ae===void 0&&(ae=new nr,T[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=T[j];return ae===void 0&&(ae=new nr,T[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=T[j];return ae===void 0&&(ae=new nr,T[j]=ae),ae.getHandSpace()};function z(j){let ae=b.indexOf(j.inputSource);if(ae===-1)return;let Re=T[ae];Re!==void 0&&(Re.update(j.inputSource,j.frame,l||o),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",U);for(let j=0;j<T.length;j++){let ae=b[j];ae!==null&&(b[j]=null,T[j].disconnect(ae))}Z=null,H=null,g.reset();for(let j in d)delete d[j];if(e.setRenderTarget(_),p=null,u=null,f=null,s=null,E=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ae=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=M.stencil?Ii:Mi,Ae=M.stencil?Rs:hi);let Ue={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Yn(u.textureWidth,u.textureHeight,{format:di,type:Un,depthTexture:new Xi(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Yn(p.framebufferWidth,p.framebufferHeight,{format:di,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(j){for(let ae=0;ae<j.removed.length;ae++){let Re=j.removed[ae],Ae=b.indexOf(Re);Ae>=0&&(b[Ae]=null,T[Ae].disconnect(Re))}for(let ae=0;ae<j.added.length;ae++){let Re=j.added[ae],Ae=b.indexOf(Re);if(Ae===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=b.length){b.push(Re),Ae=Ue;break}else if(b[Ue]===null){b[Ue]=Re,Ae=Ue;break}if(Ae===-1)break}let Se=T[Ae];Se&&Se.connect(Re)}}function q(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ae=j.near,Re=j.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),B.near=G.near=S.near=ae,B.far=G.far=S.far=Re,(Z!==B.near||H!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,H=B.far),B.layers.mask=j.layers.mask|6,S.layers.mask=B.layers.mask&-5,G.layers.mask=B.layers.mask&-3;let Ae=j.parent,Se=B.cameras;q(B,Ae);for(let Ue=0;Ue<Se.length;Ue++)q(Se[Ue],Ae);B.projectionMatrix.copy(S.projectionMatrix),B.projectionMatrixInverse.copy(S.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),J(j,B,Ae)};function J(j,ae,Re){Re===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ka*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return d[j]};let ue=null;function Te(j,ae){if(h=ae.getViewerPose(l||o),m=ae,h!==null){let Re=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let Ae=!1;Re.length!==B.cameras.length&&(B.cameras.length=0,Ae=!0);for(let et=0;et<Re.length;et++){let ct=Re[et],Fe=null;if(p!==null)Fe=p.getViewport(ct);else{let $=f.getViewSubImage(u,ct);Fe=$.viewport,et===0&&(e.setRenderTargetTextures(E,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(E))}let X=F[et];X===void 0&&(X=new Pn,X.layers.enable(et),X.viewport=new Jt,F[et]=X),X.matrix.fromArray(ct.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ct.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),et===0&&(B.matrix.copy(X.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ae===!0&&B.cameras.push(X)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let et=f.getDepthInformation(Re[0]);et&&et.isValid&&et.texture&&g.init(et,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let et=0;et<Re.length;et++){let ct=Re[et].camera;if(ct){let Fe=d[ct];Fe||(Fe=new oo,d[ct]=Fe);let X=f.getCameraImage(ct);Fe.sourceTexture=X}}}}for(let Re=0;Re<T.length;Re++){let Ae=b[Re],Se=T[Re];Ae!==null&&Se!==void 0&&Se.update(Ae,ae,l||o)}ue&&ue(j,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Be=new wf;Be.setAnimationLoop(Te),this.setAnimationLoop=function(j){ue=j},this.dispose=function(){}}},BE=new Ut,Bf=new St;Bf.set(-1,0,0,0,1,0,0,0,1);function FE(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,zh(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,M,_,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,E)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,M,_):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Nn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Nn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let M=e.get(d),_=M.envMap,E=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(BE.makeRotationFromEuler(E)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bf),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,M,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=_*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,M){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let M=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OE(i,e,t,n){let s={},r={};function o(M,_){let E=_.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,_){let E=s[M.id];E===void 0&&(m(M),E=c(M),s[M.id]=E,M.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(M,T);let b=e.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){let _=i.createBuffer(),E=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(M){let _=s[M.id],E=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,y=E.length;b<y;b++){let v=E[b];if(Array.isArray(v))for(let I=0,S=v.length;I<S;I++)h(v[I],b,I,T);else h(v,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,_,E,T){if(u(M,_,E,T)===!0){let b=M.__offset,y=M.value;if(Array.isArray(y)){let v=0;for(let I=0;I<y.length;I++){let S=y[I],G=x(S,!0);f(S,M.__data,v),v+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function f(M,_,E){typeof M=="number"||typeof M=="boolean"?_[E]=M:M.isMatrix3?(_[E]=M.elements[0],_[E+1]=M.elements[1],_[E+2]=M.elements[2],_[E+3]=0,_[E+4]=M.elements[3],_[E+5]=M.elements[4],_[E+6]=M.elements[5],_[E+7]=0,_[E+8]=M.elements[6],_[E+9]=M.elements[7],_[E+10]=M.elements[8],_[E+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-E),E):M.toArray(_,E)}function u(M,_,E,T){let b=M.value,y=_+"_"+E;if(Array.isArray(b)){T[y]===void 0&&(T[y]=[]);let v=T[y],I=!1;for(let S=0;S<b.length;S++)p(b[S],v,S)===!0&&(I=!0);return I}return p(b,T,y)}function p(M,_,E){if(_[E]===void 0)return typeof M=="number"||typeof M=="boolean"?_[E]=M:ArrayBuffer.isView(M)?_[E]=M.slice():_[E]=M.clone(),!0;{let T=_[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return _[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let _=M.uniforms,E=0,T=16;for(let y=0,v=_.length;y<v;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,G=I.length;S<G;S++){let F=I[S],B=Array.isArray(F.value)?F.value:[F.value],Z=Array.isArray(_[y])||Array.isArray(F.value),H=E;for(let W=0,U=B.length;W<U;W++){let q=B[W],J=x(q,Z),ue=E%T,Te=ue%J.boundary,Be=ue+Te;E+=Te,Be!==0&&T-Be<J.storage&&(E+=T-Be),W===0&&(H=E),E+=J.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((E-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let b=E%T;return b>0&&(E+=T-b),M.__size=E,M.__cache={},this}function x(M,_){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Et("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let _=M.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:d}}var UE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function GE(){return Hi===null&&(Hi=new no(UE,16,16,ds,ui),Hi.name="DFG_LUT",Hi.minFilter=Dn,Hi.magFilter=Dn,Hi.wrapS=Wn,Hi.wrapT=Wn,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var rc=class{constructor(e={}){let{canvas:t=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,g=new Set([vl,Ml,El]),d=new Set([Un,hi,Mr,Rs,gl,xl]),M=new Uint32Array(4),_=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,y=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,G=!1,F=null,B=null,Z=null,H=null;this._outputColorSpace=cn;let z=0,W=0,U=null,q=-1,J=null,ue=new Jt,Te=new Jt,Be=null,j=new Ze(0),ae=0,Re=t.width,Ae=t.height,Se=1,Ue=null,at=null,et=new Jt(0,0,Re,Ae),ct=new Jt(0,0,Re,Ae),Fe=!1,X=new rs,$=new Xa,oe=!1,le=!1,Q=new Ut,fe=new k,ve=new Jt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function gt(){return U===null?Se:1}let P=n;function ce(w,Y){return t.getContext(w,Y)}let we,be,me,wt,st,xt,L,R,ee,Ie,Me,ze,Je,ge,ye,Ve,rt,V,pe,He,Ge,Ke,Qe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",je,!1),P===null){let Y="webgl2";if(P=ce(Y,w),P===null)throw ce(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(w){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",je,!1),bt("WebGLRenderer: "+w.message),w}function yt(){we=new Kx(P),we.init(),Ge=new LE(P,we),be=new Gx(P,we,e,Ge),me=new IE(P,we),be.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),B=P.createFramebuffer(),Z=P.createFramebuffer(),H=P.createFramebuffer(),wt=new ey(P),st=new xE,xt=new HE(P,we,me,st,be,Ge,wt),L=new Jx(S),R=new j0(P),Ke=new Ox(P,R),ee=new Qx(P,R,wt,Ke),Ie=new ny(P,ee,R,Ke,wt),V=new ty(P,be,xt),ye=new kx(st),Me=new gE(S,L,we,be,Ke,ye),ze=new FE(S,st),Je=new EE,ge=new SE(we),rt=new Fx(S,L,me,Ie,m,c),Ve=new PE(S,Ie,be),Qe=new OE(P,wt,be,me),pe=new Ux(P,we,wt),He=new jx(P,we,wt),wt.programs=Me.programs,S.capabilities=be,S.extensions=we,S.properties=st,S.renderLists=Je,S.shadowMap=Ve,S.state=me,S.info=wt}x!==Un&&(I=new sy(x,t.width,t.height,a,s,r));let Le=new nu(S,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=we.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=we.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(w){w===void 0||w===Se||(Se=w,this.setSize(Re,Ae,!1))},this.getSize=function(w){return w.set(Re,Ae)},this.setSize=function(w,Y,se=!0){if(Le.isPresenting){Et("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,Ae=Y,t.width=Math.floor(w*Se),t.height=Math.floor(Y*Se),se===!0&&(t.style.width=w+"px",t.style.height=Y+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(Re*Se,Ae*Se).floor()},this.setDrawingBufferSize=function(w,Y,se){Re=w,Ae=Y,Se=se,t.width=Math.floor(w*se),t.height=Math.floor(Y*se),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(x===Un){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){Et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ue)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,Y,se,K){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,Y,se,K),me.viewport(ue.copy(et).multiplyScalar(gt()).round())},this.getScissor=function(w){return w.copy(ct)},this.setScissor=function(w,Y,se,K){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,Y,se,K),me.scissor(Te.copy(ct).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(w){me.setScissorTest(Fe=w)},this.setOpaqueSort=function(w){Ue=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,se=!0){let K=0;if(w){let te=!1;if(U!==null){let Oe=U.texture.format;te=g.has(Oe)}if(te){let Oe=U.texture.type,tt=d.has(Oe),Xe=rt.getClearColor(),qe=rt.getClearAlpha(),ft=Xe.r,vt=Xe.g,Bt=Xe.b;tt?(M[0]=ft,M[1]=vt,M[2]=Bt,M[3]=qe,P.clearBufferuiv(P.COLOR,0,M)):(_[0]=ft,_[1]=vt,_[2]=Bt,_[3]=qe,P.clearBufferiv(P.COLOR,0,_))}else K|=P.COLOR_BUFFER_BIT}Y&&(K|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",je,!1),I!==null&&I.dispose(),rt.dispose(),Je.dispose(),ge.dispose(),xt.dispose(),st.dispose(),L.dispose(),Ie.dispose(),ee.dispose(),Ke.dispose(),Qe.dispose(),Me.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",dt),Le.removeEventListener("sessionend",re),Rt.stop()};function Ct(w){w.preventDefault(),Uh("WebGLRenderer: Context Lost."),G=!0}function ut(){Uh("WebGLRenderer: Context Restored."),G=!1;let w=wt.autoReset,Y=Ve.enabled,se=Ve.autoUpdate,K=Ve.needsUpdate,te=Ve.type;yt(),wt.autoReset=w,Ve.enabled=Y,Ve.autoUpdate=se,Ve.needsUpdate=K,Ve.type=te}function je(w){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Pt(w){let Y=w.target;Y.removeEventListener("dispose",Pt),N(Y)}function N(w){C(w),st.remove(w)}function C(w){let Y=st.get(w).programs;Y!==void 0&&(Y.forEach(function(se){Me.releaseProgram(se)}),(w.isShaderMaterial||w.isNodeMaterial)&&Me.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,se,K,te,Oe){Y===null&&(Y=$e);let tt=te.isMesh&&te.matrixWorld.determinantAffine()<0,Xe=Qt(w,Y,se,K,te);me.setMaterial(K,tt);let qe=se.index,ft=1;if(K.wireframe===!0){if(qe=ee.getWireframeAttribute(se),qe===void 0)return;ft=2}let vt=se.drawRange,Bt=se.attributes.position,ht=vt.start*ft,It=(vt.start+vt.count)*ft;Oe!==null&&(ht=Math.max(ht,Oe.start*ft),It=Math.min(It,(Oe.start+Oe.count)*ft)),qe!==null?(ht=Math.max(ht,0),It=Math.min(It,qe.count)):Bt!=null&&(ht=Math.max(ht,0),It=Math.min(It,Bt.count));let tn=It-ht;if(tn<0||tn===1/0)return;Ke.setup(te,K,Xe,se,qe);let Gt,kt=pe;if(qe!==null&&(Gt=R.get(qe),kt=He,kt.setIndex(Gt)),te.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*gt()),kt.setMode(P.LINES)):kt.setMode(P.TRIANGLES);else if(te.isLine){let En=K.linewidth;En===void 0&&(En=1),me.setLineWidth(En*gt()),te.isLineSegments?kt.setMode(P.LINES):te.isLineLoop?kt.setMode(P.LINE_LOOP):kt.setMode(P.LINE_STRIP)}else te.isPoints?kt.setMode(P.POINTS):te.isSprite&&kt.setMode(P.TRIANGLES);if(te.isBatchedMesh)if(we.get("WEBGL_multi_draw"))kt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let En=te._multiDrawStarts,ot=te._multiDrawCounts,Ln=te._multiDrawCount,Xt=qe?R.get(qe).bytesPerElement:1,ps=st.get(K).currentProgram.getUniforms();for(let Rn=0;Rn<Ln;Rn++)ps.setValue(P,"_gl_DrawID",Rn),kt.render(En[Rn]/Xt,ot[Rn])}else if(te.isInstancedMesh)kt.renderInstances(ht,tn,te.count);else if(se.isInstancedBufferGeometry){let En=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ot=Math.min(se.instanceCount,En);kt.renderInstances(ht,tn,ot)}else kt.render(ht,tn)};function xe(w,Y,se,K){F!==null&&w.isNodeMaterial&&F.setObject(K,w),oe===!0&&ye.setState(w,se,!1),w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=Nn,w.needsUpdate=!0,ie(w,Y,K),w.side=hs,w.needsUpdate=!0,ie(w,Y,K),w.side=Ft):ie(w,Y,K)}this.compile=function(w,Y,se=null){se===null&&(se=w),F!==null&&F.renderStart(w,Y,se),b=ge.get(se),b.init(Y),v.push(b),se.traverseVisible(function(te){te.isLight&&te.layers.test(Y.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),w!==se&&w.traverseVisible(function(te){te.isLight&&te.layers.test(Y.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),le=this.localClippingEnabled,oe=ye.init(this.clippingPlanes,le),oe===!0&&ye.setGlobalState(this.clippingPlanes,Y),F!==null&&Ve.render(b.state.shadowsArray,se,Y);let K=new Set;return w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Oe=te.material;if(Oe)if(Array.isArray(Oe))for(let tt=0;tt<Oe.length;tt++){let Xe=Oe[tt];xe(Xe,se,Y,te),K.add(Xe)}else xe(Oe,se,Y,te),K.add(Oe)}),b=v.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(w,Y,se=null){let K=this.compile(w,Y,se);return new Promise(te=>{function Oe(){if(K.forEach(function(tt){let qe=st.get(tt).currentProgram;(qe===void 0||qe.isReady())&&K.delete(tt)}),K.size===0){te(w);return}setTimeout(Oe,10)}we.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Pe=null;function We(w){Pe&&Pe(w)}function dt(){Rt.stop()}function re(){Rt.start()}let Rt=new wf;Rt.setAnimationLoop(We),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(w){Pe=w,Le.setAnimationLoop(w),w===null?Rt.stop():Rt.start()},Le.addEventListener("sessionstart",dt),Le.addEventListener("sessionend",re),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;F!==null&&F.renderStart(w,Y);let se=Le.enabled===!0&&Le.isPresenting===!0,K=I!==null&&(U===null||se)&&I.begin(S,U);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(Y),Y=Le.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,Y,U),b=ge.get(w,v.length),b.init(Y),b.state.textureUnits=xt.getTextureUnits(),v.push(b),Q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?$.setFromArrayCamera(Y):X.setFromProjectionMatrix(Q,Qn,Y.reversedDepth),le=this.localClippingEnabled,oe=ye.init(this.clippingPlanes,le),T=Je.get(w,y.length),T.init(),y.push(T),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let tt=S.xr.getDepthSensingMesh();tt!==null&&$t(tt,Y,-1/0,S.sortObjects)}$t(w,Y,0,S.sortObjects),T.finish(),F!==null&&F.updateLights(b.state.lightsArray),S.sortObjects===!0&&T.sort(Ue,at),it=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,it&&rt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),oe===!0&&ye.beginShadows();let te=b.state.shadowsArray;if(Ve.render(te,w,Y),oe===!0&&ye.endShadows(),(K&&I.hasRenderPass())===!1){let tt=T.opaque,Xe=T.transmissive;if(b.setupLights(),Y.isArrayCamera){let qe=Y.cameras;if(Xe.length>0)for(let ft=0,vt=qe.length;ft<vt;ft++){let Bt=qe[ft];Yt(tt,Xe,w,Bt)}it&&rt.render(w);for(let ft=0,vt=qe.length;ft<vt;ft++){let Bt=qe[ft];on(T,w,Bt,Bt.viewport)}}else Xe.length>0&&Yt(tt,Xe,w,Y),it&&rt.render(w),on(T,w,Y)}U!==null&&W===0&&(xt.updateMultisampleRenderTarget(U),xt.updateRenderTargetMipmap(U)),K&&I.end(S),w.isScene===!0&&w.onAfterRender(S,w,Y),Ke.resetDefaultState(),q=-1,J=null,v.pop(),v.length>0?(b=v[v.length-1],xt.setTextureUnits(b.state.textureUnits),oe===!0&&ye.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,F!==null&&F.renderEnd()};function $t(w,Y,se,K){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let tt=Y.isArrayCamera?$:X;if(!w.frustumCulled||w.intersectsFrustum(tt)){K&&ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);let Xe=Ie.update(w),qe=w.material;qe.visible&&T.push(w,Xe,qe,se,ve.z,null,Y)}}else if(w.isMesh||w.isLine||w.isPoints){let tt=Y.isArrayCamera?$:X;if(!w.frustumCulled||w.intersectsFrustum(tt)){let Xe=Ie.update(w),qe=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ve.copy(w.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ve.copy(Xe.boundingSphere.center)),ve.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(qe)){let ft=Xe.groups;for(let vt=0,Bt=ft.length;vt<Bt;vt++){let ht=ft[vt],It=qe[ht.materialIndex];It&&It.visible&&T.push(w,Xe,It,se,ve.z,ht,Y)}}else qe.visible&&T.push(w,Xe,qe,se,ve.z,null,Y)}}}let Oe=w.children;for(let tt=0,Xe=Oe.length;tt<Xe;tt++)$t(Oe[tt],Y,se,K)}function on(w,Y,se,K){let{opaque:te,transmissive:Oe,transparent:tt}=w;b.setupLightsView(se),oe===!0&&ye.setGlobalState(S.clippingPlanes,se),K&&me.viewport(ue.copy(K)),te.length>0&&O(te,Y,se),Oe.length>0&&O(Oe,Y,se),tt.length>0&&O(tt,Y,se),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Yt(w,Y,se,K){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let ht=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Yn(1,1,{generateMipmaps:!0,type:ht?ui:Un,minFilter:ws,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let Oe=b.state.transmissionRenderTarget[K.id],tt=K.viewport||ue;Oe.setSize(tt.z*S.transmissionResolutionScale,tt.w*S.transmissionResolutionScale);let Xe=S.getRenderTarget(),qe=S.getActiveCubeFace(),ft=S.getActiveMipmapLevel();S.setRenderTarget(Oe),S.getClearColor(j),ae=S.getClearAlpha(),ae<1&&S.setClearColor(16777215,.5),S.clear(),it&&rt.render(se);let vt=S.toneMapping;S.toneMapping=Pi;let Bt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),oe===!0&&ye.setGlobalState(S.clippingPlanes,K),O(w,se,K),xt.updateMultisampleRenderTarget(Oe),xt.updateRenderTargetMipmap(Oe),we.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let It=0,tn=Y.length;It<tn;It++){let Gt=Y[It],{object:kt,geometry:En,material:ot,group:Ln}=Gt;if(ot.side===Ft&&kt.layers.test(K.layers)){let Xt=ot.side;ot.side=Nn,ot.needsUpdate=!0,D(kt,se,K,En,ot,Ln),ot.side=Xt,ot.needsUpdate=!0,ht=!0}}ht===!0&&(xt.updateMultisampleRenderTarget(Oe),xt.updateRenderTargetMipmap(Oe))}S.setRenderTarget(Xe,qe,ft),S.setClearColor(j,ae),Bt!==void 0&&(K.viewport=Bt),S.toneMapping=vt}function O(w,Y,se){let K=Y.isScene===!0?Y.overrideMaterial:null;for(let te=0,Oe=w.length;te<Oe;te++){let tt=w[te],{object:Xe,geometry:qe,group:ft}=tt,vt=tt.material;vt.allowOverride===!0&&K!==null&&(vt=K),Xe.layers.test(se.layers)&&D(Xe,Y,se,qe,vt,ft)}}function D(w,Y,se,K,te,Oe){F!==null&&te.isNodeMaterial&&F.setObject(w,te),w.onBeforeRender(S,Y,se,K,te,Oe),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(S,Y,se,K,w,Oe),te.transparent===!0&&te.side===Ft&&te.forceSinglePass===!1?(te.side=Nn,te.needsUpdate=!0,S.renderBufferDirect(se,Y,K,te,w,Oe),te.side=hs,te.needsUpdate=!0,S.renderBufferDirect(se,Y,K,te,w,Oe),te.side=Ft):S.renderBufferDirect(se,Y,K,te,w,Oe),w.onAfterRender(S,Y,se,K,te,Oe)}function Ce(w){let Y=0;for(let se of w)se.texture!==null&&Y++;return Y}function ie(w,Y,se){Y.isScene!==!0&&(Y=$e);let K=st.get(w),te=b.state.lights,Oe=b.state.shadowsArray,tt=te.state.version,Xe=Me.getParameters(w,te.state,Oe,Y,se,b.state.lightProbeGridArray),qe=Me.getProgramCacheKey(Xe),ft=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,K.fog=Y.fog;let vt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=L.get(w.envMap||K.environment,vt),K.envMapRotation=K.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,ft===void 0&&(w.addEventListener("dispose",Pt),ft=new Map,K.programs=ft,K.programVariants=new Map);let Bt=ft.get(qe);if(Bt!==void 0){if(K.currentProgram===Bt&&K.lightsStateVersion===tt)return an(w,Xe),Bt}else Xe.uniforms=Me.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,se,Xe),w.onBeforeCompile(Xe,S),Bt=Me.acquireProgram(Xe,qe),ft.set(qe,Bt),K.uniforms=Xe.uniforms;let ht=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ht.clippingPlanes=ye.uniform),an(w,Xe),K.needsLights=gn(w),K.lightsStateVersion=tt,K.needsLights&&(ht.ambientLightColor.value=te.state.ambient,ht.sunLights.value=te.state.sun,ht.sunLightShadows.value=te.state.sunShadow,ht.directionalLights.value=te.state.directional,ht.directionalLightShadows.value=te.state.directionalShadow,ht.spotLights.value=te.state.spot,ht.spotLightShadows.value=te.state.spotShadow,ht.rectAreaLights.value=te.state.rectArea,ht.ltc_1.value=te.state.rectAreaLTC1,ht.ltc_2.value=te.state.rectAreaLTC2,ht.pointLights.value=te.state.point,ht.pointLightShadows.value=te.state.pointShadow,ht.hemisphereLights.value=te.state.hemi,ht.sunShadowMatrix.value=te.state.sunShadowMatrix,ht.sunShadowCascade.value=te.state.sunShadowCascade,ht.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ht.spotLightMatrix.value=te.state.spotLightMatrix,ht.spotLightMap.value=te.state.spotLightMap,ht.pointShadowMatrix.value=te.state.pointShadowMatrix),K.numLightProbeGrids=Ce(b.state.lightProbeGridArray),K.currentProgram=Bt,K.uniformsList=null,Bt}function he(w,Y,se,K,te){let Oe=st.get(w),tt=Oe.currentProgram.id+","+K+","+te,Xe=Oe.programVariants.get(tt);return Xe===void 0?(Xe=ie(w,Y,se),Oe.programVariants.set(tt,Xe)):(Oe.currentProgram=Xe,Oe.uniformsList=null,Oe.outputColorSpace=K,Oe.toneMapping=te),Xe}function mt(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=br.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function an(w,Y){let se=st.get(w);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Qt(w,Y,se,K,te){Y.isScene!==!0&&(Y=$e),xt.resetTextureUnits();let Oe=Y.fog,tt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?Y.environment:null,Xe=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ot.workingColorSpace,qe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ft=L.get(K.envMap||tt,qe),vt=K.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Bt=!!se.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ht=!!se.morphAttributes.position,It=!!se.morphAttributes.normal,tn=!!se.morphAttributes.color,Gt=Pi;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Gt=S.toneMapping);let kt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,En=kt!==void 0?kt.length:0,ot=st.get(K),Ln=b.state.lights;if(oe===!0&&(le===!0||w!==J)){let nn=w===J&&K.id===q;ye.setState(K,w,nn)}let Xt=!1,ps=!1;K.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Ln.state.version||te.isBatchedMesh&&ot.batching===!1||!te.isBatchedMesh&&ot.batching===!0||te.isBatchedMesh&&ot.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&ot.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&ot.instancing===!1||!te.isInstancedMesh&&ot.instancing===!0||te.isSkinnedMesh&&ot.skinning===!1||!te.isSkinnedMesh&&ot.skinning===!0||te.isInstancedMesh&&ot.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ot.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ot.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ot.instancingMorph===!1&&te.morphTexture!==null||ot.envMap!==ft||K.fog===!0&&ot.fog!==Oe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==ye.numPlanes||ot.numIntersection!==ye.numIntersection)||ot.vertexAlphas!==vt||ot.vertexTangents!==Bt||ot.morphTargets!==ht||ot.morphNormals!==It||ot.morphColors!==tn||ot.morphTargetsCount!==En||ot.numLightProbeGrids!==Ce(b.state.lightProbeGridArray)?Xt=!0:(ot.outputColorSpace!==Xe||ot.toneMapping!==Gt)&&(ps=!0):(Xt=!0,ot.__version=K.version);let Rn=ot.currentProgram;(Xt===!0||ps===!0)&&(Rn=ps===!0?he(K,Y,te,Xe,Gt):ie(K,Y,te),F&&K.isNodeMaterial&&F.onUpdateProgram(K,Rn,ot));let Xo=!1,ji=!1,ms=!1,zt=Rn.getUniforms(),Sn=ot.uniforms;if(me.useProgram(Rn.program)&&(Xo=!0,ji=!0,ms=!0),K.id!==q&&(q=K.id,ji=!0),Xo||J!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),zt.setValue(P,"projectionMatrix",w.projectionMatrix),zt.setValue(P,"viewMatrix",w.matrixWorldInverse);let bn=zt.map.cameraPosition;bn!==void 0&&bn.setValue(P,fe.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&zt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&zt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,ji=!0,ms=!0)}if(ot.needsLights&&(Ln.state.sunShadowMap.length>0&&zt.setValue(P,"sunShadowMap",Ln.state.sunShadowMap,xt),Ln.state.directionalShadowMap.length>0&&zt.setValue(P,"directionalShadowMap",Ln.state.directionalShadowMap,xt),Ln.state.spotShadowMap.length>0&&zt.setValue(P,"spotShadowMap",Ln.state.spotShadowMap,xt),Ln.state.pointShadowMap.length>0&&zt.setValue(P,"pointShadowMap",Ln.state.pointShadowMap,xt)),te.isSkinnedMesh){zt.setOptional(P,te,"bindMatrix"),zt.setOptional(P,te,"bindMatrixInverse");let nn=te.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),zt.setValue(P,"boneTexture",nn.boneTexture,xt))}te.isBatchedMesh&&(zt.setOptional(P,te,"batchingTexture"),zt.setValue(P,"batchingTexture",te._matricesTexture,xt),zt.setOptional(P,te,"batchingIdTexture"),zt.setValue(P,"batchingIdTexture",te._indirectTexture,xt),zt.setOptional(P,te,"batchingColorTexture"),te._colorsTexture!==null&&zt.setValue(P,"batchingColorTexture",te._colorsTexture,xt));let ni=se.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&V.update(te,se,Rn),(ji||ot.receiveShadow!==te.receiveShadow)&&(ot.receiveShadow=te.receiveShadow,zt.setValue(P,"receiveShadow",te.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&Y.environment!==null&&(Sn.envMapIntensity.value=Y.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=GE()),ji){if(zt.setValue(P,"toneMappingExposure",S.toneMappingExposure),ot.needsLights&&jt(Sn,ms),Oe&&K.fog===!0&&ze.refreshFogUniforms(Sn,Oe),ze.refreshMaterialUniforms(Sn,K,Se,Ae,b.state.transmissionRenderTarget[w.id]),ot.needsLights&&ot.numLightProbeGrids>0){let nn=E,bn=0;for(let mi of b.state.lightProbeGridArray)mi.texture!==null&&(nn.textures[bn]=mi.texture,nn.min[bn]=mi.boundingBox.min,nn.max[bn]=mi.boundingBox.max,nn.resolution[bn]=mi.resolution,nn.intensity[bn]=mi.intensity,bn++);for(let mi in nn)nn[mi].length=bn;Sn.probesSH.value=nn.textures,Sn.probesMin.value=nn.min,Sn.probesMax.value=nn.max,Sn.probesResolution.value=nn.resolution,Sn.probesIntensity.value=nn.intensity}br.upload(P,mt(ot),Sn,xt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(br.upload(P,mt(ot),Sn,xt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&zt.setValue(P,"center",te.center),zt.setValue(P,"modelViewMatrix",te.modelViewMatrix),zt.setValue(P,"normalMatrix",te.normalMatrix),zt.setValue(P,"modelMatrix",te.matrixWorld),K.uniformsGroups!==void 0){let nn=K.uniformsGroups;for(let bn=0,mi=nn.length;bn<mi;bn++){let Eu=nn[bn];Qe.update(Eu,Rn),Qe.bind(Eu,Rn)}}return Rn}function jt(w,Y){w.ambientLightColor.needsUpdate=Y,w.sunLights.needsUpdate=Y,w.sunLightShadows.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function gn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,Y,se){let K=st.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),st.get(w.texture).__webglTexture=Y,st.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:se,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){let se=st.get(w);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,se=0){U=w,z=Y,W=se;let K=null,te=!1,Oe=!1;if(w){let Xe=st.get(w);if(Xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(P.FRAMEBUFFER,Xe.__webglFramebuffer),ue.copy(w.viewport),Te.copy(w.scissor),Be=w.scissorTest,me.viewport(ue),me.scissor(Te),me.setScissorTest(Be),q=-1;return}else if(Xe.__webglFramebuffer===void 0)xt.setupRenderTarget(w);else if(Xe.__hasExternalTextures)xt.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let vt=w.depthTexture;if(Xe.__boundDepthTexture!==vt){if(vt!==null&&st.has(vt)&&(w.width!==vt.image.width||w.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);let ft=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ft[Y])?K=ft[Y][se]:K=ft[Y],te=!0):w.samples>0&&xt.useMultisampledRTT(w)===!1?K=st.get(w).__webglMultisampledFramebuffer:Array.isArray(ft)?K=ft[se]:K=ft,ue.copy(w.viewport),Te.copy(w.scissor),Be=w.scissorTest}else ue.copy(et).multiplyScalar(Se).round(),Te.copy(ct).multiplyScalar(Se).round(),Be=Fe;if(se!==0&&(K=B),me.bindFramebuffer(P.FRAMEBUFFER,K)&&me.drawBuffers(w,K),me.viewport(ue),me.scissor(Te),me.setScissorTest(Be),te){let Xe=st.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xe.__webglTexture,se)}else if(Oe){let Xe=Y;for(let qe=0;qe<w.textures.length;qe++){let ft=st.get(w.textures[qe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+qe,ft.__webglTexture,se,Xe)}}else if(w!==null&&se!==0){let Xe=st.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xe.__webglTexture,se)}q=-1};function ln(w){let Y=st.get(w);return(Y.__readFormat!==w.format||Y.__readType!==w.type)&&(Y.__readFormat=w.format,Y.__readType=w.type,Y.__formatReadable=be.textureFormatReadable(w.format),Y.__typeReadable=be.textureTypeReadable(w.type)),Y}this.readRenderTargetPixels=function(w,Y,se,K,te,Oe,tt,Xe=0){if(!(w&&w.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&tt!==void 0&&(qe=qe[tt]),Array.isArray(qe)&&(qe=qe[0]),qe){let ft=me.getBoundFramebuffer(P.READ_FRAMEBUFFER);me.bindFramebuffer(P.READ_FRAMEBUFFER,qe);try{let vt=w.textures[Xe],Bt=vt.format,ht=vt.type;w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe);let It=ln(vt);if(It.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-K&&se>=0&&se<=w.height-te&&P.readPixels(Y,se,K,te,Ge.convert(Bt),Ge.convert(ht),Oe)}finally{me.bindFramebuffer(P.READ_FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(w,Y,se,K,te,Oe,tt,Xe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&tt!==void 0&&(qe=qe[tt]),Array.isArray(qe)&&(qe=qe[0]),qe)if(Y>=0&&Y<=w.width-K&&se>=0&&se<=w.height-te){let ft=me.getBoundFramebuffer(P.READ_FRAMEBUFFER);me.bindFramebuffer(P.READ_FRAMEBUFFER,qe);let vt=w.textures[Xe],Bt=vt.format,ht=vt.type;w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe);let It=ln(vt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tn),P.bufferData(P.PIXEL_PACK_BUFFER,Oe.byteLength,P.STREAM_READ),P.readPixels(Y,se,K,te,Ge.convert(Bt),Ge.convert(ht),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(P.READ_FRAMEBUFFER,ft);let Gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zd(P,Gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Oe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(tn),P.deleteSync(Gt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,se=0){let K=Math.pow(2,-se),te=Math.floor(w.image.width*K),Oe=Math.floor(w.image.height*K),tt=Y!==null?Y.x:0,Xe=Y!==null?Y.y:0;xt.setTexture2D(w,0),me.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,tt,Xe,te,Oe),me.unbindTexture()},this.copyTextureToTexture=function(w,Y,se=null,K=null,te=0,Oe=0){let tt,Xe,qe,ft,vt,Bt,ht,It,tn,Gt=w.isCompressedTexture?w.mipmaps[Oe]:w.image;if(se!==null)tt=se.max.x-se.min.x,Xe=se.max.y-se.min.y,qe=se.isBox3?se.max.z-se.min.z:1,ft=se.min.x,vt=se.min.y,Bt=se.isBox3?se.min.z:0;else{let zt=Math.pow(2,-te);tt=Math.floor(w.width*zt),Xe=Math.floor(w.height*zt),w.isDataArrayTexture?qe=Gt.depth:w.isData3DTexture?qe=Math.floor(Gt.depth*zt):qe=1,ft=0,vt=0,Bt=0}K!==null?(ht=K.x,It=K.y,tn=K.z):(ht=0,It=0,tn=0);let kt=Ge.convert(Y.format),En=Ge.convert(Y.type),ot;Y.isData3DTexture?(xt.setTexture3D(Y,0),ot=P.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(xt.setTexture2DArray(Y,0),ot=P.TEXTURE_2D_ARRAY):(xt.setTexture2D(Y,0),ot=P.TEXTURE_2D),me.activeTexture(P.TEXTURE0),me.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),me.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),me.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ln=me.getParameter(P.UNPACK_ROW_LENGTH),Xt=me.getParameter(P.UNPACK_IMAGE_HEIGHT),ps=me.getParameter(P.UNPACK_SKIP_PIXELS),Rn=me.getParameter(P.UNPACK_SKIP_ROWS),Xo=me.getParameter(P.UNPACK_SKIP_IMAGES);me.pixelStorei(P.UNPACK_ROW_LENGTH,Gt.width),me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Gt.height),me.pixelStorei(P.UNPACK_SKIP_PIXELS,ft),me.pixelStorei(P.UNPACK_SKIP_ROWS,vt),me.pixelStorei(P.UNPACK_SKIP_IMAGES,Bt);let ji=w.isDataArrayTexture||w.isData3DTexture,ms=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){let zt=st.get(w),Sn=st.get(Y),ni=st.get(zt.__renderTarget),nn=st.get(Sn.__renderTarget);me.bindFramebuffer(P.READ_FRAMEBUFFER,ni.__webglFramebuffer),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let bn=0;bn<qe;bn++)ji&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,st.get(w).__webglTexture,te,Bt+bn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,st.get(Y).__webglTexture,Oe,tn+bn)),P.blitFramebuffer(ft,vt,ft+tt,vt+Xe,ht,It,ht+tt,It+Xe,P.DEPTH_BUFFER_BIT,P.NEAREST);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||st.has(w)){let zt=st.get(w),Sn=st.get(Y);me.bindFramebuffer(P.READ_FRAMEBUFFER,Z),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let ni=0;ni<qe;ni++)ji?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,zt.__webglTexture,te,Bt+ni):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,zt.__webglTexture,te),ms?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,Oe,tn+ni):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,Oe),te!==0?P.blitFramebuffer(ft,vt,ft+tt,vt+Xe,ht,It,ht+tt,It+Xe,P.COLOR_BUFFER_BIT,P.NEAREST):ms?P.copyTexSubImage3D(ot,Oe,ht,It,tn+ni,ft,vt,tt,Xe):P.copyTexSubImage2D(ot,Oe,ht,It,ft,vt,tt,Xe);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ms?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(ot,Oe,ht,It,tn,tt,Xe,qe,kt,En,Gt.data):Y.isCompressedArrayTexture?P.compressedTexSubImage3D(ot,Oe,ht,It,tn,Gt.width,Gt.height,qe,kt,Gt.data):P.texSubImage3D(ot,Oe,ht,It,tn,tt,Xe,qe,kt,En,Gt):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Oe,ht,It,tt,Xe,kt,En,Gt.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Oe,ht,It,Gt.width,Gt.height,kt,Gt.data):P.texSubImage2D(P.TEXTURE_2D,Oe,ht,It,tt,Xe,kt,En,Gt);me.pixelStorei(P.UNPACK_ROW_LENGTH,Ln),me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xt),me.pixelStorei(P.UNPACK_SKIP_PIXELS,ps),me.pixelStorei(P.UNPACK_SKIP_ROWS,Rn),me.pixelStorei(P.UNPACK_SKIP_IMAGES,Xo),Oe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&P.generateMipmap(ot),me.unbindTexture()},this.initRenderTarget=function(w){st.get(w).__webglFramebuffer===void 0&&xt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?xt.setTextureCube(w,0):w.isData3DTexture?xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?xt.setTexture2DArray(w,0):xt.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){z=0,W=0,U=null,me.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};function ti(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Kt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Ff(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][u]);let m=Ff(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Ff(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Bn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yn(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);a.setComponent(u+f,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var kE=new Float64Array(1),eT=new Int32Array(kE.buffer);var Xf=.05,Rr=i=>(i-420*.5)*Xf,Ar=i=>(i-2500*.5)*Xf,fi={x:197,y:2112},iu=30,su=1.45,Yf=8,Ps=[{name:"HADES",x:197,y:2300},{name:"POSEIDON",x:197,y:2185},{name:"HOT GATES",x:197,y:1690},{name:"APOLLO",x:197,y:1372},{name:"ARTEMIS",x:197,y:1190},{name:"HERCULES",x:197,y:872},{name:"TROY",x:197,y:700},{name:"ITHACA",x:262,y:652},{name:"OLYMPUS",x:150,y:196}],Cs={x:80,y:716},$i={x:322,y:712},Fo={x:300,y:500},Oo={x:62,y:1198};function Cr(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new ci(s);return o.colorSpace=cn,n&&(o.wrapS=Xn,o.wrapT=Xn),o}function qf(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}var Of=new k,Uf=new On,Gf=new qn,kf=new k,zf=new Ut;function _e(i,e,t,n,s=0,r=0,o=0,a=1,c=1,l=1){let h=i.index?i.toNonIndexed():i;return Of.set(e,t,n),Gf.set(s,r,o),Uf.setFromEuler(Gf),kf.set(a,c,l),zf.compose(Of,Uf,kf),h.applyMatrix4(zf),h}function Vf(i,e,t=9){return Cr(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let o=qf(7);for(let a=0;a<160;a++)n.fillStyle=`rgba(60,35,15,${.05+o()*.12})`,n.fillRect(o()*s,o()*r,6+o()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let a=1;a<t;a++){let c=r/t*a;n.beginPath(),n.moveTo(0,c),n.lineTo(s,c+(o()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let a=1;a<t;a++)for(let c=0;c<4;c++)n.beginPath(),n.arc(12+c*34,r/t*a+r/t/2,1.6,0,Math.PI*2),n.fill()})}function Wf(){return Cr(128,128,(i,e,t)=>{i.fillStyle="#b9ad95",i.fillRect(0,0,e,t);let n=qf(11),s=6,r=t/s;for(let o=0;o<s;o++){let a=o%2*16;for(let c=-1;c<5;c++){let l=c*32+a,h=.82+n()*.3;i.fillStyle=`rgb(${Math.floor(185*h)},${Math.floor(173*h)},${Math.floor(149*h)})`,i.fillRect(l+1.5,o*r+1.5,29,r-3)}}})}function zE(){return Cr(128,128,(i,e,t)=>{i.fillStyle="#f3ecdc",i.fillRect(0,0,e,t),i.fillStyle="#a8202a";for(let n=0;n<4;n++)i.fillRect(0,10+n*32,e,13);i.strokeStyle="rgba(90,70,40,0.35)",i.lineWidth=1;for(let n=0;n<8;n++)i.beginPath(),i.moveTo(n*16,0),i.lineTo(n*16,t),i.stroke()},!1)}function VE(){return Cr(64,64,(i,e,t)=>{i.fillStyle="#1f7a45",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=s*8+n%2*4,o=n*8;i.fillStyle=(s+n)%3===0?"#123d24":"#2f9a58",i.beginPath(),i.arc(r+4,o+4,3.4,0,Math.PI),i.fill()}})}function WE(){return Cr(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function XE(){return Cr(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}var lc=class{scene;mats={};glowTex;foamTex;horseRoot=new ke;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new ke;shipBob=new ke;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=WE(),this.foamTex=XE();let t=Vf("#8a5a2e","rgba(45,25,10,0.7)"),n=Vf("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new ne({map:t,color:16777215,roughness:.78}),woodDark:new ne({map:n,roughness:.82}),woodLight:new ne({map:t,color:14268810,roughness:.72}),stone:new ne({map:Wf(),roughness:.9}),stoneDark:new ne({map:Wf(),color:10129534,roughness:.92}),marble:new ne({color:15657178,roughness:.42}),bronze:new ne({color:12158268,roughness:.32,metalness:.9}),gold:new ne({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new ne({color:13209962,roughness:.7}),skinDark:new ne({color:11565650,roughness:.7}),crimson:new ne({color:10688027,roughness:.8,side:Ft}),darkCloak:new ne({color:2301994,roughness:.85,side:Ft}),black:new ne({color:1315350,roughness:.6}),iron:new ne({color:7170662,roughness:.45,metalness:.7}),lion:new ne({color:14065738,roughness:.85}),lionDark:new ne({color:10119718,roughness:.9}),olive:new ne({color:8018482,roughness:.8}),leaf:new ne({color:6257978,roughness:.9,flatShading:!0}),cypress:new ne({color:3101235,roughness:.9,flatShading:!0}),terra:new ne({color:11883823,roughness:.8}),rock:new ne({color:11049080,roughness:.95,flatShading:!0}),sea:new ne({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new ne({map:zE(),roughness:.9,side:Ft}),hydra:new ne({map:VE(),color:16777215,roughness:.55}),hydraBelly:new ne({color:1711386,roughness:.6}),hydraEye:new ne({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new ne({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,s,r,o){let a=new A(e,t);return a.position.set(n,s,r),o.add(a),a}merged(e,t,n){let s=ti(e,!1),r=new A(s,t);return n.add(r),r}warrior(e,t){let n=this.mats,s=new ke,r=[];r.push(_e(new de(.035,.03,.34,5),-.06,.17,0)),r.push(_e(new de(.035,.03,.34,5),.06,.17,0)),r.push(_e(new de(.1,.085,.3,7),0,.5,0)),r.push(_e(new Ee(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(_e(new de(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,s);let o=[];o.push(_e(new de(.1,.13,.12,7),0,.33,0)),o.push(_e(new Vt(.24,.55),0,.42,-.1,.1,0,0)),this.merged(o,t.cloak,s);let a=[];a.push(_e(new Ee(.07,7,5),0,.76,.005)),this.merged(a,n.skin,s);let c=[];c.push(_e(new Ee(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),c.push(_e(new de(.08,.076,.1,8,1,!0),0,.745,.004)),c.push(_e(new De(.018,.07,.02),0,.745,.075)),this.merged(c,t.armor,s);let l=[];l.push(_e(new De(.03,.09,.2),0,.9,-.01)),l.push(_e(new De(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(l,t.crest,s),t.crest2&&this.merged([_e(new De(.034,.025,.2),0,.95,-.01)],t.crest2,s);let h=new ke;return h.position.set(.13,.63,0),this.merged([_e(new de(.028,.026,.26,5),0,-.12,0),_e(new Ee(.032,6,4),0,-.26,0)],n.skin,h),s.add(h),s.scale.setScalar(t.scale??1),e.add(s),{g:s,arm:h}}shield(e,t,n,s,r,o){let a=this.mesh(new de(n,n,.025,14),t,s,r,o,e);a.rotation.x=Math.PI/2;let c=this.mesh(new Ee(n*.22,6,4),this.mats.gold,s,r,o+.02,e);return c.scale.z=.6,a}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(Rr(Cs.x),0,Ar(Cs.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],s=[];n.push(_e(new De(1.9,.1,.78),-.05,.3,0));for(let[f,u]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){s.push(_e(new de(.2,.2,.06,12),f,.2,u,Math.PI/2,0,0)),s.push(_e(new de(.045,.045,.09,6),f,.2,u,Math.PI/2,0,0));for(let p=0;p<3;p++)s.push(_e(new De(.36,.025,.065),f,.2,u,0,0,p*Math.PI/3))}s.push(_e(new de(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(_e(new de(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(_e(new Ee(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(_e(new Ee(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[f,u]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(_e(new De(.13,.62,.12),f,.64,u)),s.push(_e(new De(.16,.06,.15),f,.37,u));n.push(_e(new De(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(_e(new De(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(_e(new De(.2,.22,.24),1.2,1.8,0)),n.push(_e(new _t(.05,.18,4),.8,2.06,.08)),n.push(_e(new _t(.05,.18,4),.8,2.06,-.08)),s.push(_e(new De(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(s,e.woodDark,t);let r=[];for(let f=0;f<6;f++)r.push(_e(new De(.07,.16,.1),.5+f*.065,1.32+f*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let o=[];o.push(_e(new Ee(.03,6,4),1.02,1.9,.135)),o.push(_e(new Ee(.03,6,4),1.02,1.9,-.135)),o.push(_e(new Mt(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),o.push(_e(new Mt(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(o,e.bronze,t);let a=new ke;a.position.set(-.1,.74,.12);for(let f=0;f<3;f++){let u=this.warrior(a,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});u.g.position.set(-.26+f*.26,0,0),this.merged([_e(new de(.012,.012,1,4),.1,.45,.06,.25,0,0),_e(new _t(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,u.g)}let c=this.mesh(new De(.86,.5,.04),e.black,-.1,1,.2,t);t.add(a),a.visible=!1,this.horseSoldiers=a;let l=new ke;l.position.set(-.1,1.24,.285);let h=this.mesh(new De(.86,.46,.035),e.woodLight,0,-.23,0,l);this.mesh(new De(.8,.03,.04),e.iron,0,-.23,.005,l),t.add(l),this.horseDoor=l}buildTroyDuel(){let e=this.mats,t=new ke;t.name="v12-troy",t.position.set(Rr($i.x),0,Ar($i.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],s=.42;n.push(_e(new De(.34,1.05,4.6),s,.52,0));for(let u=0;u<9;u++){let p=-2.1+u*.52;Math.abs(p)<.3||n.push(_e(new De(.36,.22,.26),s,1.15,p))}n.push(_e(new De(.5,1.55,.5),s-.02,.78,-.62)),n.push(_e(new De(.5,1.55,.5),s-.02,.78,.62));for(let u of[-.62,.62])for(let p of[-.16,.16])n.push(_e(new De(.52,.18,.14),s-.02,1.64,u+p));this.merged(n,e.stone,t),this.mesh(new De(.06,.95,.7),e.black,s-.18,.47,0,t);let r=[];r.push(_e(new De(.05,.72,.3),s-.2,.36,-.17)),r.push(_e(new De(.05,.72,.3),s-.2,.36,.17)),this.merged(r,e.woodDark,t);let o=[];for(let u of[.2,.52])o.push(_e(new De(.055,.04,.66),s-.2,u,0));this.merged(o,e.bronze,t);let a=this.mesh(new Mt(.35,.06,5,10,Math.PI),e.stoneDark,s-.19,.72,0,t);a.rotation.y=Math.PI/2;let c=this.mesh(new wn(1.25,16),e.stoneDark,-.55,.012,0,t);c.rotation.x=-Math.PI/2,c.scale.set(.8,1.2,1);let l=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});l.g.position.set(-.5,0,-.62),l.g.rotation.y=0,this.shield(l.g,e.gold,.24,-.17,.5,.12),this.merged([_e(new de(.014,.014,1.5,4),0,-.1,0,.35,0,0),_e(new _t(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,l.arm),this.achilles=l.g,this.achArm=l.arm;let h=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});h.g.position.set(-.5,0,.62),h.g.rotation.y=Math.PI,this.shield(h.g,e.bronze,.24,-.17,.5,.12);let f=[];f.push(_e(new De(.035,.5,.012),0,-.5,.02,0,0,0)),f.push(_e(new De(.035,.22,.012),.03,-.82,.02,0,0,-.45)),f.push(_e(new De(.12,.025,.03),0,-.27,.02)),this.merged(f,e.iron,h.arm),this.hector=h.g,this.hecArm=h.arm;for(let u=0;u<7;u++){let p=new pt({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:Lt}),m=new A(new Vt(.16,.16),p);m.position.set(-.5,.75,0),m.visible=!1,t.add(m),this.duelSparks.push(m),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new ke;t.name="v12-ithaca",t.position.set(Rr(Fo.x),0,Ar(Fo.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new wn(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let s=[];s.push(_e(new de(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),s.push(_e(new Zn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),s.push(_e(new Zn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),s.push(_e(new de(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(s,e.rock,t);let r=0,o=-.12,a=[];a.push(_e(new De(.86,.08,.6),r,.57,o)),a.push(_e(new De(.76,.06,.52),r,.64,o));for(let g=0;g<4;g++)a.push(_e(new de(.04,.045,.5,7),r-.3+g*.2,.92,o+.2));for(let g=0;g<4;g++)a.push(_e(new de(.04,.045,.5,7),r-.3+g*.2,.92,o-.2));a.push(_e(new De(.84,.08,.58),r,1.21,o)),a.push(_e(new De(.5,.46,.36),r,.9,o-.02)),this.merged(a,e.marble,t);let c=[];c.push(_e(new de(0,.5,.26,4,1),r,1.38,o,0,Math.PI/4,0,1.25,1,.9)),this.merged(c,e.terra,t),this.mesh(new De(.12,.26,.02),e.woodDark,r,.8,o+.17,t);let l=[],h=[],f=[],u=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[g,d]of u)l.push(_e(new de(.025,.035,.26,5),g,.62,d)),h.push(_e(new _s(.15,0),g,.82,d,0,0,0,1.1,.8,1));for(let[g,d]of[[.46,-.4],[.3,.55]])f.push(_e(new _t(.09,.62,6),g,.8,d));this.merged(l,e.olive,t),this.merged(h,e.leaf,t),this.merged(f,e.cypress,t);let p=-.12,m=.52;this.merged([_e(new de(.05,.08,.36,6),p,.66,m),_e(new de(.13,.07,.1,8),p,.88,m)],e.bronze,t),this.beaconMat=new ne({color:16757051,emissive:16742928,emissiveIntensity:2.4});let x=this.mesh(new _t(.09,.28,6),this.beaconMat,p,1.05,m,t);this.beaconGlowMat=new pt({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:Lt}),this.mesh(new Vt(.7,.7),this.beaconGlowMat,p,1.06,m+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(Rr(fi.x),0,Ar(fi.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let s=[];s.push(_e(new Ee(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),s.push(_e(new De(1.7,.16,.62),0,.3,0)),s.push(_e(new De(.12,.7,.1),-1.12,.55,0,0,0,.55)),s.push(_e(new De(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(s,e.wood,n);let r=[];r.push(_e(new De(1.62,.03,.56),0,.39,0)),r.push(_e(new De(1.9,.04,.05),-.02,.4,.34)),r.push(_e(new De(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let o=[];o.push(_e(new _t(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),o.push(_e(new Ee(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(o,e.bronze,n),this.mesh(new Ee(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new Ee(.025,5,4),e.black,1.02,.33,.315,n),this.merged([_e(new de(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([_e(new de(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new Vt(1.15,.95,6,1),e.sail,0,1.22,.03,n);let c=new ke;c.position.set(0,.4,-.1),n.add(c);let l=this.warrior(c,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});l.g.rotation.y=Math.PI,this.merged([_e(new Mt(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),_e(new Mt(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,c);let h=ti([_e(new de(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),_e(new De(.07,.012,.18),0,0,.66)],!1);for(let f of[1,-1])for(let u=0;u<4;u++){let p=new ke;p.position.set(-.6+u*.38,.38,f*.33);let m=new A(h,e.woodLight);m.rotation.y=f>0?0:Math.PI,m.rotation.x=f>0?.55:-.55,p.add(m),n.add(p),this.oars.push(p)}for(let f=0;f<3;f++){let u=new pt({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new A(new Vt(.5+f*.2,.5+f*.2),u);p.rotation.x=-Math.PI/2,p.position.set(-1.35-f*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(u)}this.deckGlowMat=new pt({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:Lt}),this.deckGlow=this.mesh(new Vt(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new ke;t.name="v12-hercules",t.position.set(Rr(Oo.x),0,Ar(Oo.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new wn(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let s=new ke;s.position.set(-.05,0,-.55),s.scale.setScalar(1.15),t.add(s);let r=[];r.push(_e(new de(.055,.045,.42,6),-.08,.21,0)),r.push(_e(new de(.055,.045,.42,6),.08,.21,.02)),r.push(_e(new de(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(_e(new Ee(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(_e(new Ee(.06,6,4),-.17,.78,0)),r.push(_e(new Ee(.06,6,4),.17,.78,0)),r.push(_e(new de(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,s),this.merged([_e(new de(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,s),this.merged([_e(new Ee(.085,7,5),0,.92,.01),_e(new Ee(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,s);let o=[];o.push(_e(new Ee(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),o.push(_e(new Ee(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),o.push(_e(new Ee(.025,5,4),-.07,1.06,.02)),o.push(_e(new Ee(.025,5,4),.07,1.06,.02)),this.merged(o,e.lion,s);let a=[];for(let u=0;u<9;u++){let p=u/9*Math.PI*2;a.push(_e(new _t(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}a.push(_e(new Vt(.34,.62),0,.5,-.13,.08,0,0)),a.push(_e(new Ee(.05,5,4),-.1,.2,-.15)),this.merged(a,e.lionDark,s),this.merged([_e(new de(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),_e(new de(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,s);let c=new ke;c.position.set(.19,.78,0),this.merged([_e(new de(.045,.038,.32,6),0,-.15,0),_e(new Ee(.045,6,4),0,-.32,0)],e.skinDark,c);let l=[];l.push(_e(new de(.03,.045,.4,6),0,-.5,.02)),l.push(_e(new de(.085,.05,.42,7),0,-.88,.02));for(let u=0;u<4;u++)l.push(_e(new Ee(.025,4,3),Math.cos(u*1.7)*.08,-.8-u*.06,Math.sin(u*1.7)*.08+.02));this.merged(l,e.olive,c),c.rotation.x=-2.2,s.add(c),this.hercArm=c;let h=new ke;h.position.set(.08,0,.75),t.add(h);let f=[];f.push(_e(new Mt(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),f.push(_e(new Mt(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),f.push(_e(new Ee(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(f,e.hydra,h);for(let u=0;u<5;u++){let p=new ke,m=-.9+u/4*1.8;p.position.set(Math.sin(m)*.16,.42,-Math.cos(m)*.12),p.rotation.y=m;let x=[];x.push(_e(new de(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),x.push(_e(new Ee(.05,6,4),0,.6,-.14)),p.add(new A(ti(x,!1),e.hydra));let g=new ke;g.position.set(0,.62,-.16);let d=[];d.push(_e(new Ee(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),d.push(_e(new _t(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),g.add(new A(ti(d,!1),e.hydra));let M=new ke;M.position.set(0,-.03,-.02),M.add(new A(_e(new _t(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),g.add(M);let _=[];_.push(_e(new Ee(.018,5,4),-.045,.035,-.04)),_.push(_e(new Ee(.018,5,4),.045,.035,-.04)),g.add(new A(ti(_,!1),e.hydraEye)),p.add(g),h.add(p),this.hydraNecks.push(p),this.hydraJaws.push(M)}}update(e,t){let n=e.time,s=1e9,r=1e9;for(let o=0;o<e.balls.length;o++){let a=e.balls[o];if(!(a.dead||a.shooter)){s=a.x,r=a.y;break}}{let o=s-Cs.x,a=r-Cs.y,c=o*o+a*a<12100,l=n%7/7,h=l>.55&&l<.85?1:0,f=c?1:h;this.horseDoorOpen+=(f-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let o=s-$i.x,a=r-$i.y,c=o*o+a*a<14400,h=n*(c?1.7:1)*1.6,f=Math.sin(h),u=Math.max(0,Math.sin(h*2+.6));if(this.achilles.position.z=-.62+Math.max(0,f)*.22,this.hector.position.z=.62-Math.max(0,-f)*.22,this.achilles.rotation.x=Math.max(0,f)*.18,this.hector.rotation.x=Math.max(0,-f)*.18,this.achArm.rotation.x=-1.9+u*1.5,this.hecArm.rotation.x=-.6-u*1.2,this.achilles.rotation.z=Math.sin(h*2)*.05,this.hector.rotation.z=-Math.sin(h*2)*.05,u>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=u,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let m=0;m<this.duelSparks.length;m++){let x=this.duelSparks[m];if(p>=1){x.visible=!1;continue}let g=m/this.duelSparks.length*Math.PI*2;x.visible=!0,x.position.set(-.5+Math.cos(g)*p*.35,.78+Math.sin(g)*p*.3-p*p*.1,Math.sin(g*1.3)*p*.12),this.duelSparkMat[m].opacity=(1-p)*(c?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let o=e.odyssey,a=o?o.x:fi.x+Math.sin(n*.5)*26,c=o?o.y:fi.y+Math.cos(n*.37)*10,l=o?o.heading:Math.cos(n*.5)>=0?0:Math.PI,h=o?o.phase:0,f=o?o.rowRate:1,u=o?o.carry:!1;this.ship.position.x=Rr(a),this.ship.position.z=Ar(c);let p=Math.cos(l),m=Math.sin(l);this.ship.rotation.y=-l,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*f;for(let g=0;g<this.oars.length;g++){let d=this.oars[g];d.rotation.z=Math.sin(this.rowPhase+g*.15)*.28,d.rotation.y=Math.cos(this.rowPhase+g*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let x=h===1?1:h===2?.6:.25;for(let g=0;g<this.wake.length;g++)this.wakeMat[g].opacity=x*(.7-g*.18)*(.85+Math.sin(n*6+g)*.15),this.wake[g].rotation.y=-l;this.deckGlowMat.opacity=u?.75+Math.sin(n*10)*.2:0}{let o=Math.sin(n*2.4);this.hercArm.rotation.x=-2+o*.9,this.hercArm.rotation.z=-.3+Math.max(0,-o)*.3;for(let a=0;a<this.hydraNecks.length;a++){let c=this.hydraNecks[a],l=n*1.9+a*1.25;c.rotation.x=-.35+Math.sin(l)*.28-Math.max(0,o)*.12,c.rotation.z=Math.sin(l*.7+a)*.22,this.hydraJaws[a].rotation.x=.15+Math.max(0,Math.sin(l*1.6))*.5}}}};var ru=.05,Zf=i=>(i-420*.5)*ru,$f=i=>(i-2500*.5)*ru,Uo=[{x:197,y:130},{x:150,y:196},{x:250,y:205},{x:197,y:318},{x:120,y:330},{x:276,y:330},{x:197,y:560},{x:80,y:690},{x:250,y:690},{x:197,y:760},{x:197,y:1060},{x:90,y:1215},{x:197,y:1218},{x:312,y:1060},{x:197,y:1360},{x:197,y:1560},{x:150,y:1700},{x:246,y:1700},{x:197,y:1800},{x:90,y:1880},{x:304,y:1880},{x:140,y:2060},{x:256,y:2090},{x:197,y:2112},{x:197,y:2200},{x:150,y:2240},{x:246,y:2240}];function Jf(){return{x:197,y:2112,heading:-Math.PI/2,tx:197,ty:1560,wpIdx:15,speed:40,cruise:70,curve:Math.random()*6.28,curveAmp:.5,retargetT:2,lastWp:23}}function YE(i,e){for(let t of kn)if(Math.hypot(i-t.px,e-t.py)<t.len+14)return!1;return!0}function cc(i,e){let t=-1;for(let n=0;n<12;n++){let s=Math.floor(Math.random()*Uo.length);if(s===i.wpIdx||s===i.lastWp)continue;let r=Uo[s];if(!(Math.hypot(r.x-i.x,r.y-i.y)<260)&&!(e!==void 0&&Math.abs(r.y-e)<120)){t=s;break}}t<0&&(t=(i.wpIdx+7+Math.floor(Math.random()*9))%Uo.length),i.lastWp=i.wpIdx,i.wpIdx=t,i.tx=Uo[t].x+(Math.random()-.5)*36,i.ty=Uo[t].y+(Math.random()-.5)*50,i.tx=Math.max(70,Math.min(324,i.tx)),i.cruise=48+Math.random()*62,i.curveAmp=.25+Math.random()*.75,i.retargetT=3.5+Math.random()*4}function Kf(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Qf(i,e,t){i.retargetT-=e,(Math.hypot(i.tx-i.x,i.ty-i.y)<34||i.retargetT<=0)&&cc(i);let s=Math.atan2(i.ty-i.y,i.tx-i.x);i.curve+=e*(.9+.5*Math.sin(t*.23)),s+=Math.sin(i.curve)*i.curveAmp*.55,i.x<82&&(s=Go(s,0,(82-i.x)/60)),i.x>312&&(s=Go(s,Math.PI,(i.x-312)/60)),i.y<70&&(s=Go(s,Math.PI/2,(70-i.y)/50)),i.y>2270&&(s=Go(s,-Math.PI/2,(i.y-2270)/50));for(let c of kn){let l=i.x-c.px,h=i.y-c.py,f=Math.hypot(l,h);f<c.len+24&&(s=Go(s,Math.atan2(h,l),Math.min(1,(c.len+24-f)/22)*.9))}let r=1.9,o=Kf(s,i.heading);i.heading+=Math.max(-r*e,Math.min(r*e,o)),i.stuckT=(i.stuckT??0)+e,i.stuckT>2.5&&(Math.hypot(i.x-(i.sx??i.x),i.y-(i.sy??i.y))<25&&cc(i),i.stuckT=0,i.sx=i.x,i.sy=i.y);let a=i.cruise*(1-.45*Math.min(1,Math.abs(o)/1.6))*(.88+.12*Math.sin(t*1.7));if(i.speed+=(a-i.speed)*Math.min(1,e*1.6),i.x+=Math.cos(i.heading)*i.speed*e,i.y+=Math.sin(i.heading)*i.speed*e,i.x=Math.max(62,Math.min(332,i.x)),i.y=Math.max(50,Math.min(2280,i.y)),!YE(i.x,i.y)){for(let c of kn){let l=i.x-c.px,h=i.y-c.py,f=Math.hypot(l,h)||1;f<c.len+14&&(i.x=c.px+l/f*(c.len+15),i.y=c.py+h/f*(c.len+15))}i.x=Math.max(62,Math.min(332,i.x)),i.y=Math.max(50,Math.min(2280,i.y))}}function Go(i,e,t){return t=Math.max(0,Math.min(1,t)),i+Kf(e,i)*t}var Pr=[{id:"charybdis",name:"CHARYBDIS WHIRLPOOL",x:197,y:2140,r:112,pull:760,swirl:900,color:2087167,color2:679167},{id:"siren",name:"SIREN SONG REEF",x:84,y:1232,r:128,pull:330,swirl:120,color:16765802,color2:6288127},{id:"styx",name:"STYX UNDERTOW",x:150,y:2262,r:110,pull:520,swirl:260,color:2086576,color2:3811962},{id:"labyrinth",name:"LABYRINTH PULL",x:Mn.x,y:Mn.y,r:92,pull:300,swirl:160,color:14725184,color2:16747050},{id:"storm",name:"ZEUS STORM VORTEX",x:196,y:262,r:120,pull:420,swirl:640,color:10475775,color2:14202111}],Ir=class{states=Pr.map((e,t)=>({holdT:0,coolT:0,spinDir:t%2?-1:1,pulse:Math.random()*6,snagCd:0,trapped:!1}));stormPhase=0;events=[];stats={pulls:0,holds:0,releases:0,maxHold:0};stormPos(e){let t=Pr[4];return{x:t.x+Math.sin(e*.55)*62,y:t.y+Math.cos(e*.37)*34}}step(e,t,n,s,r){if(!(e.dead||e.shooter||e.pegasusCarry||e.odysseyCarry||e.rampId!==null))for(let o=0;o<Pr.length;o++){let a=Pr[o],c=this.states[o];if(c.coolT>0||s){c.trapped&&(c.trapped=!1,c.holdT=0);continue}let l=a.x,h=a.y;if(a.id==="storm"){let b=this.stormPos(n);l=b.x,h=b.y}if(a.id==="labyrinth"&&!r)continue;let f=l-e.x,u=h-e.y,p=Math.hypot(f,u);if(p>a.r){c.trapped&&a.id!=="charybdis"&&(c.trapped=!1);continue}let m=p>1e-4?f/p:0,x=p>1e-4?u/p:1,g=1-p/a.r;if(this.stats.pulls++,a.id==="charybdis"){if(c.holdT>0){c.holdT-=t,this.stats.maxHold=Math.max(this.stats.maxHold,1.15-c.holdT);let b=70;if(e.vx+=m*(p-14)*6*t-x*c.spinDir*b*6*t*.2,e.vy+=x*(p-14)*6*t+m*c.spinDir*b*6*t*.2,e.vx*=Math.pow(.2,t),e.vy*=Math.pow(.2,t),e.vx+=-x*c.spinDir*260*t,e.vy+=m*c.spinDir*260*t,c.holdT<=0){let y=Math.random()*Math.PI*2,v=520+Math.random()*220;e.vx=Math.cos(y)*v,e.vy=Math.sin(y)*v,c.trapped=!1,c.coolT=2.6,this.stats.releases++,this.events.push({id:a.id,kind:"release",x:e.x,y:e.y})}continue}if(p<20){c.holdT=.85+Math.random()*.3,c.trapped=!0,this.stats.holds++,this.events.push({id:a.id,kind:"snag",x:e.x,y:e.y});continue}}let d=1;a.id==="siren"&&(d=.45+.55*Math.max(0,Math.sin(n*2.2)));let M=a.id==="charybdis"?.35+.65*g:Math.sin(Math.min(1,g*1.25)*Math.PI*.5)*(.35+.65*Math.min(1,p/26)),_=a.pull*M*d,E=a.swirl*g*d;if(a.id==="styx"&&(e.vy+=260*g*t),e.vx*m+e.vy*x>620&&(_=0),e.vx+=(m*_-x*c.spinDir*E)*t,e.vy+=(x*_+m*c.spinDir*E)*t,a.id==="siren"&&p<34&&c.snagCd<=0&&(c.snagCd=5,this.events.push({id:a.id,kind:"snag",x:e.x,y:e.y})),a.id!=="charybdis"&&p<16&&!c.trapped&&(c.trapped=!0),a.id!=="charybdis"&&p<22){if(c.holdT+=t,c.holdT>.9){let b=Math.atan2(-x,-m)+(Math.random()-.5)*1.6;e.vx=Math.cos(b)*480,e.vy=Math.sin(b)*480+(a.id==="styx"?120:0),c.holdT=0,c.coolT=2.2,c.trapped=!1,this.stats.releases++,this.events.push({id:a.id,kind:"release",x:e.x,y:e.y})}}else a.id!=="charybdis"&&p>=22&&(c.holdT=Math.max(0,c.holdT-t*.5))}}tick(e){for(let t of this.states)t.coolT>0&&(t.coolT=Math.max(0,t.coolT-e)),t.snagCd>0&&(t.snagCd=Math.max(0,t.snagCd-e))}};function qE(i,e,t){let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");s.clearRect(0,0,256,256);let r=s.createRadialGradient(128,128,6,128,128,124);r.addColorStop(0,"rgba(0,0,0,0.92)"),r.addColorStop(.55,t),r.addColorStop(.9,t.replace(/[\d.]+\)$/,"0.25)")),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.beginPath(),s.arc(128,128,124,0,Math.PI*2),s.fill();for(let a=0;a<4;a++){s.beginPath();for(let l=0;l<=70;l++){let h=l/70,f=a*(Math.PI/2)+h*Math.PI*2.6,u=10+h*104,p=128+Math.cos(f)*u,m=128+Math.sin(f)*u;l===0?s.moveTo(p,m):s.lineTo(p,m)}let c=s.createRadialGradient(128,128,4,128,128,120);c.addColorStop(0,"#ffffff"),c.addColorStop(.25,i),c.addColorStop(1,e),s.strokeStyle=c,s.lineWidth=13,s.lineCap="round",s.globalAlpha=.95,s.stroke()}let o=new ci(n);return o.colorSpace=cn,o}var hc=class{visuals=[];field;constructor(e,t){this.field=t,Pr.forEach((n,s)=>{let r=new ke;r.position.set(Zf(n.x),0,$f(n.y));let o=new ke;r.add(o);let a=n.r*ru,c=[],l=[],h=[],f=T=>"#"+T.toString(16).padStart(6,"0"),u={charybdis:"rgba(2,20,60,0.72)",siren:"rgba(40,26,4,0.62)",styx:"rgba(4,30,28,0.74)",labyrinth:"rgba(40,20,2,0.66)",storm:"rgba(16,10,50,0.66)"},p=qE(f(n.color),f(n.color2),u[n.id]),m=new pt({map:p,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),x=new A(new Vt(a*1.9,a*1.9),m);x.rotation.x=-Math.PI/2,x.position.y=.035,o.add(x),c.push(m),l.push(x);let g=n.id==="siren"?3:2;for(let T=0;T<g;T++){let b=new pt({color:T%2?n.color2:n.color,transparent:!0,opacity:.6,blending:Lt,depthWrite:!1,toneMapped:!1}),y=new A(new Ai(a*(.55+T*.22),a*(.6+T*.22),40),b);y.rotation.x=-Math.PI/2,y.position.y=.04+T*.004,r.add(y),h.push(y),c.push(b)}let d=new pt({color:n.id==="siren"?3811848:132620,transparent:!0,opacity:.85,depthWrite:!1}),M=new A(new wn(a*.2,24),d);M.rotation.x=-Math.PI/2,M.position.y=.03,r.add(M);let _=new pt({color:n.color,transparent:!0,opacity:.7,blending:Lt,depthWrite:!1,toneMapped:!1}),E=new A(new Ai(a*.2,a*.3,28),_);E.rotation.x=-Math.PI/2,E.position.y=.045,r.add(E),c.push(_),r.traverse(T=>{T.renderOrder=6}),e.add(r),this.visuals.push({group:r,spin:o,arms:l,rings:h,mats:c,core:E,coreMat:_})})}update(e,t,n){Pr.forEach((s,r)=>{let o=this.visuals[r],a=this.field.states[r],c=a.spinDir,l=a.coolT>0||s.id==="labyrinth"&&!n;if(s.id==="storm"){let f=this.field.stormPos(e);o.group.position.set(Zf(f.x),0,$f(f.y))}let h=a.holdT>0&&s.id==="charybdis"?2.2:1;o.spin.rotation.y+=t*c*(s.id==="siren"?.9:2)*h,o.rings.forEach((f,u)=>{if(f.rotation.z+=t*c*(u%2?-1.3:1.6),s.id==="siren"){let p=(e*.55+u/o.rings.length)%1;f.scale.setScalar(.55+p*.75),f.material.opacity=l?.12:.75*(1-p)}else f.material.opacity=l?.15:.45+.25*Math.sin(e*3+u)}),o.arms[0].material.opacity=l?.18:.7+.2*Math.sin(e*4+r),o.coreMat.opacity=l?.2:.55+.35*Math.sin(e*6+r),o.group.scale.setScalar(1+(a.holdT>0?.08*Math.sin(e*14):0))})}};var tp=.05,Di=i=>(i-420*.5)*tp,Ni=i=>(i-2500*.5)*tp;function Ji(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new ci(s);return o.colorSpace=cn,n&&(o.wrapS=Xn,o.wrapT=Xn),o}function Is(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function jf(){return Ji(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Is(7);for(let r=0;r<70;r++){let o=s()*e,a=s()*t,c=30+s()*90,l=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+l.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(o,a),i.lineTo(o+(s()-.5)*4,a+c),i.stroke(),a+c>t&&(i.beginPath(),i.moveTo(o,a-t),i.lineTo(o,a+c-t),i.stroke())}for(let r=0;r<26;r++){let o=s()*e,a=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(o,a,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function ep(i,e,t){return Ji(128,128,(n,s,r)=>{let o=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);o.addColorStop(0,i),o.addColorStop(.6,e),o.addColorStop(1,t),n.fillStyle=o,n.fillRect(0,0,s,r);let a=Is(11);n.lineWidth=1.4;for(let c=0;c<22;c++){let l=a()*s,h=a()*r,f=4+a()*14;n.strokeStyle="rgba(225,255,250,"+(.18+a()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(l,h,f,f*.45,a()*3,0,Math.PI*1.3),n.stroke()}},!1)}function ZE(){return Ji(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Is(23);for(let r=0;r<40;r++){let o=s()*e,a=s()*t,c=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+c+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let l=14+s()*40;i.beginPath(),i.moveTo(o,a),i.quadraticCurveTo(o+l/2,a+(s()-.5)*6,o+l,a),i.stroke(),o+l>e&&(i.beginPath(),i.moveTo(o-e,a),i.lineTo(o+l-e,a),i.stroke())}})}function $E(){return Ji(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function JE(i){return Ji(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function KE(){return Ji(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=Is(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,o=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,o);for(let a=0;a<6;a++)r+=(n()-.5)*30,o+=8+n()*16,i.lineTo(r,o);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function QE(){return Ji(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Is(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let o=s()<.15?2:1;i.fillRect(s()*e,s()*t,o,o)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let o=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,o):i.lineTo(r,o)}i.stroke()})}function jE(){return Ji(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=Is(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var uc=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=$E(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,o){let a=new A(e,t);return a.position.set(n,s,r),o.add(a),a}addMist(e,t,n,s,r,o,a,c,l=.2){for(let h=0;h<s;h++){let f=new pt({map:this.foamTex,color:a,transparent:!0,opacity:c,depthWrite:!1,blending:Lt}),u=new A(new Vt(1,1),f);u.position.set(e,t,n),this.scene.add(u),this.mist.push({mesh:u,mat:f,base:new k(e+(h-(s-1)/2)*r*.45,t,n),phase:h/s,rise:o,size:r,drift:l})}}buildPoseidonFountain(){let e=new ke,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(Di(t),0,Ni(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new ne({color:15328212,roughness:.42,metalness:.03}),r=new ne({color:13222576,roughness:.6,metalness:.03}),o=new ne({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),a=new ne({color:4147017,roughness:.95,flatShading:!0}),c=new ne({color:12159548,roughness:.32,metalness:.9}),l=new ne({color:15122261,roughness:.25,metalness:.95}),h=new ne({color:14674404,roughness:.4,metalness:.03}),f=-1.55,u=new A(new De(1.9,3.6,.7),o);u.position.set(.05,1.8,f),e.add(u);let p=Is(17);for(let Fe=0;Fe<9;Fe++){let X=new A(new Zn(.28+p()*.22,0),Fe%2?a:o);X.position.set(-.8+p()*1.7,.3+p()*3.1,f+.3+p()*.12),X.rotation.set(p()*3,p()*3,p()*3),e.add(X)}let m=new A(new De(2.05,.22,.85),r);m.position.set(.05,3.62,f),e.add(m);let x=jf();x.repeat.set(1,1.6);let g=new pt({map:x,transparent:!0,opacity:.9,depthWrite:!1}),d=new A(new Vt(.95,2.75),g);d.position.set(.05,2.05,f+.37),e.add(d);let M=jf();M.repeat.set(.6,1.4);for(let Fe of[-.62,.72]){let X=new A(new Vt(.26,2.2),new pt({map:M,transparent:!0,opacity:.72,depthWrite:!1}));X.position.set(Fe,1.8,f+.38),e.add(X)}this.anim.push(Fe=>{x.offset.y=Fe*.85%1,M.offset.y=Fe*.7%1});let _=ep("#d8fffa","#3fd6d0","#0f7f96"),E=new ne({map:_,emissive:2086607,emissiveMap:_,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),T=new A(new wn(1,28),E);T.rotation.x=-Math.PI/2,T.scale.set(1,.62,1),T.position.set(.05,.035,f+.95),e.add(T);let b=new A(new Mt(.98,.07,6,28),a);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(T.position),e.add(b),this.anim.push(Fe=>{_.offset.x=Math.sin(Fe*.6)*.04,_.offset.y=Fe*.08%1,E.emissiveIntensity=.5+Math.sin(Fe*2.3)*.12+this.splash*.8}),this.addMist(Di(t)+.05,.25,Ni(n)+f+.55,4,.55,.55,14679295,.55,.25),this.addMist(Di(t)+.05,.2,Ni(n)+f+.9,3,.7,.9,12580095,.28,.3);let y=0,v=.55,I=new A(new de(.92,.8,.3,24),s);I.position.set(y,.15,v),e.add(I);let S=new A(new Mt(.9,.06,8,28),r);S.rotation.x=Math.PI/2,S.position.set(y,.3,v),e.add(S);let G=ep("#e6fffb","#49d8e6","#1689b5"),F=new ne({map:G,emissive:2279648,emissiveMap:G,emissiveIntensity:.6,roughness:.1,metalness:.1}),B=new A(new wn(.84,24),F);B.rotation.x=-Math.PI/2,B.position.set(y,.305,v),e.add(B),this.anim.push(Fe=>{G.rotation=Fe*.25,F.emissiveIntensity=.55+Math.sin(Fe*3.1)*.12+this.splash*.9}),this.fountainGlow=F;let Z=new A(new de(.2,.28,.75,12),s);Z.position.set(y,.66,v),e.add(Z);let H=new A(new de(.56,.34,.2,22),s);H.position.set(y,1.1,v),e.add(H);let z=new A(new Mt(.55,.045,8,24),r);z.rotation.x=Math.PI/2,z.position.set(y,1.2,v),e.add(z);let W=new A(new wn(.5,22),F);W.rotation.x=-Math.PI/2,W.position.set(y,1.205,v),e.add(W);let U=new A(new de(.2,.24,.22,12),r);U.position.set(y,1.3,v),e.add(U);let q=new pt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:Lt});for(let Fe=0;Fe<4;Fe++){let X=Fe/4*Math.PI*2+Math.PI/4,$=y+Math.cos(X)*.5,oe=v+Math.sin(X)*.5,le=y+Math.cos(X)*.78,Q=v+Math.sin(X)*.78,fe=new Yi(new k($,1.18,oe),new k(($+le)/2+Math.cos(X)*.12,1.05,(oe+Q)/2+Math.sin(X)*.12),new k(le,.33,Q)),ve=new A(new jn(fe,10,.028,5,!1),q);e.add(ve)}this.anim.push(Fe=>{q.opacity=.6+Math.sin(Fe*7)*.12+this.splash*.25});for(let Fe=0;Fe<3;Fe++){let X=Math.PI*.5+(Fe-1)*.95,$=y+Math.cos(X)*.9,oe=v+Math.sin(X)*.9,le=new A(new Ee(.1,8,6),c);le.scale.set(1,.85,1.25),le.position.set($,.4,oe),e.add(le);let Q=new A(new _t(.06,.14,6),c);Q.position.set($+Math.cos(X)*.1,.37,oe+Math.sin(X)*.1),Q.rotation.z=-Math.cos(X)*Math.PI/2,Q.rotation.x=Math.sin(X)*Math.PI/2,e.add(Q);let fe=new Yi(new k($+Math.cos(X)*.15,.37,oe+Math.sin(X)*.15),new k($+Math.cos(X)*.34,.42,oe+Math.sin(X)*.34),new k($+Math.cos(X)*.42,.02,oe+Math.sin(X)*.42));e.add(new A(new jn(fe,8,.022,5,!1),q))}let J=new ke;J.position.set(y,1.41,v),J.rotation.y=.35,e.add(J);for(let Fe of[-1,1]){let X=new A(new dn(.065,.34,3,8),h);X.position.set(Fe*.075,.24,Fe*.02),J.add(X)}let ue=new A(new de(.13,.2,.42,10),h);ue.position.y=.5,J.add(ue);let Te=new A(new de(.16,.13,.36,10),h);Te.position.y=.86,J.add(Te);let Be=new A(new Mt(.15,.045,6,14,Math.PI*1.2),r);Be.position.set(0,.98,0),Be.rotation.set(Math.PI/2.3,0,.6),J.add(Be);let j=new A(new Mt(.135,.02,6,14),l);j.rotation.x=Math.PI/2,j.position.y=.7,J.add(j);let ae=new A(new dn(.045,.3,3,6),h);ae.position.set(.2,1,.02),ae.rotation.z=-.35,J.add(ae);let Re=new A(new dn(.045,.28,3,6),h);Re.position.set(-.2,.86,.04),Re.rotation.z=.5,J.add(Re);let Ae=new A(new Ee(.105,10,8),h);Ae.position.y=1.15,J.add(Ae);let Se=new A(new _t(.085,.24,8),r);Se.position.set(0,1.02,.06),Se.rotation.x=Math.PI,J.add(Se);let Ue=new A(new Ee(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);Ue.position.y=1.17,J.add(Ue);let at=new A(new de(.1,.1,.05,10),l);at.position.y=1.26,J.add(at);for(let Fe=0;Fe<5;Fe++){let X=Fe/5*Math.PI*2,$=new A(new _t(.018,.07,4),l);$.position.set(Math.cos(X)*.09,1.31,Math.sin(X)*.09),J.add($)}let et=new A(new de(.018,.018,1.75,6),c);et.position.set(.28,.95,.05),J.add(et);let ct=new A(new De(.22,.025,.025),l);ct.position.set(.28,1.72,.05),J.add(ct);for(let Fe of[-.1,0,.1]){let X=new A(new de(.012,.012,Fe===0?.26:.2,5),l);X.position.set(.28+Fe,1.72+(Fe===0?.13:.1),.05),J.add(X);let $=new A(new _t(.022,.07,5),l);$.position.set(.28+Fe,1.72+(Fe===0?.29:.23),.05),J.add($)}J.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new ke;e.position.set(Di(118),0,Ni(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=ZE(),this.styxTex.repeat.set(1.5,1);let t=new ne({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new A(new Vt(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new pt({color:9071871,transparent:!0,opacity:.35,blending:Lt,depthWrite:!1});for(let B of[-1,1]){let Z=new A(new Vt(3.3,.06),s);Z.rotation.x=-Math.PI/2,Z.position.set(0,.03,B*.53),e.add(Z)}this.anim.push(B=>{this.styxTex.offset.x=-(B*.06)%1,t.emissiveIntensity=.7+Math.sin(B*1.7)*.15}),this.addMist(Di(74),.12,Ni(2464),4,.6,.7,10485728,.22,.35);let r=new ke;e.add(r),this.charonBoat=r;let o=new ne({map:jE(),color:9074016,roughness:.85,metalness:.02}),a=new ne({color:2365971,roughness:.9}),c=new ne({color:3816e3,roughness:.5,metalness:.8}),l=new A(new Ee(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);l.scale.set(2.3,.62,.78),l.position.y=.3,r.add(l);let h=new A(new Ee(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);h.scale.set(2.2,.5,.66),h.position.y=.33,r.add(h);let f=new A(new Mt(.5,.035,6,28),a);f.rotation.x=Math.PI/2,f.scale.set(2.3,.78,1),f.position.y=.3,r.add(f);let u=new A(new Mt(.28,.035,6,12,Math.PI*.7),o);u.position.set(1.02,.3,0),u.rotation.z=-Math.PI*.25,r.add(u);let p=new A(new de(.03,.04,.35,6),o);p.position.set(-1.08,.42,0),r.add(p);let m=JE("150,255,170"),x=new A(new Vt(.7,.7),new pt({map:m,transparent:!0,depthWrite:!1,blending:Lt}));x.position.set(1.2,.62,0),r.add(x),this.lanternMat=new ne({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let g=new A(new de(.055,.07,.13,6),this.lanternMat);g.position.set(1.2,.5,0),r.add(g);let d=new A(new _t(.075,.06,6),c);d.position.set(1.2,.59,0),r.add(d);let M=new A(new de(.008,.008,.12,4),c);M.position.set(1.2,.67,0),r.add(M);let _=new ne({color:1841186,roughness:.9}),E=new ne({color:14209728,roughness:.6}),T=new ke;T.position.set(-.78,.3,0),r.add(T);let b=new A(new de(.1,.2,.62,8),_);b.position.y=.31,T.add(b);let y=new A(new Ee(.13,10,8,0,Math.PI*2,0,Math.PI*.7),_);y.position.y=.7,T.add(y);let v=new A(new Ee(.075,8,6),E);v.position.set(.05,.66,0),T.add(v);let I=new pt({color:10354623});for(let B of[-1,1]){let Z=new A(new Ee(.016,5,4),I);Z.position.set(.11,.68,B*.03),T.add(Z)}let S=new A(new de(.016,.02,1.7,6),o);S.position.set(.12,.55,.16),S.rotation.z=.28,S.rotation.x=-.12,T.add(S);let G=new pt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:Lt}),F=new pt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:Lt});for(let B=0;B<4;B++){let Z=new ke,H=-.42+B*.3;Z.position.set(H,.26,B%2?.1:-.1);let z=new A(new _t(.12,.36,8),G);z.position.y=.18,Z.add(z);let W=new A(new Ee(.07,8,6),F);W.position.y=.38,Z.add(W),r.add(Z),this.souls.push(Z)}this.anim.push(B=>{let Z=Math.sin(B*.35);r.position.x=Z*.75,r.position.y=.04+Math.sin(B*1.6)*.025,r.rotation.z=Math.cos(B*1.6)*.035,r.rotation.x=Math.sin(B*1.1)*.05,r.rotation.y=Math.cos(B*.35)*.08,x.quaternion.copy(this.camera.quaternion),x.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(B*9)*.25+Math.sin(B*23)*.12;for(let H=0;H<this.souls.length;H++){let z=this.souls[H];z.position.y=.26+Math.sin(B*2.2+H*1.3)*.035,z.rotation.z=Math.sin(B*1.4+H)*.08}T.rotation.z=Math.sin(B*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new ne({color:5919050,roughness:.95,flatShading:!0}),t=new ne({color:14998731,roughness:.45}),n=new ne({color:11039802,roughness:.38,metalness:.85}),s=new ne({color:14726734,roughness:.28,metalness:.95}),r=(o,a,c)=>{let l=new A(new Zn(c,0),a);l.scale.set(1,.55,.8),l.position.y=.25,o.add(l)};{let o=new ke;o.position.set(Di(58),0,Ni(1110)),o.rotation.y=.9,o.scale.setScalar(1.15),this.scene.add(o),r(o,e,.75);let a=new ke;a.position.y=.45,o.add(a);let c=new A(new dn(.11,.45,3,8),n);c.rotation.x=Math.PI/2,c.position.set(-.16,.12,-.12),a.add(c);let l=new A(new dn(.12,.36,3,8),n);l.position.set(.17,.3,.2),l.rotation.x=-.2,a.add(l);let h=new A(new dn(.1,.34,3,8),n);h.position.set(.17,.25,.42),a.add(h);let f=new A(new de(.24,.27,.26,10),t);f.position.y=.62,a.add(f);let u=new A(new de(.34,.24,.7,10),n);u.position.set(0,1.08,.02),u.rotation.x=.18,a.add(u);let p=new A(new Ee(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),a.add(p);for(let y of[-1,1]){let v=new A(new dn(.1,.42,3,8),n);v.position.set(y*.4,1.5,.02),v.rotation.z=y*.35,a.add(v);let I=new A(new dn(.085,.4,3,8),n);I.position.set(y*.36,1.95,.1),I.rotation.x=-.25,a.add(I)}let m=new A(new Ee(.17,10,8),n);m.position.set(0,1.62,.12),m.rotation.x=-.35,a.add(m);let x=new A(new _t(.11,.26,7),t);x.position.set(0,1.46,.24),x.rotation.x=Math.PI,a.add(x);let g=new A(new Ee(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);g.position.set(0,1.65,.1),a.add(g);let d=new ke;d.position.set(0,2.55,.08),a.add(d),this.atlasGlobe=d;let M=QE(),_=new A(new Ee(.52,20,14),new ne({map:M,emissive:7314687,emissiveMap:M,emissiveIntensity:.9,roughness:.3}));d.add(_);let E=new pt({color:16767352,transparent:!0,opacity:.85,blending:Lt,depthWrite:!1}),T=new A(new Mt(.72,.018,6,40),E);T.rotation.x=Math.PI/2.4,d.add(T);let b=new A(new Mt(.64,.012,6,40),new pt({color:10475775,transparent:!0,opacity:.7,blending:Lt,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,d.add(b),this.anim.push(y=>{_.rotation.y=y*.35,T.rotation.z=y*.5,b.rotation.z=-y*.4,a.position.y=.45+Math.sin(y*1.1)*.02})}{let o=new ke;o.position.set(Di(322),0,Ni(2196)),o.scale.setScalar(1.45),o.rotation.y=-1,this.scene.add(o),this.kronos=o;let a=new ne({color:2038306,roughness:.35,metalness:.3}),c=new ne({color:5914404,roughness:.45,metalness:.8});r(o,new ne({color:2893356,roughness:.95,flatShading:!0}),.8);let l=new ke;l.position.y=.45,o.add(l);for(let b of[-1,1]){let y=new A(new dn(.13,.75,3,8),c);y.position.set(b*.17,.5,0),l.add(y)}let h=new A(new de(.28,.42,.9,10),a);h.position.y=.75,l.add(h);let f=new A(new de(.36,.27,.75,10),c);f.position.y=1.45,l.add(f);let u=new A(new Ee(.34,10,8),c);u.scale.set(1.25,.6,.8),u.position.y=1.75,l.add(u);let p=new A(new Ee(.18,10,8),c);p.position.set(0,2.05,.03),l.add(p);let m=new A(new _t(.13,.38,7),a);m.position.set(0,1.84,.14),m.rotation.x=Math.PI,l.add(m);let x=new A(new de(.17,.18,.1,8),s);x.position.y=2.22,l.add(x);for(let b=0;b<6;b++){let y=b/6*Math.PI*2,v=new A(new _t(.035,.16,4),s);v.position.set(Math.cos(y)*.16,2.33,Math.sin(y)*.16),l.add(v)}let g=new A(new dn(.1,.6,3,8),c);g.position.set(.46,1.45,.12),g.rotation.x=-.5,l.add(g);let d=new A(new dn(.1,.6,3,8),c);d.position.set(-.44,1.4,.1),d.rotation.x=-.35,l.add(d);let M=new A(new de(.035,.04,3,6),new ne({color:3811868,roughness:.8}));M.position.set(.5,1.55,.38),M.rotation.z=-.08,l.add(M);let _=new Yi(new k(.5,3,.38),new k(-.2,3.35,.38),new k(-.95,2.75,.38)),E=new A(new jn(_,14,.055,5,!1),new ne({color:13225170,roughness:.22,metalness:.95}));E.scale.z=.35,l.add(E);let T=new pt({color:16734778});for(let b of[-1,1]){let y=new A(new Ee(.025,5,4),T);y.position.set(b*.06,2.07,.19),l.add(y)}this.anim.push(b=>{l.rotation.z=Math.sin(b*.8)*.025,l.scale.y=1+Math.sin(b*1.3)*.012,M.rotation.x=Math.sin(b*.8)*.03})}{let o=new ke;o.position.set(Di(320),0,Ni(880)),o.scale.setScalar(1.45),o.rotation.y=-1.1,this.scene.add(o),this.hyperion=o;let a=KE();this.lavaMat=new ne({map:a,color:11575448,emissive:16734740,emissiveMap:a,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let c=this.lavaMat;r(o,c,.85);let l=new ke;l.position.y=.4,o.add(l);for(let m of[-1,1]){let x=new A(new de(.16,.2,.9,7),c);x.position.set(m*.2,.45,0),l.add(x)}let h=new A(new de(.42,.3,.95,7),c);h.position.y=1.35,l.add(h);for(let m of[-1,1]){let x=new A(new de(.12,.15,.95,6),c);x.position.set(m*.55,1.35,.05),x.rotation.z=m*.55,l.add(x);let g=new A(new Zn(.16,0),c);g.position.set(m*.8,.95,.1),l.add(g)}let f=new A(new Zn(.22,0),c);f.position.y=2.05,l.add(f);let u=new pt({color:16757306});for(let m=0;m<7;m++){let x=-Math.PI*.1+m/6*Math.PI*1.2,g=new A(new _t(.035,.28,4),u);g.position.set(Math.cos(x)*.26,2.1+Math.sin(x)*.26,-.02),g.rotation.z=x-Math.PI/2,l.add(g)}let p=new pt({color:16769162});for(let m of[-1,1]){let x=new A(new Ee(.03,5,4),p);x.position.set(m*.07,2.07,.2),l.add(x)}this.anim.push(m=>{l.position.y=.4+Math.sin(m*.7)*.05,l.rotation.x=Math.sin(m*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(m*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new pn;spartanPart=new Ut;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new ne({color:12158268,roughness:.34,metalness:.9}),t=new ne({color:10688027,roughness:.8,side:Ft}),n=new ne({color:9071173,roughness:.55,metalness:.35}),s=Ji(64,64,(d,M,_)=>{d.fillStyle="#b9853c",d.fillRect(0,0,M,_);let E=d.createRadialGradient(M/2,_/2,2,M/2,_/2,M/2);E.addColorStop(0,"#e2b25a"),E.addColorStop(1,"#8a5e24"),d.fillStyle=E,d.beginPath(),d.arc(M/2,_/2,M/2-2,0,Math.PI*2),d.fill(),d.strokeStyle="#7a1418",d.lineWidth=6,d.lineCap="round",d.beginPath(),d.moveTo(M*.5,_*.22),d.lineTo(M*.28,_*.78),d.stroke(),d.beginPath(),d.moveTo(M*.5,_*.22),d.lineTo(M*.72,_*.78),d.stroke()},!1);this.spartanShieldMat=new ne({map:s,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(d,M,_,E,T=0,b=0,y=0)=>{let v=d.index?d.toNonIndexed():d,I=new Ut().compose(new k(M,_,E),new On().setFromEuler(new qn(T,b,y)),new k(1,1,1));return v.applyMatrix4(I),v},o=ti([r(new de(.045,.04,.36,5),-.06,.18,0),r(new de(.045,.04,.36,5),.06,.18,0),r(new de(.13,.1,.32,6),0,.62,0),r(new Ee(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new de(.084,.078,.1,7,1,!0),0,.8,0)],!1),a=ti([r(new de(.1,.14,.16,6),0,.4,0),r(new Vt(.26,.62),0,.46,-.12,.08,0,0),r(new De(.04,.07,.22),0,.98,-.01),r(new Mt(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),c=ti([r(new de(.21,.21,.03,10),0,0,0)],!1),l=ti([r(new de(.012,.012,1.25,4),0,.35,0),r(new _t(.028,.12,4),0,1.03,0)],!1),h=[o,a,c,l],f=[e,t,this.spartanShieldMat,n],u=["bronze","crimson","shield","spear"];for(let d=0;d<4;d++){let M=new lr(h[d],f[d],300);M.name="spartan300-"+u[d],M.frustumCulled=!0,M.castShadow=!1,M.receiveShadow=!1,M.instanceMatrix.setUsage(jl),this.scene.add(M),this.spartanMeshes.push(M)}for(let d=0;d<4;d++)this.spartanLocal.push([]);for(let d of[-1,1])for(let M=0;M<4;M++){let _=new pn;M===2&&(_.position.set(0,.55,.2),_.rotation.set(Math.PI/2,0,0)),M===3&&(_.position.set(d<0?.14:-.14,.55,.02),_.rotation.set(-.12,0,d<0?-.42:.42)),_.updateMatrix(),this.spartanLocal[M].push(_.matrix.clone())}let p=5,m=30,x=1500,g=1904;for(let d of[-1,1])for(let M=0;M<p;M++)for(let _=0;_<m;_++){let E=d<0?27+M*11:367-M*11,T=x+(_+M%2*.5)*((g-x)/m);this.spartanRoot.push({x:E,y:T,side:d,rank:M,phase:_*.37+M*.9+(d>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let d of this.spartanMeshes)d.computeBoundingSphere(),d.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(d=>({name:d.name,count:d.count})),left:this.spartanRoot.filter(d=>d.side<0).length,right:this.spartanRoot.filter(d=>d.side>0).length}}arrowMesh;arrows=[];arrowDummy=new pn;arrowDir=new k;arrowUp=new k(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new pn;spearObj=new pn;buildArrows(){let t=new de(.045,.045,1.15,5).toNonIndexed(),n=new _t(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let s=new Vt(.16,.28).toNonIndexed();s.translate(0,-.46,0);let r=s.clone();r.rotateY(Math.PI/2);let o=ti([t,n,s,r],!1),a=o.getAttribute("position"),c=new Float32Array(a.count*3),l=new Ze(3810838),h=new Ze(16761434),f=new Ze(12852772),u=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let x=0;x<a.count;x++){let g=x<u?l:x<u+p?h:f;c[x*3]=g.r,c[x*3+1]=g.g,c[x*3+2]=g.b}o.setAttribute("color",new yn(c,3));let m=new ne({vertexColors:!0,roughness:.6,side:Ft,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new lr(o,m,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(jl),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let x=0;x<32;x++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(x,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let s=this.arrows[n];if(s.active)continue;let r=t%2===0,o=t*37%11/10-.5,a=e-40+o*150+(r?0:25);s.active=!0,s.t=-t*.045,s.dur=.95+t%3*.08,s.x0=r?40:354,s.x1=r?350:44,s.y0=a,s.z0=1.3,s.z1=.35,s.h=3.4+t%4*.35,s.y1=a-70-o*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let s=0;s<this.arrows.length;s++){let r=this.arrows[s];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let o=r.t/r.dur;if(o>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let a=r.y1,c=u=>Di(r.x0+(r.x1-r.x0)*u),l=u=>Ni(r.y0+(a-r.y0)*u),h=u=>r.z0+(r.z1-r.z0)*u+r.h*4*u*(1-u),f=Math.min(1,o+.02);this.arrowDir.set(c(f)-c(o),h(f)-h(o),l(f)-l(o)).normalize(),t.position.set(c(o),h(o),l(o)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,s=1/60){let r=this.spartanDummy,o=1.55,a=0,c=1700;for(let x of t)x.dead||x.y>1500&&x.y<1930&&(x.x<110||x.x>284)&&(a=1,c=x.y);this.shellTimer+=s;let l=this.shellTimer%11<3.2?1:0,h=Math.max(a,l,n>.05?1:0),f=this.shellAmt;this.shellAmt+=(h-this.shellAmt)*Math.min(1,s*5),this.arrowVolleyCd-=s,h>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(a?c:1700),this.arrowVolleyCd=1.35);let u=this.shellAmt,p=this.shieldObj,m=this.spearObj;for(let x=0;x<this.spartanRoot.length;x++){let g=this.spartanRoot[x],d=0;for(let F of t){if(F.dead||!(g.side<0?F.x<120:F.x>274))continue;let Z=g.y-F.y,H=Math.exp(-(Z*Z)/9800);H>d&&(d=H)}d*=.55+.45*a;let M=Math.sin(e*1.8+g.phase*.15),_=g.side<0?1:-1,E=d*(1-g.rank*.12),T=g.rank===4,b=T?u*.22:u*.05;r.position.set(Di(g.x+_*E*7),M*.012+E*.05,Ni(g.y-E*9)),r.rotation.set(-E*.32,g.side<0?Math.PI/2:-Math.PI/2,_*M*.02),r.scale.set(o,o*(1+M*.015)*(1-b),o),r.updateMatrix();let y=g.side<0?0:1;for(let F=0;F<2;F++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[F][y]),this.spartanMeshes[F].setMatrixAt(x,this.spartanPart);T?(p.position.set(0,.55-u*.04,.2+u*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+u*.12)):(p.position.set(0,.55+u*.62,.2-u*.18),p.rotation.set(Math.PI/2-u*(Math.PI/2),0,0),p.scale.setScalar(1+u*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(x,this.spartanPart);let v=e*11-g.y*.02+g.rank*.6,I=Math.max(u,d)*Math.max(0,Math.sin(v)),S=I*I,G=g.side<0?.14:-.14;m.position.set(G,.55+S*.02,.02+S*.42),m.rotation.set(-.12-(1-u)*0+u*1.25-S*.1,0,(F=>F<0?-.42*(1-u):.42*(1-u))(g.side)),m.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,m.matrix),this.spartanMeshes[3].setMatrixAt(x,this.spartanPart)}for(let x of this.spartanMeshes)x.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(a*.25,n,u*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(s)}update(e,t,n=0){let s=e.time;for(let o of this.anim)o(s,t);for(let o of this.mist){let a=(s*.35+o.phase)%1;o.mesh.position.set(o.base.x+Math.sin(s*.9+o.phase*6)*o.drift,o.base.y+a*o.rise,o.base.z);let c=o.size*(.6+a*.8);o.mesh.scale.set(c,c,1),o.mesh.quaternion.copy(this.camera.quaternion);let l=Math.sin(a*Math.PI);o.mat.opacity=l*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let o of e.balls)o.dead||Math.abs(o.y-this.fountainPos.y)<90&&o.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(s,e.balls,n,t)}};var ip=.05,Hr=i=>(i-420*.5)*ip,ou=i=>(i-2500*.5)*ip;function eM(i){let e=i.toLowerCase();return e.includes("shade")?"shade":e.includes("cerberus")||e.includes("hound")?"hound":e.includes("serpent")||e.includes("hydra")?"serpent":e.includes("cyclops")?"cyclops":e.includes("harpy")?"harpy":e.includes("bull")||e.includes("minotaur")||e.includes("talos")?"bull":e.includes("gorgon")||e.includes("medusa")?"gorgon":e.includes("titan")?"brute":"guardian"}var tM=[8084735,3127039,16730666,16769658,16758579,13162751,16742938,10473727,14191871,16773536],np=6,dc=class{scene;root=new ke;slots=[];flashMat;gSphere=new Ee(1,14,10);gSphereLo=new Ee(1,10,8);gCone=new _t(1,1,8);gCyl=new de(1,1,1,10);gBox=new De(1,1,1);gRing=new Ai(.78,1,28);gate=new ke;gateBarrier;gateBarrierMat;gateGoldMat;gateShards=[];gateWasOpen=!1;gateOpenAnim=0;heroAura;heroAuraMat;heroRing;heroRingMat;heroMat;tail=[];tailMats=[];hist=[];onEnemyDeath=null;onGateShatter=null;constructor(e){this.scene=e,this.scene.add(this.root),this.root.visible=!1,this.flashMat=new pt({color:16777215,toneMapped:!1});for(let t=0;t<np;t++)this.slots.push(this.buildMonster());this.buildGate(),this.buildHero()}mkPart(e,t,n,s,r,o,a,c,l,h,f=0,u=0,p=0){let m=new A(t,n);return m.position.set(r,o,a),m.scale.set(c,l,h),m.rotation.set(f,u,p),m.castShadow=!1,m.receiveShadow=!1,e.add(m),s.push({mesh:m,base:n}),m}buildMonster(){let e=new ke;e.visible=!1,this.root.add(e);let t=[],n=new ne({color:6975632,roughness:.5,metalness:.2,emissive:new Ze(2236996),emissiveIntensity:.45}),s=new ne({color:14201434,roughness:.35,metalness:.7,emissive:new Ze(5913096),emissiveIntensity:.5}),r=new pt({color:16726843,toneMapped:!1}),o=new ne({color:10475775,roughness:.4,metalness:0,emissive:new Ze(5224703),emissiveIntensity:1.8,transparent:!0,opacity:.86,depthWrite:!1}),a=this.mkPart.bind(this),c=new pt({color:16731498,transparent:!0,opacity:.7,blending:Lt,depthWrite:!1,toneMapped:!1,side:Ft}),l=new A(this.gRing,c);l.rotation.x=-Math.PI/2,l.position.y=.06,e.add(l);let h=new ke;a(h,this.gCone,o,t,0,.75,0,.62,1.5,.62),a(h,this.gSphere,o,t,0,1.45,0,.46,.5,.46),a(h,this.gSphereLo,r,t,-.16,1.5,.38,.08,.1,.06),a(h,this.gSphereLo,r,t,.16,1.5,.38,.08,.1,.06),a(h,this.gCone,o,t,-.5,.95,0,.16,.7,.16,0,0,.9),a(h,this.gCone,o,t,.5,.95,0,.16,.7,.16,0,0,-.9),e.add(h);let f=new ke;a(f,this.gSphere,n,t,0,.72,-.1,.55,.46,.85);for(let[F,B]of[[-.32,.42],[.32,.42],[-.32,-.6],[.32,-.6]])a(f,this.gCyl,n,t,F,.3,B,.12,.6,.12);a(f,this.gCone,n,t,0,1,-.95,.1,.8,.1,-.9,0,0);let u=(F,B,Z,H,z)=>{a(F,this.gSphere,n,t,B,Z,H,.34*z,.32*z,.36*z),a(F,this.gBox,n,t,B,Z-.08*z,H+.36*z,.34*z,.2*z,.42*z),a(F,this.gCone,s,t,B-.2*z,Z+.32*z,H-.05*z,.1*z,.34*z,.08*z),a(F,this.gCone,s,t,B+.2*z,Z+.32*z,H-.05*z,.1*z,.34*z,.08*z),a(F,this.gSphereLo,r,t,B-.14*z,Z+.06*z,H+.3*z,.06*z,.06*z,.05*z),a(F,this.gSphereLo,r,t,B+.14*z,Z+.06*z,H+.3*z,.06*z,.06*z,.05*z)},p=new ke;u(p,0,1.05,.72,1),f.add(p);let m=new ke;u(m,0,1.2,.72,1),u(m,-.52,1.02,.6,.85),u(m,.52,1.02,.6,.85),f.add(m),e.add(f);let x=new ke,g=new A(new Mt(.62,.2,8,20),n);g.rotation.x=Math.PI/2,g.position.y=.22,x.add(g),t.push({mesh:g,base:n});let d=new A(new Mt(.4,.17,8,18),n);d.rotation.x=Math.PI/2,d.position.y=.52,x.add(d),t.push({mesh:d,base:n});let M=[],_=(F,B)=>{let Z=new ke;a(Z,this.gCyl,n,t,F*.5,1.05,.05,.15,1.1,.15,.1,0,-B),a(Z,this.gSphere,n,t,F,1.62,.18,.26,.22,.4),a(Z,this.gCone,s,t,F,1.86,.02,.12,.3,.12,-.3,0,0),a(Z,this.gSphereLo,r,t,F-.12,1.68,.46,.06,.06,.05),a(Z,this.gSphereLo,r,t,F+.12,1.68,.46,.06,.06,.05),x.add(Z),M.push(Z)};_(0,0),_(-.62,.45),_(.62,-.45),_(-1.05,.8),_(1.05,-.8),e.add(x);let E=F=>{let B=new ke;return a(B,this.gCyl,n,t,-.26*F,.38,0,.17*F,.76,.17*F),a(B,this.gCyl,n,t,.26*F,.38,0,.17*F,.76,.17*F),a(B,this.gCyl,n,t,0,1.12,0,.5*F,.85,.36*F),a(B,this.gSphere,n,t,-.62*F,1.42,0,.24*F,.24*F,.24*F),a(B,this.gSphere,n,t,.62*F,1.42,0,.24*F,.24*F,.24*F),a(B,this.gCyl,n,t,-.66*F,1,.12,.15*F,.7,.15*F,.3,0,.15),a(B,this.gCyl,n,t,.66*F,1,.12,.15*F,.7,.15*F,.3,0,-.15),e.add(B),B},T=E(1.15);a(T,this.gSphere,n,t,0,1.82,.02,.36,.36,.34),a(T,this.gSphereLo,r,t,0,1.86,.32,.13,.13,.06),a(T,this.gCyl,s,t,.95,1,.2,.12,1.7,.12,.2,0,0);let b=E(1.3);a(b,this.gSphere,n,t,0,1.95,.02,.36,.38,.34),a(b,this.gSphereLo,r,t,-.13,1.98,.32,.06,.06,.05),a(b,this.gSphereLo,r,t,.13,1.98,.32,.06,.06,.05),a(b,this.gBox,s,t,0,1.5,.42,.9,.18,.08);let y=E(1);a(y,this.gSphere,n,t,0,1.78,.02,.3,.32,.3),a(y,this.gSphere,s,t,0,1.86,0,.33,.3,.33),a(y,this.gBox,s,t,0,2.12,0,.08,.26,.5),a(y,this.gSphereLo,r,t,-.1,1.78,.29,.05,.05,.04),a(y,this.gSphereLo,r,t,.1,1.78,.29,.05,.05,.04);let v=new A(new de(.42,.42,.08,16),s);v.rotation.x=Math.PI/2,v.position.set(-.78,1,.42),y.add(v),t.push({mesh:v,base:s}),a(y,this.gCyl,s,t,.8,1.25,.3,.05,1.9,.05,.1,0,0);let I=E(.85);a(I,this.gSphere,n,t,0,1.7,.02,.3,.32,.3),a(I,this.gSphereLo,r,t,-.1,1.72,.28,.06,.06,.05),a(I,this.gSphereLo,r,t,.1,1.72,.28,.06,.06,.05);for(let F=0;F<6;F++){let B=F/6*Math.PI*2;a(I,this.gCone,s,t,Math.cos(B)*.3,1.95,Math.sin(B)*.3-.05,.07,.42,.07,Math.sin(B)*.6,0,-Math.cos(B)*.6)}let S=new ke;a(S,this.gSphere,n,t,0,.95,-.15,.6,.55,.95);for(let[F,B]of[[-.36,.45],[.36,.45],[-.36,-.7],[.36,-.7]])a(S,this.gCyl,n,t,F,.36,B,.15,.72,.15);a(S,this.gSphere,n,t,0,1.25,.78,.36,.36,.42),a(S,this.gBox,n,t,0,1.08,1.12,.36,.26,.36),a(S,this.gCone,s,t,-.42,1.5,.72,.09,.6,.09,0,0,1),a(S,this.gCone,s,t,.42,1.5,.72,.09,.6,.09,0,0,-1),a(S,this.gSphereLo,r,t,-.18,1.32,1.1,.06,.06,.05),a(S,this.gSphereLo,r,t,.18,1.32,1.1,.06,.06,.05),e.add(S);let G=new ke;return a(G,this.gCone,n,t,0,.8,0,.36,1.3,.36),a(G,this.gSphere,n,t,0,1.55,.05,.26,.28,.26),a(G,this.gSphereLo,r,t,-.09,1.58,.27,.05,.05,.04),a(G,this.gSphereLo,r,t,.09,1.58,.27,.05,.05,.04),a(G,this.gCone,s,t,0,1.5,.32,.06,.26,.06,Math.PI/2,0,0),a(G,this.gBox,n,t,-.75,1.35,-.1,1.1,.06,.5,0,0,.45),a(G,this.gBox,n,t,.75,1.35,-.1,1.1,.06,.5,0,0,-.45),e.add(G),{group:e,parts:t,shade:h,hound:f,serpent:x,cyclops:T,harpy:G,bull:S,gorgon:I,brute:b,guardian:y,heads3:m,heads1:p,serpentHeads:M,ring:l,ringMat:c,bodyMat:n,accentMat:s,eyeMat:r,shadeMat:o,lastId:-1,wasAlive:!1}}buildGate(){this.root.add(this.gate),this.gateGoldMat=new ne({color:15777866,roughness:.25,metalness:.85,emissive:new Ze(9067016),emissiveIntensity:.7});let e=new ne({color:9069600,roughness:.4,metalness:.7}),t=Hr(24),n=Hr(370);for(let l of[t,n]){let h=new A(this.gBox,e);h.scale.set(1.3,.5,1.3),h.position.set(l,.25,0),this.gate.add(h);let f=new A(this.gCyl,this.gateGoldMat);f.scale.set(.62,4.2,.62),f.position.set(l,2.4,0),this.gate.add(f);let u=new A(this.gBox,this.gateGoldMat);u.scale.set(1.2,.35,1.2),u.position.set(l,4.65,0),this.gate.add(u);let p=new A(this.gSphereLo,new pt({color:16773296,toneMapped:!1}));p.scale.setScalar(.36),p.position.set(l,5.1,0),this.gate.add(p)}let s=new A(this.gBox,this.gateGoldMat);s.scale.set(n-t+1.3,.55,.8),s.position.set((t+n)*.5,4.75,0),this.gate.add(s);let r=new A(this.gCone,this.gateGoldMat);r.scale.set(1.6,.9,.5),r.position.set((t+n)*.5,5.45,0),this.gate.add(r),this.gateBarrierMat=new pt({color:16764757,transparent:!0,opacity:.42,blending:Lt,depthWrite:!1,side:Ft,toneMapped:!1}),this.gateBarrier=new A(new Vt(n-t,4.2,1,1),this.gateBarrierMat),this.gateBarrier.position.set((t+n)*.5,2.3,0),this.gate.add(this.gateBarrier);let o=new pt({color:16774080,transparent:!0,opacity:.75,blending:Lt,depthWrite:!1,toneMapped:!1}),a=new ke;for(let l=1;l<12;l++){let h=new A(this.gBox,o);h.scale.set(.07,4.2,.07),h.position.set(t+(n-t)*l/12,2.3,.02),a.add(h)}this.gateBarrier.add(a.children.length?new ke:new ke);for(let l of[...a.children])this.gateBarrier.add(l);this.gateBarrier.userData.bars=o;let c=new pt({color:16767082,transparent:!0,opacity:.9,toneMapped:!1});for(let l=0;l<14;l++){let h=new A(this.gBox,c.clone());h.scale.set(.5,.35,.12),h.visible=!1,this.gate.add(h),this.gateShards.push({mesh:h,vx:0,vy:0,vz:0,rx:0})}this.gate.visible=!1}buildHero(){this.heroMat=new ne({color:16765527,roughness:.25,metalness:.2,emissive:new Ze(16756768),emissiveIntensity:1.35}),this.heroAuraMat=new pt({color:7333631,transparent:!0,opacity:.32,blending:Lt,depthWrite:!1,toneMapped:!1}),this.heroAura=new A(this.gSphereLo,this.heroAuraMat),this.heroAura.visible=!1,this.scene.add(this.heroAura),this.heroRingMat=new pt({color:16769162,transparent:!0,opacity:.85,blending:Lt,depthWrite:!1,toneMapped:!1,side:Ft}),this.heroRing=new A(new Mt(.78,.07,6,28),this.heroRingMat),this.heroRing.rotation.x=Math.PI/2,this.heroRing.visible=!1,this.scene.add(this.heroRing);for(let e=0;e<7;e++){let t=new pt({color:e<3?16765802:7333631,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),n=new A(this.gSphereLo,t);n.visible=!1,this.scene.add(n),this.tail.push(n),this.tailMats.push(t)}}heroMaterial(){return this.heroMat}hideHero(){this.heroAura.visible=!1,this.heroRing.visible=!1;for(let e of this.tail)e.visible=!1;this.hist.length=0}update(e,t,n,s){let r=!!e&&e.active;if(this.root.visible=r,!r||!e){this.hideHero();for(let a of this.slots)a.lastId=-1,a.wasAlive=!1;this.gateWasOpen=!1;return}for(let a=0;a<np;a++){let c=this.slots[a],l=e.enemies[a];if(!l){c.group.visible=!1,c.lastId=-1,c.wasAlive=!1;continue}c.lastId!==l.id&&(c.lastId=l.id,c.wasAlive=l.alive),c.wasAlive&&!l.alive&&this.onEnemyDeath&&this.onEnemyDeath(l.x,l.y,l.boss),c.wasAlive=l.alive;let h=!l.alive&&l.deathT>0;if(!l.alive&&!h){c.group.visible=!1;continue}c.group.visible=!0;let f=eM(l.name);if(c.shade.visible=f==="shade",c.hound.visible=f==="hound",c.serpent.visible=f==="serpent",c.cyclops.visible=f==="cyclops",c.harpy.visible=f==="harpy",c.bull.visible=f==="bull",c.gorgon.visible=f==="gorgon",c.brute.visible=f==="brute",c.guardian.visible=f==="guardian",f==="hound"){let E=l.name.toLowerCase().includes("cerberus");c.heads3.visible=E,c.heads1.visible=!E}if(f==="serpent"){let E=l.name.toLowerCase().includes("hydra");c.serpentHeads.forEach((T,b)=>{T.visible=b===0||E||l.boss&&b<3})}let u=tM[Math.max(0,Math.min(9,e.floor-1))];f==="shade"?c.bodyMat.color.setHex(2766160):(c.bodyMat.color.setHex(l.boss?9067128:7107478),c.bodyMat.emissive.setHex(u).multiplyScalar(l.boss?.55:.38)),c.shadeMat.emissive.setHex(u).lerp(new Ze(6737151),.5);let p=l.onBumper?.95:0,m=Math.sin(l.bob)*(f==="shade"||f==="harpy"?.22:.07),x=f==="shade"?.35:f==="harpy"?.45:0,g=l.boss?2:1.5,d=0,M=l.flash;if(h){let E=l.deathT/.7;g*=.35+.65*E,d=(1-E)*1.6,c.group.rotation.y=(1-E)*5,M=Math.max(M,E>.6?1:0)}else c.group.rotation.y=Math.sin(t*.8+l.id)*.18;c.group.position.set(Hr(l.x),p+x+m+d,ou(l.y)),c.group.scale.setScalar(g),c.group.scale.y=g*(1+Math.sin(l.bob*.9)*.035);let _=M>.05;for(let E of c.parts)E.mesh.material=_?this.flashMat:E.base;c.ringMat.color.setHex(l.boss?16726876:u),c.ringMat.opacity=h?.7*(l.deathT/.7):.55+.25*Math.sin(l.bob)+M*.4,c.ring.scale.setScalar(l.onBumper?1.25:1.05),c.ring.position.y=.06-p/Math.max(.01,g)+(l.onBumper?.02:0)}if(this.gate.visible=!0,this.gate.position.set(0,0,ou(e.gateY)),!this.gateWasOpen&&e.gateOpen&&this.onGateShatter&&this.onGateShatter(e.gateY),this.gateWasOpen&&!e.gateOpen){this.gateOpenAnim=0;for(let a of this.gateShards)a.mesh.visible=!1}e.gateOpen||(this.gateOpenAnim=0),this.gateWasOpen=e.gateOpen;let o=.5+.5*Math.sin(t*5);if(this.gateGoldMat.emissiveIntensity=e.gateOpen?1.4+o*.4:.6+o*.3,!e.gateOpen)this.gateBarrier.visible=!0,this.gateBarrier.scale.set(1,1,1),this.gateBarrier.position.y=2.3,this.gateBarrierMat.opacity=.32+o*.18,this.gateBarrierMat.color.setHex(16764757);else{this.gateOpenAnim=Math.min(1,this.gateOpenAnim+n*1.6);let a=this.gateOpenAnim;if(this.gateBarrier.scale.set(1,Math.max(.001,1-a),1),this.gateBarrier.position.y=2.3*(1-a),this.gateBarrierMat.opacity=.5*(1-a),this.gateBarrier.visible=a<1,a<1){let c=Hr(24),l=Hr(370);this.gateShards.forEach((h,f)=>{!h.mesh.visible&&a<.08&&(h.mesh.visible=!0,h.mesh.position.set(c+(l-c)*(f+.5)/14,.6+f%4*1,0),h.vx=(Math.random()-.5)*5,h.vy=2+Math.random()*4,h.vz=(Math.random()-.5)*4,h.rx=(Math.random()-.5)*10),h.mesh.visible&&(h.vy-=14*n,h.mesh.position.x+=h.vx*n,h.mesh.position.y+=h.vy*n,h.mesh.position.z+=h.vz*n,h.mesh.rotation.x+=h.rx*n,h.mesh.rotation.z+=h.rx*.7*n,h.mesh.material.opacity=.9*(1-a),h.mesh.position.y<.05&&(h.mesh.visible=!1))})}else for(let c of this.gateShards)c.mesh.visible=!1}if(s&&s.visible){let a=Hr(s.x),c=ou(s.y),l=s.liftY,h=Math.hypot(s.vx,s.vy),f=e.dashReady,u=e.fury,m=.5+.5*Math.sin(t*(u?11:f?7:3));this.heroMat.emissive.setHex(u?16730650:16754726),this.heroMat.emissiveIntensity=.85+m*(u?1.1:f?.8:.3),this.heroAura.visible=!1,this.heroAura.position.set(a,l,c),this.heroAura.scale.setScalar(.78+m*(f||u?.22:.1)),this.heroAuraMat.color.setHex(u?16742970:f?9433343:7330047),this.heroAuraMat.opacity=.25+m*(f||u?.3:.12),this.heroRing.visible=!0,this.heroRing.position.set(a,l,c),this.heroRing.rotation.z=t*(f?3.2:1.4),this.heroRing.scale.setScalar(1+m*.08),this.heroRingMat.color.setHex(u?16738858:16769162),this.heroRingMat.opacity=.6+m*.35;let x=this.hist[0];(!x||Math.hypot(x.x-a,x.z-c)>.08)&&this.hist.unshift({x:a,y:l,z:c}),this.hist.length>40&&(this.hist.length=40);let g=h>60;for(let d=0;d<this.tail.length;d++){let M=this.hist[Math.min(this.hist.length-1,(d+1)*3)],_=this.tail[d];if(!M||!g||this.hist.length<3){_.visible=!1;continue}_.visible=!0,_.position.set(M.x,M.y,M.z);let E=1-d/this.tail.length;_.scale.setScalar(.42*E+.06),this.tailMats[d].opacity=.55*E*Math.min(1,h/400)}}else this.hideHero()}};var fc=.05,nM=i=>(i-420*.5)*fc,iM=i=>(i-2500*.5)*fc;function sM(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var pc=class{root=new ke;body=new ke;figure=new ke;cape;capePivot=new ke;crest;spearArm=new ke;ring;ringMat;aura;auraMat;trail=[];trailMats=[];heading=Math.PI;slashT=0;lastSlash=0;dashAmt=0;bob=0;hist=[];constructor(e){let t=new ne({color:13867580,roughness:.28,metalness:.9,emissive:5911560,emissiveIntensity:.55}),n=new ne({color:16766054,roughness:.22,metalness:.95,emissive:9067024,emissiveIntensity:.6}),s=new ne({color:12850719,roughness:.75,emissive:4850952,emissiveIntensity:.6,side:Ft}),r=new ne({color:14262384,roughness:.6,emissive:3809296,emissiveIntensity:.35}),o=new ne({color:2759184,roughness:.8}),a=new ne({color:10121280,roughness:.5,metalness:.3}),c=new ne({color:15922943,roughness:.15,metalness:1,emissive:8952251,emissiveIntensity:.5}),l=(d,M,_,E,T,b,y=1,v=1,I=1,S=0,G=0,F=0)=>{let B=new A(M,_);return B.position.set(E,T,b),B.scale.set(y,v,I),B.rotation.set(S,G,F),d.add(B),B},h=this.figure;for(let d of[-1,1])l(h,new de(.075,.06,.46,7),r,d*.1,.25,0),l(h,new de(.085,.062,.3,7),t,d*.1,.2,.005),l(h,new De(.12,.05,.2),o,d*.1,.025,.03);l(h,new de(.2,.25,.2,9),s,0,.5,0),l(h,new de(.2,.17,.4,9),t,0,.78,0,1,1,.72),l(h,new Ee(.1,8,6),t,-.085,.86,.1,1,.8,.5),l(h,new Ee(.1,8,6),t,.085,.86,.1,1,.8,.5),l(h,new Mt(.17,.025,5,12),n,0,.6,0,1,1,.75,Math.PI/2),l(h,new Ee(.09,8,6),n,-.22,.95,0),l(h,new Ee(.09,8,6),n,.22,.95,0),l(h,new de(.06,.07,.08,6),r,0,1.02,0),l(h,new Ee(.125,10,8),r,0,1.13,0),l(h,new Ee(.16,12,9,0,Math.PI*2,0,Math.PI*.62),n,0,1.14,-.005,1,1.05,1.05),l(h,new de(.165,.185,.12,12,1,!0),n,0,1.08,-.01),l(h,new De(.035,.17,.04),n,0,1.1,.15);for(let d of[-1,1])l(h,new De(.05,.14,.1),n,d*.12,1.08,.09,1,1,1,0,d*.4,0);let f=new wi;f.moveTo(-.2,0),f.quadraticCurveTo(-.24,.2,-.1,.27),f.quadraticCurveTo(.08,.32,.2,.2),f.quadraticCurveTo(.27,.1,.22,-.02),f.lineTo(-.2,0);let u=new Ri(f,{depth:.055,bevelEnabled:!1,curveSegments:6});u.rotateY(Math.PI/2),u.translate(.027,0,0),this.crest=new A(u,s),this.crest.position.set(0,1.27,0),h.add(this.crest),l(h,new De(.07,.05,.42),n,0,1.28,0),l(h,new de(.055,.05,.34,6),r,-.27,.8,.06,1,1,1,.3,0,.35);let p=l(h,new de(.25,.25,.035,18),t,-.36,.74,.17,1,1,1,Math.PI/2,0,0);l(h,new Mt(.24,.022,5,18),n,-.36,.74,.19),l(h,new Ee(.06,8,6),n,-.36,.74,.2,1,1,.6),l(h,new De(.025,.16,.01),s,-.385,.75,.192,1,1,1,0,0,-.35),l(h,new De(.025,.16,.01),s,-.335,.75,.192,1,1,1,0,0,.35),this.spearArm.position.set(.25,.92,0),h.add(this.spearArm),l(this.spearArm,new de(.055,.05,.34,6),r,.02,-.1,.1,1,1,1,-.9,0,-.2),l(this.spearArm,new de(.016,.016,1.35,5),a,.06,-.12,.2,1,1,1,Math.PI/2,0,0),l(this.spearArm,new _t(.045,.18,5),c,.06,-.12,.95,1,1,1,Math.PI/2,0,0),this.capePivot.position.set(0,.98,-.12),h.add(this.capePivot);let m=new Vt(.42,.78,3,5);m.translate(0,-.39,0),this.cape=new A(m,s),this.cape.rotation.x=.25,this.capePivot.add(this.cape),l(h,new Ee(.04,6,5),n,-.17,.98,-.1),l(h,new Ee(.04,6,5),n,.17,.98,-.1),this.body.add(h),this.root.add(this.body),this.body.scale.setScalar(1.3);let x=9.5*fc;this.ringMat=new pt({color:16769162,transparent:!0,opacity:.9,blending:Lt,depthWrite:!1,toneMapped:!1,side:Ft}),this.ring=new A(new Ai(x*1.25,x*1.6,32),this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.035,this.root.add(this.ring),this.auraMat=new pt({color:16761418,transparent:!0,opacity:.28,blending:Lt,depthWrite:!1,toneMapped:!1,side:Ft}),this.aura=new A(new wn(x*1.25,28),this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.03,this.root.add(this.aura);let g=new Ee(1,8,6);for(let d=0;d<6;d++){let M=new pt({color:d<3?16773280:16761402,transparent:!0,opacity:0,blending:Lt,depthWrite:!1,toneMapped:!1}),_=new A(g,M);_.visible=!1,e.add(_),this.trail.push(_),this.trailMats.push(M)}this.root.visible=!1,e.add(this.root)}hide(){this.root.visible=!1;for(let e of this.trail)e.visible=!1}update(e,t,n){if(!e||!e.visible){this.hide();return}this.root.visible=!0;let s=nM(e.x),r=iM(e.y),o=Math.max(0,e.liftY-9.5*fc);this.root.position.set(s,o,r);let a=Math.hypot(e.vx,e.vy);if(a>40){let x=Math.atan2(e.vx,e.vy);this.heading+=sM(x,this.heading)*Math.min(1,n*9)}this.figure.rotation.y=this.heading,e.slashSeq!==this.lastSlash&&(this.lastSlash=e.slashSeq,this.slashT=.38),this.slashT>0&&(this.slashT=Math.max(0,this.slashT-n)),this.dashAmt+=((e.dashing?1:0)-this.dashAmt)*Math.min(1,n*10);let c=this.slashT>0?1-this.slashT/.38:0,l=this.slashT>0?c*Math.PI*2:0;this.body.rotation.y=l;let h=Math.min(.22,a/3e3)+this.dashAmt*.42;this.body.rotation.x=0,this.figure.rotation.x=h,this.spearArm.rotation.x=this.slashT>0?-Math.sin(c*Math.PI)*1.2:-this.dashAmt*.25,this.bob+=n*(6+a*.01),this.body.position.y=a>40?Math.abs(Math.sin(this.bob))*.05:Math.sin(t*2.2)*.015;let f=Math.sin(t*(8+a*.01))*.12,u=Math.min(1.15,.25+a/700+this.dashAmt*.35);this.cape.rotation.x=u+f,this.cape.rotation.z=Math.sin(t*5.3)*.08,this.crest.rotation.x=Math.sin(t*6)*.04-this.dashAmt*.15;let p=.5+.5*Math.sin(t*(e.dashing?14:5));this.ringMat.opacity=.7+p*.3,this.ringMat.color.setHex(e.dashing?16774320:16769162),this.ring.scale.setScalar(1+p*.06+this.dashAmt*.15),this.auraMat.opacity=.2+p*.15+this.dashAmt*.25,this.ring.position.y=.035-o,this.aura.position.y=.03-o;let m=this.hist[0];(!m||Math.hypot(m.x-s,m.z-r)>.06)&&this.hist.unshift({x:s,z:r}),this.hist.length>24&&(this.hist.length=24);for(let x=0;x<this.trail.length;x++){let g=this.hist[Math.min(this.hist.length-1,(x+1)*2)],d=this.trail[x];if(!g||this.dashAmt<.15){d.visible=!1;continue}d.visible=!0,d.position.set(g.x,o+.55,g.z);let M=1-x/this.trail.length;d.scale.setScalar((.34*M+.08)*this.dashAmt),this.trailMats[x].opacity=.75*M*this.dashAmt}}};var mn=.05,At=i=>(i-420*.5)*mn,Ht=i=>(i-2500*.5)*mn,mc=class i{renderer;scene;camera;envRT=null;morphPrimary=new Ze(lt[0].primary);morphAccent=new Ze(lt[0].accent);morphAmbient=new Ze(lt[0].ambient);targetPrimary=new Ze(lt[0].primary);targetAccent=new Ze(lt[0].accent);targetAmbient=new Ze(lt[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Ze(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new rc({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=So,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=cn,this.renderer.shadowMap.enabled=!1,this.scene=new ir,this.scene.background=new Ze(395020),this.scene.fog=new eo(461074,.0095),this.camera=new Pn(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new uc(this.scene,this.camera),this.v14=new dc(this.scene),this.v14.onEnemyDeath=(t,n,s)=>{this.spawnBurst(t,n,16765514,s?26:16,4.2),this.spawnBurst(t,n,16774344,s?12:7,5.5)},this.v14.onGateShatter=t=>{for(let n=0;n<7;n++)this.spawnBurst(42+310*n/6,t,16767082,5,5)},this.v12=new lc(this.scene),this.v17Field=new Ir,this.v17=new hc(this.scene,this.v17Field),this.achilles=new pc(this.scene)}v17;v17Field;achilles;v12;keyLight;v10;v14;camSX=0;camInit=!1;camPresetNow="high";camDebug={preset:"high",x:0,y:0,z:0,fov:45,pitchDeg:0,lookZ:0};ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");n(o,e,t);let a=new ci(r);return s&&(a.colorSpace=cn),a.wrapS=Xn,a.wrapT=Xn,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(o,a,c)=>{let l=o.createImageData(a,c),h=12345,f=()=>(h=h*16807%2147483647,h/2147483647);for(let u=0;u<c;u++){let p=r?Math.sin(u*.35)*r+Math.sin(u*1.7)*r*.5:0;for(let m=0;m<a;m++){let x=(f()-.5)*n*s+p,g=(u*a+m)*4;l.data[g]=Math.max(0,Math.min(255,t[0]+x)),l.data[g+1]=Math.max(0,Math.min(255,t[1]+x)),l.data[g+2]=Math.max(0,Math.min(255,t[2]+x)),l.data[g+3]=255}}o.putImageData(l,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let o=0;o<160;o++){let a=r()*t,c=20+r()*50;e.strokeStyle="rgba("+Math.round(c+30)+","+Math.round(c*.62+12)+","+Math.round(c*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(a,0);for(let l=0;l<=n;l+=16)e.lineTo(a+Math.sin(l*.02+o)*3+Math.sin(l*.007+o*2)*5,l);e.stroke()}for(let o=0;o<4;o++){let a=r()*t,c=r()*n,l=e.createRadialGradient(a,c,1,a,c,14);l.addColorStop(0,"rgba(10,5,2,0.8)"),l.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=l,e.fillRect(a-16,c-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,o)=>{s.clearRect(0,0,r,o);let a=s.createLinearGradient(0,0,r,o);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.3,"rgba(255,255,255,0)"),a.addColorStop(.4,"rgba(220,235,255,0.16)"),a.addColorStop(.46,"rgba(255,255,255,0.05)"),a.addColorStop(.52,"rgba(255,250,235,0.20)"),a.addColorStop(.6,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=a,s.fillRect(0,0,r,o);let c=s.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(180,210,255,0.10)"),c.addColorStop(.12,"rgba(180,210,255,0)"),c.addColorStop(.88,"rgba(180,210,255,0)"),c.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=c,s.fillRect(0,0,r,o)});e.wrapS=Wn,e.wrapT=Wn;let t=new pt({map:e,transparent:!0,opacity:.85,blending:Lt,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new A(new Vt(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let o=r;(o.transparent||o.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new _r(this.renderer);e.compileEquirectangularShader();let t=new ir;t.background=new Ze(723986);let n=(s,r,o,a,c,l,h,f,u)=>{let p=new Ze(s).multiplyScalar(r),m=new A(new Vt(o,a),new pt({color:p,side:Ft}));m.position.set(c,l,h),m.rotation.set(f,u,0),t.add(m)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new Eo(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new _o(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new Ci(lt[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new Ci(lt[0].accent,16,44,1.6),this.rimLightR=new Ci(lt[0].primary,16,44,1.6),this.summitLight=new Ci(16769696,30,38,1.5),this.summitLight.position.set(At(197),11,Ht(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*mn,t=2500*mn,s=new yo().load("./playfield.jpg?v=9");s.colorSpace=cn,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new ne({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),o=new A(new Vt(e,t),r);o.rotation.x=-Math.PI/2,this.scene.add(o);let a=this.woodTexture();a.repeat.set(1,6);let c=new ne({color:4862498,map:a,roughness:.48,metalness:.05}),l=new ne({color:14923865,roughness:.24,metalness:.88}),h=new De(1.1,2.3,t+2.2),f=new A(h,c);f.position.set(At(22)-.65,.95,0),this.scene.add(f);let u=new A(h,c);u.position.set(At(404)+.65,.95,0),this.scene.add(u);let p=new De(.45,.22,t+2.2),m=new A(p,l);m.position.set(At(22)-.55,2.15,0),this.scene.add(m);let x=new A(p,l);x.position.set(At(404)+.55,2.15,0),this.scene.add(x),this.neonStripMat=new ne({color:lt[0].primary,emissive:new Ze(lt[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let g=new De(.18,.3,t),d=new A(g,this.neonStripMat);d.position.set(At(22)-.04,.82,0),this.scene.add(d);let M=new A(g,this.neonStripMat);M.position.set(At(404)+.04,.82,0),this.scene.add(M);for(let E=0;E<lt.length;E++){let T=lt[E],b=new ne({color:T.primary,emissive:new Ze(T.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),T.level>1&&T.level<10){let y=new A(new De(338*mn,.05,.16),b);y.position.set(At(394*.5),.03,Ht(T.yBot)),this.scene.add(y);let v=new de(.24,.34,1.2,8),I=new A(v,b);I.position.set(At(28),.62,Ht(T.yBot)),this.scene.add(I);let S=new A(v,b);S.position.set(At(366),.62,Ht(T.yBot)),this.scene.add(S)}}let _=new A(new De(e+1.2,.5,4),new ne({color:3811356,map:a,roughness:.45,metalness:.05}));_.position.set(0,.2,Ht(2528)),this.scene.add(_)}buildWallsAndRails(){let e=new ne({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new ne({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new ne({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new ne({color:15262418,roughness:.7,metalness:0}),r=new ne({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),o=new Set,a=(l,h)=>{let f=Math.round(l)+","+Math.round(h);if(o.has(f))return;o.add(f);let u=At(l),p=Ht(h),m=new A(new de(.07,.07,1,10),e);m.position.set(u,.5,p);let x=new A(new Mt(.15,.075,8,16),s);x.rotation.x=Math.PI/2,x.position.set(u,.42,p);let g=new A(new Ee(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);g.position.set(u,1,p),this.scene.add(m,x,g)};for(let l=0;l<4;l++){let h=l<2?lt[0].primary:lt[8].primary;this.slingMats.push(new ne({color:h,emissive:new Ze(h),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let l of Zo){let h=(l.x2-l.x1)*mn,f=(l.y2-l.y1)*mn,u=Math.hypot(h,f);if(u<.01)continue;let p=At((l.x1+l.x2)*.5),m=Ht((l.y1+l.y2)*.5),x=Math.atan2(f,h),g=e,d=.85,M=.22;l.kind==="guide"?(g=t,d=.72,M=.24):l.kind==="lane"?(g=n,d=.95,M=.24):l.kind==="sling"?(g=l.sling&&l.slingId!==void 0?this.slingMats[l.slingId]:t,d=.82,M=l.sling?.28:.22):l.kind==="outer"&&(g=e,d=1.05,M=.26);let _=l.kind==="outer"?.12:M*.5,E=new A(new de(_,_,u,10),g);E.rotation.z=Math.PI/2,E.rotation.y=-x,E.position.set(p,Math.max(d*.55,_+.28),m),this.scene.add(E),l.kind!=="sling"&&u>.35&&(a(l.x1,l.y1),a(l.x2,l.y2))}let c=(l,h)=>{let f=new wi;f.moveTo(At(l[0][0]),-Ht(l[0][1]));for(let m=1;m<l.length;m++)f.lineTo(At(l[m][0]),-Ht(l[m][1]));f.closePath();let u=new Ri(f,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});u.rotateX(-Math.PI/2);let p=new A(u,new ne({color:1972520,emissive:new Ze(h),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};c([[66,2208],[66,2266],[108,2292]],lt[0].primary),c([[328,2208],[328,2266],[286,2292]],lt[0].primary),c([[68,258],[68,310],[108,334]],lt[8].primary),c([[326,258],[326,310],[286,334]],lt[8].primary)}buildFlippers(){this.flipperCoreMat=new ne({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new ne({color:11739164,roughness:.72,metalness:0}),n=new ne({color:14212580,roughness:.22,metalness:.95}),s=new ne({color:3816772,roughness:.4,metalness:.8});for(let r of kn){let o=new ke;o.position.set(At(r.px),.45,Ht(r.py));let a=r.len*mn,c=r.rBase*mn,l=r.rTip*mn,h=_=>{let E=c+_,T=l+_,b=new wi;return b.absarc(0,0,E,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(a,-T),b.absarc(a,0,T,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},f=new Ri(h(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});f.rotateX(Math.PI/2);let u=new A(f,t);u.position.y=.31,o.add(u);let p=new Ri(h(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let m=new A(p,e);m.position.y=.4,o.add(m);let x=new A(new De(a*.7,.035,l*.55),new ne({color:14273972,roughness:.45}));x.position.set(a*.46,.455,0),o.add(x);let g=new A(new de(c*.4,c*.4,.14,18),n);g.position.set(0,.47,0),o.add(g);let d=new A(new De(c*.62,.03,.045),s);d.position.set(0,.545,0),o.add(d);let M=new A(new de(c*.56,c*.56,.03,18),n);M.position.set(0,.41,0),o.add(M),o.rotation.y=-r.restAngle,this.scene.add(o),this.flipperGroups.push(o)}}buildBumpers(){let e=new ne({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new ne({color:13226202,roughness:.25,metalness:.9}),n=new ne({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of ii){let r=lt[s.realm-1],o=new Ze(r.primary),a=new Ze(r.primary).lerp(new Ze(r.accent),.35),c=s.r*mn,l=new ke;l.position.set(At(s.x),0,Ht(s.y));let h=new A(new de(c*1.12,c*1.16,.08,28),t);h.position.y=.04,l.add(h);let f=new ne({color:o,emissive:o,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(f);let u=new A(new Mt(c*.98,.07,8,30),f);u.rotation.x=Math.PI/2,u.position.y=.11,l.add(u);let p=new A(new de(c*.8,c*1.02,.34,28,1,!0),e);p.material.side=Ft,p.position.y=.27,l.add(p);let m=new ne({color:a,emissive:o,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),x=new A(new de(c*.84,c*.8,.4,28),m);x.position.y=.62,l.add(x);let g=new A(new de(c*.92,c*.92,.05,28),n);g.position.y=.845,l.add(g);let d=new ne({color:new Ze(r.accent).lerp(a,.4),emissive:o,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),M=new A(new Ee(c*.8,28,14,0,Math.PI*2,0,Math.PI*.42),d);M.scale.y=.55,M.position.y=.86,l.add(M);let _=new A(new de(c*.3,c*.34,.07,20),e);_.position.y=.93,l.add(_);let E=new A(new Ee(c*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);E.scale.y=.35,E.position.y=.965,l.add(E),this.scene.add(l),this.bumperMeshes.push({group:l,ringMat:m,capMat:d,baseColor:o})}}buildTargets(){for(let e of gi){let t=lt[e.realm-1],n=new ke,s=.5;n.position.set(At(e.x),s,Ht(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let o=new ne({color:r,emissive:new Ze(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),a=new A(new De(e.w*mn,.92,e.h*mn),o);if(n.add(a),e.kind==="pegasus"){let c=new ne({color:16777215,emissive:new Ze(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),l=new A(new De(.18,.7,1.3),c);l.position.set(0,.65,0),l.rotation.z=.25,n.add(l)}this.scene.add(n),this.targetMeshes.push({group:n,mat:o,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of $o){let t=lt[e.realm-1],n=new ne({color:t.primary,emissive:new Ze(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let o=e.y+e.h*.36-r*(e.h*.24),a=new A(new De(e.w*mn*.55,.08,.2),n);a.position.set(At(e.x)-e.w*mn*.18,.06,Ht(o)),a.rotation.y=.5,this.scene.add(a),s.push(a);let c=new A(new De(e.w*mn*.55,.08,.2),n);c.position.set(At(e.x)+e.w*mn*.18,.06,Ht(o)),c.rotation.y=-.5,this.scene.add(c),s.push(c)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Or){let t=lt[e.realm-1],n=new ne({color:t.accent,emissive:new Ze(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new A(new De((e.x2-e.x1)*mn,.34,.24),n);s.position.set(At((e.x1+e.x2)*.5),.22,Ht(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new ne({color:14279148,roughness:.18,metalness:.92}),t=new ne({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new A(new de(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(At(776*.5),.45,Ht(2462));let n=new A(new de(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new ne({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new ne({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new ne({color:12897494,roughness:.34,metalness:.9}),s=new ne({color:7041669,roughness:.3,metalness:.85});for(let r of es){let o=r.points3d.map(U=>new k(At(U.x),U.z,Ht(U.y))),a=new Si(o,!1,"catmullrom",.35),c=new ne({color:r.color,emissive:new Ze(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(c);let l=r.kind==="express"?72:44,h=a.getPoints(l),f=[],u=[],p=[],m=new k(0,1,0);for(let U=0;U<h.length;U++){let q=h[U],J=a.getTangent(U/l).normalize(),ue=new k().crossVectors(J,m).normalize();f.push(q.clone().addScaledVector(ue,-.46)),u.push(q.clone().addScaledVector(ue,.46)),p.push(q.clone().add(new k(0,-.34,0)))}let x=r.kind==="express"?t:e,g=new A(new jn(new Si(f),l,.06,8,!1),x),d=new A(new jn(new Si(u),l,.06,8,!1),x);this.scene.add(g,d);let M=new Ze(r.color).lerp(new Ze(16757850),.45),_=new ne({color:M,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Ft,depthWrite:!1}),E=[],T=[];for(let U=0;U<h.length;U++){let q=f[U],J=u[U];if(E.push(q.x,q.y-.4,q.z,J.x,J.y-.4,J.z),U<h.length-1){let ue=U*2;T.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}}let b=new Kt;b.setAttribute("position",new Tt(E,3)),b.setIndex(T),b.computeVertexNormals();let y=new A(b,_);y.renderOrder=5,this.scene.add(y);let v=new A(new jn(new Si(p),l,.035,6,!1),c);this.scene.add(v);let I=r.kind==="express"?6:5;for(let U=2;U<h.length-2;U+=I){let q=h[U],J=a.getTangent(U/l).normalize(),ue=Math.atan2(J.z,J.x),Te=new A(new De(.1,.08,.98),x);if(Te.position.set(q.x,q.y-.34,q.z),Te.rotation.y=-ue,this.scene.add(Te),U%(I*2)===0&&q.y>.8){let Be=new A(new de(.05,.06,q.y-.3,8),n);Be.position.set(q.x,(q.y-.3)*.5,q.z),this.scene.add(Be);let j=new A(new De(.34,.04,.22),n);j.position.set(q.x,.02,q.z),this.scene.add(j)}}let S=new ke;S.position.set(At(r.mouthX),0,Ht(r.mouthY));let G=o[0],F=o[1],B=Math.atan2(F.z-G.z,F.x-G.x);S.rotation.y=-B+Math.PI*.5;let Z=new de(.12,.16,1.85,8),H=new A(Z,e);H.position.set(-.78,.92,0);let z=new A(Z,e);z.position.set(.78,.92,0);let W=new A(new Mt(.78,.12,8,16,Math.PI),c);W.position.set(0,1.75,0),S.add(H,z,W),this.scene.add(S)}}buildZeusGateway(){let e=new ne({color:16052456,roughness:.25,metalness:.18}),t=new ne({color:16766822,roughness:.18,metalness:.92}),n=new ne({color:7533311,emissive:new Ze(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let o=new ke;o.position.set(At(r),0,Ht(252));let a=new A(new De(.72,.35,.72),t);a.position.y=.18;let c=new A(new de(.24,.28,2.2,12),e);c.position.y=1.4;let l=new A(new De(.68,.24,.68),t);l.position.y=2.55;let h=new A(new pr(.32,0),n);h.position.y=3,o.add(a,c,l,h),this.scene.add(o)}let s=new ne({color:16771453,emissive:new Ze(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let o=new A(new De(1.15,.08,.22),s);o.position.set(At(197)-.42,.06,Ht(r)),o.rotation.y=.48;let a=new A(new De(1.15,.08,.22),s);a.position.set(At(197)+.42,.06,Ht(r)),a.rotation.y=-.48,this.scene.add(o,a)}}buildGodStatues(){let e=new ne({color:15657180,roughness:.38,metalness:.02}),t=new ne({color:15127472,roughness:.42,metalness:.02}),n=new ne({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new ne({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new ne({color:6177574,roughness:.48,metalness:.8}),o=new ne({color:5214080,roughness:.62,metalness:.45}),a=new ne({color:9274746,roughness:.85,metalness:.02}),c=new ne({color:1709336,roughness:.22,metalness:.15}),l=new ne({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),h=new ne({color:3882308,roughness:.38,metalness:.9}),f=new ne({color:3811868,roughness:.7,metalness:.1}),u=new ne({color:13616822,roughness:.7,metalness:.03}),p=new ne({color:8017196,roughness:.42,metalness:.85}),m=(x,g,d,M)=>new A(new dn(Math.max(x,g),d,4,10),M);for(let x of Jo){let g=lt[x.level-1],d=new ke,M=x.level===10,_=M?1.55:2.35;d.position.set(At(x.x),_,Ht(x.y)),d.rotation.y=x.facing;let E=new ne({color:g.accent,emissive:new Ze(g.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),T=s,b=r,y=r,v=n;x.level===1?(T=c,b=new ne({color:2365986,roughness:.75,metalness:.05}),y=c,v=r):x.level===2?(T=o,b=o,y=o,v=s):x.level===3?(T=s,b=r,y=r,v=s):x.level===4?(T=s,b=n,y=r,v=n):x.level===5?(T=t,b=e,y=n,v=n):x.level===6?(T=e,b=e,y=t,v=l):x.level===7?(T=r,b=s,y=r,v=h):x.level===8?(T=e,b=t,y=t,v=n):x.level===9?(T=e,b=new ne({color:14208998,roughness:.45,metalness:.02}),y=t,v=n):x.level===10&&(T=e,b=e,y=e,v=n);let I=M?1.7:.95,S=new A(new De(I*2.1,.22,I*2.1),u);S.position.y=-.62,d.add(S);let G=new A(new De(I*1.8,.16,I*1.8),u);G.position.y=-.43,d.add(G);let F=new A(new de(I*.78,I*.86,.42,24),x.level===1||x.level===7?p:u);F.position.y=-.14,d.add(F);let B=new A(new Mt(I*.84,.045,8,28),v);B.rotation.x=Math.PI/2,B.position.y=-.14,d.add(B);let Z=new A(new Mt(I*.8,.05,8,28),E);Z.rotation.x=Math.PI/2,Z.position.y=.08,d.add(Z);let H=new ke;H.scale.setScalar(M?1.38:1.08);for(let X of[-1,1]){let $=m(.15,.13,.55,T);$.position.set(X*.17,.72,X===1?.04:-.02),H.add($);let oe=m(.12,.08,.55,T);oe.position.set(X*.18,.3,X===1?.06:-.03),H.add(oe);let le=new A(new De(.16,.08,.34),T);le.position.set(X*.18,.05,.06),H.add(le);let Q=new A(new Mt(.08,.015,6,10),v);Q.rotation.x=Math.PI/2,Q.position.set(X*.18,.12,0),H.add(Q)}let z=new A(new Ee(.3,16,12),T);z.scale.set(1.05,.7,.8),z.position.y=1.08,H.add(z);let W=[new Ne(.24,0),new Ne(.27,.12),new Ne(.25,.28),new Ne(.31,.46),new Ne(.36,.62),new Ne(.34,.74),new Ne(.22,.82),new Ne(.12,.86)],U=new A(new go(W,20),T);U.scale.z=.72,U.position.y=1.12,H.add(U);for(let X of[-1,1]){let $=new A(new Ee(.15,12,10),T);$.scale.set(1.1,.75,.55),$.position.set(X*.15,1.66,.17),H.add($)}let q=new A(new Ee(.16,10,8),T);q.scale.set(.9,1.2,.45),q.position.set(0,1.36,.15),H.add(q);let J=new A(new de(.1,.12,.18,10),T);J.position.y=2.02,H.add(J);let ue=new A(new Ee(.25,18,14),T);ue.scale.set(.92,1.12,1),ue.position.y=2.28,H.add(ue);let Te=new A(new Ee(.17,12,10),T);Te.scale.set(.95,.8,.9),Te.position.set(0,2.14,.06),H.add(Te);let Be=new A(new _t(.045,.13,6),T);Be.rotation.x=Math.PI/2+.3,Be.position.set(0,2.27,.25),H.add(Be);let j=new A(new De(.3,.05,.08),T);j.position.set(0,2.36,.2),H.add(j);let ae=new A(new Ee(.265,14,10,0,Math.PI*2,0,Math.PI*.62),y);ae.position.set(0,2.31,-.03),ae.rotation.x=-.25,H.add(ae);for(let X of[-1,1]){let $=new A(new Ee(.16,12,10),T);$.position.set(X*.4,1.86,0),H.add($)}let Re=m(.1,.085,.42,T);Re.position.set(-.47,1.58,.02),Re.rotation.z=.18,H.add(Re);let Ae=m(.08,.065,.4,T);Ae.position.set(-.56,1.2,.16),Ae.rotation.x=-.55,H.add(Ae);let Se=new A(new Ee(.085,10,8),T);Se.scale.set(.8,1.1,.6),Se.position.set(-.58,.98,.32),H.add(Se);let Ue=m(.1,.085,.4,T);Ue.position.set(.5,1.72,.05),Ue.rotation.z=-.9,H.add(Ue);let at=m(.08,.065,.42,T);at.position.set(.72,1.98,.16),at.rotation.z=-.15,H.add(at);let et=new A(new Ee(.085,10,8),T);if(et.position.set(.76,2.22,.2),H.add(et),x.level===6||x.level===8||x.level===9){let X=new A(new de(.3,.5,1.75,22,1,!0),b);X.material.side=Ft,X.position.y=.95,H.add(X);let $=new A(new de(.37,.31,.62,20,1,!0),b);$.scale.z=.8,$.position.y=1.55,H.add($);for(let le=0;le<10;le++){let Q=le/10*Math.PI*2,fe=new A(new de(.025,.04,1.7,6),b);fe.position.set(Math.cos(Q)*.41,.95,Math.sin(Q)*.41),fe.rotation.z=-Math.cos(Q)*.11,fe.rotation.x=Math.sin(Q)*.11,H.add(fe)}let oe=new A(new Mt(.33,.035,6,20),v);oe.rotation.x=Math.PI/2,oe.scale.z=.82,oe.position.y=1.3,H.add(oe)}else{let X=new A(new de(.32,.46,.62,18,1,!0),b);X.material.side=Ft,X.position.y=.86,H.add(X);for(let le=0;le<8;le++){let Q=le/8*Math.PI*2,fe=new A(new De(.05,.58,.06),b);fe.position.set(Math.cos(Q)*.4,.86,Math.sin(Q)*.4),H.add(fe)}let $=new A(new Mt(.3,.09,8,18,Math.PI*1.1),b);$.rotation.x=Math.PI/2,$.rotation.z=.6,$.position.set(-.08,1.78,.02),$.scale.z=.8,H.add($);let oe=new A(new Mt(.31,.035,6,18),v);oe.rotation.x=Math.PI/2,oe.position.y=1.16,H.add(oe)}let Fe=(X,$,oe,le,Q,fe)=>{let ve=new A(new de(Q,Q,le,10),fe);return ve.position.set(X,$,oe),H.add(ve),ve};if(x.level===1){let X=new A(new Ee(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);X.position.set(0,2.36,-.05),X.scale.set(1,1.15,1.05),H.add(X);let $=new A(new de(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);$.material.side=Ft,$.position.set(0,1.05,-.05),H.add($);let oe=new ne({color:16726554,emissive:16722440,emissiveIntensity:3});for(let Q of[-.09,.09]){let fe=new A(new Ee(.04,8,6),oe);fe.position.set(Q,2.3,.22),H.add(fe)}Fe(.78,1.55,.22,2.9,.035,r);let le=new A(new De(.34,.05,.05),r);le.position.set(.78,2.95,.22),H.add(le);for(let Q of[-.15,.15]){let fe=new A(new de(.022,.022,.42,6),r);fe.position.set(.78+Q,3.16,.22),H.add(fe);let ve=new A(new _t(.04,.16,6),E);ve.position.set(.78+Q,3.44,.22),H.add(ve)}}else if(x.level===2){let X=new A(new _t(.2,.5,10),y);X.rotation.x=Math.PI,X.position.set(0,2,.17),H.add(X);let $=new A(new Mt(.24,.04,8,18),v);$.rotation.x=Math.PI/2,$.position.y=2.5,H.add($);for(let le=0;le<5;le++){let Q=-.9+le*.45,fe=new A(new _t(.035,.2,5),v);fe.position.set(Math.sin(Q)*.24,2.6,Math.cos(Q)*.24),H.add(fe)}Fe(.78,1.6,.22,3.1,.035,v);let oe=new A(new De(.5,.05,.05),v);oe.position.set(.78,3.05,.22),H.add(oe);for(let le of[-.22,0,.22]){let Q=new A(new de(.02,.02,.36,6),v);Q.position.set(.78+le,3.24,.22),H.add(Q);let fe=new A(new _t(.04,.18,6),v);fe.position.set(.78+le,3.5,.22),H.add(fe)}}else if(x.level===3){let X=new A(new de(.38,.3,.7,18),s);X.scale.z=.78,X.position.y=1.55,H.add(X);let $=new A(new Ee(.29,16,12),s);$.scale.set(1,1.15,1.05),$.position.y=2.32,H.add($);let oe=new A(new De(.06,.26,.06),s);oe.position.set(0,2.24,.28),H.add(oe);for(let it of[-.13,.13]){let gt=new A(new De(.08,.24,.18),s);gt.position.set(it,2.2,.18),H.add(gt)}let le=new A(new De(.08,.12,.5),s);le.position.set(0,2.64,-.02),H.add(le);let Q=new A(new Ee(.2,12,8),new ne({color:9313302,roughness:.85}));Q.scale.set(.35,.9,1.9),Q.position.set(0,2.78,-.06),H.add(Q);let fe=new A(new Ee(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);fe.rotation.x=Math.PI/2,fe.scale.z=.35,fe.position.set(-.66,1.25,.34),H.add(fe);let ve=new A(new Ee(.1,10,8),n);ve.position.set(-.66,1.25,.55),H.add(ve),Fe(.8,1.7,.22,3.2,.028,r);let $e=new A(new _t(.07,.36,8),s);$e.position.set(.8,3.45,.22),H.add($e)}else if(x.level===4){let X=new A(new de(.42,.42,.04,20),v);X.position.y=2.5,H.add(X);let $=new A(new Ee(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);$.position.y=2.5,H.add($);for(let le of[-1,1]){let Q=new A(new Ee(.16,10,6),e);Q.scale.set(1.6,.25,.6),Q.position.set(le*.36,2.6,-.02),Q.rotation.z=le*-.5,H.add(Q);let fe=new A(new Ee(.08,8,6),e);fe.scale.set(1.6,.25,.6),fe.position.set(le*.26,.16,-.08),H.add(fe)}Fe(.78,1.55,.22,2.4,.028,v);let oe=new A(new Ee(.08,10,8),v);oe.position.set(.78,2.78,.22),H.add(oe);for(let le of[-1,1]){let Q=new A(new Mt(.09,.022,6,12,Math.PI*1.5),v);Q.position.set(.78+le*.05,2.55,.22),Q.rotation.y=le*.6,H.add(Q)}}else if(x.level===5){for(let le=0;le<9;le++){let Q=-.2+le/8*(Math.PI+.4),fe=new A(new _t(.035,.34,5),E);fe.position.set(Math.cos(Q)*.36,2.34+Math.sin(Q)*.36,-.08),fe.rotation.z=Q-Math.PI*.5,H.add(fe)}let X=new A(new Mt(.25,.03,6,18),n);X.rotation.x=Math.PI/2,X.position.y=2.46,H.add(X);let $=new ke;for(let le of[-1,1]){let Q=new A(new Mt(.2,.025,6,12,Math.PI),v);Q.rotation.z=le>0?-Math.PI/2:Math.PI/2,Q.position.x=le*.02,$.add(Q)}let oe=new A(new De(.42,.03,.03),v);oe.position.y=.2,$.add(oe);for(let le=-2;le<=2;le++){let Q=new A(new de(.005,.005,.36,4),l);Q.position.set(le*.06,.02,0),$.add(Q)}$.position.set(-.6,1.1,.34),H.add($)}else if(x.level===6){let X=new A(new Mt(.18,.035,8,16,Math.PI*1.3),l);X.position.set(0,2.62,.02),X.rotation.z=-Math.PI*.65,H.add(X);let $=new A(new Mt(.62,.028,8,20,Math.PI*1.2),v);$.position.set(.72,1.55,.3),$.rotation.z=-Math.PI*.6,H.add($);let oe=new A(new de(.006,.006,1.15,4),l);oe.position.set(.5,1.55,.3),H.add(oe);let le=new A(new de(.08,.07,.6,10),r);le.position.set(-.2,1.6,-.28),le.rotation.z=.4,H.add(le)}else if(x.level===7){let X=new A(new _t(.2,.46,10),y);X.rotation.x=Math.PI,X.position.set(0,2.02,.17),H.add(X);let $=new A(new de(.22,.27,.16,12),r);$.position.y=2.52,H.add($),Fe(.78,2,.22,1.2,.03,new ne({color:5913118,roughness:.7}));let oe=new A(new De(.5,.22,.22),h);oe.position.set(.78,2.64,.22),H.add(oe);let le=new A(new De(.4,.3,.3),h);le.position.set(-.72,.2,.3),H.add(le);let Q=new A(new De(.8,.14,.28),h);Q.position.set(-.72,.42,.3),H.add(Q);let fe=new A(new _t(.1,.3,8),h);fe.rotation.z=Math.PI/2,fe.position.set(-1.22,.42,.3),H.add(fe)}else if(x.level===8){let X=new A(new Ee(.28,16,12),n);X.scale.set(1,1.05,1.1),X.position.set(0,2.4,-.08),H.add(X);let $=new A(new Ee(.2,12,8),new ne({color:2838428,roughness:.8}));$.scale.set(.3,.8,1.8),$.position.set(0,2.72,-.12),H.add($);let oe=new A(new de(.5,.5,.06,24),n);oe.rotation.x=Math.PI/2,oe.position.set(-.66,1.2,.34),H.add(oe);let le=new A(new Ee(.14,10,8),r);le.scale.z=.5,le.position.set(-.66,1.2,.39),H.add(le);let Q=new ke,fe=new A(new Ee(.15,12,10),t);fe.scale.set(.85,1.3,.85),Q.add(fe);let ve=new A(new Ee(.11,10,8),t);ve.position.y=.2,Q.add(ve);for(let $e of[-.05,.05]){let it=new A(new _t(.03,.08,5),t);it.position.set($e,.31,0),Q.add(it);let gt=new A(new Ee(.03,6,6),E);gt.position.set($e,.21,.09),Q.add(gt)}Q.position.set(.74,2.36,.2),H.add(Q)}else if(x.level===9){let X=new A(new de(.27,.22,.3,16),n);X.position.y=2.62,H.add(X);let $=new A(new Ee(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);$.position.set(0,2.34,-.08),$.scale.set(1.05,1.1,1.1),H.add($);for(let Q=-4;Q<=4;Q++){let fe=Q*.24,ve=new A(new Ee(.1,8,6),Q%2===0?o:n);ve.scale.set(.55,2.6,.18),ve.position.set(Math.sin(fe)*.62,1.95+Math.cos(fe)*.36,-.34),ve.rotation.z=-fe,H.add(ve);let $e=new A(new Ee(.045,6,6),new ne({color:1912698,roughness:.3,metalness:.3}));$e.position.set(Math.sin(fe)*.84,1.95+Math.cos(fe)*.5,-.33),H.add($e)}let oe=Fe(.78,1.5,.22,2.5,.028,n),le=new A(new Ee(.09,8,6),n);le.scale.y=1.4,le.position.set(.78,2.8,.22),H.add(le)}else if(x.level===10){let X=new A(new De(1.7,2.6,.22),e);X.position.set(0,1.4,-.62),H.add(X);let $=new A(new De(1.86,.18,.3),n);$.position.set(0,2.76,-.62),H.add($);for(let ve of[-1,1]){let $e=new A(new de(.09,.11,1.2,10),e);$e.position.set(ve*.85,.7,-.1),H.add($e);let it=new A(new Ee(.12,10,8),n);it.position.set(ve*.85,1.36,-.1),H.add(it);let gt=new A(new De(.16,.1,.9),e);gt.position.set(ve*.85,1.25,-.2),H.add(gt)}let oe=new A(new _t(.22,.62,12),e);oe.rotation.x=Math.PI,oe.position.set(0,1.98,.17),H.add(oe);for(let ve=0;ve<3;ve++){let $e=new A(new Ee(.07,8,6),e);$e.position.set((ve-1)*.1,1.78-(ve===1?.08:0),.2),H.add($e)}let le=new A(new Mt(.25,.035,6,18),n);le.rotation.x=Math.PI/2,le.position.y=2.48,H.add(le);let Q=new wi;Q.moveTo(0,.55),Q.lineTo(-.16,.05),Q.lineTo(-.04,.05),Q.lineTo(-.14,-.55),Q.lineTo(.18,.02),Q.lineTo(.05,.02),Q.lineTo(.16,.55),Q.closePath();let fe=new A(new Ri(Q,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),E);fe.position.set(.8,2.55,.22),fe.rotation.z=-.2,H.add(fe)}d.add(H),this.scene.add(d),this.godStatueGroups.push({group:d,baseY:_,glowMat:E,level:x.level,fig:H})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new ke,this.zeusCrownGroup.position.set(At(197),1.35,Ht(66));let e=new ne({color:16771189,emissive:new Ze(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new A(new Mt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=new A(new _t(.22,.95,6),e);o.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(o)}this.scene.add(this.zeusCrownGroup);let n=new os({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let a=0;a<=10;a++)r.push(new k((s-1)*4+(Math.random()-.5)*2.2,4.5-a*.25,Ht(40+a*32)));let o=new cr(new Kt().setFromPoints(r),n.clone());this.scene.add(o),this.lightningBolts.push(o)}}buildPegasus(){this.pegasusGroup=new ke;let e=new ne({color:16183782,roughness:.32,metalness:.02}),t=new ne({color:16769658,emissive:new Ze(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new ne({color:16512746,roughness:.45,metalness:0,side:Ft}),s=new A(new dn(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new A(new Ee(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let o=new A(new de(.24,.38,1.05,10),e);o.position.set(0,.62,-1.05),o.rotation.x=.52,this.pegasusGroup.add(o);let a=new A(new Ee(.26,16,12),e);a.scale.set(.8,.8,1.5),a.position.set(0,1.02,-1.48),a.rotation.x=.32,this.pegasusGroup.add(a);let c=new A(new Ee(.16,12,8),e);c.scale.set(.85,.75,1.2),c.position.set(0,.9,-1.82),this.pegasusGroup.add(c);for(let g of[-1,1]){let d=new A(new _t(.06,.24,6),e);d.position.set(g*.12,1.3,-1.36),d.rotation.x=-.2,this.pegasusGroup.add(d);let M=new A(new Ee(.035,8,6),new ne({color:2760984,roughness:.2}));M.position.set(g*.19,1.08,-1.55),this.pegasusGroup.add(M)}for(let g=0;g<5;g++){let d=new A(new Ee(.12,8,6),g%2?t:e);d.scale.set(.45,1.6,.9),d.position.set(0,.95-g*.1,-.72-g*.12),d.rotation.x=.7,this.pegasusGroup.add(d)}let l=new de(.1,.08,.85,8),h=new de(.09,.11,.16,8),f=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[g,d,M,_]of f){let E=new A(l,e);E.position.set(g,d,M),E.rotation.x=_;let T=new A(h,t);T.position.y=-.44,E.add(T),this.pegasusGroup.add(E)}this.pegasusTail=new ke,this.pegasusTail.position.set(0,.1,.92);let u=new A(new Ee(.22,10,8),e);u.scale.set(.8,.7,3.2),u.rotation.x=Math.PI*.62,u.position.set(0,-.18,.62),this.pegasusTail.add(u),this.pegasusGroup.add(this.pegasusTail);let p=g=>{let d=new ke;d.position.set(g*.36,.36,-.25);for(let E=0;E<4;E++){let T=1.65-E*.14,b=new A(new Ee(.5,10,6),n);b.scale.set(T,.07,.36),b.position.set(g*(T*.5),0,E*.28-.25),b.rotation.y=g*(-.12-E*.08),d.add(b)}let M=new A(new De(1.75,.13,.16),t);M.position.set(g*.85,.04,-.36),d.add(M);let _=new ke;_.position.set(g*1.62,0,-.2);for(let E=0;E<5;E++){let T=1.85-E*.22,b=new A(new Ee(.5,10,6),E===0?t:n);b.scale.set(T,.055,.3),b.position.set(g*(T*.5),0,E*.24-.15),b.rotation.y=g*(-.2-E*.12),_.add(b)}return d.add(_),this.pegasusGroup.add(d),{inner:d,outer:_}},m=p(-1),x=p(1);this.pegasusWingLInner=m.inner,this.pegasusWingLOuter=m.outer,this.pegasusWingRInner=x.inner,this.pegasusWingROuter=x.outer,this.pegasusAuraLight=new Ci(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(At(260),3.4,Ht(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new ne({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new ne({color:16769126,emissive:new Ze(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Ee(9.5*mn,40,28),t=new wn(9.5*mn*1.15,16);t.rotateX(-Math.PI/2);let n=new pt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new A(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let o=new A(t,n);o.position.y=.03,o.visible=!1,this.scene.add(o),this.ballShadowPool.push(o)}}placeBeam(e,t,n,s,r,o,a,c,l){let h=r-t,f=o-n,u=a-s,p=Math.max(.2,Math.hypot(h,f,u));e.visible=!0,e.position.set((t+r)/2,(n+o)/2,(s+a)/2),e.scale.set(c,p,l),e.quaternion.setFromUnitVectors(new k(0,1,0),new k(h/p,f/p,u/p))}buildGodPowerFX(){let e=(r,o)=>new pt({color:r,transparent:!0,opacity:o,blending:Lt,depthWrite:!1,side:Ft});this.attackBeamMat=e(6221567,.9),this.attackBeam=new A(new de(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new A(new de(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new A(new Ee(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new ke;let t=new pt({color:14221298,transparent:!0,opacity:.95,blending:Lt,depthWrite:!1}),n=new A(new de(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new A(new _t(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new pt({color:14089215,transparent:!0,opacity:.95,blending:Lt,depthWrite:!1}),this.attackBolt=new A(new de(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new Ci(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new Kt;t.setAttribute("position",new yn(this.powerPos,3)),t.setAttribute("pcolor",new yn(this.powerCol,3)),t.setAttribute("psize",new yn(this.powerSize,1)),t.setAttribute("palpha",new yn(this.powerAlpha,1));let n=new ei({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:Lt});this.powerPts=new io(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(c,l)=>new pt({color:c,transparent:!0,opacity:l,blending:Lt,depthWrite:!1,side:Ft});this.powerJetMat=new pt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Ft}),this.powerJet=new A(new de(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new pt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:Lt}),this.powerJetCore=new A(new de(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let c=0;c<4;c++){let l=s(r[c],.55-c*.06);this.powerFlameMats.push(l)}for(let c=0;c<28;c++){let l=c%4,h=new A(new _t(1,1,9,1,!0),this.powerFlameMats[l]);h.visible=!1,h.renderOrder=21+l,this.scene.add(h),this.powerFlames.push(h)}for(let c=0;c<4;c++){let l=new pt({color:c%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Ft,blending:Lt}),h=new A(new Vt(1,.22,24,1),l);h.visible=!1,h.renderOrder=22,this.scene.add(h),this.powerRibbons.push(h),this.powerRibbonMats.push(l)}this.powerShieldMat=s(16765286,.8),this.powerShield=new A(new Mt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let o=48;this.powerBoltPos=new Float32Array(o*3);let a=new Kt;a.setAttribute("position",new yn(this.powerBoltPos,3)),this.powerBoltGlowMat=new os({color:5032191,transparent:!0,opacity:.55,blending:Lt,depthWrite:!1}),this.powerBoltGlow=new hr(a,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new os({color:15924991,transparent:!0,opacity:1,blending:Lt,depthWrite:!1}),this.powerBoltLine=new hr(a,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new A(new de(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,o,a){let c=r-t,l=o-n,h=a-s;e.position.set((t+r)/2,(n+o)/2,(s+a)/2),e.quaternion.setFromUnitVectors(new k(0,1,0),new k(c,l,h).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=At(t.originX),o=Ht(t.originY),a=n===10?5:4.4,c=At(t.targetX),l=Ht(t.targetY),h=1,f=t.phase==="charge",u=t.progress;!f&&(n===2||n===4||n===6)&&(c=At(t.projX),n===6&&(l=Ht(t.projY)));let p=f?.12:Math.min(1,.25+u*3),m=r+(c-r)*p,x=a+(h-a)*p,g=o+(l-o)*p,d=f?.8:Math.max(.2,1-Math.max(0,u-.6)*2),M=m-r,_=g-o,E=Math.max(.001,Math.hypot(M,_)),T=-_/E,b=M/E,y=i.POWER_N,v=0,I=(H,z,W,U,q,J,ue,Te)=>{v>=y||(this.powerPos[v*3]=H,this.powerPos[v*3+1]=z,this.powerPos[v*3+2]=W,this.powerCol[v*3]=U,this.powerCol[v*3+1]=q,this.powerCol[v*3+2]=J,this.powerSize[v]=ue,this.powerAlpha[v]=Te,v++)},S=(H,z)=>{let W=Math.sin(H*12.9898+z*78.233)*43758.5453;return W-Math.floor(W)},G=n===1||n===3||n===5||n===7;if(G){let z=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let U=0;U<7;U++){let q=U/7,J=Math.min(1,(U+1.6)/7);for(let ue=0;ue<4;ue++){let Te=this.powerFlames[U*4+ue],Be=.8+.2*Math.sin(s*23+U*1.7+ue)+.08*Math.sin(s*41+U*3.1),j=Math.sin(s*13+U*2.2+ue)*.18*(q+.3),ae=r+(m-r)*q,Re=a+(x-a)*q+Math.sin(s*9+U)*.12,Ae=o+(g-o)*q,Se=r+(m-r)*J,Ue=a+(x-a)*J,at=o+(g-o)*J;this.orientAlong(Te,ae+T*j,Re,Ae+b*j,Se+T*j,Ue,at+b*j);let et=Math.max(.3,Math.hypot(Se-ae,Ue-Re,at-Ae)),ct=(.55+J*1.25)*(1-ue*.22)*Be;Te.scale.set(ct,et,ct),Te.visible=p>.05}}for(let U=0;U<4;U++){this.powerFlameMats[U].opacity=(.5-U*.05)*d;let q=new Ze(this.powerFlameMats[U].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let W=f?30:150;for(let U=0;U<W;U++){let q=.55+S(U,1)*.6,J=(s*q+S(U,2))%1,ue=.25+J*1.3,Te=(S(U,3)-.5)*2*ue,Be=(S(U,4)-.5)*2*ue,j=J*J*(1.2+S(U,5)*2.2),ae=r+(m-r)*J+T*Te*.7+Be*.3,Re=o+(g-o)*J+b*Te*.7,Ae=a+(x-a)*J+j+(S(U,6)-.5)*.6,Se=1-J,Ue=n===7&&S(U,7)>.6;I(ae,Ae,Re,1,Ue?.95:.45+Se*.5,Ue?.6:.08+Se*.25,(Ue?.35:.55)+S(U,8)*.5,(.9-J*.6)*d)}if(!f&&u>.2)for(let U=0;U<40;U++){let q=S(U,9)*Math.PI*2,J=(s*2.2+S(U,10))%1*2.6;I(c+Math.cos(q)*J,h+J*.6+S(U,11)*1.2,l+Math.sin(q)*J,1,.55+S(U,12)*.4,.15,.7+S(U,13)*.6,.8*d)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,a,o,m,x,g,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,a+.05,o,m,x+.05,g,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*d,this.powerJetCoreMat.opacity=.8*d);let H=f?30:170;for(let z=0;z<H;z++){let W=.8+S(z,1)*.7,U=(s*W+S(z,2))%1,q=S(z,3)>.45,J=.3+U*1.1,ue=(S(z,4)-.5)*2*J,Te=Math.sin(U*Math.PI)*(.4+S(z,5)*1),Be=r+(m-r)*U+T*ue,j=o+(g-o)*U+b*ue,ae=a+(x-a)*U+Te+(S(z,6)-.5)*.5;q?I(Be,ae,j,.92,.98,1,.5+S(z,7)*.6,(.85-U*.3)*d):I(Be,ae,j,.25,.65+S(z,8)*.25,1,.6+S(z,7)*.7,(.8-U*.3)*d)}if(!f)for(let z=0;z<50;z++){let W=S(z,9)*Math.PI*2,U=(s*1.8+S(z,10))%1,q=U*3,J=h+Math.sin(U*Math.PI)*(1.5+S(z,11)*1.5);I(c+Math.cos(W)*q,J,l+Math.sin(W)*q*.8,.85,.95,1,.55+S(z,12)*.6,(1-U)*d)}}else if(n===4){let H=Math.max(.3,Math.hypot(m-r,g-o));for(let z=0;z<this.powerRibbons.length;z++){let W=this.powerRibbons[z];this.orientAlong(W,r,a-.6+z*.4,o,m,x+.2+z*.25,g),W.rotateY(Math.PI/2+z*.8+s*(3+z)),W.scale.set(H,1+z*.3,1);let U=W.geometry.getAttribute("position");for(let q=0;q<U.count;q++){let J=U.getX(q);U.setZ(q,Math.sin(J*9+s*14+z*1.6)*.45)}U.needsUpdate=!0,W.visible=p>.05,this.powerRibbonMats[z].opacity=.5*d}for(let z=0;z<(f?20:90);z++){let W=(s*1.3+S(z,2))%1,U=W*14+z,q=.4+W*1;I(r+(m-r)*W+Math.cos(U)*q*T,a+(x-a)*W+Math.sin(U)*q,o+(g-o)*W+Math.cos(U)*q*b,.9,1,.96,.35+S(z,3)*.3,.6*d)}}else if(n===6){if(!f){this.attackArrow.visible=!0,this.attackArrow.position.set(c,1.7,l),this.attackArrow.scale.setScalar(1.6);let H=c-r,z=l-o;this.attackArrow.rotation.y=Math.atan2(-z,H)+Math.PI,this.placeBeam(this.powerArrowTrail,r,a,o,c,1.7,l,1,1),this.powerArrowTrailMat.opacity=.45*d}for(let H=0;H<(f?16:70);H++){let z=f?S(H,1)*.15:S(H,1),W=.4+.6*Math.abs(Math.sin(s*9+H));I(r+(c-r)*z+(S(H,2)-.5)*.6,a+(1.7-a)*z+(S(H,3)-.5)*.6,o+(l-o)*z+(S(H,4)-.5)*.6,.85,1,.95,.25+S(H,5)*.35,W*.8*d)}}else if(n===8){let H=At(197),z=Ht(525);this.powerShield.visible=!0,this.powerShield.position.set(H,.6,z+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let W=f?.5+u*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(W*1.25,W,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*d;for(let U=0;U<80;U++){let q=Math.PI*.025+S(U,1)*Math.PI*.95,J=2.4*W+(S(U,2)-.5)*.5;I(H+Math.cos(q)*J*1.25,.6+Math.sin(q)*J,z+.4+(S(U,3)-.5)*.4,1,.85,.4,.3+S(U,4)*.4,(.5+.5*Math.sin(s*8+U))*d)}}else if(n===9){let H=f?r:c,z=f?o:l,W=f?a:1.8;for(let U=0;U<200;U++){let q=S(U,1),J=q*Math.PI*7+s*(5+S(U,2)*3)+U*.3,ue=(.3+q*3)*(f?.5:1),Te=S(U,3)>.6,Be=H+Math.cos(J)*ue,j=z+Math.sin(J)*ue,ae=W+(q-.3)*3.2+Math.sin(s*6+U)*.15;Te?I(Be,ae,j,1,.82,.35,.35+S(U,4)*.4,.85*d):I(Be,ae,j,.72,.35,1,.5+S(U,4)*.6,.8*d)}}else if(n===10){let z=Math.sin(s*47)>-.6?1:.35,W=r,U=a+2,q=o,J=f?r+(c-r)*.2:c,ue=f?o+(l-o)*.2:l,Te=f?a:h,Be=0,j=[];for(let ae=0;ae<14;ae++){let Re=(ae+1)/14,Ae=ae===13?0:1.1,Se=Math.floor(s*24),Ue=r+(J-r)*Re+(S(ae,Se)-.5)*2*Ae,at=o+(ue-o)*Re+(S(ae+50,Se)-.5)*2*Ae,et=Z(a,Te,Re)+(ae===13?0:(S(ae+90,Se)-.5)*.8);this.powerBoltPos[Be++]=W,this.powerBoltPos[Be++]=U,this.powerBoltPos[Be++]=q,this.powerBoltPos[Be++]=Ue,this.powerBoltPos[Be++]=et,this.powerBoltPos[Be++]=at,ae>2&&ae<12&&ae%3===0&&j.push(Ue,et,at,ae),W=Ue,U=et,q=at}for(let ae=0;ae<j.length&&Be<this.powerBoltPos.length-12;ae+=4){let Re=j[ae],Ae=j[ae+1],Se=j[ae+2],Ue=j[ae+3];for(let at=0;at<3;at++){let et=Re+(S(Ue+at,ae)-.3)*2.2,ct=Ae-.8-S(at,Ue)*.6,Fe=Se+(S(Ue+at+7,ae)-.5)*2.2;this.powerBoltPos[Be++]=Re,this.powerBoltPos[Be++]=Ae,this.powerBoltPos[Be++]=Se,this.powerBoltPos[Be++]=et,this.powerBoltPos[Be++]=ct,this.powerBoltPos[Be++]=Fe,Re=et,Ae=ct,Se=Fe}}for(;Be<this.powerBoltPos.length;)this.powerBoltPos[Be]=W,Be++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=z*d,this.powerBoltGlowMat.opacity=.55*z*d;for(let ae=0;ae<60;ae++){let Re=S(ae,1);I(r+(J-r)*Re+(S(ae,2)-.5)*2.4,Z(a,Te,Re)+(S(ae,3)-.5)*2,o+(ue-o)*Re+(S(ae,4)-.5)*2.4,.75,.92,1,.3+S(ae,5)*.4,z*d*S(ae,6))}}for(let H=v;H<y;H++)this.powerAlpha[H]=0;let F=this.powerPts.geometry;F.getAttribute("position").needsUpdate=!0,F.getAttribute("pcolor").needsUpdate=!0,F.getAttribute("psize").needsUpdate=!0,F.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let B=this.powerPts.material;B.uniforms.uScale.value=700,this.attackLight.position.set(f?r:c,f?a:3,f?o:l),this.attackLight.intensity=(f?40:80)*d,this.attackLight.color.setHex(G?16742954:n===2?4245759:n===9?12611839:14678271);function Z(H,z,W){return H+(z-H)*W}}buildSisyphus(){let e=new ne({color:14471096,roughness:.5,metalness:.02}),t=new ne({color:11116687,roughness:.78,metalness:.02}),n=new ne({color:10129535,roughness:.85}),s=new ne({color:11569733,roughness:.38,metalness:.85}),r=new ke,o=776*.5;r.position.set(At(o),0,Ht(2470));let a=new ke;r.add(a);let c=new A(new de(.42,.5,.5,10),t);c.position.y=1.25,a.add(c);let l=new A(new de(.62,.42,1.15,12),e);l.position.y=2,a.add(l);let h=new A(new de(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);h.position.y=2.05,h.rotation.y=.6,a.add(h);let f=new A(new de(.5,.66,.8,12,1,!0),t);f.position.y=.95,a.add(f);let u=new A(new Mt(.47,.07,6,16),s);u.rotation.x=Math.PI/2,u.position.y=1.45,a.add(u);let p=new A(new Ee(.36,14,12),e);p.position.y=2.85,a.add(p);let m=new A(new Ee(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);m.position.y=2.9,a.add(m);let x=new A(new _t(.22,.42,8),n);x.position.set(0,2.58,-.22),x.rotation.x=Math.PI,a.add(x);let g=y=>{let v=new ke;v.position.set(y*.66,2.45,0);let I=new A(new dn(.19,.62,4,8),e);I.position.y=-.42,v.add(I);let S=new A(new dn(.16,.6,4,8),e);S.position.set(0,-.78,-.38),S.rotation.x=-.9,v.add(S);let G=new A(new Ee(.17,8,8),e);return G.position.set(0,-.95,-.72),v.add(G),a.add(v),v};this.sisyphusArmL=g(-1),this.sisyphusArmR=g(1);let d=y=>{let v=new ke;v.position.set(y*.24,1.1,0);let I=new A(new dn(.2,.8,4,8),e);I.position.y=-.55,v.add(I);let S=new A(new De(.3,.14,.5),n);return S.position.set(0,-1.02,-.1),v.add(S),r.add(v),v};this.sisyphusLegL=d(-1),this.sisyphusLegR=d(1);let M=new ne({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),_=new _s(.95,2),E=_.getAttribute("position");for(let y=0;y<E.count;y++){let v=E.getX(y),I=E.getY(y),S=E.getZ(y),G=1+.09*Math.sin(v*7.1+I*3.3)*Math.cos(S*5.7-I*2.1)+.05*Math.sin(S*11+v*4);E.setXYZ(y,v*G,I*G*.92,S*G)}_.computeVertexNormals();let T=new A(_,M);T.position.set(0,1.05,-1.75),r.add(T);let b=new A(new de(.8,.95,.18,14),new ne({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=a}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,o=776*.5,a=n*.9,c=.12+n*.25;if(s>0){let f=1-s;a=-Math.sin(f*Math.PI)*2.4,c=.45-f*.15}else r>0&&(a=0,c=.1);this.sisyphusGroup.position.set(At(312),0,Ht(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-c,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let l=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=l,this.sisyphusLegR.rotation.x=-l;let h=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(h-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(h-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=ii[Ds],t=new ne({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new ne({color:11565637,roughness:.38,metalness:.85}),s=new ne({color:7168600,roughness:.42,metalness:.9}),r=new ne({color:13616301,roughness:.8}),o=new ke;o.position.set(At(e.x),0,Ht(e.y));let a=new A(new Zn(1,1),t);a.scale.set(.75,1.7,.6),a.position.set(0,1.6,-.55),o.add(a);let c=new ke;c.position.set(0,0,.25);let l=new A(new de(.3,.24,.95,10),n);l.position.y=1.75,c.add(l);let h=new A(new de(.27,.34,.45,10),r);h.position.y=1.15,c.add(h);let f=new A(new Ee(.24,12,10),n);f.position.y=2.45,c.add(f);let u=new A(new Ee(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new ne({color:2825234,roughness:.8}));u.position.y=2.48,c.add(u);for(let I of[-1,1]){let S=new A(new dn(.09,.7,3,6),n);S.position.set(I*.62,2.12,-.1),S.rotation.z=I*1.25,c.add(S);let G=new A(new dn(.11,.8,3,6),n);G.position.set(I*.14,.55,0),c.add(G)}for(let I=0;I<3;I++){let S=new A(new Mt(.33,.045,6,14),s);S.rotation.x=Math.PI/2,S.rotation.y=.25*I,S.position.y=1.5+I*.26,c.add(S)}for(let I of[-1,1]){let S=new A(new de(.035,.035,.7,6),s);S.position.set(I*.75,2.35,-.35),S.rotation.x=1.1,S.rotation.z=I*.5,c.add(S)}o.add(c),this.scene.add(o),this.prometheusGroup=o;let p=new ne({color:4861462,roughness:.75,metalness:0}),m=new ne({color:9068076,roughness:.7}),x=new ne({color:14206884,roughness:.7}),g=new ne({color:15909424,roughness:.4}),d=new ke,M=new A(new Ee(.28,10,8),p);M.scale.set(.8,.7,1.5),d.add(M);let _=new A(new Ee(.17,12,10),x);_.position.set(0,.12,.42),d.add(_);let E=new A(new Ee(.2,10,8),m);E.scale.set(.8,.7,1),E.position.set(0,-.08,.18),d.add(E);for(let I of[-1,1]){let S=new A(new Ee(.035,6,6),new ne({color:15909424,roughness:.3}));S.position.set(I*.1,.16,.52),d.add(S)}let T=new A(new Ee(.2,8,6),x);T.scale.set(.9,.15,1.4),T.position.set(0,0,-.62),d.add(T);let b=new A(new _t(.07,.24,6),g);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,d.add(b);let y=new A(new De(.3,.04,.4),m);y.position.set(0,.02,-.55),d.add(y);let v=I=>{let S=new ke;S.position.set(I*.18,.08,0);let G=new A(new Ee(.36,10,6),p);G.scale.set(1.05,.1,.62),G.position.x=I*.38,S.add(G);for(let F=0;F<5;F++){let B=new A(new Ee(.2,8,5),F%2?m:p);B.scale.set(1.9-F*.12,.07,.28),B.position.set(I*(.95+F*.02),-.01,.16-F*.09),B.rotation.y=I*(.1+F*.12),S.add(B)}return d.add(S),S};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(d),this.eagleGroup=d}updatePrometheus(e,t){let n=ii[Ds],s=e.prometheusFlash||0,r=e.prometheusPeck||0,o=e.time,a=(Math.sin(o*1.3)+1)*.5,c=o*1.6,l=2.6-a*1.55-r*.4,h=At(n.x),f=Ht(n.y),u=h+Math.cos(c)*l,p=f+Math.sin(c)*l*.8,m=3.4-a*1.3+Math.sin(o*5)*.12+s*.8;this.eagleGroup.position.set(u,m,p),this.eagleGroup.rotation.y=-c+Math.PI;let x=Math.sin(o*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-x,this.eagleWingR.rotation.z=x,this.eagleGroup.rotation.x=a>.7?Math.sin(o*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(o*40)*.05*s:0}buildLabyrinthSink(){let e=new ke;e.position.set(At(Mn.x),0,Ht(Mn.y));let t=Mn.r*mn,n=new A(new wn(t,28),new pt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new pt({color:14725184,transparent:!0,opacity:.95,blending:Lt,depthWrite:!1});let s=new A(new Mt(t+.06,.07,8,32),new ne({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let o=0;o<=60;o++){let a=o/60,c=a*Math.PI*5,l=t*(1-a*.9);r.push(new k(Math.cos(c)*l,.04,Math.sin(c)*l))}this.labyrinthSpiral=new A(new jn(new Si(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new pr(.16,0);for(let t=0;t<56;t++){let n=new pt({color:16771200,transparent:!0,opacity:0}),s=new A(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}projVec=new k;projectPlayfield(e,t,n=0){let s=this.projVec.set(At(e),n,Ht(t));return s.project(this.camera),{x:(s.x*.5+.5)*this.lastW,y:(-s.y*.5+.5)*this.lastH,visible:s.z>-1&&s.z<1}}spawnBurst(e,t,n,s=8,r=3.5){for(let o=0;o<s;o++){let a=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,a.mesh.position.set(At(e),.7+Math.random()*.6,Ht(t));let c=Math.random()*Math.PI*2,l=2.2+Math.random()*5.2;a.vx=Math.cos(c)*l,a.vy=r+Math.random()*4.5,a.vz=Math.sin(c)*l,a.maxLife=.35+Math.random()*.32,a.life=a.maxLife;let h=a.mesh.material;h.color.setHex(n),h.opacity=1,a.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=lt[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=Ht(e.camY),o=e.camPreset||"high";if(o!==this.camPresetNow&&(this.camPresetNow=o,this.camInit=!1),o==="high")this.camera.fov!==45&&(this.camera.fov=45,this.camera.updateProjectionMatrix()),this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.camSX=0;else{let u=o==="low",p=74;this.camera.fov!==p&&(this.camera.fov=p,this.camera.updateProjectionMatrix());let m=null;for(let v of e.balls)(!m||v.y<m.y)&&(m=v);let x=m?At(m.x):0,g=m?Ht(m.y):r+5,d=m?g*.9+r*.1:r,M=u?12.5:12,_=u?3.8:4.8,E=this.camInit?Math.min(1,t*(u?5.5:4.6)):1;this.camInit=!0;let T=x*(u?.42:.32);this.camSX+=(T-this.camSX)*E;let b=Math.min(d+M,Ht(2500)+12);this.camera.position.set(this.camSX+e.shakeX*.14,_,b+e.shakeY*.14);let y=d-(u?8:6);this.camera.lookAt(this.camSX*.7+e.shakeX*.06,u?1.2:.8,y)}{let u=new k;this.camera.getWorldDirection(u),this.camDebug.preset=o,this.camDebug.x=this.camera.position.x,this.camDebug.y=this.camera.position.y,this.camDebug.z=this.camera.position.z,this.camDebug.fov=this.camera.fov,this.camDebug.pitchDeg=Math.asin(Math.max(-1,Math.min(1,u.y)))*180/Math.PI}this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let u=0;u<this.realmGateMats.length;u++){let p=u===e.activeRealm-1;this.realmGateMats[u].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let u=0;u<e.flippers.length&&u<this.flipperGroups.length;u++)this.flipperGroups[u].rotation.y=-e.flippers[u].angle;for(let u=0;u<this.bumperMeshes.length;u++){let p=this.bumperMeshes[u],m=e.bumperFlash[u]||0,x=1+m*.16;p.group.scale.set(x,1+m*.12,x),p.ringMat.emissiveIntensity=1.25+m*3.8,p.capMat.emissiveIntensity=.8+m*3.2}for(let u=0;u<this.targetMeshes.length;u++){let p=this.targetMeshes[u],m=e.targetDown[u],x=e.targetFlash[u]||0,g=m?-.32:p.baseY;p.group.position.y+=(g-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+x*3.5}for(let u=0;u<this.slingMats.length;u++)this.slingMats[u].emissiveIntensity=1+(e.slingFlash[u]||0)*4;for(let u of this.boostMeshes)u.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let u=0;u<this.rampMats.length;u++){let p=e.rampFlash[u]||0;this.rampMats[u].emissiveIntensity=1.35+Math.sin(e.time*5.5+u)*.35+p*3.5}for(let u of this.zeusGateMats)u.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let u=0;u<this.godStatueGroups.length;u++){let p=this.godStatueGroups[u],m=e.godFlash[u]||0,x=e.activeRealm===p.level,g=e.godAttack,d=!!g&&g.level===p.level&&g.phase!=="idle",M=d&&g.phase==="charge",_=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+u)*.14+m*.25+(d?.55+(M?_*.35:.2):0),p.fig){let E=d?.32:0;p.fig.rotation.x+=(E-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(d?1.12+(M?_*.08:0):1)}p.glowMat.emissiveIntensity=(x?2.1:1.1)+m*3.2+(d?4.5+_*4:0),p.glowMat.emissive.setHex(M?16765514:lt[p.level-1].primary)}for(let u=0;u<this.checkpointMeshes.length;u++){let p=this.checkpointMeshes[u],m=e.checkpointArmed[u],x=e.checkpointFlash[u]||0;p.bar.visible=m||x>.02,p.mat.opacity=m?.58+Math.sin(e.time*5+u)*.16:x*.9,p.mat.emissiveIntensity=(m?1.5:.4)+x*4}this.plungerRod.position.z=Ht(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let a=e.lightningFlash;this.summitLight.intensity=30+a*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,a));for(let u=0;u<this.lightningBolts.length;u++){let p=this.lightningBolts[u].material;p.opacity=a>.05?Math.min(1,a*(.7+.3*Math.sin(e.time*50+u*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(At(c.x),c.z,Ht(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let l=Math.sin(c.wingPhase)*(c.active?.72:.46),h=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-l,this.pegasusWingLOuter.rotation.z=-h,this.pegasusWingRInner.rotation.z=l,this.pegasusWingROuter.rotation.z=h,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);let f=null;for(let u=0;u<this.ballPool.length;u++){let p=this.ballPool[u],m=this.ballShadowPool[u];if(u<e.balls.length){let x=e.balls[u],g=x.z!==void 0&&x.z>.5?x.z:x.pegasusCarry?1.85:x.odysseyCarry?.92:9.5*mn;p.visible=!0;let d=!!e.quest&&e.quest.active;p.material=d?this.v14.heroMaterial():x.gold||x.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(At(x.x),g,Ht(x.y)),u===0&&!x.shooter&&(p.visible=!1),u===0&&(f={x:x.x,y:x.y,vx:x.vx,vy:x.vy,liftY:g,visible:!0}),m.visible=!0,m.position.set(At(x.x)+g*.18,.03,Ht(x.y)+g*.22)}else p.visible=!1,m.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v14.update(e.quest,e.time,t,f),this.v17.update(e.time,t,e.attractorLabyrinthReady!==!1);{let u=e.balls.find(p=>!p.shooter)??null;u&&f?this.achilles.update({x:u.x,y:u.y,vx:u.vx,vy:u.vy,liftY:f.liftY,visible:!0,dashing:!!e.achilles?.dashing,slashSeq:e.achilles?.slashSeq??0,onRamp:!1},e.time,t):this.achilles.hide()}this.v12.update(e,t);for(let u of this.sparks){if(u.life<=0)continue;if(u.life-=t,u.life<=0){u.mesh.visible=!1;continue}u.vy-=12*t,u.mesh.position.x+=u.vx*t,u.mesh.position.y=Math.max(.1,u.mesh.position.y+u.vy*t),u.mesh.position.z+=u.vz*t,u.mesh.rotation.x+=8*t,u.mesh.rotation.y+=6*t;let p=u.life/u.maxLife;u.mesh.material.opacity=p,u.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var sp="wrath_quest_save_v13",rp="wrath_quest_mode_v13",op=3.2,au=3,rM=2,gc=[{id:"might",name:"Olympian Might",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+base hit damage (${25+i*6} dmg)`},{id:"dash",name:"Hero Dash",icon:"\u2604",max:5,costs:[25,50,90,150,240],desc:i=>`+dash force & shorter cooldown (${(op*Math.pow(.94,i)).toFixed(2)}s)`},{id:"hearts",name:"Aegis Hearts",icon:"\u2665",max:3,costs:[40,90,170],desc:i=>`+${i} starting heart${i===1?"":"s"} / drain shield`},{id:"midas",name:"Midas Touch",icon:"\u25C9",max:5,costs:[30,60,110,180,280],desc:i=>`+Drachma multiplier (x${(1+i*.25).toFixed(2)})`}];function oM(){return{drachmas:0,upgrades:{might:0,dash:0,hearts:0,midas:0},bestFloor:1,wins:0}}function Hs(){let i=oM();try{let e=window.localStorage.getItem(sp);if(!e)return i;let t=JSON.parse(e);if(t&&typeof t=="object"){Number.isFinite(t.drachmas)&&(i.drachmas=Math.max(0,Math.floor(t.drachmas))),Number.isFinite(t.bestFloor)&&(i.bestFloor=Math.max(1,Math.min(10,Math.floor(t.bestFloor)))),Number.isFinite(t.wins)&&(i.wins=Math.max(0,Math.floor(t.wins)));let n=t.upgrades||{};for(let s of gc){let r=n[s.id];Number.isFinite(r)&&(i.upgrades[s.id]=Math.max(0,Math.min(s.max,Math.floor(r))))}}}catch{}return i}function ko(i){try{window.localStorage.setItem(sp,JSON.stringify(i))}catch{}}function lu(){try{return window.localStorage.getItem(rp)==="classic"?"classic":"quest"}catch{return"quest"}}function ap(i){try{window.localStorage.setItem(rp,i)}catch{}}function cu(i,e){let t=gc.find(n=>n.id===i);return e>=t.max?null:t.costs[e]}var xc=[{id:"zeus",god:"ZEUS",name:"Chain Lightning",icon:"\u26A1",color:"#7fd8ff",short:"ZEUS",desc:"Hits arc to 2 nearby enemies for bonus damage"},{id:"poseidon",god:"POSEIDON",name:"Tidal Wave",icon:"\u{1F30A}",color:"#3fb8ff",short:"POSEIDON",desc:"Flipper hits release a shockwave damaging nearby foes"},{id:"ares",god:"ARES",name:"Fury",icon:"\u{1F525}",color:"#ff6a2a",short:"ARES",desc:"+40% ball damage and a fiery trail"},{id:"athena",god:"ATHENA",name:"Aegis",icon:"\u{1F6E1}",color:"#ffd166",short:"ATHENA",desc:"Bottom-drain Shield \u2014 saves the ball once per floor"},{id:"hermes",god:"HERMES",name:"Wings",icon:"\u{1FABD}",color:"#ffe27a",short:"HERMES",desc:"-30% Dash cooldown & stronger Dash strike"},{id:"apollo",god:"APOLLO",name:"Sunburst",icon:"\u2600",color:"#ffb733",short:"APOLLO",desc:"+50% Drachma drops & restores +1 Heart"}],Ls=[{floor:1,realm:"HADES",title:"UNDERWORLD",foes:["Shade","Shade","Shade"],boss:"Cerberus",bossIcon:"\u{1F415}",foeIcon:"\u{1F47B}"},{floor:2,realm:"POSEIDON",title:"ABYSSAL SEA",foes:["Sea Serpent","Sea Serpent","Sea Serpent"],boss:"Sea Serpent King",bossIcon:"\u{1F40D}",foeIcon:"\u{1F40D}"},{floor:3,realm:"ARES",title:"WAR FORGE",foes:["Warhound","Warhound","Warhound"],boss:"Cyclops",bossIcon:"\u{1F441}",foeIcon:"\u{1F43A}"},{floor:4,realm:"HERMES",title:"WIND LANES",foes:["Harpy","Harpy","Harpy"],boss:"Minotaur",bossIcon:"\u{1F402}",foeIcon:"\u{1F985}"},{floor:5,realm:"APOLLO",title:"SUN CHARIOT",foes:["Hydra Spawn","Hydra Spawn","Hydra Spawn"],boss:"Lernaean Hydra",bossIcon:"\u{1F409}",foeIcon:"\u{1F432}"},{floor:6,realm:"ARTEMIS",title:"MOON HUNT",foes:["Gorgon Sister","Gorgon Sister","Gorgon Sister"],boss:"Medusa",bossIcon:"\u{1F40D}",foeIcon:"\u{1F5FF}"},{floor:7,realm:"HEPHAESTUS",title:"VOLCANO ANVIL",foes:["Warhound","Warhound","Bronze Bull"],boss:"Bronze Talos",bossIcon:"\u{1F916}",foeIcon:"\u{1F43A}"},{floor:8,realm:"ATHENA",title:"OWL SANCTUARY",foes:["Titan Spawn","Titan Spawn","Titan Spawn"],boss:"Titan",bossIcon:"\u{1F5FF}",foeIcon:"\u{1F5FF}"},{floor:9,realm:"HERA",title:"STORM THRONE",foes:["Olympian Guardian","Olympian Guardian","Olympian Guardian"],boss:"Guardian Captain",bossIcon:"\u{1F6E1}",foeIcon:"\u{1F6E1}"},{floor:10,realm:"ZEUS",title:"OLYMPUS SUMMIT",foes:["Storm Guardian","Storm Guardian","Storm Guardian"],boss:"Zeus's Avatar",bossIcon:"\u26A1",foeIcon:"\u26A1"}];function zo(){return{active:!1,floor:1,phase:"combat",phaseT:0,enemies:[],nextEnemyId:1,gateOpen:!1,gateShatter:0,dashCd:0,dashFlash:0,dashBallId:null,dashTargetId:-1,dashToGate:!1,dashTx:0,dashTy:0,dashT:0,blessings:{zeus:0,poseidon:0,ares:0,athena:0,hermes:0,apollo:0},picker:[],hearts:0,maxHearts:0,shieldReady:!1,runDrachmas:0,floats:[],fx:[],kills:0,trailT:0,flipperLatch:[],flipperWaveCd:0,callout:"",calloutSub:"",calloutT:0,paused:!1,wave:1,wavesTotal:au,waveDelay:0,cursedCd:0,slashSeq:0,stagesCleared:0}}function aM(i){return lt[Math.max(0,Math.min(9,i-1))].yTop}function lp(i){return lt[Math.max(0,Math.min(9,i-1))].yBot}var cp=2e3;function Lr(i){return cp}function lM(i,e){if(i>=10)return 36;let t=1/0;for(let n of e)t=Math.min(t,n.y);return Number.isFinite(t)||(t=aM(i)),Math.max(44,t-95)}function cM(i){let e=[];return ii.forEach((t,n)=>{t.realm===i&&e.push({x:t.x,y:t.y,bumper:n,target:-1,r:t.r})}),gi.forEach((t,n)=>{t.realm===i&&t.kind!=="crown"&&e.push({x:t.x,y:t.y,bumper:-1,target:n,r:16})}),e}var hM={1:[{x:197,y:2110},{x:80,y:2240},{x:314,y:2240}],4:[{x:197,y:1560},{x:88,y:1645},{x:306,y:1645},{x:197,y:1690}],7:[{x:197,y:840},{x:80,y:900},{x:314,y:900}],9:[{x:197,y:330},{x:80,y:420},{x:314,y:420}],10:[{x:197,y:66},{x:197,y:200},{x:150,y:110},{x:244,y:110}]};function hp(i,e){return Math.round((70+i*22)*(1+.3*(e-1)))}function uM(i){return Math.round(240+i*70)}function hu(i,e){i.floor=e,i.wave=1,i.wavesTotal=au,i.waveDelay=0,uu(i,e,1)}function uu(i,e,t){let n=Ls[e-1];i.floor=e,i.wave=t,i.phase="combat",i.phaseT=0,i.gateOpen=!1,i.gateShatter=0,i.enemies=[];let s=cM(e),r=(hM[e]||[]).map(p=>({x:p.x,y:p.y,bumper:-1,target:-1,r:16})),o=[...s];for(let p of r)o.length<4&&o.push(p);let a=0,c=1/0;o.forEach((p,m)=>{let x=Math.abs(p.x-197)+(e===10?p.y:0);x<c&&(c=x,a=m)});let l=o[a],h=o.filter((p,m)=>m!==a),f=(p,m,x,g,d)=>({id:i.nextEnemyId++,name:m,icon:x,x:p.x,y:p.y,hp:g,maxHp:g,boss:d,alive:!0,r:d?p.r+8:p.r+3,hitCd:0,flash:0,deathT:0,bumper:p.bumper,target:p.target,bob:Math.random()*Math.PI*2,armored:!1,armor:0,maxArmor:0,patrol:!1,homeX:p.x,homeY:p.y,regen:0,sinceHit:99,pulseCd:4+Math.random()*2,summoned:!1,wave:t}),u=hp(e,t);if(t>=au){if(l){let m=f(l,n.boss,n.bossIcon,uM(e),!0);m.regen=3+e*.9,e>=6&&(m.armored=!0,m.maxArmor=m.armor=Math.round(40+e*10)),i.enemies.push(m)}let p=e>=4?2:1;for(let m=0;m<Math.min(p,h.length);m++){let x=f(h[m],n.foes[m%n.foes.length],n.foeIcon,Math.round(u*.8),!1);x.bumper<0&&x.target<0&&(x.patrol=!0),i.enemies.push(x)}}else{let p=Math.min(t===1?3:4,Math.max(2,h.length+(l?1:0))),m=t===1?h.concat(l?[l]:[]):(l?[l]:[]).concat(h);for(let x=0;x<p;x++){let g=m[x%m.length],d=f(g,n.foes[x%n.foes.length],n.foeIcon,u,!1);t===2&&(x%2===0||e>=5)&&(d.armored=!0,d.maxArmor=d.armor=Math.round(30+e*8)),d.bumper<0&&d.target<0&&(t===2||e>=3)&&(d.patrol=!0),i.enemies.push(d)}}t===1&&(i.shieldReady=i.blessings.athena>0),cp=lM(e,i.enemies)}function up(i,e){if(i.enemies.length>=6)return null;let t=Ls[i.floor-1],n=Math.random()<.5?-1:1,s=Math.max(62,Math.min(332,e.x+n*70)),r=Math.min(2440,e.y+70),o=Math.round(hp(i.floor,2)*.7),a={id:i.nextEnemyId++,name:t.foes[0],icon:t.foeIcon,x:s,y:r,hp:o,maxHp:o,boss:!1,alive:!0,r:19,hitCd:0,flash:0,deathT:0,bumper:-1,target:-1,bob:0,armored:!1,armor:0,maxArmor:0,patrol:!0,homeX:s,homeY:r,regen:0,sinceHit:99,pulseCd:99,summoned:!1,wave:i.wave};return i.enemies.push(a),a}function dp(i,e){let t=zo();Object.assign(i,t),i.active=!0,i.maxHearts=rM+e.upgrades.hearts,i.hearts=i.maxHearts,hu(i,1),Bi(i,"FLOOR 1 \xB7 HADES","DEFEAT THE SHADES & CERBERUS!",2.2)}function Bi(i,e,t,n=1.8){i.callout=e,i.calloutSub=t,i.calloutT=n}function du(i){return 25+i.upgrades.might*6}function fu(i,e){let t=op*Math.pow(.94,e.upgrades.dash);return i.blessings.hermes>0&&(t*=Math.pow(.7,i.blessings.hermes)),Math.max(.6,t)}function dM(i,e){return(1+e.upgrades.midas*.25)*(1+.5*i.blessings.apollo)}function pu(i){return 1+.4*i.blessings.ares}function Qi(i,e,t,n,s,r=15){i.floats.length>28&&i.floats.shift(),i.floats.push({x:e,y:t,text:n,color:s,life:.95,maxLife:.95,size:r,vy:-46})}function Dr(i,e){i.fx.length>40&&i.fx.shift(),i.fx.push(e)}function yc(i,e,t,n,s){let r=Math.max(1,Math.round(t*dM(i,e)));return e.drachmas+=r,i.runDrachmas+=r,Qi(i,n,s+16,`+${r} \u25C9`,"#ffd75e",13),Dr(i,{kind:"coin",x:n,y:s,x2:n,y2:s,life:.6,maxLife:.6,color:"#ffd75e",r:18}),ko(e),r}function Ec(i,e,t,n,s={}){if(!t.alive)return{killed:!1,dmg:0,crit:!1};let r=s.crit??Math.random()<.14,o=Math.max(1,Math.round(n*(r?1.8:1)));t.sinceHit=0,t.armored&&t.armor>0&&(s.dash?(t.armor=0,Qi(i,t.x,t.y-t.r-30,"SHIELD BROKEN!","#8fe8ff",13)):(t.armor=Math.max(0,t.armor-o),o=Math.max(1,Math.round(o*.35)),Qi(i,t.x+18,t.y-t.r-28,t.armor>0?"BLOCKED":"SHIELD BROKEN!","#8fe8ff",11)),t.armor<=0&&(t.armored=!1)),t.hp=Math.max(0,t.hp-o),t.flash=1,Qi(i,t.x+(Math.random()-.5)*14,t.y-t.r-14,r?`CRIT! -${o}`:`-${o}`,r?"#ffef7a":"#ffffff",r?18:15);let a=!1;if(t.hp<=0&&(a=!0,t.alive=!1,t.deathT=.7,i.kills+=1,yc(i,e,t.boss?14+i.floor*3:4+i.floor,t.x,t.y)),i.blessings.zeus>0&&!s.chain){let c=i.enemies.filter(l=>l.alive&&l.id!==t.id).sort((l,h)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(h.x-t.x,h.y-t.y)).slice(0,2);for(let l of c)Dr(i,{kind:"bolt",x:t.x,y:t.y,x2:l.x,y2:l.y,life:.28,maxLife:.28,color:"#9fe4ff",r:0}),Ec(i,e,l,n*.5*i.blessings.zeus,{chain:!0,crit:!1})}return{killed:a,dmg:o,crit:r}}function Mc(i){return i.enemies.filter(e=>e.alive)}function fp(i){let e=0,t=0,n=0;for(let s of i.enemies)e+=s.hp,t+=s.maxHp,s.alive&&n++;return{hp:e,max:t,alive:n,total:i.enemies.length}}function pp(i){let e=xc.map(t=>t.id);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.sort((t,n)=>i.blessings[t]-i.blessings[n]),e.slice(0,3)}function mp(i,e){i.blessings[e]+=1,e==="athena"&&(i.shieldReady=!0),e==="apollo"&&(i.hearts=Math.min(i.maxHearts,i.hearts+1))}function gp(i,e){for(let t of i.floats)t.life-=e,t.y+=t.vy*e;i.floats=i.floats.filter(t=>t.life>0);for(let t of i.fx)t.life-=e;i.fx=i.fx.filter(t=>t.life>0);for(let t of i.enemies){if(t.flash>0&&(t.flash=Math.max(0,t.flash-e*4)),!t.alive&&t.deathT>0&&(t.deathT=Math.max(0,t.deathT-e)),t.hitCd>0&&(t.hitCd=Math.max(0,t.hitCd-e)),t.sinceHit+=e,t.bob+=e*3,t.alive&&t.patrol){let n=t.bob*.45;t.x=Math.max(52,Math.min(342,t.homeX+Math.sin(n)*46)),t.y=t.homeY+Math.sin(n*2)*22}t.alive&&t.regen>0&&t.sinceHit>2.5&&t.hp<t.maxHp&&(t.hp=Math.min(t.maxHp,t.hp+t.regen*e))}i.dashCd>0&&(i.dashCd=Math.max(0,i.dashCd-e)),i.dashFlash>0&&(i.dashFlash=Math.max(0,i.dashFlash-e*2.5)),i.gateShatter>0&&(i.gateShatter=Math.max(0,i.gateShatter-e*.7)),i.calloutT>0&&(i.calloutT=Math.max(0,i.calloutT-e)),i.flipperWaveCd>0&&(i.flipperWaveCd=Math.max(0,i.flipperWaveCd-e))}function Ki(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function xp(i,e,t,n,s,r,o){let a=Ls[e.floor-1],c=lt[e.floor-1];{let l=Lr(e.floor),h=t(26,l),f=t(368,l);if(h.visible&&f.visible){let u=Math.min(h.x,f.x)*n,p=Math.max(h.x,f.x)*n,m=(h.y+f.y)*.5*n,x=13*n;if(i.save(),e.gateOpen){let g=e.gateShatter;if(g>0){i.globalAlpha=Math.min(1,g*1.4),i.fillStyle="#ffd24a";let d=(1-g)*40*n;i.fillRect(u-d,m-x*.4,(p-u)*.28,x*.8),i.fillRect(p-(p-u)*.28+d,m-x*.4,(p-u)*.28,x*.8)}i.globalAlpha=.9,i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#b6ff9a",i.shadowColor="#3cff7a",i.shadowBlur=8*n,i.fillText("\u25B2 GATE OPEN \u2014 CLIMB! \u25B2",(u+p)*.5,m-10*n)}else{let g=.7+.3*Math.sin(o*5);i.shadowColor="#ffd24a",i.shadowBlur=16*n*g;let d=i.createLinearGradient(0,m-x,0,m+x);d.addColorStop(0,"#fff1b0"),d.addColorStop(.5,"#f2b930"),d.addColorStop(1,"#9c6a10"),i.shadowBlur=0;let M=fp(e),_=e.floor>=10?`FINAL GATE \xB7 ${a.boss.toUpperCase()} `:"GOLDEN GATE \xB7 ",E=`${M.alive} FOE${M.alive===1?"":"S"} LEFT \xB7 ${Math.ceil(M.hp)} HP`;i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`;let T=i.measureText(_+E).width+16*n,b=(u+p)*.5,y=m-x*.5-11*n;i.fillStyle="rgba(12,9,4,0.82)",Ki(i,b-T*.5,y-8*n,T,16*n,8*n),i.fill(),i.strokeStyle="rgba(255,210,90,0.8)",i.lineWidth=1*n,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText(_+E,b,y+.5*n)}i.restore()}}for(let l of e.enemies){let h=t(l.x,l.y);if(!h.visible)continue;let f=h.x*n,u=h.y*n;if(!(u<-40*n||u>r+40*n)){if(i.save(),l.alive){let p=t(l.x+l.r,l.y),m=Math.max(10*n,Math.abs(p.x-h.x)*n);i.strokeStyle=l.boss?"#ff4d6a":c.cssPrimary,i.globalAlpha=.55+.35*Math.sin(l.bob)+l.flash*.4,i.lineWidth=(l.boss?3:2)*n,i.shadowColor=l.flash>0?"#ffffff":l.boss?"#ff3050":c.cssPrimary,i.shadowBlur=(8+l.flash*14)*n,i.beginPath(),i.arc(f,u,m,0,Math.PI*2),i.stroke(),i.shadowBlur=0,l.armored&&l.armor>0&&(i.globalAlpha=.9,i.strokeStyle="#8fe8ff",i.lineWidth=3.2*n,i.setLineDash([6*n,4*n]),i.beginPath(),i.arc(f,u,m+5*n,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.05,l.armor/Math.max(1,l.maxArmor))),i.stroke(),i.setLineDash([])),i.globalAlpha=1;let x=(l.boss?62:46)*n,g=(l.boss?8:6.5)*n,d=f-x*.5;d=Math.max(4*n,Math.min(s-x-26*n,d));let M=u-m-(l.boss?24:19)*n;i.font=`800 ${(l.boss?10.5:9.5)*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="bottom",i.lineWidth=3*n,i.strokeStyle="rgba(0,0,0,0.85)";let _=`${l.armored&&l.armor>0?"\u{1F6E1} ":""}${l.icon} ${l.name.toUpperCase()}`;i.strokeText(_,d+x*.5,M-1.5*n),i.fillStyle=l.boss?"#ffd1d8":"#ffffff",i.fillText(_,d+x*.5,M-1.5*n),i.fillStyle="rgba(5,5,10,0.85)",Ki(i,d-1.5*n,M-1.5*n,x+3*n,g+3*n,(g+3*n)*.5),i.fill();let E=Math.max(0,l.hp/l.maxHp),T=i.createLinearGradient(d,0,d+x,0);l.boss?(T.addColorStop(0,"#ff2d55"),T.addColorStop(1,"#ff8a3d")):(T.addColorStop(0,"#3ddc6a"),T.addColorStop(1,"#b6ff6a")),i.fillStyle=T,E>0&&(Ki(i,d,M,Math.max(g,x*E),g,g*.5),i.fill()),i.strokeStyle=l.boss?"#ffd27a":"rgba(255,255,255,0.75)",i.lineWidth=1*n,Ki(i,d,M,x,g,g*.5),i.stroke(),i.font=`900 ${8*n}px "Helvetica Neue", Arial, sans-serif`,i.textBaseline="middle",i.fillStyle="#ffffff",i.fillText(`${Math.ceil(l.hp)}`,d+x*.5,M+g*.5+.5*n)}else l.deathT>0&&(i.globalAlpha=l.deathT/.7,i.font=`900 ${13*n}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText("\u2726",f,u));i.restore()}}for(let l of e.fx){let h=l.life/l.maxLife;if(i.save(),i.globalAlpha=Math.max(0,h),l.kind==="ring"||l.kind==="coin"){let f=t(l.x,l.y),u=t(l.x+l.r,l.y),p=Math.abs(u.x-f.x)*n*(1.6-h*.6);i.strokeStyle=l.color,i.lineWidth=3*n*h+1,i.beginPath(),i.arc(f.x*n,f.y*n,p,0,Math.PI*2),i.stroke()}else if(l.kind==="bolt"){let f=t(l.x,l.y),u=t(l.x2,l.y2);i.strokeStyle=l.color,i.lineWidth=2.4*n,i.shadowColor=l.color,i.shadowBlur=8*n,i.beginPath();let p=6;for(let m=0;m<=p;m++){let x=m/p,g=m===0||m===p?0:(Math.random()-.5)*10,d=m===0||m===p?0:(Math.random()-.5)*10,M=(f.x+(u.x-f.x)*x+g)*n,_=(f.y+(u.y-f.y)*x+d)*n;m===0?i.moveTo(M,_):i.lineTo(M,_)}i.stroke()}else if(l.kind==="dash"){let f=t(l.x,l.y),u=t(l.x2,l.y2),p=i.createLinearGradient(f.x*n,f.y*n,u.x*n,u.y*n);p.addColorStop(0,"rgba(255,210,80,0)"),p.addColorStop(1,"rgba(255,240,170,0.95)"),i.strokeStyle=p,i.lineWidth=7*n*h+1,i.lineCap="round",i.beginPath(),i.moveTo(f.x*n,f.y*n),i.lineTo(u.x*n,u.y*n),i.stroke()}i.restore()}for(let l of e.floats){let h=t(l.x,l.y);if(!h.visible)continue;let f=l.life/l.maxLife;i.save(),i.globalAlpha=Math.min(1,f*1.6),i.font=`900 ${l.size*n*(1+(1-f)*.15)}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=3.5*n,i.strokeStyle="rgba(0,0,0,0.9)";let u=i.measureText(l.text).width*.5+4*n,p=Math.max(u,Math.min(s-u-22*n,h.x*n));i.strokeText(l.text,p,h.y*n),i.fillStyle=l.color,i.fillText(l.text,p,h.y*n),i.restore()}}function yp(i,e,t,n,s,r){let o=Ls[e.floor-1],a=lt[e.floor-1];i.save();let c=150*t,l=50*t,h=6*t,f=36*t;i.fillStyle="rgba(8,9,16,0.8)",Ki(i,h,f,c,l,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.lineWidth=1.2*t,i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font=`900 ${12*t}px Georgia, serif`,i.fillStyle="#ffe28a",i.fillText(`FLOOR ${e.floor}/10`,h+8*t,f+12*t);{let m=e.wave>=e.wavesTotal,x=m?`BOSS WAVE ${e.wave}/${e.wavesTotal}`:`WAVE ${e.wave}/${e.wavesTotal}`;i.textAlign="right",i.font=`900 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=m?"#ff7a8a":"#9fe8ff",i.fillText(x,h+c-8*t,f+12*t),i.textAlign="left"}i.font=`800 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=a.cssPrimary,i.fillText(`${o.realm} \xB7 ${o.title}`,h+8*t,f+25*t);{let m=fp(e),x=m.max>0?1-m.hp/m.max:1,g=e.phase==="combat"?Math.min(1,(e.wave-1+x)/e.wavesTotal):1,d=h+8*t,M=f+l-5*t,_=c-16*t,E=3.5*t;i.fillStyle="rgba(255,255,255,0.16)",Ki(i,d,M,_,E,E*.5),i.fill(),i.fillStyle=e.wave>=e.wavesTotal?"#ff5a72":"#5fd0ff",g>0&&(Ki(i,d,M,Math.max(E,_*g),E,E*.5),i.fill());for(let T=1;T<e.wavesTotal;T++)i.fillStyle="rgba(0,0,0,0.7)",i.fillRect(d+_*T/e.wavesTotal-.5*t,M-1*t,1*t,E+2*t)}i.font=`900 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let u=h+8*t;for(let m=0;m<e.maxHearts;m++)i.fillStyle=m<e.hearts?"#ff4d6a":"rgba(255,255,255,0.22)",i.fillText("\u2665",u,f+39*t),u+=11*t;e.blessings.athena>0&&(i.fillStyle=e.shieldReady?"#ffd166":"rgba(255,255,255,0.25)",i.fillText("\u{1F6E1}",u+2*t,f+39*t)),i.textAlign="right";let p=xc.filter(m=>e.blessings[m.id]>0);if(p.length){let m=h,x=f+l+5*t;i.textAlign="left";for(let g of p){let d=`${g.icon}${e.blessings[g.id]>1?"x"+e.blessings[g.id]:""}`;i.font=`800 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let M=i.measureText(d).width+10*t;i.fillStyle="rgba(8,9,16,0.78)",Ki(i,m,x,M,18*t,9*t),i.fill(),i.strokeStyle=g.color,i.lineWidth=1*t,i.stroke(),i.fillStyle="#ffffff",i.textBaseline="middle",i.fillText(d,m+5*t,x+9.5*t),m+=M+4*t}}if(e.calloutT>0&&e.callout&&e.phase!=="blessing"){let m=Math.min(1,e.calloutT*1.8);i.globalAlpha=m;let x=s*.33,g=Math.min(n-44*t,310*t),d=50*t;i.fillStyle="rgba(8, 9, 16, 0.84)",i.strokeStyle="#ffd24a",i.lineWidth=1.8*t,Ki(i,(n-g)*.5,x-d*.5,g,d,10*t),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.font=`900 ${15*t}px Georgia, serif`,i.fillText(e.callout,n*.5,x-9*t),i.fillStyle="#f4ebd0",i.font=`700 ${10.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillText(e.calloutSub,n*.5,x+11*t),i.globalAlpha=1}i.restore()}var Fi=Yo(Vo()),Br=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],fs=Br[0].length,Nr=Br.length;function bp({onExit:i}){let e=Zt(null),t=Zt({x:0,y:0,active:!1}),n=Zt({x:0,y:0,active:!1,ox:0,oy:0}),s=Zt({x:0,y:0}),r=Zt(!1),o=Zt(i);o.current=i;let[a,c]=Fn("unknown"),[l,h]=Fn(25);Oi(()=>{let g=_=>{if(_.beta==null&&_.gamma==null)return;let E=_.gamma??0,T=_.beta??0;t.current.x=Math.max(-1,Math.min(1,E/22)),t.current.y=Math.max(-1,Math.min(1,(T-45)/22)),t.current.active=!0,c(b=>b==="on"?b:"on")},d=window.DeviceOrientationEvent;return!!d&&typeof d.requestPermission=="function"?c("needs"):d&&window.addEventListener("deviceorientation",g),window.__labOrient=g,()=>window.removeEventListener("deviceorientation",g)},[]);let f=()=>{let g=window.DeviceOrientationEvent;g&&typeof g.requestPermission=="function"?g.requestPermission().then(d=>{if(d==="granted"){let M=window.__labOrient;window.addEventListener("deviceorientation",M),c("on")}else c("denied")}).catch(()=>c("denied")):c("on")};Oi(()=>{let g={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},d=new Set,M=()=>{let T=0,b=0;d.forEach(y=>{let v=g[y];v&&(T+=v[0],b+=v[1])}),s.current={x:Math.max(-1,Math.min(1,T)),y:Math.max(-1,Math.min(1,b))}},_=T=>{g[T.code]&&(d.add(T.code),M(),T.preventDefault())},E=T=>{g[T.code]&&(d.delete(T.code),M())};return window.addEventListener("keydown",_),window.addEventListener("keyup",E),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",E)}},[]),Oi(()=>{let g=e.current;if(!g)return;let d=g.getContext("2d");if(!d)return;let M={c:1,r:1},_={c:fs-2,r:Nr-2};for(let W=0;W<Nr;W++)for(let U=0;U<fs;U++)Br[W][U]==="S"&&(M={c:U,r:W}),Br[W][U]==="E"&&(_={c:U,r:W});let E={x:M.c+.5,y:M.r+.5,vx:0,vy:0},T=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],y=0,v={x:b[0].x,y:b[0].y,stun:0},I=0,S=performance.now(),G=S,F=25,B=(W,U)=>W<0||U<0||W>=fs||U>=Nr||Br[U][W]==="#",Z=()=>{let W=Math.floor(E.x-T),U=Math.floor(E.x+T),q=Math.floor(E.y-T),J=Math.floor(E.y+T);for(let ue=q;ue<=J;ue++)for(let Te=W;Te<=U;Te++){if(!B(Te,ue))continue;let Be=Math.max(Te,Math.min(E.x,Te+1)),j=Math.max(ue,Math.min(E.y,ue+1)),ae=E.x-Be,Re=E.y-j,Ae=Math.hypot(ae,Re);if(Ae<T)if(Ae>1e-6){let Se=ae/Ae,Ue=Re/Ae;E.x=Be+Se*T,E.y=j+Ue*T;let at=E.vx*Se+E.vy*Ue;at<0&&(E.vx-=1.4*at*Se,E.vy-=1.4*at*Ue)}else{let Se=E.x-Te,Ue=Te+1-E.x,at=E.y-ue,et=ue+1-E.y,ct=Math.min(Se,Ue,at,et);ct===Se?(E.x=Te-T,E.vx=-Math.abs(E.vx)*.4):ct===Ue?(E.x=Te+1+T,E.vx=Math.abs(E.vx)*.4):ct===at?(E.y=ue-T,E.vy=-Math.abs(E.vy)*.4):(E.y=ue+1+T,E.vy=Math.abs(E.vy)*.4)}}},H=W=>{r.current||(r.current=!0,o.current(W))},z=W=>{let U=Math.min(.033,Math.max(.001,(W-S)/1e3));S=W;let q=(W-G)/1e3,J=Math.max(0,25-q);Math.ceil(J)!==F&&(F=Math.ceil(J),h(F)),J<=0&&H(!0);let ue=0,Te=0;t.current.active&&(ue+=t.current.x,Te+=t.current.y),n.current.active&&(ue+=n.current.x,Te+=n.current.y),ue+=s.current.x,Te+=s.current.y,ue=Math.max(-1.4,Math.min(1.4,ue)),Te=Math.max(-1.4,Math.min(1.4,Te));let Be=9.5;E.vx+=ue*Be*U,E.vy+=Te*Be*U;let j=Math.exp(-2.2*U);E.vx*=j,E.vy*=j;let ae=Math.hypot(E.vx,E.vy);ae>5.5&&(E.vx*=5.5/ae,E.vy*=5.5/ae);let Re=3;for(let fe=0;fe<Re;fe++)E.x+=E.vx*U/Re,E.y+=E.vy*U/Re,Z();v.stun>0&&(v.stun-=U);let Ae=b[(y+1)%b.length],Se=Ae.x-v.x,Ue=Ae.y-v.y,at=Math.hypot(Se,Ue);at<.08?y=(y+1)%b.length:(v.x+=Se/at*1.15*U,v.y+=Ue/at*1.15*U);let et=Math.hypot(E.x-v.x,E.y-v.y);if(et<.62&&v.stun<=0){let fe=et>1e-4?(E.x-v.x)/et:0,ve=et>1e-4?(E.y-v.y)/et:-1;E.vx=fe*4.2,E.vy=ve*4.2,v.stun=.8}Math.hypot(E.x-(_.c+.5),E.y-(_.r+.5))<.42&&H(!0);let ct=Math.min(window.devicePixelRatio||1,2),Fe=g.clientWidth,X=g.clientHeight;(g.width!==Math.floor(Fe*ct)||g.height!==Math.floor(X*ct))&&(g.width=Math.floor(Fe*ct),g.height=Math.floor(X*ct)),d.setTransform(ct,0,0,ct,0,0),d.fillStyle="#050407",d.fillRect(0,0,Fe,X);let $=Math.min((Fe-24)/fs,(X-150)/Nr),oe=(Fe-$*fs)/2,le=92+Math.max(0,(X-150-$*Nr)/2),Q=q;for(let fe=0;fe<Nr;fe++)for(let ve=0;ve<fs;ve++){let $e=oe+ve*$,it=le+fe*$;if(Br[fe][ve]==="#"){let gt=d.createLinearGradient($e,it,$e,it+$);gt.addColorStop(0,"#4a4036"),gt.addColorStop(1,"#241d17"),d.fillStyle=gt,d.fillRect($e,it,$+.5,$+.5),d.strokeStyle="rgba(0,0,0,0.55)",d.lineWidth=1,d.strokeRect($e+.5,it+.5,$-1,$-1),d.fillStyle="rgba(255,220,160,0.06)",d.fillRect($e+2,it+2,$-4,$*.18)}else d.fillStyle=(fe+ve)%2===0?"#1a1512":"#171310",d.fillRect($e,it,$+.5,$+.5)}for(let[fe,ve]of[[0,2],[fs-1,4],[0,8],[fs-1,10],[5,0]]){let $e=oe+(fe+.5)*$,it=le+(ve+.5)*$,gt=.75+.25*Math.sin(Q*13+fe*2+ve),P=d.createRadialGradient($e,it,1,$e,it,$*2.2*gt);P.addColorStop(0,"rgba(255,170,60,0.55)"),P.addColorStop(1,"rgba(255,120,20,0)"),d.fillStyle=P,d.beginPath(),d.arc($e,it,$*2.2*gt,0,Math.PI*2),d.fill(),d.fillStyle=`rgba(255,${Math.floor(190+40*gt)},90,0.95)`,d.beginPath(),d.ellipse($e,it-2,$*.12,$*.22*gt,0,0,Math.PI*2),d.fill()}{let fe=oe+(_.c+.5)*$,ve=le+(_.r+.5)*$,$e=.8+.2*Math.sin(Q*5),it=d.createRadialGradient(fe,ve,1,fe,ve,$*1.1);it.addColorStop(0,`rgba(255,236,150,${.95*$e})`),it.addColorStop(.6,"rgba(255,190,60,0.55)"),it.addColorStop(1,"rgba(255,170,40,0)"),d.fillStyle=it,d.beginPath(),d.arc(fe,ve,$*1.1,0,Math.PI*2),d.fill(),d.strokeStyle="#ffe27a",d.lineWidth=3,d.beginPath(),d.arc(fe,ve,$*.38,0,Math.PI*2),d.stroke(),d.save(),d.translate(fe,ve),d.rotate(Q*1.8),d.strokeStyle="rgba(255,245,200,0.8)",d.lineWidth=2,d.beginPath(),d.arc(0,0,$*.26,0,Math.PI*1.3),d.stroke(),d.restore()}{let fe=oe+v.x*$,ve=le+v.y*$,$e=d.createRadialGradient(fe,ve,1,fe,ve,$*.7);$e.addColorStop(0,"rgba(10,0,0,0.95)"),$e.addColorStop(.7,"rgba(60,10,10,0.55)"),$e.addColorStop(1,"rgba(80,0,0,0)"),d.fillStyle=$e,d.beginPath(),d.arc(fe,ve,$*.7,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(210,180,140,0.75)",d.lineWidth=2.5,d.beginPath(),d.arc(fe-$*.2,ve-$*.18,$*.16,Math.PI*.9,Math.PI*1.9),d.stroke(),d.beginPath(),d.arc(fe+$*.2,ve-$*.18,$*.16,Math.PI*1.1,Math.PI*2.1),d.stroke(),d.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",d.beginPath(),d.arc(fe-$*.1,ve-$*.05,$*.045,0,Math.PI*2),d.fill(),d.beginPath(),d.arc(fe+$*.1,ve-$*.05,$*.045,0,Math.PI*2),d.fill()}{let fe=oe+E.x*$,ve=le+E.y*$,$e=T*$;d.fillStyle="rgba(0,0,0,0.45)",d.beginPath(),d.ellipse(fe+2,ve+3,$e,$e*.8,0,0,Math.PI*2),d.fill();let it=d.createRadialGradient(fe-$e*.35,ve-$e*.4,$e*.1,fe,ve,$e);it.addColorStop(0,"#ffffff"),it.addColorStop(.35,"#f1d59a"),it.addColorStop(.75,"#b8862f"),it.addColorStop(1,"#5a3d12"),d.fillStyle=it,d.beginPath(),d.arc(fe,ve,$e,0,Math.PI*2),d.fill()}n.current.active&&(d.strokeStyle="rgba(255,220,140,0.5)",d.lineWidth=2,d.beginPath(),d.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),d.stroke()),I=requestAnimationFrame(z)};return I=requestAnimationFrame(z),()=>cancelAnimationFrame(I)},[]);let u=g=>{g.preventDefault(),g.stopPropagation();try{g.currentTarget.setPointerCapture(g.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:g.clientX,oy:g.clientY}},p=g=>{if(!n.current.active)return;g.stopPropagation();let d=(g.clientX-n.current.ox)/60,M=(g.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,d)),n.current.y=Math.max(-1,Math.min(1,M))},m=g=>{g.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},x={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Fi.jsxs)("div",{onPointerDown:u,onPointerMove:p,onPointerUp:m,onPointerCancel:m,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Fi.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Fi.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Fi.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Fi.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",l,"s"]})]}),(0,Fi.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[a!=="on"&&(0,Fi.jsx)("button",{style:x,onPointerDown:g=>{g.stopPropagation(),f()},children:a==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Fi.jsx)("button",{style:{...x,opacity:.8},onPointerDown:g=>{g.stopPropagation(),r.current||(r.current=!0,o.current(!0))},children:"Escape"})]})]})}var mM={sparta:{clip:"sparta",speaker:"LEONIDAS \xB7 THE HOT GATES",quote:"\u201CTHIS IS SPARTA! Shields locked \u2014 push them back!\u201D",cooldown:12},floor1_hades:{clip:"floor1_hades",speaker:"HADES \xB7 CHAPTER 1",quote:"\u201CPay the ferryman, mortal. Cerberus guards the gates of the Underworld!\u201D",cooldown:20},floor2_poseidon:{clip:"floor2_poseidon",speaker:"POSEIDON \xB7 CHAPTER 2",quote:"\u201CBy the trident! Sail for Ithaca \u2014 if the Abyssal Sea lets you survive!\u201D",cooldown:20},floor3_ares:{clip:"floor3_ares",speaker:"ARES \xB7 CHAPTER 3",quote:"\u201CBlood and bronze! Prove your might in the War Forge of Ares!\u201D",cooldown:20},floor4_hermes:{clip:"floor4_hermes",speaker:"HERMES \xB7 CHAPTER 4",quote:"\u201CToo slow, hero! Catch the wind of Olympus if you can!\u201D",cooldown:20},floor5_apollo:{clip:"floor5_apollo",speaker:"APOLLO \xB7 CHAPTER 5",quote:"\u201CFace the blinding fire of the Sun Chariot!\u201D",cooldown:20},floor6_artemis:{clip:"floor6_artemis",speaker:"HERCULES \xB7 CHAPTER 6",quote:"\u201CCut one head, two more rise \u2014 strike with the strength of Hercules!\u201D",cooldown:20},floor7_hephaestus:{clip:"floor7_hephaestus",speaker:"HEPHAESTUS \xB7 CHAPTER 7",quote:"\u201CForged in fire and thunder! Let's see if your armor holds!\u201D",cooldown:20},floor8_athena:{clip:"floor8_athena",speaker:"ATHENA \xB7 CHAPTER 8",quote:"\u201CThe walls of Troy stand before you... beware the wooden horse!\u201D",cooldown:20},floor9_hera:{clip:"floor9_hera",speaker:"HERA \xB7 CHAPTER 9",quote:"\u201CYou have battled through legends, hero \u2014 now prove you are worthy of Olympus!\u201D",cooldown:20},floor10_zeus:{clip:"floor10_zeus",speaker:"ZEUS \xB7 CHAPTER 10",quote:"\u201CI am the King of the Gods! Face the wrath of Zeus!\u201D",cooldown:20},odyssey_sail:{clip:"odyssey_sail",speaker:"ODYSSEUS \xB7 THE VOYAGE HOME",quote:"\u201CAll aboard for Ithaca! Hold fast!\u201D",cooldown:12},victory_olympus:{clip:"victory_olympus",speaker:"THE ORACLE \xB7 OLYMPUS CONQUERED",quote:"\u201CMount Olympus is yours! Your legend will echo for eternity!\u201D",cooldown:20}},bc=["floor1_hades","floor2_poseidon","floor3_ares","floor4_hermes","floor5_apollo","floor6_artemis","floor7_hephaestus","floor8_athena","floor9_hera","floor10_zeus"],mu={hit_cerberus:{clip:"hit_cerberus",speaker:"CERBERUS \xB7 HOUND OF HADES",quote:"\u201CThree heads! One doom for you, mortal!\u201D",cooldown:5},hit_shades:{clip:"hit_shades",speaker:"UNDERWORLD SHADES",quote:"\u201CCold hands... stay with us in the dark...\u201D",cooldown:5},hit_charon:{clip:"hit_charon",speaker:"CHARON \xB7 FERRYMAN OF THE STYX",quote:"\u201CPay the ferryman... or drift forever.\u201D",cooldown:6},hit_hades:{clip:"hit_hades",speaker:"HADES \xB7 LORD OF THE DEAD",quote:"\u201CThe Underworld claims all who fall.\u201D",cooldown:5},hit_poseidon:{clip:"hit_poseidon",speaker:"POSEIDON \xB7 LORD OF THE SEA",quote:"\u201CThe sea remembers every insult!\u201D",cooldown:5},hit_serpent:{clip:"hit_serpent",speaker:"SEA SERPENT",quote:"\u201CThe deep will swallow you whole!\u201D",cooldown:5},hit_cyclops:{clip:"hit_cyclops",speaker:"CYCLOPS",quote:"\u201CNobody escapes my cave, little one!\u201D",cooldown:5},hit_ares:{clip:"hit_ares",speaker:"ARES \xB7 GOD OF WAR",quote:"\u201CBleed for the god of war!\u201D",cooldown:5},hit_spartans:{clip:"hit_spartans",speaker:"THE 300 SPARTANS",quote:"\u201CHold the line! Spartans, push!\u201D",cooldown:6},hit_hermes:{clip:"hit_hermes",speaker:"HERMES \xB7 MESSENGER OF THE GODS",quote:"\u201CToo slow, little hero! Catch me!\u201D",cooldown:5},hit_harpy:{clip:"hit_harpy",speaker:"HARPY",quote:"\u201CSkreee! The winds are mine!\u201D",cooldown:5},hit_minotaur:{clip:"hit_minotaur",speaker:"MINOTAUR \xB7 THE LABYRINTH",quote:"\u201CYou will never leave my labyrinth!\u201D",cooldown:5},hit_apollo:{clip:"hit_apollo",speaker:"APOLLO \xB7 GOD OF THE SUN",quote:"\u201CBurn beneath the fire of the sun!\u201D",cooldown:5},hit_hydra:{clip:"hit_hydra",speaker:"LERNAEAN HYDRA",quote:"\u201CCut one head, and two more rise!\u201D",cooldown:5},hit_hercules:{clip:"hit_hercules",speaker:"HERCULES",quote:"\u201CFeel the strength of Hercules!\u201D",cooldown:5},hit_artemis:{clip:"hit_artemis",speaker:"ARTEMIS \xB7 GODDESS OF THE HUNT",quote:"\u201CMy silver arrow never misses.\u201D",cooldown:5},hit_medusa:{clip:"hit_medusa",speaker:"MEDUSA \xB7 THE GORGON",quote:"\u201CLook into my eyes, hero... and turn to stone!\u201D",cooldown:5},hit_hephaestus:{clip:"hit_hephaestus",speaker:"HEPHAESTUS \xB7 GOD OF THE FORGE",quote:"\u201CForged on my anvil! Feel the heat!\u201D",cooldown:5},hit_talos:{clip:"hit_talos",speaker:"TALOS \xB7 THE BRONZE GIANT",quote:"\u201CBronze does not yield!\u201D",cooldown:5},hit_trojan:{clip:"hit_trojan",speaker:"THE TROJAN HORSE \xB7 THE GREEKS",quote:"\u201CGreeks! Out of the horse! For Troy!\u201D",cooldown:6},hit_achilles:{clip:"hit_achilles",speaker:"ACHILLES \xB7 CHAMPION OF THE GREEKS",quote:"\u201CAchilles strikes! No mortal stands before me!\u201D",cooldown:5},hit_hector:{clip:"hit_hector",speaker:"HECTOR \xB7 PRINCE OF TROY",quote:"\u201CHector of Troy stands firm!\u201D",cooldown:5},hit_athena:{clip:"hit_athena",speaker:"ATHENA \xB7 GODDESS OF WISDOM",quote:"\u201CWisdom is the sharpest weapon, hero.\u201D",cooldown:5},hit_titans:{clip:"hit_titans",speaker:"THE TITANS",quote:"\u201CThe Titans rise again!\u201D",cooldown:5},hit_kronos:{clip:"hit_kronos",speaker:"KRONOS \xB7 TITAN OF TIME",quote:"\u201CTime devours every hero.\u201D",cooldown:6},hit_hera:{clip:"hit_hera",speaker:"HERA \xB7 QUEEN OF OLYMPUS",quote:"\u201CBow before the Queen of Olympus!\u201D",cooldown:5},hit_zeus:{clip:"hit_zeus",speaker:"ZEUS \xB7 KING OF THE GODS",quote:"\u201CKneel! The thunder answers to me!\u201D",cooldown:5},hit_odysseus:{clip:"hit_odysseus",speaker:"ODYSSEUS \xB7 KING OF ITHACA",quote:"\u201CNo one outwits Odysseus, hero!\u201D",cooldown:5},hit_sirens:{clip:"hit_sirens",speaker:"THE SIRENS",quote:"\u201CCome closer, sailor... stay with us forever...\u201D",cooldown:6},hit_prometheus:{clip:"hit_prometheus",speaker:"PROMETHEUS \xB7 CHAINED TITAN",quote:"\u201CThe eagle takes its due... endure, hero.\u201D",cooldown:6},achilles_dash:{clip:"achilles_dash",speaker:"ACHILLES \xB7 HERO DASH",quote:"\u201CFor glory!\u201D",cooldown:4},achilles_strike:{clip:"achilles_strike",speaker:"ACHILLES",quote:"\u201CFall before me! Hah!\u201D",cooldown:4.5}},_p=Object.keys(mu),Fr=["sparta",...bc,"odyssey_sail","victory_olympus",..._p],gM=3.8,xM="17";function Wo(i){return new URL("./voices/"+i+".mp3?v="+xM,window.location.href).href}var _c=class{audios=new Map;current=null;currentClip=null;unlocked=!1;lastFired=new Map;floorSpoken=new Set;listeners=new Set;bannerTimer=null;soundOn;banner={clip:null,speaker:"",quote:"",visible:!1,seq:0};log=[];installed=!1;constructor(e){this.soundOn=e}installUnlock(){if(this.installed||typeof window>"u")return;this.installed=!0;let e=()=>this.unlock(),t={capture:!0,passive:!0};window.addEventListener("pointerdown",e,t),window.addEventListener("touchstart",e,t),window.addEventListener("touchend",e,t),window.addEventListener("mousedown",e,t),window.addEventListener("keydown",e,t)}getAudio(e){let t=this.audios.get(e);return t||(t=document.createElement("audio"),t.preload="auto",t.src=Wo(e),t.playsInline=!0,t.setAttribute("playsinline",""),this.audios.set(e,t)),t}preloadAll(){for(let e of Fr)try{this.getAudio(e).load()}catch{}}unlock(){if(!this.unlocked){this.unlocked=!0;for(let e of Fr){let t=this.getAudio(e);try{t.muted=!0;let n=t.play(),s=()=>{if(!(this.current===t&&!t.paused&&!t.muted)){if(this.current===t&&t.muted){t.muted=!1;return}try{t.pause(),t.currentTime=0}catch{}t.muted=!1}};n&&typeof n.then=="function"?n.then(s).catch(()=>{this.current!==t&&(t.muted=!1)}):s()}catch{t.muted=!1}}}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(){for(let e of this.listeners)e(this.banner)}stopVoice(){if(this.current)try{this.current.pause(),this.current.currentTime=0}catch{}this.current=null,this.currentClip=null}hideBanner(){this.bannerTimer!==null&&(window.clearTimeout(this.bannerTimer),this.bannerTimer=null),this.banner.visible&&(this.banner={...this.banner,visible:!1},this.emit())}resetRun(){this.pendingFloor=null,this.floorSpoken.clear(),this.stopVoice(),this.hideBanner()}now(){return performance.now()/1e3}note(e,t,n){this.log.push({clip:e,at:+this.now().toFixed(2),played:t,reason:n}),this.log.length>60&&this.log.shift()}trigger(e,t){let n=mM[e]??mu[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(!t?.force&&r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"cooldown"),!1;if(this.lastFired.set(e,s),this.bannerTimer!==null&&window.clearTimeout(this.bannerTimer),this.banner={clip:e,speaker:n.speaker,quote:n.quote,visible:!0,seq:this.banner.seq+1},this.emit(),this.bannerTimer=window.setTimeout(()=>{this.bannerTimer=null,this.hideBanner()},gM*1e3),this.stopVoice(),!this.soundOn())return this.note(e,!1,"sound-off"),!0;let o=this.getAudio(e);try{o.muted=!1,o.volume=1;try{o.currentTime=0}catch{}this.current=o,this.currentClip=e;let a=o.play();a&&typeof a.catch=="function"?a.then(()=>this.note(e,!0,"played")).catch(c=>this.note(e,!1,"play-blocked:"+String(c?.name??c))):this.note(e,!0,"played")}catch(a){this.note(e,!1,"error:"+String(a))}return!0}pendingFloor=null;pendingTimer=null;enterFloor(e,t=!1){let n=Math.max(1,Math.min(10,Math.round(e)));return!t&&this.floorSpoken.has(n)?!1:(this.floorSpoken.add(n),this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail")?(this.pendingFloor=n,this.schedulePending(),this.note(bc[n-1],!1,"deferred-after-"+this.currentClip),!1):this.trigger(bc[n-1],{force:!0}))}schedulePending(){this.pendingTimer===null&&(this.pendingTimer=window.setTimeout(()=>{if(this.pendingTimer=null,this.pendingFloor===null)return;if(this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail")){this.schedulePending();return}let e=this.pendingFloor;this.pendingFloor=null,this.trigger(bc[e-1],{force:!0})},400))}leaveFloor(e){this.floorSpoken.delete(Math.round(e))}isSpeaking(){return!!this.current&&!this.current.paused&&!this.current.ended}hit(e,t){let n=mu[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"hit-cooldown"),!1;if(this.isSpeaking()){let o=!!this.currentClip&&_p.includes(this.currentClip);if(!(t?.priority&&o))return this.note(e,!1,"voice-busy:"+this.currentClip),!1}return!t?.priority&&s-this.lastBarkAt<.9?(this.note(e,!1,"bark-spacing"),!1):(this.lastBarkAt=s,this.hitCount++,this.lastHitClip=e,this.trigger(e,{force:!0}))}lastBarkAt=-10;hitCount=0;lastHitClip=null;debug(){return{unlocked:this.unlocked,soundOn:this.soundOn(),banner:{...this.banner},currentClip:this.currentClip,hitCount:this.hitCount,lastHitClip:this.lastHitClip,speaking:!!this.current&&!this.current.paused,loaded:Fr.map(e=>{let t=this.audios.get(e);return{clip:e,src:t?.src??Wo(e),readyState:t?.readyState??0}}),log:[...this.log]}}};var Ye=Yo(Vo()),wp="wrath_cam_preset_v14",Tc=.54,gu=["ball","low","high"];function Tp(){try{let i=window.localStorage.getItem(wp);if(i==="ball"||i==="low"||i==="high")return i}catch{}return"ball"}function yM(i){try{window.localStorage.setItem(wp,i)}catch{}}function EM(i){let t={2:{x:197,y:2160},3:{x:197,y:1880},4:{x:197,y:1690},5:{x:197,y:1390},6:{x:197,y:1100},7:{x:197,y:880},8:{x:197,y:680},9:{x:197,y:380},10:{x:197,y:200}}[i]||{x:197,y:1200};return{x:t.x,y:t.y,r:62}}var MM=[{clip:"hit_charon",x:118,y:2446,r:62},{clip:"hit_kronos",x:330,y:2196,r:50},{clip:"hit_hercules",x:Oo.x,y:Oo.y,r:52},{clip:"hit_titans",x:58,y:1110,r:50},{clip:"hit_titans",x:320,y:880,r:50},{clip:"hit_trojan",x:Cs.x,y:Cs.y,r:54},{clip:"hit_achilles",x:$i.x-30,y:$i.y-20,r:40},{clip:"hit_hector",x:$i.x-10,y:$i.y+30,r:44},{clip:"hit_odysseus",x:Fo.x,y:Fo.y,r:52}],vM={0:"hit_cerberus",1:"hit_cerberus",2:"hit_poseidon",3:"hit_serpent",4:"hit_serpent",5:"hit_ares",6:"hit_cyclops",7:"hit_hermes",8:"hit_prometheus",9:"hit_apollo",10:"hit_artemis",11:"hit_artemis",12:"hit_hydra",13:"hit_hephaestus",14:"hit_talos",15:"hit_athena",16:"hit_athena",17:"hit_trojan",18:"hit_hera",19:"hit_hera",20:"hit_zeus",21:"hit_zeus"};function Sp(i,e){let t=i.toLowerCase();return t.includes("cerberus")?"hit_cerberus":t.includes("shade")?"hit_shades":t.includes("sea serpent")?"hit_serpent":t.includes("hydra")?"hit_hydra":t.includes("cyclops")?"hit_cyclops":t.includes("hound")?"hit_ares":t.includes("harpy")?"hit_harpy":t.includes("minotaur")?"hit_minotaur":t.includes("medusa")||t.includes("gorgon")?"hit_medusa":t.includes("talos")||t.includes("bull")?"hit_talos":t.includes("titan")?"hit_titans":t.includes("zeus")?"hit_zeus":t.includes("guardian")?e?"hit_hera":"hit_athena":"hit_ares"}var bM=es.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function _M(i,e){let t=es[i],n=bM[i],s=Math.max(0,Math.min(n.total,e));for(let o=1;o<n.cum.length;o++)if(s<=n.cum[o]||o===n.cum.length-1){let a=Math.max(1e-4,n.cum[o]-n.cum[o-1]),c=Math.max(0,Math.min(1,(s-n.cum[o-1])/a)),l=t.points3d[o-1],h=t.points3d[o];return{x:l.x+(h.x-l.x)*c,y:l.y+(h.y-l.y)*c,z:l.z+(h.z-l.z)*c,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var yu=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let o=t+r*.065,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.13,o),c.gain.exponentialRampToValueAtTime(.001,o+.24),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.14,r),a.gain.exponentialRampToValueAtTime(.001,r+.36),o.connect(a),a.connect(this.ctx.destination),o.start(r),o.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let o=this.ctx.createGain();o.gain.setValueAtTime(.32,e),o.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let o=t+r*.06,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.14,o),c.gain.exponentialRampToValueAtTime(.001,o+.25),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let o=lt[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?o*2:o*.75,n),s.frequency.exponentialRampToValueAtTime(t?o*.55:o*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let o=t+r*.12,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=e?"triangle":"sine",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.14,o),c.gain.exponentialRampToValueAtTime(.001,o+.3),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++){let c=a/this.ctx.sampleRate;n[a]=(Math.random()*2-1)*Math.exp(-c*26)*.6+Math.sin(2*Math.PI*1860*c)*Math.exp(-c*14)*.25+Math.sin(2*Math.PI*2740*c)*Math.exp(-c*18)*.18}let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let o=this.ctx.createGain();o.gain.setValueAtTime(.5,e),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(e),[98,98,130.8].forEach((a,c)=>{if(!this.ctx)return;let l=e+.05+c*.13,h=this.ctx.createOscillator(),f=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(a,l),h.frequency.linearRampToValueAtTime(a*.94,l+.11),f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(.16,l+.02),f.gain.exponentialRampToValueAtTime(.001,l+.12);let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=700,h.connect(u),u.connect(f),f.connect(this.ctx.destination),h.start(l),h.stop(l+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,o)=>{if(!this.ctx)return;let a=e+o*.11,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(r,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.2,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.45),c.connect(l),l.connect(this.ctx.destination),c.start(a),c.stop(a+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=600,t.connect(s),s.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},Rp="wrath_pinball_best_v1";function Rc(){try{let i=window.localStorage.getItem(Rp),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Sc(i){try{window.localStorage.setItem(Rp,String(Math.floor(i)))}catch{}}function xu(){return{mode:"attract",time:0,score:0,best:Rc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:kn.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:ii.map(()=>0),targetDown:gi.map(()=>!1),targetFlash:gi.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:es.map(()=>0),godFlash:lt.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:fi.x,y:fi.y,heading:0,phase:0,t:0,dur:su,fromX:fi.x,fromY:fi.y,toX:fi.x,toY:fi.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1,roam:Jf()},v17Attractors:new Ir,achillesSlash:0,labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function wc(i,e,t,n,s,r){let o=s-t,a=r-n,c=o*o+a*a,l=0;return c>1e-6&&(l=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/c))),{cx:t+l*o,cy:n+l*a,t:l}}function TM({hud:i,onStart:e,onSound:t,questMode:n,onMode:s,onUpgrades:r,onPause:o,paused:a,drachmas:c,camPreset:l,onCam:h}){let f=lt[Math.max(0,Math.min(9,i.realm-1))],u="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",p={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,Ye.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,Ye.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}}),(0,Ye.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${f.cssPrimary}44`},children:[(0,Ye.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,Ye.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,Ye.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${f.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,Ye.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}})]}),(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,Ye.jsx)("div",{style:{flex:1}}),(0,Ye.jsxs)("div",{style:{display:"flex",gap:3,flexShrink:0,alignItems:"center"},children:[(0,Ye.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":l,onClick:h,title:"Camera: BALL / LOW / HIGH",style:{...p,padding:"0 5px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif'},children:["CAM\xB7",l.toUpperCase()]}),(0,Ye.jsx)("div",{"data-v13":"mode-toggle",style:{display:"flex",height:22,borderRadius:999,border:"1px solid #c9a24a",overflow:"hidden",background:"#111217"},children:["quest","classic"].map(m=>(0,Ye.jsx)("button",{type:"button","data-v13-mode":m,onClick:()=>s(m),style:{border:"none",padding:"0 6px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.3,cursor:"pointer",color:n===m?"#1a1206":"#d9c28a",background:n===m?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:m==="quest"?"QUEST":"CLASSIC"},m))}),n==="quest"&&(0,Ye.jsxs)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:r,"data-v13":"upgrades-btn",children:["\u25C9",c]}),i.mode==="playing"&&(0,Ye.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:o,"data-v13":"pause-btn",children:a?"\u25B6":"\u275A\u275A"}),(0,Ye.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:e,children:"New"}),(0,Ye.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:t,children:i.sound?"On":"Off"})]})]}),(0,Ye.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${f.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${f.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,Ye.jsxs)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:[Math.round(i.score).toLocaleString("en-US"),(0,Ye.jsxs)("span",{"data-v14":"best",style:{marginLeft:8,fontSize:10,fontWeight:700,letterSpacing:.4,color:"#d9c28a",textShadow:"none",verticalAlign:"middle",whiteSpace:"nowrap"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?" \xB7 \u2605"+i.summits:""]})]}),(0,Ye.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":f.cssPrimary,textShadow:`0 0 7px ${f.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${f.level}/10 ${f.name}`})]}),(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,Ye.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,Ye.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${f.cssPrimary}, ${f.cssAccent})`,boxShadow:`0 0 8px ${f.cssPrimary}`,transition:"width 120ms linear"}})}),(0,Ye.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,Ye.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,Ye.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function SM(){let i=Zt(null),e=Zt(null),t=Zt(null),n=Zt(xu()),s=Zt(null),r=Zt(!1),o=Zt(new yu),a=Zt(new Map),c=Zt({L:!1,R:!1}),l=Zt(zo()),h=Zt(Hs()),f=Zt(lu()),u=Zt(!1),p=Zt(!1),m=Zt(!1),[x,g]=Fn(()=>lu()),d=Zt(null);d.current||(d.current=new _c(()=>o.current.enabled));let[M,_]=Fn({clip:null,speaker:"",quote:"",visible:!1,seq:0}),E=Zt(0),T=Zt(Tp()),[b,y]=Fn(()=>Tp()),v=xn(()=>{let P=gu[(gu.indexOf(T.current)+1)%gu.length];T.current=P,yM(P),y(P)},[]),I=Zt(0),S=Zt(0);Oi(()=>(document.body.classList.toggle("wrath-quest-fs",x==="quest"),()=>document.body.classList.remove("wrath-quest-fs")),[x]);let[G,F]=Fn(!1),[B,Z]=Fn(!1),[H,z]=Fn([]),[W,U]=Fn(!1),[q,J]=Fn(()=>({drachmas:Hs().drachmas,floor:1,phase:"combat",mode:"attract",dashFrac:1,dashReady:!0,upgrades:Hs().upgrades,bestFloor:Hs().bestFloor})),[ue,Te]=Fn(!1),[Be,j]=Fn({score:0,best:Rc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),ae=xn(()=>{let P=n.current,ce=c.current.L,we=c.current.R;a.current.forEach(wt=>{wt==="L"&&(ce=!0),wt==="R"&&(we=!0)}),P.tilted&&(ce=!1,we=!1);let be=!1,me=!1;for(let wt of P.flippers){let st=wt.side==="L"?ce:we;st&&!wt.pressed&&(be=!0),!st&&wt.pressed&&(me=!0),wt.pressed=st}be?o.current.flipper(!0):me&&o.current.flipper(!1)},[]),Re=xn(()=>{a.current.clear(),c.current.L=!1,c.current.R=!1;let P=n.current;for(let ce of P.flippers)ce.pressed=!1},[]),Ae=xn((P,ce,we,be=1.8)=>{let me=n.current;me.bannerText=P,me.bannerSub=ce,me.bannerColor=we,me.bannerT=be},[]),Se=xn((P=!0)=>{let ce=n.current,we={id:ce.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};ce.balls.push(we),P&&(ce.autoLaunchTimer=.42)},[]),Ue=xn((P=1)=>{let ce=n.current,we=!1;for(let be of ce.balls)be.shooter&&(be.shooter=!1,be.vy=-(1020+P*240+Math.random()*80),be.vx=-15,we=!0);we&&(ce.sisyphusPush=1,ce.sisyphusReturn=0,ce.plungerPull=0,ce.plungerCharging=!1,o.current.launch())},[]),at=xn(()=>{o.current.unlock(),d.current?.unlock();let P=Math.max(n.current.best,Rc()),ce=xu();ce.mode="playing",ce.best=P,ce.camY=2225,n.current=ce,globalThis.__wrathGame=ce,Se(!0);let we=l.current;f.current==="quest"?(h.current=Hs(),dp(we,h.current),globalThis.__wrathQuest=we):Object.assign(we,zo()),p.current=!1,F(!1),Z(!1),f.current!=="quest"&&Ae("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",lt[0].cssPrimary,2),d.current?.resetRun(),E.current=1,d.current?.enterFloor(1,!0)},[Se,Ae]),et=xn(P=>{let ce=n.current;if(!ce.labyrinthActive)return;ce.labyrinthActive=!1,ce.labyrinthCooldown=12;let we=ce.balls.find(be=>be.id===ce.labyrinthBallId)??ce.balls.find(be=>!be.dead);P&&(ce.score+=15e3*ce.mult,ce.score>ce.best&&(ce.best=ce.score,Sc(ce.best)),ce.labyrinthShield=3,Ae("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),o.current.labyrinthTone(!0)),we&&(we.x=Mn.x,we.y=Mn.y-6,we.vx=(Math.random()-.5)*60,we.vy=-980,we.stuckT=0,we.stuckX=we.x,we.stuckY=we.y,we.rampCooldown=Math.max(we.rampCooldown,.6)),s.current?.spawnBurst(Mn.x,Mn.y,16769658,22,4.5),ce.lightningFlash=.6,Te(!1),r.current=!1},[Ae]),ct=xn(()=>{o.current.enabled=!o.current.enabled,o.current.enabled?o.current.unlock():d.current?.stopVoice(),j(P=>({...P,sound:o.current.enabled}))},[]),Fe=xn(P=>{let ce=n.current;if(!(ce.mode!=="playing"||ce.tilted)){ce.tiltCount+=1,ce.tiltDecay=3.5,ce.shakeX=P*10,ce.shakeY=-6,ce.shakeT=.16;for(let we of ce.balls)!we.shooter&&!we.pegasusCarry&&(we.vx+=P*115,we.vy-=75);ce.tiltCount>=3?(ce.tilted=!0,Re(),Ae("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):Ae("NUDGE!",ce.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[Re,Ae]),X=xn(()=>{o.current.unlock(),f.current==="quest"&&(u.current=!0)},[]),$=xn(P=>{if(f.current===P)return;f.current=P,ap(P),g(P);let ce=xu();ce.best=Math.max(n.current.best,Rc()),n.current=ce,globalThis.__wrathGame=ce,Object.assign(l.current,zo()),p.current=!1,F(!1),Z(!1),d.current?.resetRun(),E.current=0,Re()},[Re]),oe=xn(()=>{h.current=Hs(),J(P=>({...P,drachmas:h.current.drachmas,upgrades:{...h.current.upgrades},bestFloor:h.current.bestFloor})),m.current=!0,U(!0)},[]),le=xn(()=>{m.current=!1,U(!1)},[]),Q=xn(P=>{let ce=h.current,we=ce.upgrades[P],be=cu(P,we);be===null||ce.drachmas<be||(ce.drachmas-=be,ce.upgrades[P]=we+1,ko(ce),o.current.bumper(660),J(me=>({...me,drachmas:ce.drachmas,upgrades:{...ce.upgrades}})))},[]),fe=xn(()=>{if(n.current.mode!=="playing")return;let ce=!p.current;p.current=ce,F(ce),ce&&Re()},[Re]),ve=xn(P=>{let ce=l.current;if(ce.phase!=="blessing")return;mp(ce,P);let we=Math.min(10,ce.floor+1);hu(ce,we);let be=Ls[we-1];Bi(ce,`FLOOR ${we} \xB7 ${be.realm}`,`DEFEAT THE ${be.foes[0].toUpperCase()}S & ${be.boss.toUpperCase()}!`,2),o.current.realmUp(lt[we-1].noteHz),E.current=we,d.current?.enterFloor(we,!0),Z(!1)},[]),$e=xn(P=>{let ce=n.current,we=ce.pegasus;we.cooldown>0||P.pegasusCarry||(we.cooldown=4.5,we.charge+=1,we.active=!0,we.carryBallId=P.id,we.x=P.x,we.y=P.y,we.z=2.6,P.pegasusCarry=!0,P.pegasusTargetY=Math.max(135,P.y-500),P.vx=0,P.vy=-440,o.current.pegasusSwoop(),s.current?.spawnBurst(P.x,P.y,16771189,18,4.5),we.charge>=2?(we.charge=0,ce.mult=Math.min(8,ce.mult+1),ce.score+=5e4*ce.mult,ce.score>ce.best&&(ce.best=ce.score,Sc(ce.best)),Ae("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${ce.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(ce.score+=2e4*ce.mult,ce.score>ce.best&&(ce.best=ce.score,Sc(ce.best)),Ae("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[Ae]),it=xn(P=>{P.preventDefault(),o.current.unlock();let ce=n.current;if(ce.mode==="attract"||ce.mode==="gameover"){at();return}let we=i.current;if(!we)return;try{we.setPointerCapture(P.pointerId)}catch{}let be=we.getBoundingClientRect(),me=(P.clientX-be.left)/Math.max(1,be.width),wt=(P.clientY-be.top)/Math.max(1,be.height);if(ce.balls.some(xt=>xt.shooter)&&Ue(1),wt<.22){Fe(me<.5?-1:1);return}let st=me<.5?"L":"R";a.current.set(P.pointerId,st),ae()},[at,Ue,Fe,ae]),gt=xn(P=>{a.current.has(P.pointerId)&&(a.current.delete(P.pointerId),ae())},[ae]);return Oi(()=>{let P=d.current;P.installUnlock();let ce=P.subscribe(be=>_(be)),we=window.setTimeout(()=>P.preloadAll(),1200);return globalThis.__wrathStory={clips:Fr,url:be=>Wo(be),trigger:be=>P.trigger(be,{force:!0}),enterFloor:be=>P.enterFloor(be,!0),unlock:()=>P.unlock(),stop:()=>P.stopVoice(),hide:()=>P.hideBanner(),debug:()=>P.debug(),checkLoads:async()=>Promise.all(Fr.map(async be=>{try{let me=await fetch(Wo(be),{cache:"no-store"}),wt=await me.arrayBuffer();return{clip:be,status:me.status,bytes:wt.byteLength,type:me.headers.get("content-type")}}catch(me){return{clip:be,status:0,bytes:0,error:String(me)}}}))},()=>{ce(),window.clearTimeout(we)}},[]),Oi(()=>{let P=me=>{o.current.unlock();let wt=n.current;me.code==="ShiftLeft"||me.code==="ArrowLeft"||me.code==="KeyZ"?(c.current.L=!0,ae(),me.code==="ShiftLeft"&&f.current==="quest"&&wt.mode==="playing"&&!wt.balls.some(st=>st.shooter)&&X()):me.code==="ShiftRight"||me.code==="ArrowRight"||me.code==="Slash"?(c.current.R=!0,ae(),me.code==="ShiftRight"&&f.current==="quest"&&wt.mode==="playing"&&!wt.balls.some(st=>st.shooter)&&X()):me.code==="Space"||me.code==="Enter"?wt.mode!=="playing"?at():f.current==="quest"&&me.code==="Space"&&!wt.balls.some(st=>st.shooter)?X():Ue(1):me.code==="KeyD"&&f.current==="quest"?X():me.code==="KeyP"?fe():me.code==="KeyX"?Fe(-1):me.code==="Period"&&Fe(1)},ce=me=>{me.code==="ShiftLeft"||me.code==="ArrowLeft"||me.code==="KeyZ"?(c.current.L=!1,ae()):(me.code==="ShiftRight"||me.code==="ArrowRight"||me.code==="Slash")&&(c.current.R=!1,ae())},we=me=>{me.touches.length===0&&(a.current.clear(),ae())},be=()=>{document.hidden&&Re()};return window.addEventListener("keydown",P),window.addEventListener("keyup",ce),window.addEventListener("blur",Re),window.addEventListener("touchend",we,{passive:!0}),window.addEventListener("touchcancel",Re,{passive:!0}),document.addEventListener("visibilitychange",be),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",ce),window.removeEventListener("blur",Re),window.removeEventListener("touchend",we),window.removeEventListener("touchcancel",Re),document.removeEventListener("visibilitychange",be)}},[ae,Re,at,Ue,Fe,X,fe]),Oi(()=>{let P=e.current,ce=t.current,we=i.current;if(!P||!ce||!we)return;let be=null;try{be=new mc(P),s.current=be,globalThis.__wrathWebGL=!0}catch(N){console.error("WebGL init failed:",N),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let me=new ResizeObserver(()=>{let N=we.getBoundingClientRect(),C=Math.max(1,Math.floor(N.width)),xe=Math.max(1,Math.floor(N.height));be?.resize(C,xe);let Pe=Math.min(window.devicePixelRatio||1,2);ce.width=Math.floor(C*Pe),ce.height=Math.floor(xe*Pe)});me.observe(we);let wt=0,st=performance.now(),xt=0,L=N=>{let C=n.current;C.score+=N*C.mult,C.score>C.best&&(C.best=C.score,Sc(C.best))},R=()=>f.current==="quest"&&l.current.active,ee=()=>{let N=l.current;return R()&&(p.current||m.current||N.phase==="blessing")},Ie=()=>{let N=n.current,C=null;for(let xe of N.balls)xe.dead||(!C||xe.y<C.y)&&(C=xe);return C},Me=()=>n.current,ze=N=>{let C=Me();C.shakeX=(Math.random()<.5?-1:1)*N,C.shakeY=(Math.random()<.5?-1:1)*N*.6,C.shakeT=Math.max(C.shakeT,.2)},Je=(N,C,xe,Pe)=>{(N||C)&&(I.current=Math.max(I.current,.035),S.current=Math.max(S.current,N?.09:.06)),N&&ze(5),xe&&Pe&&ze(9)},ge=(N,C,xe)=>{let Pe=l.current,We=h.current;if(!N.alive||Pe.phase!=="combat")return;let dt=du(We)*pu(Pe)*C,re=xe!==null&&Pe.dashBallId===xe.id&&Pe.dashT>0;re&&(dt*=1.6+We.upgrades.dash*.12+Pe.blessings.hermes*.35,Pe.dashBallId=null,Pe.dashT=0),N.hitCd=.22;let Rt=Ec(Pe,We,N,dt,{dash:re});Je(Rt.crit,re,Rt.killed,N.boss),ye(),re&&d.current?.hit("achilles_strike",{priority:!0}),d.current?.hit(Sp(N.name,N.boss)),re&&Qi(Pe,N.x,N.y-N.r-34,"DASH STRIKE!","#ffd75e",12),be?.spawnBurst(N.x,N.y,re?16766814:16773568,re?14:6,3),L(Math.round(dt)*10)},ye=()=>{n.current.achillesSlash++},Ve=()=>{let N=l.current,C=h.current;if(N.phase!=="combat"||Mc(N).length>0)return;if(N.wave<N.wavesTotal){N.stagesCleared++;let Pe=N.wave+1;uu(N,N.floor,Pe);let We=Pe>=N.wavesTotal;Bi(N,We?`BOSS WAVE ${Pe}/${N.wavesTotal}!`:`WAVE ${Pe}/${N.wavesTotal}`,We?`${Ls[N.floor-1].boss.toUpperCase()} ENTERS THE BATTLE!`:"THE ENEMY REINFORCEMENTS ARRIVE!",1.8),o.current.realmUp(lt[N.floor-1].noteHz*1.2),ze(6);return}N.stagesCleared++,N.gateOpen=!0,N.gateShatter=1,ze(8),I.current=Math.max(I.current,.035),S.current=Math.max(S.current,.08),N.phase="cleared",N.phaseT=0;let xe=yc(N,C,12+N.floor*4,197,Lr(N.floor)+60);C.bestFloor<N.floor&&(C.bestFloor=N.floor),ko(C),L(1e4*N.floor),rt(),N.floor>=10?Bi(N,"FLOOR CLEARED! GATE UNLOCKED!","ZEUS'S AVATAR HAS FALLEN!",2.2):Bi(N,"FLOOR CLEARED! GATE UNLOCKED!","+"+xe+" DRACHMAS \xB7 CLIMB TO FLOOR "+(N.floor+1)+"!",2.2),o.current.realmUp(lt[N.floor-1].noteHz)},rt=()=>{let N=n.current;N.lightningFlash=Math.max(N.lightningFlash,.7),N.realmFlash=1},V=(N,C)=>{if(!R())return;let Pe=l.current.enemies.find(We=>We.alive&&We.bumper===N);Pe&&Pe.hitCd<=0&&ge(Pe,1,C),Ve()},pe=(N,C)=>{if(!R())return;let Pe=l.current.enemies.find(We=>We.alive&&We.target===N);Pe&&Pe.hitCd<=0&&ge(Pe,1.25,C),Ve()},He=(N,C)=>{if(!R())return;let xe=l.current,Pe=h.current;if(xe.blessings.poseidon<=0||xe.phase!=="combat"||xe.flipperWaveCd>0)return;xe.flipperWaveCd=.45;let We=170;Dr(xe,{kind:"ring",x:N.x,y:N.y,x2:N.x,y2:N.y,life:.5,maxLife:.5,color:"#3fb8ff",r:We*.6});let dt=!1;for(let re of xe.enemies)re.alive&&Math.hypot(re.x-N.x,re.y-N.y)<We&&(Ec(xe,Pe,re,du(Pe)*pu(xe)*.6*xe.blessings.poseidon,{crit:!1}),dt=!0);dt&&Ve()},Ge=N=>{let C=l.current;if(!(C.phase!=="combat"||N.shooter||N.rampId!==null)){for(let xe of C.enemies){if(!xe.alive||xe.bumper>=0||xe.target>=0||xe.hitCd>0)continue;let Pe=N.x-xe.x,We=N.y-xe.y,dt=xe.r+9.5,re=Math.hypot(Pe,We);if(re<dt&&re>1e-4){let Rt=Pe/re,$t=We/re;N.x=xe.x+Rt*(dt+.5),N.y=xe.y+$t*(dt+.5);let on=N.vx*Rt+N.vy*$t;on<0&&(N.vx-=1.6*on*Rt,N.vy-=1.6*on*$t),N.vx+=Rt*120,N.vy+=$t*120,ge(xe,1,N)}}Ve()}},Ke=N=>{let C=l.current;if(N.shooter||N.rampId!==null||N.pegasusCarry||N.odysseyCarry)return;let xe=Lr(C.floor);C.gateOpen?C.phase==="cleared"&&C.floor<10&&N.y<xe-9.5&&Qe():C.phase==="combat"&&N.vy<0&&N.y-9.5<xe&&N.y>xe-80&&(N.y=xe+9.5,N.vy=Math.max(160,Math.abs(N.vy)*.55),C.calloutT<=.2&&Bi(C,"GOLDEN GATE SEALED",Mc(C).length+" FOES REMAIN ON FLOOR "+C.floor,.9))},Qe=()=>{let N=l.current;N.phase!=="cleared"||N.floor>=10||(N.phase="blessing",N.picker=pp(N),z([...N.picker]),Z(!0),Re())},yt=()=>{let N=l.current,C=h.current,xe=n.current;if(!u.current||(u.current=!1,!R()||xe.mode!=="playing"||N.dashCd>0||ee()))return;let Pe=xe.balls.find(D=>!D.dead&&!D.shooter&&!D.pegasusCarry&&!D.odysseyCarry&&D.rampId===null);if(!Pe)return;let We=Mc(N),dt=197,re=Lr(N.floor)+30,Rt=null;if(We.length>0){let D=1/0;for(let Ce of We){let ie=Math.hypot(Ce.x-Pe.x,Ce.y-Pe.y);ie<D&&(D=ie,Rt=Ce)}dt=Rt.x,re=Rt.y}else if(!N.gateOpen)return;let $t=dt-Pe.x,on=re-Pe.y,Yt=Math.hypot($t,on)||1;$t/=Yt,on/=Yt;let O=1180+C.upgrades.dash*50;Pe.vx=$t*O,Pe.vy=on*O,Pe.stuckT=0,Pe.stuckX=Pe.x,Pe.stuckY=Pe.y,N.dashCd=fu(N,C),N.dashFlash=1,N.dashBallId=Pe.id,N.dashT=1.1,N.dashTargetId=Rt?Rt.id:-1,Dr(N,{kind:"dash",x:Pe.x,y:Pe.y,x2:Pe.x+$t*120,y2:Pe.y+on*120,life:.4,maxLife:.4,color:"#ffd75e",r:0}),be?.spawnBurst(Pe.x,Pe.y,16766814,16,2),o.current.pegasusSwoop(),d.current?.hit("achilles_dash",{priority:!0})},Le=N=>{let C=l.current,xe=h.current,Pe=n.current;if(!(!R()||Pe.mode!=="playing")&&!(p.current||m.current)&&(gp(C,N),C.dashT>0&&(C.dashT-=N*Tc,C.dashT<=0&&(C.dashBallId=null)),C.phase!=="blessing")){if(yt(),C.phase==="combat"){let We=Pe.balls.filter(dt=>!dt.dead&&!dt.shooter&&dt.rampId===null&&!dt.pegasusCarry&&!dt.odysseyCarry);for(let dt of C.enemies)if(!(!dt.alive||!dt.boss)){if(dt.pulseCd-=N,dt.pulseCd<=0){dt.pulseCd=Math.max(2.6,4.6-C.floor*.18);let re=!1;for(let Rt of We){let $t=Rt.x-dt.x,on=Rt.y-dt.y,Yt=Math.hypot($t,on);if(Yt<150&&Yt>.001){if(C.dashBallId===Rt.id&&C.dashT>0)continue;let D=520*(1-Yt/150)+160;Rt.vx+=$t/Yt*D,Rt.vy+=on/Yt*D+120,re=!0}}re&&(Dr(C,{kind:"ring",x:dt.x,y:dt.y,x2:dt.x,y2:dt.y,life:.5,maxLife:.5,color:"#ff5a72",r:90}),Qi(C,dt.x,dt.y+dt.r+18,"COUNTER-PULSE!","#ff8a9a",11),d.current?.hit(Sp(dt.name,!0)))}if(!dt.summoned&&dt.hp<dt.maxHp*.5&&C.floor>=3){dt.summoned=!0;let re=up(C,dt);re&&(Bi(C,`${dt.name.toUpperCase()} SUMMONS AID!`,"A MINION JOINS THE FIGHT",1.4),be?.spawnBurst(re.x,re.y,16734834,14,3.5))}}if(C.floor>=2){let dt=EM(C.floor);for(let re of We){let Rt=Math.hypot(re.x-dt.x,re.y-dt.y);if(Rt<dt.r){let $t=1-Rt/dt.r;re.vy+=380*$t*N*Tc,re.vx+=(dt.x-re.x)*1.2*$t*N*Tc}}}}if(C.blessings.ares>0&&(C.trailT-=N,C.trailT<=0)){C.trailT=.06;for(let We of Pe.balls)!We.dead&&!We.shooter&&be?.spawnBurst(We.x,We.y+6,16738858,1,1.2)}if(C.phase==="cleared")if(C.phaseT+=N,C.floor>=10){if(C.phaseT>1.4){C.phase="victory",xe.wins+=1,xe.bestFloor=10;let We=yc(C,xe,120,197,120);ko(xe),Bi(C,"OLYMPUS CONQUERED!","ODYSSEY COMPLETE \xB7 +"+We+" DRACHMAS",6),d.current?.trigger("victory_olympus"),Pe.mode="gameover"}}else{let We=Ie();(C.phaseT>6||We&&We.y<lp(C.floor)-250)&&Qe()}}},Ct=N=>{let C=l.current;if(C.shieldReady)C.shieldReady=!1,Qi(C,N.x,N.y-60,"AEGIS SAVED YOU!","#ffd166",14);else if(C.hearts>0)C.hearts-=1,Qi(C,N.x,N.y-60,"-1 \u2665","#ff4d6a",16);else return!1;return N.dead=!1,N.shooter=!1,N.x=197,N.y=2330,N.vx=(Math.random()-.5)*80,N.vy=-760,N.z=0,N.rampId=null,N.stuckT=0,N.stuckX=N.x,N.stuckY=N.y,be?.spawnBurst(N.x,N.y,16765286,18,4),Bi(C,"THE FATES SPARE YOU!",C.hearts+" HEART"+(C.hearts===1?"":"S")+" LEFT",1.4),o.current.realmUp(330),!0},ut=N=>{let C=n.current;C.time+=N;for(let O=0;O<C.bumperFlash.length;O++)C.bumperFlash[O]=Math.max(0,C.bumperFlash[O]-N*4.5);for(let O=0;O<C.targetFlash.length;O++)C.targetFlash[O]=Math.max(0,C.targetFlash[O]-N*4);for(let O=0;O<C.slingFlash.length;O++)C.slingFlash[O]=Math.max(0,C.slingFlash[O]-N*5);for(let O=0;O<C.checkpointFlash.length;O++)C.checkpointFlash[O]=Math.max(0,C.checkpointFlash[O]-N*3);for(let O=0;O<C.checkpointCooldown.length;O++)C.checkpointCooldown[O]=Math.max(0,C.checkpointCooldown[O]-N);for(let O=0;O<C.rampFlash.length;O++)C.rampFlash[O]=Math.max(0,C.rampFlash[O]-N*2.2);for(let O=0;O<C.godFlash.length;O++)C.godFlash[O]=Math.max(0,C.godFlash[O]-N*2.8);C.lightningFlash=Math.max(0,C.lightningFlash-N*1.4),C.realmFlash=Math.max(0,C.realmFlash-N*1.8),C.bannerT>0&&(C.bannerT=Math.max(0,C.bannerT-N)),C.pegasus.cooldown>0&&(C.pegasus.cooldown=Math.max(0,C.pegasus.cooldown-N)),C.odyssey.cooldown>0&&(C.odyssey.cooldown=Math.max(0,C.odyssey.cooldown-N));{let O=C.odyssey;if(O.phase===0){let D=O.roam;D.x=O.x,D.y=O.y,D.heading=O.heading,Qf(D,N,C.time),O.x=D.x,O.y=D.y,O.heading=D.heading,O.rowRate=.8+D.speed/70,O.carry=!1}else if(O.phase===1){O.t+=N;let D=Math.min(1,O.t/O.dur),Ce=D*D*(3-2*D),ie=O.toX-O.fromX,he=O.toY-O.fromY,mt=Math.hypot(ie,he)||1,an=Math.sin(D*Math.PI)*Math.min(70,mt*.18)*(O.toX>=O.fromX?-1:1),Qt=O.fromX+ie*Ce+-he/mt*an,jt=O.fromY+he*Ce+ie/mt*an,gn=Qt-O.x,ln=jt-O.y;gn*gn+ln*ln>.01&&(O.heading=Math.atan2(ln,gn)),O.x=Qt,O.y=jt,O.rowRate=2.6,O.carry=!0;let w=C.balls.find(Y=>Y.id===O.ballId);w&&!w.dead&&(w.x=O.x+7,w.y=O.y,w.vx=0,w.vy=0,w.z=.92,w.odysseyCarry=!0),D>=1&&(w&&!w.dead&&(w.odysseyCarry=!1,w.x=O.destX,w.y=O.destY,w.z=0,w.vx=(Math.random()-.5)*120,w.vy=O.destName==="OLYMPUS"?-150:190,w.stuckT=0,w.stuckX=w.x,w.stuckY=w.y,w.boxT=0,w.boxMinX=w.boxMaxX=w.x,w.boxMinY=w.boxMaxY=w.y,w.rampCooldown=Math.max(w.rampCooldown,.8),be?.spawnBurst(w.x,w.y,8382719,18,4)),O.ballId=null,O.carry=!1,O.cooldown=Yf,O.phase=2,O.t=0,O.dur=1.3,O.fromX=O.x,O.fromY=O.y,cc(O.roam,O.destY),O.toX=O.roam.tx,O.toY=O.roam.ty,Ae(`LANDED AT ${O.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{O.t+=N;let D=Math.min(1,O.t/O.dur),Ce=D*D*(3-2*D),ie=O.toX,he=O.toY,mt=O.fromX+(ie-O.fromX)*Ce,an=O.fromY+(he-O.fromY)*Ce,Qt=mt-O.x,jt=an-O.y;Qt*Qt+jt*jt>.01&&(O.heading=Math.atan2(jt,Qt)),O.x=mt,O.y=an,O.rowRate=1.6,D>=1&&(O.phase=0,O.t=0,O.roam.x=O.x,O.roam.y=O.y,O.roam.heading=O.heading)}}if(C.shakeT>0&&(C.shakeT=Math.max(0,C.shakeT-N),C.shakeT<=0&&(C.shakeX=0,C.shakeY=0)),C.tiltDecay>0&&(C.tiltDecay-=N,C.tiltDecay<=0&&(C.tiltCount=Math.max(0,C.tiltCount-1))),C.mode==="attract"){let O=(Math.sin(C.time*.28-Math.PI*.5)+1)*.5;C.camY=2160-O*1780,C.activeRealm=qo(C.camY).level,C.pegasus.wingPhase+=N*7.2,C.pegasus.x=197+Math.sin(C.time*.9)*115,C.pegasus.y=C.camY-120+Math.cos(C.time*1.1)*45,C.pegasus.z=3.6+Math.sin(C.time*2.2)*.45,C.pegasus.heading=Math.cos(C.time*.9)*.42;return}if(C.autoLaunchTimer>0&&(C.autoLaunchTimer-=N,C.plungerPull=Math.min(1,(.42-C.autoLaunchTimer)*2.4),C.autoLaunchTimer<=0&&Ue(1)),C.labyrinthActive){C.labyrinthTime+=N;return}if(Le(N),ee())return;if(I.current>0){I.current-=N;return}let xe=8,Pe=N*Tc,We=Pe/xe,dt=570;for(let O=0;O<xe;O++){for(let D=0;D<C.flippers.length;D++){let Ce=C.flippers[D],ie=kn[D];Ce.prevAngle=Ce.angle;let he=Ce.pressed?ie.upAngle:ie.restAngle,mt=Ce.pressed?25:14,an=he-Ce.angle,Qt=mt*We;Math.abs(an)<=Qt?Ce.angle=he:Ce.angle+=Math.sign(an)*Qt,Ce.omega=(Ce.angle-Ce.prevAngle)/We}for(let D of C.balls){if(D.dead)continue;if(D.odysseyCarry){D.vx=0,D.vy=0,D.z=.92;continue}if(D.pegasusCarry){D.x+=(197-D.x)*Math.min(1,We*6),D.y-=520*We,D.vx=0,D.vy=-520,C.pegasus.x=D.x,C.pegasus.y=D.y-10,C.pegasus.z=3.2,C.pegasus.heading=0,D.y<=D.pegasusTargetY&&(D.pegasusCarry=!1,D.vy=-260,D.vx=(Math.random()-.5)*90,C.pegasus.active=!1,C.pegasus.carryBallId=null,be?.spawnBurst(D.x,D.y,16771189,16,4));continue}if(D.rampId!==null){let ie=es[D.rampId];D.rampDist+=ie.speed*We;let he=_M(D.rampId,D.rampDist);D.x=he.x,D.y=he.y,D.z=he.z,D.vx=0,D.vy=ie.kind==="climb"?-ie.speed:ie.speed,C.rampFlash[D.rampId]=Math.max(C.rampFlash[D.rampId],.85),O===0&&Math.random()<.4&&be?.spawnBurst(D.x,D.y,ie.color,1,2),he.done&&(D.rampId=null,D.rampDist=0,D.z=0,D.vx=ie.exitVx,D.vy=ie.exitVy,D.rampCooldown=1.2,be?.spawnBurst(D.x,D.y,ie.color,10,3));continue}if(D.rampCooldown>0&&(D.rampCooldown=Math.max(0,D.rampCooldown-We)),D.z=0,D.shooter){D.x=776*.5,D.y=2436,D.vx=0,D.vy=0;continue}D.vy+=dt*We;let Ce=Math.hypot(D.vx,D.vy);if(Ce>1380){let ie=1380/Ce;D.vx*=ie,D.vy*=ie}if(D.x+=D.vx*We,D.y+=D.vy*We,D.rampCooldown<=0){for(let ie of es){let he=D.x-ie.mouthX,mt=D.y-ie.mouthY;if(he*he+mt*mt<=ie.mouthR*ie.mouthR&&(ie.minVy===0?Math.hypot(D.vx,D.vy)>=90:D.vy<=ie.minVy)){D.rampId=ie.id,D.rampDist=0,C.rampFlash[ie.id]=1,L(ie.points),o.current.rampRide(ie.kind),be?.spawnBurst(ie.mouthX,ie.mouthY,ie.color,12,3.5),Ae(ie.name,ie.subtitle,ie.cssColor,2);break}}if(D.rampId!==null)continue}if(C.labyrinthCooldown<=0&&!C.labyrinthActive&&Math.hypot(D.x-Mn.x,D.y-Mn.y)<Mn.r+9.5*.4){C.labyrinthActive=!0,C.labyrinthBallId=D.id,C.labyrinthTime=0,D.vx=0,D.vy=0,D.x=Mn.x,D.y=Mn.y,o.current.labyrinthTone(!1),be?.spawnBurst(Mn.x,Mn.y,13935671,18,3.5),Ae("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2),d.current?.hit("hit_minotaur",{priority:!0});continue}{let ie=C.odyssey;if(ie.phase===0&&ie.cooldown<=0&&C.mode==="playing"&&!D.dead&&!D.shooter&&!D.pegasusCarry&&D.rampId===null&&Math.hypot(D.x-ie.x,D.y-ie.y)<iu){let he=Math.floor(Math.random()*Ps.length);he===ie.lastDrop&&(he=(he+1+Math.floor(Math.random()*(Ps.length-1)))%Ps.length),Math.abs(Ps[he].y-D.y)<160&&(he=(he+3)%Ps.length),ie.lastDrop=he;let mt=Ps[he];ie.phase=1,ie.t=0,ie.dur=su,ie.fromX=ie.x,ie.fromY=ie.y,ie.destName=mt.name,ie.destX=mt.x,ie.destY=mt.y,ie.toX=mt.x-7,ie.toY=mt.y,ie.ballId=D.id,ie.carry=!0,D.odysseyCarry=!0,D.vx=0,D.vy=0,D.x=ie.x+7,D.y=ie.y,D.z=.92,D.stuckT=0,L(500),o.current.odysseyVoyage(),d.current?.trigger("odyssey_sail"),be?.spawnBurst(ie.x,ie.y,8382719,16,3.5),Ae("ODYSSEY VOYAGE! +500",`SAILING TO ${mt.name}!`,"#7fe8ff",1.6);continue}}for(let ie of $o)Math.abs(D.x-ie.x)<ie.w*.5+9.5*.5&&Math.abs(D.y-ie.y)<ie.h*.5&&(D.vy=Math.min(D.vy-1800*We,ie.vy),D.vx+=ie.vx*We*4,O===0&&Math.random()<.35&&be?.spawnBurst(D.x,D.y,lt[ie.realm-1].primary,2,2.2));if(!D.shooter&&!D.pegasusCarry&&D.rampId===null){for(let ie of _u)if(D.x>=ie.x1&&D.x<=ie.x2&&D.y>=ie.y1&&D.y<=ie.y2){D.vy>Ac&&(D.vy=Math.max(Ac,D.vy-Tu*We)),D.vx+=(ie.side<0?1:-1)*60*We,C.phalanxCooldown<=0&&(C.phalanxCooldown=Su,C.phalanxFlash=1,L(300),o.current.phalanx(),Ae("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),d.current?.trigger("sparta"),be?.spawnBurst(D.x,D.y,14726734,12,3.2));break}}for(let ie=0;ie<Or.length;ie++){let he=Or[ie];D.y<he.y-165&&D.vy<-80&&!C.checkpointArmed[ie]&&C.checkpointCooldown[ie]<=0&&(C.checkpointArmed[ie]=!0,C.checkpointFlash[ie]=.8),C.checkpointArmed[ie]&&D.vy>0&&D.x>=he.x1-9.5&&D.x<=he.x2+9.5&&D.y+9.5>=he.y-6&&D.y-9.5<=he.y+10&&(D.y=he.y-9.5-6,D.vy=-Math.max(460,Math.abs(D.vy)*.85),D.vx+=(Math.random()-.5)*110,C.checkpointArmed[ie]=!1,C.checkpointCooldown[ie]=4,C.checkpointFlash[ie]=1,L(2500),o.current.bumper(420),be?.spawnBurst(D.x,he.y,lt[he.realm-1].primary,10,3))}for(let ie of Zo){let{cx:he,cy:mt}=wc(D.x,D.y,ie.x1,ie.y1,ie.x2,ie.y2),an=D.x-he,Qt=D.y-mt,jt=Math.hypot(an,Qt);if(jt<9.5&&jt>1e-5){let gn=an/jt,ln=Qt/jt;D.x=he+gn*9.5,D.y=mt+ln*9.5;let w=D.vx*gn+D.vy*ln;if(w<0){let Y=ie.rest??.55;D.vx-=(1+Y)*w*gn,D.vy-=(1+Y)*w*ln,ie.sling&&ie.slingId!==void 0&&Math.abs(w)>65&&(D.vx+=gn*380,D.vy+=ln*380-110,C.slingFlash[ie.slingId]=1,L(1200),o.current.bumper(310),be?.spawnBurst(he,mt,lt[C.activeRealm-1].primary,6,2.5))}}}for(let ie=0;ie<C.flippers.length;ie++){let he=kn[ie],mt=C.flippers[ie],an=he.px+Math.cos(mt.angle)*he.len,Qt=he.py+Math.sin(mt.angle)*he.len,{cx:jt,cy:gn,t:ln}=wc(D.x,D.y,he.px,he.py,an,Qt),w=he.rBase+(he.rTip-he.rBase)*ln,Y=9.5+w,se=D.x-jt,K=D.y-gn,te=Math.hypot(se,K);if(te<Y&&te>1e-5){let Oe=se/te,tt=K/te;D.x=jt+Oe*(Y+.3),D.y=gn+tt*(Y+.3);let Xe=jt-he.px,qe=gn-he.py,ft=-mt.omega*qe,vt=mt.omega*Xe,Bt=D.vx-ft,ht=D.vy-vt,It=Bt*Oe+ht*tt,tn=mt.pressed&&Math.abs(mt.omega)<1.5&&Math.abs(mt.angle-he.upAngle)<.06&&tt<-.2;if(It<0){let Gt=Math.abs(mt.omega)>2?.85:.42;if(tn&&(Gt=.1),D.vx-=(1+Gt)*It*Oe,D.vy-=(1+Gt)*It*tt,he.side==="L"&&mt.omega<-4||he.side==="R"&&mt.omega>4){let kt=230+ln*290;D.vx+=Oe*kt*.55,D.vy=Math.min(D.vy-kt*.88,-680-ln*340)}else ln<.25&&Math.hypot(D.vx,D.vy)<95&&!mt.pressed&&(D.vx+=(he.side==="L"?1:-1)*55)}if(R()&&It<0&&He(D,ie),tn){let Gt=Math.cos(mt.angle),kt=Math.sin(mt.angle),En=D.vx*Gt+D.vy*kt;Math.abs(En)<260&&(D.vx-=Gt*En*.16,D.vy-=kt*En*.16)}}}for(let ie=0;ie<ii.length;ie++){let he=ii[ie],mt=D.x-he.x,an=D.y-he.y,Qt=Math.hypot(mt,an),jt=9.5+he.r;if(Qt<jt&&Qt>1e-5){let gn=mt/Qt,ln=an/Qt;if(D.x=he.x+gn*(jt+.5),D.y=he.y+ln*(jt+.5),D.vx=gn*he.kick,D.vy=ln*he.kick-(he.kind==="anvil"?210:75),C.bumperFlash[ie]=1,C.godFlash[he.realm-1]=1,L(he.points),o.current.bumper(lt[he.realm-1].noteHz*1.4),be?.spawnBurst(he.x+gn*he.r,he.y+ln*he.r,lt[he.realm-1].primary,8,3.2),V(ie,D),f.current!=="quest"||ie===Ds){let w=vM[ie];w&&d.current?.hit(w)}ie===Ds&&(L(2500),C.prometheusFlash=1,C.prometheusPeck=1,o.current.eagleSquawk(),be?.spawnBurst(he.x,he.y-10,16761418,14,3.6),Ae("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let ie=0;ie<gi.length;ie++){let he=gi[ie];if(he.kind==="drop"&&C.targetDown[ie])continue;let mt=Math.max(he.w,he.h)*.48,an=Math.min(he.w,he.h)*.5,Qt=he.w>he.h,jt=Qt?Math.cos(he.angle):-Math.sin(he.angle),gn=Qt?Math.sin(he.angle):Math.cos(he.angle),{cx:ln,cy:w}=wc(D.x,D.y,he.x-jt*mt,he.y-gn*mt,he.x+jt*mt,he.y+gn*mt),Y=D.x-ln,se=D.y-w,K=an+9.5;if(Y*Y+se*se<K*K){let te=Math.max(1e-4,Math.hypot(Y,se)),Oe=Y/te,tt=se/te;if(he.x<90&&Oe<.25?(Oe=.92,tt=tt*.35):he.x>300&&Oe>-.25&&(Oe=-.92,tt=tt*.35),D.x=ln+Oe*(K+.8),D.y=w+tt*(K+.8),D.vx=Oe*420,D.vy=tt*420,C.targetFlash[ie]=1,L(he.points),pe(ie,D),f.current!=="quest"){let Xe=he.kind==="shield"?"hit_athena":he.kind==="crown"?"hit_zeus":he.realm===3?"hit_ares":he.realm===6?"hit_artemis":"hit_hermes";he.kind!=="crown"&&d.current?.hit(Xe)}if(he.kind==="pegasus")$e(D);else if(he.kind==="crown")C.summits+=1,C.mult=Math.min(8,C.mult+1),C.lightningFlash=1,C.realmFlash=1,o.current.zeusThunder(),be?.spawnBurst(he.x,he.y,16771189,24,5.5),Ae("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*C.mult).toLocaleString()} \xB7 ${C.mult}X`,"#ffe97d",3),d.current?.trigger("victory_olympus"),C.godFlash[9]=1,D.gold=!0,D.vx=220,D.vy=180;else if(he.kind==="shield")C.checkpointArmed=[!0,!0,!0,!0],o.current.realmUp(lt[7].noteHz),be?.spawnBurst(he.x,he.y,lt[7].primary,12,3.5),Ae("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",lt[7].cssPrimary,1.8);else if(he.kind==="drop"){C.targetDown[ie]=!0,o.current.bumper(lt[he.realm-1].noteHz*1.8),be?.spawnBurst(he.x,he.y,lt[he.realm-1].primary,10,3);let Xe=gi.map((qe,ft)=>({d:qe,idx:ft})).filter(qe=>qe.d.kind==="drop"&&qe.d.realm===he.realm);Xe.every(qe=>C.targetDown[qe.idx])&&(L(25e3),Ae(`${lt[he.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",lt[he.realm-1].cssPrimary,1.6),Xe.forEach(qe=>C.targetDown[qe.idx]=!1))}}}R()&&(Ge(D),Ke(D)),D.x<22+9.5&&(D.x=22+9.5,D.vx=Math.abs(D.vx)*.6),D.x>404-9.5&&(D.x=404-9.5,D.vx=-Math.abs(D.vx)*.6),D.y<24&&(D.y=24,D.vy=Math.abs(D.vy)*.6),C.mode;{let ie=l.current,he=f.current==="quest"&&ie.dashBallId===D.id&&ie.dashT>0;C.v17Attractors.step(D,We,C.time,he,C.labyrinthCooldown<=0&&!C.labyrinthActive)}D.y>2535&&(D.dead=!0,R()&&C.mode==="playing"&&l.current.phase!=="victory"&&Ct(D))}}{let O=C.v17Attractors;if(O.tick(Pe),O.events.length){for(let D of O.events)D.id==="siren"&&D.kind==="snag"?(d.current?.hit("hit_sirens"),be?.spawnBurst(D.x,D.y,6288127,10,3)):D.id==="charybdis"&&D.kind==="snag"?(d.current?.hit("hit_poseidon"),be?.spawnBurst(D.x,D.y,2087167,12,3.4)):D.kind==="release"&&be?.spawnBurst(D.x,D.y,16777215,14,4.5);O.events.length=0}}if(C.mode==="playing"&&!C.labyrinthActive){for(let O of C.balls)if(!(O.dead||O.shooter||O.rampId!==null||O.pegasusCarry)){for(let D of MM)Math.hypot(O.x-D.x,O.y-D.y)<D.r&&d.current?.hit(D.clip);Math.hypot(O.x-C.odyssey.x,O.y-C.odyssey.y)<iu+14&&C.odyssey.phase===0&&C.odyssey.cooldown>0&&d.current?.hit("hit_odysseus")}}for(let O of C.balls){let D=!1;for(let Ce=0;Ce<C.flippers.length&&!D;Ce++){let ie=C.flippers[Ce];if(!ie.pressed)continue;let he=kn[Ce],mt=he.px+Math.cos(ie.angle)*he.len,an=he.py+Math.sin(ie.angle)*he.len,{cx:Qt,cy:jt}=wc(O.x,O.y,he.px,he.py,mt,an);(Math.hypot(O.x-Qt,O.y-jt)<55||Math.hypot(O.x-he.px,O.y-he.py)<55)&&(D=!0)}if(D||O.dead||O.shooter||O.pegasusCarry||O.odysseyCarry||O.rampId!==null||C.labyrinthActive){O.stuckT=0,O.stuckX=O.x,O.stuckY=O.y,O.boxT=0,O.boxMinX=O.boxMaxX=O.x,O.boxMinY=O.boxMaxY=O.y;continue}if(Math.hypot(O.x-O.stuckX,O.y-O.stuckY)>32?(O.stuckX=O.x,O.stuckY=O.y,O.stuckT=0):O.stuckT+=Pe,O.stuckT>=.9){let Ce=O.x<197?1:-1,ie=!1;for(let he of kn)Math.abs(O.y-(he.py-8))<26&&Math.abs(O.x-he.px)<92&&Math.abs(O.x-he.px)>8&&(he.side==="L"?O.x<he.px:O.x>he.px)&&(ie=!0);if(ie){let he=kn.find(mt=>Math.abs(O.y-(mt.py-8))<26&&Math.abs(O.x-mt.px)<92&&(mt.side==="L"?O.x<mt.px:O.x>mt.px));he&&(O.x=he.side==="L"?he.px+44:he.px-44,O.y=he.py+34),O.vx=Ce*200,O.vy=220}else O.x=Math.max(22+9.5+10,Math.min(372-9.5-10,O.x+Ce*14)),O.y=Math.max(55,O.y-8),O.vx=Ce*280,O.vy=-260;O.stuckT=0,O.stuckX=O.x,O.stuckY=O.y,O.boxT=0,O.boxMinX=O.boxMaxX=O.x,O.boxMinY=O.boxMaxY=O.y,be?.spawnBurst(O.x,O.y,lt[C.activeRealm-1].primary,6,2.2)}}C.sisyphusPush>0?(C.sisyphusPush=Math.max(0,C.sisyphusPush-N*2.6),C.sisyphusPush===0&&(C.sisyphusReturn=1)):C.sisyphusReturn>0&&(C.sisyphusReturn=Math.max(0,C.sisyphusReturn-N*.55)),C.prometheusFlash=Math.max(0,C.prometheusFlash-N*1.6),C.prometheusPeck=Math.max(0,C.prometheusPeck-N*1.2),C.labyrinthCooldown>0&&(C.labyrinthCooldown=Math.max(0,C.labyrinthCooldown-N)),C.phalanxCooldown>0&&(C.phalanxCooldown=Math.max(0,C.phalanxCooldown-N)),C.phalanxFlash>0&&(C.phalanxFlash=Math.max(0,C.phalanxFlash-N*1.4)),C.labyrinthShield>0&&(C.labyrinthShield=Math.max(0,C.labyrinthShield-N));let re=C.godAttack,Rt=C.balls.find(O=>!O.dead&&!O.shooter),$t=C.balls.find(O=>!O.dead&&!O.shooter&&!O.pegasusCarry&&O.rampId===null);if(!C.labyrinthActive){if(re.phase==="idle"){if(Rt&&(re.cooldown-=N,re.cooldown<=0)){let O=$t??Rt,D=qo(O.y).level,Ce=Jo[D-1],ie=lt[D-1];re.level=D,re.phase="charge",re.dur=.75,re.timer=re.dur,re.originX=Ce.x,re.originY=Ce.y,re.targetX=Math.max(58,Math.min(336,O.x)),re.targetY=Math.max(ie.yTop+45,Math.min(ie.yBot-45,O.y)),re.projX=Ce.x,re.projY=re.targetY,re.hitApplied=!1,C.godFlash[D-1]=1,o.current.godPower(D,!1),Ae(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][D-1],`${ie.name} CHARGES POWER\u2026`,ie.cssPrimary,1.1)}}else if(re.phase==="charge")re.timer-=N,C.godFlash[re.level-1]=1,re.timer<=0&&(re.phase="fire",re.dur=re.level===8?1.8:1.2,re.timer=re.dur,re.hitApplied=!1,o.current.godPower(re.level,!0),be?.spawnBurst(re.originX,re.originY,lt[re.level-1].primary,14,3.5),re.level===7&&(C.shakeX=8,C.shakeY=6,C.shakeT=.24),re.level===10&&(C.lightningFlash=.95),Ae(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][re.level-1],`${lt[re.level-1].name} ATTACKS \u2014 DODGE!`,lt[re.level-1].cssAccent,1.4));else if(re.phase==="fire"){re.timer-=N;let O=Math.max(0,Math.min(1,1-re.timer/re.dur));C.godFlash[re.level-1]=Math.max(C.godFlash[re.level-1],.85);let Ce=C.labyrinthShield>0?void 0:$t;if(re.level===2||re.level===4||re.level===6)re.projX=390-O*380,re.projY=re.targetY,Ce&&!re.hitApplied&&Math.abs(Ce.x-re.projX)<34&&Math.abs(Ce.y-re.projY)<(re.level===6?32:85)&&(re.hitApplied=!0,Ce.vx-=250,Ce.vy+=re.level===6?140:40,be?.spawnBurst(Ce.x,Ce.y,lt[re.level-1].primary,12,2.8));else if(re.level===5)re.projX=re.targetX,re.projY=re.targetY,Ce&&!re.hitApplied&&O<.55&&Math.abs(Ce.y-re.targetY)<34&&(re.hitApplied=!0,Ce.vx+=230,Ce.vy-=90,be?.spawnBurst(Ce.x,Ce.y,lt[4].primary,12,2.8));else if(re.level===1)Ce&&Ce.y>2200&&(Ce.vy+=240*Pe);else if(re.level===3||re.level===7){let ie=30+O*180;if(Ce&&!re.hitApplied&&Math.hypot(Ce.x-re.targetX,Ce.y-re.targetY)<ie){re.hitApplied=!0;let he=Ce.x<197?1:-1;Ce.vx+=he*200,Ce.vy+=re.level===3?120:-130}}else if(re.level===8)Ce&&Ce.vy<0&&Ce.x>=136&&Ce.x<=258&&Math.abs(Ce.y-525)<16&&(Ce.y=542,Ce.vy=Math.abs(Ce.vy)*.75+140,Ce.vx+=(Ce.x<197?-1:1)*140,be?.spawnBurst(Ce.x,525,lt[7].primary,8,2.5));else if(re.level===9){if(Ce&&Math.hypot(Ce.x-re.targetX,Ce.y-re.targetY)<130){let ie=Math.atan2(Ce.y-re.targetY,Ce.x-re.targetX)+Math.PI*.5;Ce.vx+=Math.cos(ie)*300*Pe,Ce.vy+=Math.sin(ie)*220*Pe}}else re.level===10&&Ce&&!re.hitApplied&&O<.35&&Math.hypot(Ce.x-re.targetX,Ce.y-re.targetY)<62&&(re.hitApplied=!0,Ce.vy=Math.max(Ce.vy+320,300),Ce.vx+=(Math.random()-.5)*180,be?.spawnBurst(Ce.x,Ce.y,16771189,18,4.2));re.timer<=0&&(re.phase="idle",re.level=0,re.cooldown=1.55+Math.random()*1)}}let on=C.balls.filter(O=>!O.dead);on.length<C.balls.length&&(C.balls=on,C.balls.length===0&&(o.current.drain(),C.tilted=!1,C.tiltCount=0,C.ballNum<C.maxBalls?(C.ballNum+=1,Se(!0),Ae(`BALL ${C.ballNum} OF ${C.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(C.mode="gameover",Ae("GAME OVER",`FINAL SCORE ${Math.round(C.score).toLocaleString("en-US")}`,"#ff7b54",6))));let Yt=C.camY;if(C.balls.length>0){let O=2500;for(let Ce of C.balls)Ce.y<O&&(O=Ce.y);Yt=Math.max(320,Math.min(2235,O-100));let D=qo(O);if(D.level!==C.activeRealm){let Ce=D.level>C.activeRealm;C.activeRealm=D.level,Ce&&(C.realmFlash=1,D.level===10?(C.lightningFlash=.9,o.current.zeusThunder()):o.current.realmUp(D.noteHz),D.level>C.highestRealm&&(C.highestRealm=D.level,L(D.level*5e3)),C.odyssey.phase===1&&C.odyssey.carry||Ae(`LVL ${D.level} \xB7 ${D.name}`,D.title,D.cssPrimary,1.7)),f.current!=="quest"&&Ce&&C.mode==="playing"&&(E.current=D.level,d.current?.enterFloor(D.level,!0))}}if(C.camY+=(Yt-C.camY)*Math.min(1,N*6.8),C.pegasus.wingPhase+=N*(C.pegasus.active?15:6.5),!C.pegasus.active){let O=197+Math.sin(C.time*.85)*125,D=Math.max(150,C.camY-210+Math.cos(C.time*1.05)*40);C.pegasus.x+=(O-C.pegasus.x)*Math.min(1,N*3),C.pegasus.y+=(D-C.pegasus.y)*Math.min(1,N*3),C.pegasus.z=3.8+Math.sin(C.time*2.4)*.45,C.pegasus.heading=Math.cos(C.time*.85)*.45}},je=()=>{let N=ce.getContext("2d");if(!N)return;let C=ce.width,xe=ce.height,Pe=Math.min(window.devicePixelRatio||1,2);N.clearRect(0,0,C,xe);let We=n.current,dt=lt[Math.max(0,Math.min(9,We.activeRealm-1))],re=C-16*Pe,Rt=26*Pe,$t=xe-30*Pe,on=Math.max(60,$t-Rt);N.save(),N.fillStyle="rgba(8, 10, 18, 0.62)",N.strokeStyle="rgba(218, 180, 92, 0.45)",N.lineWidth=1*Pe,N.beginPath(),N.roundRect(re-8*Pe,Rt-8*Pe,16*Pe,on+16*Pe,8*Pe),N.fill(),N.stroke();for(let O=0;O<10;O++){let D=1-O/9,Ce=Rt+D*on,ie=We.activeRealm===O+1;N.fillStyle=ie?lt[O].cssPrimary:"rgba(255,255,255,0.28)",N.beginPath(),N.arc(re,Ce,(ie?4.2:2.3)*Pe,0,Math.PI*2),N.fill()}if(We.balls.length>0){let O=2500;for(let ie of We.balls)ie.y<O&&(O=ie.y);let D=Math.max(0,Math.min(1,O/2500)),Ce=Rt+D*on;N.fillStyle="#ffffff",N.shadowColor=dt.cssPrimary,N.shadowBlur=8*Pe,N.beginPath(),N.arc(re,Ce,3.6*Pe,0,Math.PI*2),N.fill(),N.shadowBlur=0}if(N.restore(),We.bannerT>0&&We.bannerText&&!d.current?.banner.visible){let O=Math.min(1,We.bannerT*1.8);N.save(),N.globalAlpha=O;let D=xe*.19;N.fillStyle="rgba(8, 9, 16, 0.78)",N.strokeStyle=We.bannerColor,N.lineWidth=1.6*Pe;let Ce=Math.min(C-44*Pe,300*Pe),ie=48*Pe;N.beginPath(),N.roundRect((C-Ce)*.5,D-ie*.5,Ce,ie,10*Pe),N.fill(),N.stroke(),N.textAlign="center",N.textBaseline="middle",N.fillStyle=We.bannerColor,N.font=`900 ${15*Pe}px Georgia, serif`,N.fillText(We.bannerText,C*.5,D-8*Pe),N.fillStyle="#f4ebd0",N.font=`700 ${10.5*Pe}px "Helvetica Neue", Arial, sans-serif`,N.fillText(We.bannerSub,C*.5,D+11*Pe),N.restore()}let Yt=l.current;if(f.current==="quest"&&Yt.active&&be&&We.mode!=="attract"){let O=(D,Ce)=>be.projectPlayfield(D,Ce,.6);We.mode==="playing"&&xp(N,Yt,O,Pe,C,xe,We.time),yp(N,Yt,Pe,C,xe,{dashCdMax:2.2,drachmas:h.current.drachmas}),p.current&&We.mode==="playing"&&(N.save(),N.fillStyle="rgba(4,5,10,0.45)",N.fillRect(0,0,C,xe),N.textAlign="center",N.textBaseline="middle",N.font="900 "+26*Pe+"px Georgia, serif",N.fillStyle="#ffe28a",N.fillText("PAUSED",C*.5,xe*.42),N.restore())}if(S.current>0&&(S.current-=1/60,N.save(),N.fillStyle=`rgba(255,244,210,${Math.min(.28,S.current*3.2)})`,N.fillRect(0,0,C,xe),N.restore()),We.mode==="attract"||We.mode==="gameover"){N.save();let O=xe*.78,D=.78+.22*Math.sin(We.time*5.2);N.globalAlpha=D,N.fillStyle="rgba(10, 10, 18, 0.82)",N.strokeStyle="#f0c869",N.lineWidth=1.8*Pe;let Ce=Math.min(C-48*Pe,286*Pe),ie=58*Pe;N.beginPath(),N.roundRect((C-Ce)*.5,O-ie*.5,Ce,ie,12*Pe),N.fill(),N.stroke(),N.textAlign="center",N.textBaseline="middle",N.fillStyle="#ffe89e",N.font=`900 ${15*Pe}px Georgia, serif`,N.fillText(We.mode==="gameover"?"TAP TO CLIMB AGAIN":f.current==="quest"?"TAP TO BEGIN THE ODYSSEY":"TAP TO CLIMB OLYMPUS",C*.5,O-10*Pe),N.fillStyle="#cbd6e8",N.font=`600 ${10.5*Pe}px "Helvetica Neue", Arial, sans-serif`,N.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",C*.5,O+12*Pe),N.restore()}},Pt=N=>{let C=Math.min(.033,Math.max(.001,(N-st)/1e3));st=N,ut(C);let xe=n.current,Pe={time:xe.time,activeRealm:xe.activeRealm,camY:xe.camY,balls:xe.balls,flippers:xe.flippers,bumperFlash:xe.bumperFlash,targetDown:xe.targetDown,targetFlash:xe.targetFlash,slingFlash:xe.slingFlash,checkpointArmed:xe.checkpointArmed,checkpointFlash:xe.checkpointFlash,rampFlash:xe.rampFlash,godFlash:xe.godFlash,godAttack:{level:xe.godAttack.level,phase:xe.godAttack.phase,progress:xe.godAttack.dur>0?Math.max(0,Math.min(1,1-xe.godAttack.timer/xe.godAttack.dur)):0,originX:xe.godAttack.originX,originY:xe.godAttack.originY,targetX:xe.godAttack.targetX,targetY:xe.godAttack.targetY,projX:xe.godAttack.projX,projY:xe.godAttack.projY},pegasus:xe.pegasus,plungerPull:xe.plungerPull,sisyphusPush:xe.sisyphusPush,sisyphusReturn:xe.sisyphusReturn,prometheusFlash:xe.prometheusFlash,prometheusPeck:xe.prometheusPeck,labyrinthActive:xe.labyrinthActive,labyrinthCooldown:xe.labyrinthCooldown,phalanxFlash:xe.phalanxFlash,labyrinthShield:xe.labyrinthShield,shooterWaiting:xe.balls.some(We=>We.shooter),odyssey:xe.odyssey,labyrinthSink:Mn,achilles:(()=>{let We=l.current;return{dashing:f.current==="quest"&&We.dashT>0,slashSeq:xe.achillesSlash+(f.current==="quest"?We.slashSeq:0)}})(),attractorLabyrinthReady:xe.labyrinthCooldown<=0&&!xe.labyrinthActive,camPreset:T.current,quest:(()=>{let We=l.current,dt=f.current==="quest"&&We.active&&xe.mode!=="attract";return{active:dt,floor:We.floor,gateY:Lr(We.floor),gateOpen:We.gateOpen,gateShatter:We.gateShatter,dashReady:We.dashCd<=0,fury:We.blessings.ares>0,enemies:dt?We.enemies.map(re=>({id:re.id,name:re.name,x:re.x,y:re.y,boss:re.boss,alive:re.alive,flash:re.flash,deathT:re.deathT,bob:re.bob,onBumper:re.bumper>=0})):[]}})(),lightningFlash:xe.lightningFlash,realmFlash:xe.realmFlash,shakeX:xe.shakeX,shakeY:xe.shakeY};if(be?.render(Pe,C),be&&(globalThis.__wrathCam={...be.camDebug}),je(),xe.labyrinthActive!==r.current&&(r.current=xe.labyrinthActive,Te(xe.labyrinthActive)),xt+=C,xt>=.08){xt=0;let We=xe.camY;xe.balls.length>0&&(We=Math.min(...xe.balls.map(re=>re.y)));let dt=Math.round((2500-We)/2500*100);if(f.current==="quest"){let re=l.current,Rt=h.current,$t=fu(re,Rt),on=$t>0?Math.max(0,Math.min(1,1-re.dashCd/$t)):1;J(Yt=>{let O=p.current;return Yt.drachmas===Rt.drachmas&&Yt.floor===re.floor&&Yt.phase===re.phase&&Yt.mode===xe.mode&&Math.abs(Yt.dashFrac-on)<.02&&Yt.bestFloor===Rt.bestFloor?Yt:{...Yt,drachmas:Rt.drachmas,floor:re.floor,phase:re.phase,mode:xe.mode,dashFrac:on,dashReady:re.dashCd<=0,bestFloor:Rt.bestFloor}}),re.phase==="blessing"&&Z(Yt=>Yt||!0)}else J(re=>re.mode===xe.mode?re:{...re,mode:xe.mode});j({score:xe.score,best:xe.best,ballNum:xe.ballNum,maxBalls:xe.maxBalls,realm:xe.activeRealm,altitude:dt,pegasusCharge:xe.pegasus.charge,pegasusActive:xe.pegasus.active,summits:xe.summits,mult:xe.mult,mode:xe.mode,tilted:xe.tilted,sound:o.current.enabled})}wt=requestAnimationFrame(Pt)};return wt=requestAnimationFrame(Pt),()=>{cancelAnimationFrame(wt),me.disconnect(),be?.dispose(),s.current=null}},[Ue,Se,$e,Ae]),(0,Ye.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[x!=="quest"&&(0,Ye.jsx)(TM,{hud:Be,onStart:at,onSound:ct,questMode:x,onMode:$,onUpgrades:oe,onPause:fe,paused:G,drachmas:q.drachmas,camPreset:b,onCam:v}),(0,Ye.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:it,onPointerUp:gt,onPointerCancel:gt,onLostPointerCapture:gt,onContextMenu:P=>P.preventDefault(),children:[(0,Ye.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,Ye.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}}),M.clip&&(0,Ye.jsxs)("div",{"data-v15":"story-banner","data-v15-clip":M.clip,"data-v15-visible":M.visible?"1":"0","aria-live":"polite",style:{position:"absolute",left:"50%",top:x==="quest"?96:"27%",transform:"translateX(-50%)",width:"min(86%, 330px)",zIndex:24,pointerEvents:"none",boxSizing:"border-box",padding:"7px 12px 8px",borderRadius:10,background:"linear-gradient(180deg, rgba(10,9,18,0.80), rgba(6,6,12,0.70))",border:"1px solid rgba(222,180,86,0.85)",boxShadow:"0 0 0 1px rgba(0,0,0,0.45), 0 4px 14px rgba(0,0,0,0.45), inset 0 0 18px rgba(212,170,79,0.10)",textAlign:"center",opacity:M.visible?1:0,transition:"opacity 0.55s ease",animation:"wrathStoryIn 0.28s ease-out"},children:[(0,Ye.jsx)("style",{children:"@keyframes wrathStoryIn{from{opacity:0;transform:translateX(-50%) translateY(-6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}"}),(0,Ye.jsx)("div",{"data-v15":"story-speaker",style:{font:'900 11px/1.2 "Helvetica Neue", Arial, sans-serif',letterSpacing:1.4,color:"#ffd76a",textShadow:"0 1px 2px #000"},children:M.speaker}),(0,Ye.jsx)("div",{"data-v15":"story-quote",style:{marginTop:3,font:'italic 600 13.5px/1.3 Georgia, "Times New Roman", serif',color:"#ffffff",textShadow:"0 1px 3px #000"},children:M.quote})]},M.seq),x==="quest"&&(0,Ye.jsxs)("div",{"data-v14":"quest-hud",style:{position:"absolute",top:6,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:4,zIndex:26,pointerEvents:"none"},children:[(0,Ye.jsx)("div",{"data-v13":"mode-toggle",onPointerDown:P=>P.stopPropagation(),style:{pointerEvents:"auto",display:"flex",height:24,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",overflow:"hidden",background:"rgba(10,11,18,0.72)",backdropFilter:"blur(3px)"},children:["quest","classic"].map(P=>(0,Ye.jsx)("button",{type:"button","data-v13-mode":P,onClick:()=>$(P),style:{border:"none",padding:"0 7px",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",color:x===P?"#1a1206":"#d9c28a",background:x===P?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:P==="quest"?"QUEST":"CLASSIC"},P))}),(0,Ye.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":b,onPointerDown:P=>P.stopPropagation(),onClick:v,style:{pointerEvents:"auto",height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"},children:["CAM ",b.toUpperCase()]})]}),x==="quest"&&(0,Ye.jsxs)("div",{"data-v14":"quest-right",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",top:6,right:6,display:"flex",alignItems:"center",gap:4,zIndex:26},children:[(0,Ye.jsxs)("button",{type:"button","data-v13":"upgrades-btn",onClick:oe,style:{height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#ffd75e",font:'800 10.5px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer",whiteSpace:"nowrap"},children:["\u25C9",q.drachmas]}),Be.mode==="playing"&&(0,Ye.jsx)("button",{type:"button","data-v13":"pause-btn",onClick:fe,style:{height:24,width:26,padding:0,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:G?"\u25B6":"\u275A\u275A"})]}),x==="quest"&&Be.mode==="playing"&&(0,Ye.jsxs)("button",{type:"button","data-v13":"dash","aria-label":"Hero Dash",onPointerDown:P=>{P.preventDefault(),P.stopPropagation(),X()},style:{position:"absolute",left:"50%",bottom:"calc(10px + env(safe-area-inset-bottom))",transform:"translateX(-50%)",width:74,height:74,borderRadius:"50%",border:"2.5px solid #ffe28a",background:q.dashReady?"radial-gradient(circle at 50% 35%, #fff3b8 0%, #f2b930 45%, #9c5f08 100%)":"radial-gradient(circle at 50% 35%, #4a4436 0%, #2a2720 60%, #15140f 100%)",color:q.dashReady?"#2a1600":"#a89a72",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,boxShadow:q.dashReady?"0 0 18px rgba(255,205,80,0.75), inset 0 0 0 2px rgba(255,255,255,0.25)":"0 2px 8px rgba(0,0,0,0.6)",zIndex:20,touchAction:"none",cursor:"pointer",padding:0},children:[(0,Ye.jsxs)("svg",{viewBox:"0 0 74 74",style:{position:"absolute",inset:-2,width:78,height:78,pointerEvents:"none",transform:"rotate(-90deg)"},children:[(0,Ye.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"4"}),(0,Ye.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:q.dashReady?"#fffbe0":"#ffd75e",strokeWidth:"4",strokeLinecap:"round",strokeDasharray:2*Math.PI*34,strokeDashoffset:2*Math.PI*34*(1-q.dashFrac)})]}),(0,Ye.jsx)("span",{style:{position:"relative",display:"block",fontSize:20,lineHeight:1},children:"\u2604"}),(0,Ye.jsx)("span",{style:{position:"relative",display:"block",marginTop:2},children:"DASH"})]}),x==="quest"&&(Be.mode==="attract"||Be.mode==="gameover")&&!W&&(0,Ye.jsxs)("div",{"data-v13":"start-menu",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",left:"50%",top:"calc(50% - 118px)",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:22,width:280},children:[(0,Ye.jsx)("div",{style:{font:"900 20px/1.1 Georgia, serif",letterSpacing:1.5,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"ODYSSEY QUEST"}),(0,Ye.jsxs)("div",{style:{font:'700 11px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e8dcc0",textAlign:"center",textShadow:"0 1px 3px #000"},children:["10 floors \xB7 Hades \u2192 Zeus \xB7 Best floor ",q.bestFloor,"/10"]}),(0,Ye.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,Ye.jsx)("button",{type:"button","data-v13":"start-quest",onClick:()=>at(),style:{height:36,padding:"0 18px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:Be.mode==="gameover"?"NEW RUN":"START QUEST"}),(0,Ye.jsxs)("button",{type:"button","data-v13":"start-upgrades",onClick:()=>oe(),style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.6,cursor:"pointer"},children:["UPGRADES \u25C9",q.drachmas]})]})]}),G&&Be.mode==="playing"&&!W&&(0,Ye.jsxs)("div",{"data-v13":"pause-menu",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",left:"50%",top:"52%",transform:"translate(-50%,-50%)",display:"flex",gap:8,zIndex:24},children:[(0,Ye.jsx)("button",{type:"button",onClick:fe,style:{height:36,padding:"0 16px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"RESUME"}),x==="quest"&&(0,Ye.jsx)("button",{type:"button",onClick:oe,style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"UPGRADES"})]}),B&&x==="quest"&&(0,Ye.jsxs)("div",{"data-v13":"blessings","data-grok-keep-colors":"",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",inset:0,zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,background:"rgba(4,5,12,0.72)",padding:"0 10px"},children:[(0,Ye.jsx)("div",{style:{font:"900 19px/1.1 Georgia, serif",letterSpacing:1.2,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"CHOOSE A GOD BLESSING"}),(0,Ye.jsxs)("div",{style:{font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',color:"#d8ccb0"},children:["Floor ",l.current.floor," cleared \xB7 tap a card to climb on"]}),(0,Ye.jsx)("div",{style:{display:"flex",gap:8,width:"100%",justifyContent:"center"},children:H.map(P=>{let ce=xc.find(be=>be.id===P),we=l.current.blessings[P];return(0,Ye.jsxs)("button",{type:"button","data-v13-blessing":P,onClick:()=>ve(P),style:{flex:"1 1 0",maxWidth:118,minHeight:190,borderRadius:14,border:"2px solid "+ce.color,background:"linear-gradient(180deg, #23263a 0%, #12131f 60%, #0a0a12 100%)",boxShadow:"0 0 16px "+ce.color+"66, inset 0 0 0 1px rgba(255,255,255,0.06)",color:"#f4ebd0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:6,padding:"12px 6px 10px",cursor:"pointer",touchAction:"manipulation"},children:[(0,Ye.jsx)("span",{style:{fontSize:34,lineHeight:1},children:ce.icon}),(0,Ye.jsx)("span",{style:{font:'900 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,color:ce.color},children:ce.god}),(0,Ye.jsx)("span",{style:{font:"900 13px/1.15 Georgia, serif",color:"#fff3c4",textAlign:"center"},children:ce.name}),(0,Ye.jsx)("span",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e4dcc8",textAlign:"center"},children:ce.desc}),we>0&&(0,Ye.jsxs)("span",{style:{font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["OWNED x",we]})]},P)})})]}),W&&(0,Ye.jsx)("div",{"data-v13":"upgrades","data-grok-keep-colors":"",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",inset:0,zIndex:40,background:"rgba(4,5,12,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:(0,Ye.jsxs)("div",{style:{width:"100%",maxWidth:350,borderRadius:16,border:"2px solid #d4aa4f",background:"linear-gradient(180deg, #1c1a26, #0c0c14)",padding:"14px 12px 12px",boxShadow:"0 0 24px rgba(255,200,80,0.25)"},children:[(0,Ye.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[(0,Ye.jsx)("span",{style:{font:"900 18px/1 Georgia, serif",color:"#ffe9a8",letterSpacing:1},children:"OLYMPIAN UPGRADES"}),(0,Ye.jsxs)("span",{"data-v13":"upgrade-balance",style:{font:'900 14px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["\u25C9 ",q.drachmas]})]}),gc.map(P=>{let ce=q.upgrades[P.id],we=cu(P.id,ce),be=we!==null&&q.drachmas>=we;return(0,Ye.jsxs)("div",{"data-v13-upgrade":P.id,style:{display:"flex",alignItems:"center",gap:8,padding:"8px 6px",borderTop:"1px solid rgba(212,170,79,0.25)"},children:[(0,Ye.jsx)("span",{style:{fontSize:22,width:28,textAlign:"center"},children:P.icon}),(0,Ye.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Ye.jsxs)("div",{style:{font:'900 13px/1.2 "Helvetica Neue", Arial, sans-serif',color:"#fff3c4"},children:[P.name," ",(0,Ye.jsxs)("span",{style:{color:"#d9c28a",fontWeight:700},children:["Lv ",ce,"/",P.max]})]}),(0,Ye.jsx)("div",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#cfc6b0"},children:P.desc(ce)})]}),(0,Ye.jsx)("button",{type:"button","data-v13-buy":P.id,onClick:()=>Q(P.id),disabled:!be,style:{minWidth:70,height:32,borderRadius:999,border:"1.5px solid "+(be?"#ffe28a":"#5a5340"),background:be?"linear-gradient(180deg, #ffe28a, #d99a2b)":"#1a1a20",color:be?"#2a1600":"#8a8068",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:be?"pointer":"default"},children:we===null?"MAX":"\u25C9 "+we})]},P.id)}),(0,Ye.jsx)("button",{type:"button","data-v13":"upgrades-close",onClick:le,style:{marginTop:10,width:"100%",height:36,borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#f6db8d",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:"CLOSE"})]})})]}),ue&&(0,Ye.jsx)(bp,{onExit:et})]})}export{SM as default};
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
