var Xf=Object.create;var $h=Object.defineProperty;var Yf=Object.getOwnPropertyDescriptor;var qf=Object.getOwnPropertyNames;var Zf=Object.getPrototypeOf,$f=Object.prototype.hasOwnProperty;var Jh=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Jf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qf(e))!$f.call(i,s)&&s!==t&&$h(i,s,{get:()=>e[s],enumerable:!(n=Yf(e,s))||n.enumerable});return i};var Io=(i,e,t)=>(t=i!=null?Xf(Zf(i)):{},Jf(e||!i||!i.__esModule?$h(t,"default",{value:i,enumerable:!0}):t,i));var kf=Jh(ic=>{"use strict";var _E=Symbol.for("react.transitional.element"),bE=Symbol.for("react.fragment");function Gf(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:_E,type:i,key:n,ref:e!==void 0?e:null,props:t}}ic.Fragment=bE;ic.jsx=Gf;ic.jsxs=Gf});var Ao=Jh((_b,zf)=>{"use strict";zf.exports=kf()});var CE=globalThis.Audio,PE=globalThis.Avatar,IE=globalThis.AvatarStack,LE=globalThis.Await,HE=globalThis.BackToTop,DE=globalThis.Bars,NE=globalThis.BulletList,FE=globalThis.Button,BE=globalThis.CalendarHeatmap,UE=globalThis.Callout,OE=globalThis.CardCarousel,GE=globalThis.CardGrid,kE=globalThis.Checkbox,zE=globalThis.Checklist,VE=globalThis.CodeBlock,WE=globalThis.ColumnSeries,XE=globalThis.Columns,YE=globalThis.Confirm,qE=globalThis.ConfirmButton,ZE=globalThis.DayView,$E=globalThis.Diagram,JE=globalThis.Divider,KE=globalThis.Equation,QE=globalThis.Floating,jE=globalThis.Footnote,eM=globalThis.Frac,tM=globalThis.Fragment,nM=globalThis.Gallery,iM=globalThis.Grid,sM=globalThis.Heatmap,rM=globalThis.Image,oM=globalThis.Input,aM=globalThis.Legend,lM=globalThis.LineChart,cM=globalThis.LinkButton,hM=globalThis.LinkCards,uM=globalThis.MapView,dM=globalThis.Matrix2x2,fM=globalThis.Metrics,pM=globalThis.MonthView,mM=globalThis.NumberedList,gM=globalThis.Page,xM=globalThis.PageHero,yM=globalThis.PageMeta,EM=globalThis.Paren,MM=globalThis.PhotoStrip,vM=globalThis.Pie,_M=globalThis.Pow,bM=globalThis.ProductCard,SM=globalThis.ProductRows,TM=globalThis.Properties,wM=globalThis.ProsCons,RM=globalThis.Quote,AM=globalThis.RatingSummary,CM=globalThis.ReplyButton,PM=globalThis.Rows,IM=globalThis.Scatter,LM=globalThis.Section,HM=globalThis.Segmented,DM=globalThis.Select,NM=globalThis.Sequence,FM=globalThis.SourceStamp,BM=globalThis.Sqrt,UM=globalThis.StackedBars,OM=globalThis.Stamp,GM=globalThis.Status,kM=globalThis.Stepper,zM=globalThis.Steps,VM=globalThis.Suggestions,WM=globalThis.Sum,XM=globalThis.SvgArrow,YM=globalThis.Table,qM=globalThis.TableOfContents,ZM=globalThis.Text,$M=globalThis.TextLink,JM=globalThis.Toggle,KM=globalThis.Venn,QM=globalThis.Video,jM=globalThis.WatchCard,ev=globalThis.WeekView,tv=globalThis.YearInReview,nv=globalThis.computeDAGLayout,iv=globalThis.definePage,sv=globalThis.refreshSources,en=globalThis.useCallback,os=globalThis.useEffect,rv=globalThis.useGrokTheme,ov=globalThis.useMemo,av=globalThis.useReducer,Vt=globalThis.useRef,lv=globalThis.useSource,Gn=globalThis.useState;var je=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function Lo(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return je[e]}var wi=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],br=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function Kh(i,e,t,n,s,r,o="outer"){let a=[];for(let c=0;c<r;c++){let l=n+(s-n)*(c/r),u=n+(s-n)*((c+1)/r);a.push({x1:i+Math.cos(l)*t,y1:e+Math.sin(l)*t,x2:i+Math.cos(u)*t,y2:e+Math.sin(u)*t,rest:.5,kind:o})}return a}var Ho=[...Kh(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...Kh(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],oi=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],ai=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],Do=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],Gi=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],No=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],hn={x:197,y:322,r:15},Sr=8,Qh=[{side:-1,x1:22,x2:100,y1:1530,y2:1852},{side:1,x1:294,x2:372,y1:1530,y2:1852}],cc=-860,jh=5200,eu=1.6;var zu=0,Jc=1,Vu=2;var co=1,Wu=2,lr=3,Qi=0,En=1,At=2,ms=0,cr=1,It=2,Kc=3,Qc=4,Xu=5;var gs=100,Yu=101,qu=102,Zu=103,$u=104,Ju=200,Ku=201,Qu=202,ju=203,jc=204,eh=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,xa=0,ya=1,Ea=2,ks=3,Ma=4,va=5,_a=6,ba=7,th=0,cd=1,hd=2,yi=0,nh=1,ih=2,sh=3,ho=4,rh=5,oh=6,ah=7;var lh=300,Fi=301,ji=302,uo=303,fo=304,Pn=1e3,Cn=1001,Sa=1002,Xt=1003,ja=1004;var ch=1005;var yn=1006,ud=1007;var xs=1008;var wn=1009,hh=1010,uh=1011,hr=1012,el=1013,Qn=1014,Mn=1015,jn=1016,tl=1017,nl=1018,ys=1020,dh=35902,fh=35899,ph=1021,mh=1022,ei=1023,ui=1026,Ei=1027,il=1028,sl=1029,es=1030,rl=1031;var ol=1033,po=33776,mo=33777,go=33778,xo=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,yo=37490,gl=37491,xl=37808,yl=37809,El=37810,Ml=37811,vl=37812,_l=37813,bl=37814,Sl=37815,Tl=37816,wl=37817,Rl=37818,Al=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Hl=36495,Dl=36283,Nl=36284,Eo=36285,Fl=36286;var Nr=2300,Ta=2301,pa=2302,Uc=2303,Oc=2400,Gc=2401,kc=2402;var dd=3200;var Bl=0,fd=1,Bi="",Qt="srgb",Fr="srgb-linear",Br="linear",Rt="srgb";var ma=7680;var pd=519,md=512,gd=513,xd=514,gh=515,yd=516,Ed=517,xh=518,yh=519,Md=35044,Ul=35048;var Eh="300 es",zn=2e3,zs=2001;function Kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qf.Float16Array=Float16Array);function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=Vs("canvas");return i.style.display="block",i}var tu={},Ws=null;function Mh(...i){let e="THREE."+i.shift();Ws?Ws("log",e,...i):console.log(e,...i)}function _d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=_d(i);let e="THREE."+i.shift();if(Ws)Ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=_d(i);let e="THREE."+i.shift();if(Ws)Ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hi(...i){let e=i.join(" ");e in tu||(tu[e]=!0,rt(...i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd={[xa]:xa,[Ea]:_a,[Ma]:Ma,[ks]:va,[ya]:ya,[_a]:Ea,[ba]:ba,[va]:ks},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,wa=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function ep(i,e){return(i%e+e)%e}function uc(i,e,t){return(1-t)*i+t*e}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||c!==h||l!==p||u!==g){let m=c*h+l*p+u*g+f*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let d=1-a;if(m<.9995){let E=Math.acos(m),b=Math.sin(E);d=Math.sin(d*E)/b,a=Math.sin(a*E)/b,c=c*d+h*a,l=l*d+p*a,u=u*d+g*a,f=f*d+x*a}else{c=c*d+h*a,l=l*d+p*a,u=u*d+g*a,f=f*d+x*a;let E=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=E,l*=E,u*=E,f*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new z,nu=new Sn,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],E=s[1],b=s[4],M=s[7],S=s[2],_=s[5],y=s[8];return r[0]=o*x+a*E+c*S,r[3]=o*m+a*b+c*_,r[6]=o*d+a*M+c*y,r[1]=l*x+u*E+f*S,r[4]=l*m+u*b+f*_,r[7]=l*d+u*M+f*y,r[2]=h*x+p*E+g*S,r[5]=h*m+p*b+g*_,r[8]=h*d+p*M+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=t*f+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new ht,iu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var _t=ip();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Vs("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var rp=0,mc=new z,pn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=yn,o=xs,a=ei,c=wn,l=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ur(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=lh;pn.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(p+1)/2,S=(d+1)/2,_=(u+h)/4,y=(f+x)/4,v=(g+m)/4;return b>M&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=_/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-x)/E,this.z=(h-u)/E,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,f,h,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,f,h,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,p=c*f,g=l*u,x=l*f;t[0]=h+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,p=c*f,g=l*u,x=l*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,ap)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ki.crossVectors(n,Rn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ki.crossVectors(n,Rn)),ki.normalize(),Fo.crossVectors(Rn,ki),s[0]=ki.x,s[4]=Fo.x,s[8]=Rn.x,s[1]=ki.y,s[5]=Fo.y,s[9]=Rn.y,s[2]=ki.z,s[6]=Fo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],E=n[3],b=n[7],M=n[11],S=n[15],_=s[0],y=s[4],v=s[8],D=s[12],T=s[1],W=s[5],Y=s[9],O=s[13],j=s[2],N=s[6],X=s[10],G=s[14],k=s[3],$=s[7],te=s[11],fe=s[15];return r[0]=o*_+a*T+c*j+l*k,r[4]=o*y+a*W+c*N+l*$,r[8]=o*v+a*Y+c*X+l*te,r[12]=o*D+a*O+c*G+l*fe,r[1]=u*_+f*T+h*j+p*k,r[5]=u*y+f*W+h*N+p*$,r[9]=u*v+f*Y+h*X+p*te,r[13]=u*D+f*O+h*G+p*fe,r[2]=g*_+x*T+m*j+d*k,r[6]=g*y+x*W+m*N+d*$,r[10]=g*v+x*Y+m*X+d*te,r[14]=g*D+x*O+m*G+d*fe,r[3]=E*_+b*T+M*j+S*k,r[7]=E*y+b*W+M*N+S*$,r[11]=E*v+b*Y+M*X+S*te,r[15]=E*D+b*O+M*G+S*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15],E=c*p-l*h,b=a*p-l*f,M=a*h-c*f,S=o*p-l*u,_=o*h-c*u,y=o*f-a*u;return t*(x*E-m*b+d*M)-n*(g*E-m*S+d*_)+s*(g*b-x*S+d*y)-r*(g*M-x*_+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],E=t*a-n*o,b=t*c-s*o,M=t*l-r*o,S=n*c-s*a,_=n*l-r*a,y=s*l-r*c,v=u*x-f*g,D=u*m-h*g,T=u*d-p*g,W=f*m-h*x,Y=f*d-p*x,O=h*d-p*m,j=E*O-b*Y+M*W+S*T-_*D+y*v;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/j;return e[0]=(a*O-c*Y+l*W)*N,e[1]=(s*Y-n*O-r*W)*N,e[2]=(x*y-m*_+d*S)*N,e[3]=(h*_-f*y-p*S)*N,e[4]=(c*T-o*O-l*D)*N,e[5]=(t*O-s*T+r*D)*N,e[6]=(m*M-g*y-d*b)*N,e[7]=(u*y-h*M+p*b)*N,e[8]=(o*Y-a*T+l*v)*N,e[9]=(n*T-t*Y-r*v)*N,e[10]=(g*_-x*M+d*E)*N,e[11]=(f*M-u*_-p*E)*N,e[12]=(a*D-o*W-c*v)*N,e[13]=(t*W-n*D+s*v)*N,e[14]=(x*b-g*S-m*E)*N,e[15]=(u*S-f*b+h*E)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,g=r*f,x=o*u,m=o*f,d=a*f,E=c*l,b=c*u,M=c*f,S=n.x,_=n.y,y=n.z;return s[0]=(1-(x+d))*S,s[1]=(p+M)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(p-M)*_,s[5]=(1-(h+d))*_,s[6]=(m+E)*_,s[7]=0,s[8]=(g+b)*y,s[9]=(m-E)*y,s[10]=(1-(h+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),c=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let l=1/o,u=1/a,f=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=zn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===zs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new z,qn=new bt,op=new z(0,0,0),ap=new z(1,1,1),ki=new z,Fo=new z,Rn=new z,ru=new bt,ou=new Sn,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,au=new z,Rs=new Sn,Ri=new bt,Bo=new z,Tr=new z,cp=new z,hp=new Sn,lu=new z(1,0,0),cu=new z(0,1,0),hu=new z(0,0,1),uu={type:"added"},up={type:"removed"},As={type:"childadded",child:null},gc={type:"childremoved",child:null},xc=!0,yc=!0,Jt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ln,n=new Sn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new ht}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Tr,Bo,this.up):Ri.lookAt(Bo,Tr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),As.child=e,this.dispatchEvent(As),As.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=e}};Jt.DEFAULT_UP=new z(0,1,0);var $e=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=ep(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ec(o,r,e+1/3),this.g=Ec(o,r,e),this.b=Ec(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return _t.workingToColorSpace(dn.copy(this),e),Math.round(yt(dn.r*255,0,255))*65536+Math.round(yt(dn.g*255,0,255))*256+Math.round(yt(dn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Qt){_t.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(as),Zn.s===0&&(Zn.h=as.h),as.s===0&&(as.h=Zn.h);let n=uc(Zn.h,as.h,t),s=uc(Zn.s,as.s,t),r=uc(Zn.l,as.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ve;Ve.NAMES=Td;var Gr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new z,Ai=new z,Mc=new z,Ci=new z,Cs=new z,Ps=new z,du=new z,vc=new z,_c=new z,bc=new z,Sc=new Ht,Tc=new Ht,wc=new Ht,kr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ai.subVectors(n,t),Mc.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Ai),c=$n.dot(Mc),l=Ai.dot(Ai),u=Ai.dot(Mc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sc.setScalar(0),Tc.setScalar(0),wc.setScalar(0),Sc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(Tc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ai.subVectors(e,t),$n.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),$n.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Ps.subVectors(r,n),vc.subVectors(e,n);let c=Cs.dot(vc),l=Ps.dot(vc);if(c<=0&&l<=0)return t.copy(n);_c.subVectors(e,s);let u=Cs.dot(_c),f=Ps.dot(_c);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Cs,o);bc.subVectors(e,r);let p=Cs.dot(bc),g=Ps.dot(bc);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ps,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return du.subVectors(r,s),a=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(du,a);let d=1/(m+x+h);return o=x*d,a=h*d,t.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wr),Oo.subVectors(this.max,wr),Is.subVectors(e.a,wr),Ls.subVectors(e.b,wr),Hs.subVectors(e.c,wr),!Rc(fp,Is,Ls,Hs,Oo)))return!1;zi.subVectors(Ls,Is),Vi.subVectors(Hs,Ls),ls.subVectors(Is,Hs);let t=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-ls.y,ls.x,0];return Rc(t,Is,Ls,Hs,Oo)?(Go.crossVectors(zi,Vi),t=[Go.x,Go.y,Go.z],Rc(t,Is,Ls,Hs,Oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new z,new z,new z,new z,new z,new z,new z,new z],Jn=new z,Uo=new fi,Is=new z,Ls=new z,Hs=new z,zi=new z,Vi=new z,ls=new z,wr=new z,Oo=new z,Go=new z,cs=new z,fp=[1,0,0,0,1,0,0,0,1];function Rc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tn=new z,ko=new Ce,pp=0,jt=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Md,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var Zs=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mp=new fi,Rr=new z,Ac=new z,pi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Ac)),this.expandByPoint(Rr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gp=0,kn=new bt,Cc=new Jt,Ds=new z,An=new fi,Ar=new fi,li=new z,zo=new z,Vo=new z,Bt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?$s:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(zo.addVectors(this.boundingBox.min,An.min),Vo.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(zo),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(zo.addVectors(An.min,Ar.min),Vo.addVectors(An.max,Ar.max),An.expandByPoint(zo),An.expandByPoint(Vo)):(An.expandByPoint(Ar.min),An.expandByPoint(Ar.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)li.fromBufferAttribute(a,l),c&&(Ds.fromBufferAttribute(e,l),li.add(Ds)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new z,c[D]=new z;let u=new z,f=new z,h=new z,p=new Ce,g=new Ce,x=new Ce,m=new z,d=new z;function E(D,T,W){l[D]=l[T]=l[W]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,W),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,W),f.sub(u),h.sub(u),g.sub(p),x.sub(p);let Y=1/(g.x*x.y-x.x*g.y);isFinite(Y)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(Y),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(Y),a[D].add(m),a[T].add(m),a[W].add(m),c[D].add(d),c[T].add(d),c[W].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,T=b.length;D<T;++D){let W=b[D],Y=W.start,O=W.count;for(let j=Y,N=Math.min(e.count,Y+O);j<N;j+=3)E(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let M=new z,S=new z,_=new z,y=new z;function v(D){_.fromBufferAttribute(s,D),y.copy(_);let T=a[D];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),S.crossVectors(y,T);let Y=S.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,Y)}for(let D=0,T=n.count;D<T;++D)l[D]&&v(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new jt(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pc=new z,xp=new z,yp=new ht,Kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pc.subVectors(n,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),s=this.coplanarPoint(Pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ep=0,mi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=cr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=eh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new z,Ic=new z,Wo=new z,Xo=new z,Js=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ic.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=Xo.dot(this.direction),c=-Xo.dot(Wo),l=Xo.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ic).addScaledVector(Wo,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,d=n.x-o.x,E=n.y-o.y,b=n.z-o.z,M=Math.abs(c),S=Math.abs(l),_=Math.abs(u),y,v,D,T,W,Y,O,j,N,X,G,k;if(M>=S&&M>=_?(D=c,Y=f,N=g,k=d,c>=0?(y=l,v=u,T=h,W=p,O=x,j=m,X=E,G=b):(y=u,v=l,T=p,W=h,O=m,j=x,X=b,G=E)):S>=_?(D=l,Y=h,N=x,k=E,l>=0?(y=u,v=c,T=p,W=f,O=m,j=g,X=b,G=d):(y=c,v=u,T=f,W=p,O=g,j=m,X=d,G=b)):(D=u,Y=p,N=m,k=b,u>=0?(y=c,v=l,T=f,W=h,O=g,j=x,X=d,G=E):(y=l,v=c,T=h,W=f,O=x,j=g,X=E,G=d)),D===0)return null;let $=y/D,te=v/D,fe=1/D,be=T-$*Y,Pe=W-te*Y,se=O-$*N,pe=j-te*N,Re=X-$*k,Ue=G-te*k,Se=Re*pe-Ue*se,He=be*Ue-Pe*Re,nt=se*Pe-pe*be;if(s){if(Se<0||He<0||nt<0)return null}else if((Se<0||He<0||nt<0)&&(Se>0||He>0||nt>0))return null;let ze=Se+He+nt;if(ze===0)return null;let Qe=fe*(Se*Y+He*N+nt*k);return(ze>0?Qe<0:Qe>0)?null:this.at(Qe/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fu=new bt,hs=new Js,Yo=new pi,pu=new z,qo=new z,Zo=new z,$o=new z,mu=new z,gu=new z,xu=new z,Jo=new Ce,Ko=new Ce,Qo=new Ce,Lc=new Ht,jo=new Ht,yu=new z,ea=new z,P=class extends Jt{constructor(e=new Bt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){jo.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=c[l];f!==0&&(Lc.fromBufferAttribute(o[l],t),a?jo.addScaledVector(Lc,f):jo.addScaledVector(Lc.sub(n),f))}n.add(jo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Yo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Yo,pu)===null||hs.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(fu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,S=b;M<S;M+=3){let _=a.getX(M),y=a.getX(M+1),v=a.getX(M+2);s=ta(this,d,e,n,l,u,f,_,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let E=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=ta(this,o,e,n,l,u,f,E,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,S=b;M<S;M+=3){let _=M,y=M+1,v=M+2;s=ta(this,d,e,n,l,u,f,_,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let E=m,b=m+1,M=m+2;s=ta(this,o,e,n,l,u,f,E,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mp(i,e,t,n,s,r,o,a){let c;if(e.side===En?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Qi,a),c===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,qo),i.getVertexAttribute("position",c,Zo),i.getVertexAttribute("position",l,$o);let u=Mp(i,e,t,n,qo,Zo,$o,yu);if(u){let f=new z;kr.getBarycoord(yu,qo,Zo,$o,f),s&&(i.getVertexAttribute("uv",a,Jo),i.getVertexAttribute("uv",c,Ko),i.getVertexAttribute("uv",l,Qo),u.uv=new Ce().addScaledVector(Jo,f.x).addScaledVector(Ko,f.y).addScaledVector(Qo,f.z)),r&&(i.getVertexAttribute("uv1",a,Jo),i.getVertexAttribute("uv1",c,Ko),i.getVertexAttribute("uv1",l,Qo),u.uv1=new Ce().addScaledVector(Jo,f.x).addScaledVector(Ko,f.y).addScaledVector(Qo,f.z)),o&&(i.getVertexAttribute("normal",a,mu),i.getVertexAttribute("normal",c,gu),i.getVertexAttribute("normal",l,xu),u.normal=new z().addScaledVector(mu,f.x).addScaledVector(gu,f.y).addScaledVector(xu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new z,materialIndex:0};kr.getNormal(qo,Zo,$o,h.normal),u.face=h,u.barycoord=f}return u}var zr=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Xt,u=Xt,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new bt,Eu=new bt,na=[],Mu=new fi,vp=new bt,Cr=new P,Pr=new pi,Qs=class extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Mu.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Pr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Eu.multiplyMatrices(n,Ns),Cr.matrixWorld=Eu,Cr.raycast(e,na);for(let o=0,a=na.length;o<a;o++){let c=na[o];c.instanceId=r,c.object=this,t.push(c)}na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,il,Mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new pi,_p=new Ce(.5,.5),ia=new z,Xi=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],E=r[12],b=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,p-u,d-g,S-E).normalize(),s[1].setComponents(l+o,p+u,d+g,S+E).normalize(),s[2].setComponents(l+a,p+f,d+x,S+b).normalize(),s[3].setComponents(l-a,p-f,d-x,S-b).normalize(),n)s[4].setComponents(c,h,m,M).normalize(),s[5].setComponents(l-c,p-h,d-m,S-M).normalize();else if(s[4].setComponents(l-c,p-h,d-m,S-M).normalize(),t===zn)s[5].setComponents(l+c,p+h,d+m,S+M).normalize();else if(t===zs)s[5].setComponents(c,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=_p.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new bt,Pa=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yi=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ia=new z,La=new z,_u=new bt,Ir=new Js,sa=new pi,Hc=new z,bu=new z,js=class extends Jt{constructor(e=new Bt,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ia.fromBufferAttribute(t,s-1),La.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ia.distanceTo(La);e.setAttribute("lineDistance",new ft(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;_u.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(_u);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=u.getX(x),E=u.getX(x+1),b=ra(this,e,Ir,c,d,E,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=ra(this,e,Ir,c,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=ra(this,e,Ir,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=ra(this,e,Ir,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ra(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ia.fromBufferAttribute(a,s),La.fromBufferAttribute(a,r),t.distanceSqToSegment(Ia,La,Hc,bu)>n)return;Hc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hc);if(!(l<e.near||l>e.far))return{distance:l,point:bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new z,Tu=new z,er=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Su.fromBufferAttribute(t,s),Tu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(Tu);e.setAttribute("lineDistance",new ft(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ha=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wu=new bt,zc=new Js,oa=new pi,aa=new z,Vr=class extends Jt{constructor(e=new Bt,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;wu.copy(s).invert(),zc.copy(e.ray).applyMatrix4(wu);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,x=p;g<x;g++){let m=l.getX(g);aa.fromBufferAttribute(f,m),Ru(aa,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,x=p;g<x;g++)aa.fromBufferAttribute(f,g),Ru(aa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ru(i,e,t,n,s,r,o){let a=zc.distanceSqToPoint(i);if(a<t){let c=new z;zc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wr=class extends pn{constructor(e=[],t=Fi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hi=class extends pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends pn{constructor(e,t,n=Qn,s,r,o,a=Xt,c=Xt,l,u=ui,f=1){if(u!==ui&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xr=class extends Di{constructor(e,t=Qn,n=Fi,s,r,o=Xt,a=Xt,c,l=ui){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Le=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function g(x,m,d,E,b,M,S,_,y,v,D){let T=M/y,W=S/v,Y=M/2,O=S/2,j=_/2,N=y+1,X=v+1,G=0,k=0,$=new z;for(let te=0;te<X;te++){let fe=te*W-O;for(let be=0;be<N;be++){let Pe=be*T-Y;$[x]=Pe*E,$[m]=fe*b,$[d]=j,l.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[d]=_>0?1:-1,u.push($.x,$.y,$.z),f.push(be/y),f.push(1-te/v),G+=1}}for(let te=0;te<v;te++)for(let fe=0;fe<y;fe++){let be=h+fe+N*te,Pe=h+fe+N*(te+1),se=h+(fe+1)+N*(te+1),pe=h+(fe+1)+N*te;c.push(be,Pe,pe),c.push(Pe,se,pe),k+=6}a.addGroup(p,k,D),p+=k,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Yt=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,g=n*2+r,x=s+1,m=new z,d=new z;for(let E=0;E<=g;E++){let b=0,M=0,S=0,_=0;if(E<=n){let D=E/n,T=D*Math.PI/2;M=-u-e*Math.cos(T),S=e*Math.sin(T),_=-e*Math.cos(T),b=D*f}else if(E<=n+r){let D=(E-n)/r;M=-u+D*t,S=e,_=0,b=f+D*h}else{let D=(E-n-r)/n,T=D*Math.PI/2;M=u+e*Math.sin(T),S=e*Math.cos(T),_=e*Math.sin(T),b=f+h+D*f}let y=Math.max(0,Math.min(1,b/p)),v=0;E===0?v=-.5/s:E===g&&(v=.5/s);for(let D=0;D<=s;D++){let T=D/s,W=T*Math.PI*2,Y=Math.sin(W),O=Math.cos(W);d.x=-S*O,d.y=M,d.z=S*Y,a.push(d.x,d.y,d.z),m.set(-S*O,_,S*Y),m.normalize(),c.push(m.x,m.y,m.z),l.push(T+v,y)}if(E>0){let D=(E-1)*x;for(let T=0;T<s;T++){let W=D+T,Y=D+T+1,O=E*x+T,j=E*x+T+1;o.push(W,Y,O),o.push(Y,j,O)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tn=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,u=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ye=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],g=0,x=[],m=n/2,d=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(p,2));function E(){let M=new z,S=new z,_=0,y=(t-e)/n;for(let v=0;v<=r;v++){let D=[],T=v/r,W=T*(t-e)+e;for(let Y=0;Y<=s;Y++){let O=Y/s,j=O*c+a,N=Math.sin(j),X=Math.cos(j);S.x=W*N,S.y=-T*n+m,S.z=W*X,f.push(S.x,S.y,S.z),M.set(N,y,X).normalize(),h.push(M.x,M.y,M.z),p.push(O,1-T),D.push(g++)}x.push(D)}for(let v=0;v<s;v++)for(let D=0;D<r;D++){let T=x[D][v],W=x[D+1][v],Y=x[D+1][v+1],O=x[D][v+1];(e>0||D!==0)&&(u.push(T,W,O),_+=3),(t>0||D!==r-1)&&(u.push(W,Y,O),_+=3)}l.addGroup(d,_,0),d+=_}function b(M){let S=g,_=new Ce,y=new z,v=0,D=M===!0?e:t,T=M===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,m*T,0),h.push(0,T,0),p.push(.5,.5),g++;let W=g;for(let Y=0;Y<=s;Y++){let j=Y/s*c+a,N=Math.cos(j),X=Math.sin(j);y.x=D*X,y.y=m*T,y.z=D*N,f.push(y.x,y.y,y.z),h.push(0,T,0),_.x=N*.5+.5,_.y=X*.5*T+.5,p.push(_.x,_.y),g++}for(let Y=0;Y<s;Y++){let O=S+Y,j=W+Y;M===!0?u.push(j,j+1,O):u.push(j+1,j,O),v+=3}l.addGroup(d,v,M===!0?1:2),d+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ut=class i extends ye{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let b=new z,M=new z,S=new z;for(let _=0;_<t.length;_+=3)p(t[_+0],b),p(t[_+1],M),p(t[_+2],S),c(b,M,S,E)}function c(E,b,M,S){let _=S+1,y=[];for(let v=0;v<=_;v++){y[v]=[];let D=E.clone().lerp(M,v/_),T=b.clone().lerp(M,v/_),W=_-v;for(let Y=0;Y<=W;Y++)Y===0&&v===_?y[v][Y]=D:y[v][Y]=D.clone().lerp(T,Y/W)}for(let v=0;v<_;v++)for(let D=0;D<2*(_-v)-1;D++){let T=Math.floor(D/2);D%2===0?(h(y[v][T+1]),h(y[v+1][T]),h(y[v][T])):(h(y[v][T+1]),h(y[v+1][T+1]),h(y[v+1][T]))}}function l(E){let b=new z;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(E),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let E=new z;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];let M=m(E)/2/Math.PI+.5,S=d(E)/Math.PI+.5;o.push(M,1-S)}g(),f()}function f(){for(let E=0;E<o.length;E+=6){let b=o[E+0],M=o[E+2],S=o[E+4],_=Math.max(b,M,S),y=Math.min(b,M,S);_>.9&&y<.1&&(b<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),S<.2&&(o[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function p(E,b){let M=E*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function g(){let E=new z,b=new z,M=new z,S=new z,_=new Ce,y=new Ce,v=new Ce;for(let D=0,T=0;D<r.length;D+=9,T+=6){E.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),_.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),S.copy(E).add(b).add(M).divideScalar(3);let W=m(S);x(_,T+0,E,W),x(y,T+2,b,W),x(v,T+4,M,W)}}function x(E,b,M,S){S<0&&E.x===1&&(o[b]=E.x-1),M.x===0&&M.z===0&&(o[b]=S/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Hn=class i extends tr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ce:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new bt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Da=class extends nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,s(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Au=new z,Cu=new z,Dc=new _h,Nc=new _h,Fc=new _h,gi=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),l=Cu);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Dc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,x,m),Nc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,x,m),Fc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Nc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Fc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Dc.calc(c),Nc.calc(c),Fc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function bp(i,e){let t=1-i;return t*t*e}function Sp(i,e){return 2*(1-i)*i*e}function Tp(i,e){return i*i*e}function Hr(i,e,t,n){return bp(i,e)+Sp(i,t)+Tp(i,n)}function wp(i,e){let t=1-i;return t*t*t*e}function Rp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Cp(i,e){return i*i*i*e}function Dr(i,e,t,n,s){return wp(i,e)+Rp(i,t)+Ap(i,n)+Cp(i,s)}var qr=class extends Dn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(e,s.x,r.x,o.x,a.x),Dr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Dn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(e,s.x,r.x,o.x,a.x),Dr(e,s.y,r.y,o.y,a.y),Dr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends Dn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Dn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Dn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ni=class extends Dn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y),Hr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,c.x,l.x,u.x,f.x),Pu(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:gi,CubicBezierCurve:qr,CubicBezierCurve3:Na,EllipseCurve:nr,LineCurve:Zr,LineCurve3:Fa,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Ni,SplineCurve:Jr}),Ua=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ba[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kr=class extends Ua{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $r(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new qr(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new nr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class extends Kr{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Kr().fromJSON(s))}return this}};function Pp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Np(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,f=c;for(let h=t;h<s;h+=t){let p=i[h],g=i[h+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Qr(r,o,t,a,c,l,0),o}function wd(i,e,t,n,s){let r;if(s===Yp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Iu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Iu(o/n|0,i[o],i[o+1],r);return r&&ir(r,r.next)&&(eo(r),r=r.next),r}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||Wt(t.prev,t,t.next)===0)){if(eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Gp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Lp(i,n,s,r):Ip(i)){e.push(c.i,i.i,l.i),eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hp(fs(i),e),Qr(i,e,t,n,s,r,2)):o===2&&Dp(i,e,t,n,s,r):Qr(fs(i),e,t,n,s,r,1);break}}}function Ip(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Lr(s,a,r,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,p=Math.min(a,c,l),g=Math.min(u,f,h),x=Math.max(a,c,l),m=Math.max(u,f,h),d=Vc(p,g,e,t,n),E=Vc(x,m,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=d&&M&&M.z<=E;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Lr(a,u,c,f,l,h,b.x,b.y)&&Wt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lr(a,u,c,f,l,h,M.x,M.y)&&Wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Lr(a,u,c,f,l,h,b.x,b.y)&&Wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=E;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lr(a,u,c,f,l,h,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Hp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ir(n,s)&&Ad(n,t,t.next,s)&&jr(n,s)&&jr(s,n)&&(e.push(n.i,t.i,s.i),eo(t),eo(t.next),t=i=s),t=t.next}while(t!==i);return fs(t)}function Dp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let c=Cd(o,a);o=fs(o,o.next),c=fs(c,c.next),Qr(o,e,t,n,s,r,0),Qr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Np(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=wd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(zp(l))}s.sort(Fp);for(let r=0;r<s.length;r++)t=Bp(s[r],t);return t}function Fp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Bp(i,e){let t=Up(i,e);if(!t)return e;let n=Cd(t,i);return fs(n,n.next),fs(t,t.next)}function Up(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Rd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);jr(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Op(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Op(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Gp(i,e,t,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Vc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Lr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Rd(i,e,t,n,s,r,o,a)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wp(i,e)&&(jr(i,e)&&jr(e,i)&&Xp(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||ir(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function Ad(i,e,t,n){let s=ca(Wt(i,e,t)),r=ca(Wt(i,e,n)),o=ca(Wt(t,n,i)),a=ca(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&la(i,t,e)||r===0&&la(i,n,e)||o===0&&la(t,i,n)||a===0&&la(t,e,n))}function la(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ca(i){return i>0?1:i<0?-1:0}function Wp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jr(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function Xp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cd(i,e){let t=Wc(i.i,i.x,i.y),n=Wc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Iu(i,e,t,n){let s=Wc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xc=class{static triangulate(e,t,n=2){return Pp(e,t,n)}},ds=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lu(e),Hu(n,e);let o=e.length;t.forEach(Lu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Hu(n,t[c]);let a=Xc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zi=class i extends Bt{constructor(e=new qi([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:qp,b,M=!1,S,_,y,v;if(d){b=d.getSpacedPoints(u),M=!0,h=!1;let F=d.isCatmullRomCurve3?d.closed:!1;S=d.computeFrenetFrames(u,F),_=new z,y=new z,v=new z}h||(m=0,p=0,g=0,x=0);let D=a.extractPoints(l),T=D.shape,W=D.holes;!ds.isClockWise(T)&&(T=T.reverse());for(let F=0,L=W.length;F<L;F++){let q=W[F];ds.isClockWise(q)&&(W[F]=q.reverse())}function O(F){let q=10000000000000001e-36,Z=F[0];for(let Q=1;Q<=F.length;Q++){let he=Q%F.length,me=F[he],De=me.x-Z.x,ke=me.y-Z.y,et=De*De+ke*ke,K=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(Z.x),Math.abs(Z.y)),qt=q*K*K;if(et<=qt){F.splice(he,1),Q--;continue}Z=me}}O(T),W.forEach(O);let j=W.length,N=T;for(let F=0;F<j;F++){let L=W[F];T=T.concat(L)}function X(F,L,q){return L||at("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(L,q)}let G=T.length;function k(F,L,q){let Z,Q,he,me=F.x-L.x,De=F.y-L.y,ke=q.x-F.x,et=q.y-F.y,K=me*me+De*De,qt=me*et-De*ke;if(Math.abs(qt)>Number.EPSILON){let mt=Math.sqrt(K),Tt=Math.sqrt(ke*ke+et*et),Ne=L.x-De/mt,Gt=L.y+me/mt,st=q.x-et/Tt,lt=q.y+ke/Tt,B=((st-Ne)*et-(lt-Gt)*ke)/(me*et-De*ke);Z=Ne+me*B-F.x,Q=Gt+De*B-F.y;let w=Z*Z+Q*Q;if(w<=2)return new Ce(Z,Q);he=Math.sqrt(w/2)}else{let mt=!1;me>Number.EPSILON?ke>Number.EPSILON&&(mt=!0):me<-Number.EPSILON?ke<-Number.EPSILON&&(mt=!0):Math.sign(De)===Math.sign(et)&&(mt=!0),mt?(Z=-De,Q=me,he=Math.sqrt(K)):(Z=me,Q=De,he=Math.sqrt(K/2))}return new Ce(Z/he,Q/he)}let $=[];for(let F=0,L=N.length,q=L-1,Z=F+1;F<L;F++,q++,Z++)q===L&&(q=0),Z===L&&(Z=0),$[F]=k(N[F],N[q],N[Z]);let te=[],fe,be=$.concat();for(let F=0,L=j;F<L;F++){let q=W[F];fe=[];for(let Z=0,Q=q.length,he=Q-1,me=Z+1;Z<Q;Z++,he++,me++)he===Q&&(he=0),me===Q&&(me=0),fe[Z]=k(q[Z],q[he],q[me]);te.push(fe),be=be.concat(fe)}let Pe;if(m===0)Pe=ds.triangulateShape(N,W);else{let F=[],L=[];for(let q=0;q<m;q++){let Z=q/m,Q=p*Math.cos(Z*Math.PI/2),he=g*Math.sin(Z*Math.PI/2)+x;for(let me=0,De=N.length;me<De;me++){let ke=X(N[me],$[me],he);He(ke.x,ke.y,-Q),Z===0&&F.push(ke)}for(let me=0,De=j;me<De;me++){let ke=W[me];fe=te[me];let et=[];for(let K=0,qt=ke.length;K<qt;K++){let mt=X(ke[K],fe[K],he);He(mt.x,mt.y,-Q),Z===0&&et.push(mt)}Z===0&&L.push(et)}}Pe=ds.triangulateShape(F,L)}let se=Pe.length,pe=g+x;for(let F=0;F<G;F++){let L=h?X(T[F],be[F],pe):T[F];M?(y.copy(S.normals[0]).multiplyScalar(L.x),_.copy(S.binormals[0]).multiplyScalar(L.y),v.copy(b[0]).add(y).add(_),He(v.x,v.y,v.z)):He(L.x,L.y,0)}for(let F=1;F<=u;F++)for(let L=0;L<G;L++){let q=h?X(T[L],be[L],pe):T[L];M?(y.copy(S.normals[F]).multiplyScalar(q.x),_.copy(S.binormals[F]).multiplyScalar(q.y),v.copy(b[F]).add(y).add(_),He(v.x,v.y,v.z)):He(q.x,q.y,f/u*F)}for(let F=m-1;F>=0;F--){let L=F/m,q=p*Math.cos(L*Math.PI/2),Z=g*Math.sin(L*Math.PI/2)+x;for(let Q=0,he=N.length;Q<he;Q++){let me=X(N[Q],$[Q],Z);He(me.x,me.y,f+q)}for(let Q=0,he=W.length;Q<he;Q++){let me=W[Q];fe=te[Q];for(let De=0,ke=me.length;De<ke;De++){let et=X(me[De],fe[De],Z);M?He(et.x,et.y+b[u-1].y,b[u-1].x+q):He(et.x,et.y,f+q)}}}Re(),Ue();function Re(){let F=s.length/3;if(h){let L=0,q=G*L;for(let Z=0;Z<se;Z++){let Q=Pe[Z];nt(Q[2]+q,Q[1]+q,Q[0]+q)}L=u+m*2,q=G*L;for(let Z=0;Z<se;Z++){let Q=Pe[Z];nt(Q[0]+q,Q[1]+q,Q[2]+q)}}else{for(let L=0;L<se;L++){let q=Pe[L];nt(q[2],q[1],q[0])}for(let L=0;L<se;L++){let q=Pe[L];nt(q[0]+G*u,q[1]+G*u,q[2]+G*u)}}n.addGroup(F,s.length/3-F,0)}function Ue(){let F=s.length/3,L=0;Se(N,L),L+=N.length;for(let q=0,Z=W.length;q<Z;q++){let Q=W[q];Se(Q,L),L+=Q.length}n.addGroup(F,s.length/3-F,1)}function Se(F,L){let q=F.length;for(;--q>=0;){let Z=q,Q=q-1;Q<0&&(Q=F.length-1);for(let he=0,me=u+m*2;he<me;he++){let De=G*he,ke=G*(he+1),et=L+Z+De,K=L+Q+De,qt=L+Q+ke,mt=L+Z+ke;ze(et,K,qt,mt)}}}function He(F,L,q){c.push(F),c.push(L),c.push(q)}function nt(F,L,q){Qe(F),Qe(L),Qe(q);let Z=s.length/3,Q=E.generateTopUV(n,s,Z-3,Z-2,Z-1);Ie(Q[0]),Ie(Q[1]),Ie(Q[2])}function ze(F,L,q,Z){Qe(F),Qe(L),Qe(Z),Qe(L),Qe(q),Qe(Z);let Q=s.length/3,he=E.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Ie(he[0]),Ie(he[1]),Ie(he[3]),Ie(he[1]),Ie(he[2]),Ie(he[3])}function Qe(F){s.push(c[F*3+0]),s.push(c[F*3+1]),s.push(c[F*3+2])}function Ie(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ba[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ce(r,o),new Ce(a,c),new Ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ce(o,1-c),new Ce(l,1-f),new Ce(h,1-g),new Ce(x,1-d)]:[new Ce(a,1-c),new Ce(u,1-f),new Ce(p,1-g),new Ce(m,1-d)]}};function Zp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ps=class i extends tr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},to=class i extends Bt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new z,h=new Ce,p=new z,g=new z,x=new z,m=0,d=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let E=0;E<=t;E++){let b=n+E*u*s,M=Math.sin(b),S=Math.cos(b);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*M,f.y=e[_].y,f.z=e[_].x*S,o.push(f.x,f.y,f.z),h.x=E/t,h.y=_/(e.length-1),a.push(h.x,h.y);let y=c[3*_+0]*M,v=c[3*_+1],D=c[3*_+0]*S;l.push(y,v,D)}}for(let E=0;E<t;E++)for(let b=0;b<e.length-1;b++){let M=b+E*e.length,S=M,_=M+e.length,y=M+e.length+1,v=M+1;r.push(S,_,v),r.push(y,v,_)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},sr=class i extends tr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Dt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let E=d*h-o;for(let b=0;b<l;b++){let M=b*f-r;g.push(M,-E,0),x.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let b=E+l*d,M=E+l*(d+1),S=E+1+l*(d+1),_=E+1+l*d;p.push(b,M,_),p.push(M,S,_)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Te=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new z,h=new z,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let E=[],b=d/n,M=o+b*a,S=e*Math.cos(M),_=Math.sqrt(e*e-S*S),y=0;d===0&&o===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let D=v/t,T=s+D*r;f.x=-_*Math.cos(T),f.y=S,f.z=_*Math.sin(T),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(D+y,1-b),E.push(l++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){let b=u[d][E+1],M=u[d][E],S=u[d+1][E],_=u[d+1][E+1];(d!==0||o>0)&&p.push(b,M,_),(d!==n-1||c<Math.PI)&&p.push(M,S,_)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dt=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new z,p=new z,g=new z;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let d=0;d<=s;d++){let E=d/s*r;p.x=(e+t*Math.cos(m))*Math.cos(E),p.y=(e+t*Math.cos(m))*Math.sin(E),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(p,h).normalize(),u.push(g.x,g.y,g.z),f.push(d/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let d=(s+1)*x+m-1,E=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,M=(s+1)*x+m;c.push(d,E,M),c.push(E,b,M)}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vn=class i extends Bt{constructor(e=new Ni(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Ce,u=new z,f=[],h=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(p,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),E(),d()}function m(b){u=e.getPointAt(b/t,u);let M=o.normals[b],S=o.binormals[b];for(let _=0;_<=s;_++){let y=_/s*Math.PI*2,v=Math.sin(y),D=-Math.cos(y);c.x=D*M.x+v*S.x,c.y=D*M.y+v*S.y,c.z=D*M.z+v*S.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let S=(s+1)*(b-1)+(M-1),_=(s+1)*b+(M-1),y=(s+1)*b+M,v=(s+1)*(b-1)+M;g.push(S,_,v),g.push(_,y,v)}}function E(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)l.x=b/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Du(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Pd={clone:Es,merge:mn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oa=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=e,a=2*t-n;break;case kc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gc:o=e,c=2*n-t;break;case kc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-h*m+2*h*x-h*g,E=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let S=0;S!==a;++S)r[S]=d*o[u+S]+E*o[l+S]+b*o[c+S]+M*o[f+S];return r}},Va=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},Wa=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xa=class extends $i{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*g;return r}let h=a*2,p=e-1;for(let g=0;g!==a;++g){let x=o[l+g],m=o[c+g],d=p*h+g*2,E=f[d],b=f[d+1],M=e*h+g*2,S=u[M],_=u[M+1],y=jp(n,t,E,S,s);r[g]=Id(y,x,b,_,m)}return r}};function Id(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Id(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Qp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ha(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ha(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ha(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){at("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&jf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ta;var Ji=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Nr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var qa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="number";var Za=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},no=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Nn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Nr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="vector";var ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ja=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new Ja,rr=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,Ka=class extends rr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ga.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Bs.get(o);f===void 0&&(f=[],Bs.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Vs("img");function c(){u(),t&&t(this);let f=Bs.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),ga.remove(`image:${e}`);let h=Bs.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(f)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ga.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var io=class extends rr{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new Ka(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},or=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},so=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bc=new bt,Uu=new z,Ou=new z,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ua=new z,da=new Sn,ci=new z,oo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,da,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ua,da,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new z,Gu=new Ce,ku=new Ce,fn=class extends oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,ku),t.subVectors(ku,Gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yc=class extends ro{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},xi=class extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ao=class extends oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends ro{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Us=-90,Os=1,ar=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Us,Os,e,t);s.layers=this.layers,this.add(s);let r=new fn(Us,Os,e,t);r.layers=this.layers,this.add(r);let o=new fn(Us,Os,e,t);o.layers=this.layers,this.add(o);let a=new fn(Us,Os,e,t);a.layers=this.layers,this.add(a);let c=new fn(Us,Os,e,t);c.layers=this.layers,this.add(c);let l=new fn(Us,Os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qa=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",e0=new RegExp("["+Sh+"]","g"),Th="[^"+Sh+"]",t0="[^"+Sh.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",Th),i0=/(WCOD+)?/.source.replace("WCOD",t0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),o0=new RegExp("^"+n0+i0+s0+r0+"$"),a0=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Zc=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(t.objectIndex)||fa.includes(s)||fa.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Zc;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);var $c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function wh(i,e,t,n){let s=l0(n);switch(t){case ph:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(e,8)/4;case al:case cl:return Math.max(i,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case yo:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Ll:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(i){switch(i){case wn:case hh:return{byteLength:1,components:1};case hr:case uh:case jn:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Qn:case el:case Mn:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function g0(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){let x=h[p],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,h[p]=m)}h.length=p+1;for(let g=0,x=h.length;g<x;g++){let m=h[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ANISOTROPY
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:E0,alphamap_pars_fragment:M0,alphatest_fragment:v0,alphatest_pars_fragment:_0,aomap_fragment:b0,aomap_pars_fragment:S0,batching_pars_vertex:T0,batching_vertex:w0,begin_vertex:R0,beginnormal_vertex:A0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:B0,color_pars_vertex:U0,color_vertex:O0,common:G0,defaultnormal_vertex:k0,displacementmap_pars_vertex:z0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:Y0,colorspace_pars_fragment:q0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lm,envmap_vertex:Q0,fog_vertex:j0,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,lightprobes_pars_fragment:ym,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:_m,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Hm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Bm,normal_vertex:Um,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Vm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:Ym,project_vertex:qm,dithering_fragment:Zm,dithering_pars_fragment:$m,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:jm,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:yg,backgroundCube_frag:Eg,cube_vert:Mg,cube_frag:vg,depth_vert:_g,depth_frag:bg,distance_vert:Sg,distance_frag:Tg,equirect_vert:wg,equirect_frag:Rg,linedashed_vert:Ag,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Hg,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:Bg,meshphong_vert:Ug,meshphong_frag:Og,meshphysical_vert:Gg,meshphysical_frag:kg,meshtoon_vert:zg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:Yg,shadow_frag:qg,sprite_vert:Zg,sprite_frag:$g},_o=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ms});r.uniforms.tEquirect.value=t;let o=new P(s,r),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=yn),new ar(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},zl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ar(1,10,null),this._boxMesh=new P(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fi||e.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,e,t){return new _o(i,{minFilter:xs,generateMipmaps:e,type:jn,colorSpace:Fr,depthBuffer:t})}function pr(i,e,t){return new Wn({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:En,blending:ms,depthTest:!1,depthWrite:!1})}function Hd(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jg=256,Nd=256,Kg=512,Ch=class{constructor(e){this._cubeMapGenerator=new zl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),Jg),a=Math.min(2*o,Nd),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vl(o,!1,!1),n.texture.minFilter=yn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fi||e.mapping===ji?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ol(s),Nd),Kg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qg(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},vi={basic:{uniforms:mn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:mn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:mn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:mn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:mn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ve(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:mn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:mn([We.points,We.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:mn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:mn([We.common,We.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:mn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:mn([We.sprite,We.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:mn([We.common,We.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:mn([We.lights,We.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};vi.physical={uniforms:mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Gl={r:0,b:0,g:0},jg=new bt,tf=new ht;tf.set(-1,0,0,0,1,0,0,0,1);function ex(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,c,l,u=null,f=0,h=null,p=new WeakMap,g=null;function x(S){let _=S.isScene===!0?S.background:null;if(_&&_.isTexture){let y=_.mapping;(y===Fi||y===ji||y===uo||y===fo)&&S.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(S):_=e.get(_)}return _}function m(S){let _=S.background,y=p.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(S,y));let v=S.backgroundBlurriness;if(y.texture!==_||y.version!==_.pmremVersion||y.blurriness!==v){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Ch(i)),y.renderTarget=g.fromTexture(_,v,y.renderTarget),y.texture!==_&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),_.addEventListener("dispose",y.onTextureDispose),y.texture=_),y.version=_.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function d(S){let _=!1,y=x(S);y===null?b(o,a):y&&y.isColor&&(b(y,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(S,_){let y=x(_);y&&y.isCubeTexture?(l===void 0&&(l=new P(new Le(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Es(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tf),l.material.toneMapped=_t.getTransfer(y.colorSpace)!==Rt,(u!==y||f!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new P(new Dt(2,2),new Wn({name:"BackgroundMaterial",uniforms:Es(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=_t.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function b(S,_){S.getRGB(Gl,bh(i)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,_,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),a=_,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,b(o,a)},render:d,addToRenderList:E,dispose:M}}function tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(W,Y,O,j,N){let X=!1,G=f(W,j,O,Y);r!==G&&(r=G,l(r.object)),X=p(W,j,O,N),X&&g(W,j,O,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(W,Y,O,j),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(W){return i.bindVertexArray(W)}function u(W){return i.deleteVertexArray(W)}function f(W,Y,O,j){let N=j.wireframe===!0,X=n[Y.id];X===void 0&&(X={},n[Y.id]=X);let G=W.isInstancedMesh===!0?W.id:0,k=X[G];k===void 0&&(k={},X[G]=k);let $=k[O.id];$===void 0&&($={},k[O.id]=$);let te=$[N];return te===void 0&&(te=h(c()),$[N]=te),te}function h(W){let Y=[],O=[],j=[];for(let N=0;N<t;N++)Y[N]=0,O[N]=0,j[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:O,attributeDivisors:j,object:W,attributes:{},index:null}}function p(W,Y,O,j){let N=r.attributes,X=Y.attributes,G=0,k=O.getAttributes();for(let $ in k)if(k[$].location>=0){let fe=N[$],be=X[$];if(be===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(be=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(be=W.instanceColor)),fe===void 0||fe.attribute!==be||be&&fe.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==j}function g(W,Y,O,j){let N={},X=Y.attributes,G=0,k=O.getAttributes();for(let $ in k)if(k[$].location>=0){let fe=X[$];fe===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(fe=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(fe=W.instanceColor));let be={};be.attribute=fe,fe&&fe.data&&(be.data=fe.data),N[$]=be,G++}r.attributes=N,r.attributesNum=G,r.index=j}function x(){let W=r.newAttributes;for(let Y=0,O=W.length;Y<O;Y++)W[Y]=0}function m(W){d(W,0)}function d(W,Y){let O=r.newAttributes,j=r.enabledAttributes,N=r.attributeDivisors;O[W]=1,j[W]===0&&(i.enableVertexAttribArray(W),j[W]=1),N[W]!==Y&&(i.vertexAttribDivisor(W,Y),N[W]=Y)}function E(){let W=r.newAttributes,Y=r.enabledAttributes;for(let O=0,j=Y.length;O<j;O++)Y[O]!==W[O]&&(i.disableVertexAttribArray(O),Y[O]=0)}function b(W,Y,O,j,N,X,G){G===!0?i.vertexAttribIPointer(W,Y,O,N,X):i.vertexAttribPointer(W,Y,O,j,N,X)}function M(W,Y,O,j){x();let N=j.attributes,X=O.getAttributes(),G=Y.defaultAttributeValues;for(let k in X){let $=X[k];if($.location>=0){let te=N[k];if(te===void 0&&(k==="instanceMatrix"&&W.instanceMatrix&&(te=W.instanceMatrix),k==="instanceColor"&&W.instanceColor&&(te=W.instanceColor)),te!==void 0){let fe=te.normalized,be=te.itemSize,Pe=e.get(te);if(Pe===void 0)continue;let se=Pe.buffer,pe=Pe.type,Re=Pe.bytesPerElement,Ue=pe===i.INT||pe===i.UNSIGNED_INT||te.gpuType===el;if(te.isInterleavedBufferAttribute){let Se=te.data,He=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,nt=te.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ze=0;ze<$.locationSize;ze++)d($.location+ze,Se.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ze=0;ze<$.locationSize;ze++)m($.location+ze);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ze=0;ze<$.locationSize;ze++)b($.location+ze,be/$.locationSize,pe,fe,He*Re,(nt+be/$.locationSize*ze)*Re,Ue)}else{if(te.isInstancedBufferAttribute){for(let Se=0;Se<$.locationSize;Se++)d($.location+Se,te.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Se=0;Se<$.locationSize;Se++)m($.location+Se);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Se=0;Se<$.locationSize;Se++)b($.location+Se,be/$.locationSize,pe,fe,be*Re,be/$.locationSize*Se*Re,Ue)}}else if(G!==void 0){let fe=G[k];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv($.location,fe);break;case 3:i.vertexAttrib3fv($.location,fe);break;case 4:i.vertexAttrib4fv($.location,fe);break;default:i.vertexAttrib1fv($.location,fe)}}}}E()}function S(){D();for(let W in n){let Y=n[W];for(let O in Y){let j=Y[O];for(let N in j){let X=j[N];for(let G in X)u(X[G].object),delete X[G];delete j[N]}}delete n[W]}}function _(W){if(n[W.id]===void 0)return;let Y=n[W.id];for(let O in Y){let j=Y[O];for(let N in j){let X=j[N];for(let G in X)u(X[G].object),delete X[G];delete j[N]}}delete n[W.id]}function y(W){for(let Y in n){let O=n[Y];for(let j in O){let N=O[j];if(N[W.id]===void 0)continue;let X=N[W.id];for(let G in X)u(X[G].object),delete X[G];delete N[W.id]}}}function v(W){for(let Y in n){let O=n[Y],j=W.isInstancedMesh===!0?W.id:0,N=O[j];if(N!==void 0){for(let X in N){let G=N[X];for(let k in G)u(G[k].object),delete G[k];delete N[X]}delete O[j],Object.keys(O).length===0&&delete n[Y]}}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function nx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ei&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let v=y===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==wn&&y!==Mn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(rt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:M,maxSamples:S,samples:_}}function sx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let E=r?0:n,b=E*4,M=d.clippingState||null;c.value=M,M=u(g,h,b,p);for(let S=0;S!==b;++S)M[S]=t[S];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==x;++b,M+=4)o.copy(f[b]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Fd=256,rx=3,ox=20,nf=256,sf=16,ax=3,lx=new z,cx=new Ve,fr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(cx));let m=new ar(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fd,Ol(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===ji?this._setSize(e.image.length===0?Fd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vl(e,!1,!1),n=Math.log2(e)-rx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ax)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(nf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hx(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function ux(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function dx(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ox}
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
	`)}function fx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===uo||p===fo)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new _o(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===uo||p===fo,x=p===Fi||p===ji;if(g||x){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new fr(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let E=h.image;return g&&E&&E.height>0||x&&E&&c(E)?(n===null&&(n=new fr(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===uo?h.mapping=Fi:p===fo&&(h.mapping=ji),h}function c(h){let p=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function l(h){let p=h.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function px(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(g){let x=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let E=x!==null?x.count:m.count-1,b=m.count>=65535?$s:Zs,M=new b(Math.ceil(E/3)*6,1),S=M.array;if(x!==null){let y=x.array;d=x.version;for(let v=0,D=0;v<E;v+=3){let T=y[v+0],W=y[v+1],Y=y[v+2];S[D++]=T,S[D++]=W,S[D++]=W,S[D++]=Y,S[D++]=Y,S[D++]=T}}else{d=m.version;for(let y=0,v=0;y<E;y+=3){let D=y+0,T=y+1,W=y+2;S[v++]=D,S[v++]=T,S[v++]=T,S[v++]=W,S[v++]=W,S[v++]=D}}M.version=d;let _=r.get(g);_&&e.remove(_),r.set(g,M)}function h(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function gx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let D=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*S*4*f),y=new Ur(_,M,S,f);y.type=Mn,y.needsUpdate=!0;let v=b*4;for(let T=0;T<f;T++){let W=m[T],Y=d[T],O=E[T],j=M*S*4*T;for(let N=0;N<W.count;N++){let X=N*v;p===!0&&(s.fromBufferAttribute(W,N),_[j+X+0]=s.x,_[j+X+1]=s.y,_[j+X+2]=s.z,_[j+X+3]=0),g===!0&&(s.fromBufferAttribute(Y,N),_[j+X+4]=s.x,_[j+X+5]=s.y,_[j+X+6]=s.z,_[j+X+7]=0),x===!0&&(s.fromBufferAttribute(O,N),_[j+X+8]=s.x,_[j+X+9]=s.y,_[j+X+10]=s.z,_[j+X+11]=O.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new Ce(M,S)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ex(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Mx={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function vx(i,e,t,n,s,r){let o=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Bt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let f=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new P(u,f),p=new ao(-1,1,1,-1,0,1),g=null,x=null,m=!1,d,E=null,b=[],M=!1,S=performance.now();this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),c!==null&&c.setSize(_,y);for(let v=0;v<b.length;v++){let D=b[v];D.setSize&&D.setSize(_,y)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let y=o.width,v=o.height;b.length>0&&a===null&&(a=new In(y,v,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new In(y,v,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(T=>T.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new Di(y,v),r===!0&&(l.format=Ei,l.type=ys)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let T=0;T<b.length;T++){let W=b[T];W.setSize&&W.setSize(y,v),D&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(l)}},this.begin=function(_,y){if(m||_.toneMapping===yi&&b.length===0)return!1;if(E=y,y!==null){let v=y.width,D=y.height;(o.width!==v||o.height!==D)&&this.setSize(v,D)}return M===!1&&_.setRenderTarget(o),d=_.toneMapping,_.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=d,m=!0;let y=performance.now(),v=(y-S)/1e3;S=y;let D=o,T=a;for(let W=0;W<b.length;W++){let Y=b[W];Y.enabled!==!1&&(Y.render(_,T,D,v),Y.needsSwap!==!1&&(D=T,T=T===a?c:a))}if(g!==_.outputColorSpace||x!==_.toneMapping){g=_.outputColorSpace,x=_.toneMapping,f.defines={},_t.getTransfer(g)===Rt&&(f.defines.SRGB_TRANSFER="");let W=Mx[x];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(E),_.render(h,p),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var rf=new pn,of=new Di(1,1),af=new Xr(1),lf=new Ur,cf=new Ca,hf=new Wr,Bd=[],Ud=[],Od=new Float32Array(16),Gd=new Float32Array(9),kd=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),rn(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),rn(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),rn(t,n)}}function Cx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Yl(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(of):r=rf,t.setTexture2D(e||r,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cf,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(af):r=hf,t.setTextureCube(e||r,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lf,s)}function kx(i){switch(i){case 5126:return _x;case 35664:return bx;case 35665:return Sx;case 35666:return Tx;case 35674:return wx;case 35675:return Rx;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Hx;case 36294:return Dx;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Gx}}function zx(i,e){i.uniform1fv(this.addr,e)}function Vx(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wx(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xx(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qx(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zx(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $x(i,e){i.uniform1iv(this.addr,e)}function Jx(i,e){i.uniform2iv(this.addr,e)}function Kx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function ey(i,e){i.uniform2uiv(this.addr,e)}function ty(i,e){i.uniform3uiv(this.addr,e)}function ny(i,e){i.uniform4uiv(this.addr,e)}function iy(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yl(of):o=rf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function sy(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cf,r[o])}function ry(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yl(af):o=hf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function oy(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lf,r[o])}function ay(i){switch(i){case 5126:return zx;case 35664:return Vx;case 35665:return Wx;case 35666:return Xx;case 35674:return Yx;case 35675:return qx;case 35676:return Zx;case 5124:case 35670:return $x;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ay(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function ly(i,e,t){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),o=Rh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zd(t,l===void 0?new Ph(a,i,e):new Ih(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Lh(a),zd(t,f)),t=f}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ly(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cy=37297,hy=0;function uy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wd=new ht;function dy(i){_t._getMatrix(Wd,_t.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(e),a)}else return r}function fy(i,e){let t=dy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var py={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[ho]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function my(i,e){let t=py[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new z;function gy(){_t.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function yy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ey(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vo(i){return i!==""}function Yd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(My,vy)}function vy(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(_y,by)}function by(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Sy={[co]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Ty(i){return Sy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wy={[ji]:"ENVMAP_MODE_REFRACTION"};function Ry(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ay={[th]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function Cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ay[i.combine]||"ENVMAP_BLENDING_NONE"}function Py(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ty(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ry(t),f=Cy(t),h=xy(t),p=yy(r),g=s.createProgram(),x,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(x=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?xt.tonemapping_pars_fragment:"",t.toneMapping!==yi?my("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,fy("linearToOutputTexel",t.outputColorSpace),gy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=Hh(o),o=Yd(o,t),o=qd(o,t),a=Hh(a),a=Yd(a,t),a=qd(a,t),o=Zd(o),a=Zd(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=d+x+o,b=d+m+a,M=Vd(s,s.VERTEX_SHADER,E),S=Vd(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(T){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(S)||"",j=W.trim(),N=Y.trim(),X=O.trim(),G=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,S);else{let $=Xd(s,M,"vertex"),te=Xd(s,S,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+j+`
`+$+`
`+te)}else j!==""?rt("WebGLProgram: Program Info Log:",j):(N===""||X==="")&&(k=!1);k&&(T.diagnostics={runnable:G,programLog:j,vertexShader:{log:N,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(M),s.deleteShader(S),y=new dr(s,g),v=Ey(s,g)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,cy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var Iy=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=Iy++,this.code=e,this.usedTimes=0}};function Ly(i){return i===es||i===yo||i===Eo}function Hy(i,e,t,n,s,r){let o=new Or,a=new Dh,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,v,D,T,W,Y){let O=T.fog,j=W.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||N,X),k=h[y.type],$=n.precision;y.precision!==null&&($=n.getMaxPrecision(y.precision),$!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));let te=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,fe=te!==void 0?te.length:0,be=0;j.morphAttributes.position!==void 0&&(be=1),j.morphAttributes.normal!==void 0&&(be=2),j.morphAttributes.color!==void 0&&(be=3);let Pe,se,pe,Re;if(k){let ie=vi[k];Pe=ie.vertexShader,se=ie.fragmentShader}else{Pe=y.vertexShader,se=y.fragmentShader;let ie=a.getVertexShaderStage(y),ee=a.getFragmentShaderStage(y);a.update(y,ie,ee),pe=ie.id,Re=ee.id}let Ue=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),He=W.isInstancedMesh===!0,nt=W.isBatchedMesh===!0,ze=!!y.map,Qe=!!y.matcap,Ie=!!G,F=Ie&&G.isPMREMTexture===!0,L=!!y.aoMap,q=!!y.lightMap,Z=!!y.bumpMap&&y.wireframe===!1,Q=!!y.normalMap,he=!!y.displacementMap,me=!!y.emissiveMap,De=!!y.metalnessMap,ke=!!y.roughnessMap,et=y.anisotropy>0,K=y.clearcoat>0,qt=y.diffuseRoughness>0,mt=y.dispersion>0,Tt=y.retroreflectivity>0,Ne=y.iridescence>0,Gt=y.sheen>0,st=y.transmission>0,lt=et&&!!y.anisotropyMap,B=K&&!!y.clearcoatMap,w=K&&!!y.clearcoatNormalMap,oe=K&&!!y.clearcoatRoughnessMap,we=qt&&!!y.diffuseRoughnessMap,Ee=Ne&&!!y.iridescenceMap,Fe=Ne&&!!y.iridescenceThicknessMap,Be=Gt&&!!y.sheenColorMap,ge=Gt&&!!y.sheenRoughnessMap,xe=!!y.specularMap,I=!!y.specularColorMap,A=!!y.specularIntensityMap,C=st&&!!y.transmissionMap,V=st&&!!y.thicknessMap,le=!!y.gradientMap,ne=!!y.alphaMap,ve=y.alphaTest>0,Ae=!!y.alphaHash,Ze=!!y.extensions,Me=yi;y.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(Me=i.toneMapping);let U=F?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,H={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:se,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:nt,batchingColor:nt&&W._colorsTexture!==null,instancing:He,instancingColor:He&&W.instanceColor!==null,instancingMorph:He&&W.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:Qe,envMap:Ie,envMapMode:Ie&&G.mapping,envMapPMREM:F,envMapMaxLod:F?U.length-1:null,envMapSize:F?U[0].width:null,aoMap:L,lightMap:q,bumpMap:Z,normalMap:Q,displacementMap:he,emissiveMap:me,normalMapObjectSpace:Q&&y.normalMapType===fd,normalMapTangentSpace:Q&&y.normalMapType===Bl,packedNormalMap:Q&&y.normalMapType===Bl&&Ly(y.normalMap.format),metalnessMap:De,roughnessMap:ke,anisotropy:et,anisotropyMap:lt,clearcoat:K,clearcoatMap:B,clearcoatNormalMap:w,clearcoatRoughnessMap:oe,diffuseRoughness:qt,diffuseRoughnessMap:we,dispersion:mt,retroreflection:Tt,iridescence:Ne,iridescenceMap:Ee,iridescenceThicknessMap:Fe,sheen:Gt,sheenColorMap:Be,sheenRoughnessMap:ge,specularMap:xe,specularColorMap:I,specularIntensityMap:A,transmission:st,transmissionMap:C,thicknessMap:V,gradientMap:le,opaque:y.transparent===!1&&y.blending===cr&&y.alphaToCoverage===!1,alphaMap:ne,alphaTest:ve,alphaHash:Ae,combine:y.combine,mapUv:ze&&p(y.map.channel),aoMapUv:L&&p(y.aoMap.channel),lightMapUv:q&&p(y.lightMap.channel),bumpMapUv:Z&&p(y.bumpMap.channel),normalMapUv:Q&&p(y.normalMap.channel),displacementMapUv:he&&p(y.displacementMap.channel),emissiveMapUv:me&&p(y.emissiveMap.channel),metalnessMapUv:De&&p(y.metalnessMap.channel),roughnessMapUv:ke&&p(y.roughnessMap.channel),anisotropyMapUv:lt&&p(y.anisotropyMap.channel),clearcoatMapUv:B&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(y.sheenRoughnessMap.channel),specularMapUv:xe&&p(y.specularMap.channel),specularColorMapUv:I&&p(y.specularColorMap.channel),specularIntensityMapUv:A&&p(y.specularIntensityMap.channel),transmissionMapUv:C&&p(y.transmissionMap.channel),thicknessMapUv:V&&p(y.thicknessMap.channel),alphaMapUv:ne&&p(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Q||et),vertexNormals:!!j.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(ze||ne),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||j.attributes.normal===void 0&&Q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:be,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&_t.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:me&&y.emissiveMap.isVideoTexture===!0&&_t.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===At,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)v.push(D),v.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(v,y),d(v,y)),v.push(y.customProgramCacheKey),v.join()}function m(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function d(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function E(y){let v=h[y.type],D;if(v){let T=vi[v];D=Pd.clone(T.uniforms)}else D=y.uniforms;return D}function b(y,v){let D=u.get(v);return D!==void 0?++D.usedTimes:(D=new Py(i,v,y,s),l.push(D),u.set(v,D)),D}function M(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:E,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:_}}function Dy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,x,m,d){let E=i[e];return E===void 0?(E={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:d},i[e]=E):(E.id=h.id,E.object=h,E.geometry=p,E.material=g,E.materialVariant=o(h),E.groupOrder=x,E.renderOrder=h.renderOrder,E.z=m,E.group=d),e++,E}function c(h,p,g,x,m,d,E){E.reversedDepth===!0&&(m=-m);let b=a(h,p,g,x,m,d);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(h,p,g,x,m,d){let E=a(h,p,g,x,m,d);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function u(h,p){t.length>1&&t.sort(h||Ny),n.length>1&&n.sort(p||Jd),s.length>1&&s.sort(p||Jd)}function f(){for(let h=e,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function Fy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kd,i.set(n,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function By(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ve};break;case"SpotLight":t={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Oy=0;function Gy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ky(i){let e=new By,t=Uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new bt,o=new bt;function a(l){let u=0,f=0,h=0,p=0,g=0,x=0,m=0,d=0,E=0,b=0,M=0,S=0,_=0,y=0,v=0,D=0;l.sort(Gy);for(let W=0,Y=l.length;W<Y;W++){let O=l[W],j=O.color,N=O.intensity,X=O.distance,G=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===es?G=O.shadow.map.texture:G=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=j.r*N,f+=j.g*N,h+=j.b*N;else if(O.isSunLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,te=t.get(O);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=G;let fe=$.getViewportCount();for(let be=0;be<fe;be++)n.sunShadowMatrix[x+be]=$.getMatrix(be),n.sunShadowCascade[x+be]=$._cascadeData[be];x+=fe,g++}n.sun[p]=k,p++}else if(O.isDirectionalLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,te=t.get(O);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=O.shadow.matrix,S++}n.directional[m]=k,m++}else if(O.isSpotLight){let k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(j).multiplyScalar(N),k.distance=X,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,n.spot[E]=k;let $=O.shadow;if(O.map&&(n.spotLightMap[v]=O.map,v++,$.updateMatrices(O),O.castShadow&&D++),n.spotLightMatrix[E]=$.matrix,O.castShadow){let te=t.get(O);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.spotShadow[E]=te,n.spotShadowMap[E]=G,y++}E++}else if(O.isRectAreaLight){let k=e.get(O);k.color.copy(j).multiplyScalar(N),k.halfWidth.set(O.width*.5,0,0),k.halfHeight.set(0,O.height*.5,0),n.rectArea[b]=k,b++}else if(O.isPointLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){let $=O.shadow,te=t.get(O);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,n.pointShadow[d]=te,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=O.shadow.matrix,_++}n.point[d]=k,d++}else if(O.isHemisphereLight){let k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(N),k.groundColor.copy(O.groundColor).multiplyScalar(N),n.hemi[M]=k,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==d||T.spotLength!==E||T.rectAreaLength!==b||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=m,n.spot.length=E,n.rectArea.length=b,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-D,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=D,T.sunLength=p,T.directionalLength=m,T.pointLength=d,T.spotLength=E,T.rectAreaLength=b,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=v,n.version=Oy++)}function c(l,u){let f=0,h=0,p=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let E=0,b=l.length;E<b;E++){let M=l[E];if(M.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),h++}else if(M.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:a,setupView:c,state:n}}function Qd(i){let e=new ky(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qd(i),e.set(s,[a])):r>=o.length?(a=new Qd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`,Xy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Yy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],jd=new bt,Mo=new z,Ah=new z;function qy(i,e,t){let n=new Xi,s=new Ce,r=new Ce,o=new Ht,a=new Ga,c=new ka,l={},u=t.maxTextureSize,f={[Qi]:En,[En]:Qi,[At]:At},h=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Vy,fragmentShader:Wy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new P(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let d=this.type;this.render=function(_,y,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Wu&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let D=i.getRenderTarget(),T=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ms),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let O=d!==this.type;O&&y.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(N=>N.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,N=_.length;j<N;j++){let X=_[j],G=X.shadow;if(G===void 0){rt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let k=G.getFrameExtents();s.multiply(k),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,G.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===lr){if(X.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new In(s.x,s.y,{format:es,type:jn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Di(s.x,s.y,Mn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt}else X.isPointLight?(G.map=new _o(s.x),G.map.depthTexture=new Xr(s.x,Qn)):(G.map=new In(s.x,s.y),G.map.depthTexture=new Di(s.x,s.y,Qn)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=ui,this.type===co?(G.map.depthTexture.compareFunction=$?xh:gh,G.map.depthTexture.minFilter=yn,G.map.depthTexture.magFilter=yn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,v);let fe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let be=0;be<te;be++){let Pe=G.getCamera(be);if(X.isPointLight){let se=G.camera,pe=G.matrix,Re=X.distance||se.far;Re!==se.far&&(se.far=Re,se.updateProjectionMatrix()),Mo.setFromMatrixPosition(X.matrixWorld),se.position.copy(Mo),Ah.copy(se.position),Ah.add(Xy[be]),se.up.copy(Yy[be]),se.lookAt(Ah),se.updateMatrixWorld(),pe.makeTranslation(-Mo.x,-Mo.y,-Mo.z),jd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jd,se.coordinateSystem,se.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,be),i.clear();else{be===0&&(i.setRenderTarget(G.map),i.clear());let se=G.getViewport(be);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),Y.viewport(o)}n=G.getFrustum(be),M(y,v,Pe,X,fe,this.type)}G.isPointLightShadow!==!0&&this.type===lr&&E(G,v),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(D,T,W)};function E(_,y){let v=e.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new In(s.x,s.y,{format:es,type:jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(y,null,v,h,x,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(y,null,v,p,x,null)}function b(_,y,v,D){let T=null,W=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(W!==void 0)T=W;else if(T=v.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Y=T.uuid,O=y.uuid,j=l[Y];j===void 0&&(j={},l[Y]=j);let N=j[O];N===void 0&&(N=T.clone(),j[O]=N,y.addEventListener("dispose",S)),T=N}if(T.visible=y.visible,T.wireframe=y.wireframe,D===lr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:f[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=i.properties.get(T);Y.light=v}return T}function M(_,y,v,D,T,W){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&W===lr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let j=e.update(_),N=_.material;if(Array.isArray(N)){let X=j.groups;for(let G=0,k=X.length;G<k;G++){let $=X[G],te=N[$.materialIndex];if(te&&te.visible){let fe=b(_,te,D,W);_.onBeforeShadow(i,_,y,v,j,fe,$),i.renderBufferDirect(v,null,j,fe,_,$),_.onAfterShadow(i,_,y,v,j,fe,$)}}}else if(N.visible){let X=b(_,N,D,W);_.onBeforeShadow(i,_,y,v,j,X,null),i.renderBufferDirect(v,null,j,X,_,null),_.onAfterShadow(i,_,y,v,j,X,null)}}let O=_.children;for(let j=0,N=O.length;j<N;j++)M(O[j],y,v,D,T,W)}function S(_){_.target.removeEventListener("dispose",S);for(let v in l){let D=l[v],T=_.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function Zy(i,e){function t(){let C=!1,V=new Ht,le=null,ne=new Ht(0,0,0,0);return{setMask:function(ve){le!==ve&&!C&&(i.colorMask(ve,ve,ve,ve),le=ve)},setLocked:function(ve){C=ve},setClear:function(ve,Ae,Ze,Me,U){U===!0&&(ve*=Me,Ae*=Me,Ze*=Me),V.set(ve,Ae,Ze,Me),ne.equals(V)===!1&&(i.clearColor(ve,Ae,Ze,Me),ne.copy(V))},reset:function(){C=!1,le=null,ne.set(-1,0,0,0)}}}function n(){let C=!1,V=!1,le=null,ne=null,ve=null;return{setReversed:function(Ae){if(V!==Ae){let Ze=e.get("EXT_clip_control");Ae?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),V=Ae;let Me=ve;ve=null,this.setClear(Me)}},getReversed:function(){return V},setTest:function(Ae){Ae?Se(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Ae){le!==Ae&&!C&&(i.depthMask(Ae),le=Ae)},setFunc:function(Ae){if(V&&(Ae=Sd[Ae]),ne!==Ae){switch(Ae){case xa:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=Ae}},setLocked:function(Ae){C=Ae},setClear:function(Ae){ve!==Ae&&(ve=Ae,V&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){C=!1,le=null,ne=null,ve=null,V=!1}}}function s(){let C=!1,V=null,le=null,ne=null,ve=null,Ae=null,Ze=null,Me=null,U=null;return{setTest:function(H){C||(H?Se(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(H){V!==H&&!C&&(i.stencilMask(H),V=H)},setFunc:function(H,ie,ee){(le!==H||ne!==ie||ve!==ee)&&(i.stencilFunc(H,ie,ee),le=H,ne=ie,ve=ee)},setOp:function(H,ie,ee){(Ae!==H||Ze!==ie||Me!==ee)&&(i.stencilOp(H,ie,ee),Ae=H,Ze=ie,Me=ee)},setLocked:function(H){C=H},setClear:function(H){U!==H&&(i.clearStencil(H),U=H)},reset:function(){C=!1,V=null,le=null,ne=null,ve=null,Ae=null,Ze=null,Me=null,U=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],x=null,m=!1,d=null,E=null,b=null,M=null,S=null,_=null,y=null,v=new Ve(0,0,0),D=0,T=!1,W=null,Y=null,O=null,j=null,N=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,k=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec($)[1]),G=k>=1):$.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=k>=2);let te=null,fe={},be=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),se=new Ht().fromArray(be),pe=new Ht().fromArray(Pe);function Re(C,V,le,ne){let ve=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(C,Ae),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<le;Ze++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(V+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Ae}let Ue={};Ue[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(ks),Q(!1),he(Jc),Se(i.CULL_FACE),q(ms);function Se(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function He(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function nt(C,V){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===V&&h[i.READ_FRAMEBUFFER]===V?!1:(i.bindFramebuffer(i.FRAMEBUFFER,V),h[i.DRAW_FRAMEBUFFER]=V,h[i.READ_FRAMEBUFFER]=V,!0):h[C]===V?!1:(i.bindFramebuffer(C,V),h[C]=V,!0)}function ze(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function Qe(C,V){let le=g,ne=!1;if(C){le=p.get(V),le===void 0&&(le=[],p.set(V,le));let ve=C.textures;if(le.length!==ve.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ze=ve.length;Ae<Ze;Ae++)le[Ae]=i.COLOR_ATTACHMENT0+Ae;le.length=ve.length,ne=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ne=!0);ne&&i.drawBuffers(le)}function Ie(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let F={[gs]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};F[Zu]=i.MIN,F[$u]=i.MAX;let L={[Ju]:i.ZERO,[Ku]:i.ONE,[Qu]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function q(C,V,le,ne,ve,Ae,Ze,Me,U,H){if(C===ms){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),C!==Xu){if(C!==d||H!==T){if((E!==gs||S!==gs)&&(i.blendEquation(i.FUNC_ADD),E=gs,S=gs),H)switch(C){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case It:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",C);break}else switch(C){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case It:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kc:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",C);break}b=null,M=null,_=null,y=null,v.set(0,0,0),D=0,d=C,T=H}return}ve=ve||V,Ae=Ae||le,Ze=Ze||ne,(V!==E||ve!==S)&&(i.blendEquationSeparate(F[V],F[ve]),E=V,S=ve),(le!==b||ne!==M||Ae!==_||Ze!==y)&&(i.blendFuncSeparate(L[le],L[ne],L[Ae],L[Ze]),b=le,M=ne,_=Ae,y=Ze),(Me.equals(v)===!1||U!==D)&&(i.blendColor(Me.r,Me.g,Me.b,U),v.copy(Me),D=U),d=C,T=!1}function Z(C,V){C.side===At?He(i.CULL_FACE):Se(i.CULL_FACE);let le=C.side===En;V&&(le=!le),Q(le),C.blending===cr&&C.transparent===!1?q(ms):q(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let ne=C.stencilWrite;a.setTest(ne),ne&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),De(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(C){W!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),W=C)}function he(C){C!==zu?(Se(i.CULL_FACE),C!==Y&&(C===Jc?i.cullFace(i.BACK):C===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),Y=C}function me(C){C!==O&&(G&&i.lineWidth(C),O=C)}function De(C,V,le){C?(Se(i.POLYGON_OFFSET_FILL),(j!==V||N!==le)&&(j=V,N=le,o.getReversed()&&(V=-V,le=-le),i.polygonOffset(V,le))):He(i.POLYGON_OFFSET_FILL)}function ke(C){C?Se(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function et(C){C===void 0&&(C=i.TEXTURE0+X-1),te!==C&&(i.activeTexture(C),te=C)}function K(C,V,le){le===void 0&&(te===null?le=i.TEXTURE0+X-1:le=te);let ne=fe[le];ne===void 0&&(ne={type:void 0,texture:void 0},fe[le]=ne),(ne.type!==C||ne.texture!==V)&&(te!==le&&(i.activeTexture(le),te=le),i.bindTexture(C,V||Ue[C]),ne.type=C,ne.texture=V)}function qt(){let C=fe[te];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function B(){try{i.texStorage2D(...arguments)}catch(C){at("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){at("WebGLState:",C)}}function oe(){try{i.texImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function we(){try{i.texImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function Ee(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function Fe(C,V){f[C]!==V&&(i.pixelStorei(C,V),f[C]=V)}function Be(C){se.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),se.copy(C))}function ge(C){pe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pe.copy(C))}function xe(C,V){let le=l.get(V);le===void 0&&(le=new WeakMap,l.set(V,le));let ne=le.get(C);ne===void 0&&(ne=i.getUniformBlockIndex(V,C.name),i.uniformBlockBinding(V,ne,ne),le.set(C,ne))}function I(C,V,le){let ve=l.get(V).get(C);c[ve]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,le),c[ve]=le)}function A(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},te=null,fe={},h={},c={},p=new WeakMap,g=[],x=null,m=!1,d=null,E=null,b=null,M=null,S=null,_=null,y=null,v=new Ve(0,0,0),D=0,T=!1,W=null,Y=null,O=null,j=null,N=null,se.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:He,bindFramebuffer:nt,getBoundFramebuffer:ze,drawBuffers:Qe,useProgram:Ie,setBlending:q,setMaterial:Z,setFlipSided:Q,setCullFace:he,setLineWidth:me,setPolygonOffset:De,setScissorTest:ke,activeTexture:et,bindTexture:K,unbindTexture:qt,compressedTexImage2D:mt,compressedTexImage3D:Tt,texImage2D:oe,texImage3D:we,pixelStorei:Fe,getParameter:Ee,updateUBOMapping:xe,uniformBlockBinding:I,texStorage2D:B,texStorage3D:w,texSubImage2D:Ne,texSubImage3D:Gt,compressedTexSubImage2D:st,compressedTexSubImage3D:lt,scissor:Be,viewport:ge,reset:A}}function $y(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,x=new FinalizationRegistry(B=>g.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(B,w){return m?new OffscreenCanvas(B,w):Vs("canvas")}function E(B,w,oe){let we=1,Ee=lt(B);if((Ee.width>oe||Ee.height>oe)&&(we=oe/Math.max(Ee.width,Ee.height)),we<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Fe=Math.floor(we*Ee.width),Be=Math.floor(we*Ee.height);h===void 0&&(h=d(Fe,Be));let ge=w?d(Fe,Be):h;return ge.width=Fe,ge.height=Be,ge.getContext("2d").drawImage(B,0,0,Fe,Be),rt("WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Fe+"x"+Be+")."),ge}else return"data"in B&&rt("WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),B;return B}function b(B){return B.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function M(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(B,w,oe,we,Ee,Fe=!1){if(B!==null){if(i[B]!==void 0)return i[B];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Be;we&&(Be=e.get("EXT_texture_norm16"),Be||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=w;if(w===i.RED&&(oe===i.FLOAT&&(ge=i.R32F),oe===i.HALF_FLOAT&&(ge=i.R16F),oe===i.UNSIGNED_BYTE&&(ge=i.R8),oe===i.UNSIGNED_SHORT&&Be&&(ge=Be.R16_EXT),oe===i.SHORT&&Be&&(ge=Be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ge=i.R8UI),oe===i.UNSIGNED_SHORT&&(ge=i.R16UI),oe===i.UNSIGNED_INT&&(ge=i.R32UI),oe===i.BYTE&&(ge=i.R8I),oe===i.SHORT&&(ge=i.R16I),oe===i.INT&&(ge=i.R32I)),w===i.RG&&(oe===i.FLOAT&&(ge=i.RG32F),oe===i.HALF_FLOAT&&(ge=i.RG16F),oe===i.UNSIGNED_BYTE&&(ge=i.RG8),oe===i.UNSIGNED_SHORT&&Be&&(ge=Be.RG16_EXT),oe===i.SHORT&&Be&&(ge=Be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ge=i.RG8UI),oe===i.UNSIGNED_SHORT&&(ge=i.RG16UI),oe===i.UNSIGNED_INT&&(ge=i.RG32UI),oe===i.BYTE&&(ge=i.RG8I),oe===i.SHORT&&(ge=i.RG16I),oe===i.INT&&(ge=i.RG32I)),w===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),oe===i.UNSIGNED_INT&&(ge=i.RGB32UI),oe===i.BYTE&&(ge=i.RGB8I),oe===i.SHORT&&(ge=i.RGB16I),oe===i.INT&&(ge=i.RGB32I)),w===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),oe===i.UNSIGNED_INT&&(ge=i.RGBA32UI),oe===i.BYTE&&(ge=i.RGBA8I),oe===i.SHORT&&(ge=i.RGBA16I),oe===i.INT&&(ge=i.RGBA32I)),w===i.RGB&&(oe===i.UNSIGNED_SHORT&&Be&&(ge=Be.RGB16_EXT),oe===i.SHORT&&Be&&(ge=Be.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),w===i.RGBA){let xe=Fe?Br:_t.getTransfer(Ee);oe===i.FLOAT&&(ge=i.RGBA32F),oe===i.HALF_FLOAT&&(ge=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(ge=xe===Rt?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&Be&&(ge=Be.RGBA16_EXT),oe===i.SHORT&&Be&&(ge=Be.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function y(B,w){let oe;return B?w===null||w===Qn||w===ys?oe=i.DEPTH24_STENCIL8:w===Mn?oe=i.DEPTH32F_STENCIL8:w===hr&&(oe=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===ys?oe=i.DEPTH_COMPONENT24:w===Mn?oe=i.DEPTH_COMPONENT32F:w===hr&&(oe=i.DEPTH_COMPONENT16),oe}function v(B,w){return b(B)===!0||B.isFramebufferTexture&&B.minFilter!==Xt&&B.minFilter!==yn?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function D(B){let w=new WeakRef(B);n.get(B).__ref=w,g.add(w),x.register(B,w,w)}function T(B){let w=n.get(B).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function W(B){O(B.target)}function Y(B){j(B.target)}function O(B){B.removeEventListener("dispose",W),T(B),X(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&f.delete(B)}function j(B){B.removeEventListener("dispose",Y),T(B),k(B)}function N(){for(let B of g){let w=B.deref();w!==void 0&&(w.isRenderTarget===!0?j(w):O(w))}g.clear(),f.clear()}function X(B){let w=n.get(B);if(w.__webglInit===void 0)return;let oe=B.source,we=p.get(oe);if(we){let Ee=we[w.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&G(B),Object.keys(we).length===0&&p.delete(oe)}n.remove(B)}function G(B){let w=n.get(B);i.deleteTexture(w.__webglTexture);let oe=B.source,we=p.get(oe);delete we[w.__cacheKey],o.memory.textures--}function k(B){let w=n.get(B);w.__depthDisposeCallback&&w.__depthDisposeCallback();let oe=B.depthTexture;if(oe&&oe.renderTarget===B&&O(oe),B.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(w.__webglFramebuffer[Ee]))for(let Fe=0;Fe<w.__webglFramebuffer[Ee].length;Fe++)i.deleteFramebuffer(w.__webglFramebuffer[Ee][Fe]);else i.deleteFramebuffer(w.__webglFramebuffer[Ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let Ee=0;Ee<w.__webglFramebuffer.length;Ee++)i.deleteFramebuffer(w.__webglFramebuffer[Ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Ee=0;Ee<w.__webglColorRenderbuffer.length;Ee++)w.__webglColorRenderbuffer[Ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let we=B.textures;for(let Ee=0,Fe=we.length;Ee<Fe;Ee++){let Be=n.get(we[Ee]);Be.__webglTexture&&(i.deleteTexture(Be.__webglTexture),o.memory.textures--),n.remove(we[Ee])}n.remove(B)}let $=0;function te(){$=0}function fe(){return $}function be(B){$=B}function Pe(){let B=$;return B>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,B}function se(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.mipmapsAutoUpdate),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function pe(B,w){let oe=n.get(B);if(B.isVideoTexture&&Gt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&oe.__version!==B.version){let we=B.image;if(we===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{q(oe,B,w);return}}else B.isExternalTexture&&(oe.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+w)}function Re(B,w){let oe=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&oe.__version!==B.version){q(oe,B,w);return}else B.isExternalTexture&&(oe.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+w)}function Ue(B,w){let oe=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&oe.__version!==B.version){q(oe,B,w);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+w)}function Se(B,w){let oe=n.get(B);if(B.version>0&&oe.__version!==B.version){Z(oe,B,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+w)}let He={[Pn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},nt={[Xt]:i.NEAREST,[ja]:i.NEAREST_MIPMAP_NEAREST,[ch]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[ud]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},ze={[md]:i.NEVER,[yh]:i.ALWAYS,[gd]:i.LESS,[gh]:i.LEQUAL,[xd]:i.EQUAL,[xh]:i.GEQUAL,[yd]:i.GREATER,[Ed]:i.NOTEQUAL};function Qe(B,w){let oe=w.magFilter,we=w.minFilter;if(w.type===Mn&&w.format!==ui&&w.format!==Ei&&e.has("OES_texture_float_linear")===!1&&((oe!==Xt||we!==Xt&&we!==ja)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=Xt,we=we!==Xt&&we!==yn&&w.mipmaps.length>0?ja:Xt),i.texParameteri(B,i.TEXTURE_WRAP_S,He[w.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,He[w.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,He[w.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,nt[oe]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,nt[we]),w.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,ze[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xt||w.minFilter!==ch&&w.minFilter!==xs||w.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(B,w){let oe=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",W),D(w));let we=w.source,Ee=p.get(we);Ee===void 0&&(Ee={},p.set(we,Ee));let Fe=se(w);if(Fe!==B.__cacheKey){Ee[Fe]===void 0&&(Ee[Fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,oe=!0),Ee[Fe].usedTimes++;let Be=Ee[B.__cacheKey];Be!==void 0&&(Ee[B.__cacheKey].usedTimes--,Be.usedTimes===0&&G(w)),B.__cacheKey=Fe,B.__webglTexture=Ee[Fe].texture}return oe}function F(B,w,oe){return Math.floor(Math.floor(B/oe)/w)}function L(B,w,oe,we){let Fe=B.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,oe,we,w.data);else{Fe.sort((A,C)=>A.start-C.start);let Be=0;for(let A=1;A<Fe.length;A++){let C=Fe[Be],V=Fe[A],le=C.start+C.count,ne=F(V.start,w.width,4),ve=F(C.start,w.width,4);V.start<=le+1&&ne===ve&&F(V.start+V.count-1,w.width,4)===ne?C.count=Math.max(C.count,V.start+V.count-C.start):(++Be,Fe[Be]=V)}Fe.length=Be+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),I=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let A=0,C=Fe.length;A<C;A++){let V=Fe[A],le=Math.floor(V.start/4),ne=Math.ceil(V.count/4),ve=le%w.width,Ae=Math.floor(le/w.width),Ze=ne,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ae,Ze,Me,oe,we,w.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,I)}}function q(B,w,oe){let we=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(we=i.TEXTURE_3D);let Ee=Ie(B,w),Fe=w.source;t.bindTexture(we,B.__webglTexture,i.TEXTURE0+oe);let Be=n.get(Fe);if(Fe.version!==Be.__version||Ee===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Me=_t.getPrimaries(_t.workingColorSpace),U=w.colorSpace===Bi?null:_t.getPrimaries(w.colorSpace),H=w.colorSpace===Bi||Me===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let xe=E(w.image,!1,s.maxTextureSize);xe=st(w,xe);let I=r.convert(w.format,w.colorSpace),A=r.convert(w.type),C=_(w.internalFormat,I,A,w.normalized,w.colorSpace,w.isVideoTexture);Qe(we,w);let V,le=w.mipmaps,ne=w.isVideoTexture!==!0,ve=Be.__version===void 0||Ee===!0,Ae=Fe.dataReady,Ze=v(w,xe);if(w.isDepthTexture)C=y(w.format===Ei,w.type),ve&&(ne?t.texStorage2D(i.TEXTURE_2D,1,C,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,C,xe.width,xe.height,0,I,A,null));else if(w.isDataTexture)if(le.length>0){ne&&ve&&t.texStorage2D(i.TEXTURE_2D,Ze,C,le[0].width,le[0].height);for(let Me=0,U=le.length;Me<U;Me++)V=le[Me],ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,V.width,V.height,I,A,V.data):t.texImage2D(i.TEXTURE_2D,Me,C,V.width,V.height,0,I,A,V.data);w.generateMipmaps=!1}else ne?(ve&&t.texStorage2D(i.TEXTURE_2D,Ze,C,xe.width,xe.height),Ae&&L(w,xe,I,A)):t.texImage2D(i.TEXTURE_2D,0,C,xe.width,xe.height,0,I,A,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ne&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,C,le[0].width,le[0].height,xe.depth);for(let Me=0,U=le.length;Me<U;Me++)if(V=le[Me],w.format!==ei)if(I!==null)if(ne){if(Ae)if(w.layerUpdates.size>0){let H=wh(V.width,V.height,w.format,w.type);for(let ie of w.layerUpdates){let ee=V.data.subarray(ie*H/V.data.BYTES_PER_ELEMENT,(ie+1)*H/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ie,V.width,V.height,1,I,ee)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,V.width,V.height,xe.depth,I,V.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,C,V.width,V.height,xe.depth,0,V.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,V.width,V.height,xe.depth,I,A,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,C,V.width,V.height,xe.depth,0,I,A,V.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ne&&ve&&t.texStorage2D(i.TEXTURE_2D,Ze,C,le[0].width,le[0].height);for(let Me=0,U=le.length;Me<U;Me++)V=le[Me],w.format!==ei?I!==null?ne?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,V.width,V.height,I,V.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,C,V.width,V.height,0,V.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,V.width,V.height,I,A,V.data):t.texImage2D(i.TEXTURE_2D,Me,C,V.width,V.height,0,I,A,V.data)}else if(w.isDataArrayTexture)if(ne){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,C,xe.width,xe.height,xe.depth),Ae)if(w.layerUpdates.size>0){let Me=wh(xe.width,xe.height,w.format,w.type);for(let U of w.layerUpdates){let H=xe.data.subarray(U*Me/xe.data.BYTES_PER_ELEMENT,(U+1)*Me/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,U,xe.width,xe.height,1,I,A,H)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,I,A,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,xe.width,xe.height,xe.depth,0,I,A,xe.data);else if(w.isData3DTexture)ne?(ve&&t.texStorage3D(i.TEXTURE_3D,Ze,C,xe.width,xe.height,xe.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,I,A,xe.data)):t.texImage3D(i.TEXTURE_3D,0,C,xe.width,xe.height,xe.depth,0,I,A,xe.data);else if(w.isFramebufferTexture){if(ve)if(ne)t.texStorage2D(i.TEXTURE_2D,Ze,C,xe.width,xe.height);else{let Me=xe.width,U=xe.height;for(let H=0;H<Ze;H++)t.texImage2D(i.TEXTURE_2D,H,C,Me,U,0,I,A,null),Me>>=1,U>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==Me){Me.appendChild(xe),f.add(w),Me.onpaint=ee=>{let re=ee.changedElements;for(let qe of f)re.includes(qe.image)&&(qe.needsUpdate=!0)},Me.requestPaint();return}let U;try{U=Me.getElementImageDefaultSize(xe)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;Me.requestPaint();return}let H=Math.ceil(U.width),ie=Math.ceil(U.height);if(H===0||ie===0)return;(ve||B.__width!==H||B.__height!==ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,H,ie,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=H,B.__height=ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:H,height:ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ne&&ve){let Me=lt(le[0]);t.texStorage2D(i.TEXTURE_2D,Ze,C,Me.width,Me.height)}for(let Me=0,U=le.length;Me<U;Me++)V=le[Me],ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,I,A,V):t.texImage2D(i.TEXTURE_2D,Me,C,I,A,V);w.generateMipmaps=!1}else if(ne){if(ve){let Me=lt(xe);t.texStorage2D(i.TEXTURE_2D,Ze,C,Me.width,Me.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,I,A,xe)}else t.texImage2D(i.TEXTURE_2D,0,C,I,A,xe);b(w)&&w.mipmapsAutoUpdate===!0&&M(we),Be.__version=Fe.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function Z(B,w,oe){if(w.image.length!==6)return;let we=Ie(B,w),Ee=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+oe);let Fe=n.get(Ee);if(Ee.version!==Fe.__version||we===!0){t.activeTexture(i.TEXTURE0+oe);let Be=_t.getPrimaries(_t.workingColorSpace),ge=w.colorSpace===Bi?null:_t.getPrimaries(w.colorSpace),xe=w.colorSpace===Bi||Be===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let I=w.isCompressedTexture||w.image[0].isCompressedTexture,A=w.image[0]&&w.image[0].isDataTexture,C=[];for(let ie=0;ie<6;ie++)!I&&!A?C[ie]=E(w.image[ie],!0,s.maxCubemapSize):C[ie]=A?w.image[ie].image:w.image[ie],C[ie]=st(w,C[ie]);let V=C[0],le=r.convert(w.format,w.colorSpace),ne=r.convert(w.type),ve=_(w.internalFormat,le,ne,w.normalized,w.colorSpace),Ae=w.isVideoTexture!==!0,Ze=Fe.__version===void 0||we===!0,Me=Ee.dataReady,U=v(w,V);Qe(i.TEXTURE_CUBE_MAP,w);let H;if(w.isDepthTexture){if(ve=y(w.format===Ei,w.type),Ze)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,V.width,V.height);else for(let ie=0;ie<6;ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,V.width,V.height,0,le,ne,null)}else if(I){Ae&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,U,ve,V.width,V.height);for(let ie=0;ie<6;ie++){H=C[ie].mipmaps;for(let ee=0;ee<H.length;ee++){let re=H[ee];w.format!==ei?le!==null?Ae?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee,0,0,re.width,re.height,le,re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee,ve,re.width,re.height,0,re.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee,0,0,re.width,re.height,le,ne,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee,ve,re.width,re.height,0,le,ne,re.data)}}}else{if(H=w.mipmaps,Ae&&Ze){H.length>0&&U++;let ie=lt(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,U,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(A){Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,C[ie].width,C[ie].height,le,ne,C[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,C[ie].width,C[ie].height,0,le,ne,C[ie].data);for(let ee=0;ee<H.length;ee++){let qe=H[ee].image[ie].image;Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee+1,0,0,qe.width,qe.height,le,ne,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee+1,ve,qe.width,qe.height,0,le,ne,qe.data)}}else{Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,le,ne,C[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,le,ne,C[ie]);for(let ee=0;ee<H.length;ee++){let re=H[ee];Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee+1,0,0,le,ne,re.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ee+1,ve,le,ne,re.image[ie])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Fe.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function Q(B,w,oe,we,Ee,Fe){let Be=r.convert(oe.format,oe.colorSpace),ge=r.convert(oe.type),xe=_(oe.internalFormat,Be,ge,oe.normalized,oe.colorSpace),I=n.get(w),A=n.get(oe);if(A.__renderTarget=w,!I.__hasExternalTextures){let C=Math.max(1,w.width>>Fe),V=Math.max(1,w.height>>Fe);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,Fe,xe,C,V,w.depth,0,Be,ge,null):t.texImage2D(Ee,Fe,xe,C,V,0,Be,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Ee,A.__webglTexture,0,Tt(w)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,Ee,A.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(B,w,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,B),w.depthBuffer){let we=w.depthTexture,Ee=we&&we.isDepthTexture?we.type:null,Fe=y(w.stencilBuffer,Ee),Be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(w),Fe,w.width,w.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(w),Fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,B)}else{let we=w.textures;for(let Ee=0;Ee<we.length;Ee++){let Fe=we[Ee],Be=r.convert(Fe.format,Fe.colorSpace),ge=r.convert(Fe.type),xe=_(Fe.internalFormat,Be,ge,Fe.normalized,Fe.colorSpace);Ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(w),xe,w.width,w.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(B,w,oe){let we=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ee=n.get(w.depthTexture);Ee.__renderTarget=w;let Fe=we?w.depthTexture.image[0]:w.depthTexture.image;(!Ee.__webglTexture||Fe.width!==w.width||Fe.height!==w.height)&&(Fe.width=w.width,Fe.height=w.height,w.depthTexture.needsUpdate=!0),we?Se(w.depthTexture,0):pe(w.depthTexture,0);let Be=Ee.__webglTexture,ge=Tt(w),xe=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,I=w.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ui)Ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,xe,Be,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,I,xe,Be,0);else if(w.depthTexture.format===Ei)Ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,xe,Be,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,I,xe,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(B){let w=n.get(B),oe=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let we=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),we){let Ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,we.removeEventListener("dispose",Ee)};we.addEventListener("dispose",Ee),w.__depthDisposeCallback=Ee}w.__boundDepthTexture=we}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(oe)for(let we=0;we<6;we++)me(w.__webglFramebuffer[we],B,we);else B.texture.mipmaps.length>0?me(w.__webglFramebuffer[0],B,0):me(w.__webglFramebuffer,B,0);else if(oe){w.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[we]),w.__webglDepthbuffer[we]===void 0)w.__webglDepthbuffer[we]=i.createRenderbuffer(),he(w.__webglDepthbuffer[we],B,!1);else{let Ee=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=w.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,Fe)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),he(w.__webglDepthbuffer,B,!1);else{let Ee=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(B,w,oe){let we=n.get(B);w!==void 0&&Q(we.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&De(B)}function et(B){let w=B.texture,oe=n.get(B),we=n.get(w);B.addEventListener("dispose",Y),D(B);let Ee=B.textures,Fe=B.isWebGLCubeRenderTarget===!0,Be=Ee.length>1;if(Be||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=w.version,o.memory.textures++),Fe){oe.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps.length>0){oe.__webglFramebuffer[ge]=[];for(let xe=0;xe<w.mipmaps.length;xe++)oe.__webglFramebuffer[ge][xe]=i.createFramebuffer()}else oe.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps.length>0){oe.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)oe.__webglFramebuffer[ge]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ge=0,xe=Ee.length;ge<xe;ge++){let I=n.get(Ee[ge]);I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Ne(B)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let ge=0;ge<Ee.length;ge++){let xe=Ee[ge];oe.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[ge]);let I=r.convert(xe.format,xe.colorSpace),A=r.convert(xe.type),C=_(xe.internalFormat,I,A,xe.normalized,xe.colorSpace,B.isXRRenderTarget===!0),V=Tt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,C,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),he(oe.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)Q(oe.__webglFramebuffer[ge][xe],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,xe);else Q(oe.__webglFramebuffer[ge],B,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let ge=0,xe=Ee.length;ge<xe;ge++){let I=Ee[ge],A=n.get(I),C=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(C=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,A.__webglTexture),Qe(C,I),Q(oe.__webglFramebuffer,B,I,i.COLOR_ATTACHMENT0+ge,C,0),b(I)&&M(C)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ge=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,we.__webglTexture),Qe(ge,w),w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)Q(oe.__webglFramebuffer[xe],B,w,i.COLOR_ATTACHMENT0,ge,xe);else Q(oe.__webglFramebuffer,B,w,i.COLOR_ATTACHMENT0,ge,0);b(w)?M(ge):w.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&De(B)}function K(B){let w=B.textures;for(let oe=0,we=w.length;oe<we;oe++){let Ee=w[oe];if(b(Ee)&&Ee.mipmapsAutoUpdate===!0){let Fe=S(B),Be=n.get(Ee).__webglTexture;t.bindTexture(Fe,Be),M(Fe),t.unbindTexture()}}}let qt=[];function mt(B){if(B.samples>0){if(Ne(B)===!1){let w=B.textures,oe=B.width,we=B.height,Ee=i.COLOR_BUFFER_BIT,Fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(B),ge=w.length>1;if(ge)for(let I=0;I<w.length;I++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let I=0;I<w.length;I++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[I]);let A=n.get(w[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,A,0)}i.blitFramebuffer(0,0,oe,we,0,0,oe,we,Ee,i.NEAREST),c===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+I),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&qt.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let I=0;I<w.length;I++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,Be.__webglColorRenderbuffer[I]);let A=n.get(w[I]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,A,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let w=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Tt(B){return Math.min(s.maxSamples,B.samples)}function Ne(B){let w=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(B){let w=o.render.frame;u.get(B)!==w&&(u.set(B,w),B.update())}function st(B,w){let oe=B.colorSpace,we=B.format,Ee=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||oe!==Fr&&oe!==Bi&&(_t.getTransfer(oe)===Rt?(we!==ei||Ee!==wn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",oe)),w}function lt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=be,this.setTexture2D=pe,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=Se,this.rebindTextures=ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ne,this.dispose=N}function Jy(i,e){function t(n,s=Bi){let r,o=_t.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===ei)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===yo||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===yl||n===El||n===Ml||n===vl||n===_l||n===bl||n===Sl||n===Tl||n===wl||n===Rl||n===Al||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===Eo||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:Ky,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Fh,d={},E=t.getContextAttributes(),b=null,M=null,S=[],_=[],y=new Ce,v=null,D=null,T=new fn;T.viewport=new Ht;let W=new fn;W.viewport=new Ht;let Y=[T,W],O=new Qa,j=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let pe=S[se];return pe===void 0&&(pe=new Ys,S[se]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(se){let pe=S[se];return pe===void 0&&(pe=new Ys,S[se]=pe),pe.getGripSpace()},this.getHand=function(se){let pe=S[se];return pe===void 0&&(pe=new Ys,S[se]=pe),pe.getHandSpace()};function X(se){let pe=_.indexOf(se.inputSource);if(pe===-1)return;let Re=S[pe];Re!==void 0&&(Re.update(se.inputSource,se.frame,l||o),Re.dispatchEvent({type:se.type,data:se.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",k);for(let se=0;se<S.length;se++){let pe=_[se];pe!==null&&(_[se]=null,S[se].disconnect(pe))}j=null,N=null,m.reset();for(let se in d)delete d[se];if(e.setRenderTarget(b),p=null,h=null,f=null,s=null,M=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),D!==null){let se=D.camera;se.fov=D.fov,se.zoom=D.zoom,se.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",k),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,Se=null;E.depth&&(Se=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=E.stencil?Ei:ui,Ue=E.stencil?ys:Qn);let He={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new In(h.textureWidth,h.textureHeight,{format:ei,type:wn,depthTexture:new Di(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new In(p.framebufferWidth,p.framebufferHeight,{format:ei,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(se){for(let pe=0;pe<se.removed.length;pe++){let Re=se.removed[pe],Ue=_.indexOf(Re);Ue>=0&&(_[Ue]=null,S[Ue].disconnect(Re))}for(let pe=0;pe<se.added.length;pe++){let Re=se.added[pe],Ue=_.indexOf(Re);if(Ue===-1){for(let He=0;He<S.length;He++)if(He>=_.length){_.push(Re),Ue=He;break}else if(_[He]===null){_[He]=Re,Ue=He;break}if(Ue===-1)break}let Se=S[Ue];Se&&Se.connect(Re)}}function $(se,pe){pe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(pe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let pe=se.near,Re=se.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),O.near=W.near=T.near=pe,O.far=W.far=T.far=Re,(j!==O.near||N!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),j=O.near,N=O.far),O.layers.mask=se.layers.mask|6,T.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let Ue=se.parent,Se=O.cameras;$(O,Ue);for(let He=0;He<Se.length;He++)$(Se[He],Ue);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&se.isPerspectiveCamera&&(D={camera:se,fov:se.fov,zoom:se.zoom}),te(se,O,Ue)};function te(se,pe,Re){Re===null?se.matrix.copy(pe.matrixWorld):(se.matrix.copy(Re.matrixWorld),se.matrix.invert(),se.matrix.multiply(pe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=wa*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(se){return d[se]};let fe=null;function be(se,pe){if(u=pe.getViewerPose(l||o),g=pe,u!==null){let Re=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ue=!1;Re.length!==O.cameras.length&&(O.cameras.length=0,Ue=!0);for(let ze=0;ze<Re.length;ze++){let Qe=Re[ze],Ie=null;if(p!==null)Ie=p.getViewport(Qe);else{let L=f.getViewSubImage(h,Qe);Ie=L.viewport,ze===0&&(e.setRenderTargetTextures(M,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(M))}let F=Y[ze];F===void 0&&(F=new fn,F.layers.enable(ze),F.viewport=new Ht,Y[ze]=F),F.matrix.fromArray(Qe.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(Qe.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ze===0&&(O.matrix.copy(F.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ue===!0&&O.cameras.push(F)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let ze=f.getDepthInformation(Re[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let ze=0;ze<Re.length;ze++){let Qe=Re[ze].camera;if(Qe){let Ie=d[Qe];Ie||(Ie=new Yr,d[Qe]=Ie);let F=f.getCameraImage(Qe);Ie.sourceTexture=F}}}}for(let Re=0;Re<S.length;Re++){let Ue=_[Re],Se=S[Re];Ue!==null&&Se!==void 0&&Se.update(Ue,pe,l||o)}fe&&fe(se,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}let Pe=new ef;Pe.setAnimationLoop(be),this.setAnimationLoop=function(se){fe=se},this.dispose=function(){}}},jy=new bt,uf=new ht;uf.set(-1,0,0,0,1,0,0,0,1);function eE(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,bh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,b,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,E,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===En&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===En&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),b=E.envMap,M=E.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(uf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tE(i,e,t,n){let s={},r={};function o(E,b){let M=b.program;n.uniformBlockBinding(E,M,s[E.id])}function a(E,b){let M=s[E.id];M===void 0&&(g(E),M=c(E),s[E.id]=M,E.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(E,S);let _=e.render.frame;r[E.id]!==_&&(l(E),r[E.id]=_)}function c(E){let b=i.createBuffer(),M=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(E){let b=s[E.id],M=E.uniforms,S=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,y=M.length;_<y;_++){let v=M[_];if(Array.isArray(v))for(let D=0,T=v.length;D<T;D++)u(v[D],_,D,S);else u(v,_,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,b,M,S){if(h(E,b,M,S)===!0){let _=E.__offset,y=E.value;if(Array.isArray(y)){let v=0;for(let D=0;D<y.length;D++){let T=y[D],W=x(T,!0);f(T,E.__data,v),v+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,E.__data)}}function f(E,b,M){typeof E=="number"||typeof E=="boolean"?b[M]=E:E.isMatrix3?(b[M]=E.elements[0],b[M+1]=E.elements[1],b[M+2]=E.elements[2],b[M+3]=0,b[M+4]=E.elements[3],b[M+5]=E.elements[4],b[M+6]=E.elements[5],b[M+7]=0,b[M+8]=E.elements[6],b[M+9]=E.elements[7],b[M+10]=E.elements[8],b[M+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-M),M):E.toArray(b,M)}function h(E,b,M,S){let _=E.value,y=b+"_"+M;if(Array.isArray(_)){S[y]===void 0&&(S[y]=[]);let v=S[y],D=!1;for(let T=0;T<_.length;T++)p(_[T],v,T)===!0&&(D=!0);return D}return p(_,S,y)}function p(E,b,M){if(b[M]===void 0)return typeof E=="number"||typeof E=="boolean"?b[M]=E:ArrayBuffer.isView(E)?b[M]=E.slice():b[M]=E.clone(),!0;{let S=b[M];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return b[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function g(E){let b=E.uniforms,M=0,S=16;for(let y=0,v=b.length;y<v;y++){let D=Array.isArray(b[y])?b[y]:[b[y]];for(let T=0,W=D.length;T<W;T++){let Y=D[T],O=Array.isArray(Y.value)?Y.value:[Y.value],j=Array.isArray(b[y])||Array.isArray(Y.value),N=M;for(let G=0,k=O.length;G<k;G++){let $=O[G],te=x($,j),fe=M%S,be=fe%te.boundary,Pe=fe+be;M+=be,Pe!==0&&S-Pe<te.storage&&(M+=S-Pe),G===0&&(N=M),M+=te.storage}let X=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new X((M-N)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=N}}let _=M%S;return _>0&&(M+=S-_),E.__size=M,E.__cache={},this}function x(E,b){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(E){let b=E.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:d}}var nE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function iE(){return Mi===null&&(Mi=new zr(nE,16,16,es,jn),Mi.name="DFG_LUT",Mi.minFilter=yn,Mi.magFilter=yn,Mi.wrapS=Cn,Mi.wrapT=Cn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Wl=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=p,m=new Set([ol,rl,sl]),d=new Set([wn,Qn,hr,ys,tl,nl]),E=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,_=null,y=[],v=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,W=!1,Y=null,O=null,j=null,N=null;this._outputColorSpace=Qt;let X=0,G=0,k=null,$=-1,te=null,fe=new Ht,be=new Ht,Pe=null,se=new Ve(0),pe=0,Re=t.width,Ue=t.height,Se=1,He=null,nt=null,ze=new Ht(0,0,Re,Ue),Qe=new Ht(0,0,Re,Ue),Ie=!1,F=new Xi,L=new Pa,q=!1,Z=!1,Q=new bt,he=new z,me=new Ht,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function et(){return k===null?Se:1}let K=n;function qt(R,J){return t.getContext(R,J)}let mt,Tt,Ne,Gt,st,lt,B,w,oe,we,Ee,Fe,Be,ge,xe,I,A,C,V,le,ne,ve,Ae;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",ie,!1),K===null){let J="webgl2";if(K=qt(J,R),K===null)throw qt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),at("WebGLRenderer: "+R.message),R}function Ze(){mt=new px(K),mt.init(),ne=new Jy(K,mt),Tt=new ix(K,mt,e,ne),Ne=new Zy(K,mt),Tt.reversedDepthBuffer&&h&&Ne.buffers.depth.setReversed(!0),O=K.createFramebuffer(),j=K.createFramebuffer(),N=K.createFramebuffer(),Gt=new xx(K),st=new Dy,lt=new $y(K,mt,Ne,st,Tt,ne,Gt),B=new fx(T),w=new g0(K),ve=new tx(K,w),oe=new mx(K,w,Gt,ve),we=new Ex(K,oe,w,ve,Gt),C=new yx(K,Tt,lt),xe=new sx(st),Ee=new Hy(T,B,mt,Tt,ve,xe),Fe=new eE(T,st),Be=new Fy,ge=new zy(mt),A=new ex(T,B,Ne,we,g,c),I=new qy(T,we,Tt),Ae=new tE(K,Gt,Tt,Ne),V=new nx(K,mt,Gt),le=new gx(K,mt,Gt),Gt.programs=Ee.programs,T.capabilities=Tt,T.extensions=mt,T.properties=st,T.renderLists=Be,T.shadowMap=I,T.state=Ne,T.info=Gt}x!==wn&&(D=new vx(x,t.width,t.height,a,s,r));let Me=new Bh(T,K);this.xr=Me,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let R=mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(R){R===void 0||R===Se||(Se=R,this.setSize(Re,Ue,!1))},this.getSize=function(R){return R.set(Re,Ue)},this.setSize=function(R,J,de=!0){if(Me.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=R,Ue=J,t.width=Math.floor(R*Se),t.height=Math.floor(J*Se),de===!0&&(t.style.width=R+"px",t.style.height=J+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(Re*Se,Ue*Se).floor()},this.setDrawingBufferSize=function(R,J,de){Re=R,Ue=J,Se=de,t.width=Math.floor(R*de),t.height=Math.floor(J*de),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,J)},this.setEffects=function(R){if(x===wn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let J=0;J<R.length;J++)if(R[J].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(fe)},this.getViewport=function(R){return R.copy(ze)},this.setViewport=function(R,J,de,ae){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,J,de,ae),Ne.viewport(fe.copy(ze).multiplyScalar(et()).round())},this.getScissor=function(R){return R.copy(Qe)},this.setScissor=function(R,J,de,ae){R.isVector4?Qe.set(R.x,R.y,R.z,R.w):Qe.set(R,J,de,ae),Ne.scissor(be.copy(Qe).multiplyScalar(et()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){Ne.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){He=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,de=!0){let ae=0;if(R){let ce=!1;if(k!==null){let Oe=k.texture.format;ce=m.has(Oe)}if(ce){let Oe=k.texture.type,Je=d.has(Oe),Ge=A.getClearColor(),Xe=A.getClearAlpha(),it=Ge.r,ct=Ge.g,vt=Ge.b;Je?(E[0]=it,E[1]=ct,E[2]=vt,E[3]=Xe,K.clearBufferuiv(K.COLOR,0,E)):(b[0]=it,b[1]=ct,b[2]=vt,b[3]=Xe,K.clearBufferiv(K.COLOR,0,b))}else ae|=K.COLOR_BUFFER_BIT}J&&(ae|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ae|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&K.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Y=R},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),D!==null&&D.dispose(),A.dispose(),Be.dispose(),ge.dispose(),lt.dispose(),st.dispose(),B.dispose(),we.dispose(),oe.dispose(),ve.dispose(),Ae.dispose(),Ee.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Zt),Me.removeEventListener("sessionend",zt),ot.stop()};function U(R){R.preventDefault(),Mh("WebGLRenderer: Context Lost."),W=!0}function H(){Mh("WebGLRenderer: Context Restored."),W=!1;let R=Gt.autoReset,J=I.enabled,de=I.autoUpdate,ae=I.needsUpdate,ce=I.type;Ze(),Gt.autoReset=R,I.enabled=J,I.autoUpdate=de,I.needsUpdate=ae,I.type=ce}function ie(R){at("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){let J=R.target;J.removeEventListener("dispose",ee),re(J)}function re(R){qe(R),st.remove(R)}function qe(R){let J=st.get(R).programs;J!==void 0&&(J.forEach(function(de){Ee.releaseProgram(de)}),(R.isShaderMaterial||R.isNodeMaterial)&&Ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,de,ae,ce,Oe){J===null&&(J=De);let Je=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Ge=ac(R,J,de,ae,ce);Ne.setMaterial(ae,Je);let Xe=de.index,it=1;if(ae.wireframe===!0){if(Xe=oe.getWireframeAttribute(de),Xe===void 0)return;it=2}let ct=de.drawRange,vt=de.attributes.position,tt=ct.start*it,Et=(ct.start+ct.count)*it;Oe!==null&&(tt=Math.max(tt,Oe.start*it),Et=Math.min(Et,(Oe.start+Oe.count)*it)),Xe!==null?(tt=Math.max(tt,0),Et=Math.min(Et,Xe.count)):vt!=null&&(tt=Math.max(tt,0),Et=Math.min(Et,vt.count));let $t=Et-tt;if($t<0||$t===1/0)return;ve.setup(ce,ae,Ge,de,Xe);let Ft,Lt=V;if(Xe!==null&&(Ft=w.get(Xe),Lt=le,Lt.setIndex(Ft)),ce.isMesh)ae.wireframe===!0?(Ne.setLineWidth(ae.wireframeLinewidth*et()),Lt.setMode(K.LINES)):Lt.setMode(K.TRIANGLES);else if(ce.isLine){let ln=ae.linewidth;ln===void 0&&(ln=1),Ne.setLineWidth(ln*et()),ce.isLineSegments?Lt.setMode(K.LINES):ce.isLineLoop?Lt.setMode(K.LINE_LOOP):Lt.setMode(K.LINE_STRIP)}else ce.isPoints?Lt.setMode(K.POINTS):ce.isSprite&&Lt.setMode(K.TRIANGLES);if(ce.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let ln=ce._multiDrawStarts,Ke=ce._multiDrawCounts,xn=ce._multiDrawCount,wt=Xe?w.get(Xe).bytesPerElement:1,ss=st.get(ae).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)ss.setValue(K,"_gl_DrawID",cn),Lt.render(ln[cn]/wt,Ke[cn])}else if(ce.isInstancedMesh)Lt.renderInstances(tt,$t,ce.count);else if(de.isInstancedBufferGeometry){let ln=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ke=Math.min(de.instanceCount,ln);Lt.renderInstances(tt,$t,Ke)}else Lt.render(tt,$t)};function kt(R,J,de,ae){Y!==null&&R.isNodeMaterial&&Y.setObject(ae,R),q===!0&&xe.setState(R,de,!1),R.transparent===!0&&R.side===At&&R.forceSinglePass===!1?(R.side=En,R.needsUpdate=!0,si(R,J,ae),R.side=Qi,R.needsUpdate=!0,si(R,J,ae),R.side=At):si(R,J,ae)}this.compile=function(R,J,de=null){de===null&&(de=R),Y!==null&&Y.renderStart(R,J,de),_=ge.get(de),_.init(J),v.push(_),de.traverseVisible(function(ce){ce.isLight&&ce.layers.test(J.layers)&&(_.pushLight(ce),ce.castShadow&&_.pushShadow(ce))}),R!==de&&R.traverseVisible(function(ce){ce.isLight&&ce.layers.test(J.layers)&&(_.pushLight(ce),ce.castShadow&&_.pushShadow(ce))}),_.setupLights(),Y!==null&&Y.updateLights(_.state.lightsArray),Z=this.localClippingEnabled,q=xe.init(this.clippingPlanes,Z),q===!0&&xe.setGlobalState(this.clippingPlanes,J),Y!==null&&I.render(_.state.shadowsArray,de,J);let ae=new Set;return R.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Oe=ce.material;if(Oe)if(Array.isArray(Oe))for(let Je=0;Je<Oe.length;Je++){let Ge=Oe[Je];kt(Ge,de,J,ce),ae.add(Ge)}else kt(Oe,de,J,ce),ae.add(Oe)}),_=v.pop(),Y!==null&&Y.renderEnd(),ae},this.compileAsync=function(R,J,de=null){let ae=this.compile(R,J,de);return new Promise(ce=>{function Oe(){if(ae.forEach(function(Je){let Xe=st.get(Je).currentProgram;(Xe===void 0||Xe.isReady())&&ae.delete(Je)}),ae.size===0){ce(R);return}setTimeout(Oe,10)}mt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Pt=null;function Nt(R){Pt&&Pt(R)}function Zt(){ot.stop()}function zt(){ot.start()}let ot=new ef;ot.setAnimationLoop(Nt),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(R){Pt=R,Me.setAnimationLoop(R),R===null?ot.stop():ot.start()},Me.addEventListener("sessionstart",Zt),Me.addEventListener("sessionend",zt),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Y!==null&&Y.renderStart(R,J);let de=Me.enabled===!0&&Me.isPresenting===!0,ae=D!==null&&(k===null||de)&&D.begin(T,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(J),J=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,J,k),_=ge.get(R,v.length),_.init(J),_.state.textureUnits=lt.getTextureUnits(),v.push(_),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?L.setFromArrayCamera(J):F.setFromProjectionMatrix(Q,zn,J.reversedDepth),Z=this.localClippingEnabled,q=xe.init(this.clippingPlanes,Z),S=Be.get(R,y.length),S.init(),y.push(S),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Je=T.xr.getDepthSensingMesh();Je!==null&&an(Je,J,-1/0,T.sortObjects)}an(R,J,0,T.sortObjects),S.finish(),Y!==null&&Y.updateLights(_.state.lightsArray),T.sortObjects===!0&&S.sort(He,nt),ke=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ke&&A.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),q===!0&&xe.beginShadows();let ce=_.state.shadowsArray;if(I.render(ce,R,J),q===!0&&xe.endShadows(),(ae&&D.hasRenderPass())===!1){let Je=S.opaque,Ge=S.transmissive;if(_.setupLights(),J.isArrayCamera){let Xe=J.cameras;if(Ge.length>0)for(let it=0,ct=Xe.length;it<ct;it++){let vt=Xe[it];ii(Je,Ge,R,vt)}ke&&A.render(R);for(let it=0,ct=Xe.length;it<ct;it++){let vt=Xe[it];ni(S,R,vt,vt.viewport)}}else Ge.length>0&&ii(Je,Ge,R,J),ke&&A.render(R),ni(S,R,J)}k!==null&&G===0&&(lt.updateMultisampleRenderTarget(k),lt.updateRenderTargetMipmap(k)),ae&&D.end(T),R.isScene===!0&&R.onAfterRender(T,R,J),ve.resetDefaultState(),$=-1,te=null,v.pop(),v.length>0?(_=v[v.length-1],lt.setTextureUnits(_.state.textureUnits),q===!0&&xe.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,Y!==null&&Y.renderEnd()};function an(R,J,de,ae){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)de=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Je=J.isArrayCamera?L:F;if(!R.frustumCulled||R.intersectsFrustum(Je)){ae&&me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);let Ge=we.update(R),Xe=R.material;Xe.visible&&S.push(R,Ge,Xe,de,me.z,null,J)}}else if(R.isMesh||R.isLine||R.isPoints){let Je=J.isArrayCamera?L:F;if(!R.frustumCulled||R.intersectsFrustum(Je)){let Ge=we.update(R),Xe=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),me.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),me.copy(Ge.boundingSphere.center)),me.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Xe)){let it=Ge.groups;for(let ct=0,vt=it.length;ct<vt;ct++){let tt=it[ct],Et=Xe[tt.materialIndex];Et&&Et.visible&&S.push(R,Ge,Et,de,me.z,tt,J)}}else Xe.visible&&S.push(R,Ge,Xe,de,me.z,null,J)}}}let Oe=R.children;for(let Je=0,Ge=Oe.length;Je<Ge;Je++)an(Oe[Je],J,de,ae)}function ni(R,J,de,ae){let{opaque:ce,transmissive:Oe,transparent:Je}=R;_.setupLightsView(de),q===!0&&xe.setGlobalState(T.clippingPlanes,de),ae&&Ne.viewport(fe.copy(ae)),ce.length>0&&Un(ce,J,de),Oe.length>0&&Un(Oe,J,de),Je.length>0&&Un(Je,J,de),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function ii(R,J,de,ae){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ae.id]===void 0){let tt=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ae.id]=new In(1,1,{generateMipmaps:!0,type:tt?jn:wn,minFilter:xs,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Oe=_.state.transmissionRenderTarget[ae.id],Je=ae.viewport||fe;Oe.setSize(Je.z*T.transmissionResolutionScale,Je.w*T.transmissionResolutionScale);let Ge=T.getRenderTarget(),Xe=T.getActiveCubeFace(),it=T.getActiveMipmapLevel();T.setRenderTarget(Oe),T.getClearColor(se),pe=T.getClearAlpha(),pe<1&&T.setClearColor(16777215,.5),T.clear(),ke&&A.render(de);let ct=T.toneMapping;T.toneMapping=yi;let vt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),_.setupLightsView(ae),q===!0&&xe.setGlobalState(T.clippingPlanes,ae),Un(R,de,ae),lt.updateMultisampleRenderTarget(Oe),lt.updateRenderTargetMipmap(Oe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Et=0,$t=J.length;Et<$t;Et++){let Ft=J[Et],{object:Lt,geometry:ln,material:Ke,group:xn}=Ft;if(Ke.side===At&&Lt.layers.test(ae.layers)){let wt=Ke.side;Ke.side=En,Ke.needsUpdate=!0,_n(Lt,de,ae,ln,Ke,xn),Ke.side=wt,Ke.needsUpdate=!0,tt=!0}}tt===!0&&(lt.updateMultisampleRenderTarget(Oe),lt.updateRenderTargetMipmap(Oe))}T.setRenderTarget(Ge,Xe,it),T.setClearColor(se,pe),vt!==void 0&&(ae.viewport=vt),T.toneMapping=ct}function Un(R,J,de){let ae=J.isScene===!0?J.overrideMaterial:null;for(let ce=0,Oe=R.length;ce<Oe;ce++){let Je=R[ce],{object:Ge,geometry:Xe,group:it}=Je,ct=Je.material;ct.allowOverride===!0&&ae!==null&&(ct=ae),Ge.layers.test(de.layers)&&_n(Ge,J,de,Xe,ct,it)}}function _n(R,J,de,ae,ce,Oe){Y!==null&&ce.isNodeMaterial&&Y.setObject(R,ce),R.onBeforeRender(T,J,de,ae,ce,Oe),R.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ce.onBeforeRender(T,J,de,ae,R,Oe),ce.transparent===!0&&ce.side===At&&ce.forceSinglePass===!1?(ce.side=En,ce.needsUpdate=!0,T.renderBufferDirect(de,J,ae,ce,R,Oe),ce.side=Qi,ce.needsUpdate=!0,T.renderBufferDirect(de,J,ae,ce,R,Oe),ce.side=At):T.renderBufferDirect(de,J,ae,ce,R,Oe),R.onAfterRender(T,J,de,ae,ce,Oe)}function bn(R){let J=0;for(let de of R)de.texture!==null&&J++;return J}function si(R,J,de){J.isScene!==!0&&(J=De);let ae=st.get(R),ce=_.state.lights,Oe=_.state.shadowsArray,Je=ce.state.version,Ge=Ee.getParameters(R,ce.state,Oe,J,de,_.state.lightProbeGridArray),Xe=Ee.getProgramCacheKey(Ge),it=ae.programs;ae.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?J.environment:null,ae.fog=J.fog;let ct=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ae.envMap=B.get(R.envMap||ae.environment,ct),ae.envMapRotation=ae.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,it===void 0&&(R.addEventListener("dispose",ee),it=new Map,ae.programs=it,ae.programVariants=new Map);let vt=it.get(Xe);if(vt!==void 0){if(ae.currentProgram===vt&&ae.lightsStateVersion===Je)return Co(R,Ge),vt}else Ge.uniforms=Ee.getUniforms(R),Y!==null&&R.isNodeMaterial&&Y.build(R,de,Ge),R.onBeforeCompile(Ge,T),vt=Ee.acquireProgram(Ge,Xe),it.set(Xe,vt),ae.uniforms=Ge.uniforms;let tt=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=xe.uniform),Co(R,Ge),ae.needsLights=Ss(R),ae.lightsStateVersion=Je,ae.needsLights&&(tt.ambientLightColor.value=ce.state.ambient,tt.sunLights.value=ce.state.sun,tt.sunLightShadows.value=ce.state.sunShadow,tt.directionalLights.value=ce.state.directional,tt.directionalLightShadows.value=ce.state.directionalShadow,tt.spotLights.value=ce.state.spot,tt.spotLightShadows.value=ce.state.spotShadow,tt.rectAreaLights.value=ce.state.rectArea,tt.ltc_1.value=ce.state.rectAreaLTC1,tt.ltc_2.value=ce.state.rectAreaLTC2,tt.pointLights.value=ce.state.point,tt.pointLightShadows.value=ce.state.pointShadow,tt.hemisphereLights.value=ce.state.hemi,tt.sunShadowMatrix.value=ce.state.sunShadowMatrix,tt.sunShadowCascade.value=ce.state.sunShadowCascade,tt.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,tt.spotLightMatrix.value=ce.state.spotLightMatrix,tt.spotLightMap.value=ce.state.spotLightMap,tt.pointShadowMatrix.value=ce.state.pointShadowMatrix),ae.numLightProbeGrids=bn(_.state.lightProbeGridArray),ae.currentProgram=vt,ae.uniformsList=null,vt}function On(R,J,de,ae,ce){let Oe=st.get(R),Je=Oe.currentProgram.id+","+ae+","+ce,Ge=Oe.programVariants.get(Je);return Ge===void 0?(Ge=si(R,J,de),Oe.programVariants.set(Je,Ge)):(Oe.currentProgram=Ge,Oe.uniformsList=null,Oe.outputColorSpace=ae,Oe.toneMapping=ce),Ge}function bs(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=dr.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Co(R,J){let de=st.get(R);de.outputColorSpace=J.outputColorSpace,de.batching=J.batching,de.batchingColor=J.batchingColor,de.instancing=J.instancing,de.instancingColor=J.instancingColor,de.instancingMorph=J.instancingMorph,de.skinning=J.skinning,de.morphTargets=J.morphTargets,de.morphNormals=J.morphNormals,de.morphColors=J.morphColors,de.morphTargetsCount=J.morphTargetsCount,de.numClippingPlanes=J.numClippingPlanes,de.numIntersection=J.numClipIntersection,de.vertexAlphas=J.vertexAlphas,de.vertexTangents=J.vertexTangents,de.toneMapping=J.toneMapping}function ac(R,J,de,ae,ce){J.isScene!==!0&&(J=De),lt.resetTextureUnits();let Oe=J.fog,Je=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?J.environment:null,Ge=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:_t.workingColorSpace,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,it=B.get(ae.envMap||Je,Xe),ct=ae.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,vt=!!de.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),tt=!!de.morphAttributes.position,Et=!!de.morphAttributes.normal,$t=!!de.morphAttributes.color,Ft=yi;ae.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ft=T.toneMapping);let Lt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,ln=Lt!==void 0?Lt.length:0,Ke=st.get(ae),xn=_.state.lights;if(q===!0&&(Z===!0||R!==te)){let Ut=R===te&&ae.id===$;xe.setState(ae,R,Ut)}let wt=!1,ss=!1;ae.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==xn.state.version||ce.isBatchedMesh&&Ke.batching===!1||!ce.isBatchedMesh&&Ke.batching===!0||ce.isBatchedMesh&&Ke.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ke.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ke.instancing===!1||!ce.isInstancedMesh&&Ke.instancing===!0||ce.isSkinnedMesh&&Ke.skinning===!1||!ce.isSkinnedMesh&&Ke.skinning===!0||ce.isInstancedMesh&&Ke.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ke.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ke.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ke.instancingMorph===!1&&ce.morphTexture!==null||Ke.envMap!==it||ae.fog===!0&&Ke.fog!==Oe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==xe.numPlanes||Ke.numIntersection!==xe.numIntersection)||Ke.vertexAlphas!==ct||Ke.vertexTangents!==vt||Ke.morphTargets!==tt||Ke.morphNormals!==Et||Ke.morphColors!==$t||Ke.morphTargetsCount!==ln||Ke.numLightProbeGrids!==bn(_.state.lightProbeGridArray)?wt=!0:(Ke.outputColorSpace!==Ge||Ke.toneMapping!==Ft)&&(ss=!0):(wt=!0,Ke.__version=ae.version);let cn=Ke.currentProgram;(wt===!0||ss===!0)&&(cn=ss===!0?On(ae,J,ce,Ge,Ft):si(ae,J,ce),Y&&ae.isNodeMaterial&&Y.onUpdateProgram(ae,cn,Ke));let Po=!1,Oi=!1,rs=!1,St=cn.getUniforms(),on=Ke.uniforms;if(Ne.useProgram(cn.program)&&(Po=!0,Oi=!0,rs=!0),ae.id!==$&&($=ae.id,Oi=!0),Po||te!==R){Ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(K,"projectionMatrix",R.projectionMatrix),St.setValue(K,"viewMatrix",R.matrixWorldInverse);let nn=St.map.cameraPosition;nn!==void 0&&nn.setValue(K,he.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&St.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&St.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),te!==R&&(te=R,Oi=!0,rs=!0)}if(Ke.needsLights&&(xn.state.sunShadowMap.length>0&&St.setValue(K,"sunShadowMap",xn.state.sunShadowMap,lt),xn.state.directionalShadowMap.length>0&&St.setValue(K,"directionalShadowMap",xn.state.directionalShadowMap,lt),xn.state.spotShadowMap.length>0&&St.setValue(K,"spotShadowMap",xn.state.spotShadowMap,lt),xn.state.pointShadowMap.length>0&&St.setValue(K,"pointShadowMap",xn.state.pointShadowMap,lt)),ce.isSkinnedMesh){St.setOptional(K,ce,"bindMatrix"),St.setOptional(K,ce,"bindMatrixInverse");let Ut=ce.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),St.setValue(K,"boneTexture",Ut.boneTexture,lt))}ce.isBatchedMesh&&(St.setOptional(K,ce,"batchingTexture"),St.setValue(K,"batchingTexture",ce._matricesTexture,lt),St.setOptional(K,ce,"batchingIdTexture"),St.setValue(K,"batchingIdTexture",ce._indirectTexture,lt),St.setOptional(K,ce,"batchingColorTexture"),ce._colorsTexture!==null&&St.setValue(K,"batchingColorTexture",ce._colorsTexture,lt));let Yn=de.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&C.update(ce,de,cn),(Oi||Ke.receiveShadow!==ce.receiveShadow)&&(Ke.receiveShadow=ce.receiveShadow,St.setValue(K,"receiveShadow",ce.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&J.environment!==null&&(on.envMapIntensity.value=J.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=iE()),Oi){if(St.setValue(K,"toneMappingExposure",T.toneMappingExposure),Ke.needsLights&&lc(on,rs),Oe&&ae.fog===!0&&Fe.refreshFogUniforms(on,Oe),Fe.refreshMaterialUniforms(on,ae,Se,Ue,_.state.transmissionRenderTarget[R.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Ut=M,nn=0;for(let ri of _.state.lightProbeGridArray)ri.texture!==null&&(Ut.textures[nn]=ri.texture,Ut.min[nn]=ri.boundingBox.min,Ut.max[nn]=ri.boundingBox.max,Ut.resolution[nn]=ri.resolution,Ut.intensity[nn]=ri.intensity,nn++);for(let ri in Ut)Ut[ri].length=nn;on.probesSH.value=Ut.textures,on.probesMin.value=Ut.min,on.probesMax.value=Ut.max,on.probesResolution.value=Ut.resolution,on.probesIntensity.value=Ut.intensity}dr.upload(K,bs(Ke),on,lt)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(dr.upload(K,bs(Ke),on,lt),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&St.setValue(K,"center",ce.center),St.setValue(K,"modelViewMatrix",ce.modelViewMatrix),St.setValue(K,"normalMatrix",ce.normalMatrix),St.setValue(K,"modelMatrix",ce.matrixWorld),ae.uniformsGroups!==void 0){let Ut=ae.uniformsGroups;for(let nn=0,ri=Ut.length;nn<ri;nn++){let Zh=Ut[nn];Ae.update(Zh,cn),Ae.bind(Zh,cn)}}return cn}function lc(R,J){R.ambientLightColor.needsUpdate=J,R.sunLights.needsUpdate=J,R.sunLightShadows.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function Ss(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,J,de){let ae=st.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),st.get(R.texture).__webglTexture=J,st.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:de,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){let de=st.get(R);de.__webglFramebuffer=J,de.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,de=0){k=R,X=J,G=de;let ae=null,ce=!1,Oe=!1;if(R){let Ge=st.get(R);if(Ge.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(K.FRAMEBUFFER,Ge.__webglFramebuffer),fe.copy(R.viewport),be.copy(R.scissor),Pe=R.scissorTest,Ne.viewport(fe),Ne.scissor(be),Ne.setScissorTest(Pe),$=-1;return}else if(Ge.__webglFramebuffer===void 0)lt.setupRenderTarget(R);else if(Ge.__hasExternalTextures)lt.rebindTextures(R,st.get(R.texture).__webglTexture,st.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ct=R.depthTexture;if(Ge.__boundDepthTexture!==ct){if(ct!==null&&st.has(ct)&&(R.width!==ct.image.width||R.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Oe=!0);let it=st.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[J])?ae=it[J][de]:ae=it[J],ce=!0):R.samples>0&&lt.useMultisampledRTT(R)===!1?ae=st.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?ae=it[de]:ae=it,fe.copy(R.viewport),be.copy(R.scissor),Pe=R.scissorTest}else fe.copy(ze).multiplyScalar(Se).round(),be.copy(Qe).multiplyScalar(Se).round(),Pe=Ie;if(de!==0&&(ae=O),Ne.bindFramebuffer(K.FRAMEBUFFER,ae)&&Ne.drawBuffers(R,ae),Ne.viewport(fe),Ne.scissor(be),Ne.setScissorTest(Pe),ce){let Ge=st.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ge.__webglTexture,de)}else if(Oe){let Ge=J;for(let Xe=0;Xe<R.textures.length;Xe++){let it=st.get(R.textures[Xe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Xe,it.__webglTexture,de,Ge)}}else if(R!==null&&de!==0){let Ge=st.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ge.__webglTexture,de)}$=-1};function _r(R){let J=st.get(R);return(J.__readFormat!==R.format||J.__readType!==R.type)&&(J.__readFormat=R.format,J.__readType=R.type,J.__formatReadable=Tt.textureFormatReadable(R.format),J.__typeReadable=Tt.textureTypeReadable(R.type)),J}this.readRenderTargetPixels=function(R,J,de,ae,ce,Oe,Je,Ge=0){if(!(R&&R.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Xe=Xe[Je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let it=Ne.getBoundFramebuffer(K.READ_FRAMEBUFFER);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,Xe);try{let ct=R.textures[Ge],vt=ct.format,tt=ct.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ge);let Et=_r(ct);if(Et.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-ae&&de>=0&&de<=R.height-ce&&K.readPixels(J,de,ae,ce,ne.convert(vt),ne.convert(tt),Oe)}finally{Ne.bindFramebuffer(K.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(R,J,de,ae,ce,Oe,Je,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Xe=Xe[Je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(J>=0&&J<=R.width-ae&&de>=0&&de<=R.height-ce){let it=Ne.getBoundFramebuffer(K.READ_FRAMEBUFFER);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,Xe);let ct=R.textures[Ge],vt=ct.format,tt=ct.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ge);let Et=_r(ct);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,$t),K.bufferData(K.PIXEL_PACK_BUFFER,Oe.byteLength,K.STREAM_READ),K.readPixels(J,de,ae,ce,ne.convert(vt),ne.convert(tt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Ne.bindFramebuffer(K.READ_FRAMEBUFFER,it);let Ft=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await bd(K,Ft,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,$t),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Oe),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer($t),K.deleteSync(Ft),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,de=0){let ae=Math.pow(2,-de),ce=Math.floor(R.image.width*ae),Oe=Math.floor(R.image.height*ae),Je=J!==null?J.x:0,Ge=J!==null?J.y:0;lt.setTexture2D(R,0),Ne.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,de,0,0,Je,Ge,ce,Oe),Ne.unbindTexture()},this.copyTextureToTexture=function(R,J,de=null,ae=null,ce=0,Oe=0){let Je,Ge,Xe,it,ct,vt,tt,Et,$t,Ft=R.isCompressedTexture?R.mipmaps[Oe]:R.image;if(de!==null)Je=de.max.x-de.min.x,Ge=de.max.y-de.min.y,Xe=de.isBox3?de.max.z-de.min.z:1,it=de.min.x,ct=de.min.y,vt=de.isBox3?de.min.z:0;else{let St=Math.pow(2,-ce);Je=Math.floor(R.width*St),Ge=Math.floor(R.height*St),R.isDataArrayTexture?Xe=Ft.depth:R.isData3DTexture?Xe=Math.floor(Ft.depth*St):Xe=1,it=0,ct=0,vt=0}ae!==null?(tt=ae.x,Et=ae.y,$t=ae.z):(tt=0,Et=0,$t=0);let Lt=ne.convert(J.format),ln=ne.convert(J.type),Ke;J.isData3DTexture?(lt.setTexture3D(J,0),Ke=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(lt.setTexture2DArray(J,0),Ke=K.TEXTURE_2D_ARRAY):(lt.setTexture2D(J,0),Ke=K.TEXTURE_2D),Ne.activeTexture(K.TEXTURE0),Ne.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),Ne.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Ne.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);let xn=Ne.getParameter(K.UNPACK_ROW_LENGTH),wt=Ne.getParameter(K.UNPACK_IMAGE_HEIGHT),ss=Ne.getParameter(K.UNPACK_SKIP_PIXELS),cn=Ne.getParameter(K.UNPACK_SKIP_ROWS),Po=Ne.getParameter(K.UNPACK_SKIP_IMAGES);Ne.pixelStorei(K.UNPACK_ROW_LENGTH,Ft.width),Ne.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ft.height),Ne.pixelStorei(K.UNPACK_SKIP_PIXELS,it),Ne.pixelStorei(K.UNPACK_SKIP_ROWS,ct),Ne.pixelStorei(K.UNPACK_SKIP_IMAGES,vt);let Oi=R.isDataArrayTexture||R.isData3DTexture,rs=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){let St=st.get(R),on=st.get(J),Yn=st.get(St.__renderTarget),Ut=st.get(on.__renderTarget);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let nn=0;nn<Xe;nn++)Oi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,st.get(R).__webglTexture,ce,vt+nn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,st.get(J).__webglTexture,Oe,$t+nn)),K.blitFramebuffer(it,ct,it+Je,ct+Ge,tt,Et,tt+Je,Et+Ge,K.DEPTH_BUFFER_BIT,K.NEAREST);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ce!==0||R.isRenderTargetTexture||st.has(R)){let St=st.get(R),on=st.get(J);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,j),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,N);for(let Yn=0;Yn<Xe;Yn++)Oi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,St.__webglTexture,ce,vt+Yn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,St.__webglTexture,ce),rs?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,on.__webglTexture,Oe,$t+Yn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,on.__webglTexture,Oe),ce!==0?K.blitFramebuffer(it,ct,it+Je,ct+Ge,tt,Et,tt+Je,Et+Ge,K.COLOR_BUFFER_BIT,K.NEAREST):rs?K.copyTexSubImage3D(Ke,Oe,tt,Et,$t+Yn,it,ct,Je,Ge):K.copyTexSubImage2D(Ke,Oe,tt,Et,it,ct,Je,Ge);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else rs?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(Ke,Oe,tt,Et,$t,Je,Ge,Xe,Lt,ln,Ft.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(Ke,Oe,tt,Et,$t,Ft.width,Ft.height,Xe,Lt,Ft.data):K.texSubImage3D(Ke,Oe,tt,Et,$t,Je,Ge,Xe,Lt,ln,Ft):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Oe,tt,Et,Je,Ge,Lt,ln,Ft.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Oe,tt,Et,Ft.width,Ft.height,Lt,Ft.data):K.texSubImage2D(K.TEXTURE_2D,Oe,tt,Et,Je,Ge,Lt,ln,Ft);Ne.pixelStorei(K.UNPACK_ROW_LENGTH,xn),Ne.pixelStorei(K.UNPACK_IMAGE_HEIGHT,wt),Ne.pixelStorei(K.UNPACK_SKIP_PIXELS,ss),Ne.pixelStorei(K.UNPACK_SKIP_ROWS,cn),Ne.pixelStorei(K.UNPACK_SKIP_IMAGES,Po),Oe===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&K.generateMipmap(Ke),Ne.unbindTexture()},this.initRenderTarget=function(R){st.get(R).__webglFramebuffer===void 0&&lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?lt.setTextureCube(R,0):R.isData3DTexture?lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?lt.setTexture2DArray(R,0):lt.setTexture2D(R,0),Ne.unbindTexture()},this.resetState=function(){X=0,G=0,k=null,Ne.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function Xn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Bt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=df(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][h]);let g=df(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function df(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Mn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new jt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){let x=u.getComponent(h,g);a.setComponent(h+f,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var sE=new Float64Array(1),ib=new Int32Array(sE.buffer);var _f=.05,gr=i=>(i-420*.5)*_f,xr=i=>(i-2500*.5)*_f,vn={x:197,y:2112},bf=30,Oh=1.45,Sf=8,Ms=[{name:"HADES",x:197,y:2300},{name:"POSEIDON",x:197,y:2185},{name:"HOT GATES",x:197,y:1690},{name:"APOLLO",x:197,y:1372},{name:"ARTEMIS",x:197,y:1190},{name:"HERCULES",x:197,y:872},{name:"TROY",x:197,y:700},{name:"ITHACA",x:262,y:652},{name:"OLYMPUS",x:150,y:196}],ql={x:80,y:716},Zl={x:322,y:712},ff={x:300,y:500},pf={x:62,y:1198};function yr(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Hi(s);return o.colorSpace=Qt,n&&(o.wrapS=Pn,o.wrapT=Pn),o}function Tf(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}var mf=new z,gf=new Sn,xf=new Ln,yf=new z,Ef=new bt;function _e(i,e,t,n,s=0,r=0,o=0,a=1,c=1,l=1){let u=i.index?i.toNonIndexed():i;return mf.set(e,t,n),xf.set(s,r,o),gf.setFromEuler(xf),yf.set(a,c,l),Ef.compose(mf,gf,yf),u.applyMatrix4(Ef),u}function Mf(i,e,t=9){return yr(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let o=Tf(7);for(let a=0;a<160;a++)n.fillStyle=`rgba(60,35,15,${.05+o()*.12})`,n.fillRect(o()*s,o()*r,6+o()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let a=1;a<t;a++){let c=r/t*a;n.beginPath(),n.moveTo(0,c),n.lineTo(s,c+(o()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let a=1;a<t;a++)for(let c=0;c<4;c++)n.beginPath(),n.arc(12+c*34,r/t*a+r/t/2,1.6,0,Math.PI*2),n.fill()})}function vf(){return yr(128,128,(i,e,t)=>{i.fillStyle="#b9ad95",i.fillRect(0,0,e,t);let n=Tf(11),s=6,r=t/s;for(let o=0;o<s;o++){let a=o%2*16;for(let c=-1;c<5;c++){let l=c*32+a,u=.82+n()*.3;i.fillStyle=`rgb(${Math.floor(185*u)},${Math.floor(173*u)},${Math.floor(149*u)})`,i.fillRect(l+1.5,o*r+1.5,29,r-3)}}})}function rE(){return yr(128,128,(i,e,t)=>{i.fillStyle="#f3ecdc",i.fillRect(0,0,e,t),i.fillStyle="#a8202a";for(let n=0;n<4;n++)i.fillRect(0,10+n*32,e,13);i.strokeStyle="rgba(90,70,40,0.35)",i.lineWidth=1;for(let n=0;n<8;n++)i.beginPath(),i.moveTo(n*16,0),i.lineTo(n*16,t),i.stroke()},!1)}function oE(){return yr(64,64,(i,e,t)=>{i.fillStyle="#1f7a45",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=s*8+n%2*4,o=n*8;i.fillStyle=(s+n)%3===0?"#123d24":"#2f9a58",i.beginPath(),i.arc(r+4,o+4,3.4,0,Math.PI),i.fill()}})}function aE(){return yr(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function lE(){return yr(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}var $l=class{scene;mats={};glowTex;foamTex;horseRoot=new $e;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new $e;shipBob=new $e;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=aE(),this.foamTex=lE();let t=Mf("#8a5a2e","rgba(45,25,10,0.7)"),n=Mf("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new ue({map:t,color:16777215,roughness:.78}),woodDark:new ue({map:n,roughness:.82}),woodLight:new ue({map:t,color:14268810,roughness:.72}),stone:new ue({map:vf(),roughness:.9}),stoneDark:new ue({map:vf(),color:10129534,roughness:.92}),marble:new ue({color:15657178,roughness:.42}),bronze:new ue({color:12158268,roughness:.32,metalness:.9}),gold:new ue({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new ue({color:13209962,roughness:.7}),skinDark:new ue({color:11565650,roughness:.7}),crimson:new ue({color:10688027,roughness:.8,side:At}),darkCloak:new ue({color:2301994,roughness:.85,side:At}),black:new ue({color:1315350,roughness:.6}),iron:new ue({color:7170662,roughness:.45,metalness:.7}),lion:new ue({color:14065738,roughness:.85}),lionDark:new ue({color:10119718,roughness:.9}),olive:new ue({color:8018482,roughness:.8}),leaf:new ue({color:6257978,roughness:.9,flatShading:!0}),cypress:new ue({color:3101235,roughness:.9,flatShading:!0}),terra:new ue({color:11883823,roughness:.8}),rock:new ue({color:11049080,roughness:.95,flatShading:!0}),sea:new ue({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new ue({map:rE(),roughness:.9,side:At}),hydra:new ue({map:oE(),color:16777215,roughness:.55}),hydraBelly:new ue({color:1711386,roughness:.6}),hydraEye:new ue({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new ue({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,s,r,o){let a=new P(e,t);return a.position.set(n,s,r),o.add(a),a}merged(e,t,n){let s=Xn(e,!1),r=new P(s,t);return n.add(r),r}warrior(e,t){let n=this.mats,s=new $e,r=[];r.push(_e(new ye(.035,.03,.34,5),-.06,.17,0)),r.push(_e(new ye(.035,.03,.34,5),.06,.17,0)),r.push(_e(new ye(.1,.085,.3,7),0,.5,0)),r.push(_e(new Te(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(_e(new ye(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,s);let o=[];o.push(_e(new ye(.1,.13,.12,7),0,.33,0)),o.push(_e(new Dt(.24,.55),0,.42,-.1,.1,0,0)),this.merged(o,t.cloak,s);let a=[];a.push(_e(new Te(.07,7,5),0,.76,.005)),this.merged(a,n.skin,s);let c=[];c.push(_e(new Te(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),c.push(_e(new ye(.08,.076,.1,8,1,!0),0,.745,.004)),c.push(_e(new Le(.018,.07,.02),0,.745,.075)),this.merged(c,t.armor,s);let l=[];l.push(_e(new Le(.03,.09,.2),0,.9,-.01)),l.push(_e(new Le(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(l,t.crest,s),t.crest2&&this.merged([_e(new Le(.034,.025,.2),0,.95,-.01)],t.crest2,s);let u=new $e;return u.position.set(.13,.63,0),this.merged([_e(new ye(.028,.026,.26,5),0,-.12,0),_e(new Te(.032,6,4),0,-.26,0)],n.skin,u),s.add(u),s.scale.setScalar(t.scale??1),e.add(s),{g:s,arm:u}}shield(e,t,n,s,r,o){let a=this.mesh(new ye(n,n,.025,14),t,s,r,o,e);a.rotation.x=Math.PI/2;let c=this.mesh(new Te(n*.22,6,4),this.mats.gold,s,r,o+.02,e);return c.scale.z=.6,a}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(gr(ql.x),0,xr(ql.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],s=[];n.push(_e(new Le(1.9,.1,.78),-.05,.3,0));for(let[f,h]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){s.push(_e(new ye(.2,.2,.06,12),f,.2,h,Math.PI/2,0,0)),s.push(_e(new ye(.045,.045,.09,6),f,.2,h,Math.PI/2,0,0));for(let p=0;p<3;p++)s.push(_e(new Le(.36,.025,.065),f,.2,h,0,0,p*Math.PI/3))}s.push(_e(new ye(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(_e(new ye(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(_e(new Te(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(_e(new Te(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[f,h]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(_e(new Le(.13,.62,.12),f,.64,h)),s.push(_e(new Le(.16,.06,.15),f,.37,h));n.push(_e(new Le(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(_e(new Le(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(_e(new Le(.2,.22,.24),1.2,1.8,0)),n.push(_e(new ut(.05,.18,4),.8,2.06,.08)),n.push(_e(new ut(.05,.18,4),.8,2.06,-.08)),s.push(_e(new Le(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(s,e.woodDark,t);let r=[];for(let f=0;f<6;f++)r.push(_e(new Le(.07,.16,.1),.5+f*.065,1.32+f*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let o=[];o.push(_e(new Te(.03,6,4),1.02,1.9,.135)),o.push(_e(new Te(.03,6,4),1.02,1.9,-.135)),o.push(_e(new dt(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),o.push(_e(new dt(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(o,e.bronze,t);let a=new $e;a.position.set(-.1,.74,.12);for(let f=0;f<3;f++){let h=this.warrior(a,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});h.g.position.set(-.26+f*.26,0,0),this.merged([_e(new ye(.012,.012,1,4),.1,.45,.06,.25,0,0),_e(new ut(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,h.g)}let c=this.mesh(new Le(.86,.5,.04),e.black,-.1,1,.2,t);t.add(a),a.visible=!1,this.horseSoldiers=a;let l=new $e;l.position.set(-.1,1.24,.285);let u=this.mesh(new Le(.86,.46,.035),e.woodLight,0,-.23,0,l);this.mesh(new Le(.8,.03,.04),e.iron,0,-.23,.005,l),t.add(l),this.horseDoor=l}buildTroyDuel(){let e=this.mats,t=new $e;t.name="v12-troy",t.position.set(gr(Zl.x),0,xr(Zl.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],s=.42;n.push(_e(new Le(.34,1.05,4.6),s,.52,0));for(let h=0;h<9;h++){let p=-2.1+h*.52;Math.abs(p)<.3||n.push(_e(new Le(.36,.22,.26),s,1.15,p))}n.push(_e(new Le(.5,1.55,.5),s-.02,.78,-.62)),n.push(_e(new Le(.5,1.55,.5),s-.02,.78,.62));for(let h of[-.62,.62])for(let p of[-.16,.16])n.push(_e(new Le(.52,.18,.14),s-.02,1.64,h+p));this.merged(n,e.stone,t),this.mesh(new Le(.06,.95,.7),e.black,s-.18,.47,0,t);let r=[];r.push(_e(new Le(.05,.72,.3),s-.2,.36,-.17)),r.push(_e(new Le(.05,.72,.3),s-.2,.36,.17)),this.merged(r,e.woodDark,t);let o=[];for(let h of[.2,.52])o.push(_e(new Le(.055,.04,.66),s-.2,h,0));this.merged(o,e.bronze,t);let a=this.mesh(new dt(.35,.06,5,10,Math.PI),e.stoneDark,s-.19,.72,0,t);a.rotation.y=Math.PI/2;let c=this.mesh(new Tn(1.25,16),e.stoneDark,-.55,.012,0,t);c.rotation.x=-Math.PI/2,c.scale.set(.8,1.2,1);let l=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});l.g.position.set(-.5,0,-.62),l.g.rotation.y=0,this.shield(l.g,e.gold,.24,-.17,.5,.12),this.merged([_e(new ye(.014,.014,1.5,4),0,-.1,0,.35,0,0),_e(new ut(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,l.arm),this.achilles=l.g,this.achArm=l.arm;let u=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});u.g.position.set(-.5,0,.62),u.g.rotation.y=Math.PI,this.shield(u.g,e.bronze,.24,-.17,.5,.12);let f=[];f.push(_e(new Le(.035,.5,.012),0,-.5,.02,0,0,0)),f.push(_e(new Le(.035,.22,.012),.03,-.82,.02,0,0,-.45)),f.push(_e(new Le(.12,.025,.03),0,-.27,.02)),this.merged(f,e.iron,u.arm),this.hector=u.g,this.hecArm=u.arm;for(let h=0;h<7;h++){let p=new Mt({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:It}),g=new P(new Dt(.16,.16),p);g.position.set(-.5,.75,0),g.visible=!1,t.add(g),this.duelSparks.push(g),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new $e;t.name="v12-ithaca",t.position.set(gr(ff.x),0,xr(ff.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new Tn(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let s=[];s.push(_e(new ye(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),s.push(_e(new Hn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),s.push(_e(new Hn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),s.push(_e(new ye(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(s,e.rock,t);let r=0,o=-.12,a=[];a.push(_e(new Le(.86,.08,.6),r,.57,o)),a.push(_e(new Le(.76,.06,.52),r,.64,o));for(let m=0;m<4;m++)a.push(_e(new ye(.04,.045,.5,7),r-.3+m*.2,.92,o+.2));for(let m=0;m<4;m++)a.push(_e(new ye(.04,.045,.5,7),r-.3+m*.2,.92,o-.2));a.push(_e(new Le(.84,.08,.58),r,1.21,o)),a.push(_e(new Le(.5,.46,.36),r,.9,o-.02)),this.merged(a,e.marble,t);let c=[];c.push(_e(new ye(0,.5,.26,4,1),r,1.38,o,0,Math.PI/4,0,1.25,1,.9)),this.merged(c,e.terra,t),this.mesh(new Le(.12,.26,.02),e.woodDark,r,.8,o+.17,t);let l=[],u=[],f=[],h=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[m,d]of h)l.push(_e(new ye(.025,.035,.26,5),m,.62,d)),u.push(_e(new ps(.15,0),m,.82,d,0,0,0,1.1,.8,1));for(let[m,d]of[[.46,-.4],[.3,.55]])f.push(_e(new ut(.09,.62,6),m,.8,d));this.merged(l,e.olive,t),this.merged(u,e.leaf,t),this.merged(f,e.cypress,t);let p=-.12,g=.52;this.merged([_e(new ye(.05,.08,.36,6),p,.66,g),_e(new ye(.13,.07,.1,8),p,.88,g)],e.bronze,t),this.beaconMat=new ue({color:16757051,emissive:16742928,emissiveIntensity:2.4});let x=this.mesh(new ut(.09,.28,6),this.beaconMat,p,1.05,g,t);this.beaconGlowMat=new Mt({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:It}),this.mesh(new Dt(.7,.7),this.beaconGlowMat,p,1.06,g+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(gr(vn.x),0,xr(vn.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let s=[];s.push(_e(new Te(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),s.push(_e(new Le(1.7,.16,.62),0,.3,0)),s.push(_e(new Le(.12,.7,.1),-1.12,.55,0,0,0,.55)),s.push(_e(new Le(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(s,e.wood,n);let r=[];r.push(_e(new Le(1.62,.03,.56),0,.39,0)),r.push(_e(new Le(1.9,.04,.05),-.02,.4,.34)),r.push(_e(new Le(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let o=[];o.push(_e(new ut(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),o.push(_e(new Te(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(o,e.bronze,n),this.mesh(new Te(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new Te(.025,5,4),e.black,1.02,.33,.315,n),this.merged([_e(new ye(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([_e(new ye(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new Dt(1.15,.95,6,1),e.sail,0,1.22,.03,n);let c=new $e;c.position.set(0,.4,-.1),n.add(c);let l=this.warrior(c,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});l.g.rotation.y=Math.PI,this.merged([_e(new dt(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),_e(new dt(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,c);let u=Xn([_e(new ye(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),_e(new Le(.07,.012,.18),0,0,.66)],!1);for(let f of[1,-1])for(let h=0;h<4;h++){let p=new $e;p.position.set(-.6+h*.38,.38,f*.33);let g=new P(u,e.woodLight);g.rotation.y=f>0?0:Math.PI,g.rotation.x=f>0?.55:-.55,p.add(g),n.add(p),this.oars.push(p)}for(let f=0;f<3;f++){let h=new Mt({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new P(new Dt(.5+f*.2,.5+f*.2),h);p.rotation.x=-Math.PI/2,p.position.set(-1.35-f*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(h)}this.deckGlowMat=new Mt({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:It}),this.deckGlow=this.mesh(new Dt(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new $e;t.name="v12-hercules",t.position.set(gr(pf.x),0,xr(pf.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new Tn(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let s=new $e;s.position.set(-.05,0,-.55),s.scale.setScalar(1.15),t.add(s);let r=[];r.push(_e(new ye(.055,.045,.42,6),-.08,.21,0)),r.push(_e(new ye(.055,.045,.42,6),.08,.21,.02)),r.push(_e(new ye(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(_e(new Te(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(_e(new Te(.06,6,4),-.17,.78,0)),r.push(_e(new Te(.06,6,4),.17,.78,0)),r.push(_e(new ye(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,s),this.merged([_e(new ye(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,s),this.merged([_e(new Te(.085,7,5),0,.92,.01),_e(new Te(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,s);let o=[];o.push(_e(new Te(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),o.push(_e(new Te(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),o.push(_e(new Te(.025,5,4),-.07,1.06,.02)),o.push(_e(new Te(.025,5,4),.07,1.06,.02)),this.merged(o,e.lion,s);let a=[];for(let h=0;h<9;h++){let p=h/9*Math.PI*2;a.push(_e(new ut(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}a.push(_e(new Dt(.34,.62),0,.5,-.13,.08,0,0)),a.push(_e(new Te(.05,5,4),-.1,.2,-.15)),this.merged(a,e.lionDark,s),this.merged([_e(new ye(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),_e(new ye(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,s);let c=new $e;c.position.set(.19,.78,0),this.merged([_e(new ye(.045,.038,.32,6),0,-.15,0),_e(new Te(.045,6,4),0,-.32,0)],e.skinDark,c);let l=[];l.push(_e(new ye(.03,.045,.4,6),0,-.5,.02)),l.push(_e(new ye(.085,.05,.42,7),0,-.88,.02));for(let h=0;h<4;h++)l.push(_e(new Te(.025,4,3),Math.cos(h*1.7)*.08,-.8-h*.06,Math.sin(h*1.7)*.08+.02));this.merged(l,e.olive,c),c.rotation.x=-2.2,s.add(c),this.hercArm=c;let u=new $e;u.position.set(.08,0,.75),t.add(u);let f=[];f.push(_e(new dt(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),f.push(_e(new dt(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),f.push(_e(new Te(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(f,e.hydra,u);for(let h=0;h<5;h++){let p=new $e,g=-.9+h/4*1.8;p.position.set(Math.sin(g)*.16,.42,-Math.cos(g)*.12),p.rotation.y=g;let x=[];x.push(_e(new ye(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),x.push(_e(new Te(.05,6,4),0,.6,-.14)),p.add(new P(Xn(x,!1),e.hydra));let m=new $e;m.position.set(0,.62,-.16);let d=[];d.push(_e(new Te(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),d.push(_e(new ut(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),m.add(new P(Xn(d,!1),e.hydra));let E=new $e;E.position.set(0,-.03,-.02),E.add(new P(_e(new ut(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),m.add(E);let b=[];b.push(_e(new Te(.018,5,4),-.045,.035,-.04)),b.push(_e(new Te(.018,5,4),.045,.035,-.04)),m.add(new P(Xn(b,!1),e.hydraEye)),p.add(m),u.add(p),this.hydraNecks.push(p),this.hydraJaws.push(E)}}update(e,t){let n=e.time,s=1e9,r=1e9;for(let o=0;o<e.balls.length;o++){let a=e.balls[o];if(!(a.dead||a.shooter)){s=a.x,r=a.y;break}}{let o=s-ql.x,a=r-ql.y,c=o*o+a*a<12100,l=n%7/7,u=l>.55&&l<.85?1:0,f=c?1:u;this.horseDoorOpen+=(f-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let o=s-Zl.x,a=r-Zl.y,c=o*o+a*a<14400,u=n*(c?1.7:1)*1.6,f=Math.sin(u),h=Math.max(0,Math.sin(u*2+.6));if(this.achilles.position.z=-.62+Math.max(0,f)*.22,this.hector.position.z=.62-Math.max(0,-f)*.22,this.achilles.rotation.x=Math.max(0,f)*.18,this.hector.rotation.x=Math.max(0,-f)*.18,this.achArm.rotation.x=-1.9+h*1.5,this.hecArm.rotation.x=-.6-h*1.2,this.achilles.rotation.z=Math.sin(u*2)*.05,this.hector.rotation.z=-Math.sin(u*2)*.05,h>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=h,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let g=0;g<this.duelSparks.length;g++){let x=this.duelSparks[g];if(p>=1){x.visible=!1;continue}let m=g/this.duelSparks.length*Math.PI*2;x.visible=!0,x.position.set(-.5+Math.cos(m)*p*.35,.78+Math.sin(m)*p*.3-p*p*.1,Math.sin(m*1.3)*p*.12),this.duelSparkMat[g].opacity=(1-p)*(c?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let o=e.odyssey,a=o?o.x:vn.x+Math.sin(n*.5)*26,c=o?o.y:vn.y+Math.cos(n*.37)*10,l=o?o.heading:Math.cos(n*.5)>=0?0:Math.PI,u=o?o.phase:0,f=o?o.rowRate:1,h=o?o.carry:!1;this.ship.position.x=gr(a),this.ship.position.z=xr(c);let p=Math.cos(l),g=Math.sin(l);this.ship.rotation.y=p>=0?-g*.55:Math.PI+g*.55,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*f;for(let m=0;m<this.oars.length;m++){let d=this.oars[m];d.rotation.z=Math.sin(this.rowPhase+m*.15)*.28,d.rotation.y=Math.cos(this.rowPhase+m*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let x=u===1?1:u===2?.6:.25;for(let m=0;m<this.wake.length;m++)this.wakeMat[m].opacity=x*(.7-m*.18)*(.85+Math.sin(n*6+m)*.15),this.wake[m].rotation.y=-l;this.deckGlowMat.opacity=h?.75+Math.sin(n*10)*.2:0}{let o=Math.sin(n*2.4);this.hercArm.rotation.x=-2+o*.9,this.hercArm.rotation.z=-.3+Math.max(0,-o)*.3;for(let a=0;a<this.hydraNecks.length;a++){let c=this.hydraNecks[a],l=n*1.9+a*1.25;c.rotation.x=-.35+Math.sin(l)*.28-Math.max(0,o)*.12,c.rotation.z=Math.sin(l*.7+a)*.22,this.hydraJaws[a].rotation.x=.15+Math.max(0,Math.sin(l*1.6))*.5}}}};var Af=.05,_i=i=>(i-420*.5)*Af,bi=i=>(i-2500*.5)*Af;function Ui(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Hi(s);return o.colorSpace=Qt,n&&(o.wrapS=Pn,o.wrapT=Pn),o}function vs(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function wf(){return Ui(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=vs(7);for(let r=0;r<70;r++){let o=s()*e,a=s()*t,c=30+s()*90,l=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+l.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(o,a),i.lineTo(o+(s()-.5)*4,a+c),i.stroke(),a+c>t&&(i.beginPath(),i.moveTo(o,a-t),i.lineTo(o,a+c-t),i.stroke())}for(let r=0;r<26;r++){let o=s()*e,a=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(o,a,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function Rf(i,e,t){return Ui(128,128,(n,s,r)=>{let o=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);o.addColorStop(0,i),o.addColorStop(.6,e),o.addColorStop(1,t),n.fillStyle=o,n.fillRect(0,0,s,r);let a=vs(11);n.lineWidth=1.4;for(let c=0;c<22;c++){let l=a()*s,u=a()*r,f=4+a()*14;n.strokeStyle="rgba(225,255,250,"+(.18+a()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(l,u,f,f*.45,a()*3,0,Math.PI*1.3),n.stroke()}},!1)}function cE(){return Ui(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=vs(23);for(let r=0;r<40;r++){let o=s()*e,a=s()*t,c=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+c+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let l=14+s()*40;i.beginPath(),i.moveTo(o,a),i.quadraticCurveTo(o+l/2,a+(s()-.5)*6,o+l,a),i.stroke(),o+l>e&&(i.beginPath(),i.moveTo(o-e,a),i.lineTo(o+l-e,a),i.stroke())}})}function hE(){return Ui(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function uE(i){return Ui(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function dE(){return Ui(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=vs(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,o=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,o);for(let a=0;a<6;a++)r+=(n()-.5)*30,o+=8+n()*16,i.lineTo(r,o);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function fE(){return Ui(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=vs(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let o=s()<.15?2:1;i.fillRect(s()*e,s()*t,o,o)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let o=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,o):i.lineTo(r,o)}i.stroke()})}function pE(){return Ui(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=vs(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var Jl=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=hE(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,o){let a=new P(e,t);return a.position.set(n,s,r),o.add(a),a}addMist(e,t,n,s,r,o,a,c,l=.2){for(let u=0;u<s;u++){let f=new Mt({map:this.foamTex,color:a,transparent:!0,opacity:c,depthWrite:!1,blending:It}),h=new P(new Dt(1,1),f);h.position.set(e,t,n),this.scene.add(h),this.mist.push({mesh:h,mat:f,base:new z(e+(u-(s-1)/2)*r*.45,t,n),phase:u/s,rise:o,size:r,drift:l})}}buildPoseidonFountain(){let e=new $e,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(_i(t),0,bi(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new ue({color:15328212,roughness:.42,metalness:.03}),r=new ue({color:13222576,roughness:.6,metalness:.03}),o=new ue({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),a=new ue({color:4147017,roughness:.95,flatShading:!0}),c=new ue({color:12159548,roughness:.32,metalness:.9}),l=new ue({color:15122261,roughness:.25,metalness:.95}),u=new ue({color:14674404,roughness:.4,metalness:.03}),f=-1.55,h=new P(new Le(1.9,3.6,.7),o);h.position.set(.05,1.8,f),e.add(h);let p=vs(17);for(let Ie=0;Ie<9;Ie++){let F=new P(new Hn(.28+p()*.22,0),Ie%2?a:o);F.position.set(-.8+p()*1.7,.3+p()*3.1,f+.3+p()*.12),F.rotation.set(p()*3,p()*3,p()*3),e.add(F)}let g=new P(new Le(2.05,.22,.85),r);g.position.set(.05,3.62,f),e.add(g);let x=wf();x.repeat.set(1,1.6);let m=new Mt({map:x,transparent:!0,opacity:.9,depthWrite:!1}),d=new P(new Dt(.95,2.75),m);d.position.set(.05,2.05,f+.37),e.add(d);let E=wf();E.repeat.set(.6,1.4);for(let Ie of[-.62,.72]){let F=new P(new Dt(.26,2.2),new Mt({map:E,transparent:!0,opacity:.72,depthWrite:!1}));F.position.set(Ie,1.8,f+.38),e.add(F)}this.anim.push(Ie=>{x.offset.y=Ie*.85%1,E.offset.y=Ie*.7%1});let b=Rf("#d8fffa","#3fd6d0","#0f7f96"),M=new ue({map:b,emissive:2086607,emissiveMap:b,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),S=new P(new Tn(1,28),M);S.rotation.x=-Math.PI/2,S.scale.set(1,.62,1),S.position.set(.05,.035,f+.95),e.add(S);let _=new P(new dt(.98,.07,6,28),a);_.rotation.x=Math.PI/2,_.scale.set(1,.62,1),_.position.copy(S.position),e.add(_),this.anim.push(Ie=>{b.offset.x=Math.sin(Ie*.6)*.04,b.offset.y=Ie*.08%1,M.emissiveIntensity=.5+Math.sin(Ie*2.3)*.12+this.splash*.8}),this.addMist(_i(t)+.05,.25,bi(n)+f+.55,4,.55,.55,14679295,.55,.25),this.addMist(_i(t)+.05,.2,bi(n)+f+.9,3,.7,.9,12580095,.28,.3);let y=0,v=.55,D=new P(new ye(.92,.8,.3,24),s);D.position.set(y,.15,v),e.add(D);let T=new P(new dt(.9,.06,8,28),r);T.rotation.x=Math.PI/2,T.position.set(y,.3,v),e.add(T);let W=Rf("#e6fffb","#49d8e6","#1689b5"),Y=new ue({map:W,emissive:2279648,emissiveMap:W,emissiveIntensity:.6,roughness:.1,metalness:.1}),O=new P(new Tn(.84,24),Y);O.rotation.x=-Math.PI/2,O.position.set(y,.305,v),e.add(O),this.anim.push(Ie=>{W.rotation=Ie*.25,Y.emissiveIntensity=.55+Math.sin(Ie*3.1)*.12+this.splash*.9}),this.fountainGlow=Y;let j=new P(new ye(.2,.28,.75,12),s);j.position.set(y,.66,v),e.add(j);let N=new P(new ye(.56,.34,.2,22),s);N.position.set(y,1.1,v),e.add(N);let X=new P(new dt(.55,.045,8,24),r);X.rotation.x=Math.PI/2,X.position.set(y,1.2,v),e.add(X);let G=new P(new Tn(.5,22),Y);G.rotation.x=-Math.PI/2,G.position.set(y,1.205,v),e.add(G);let k=new P(new ye(.2,.24,.22,12),r);k.position.set(y,1.3,v),e.add(k);let $=new Mt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:It});for(let Ie=0;Ie<4;Ie++){let F=Ie/4*Math.PI*2+Math.PI/4,L=y+Math.cos(F)*.5,q=v+Math.sin(F)*.5,Z=y+Math.cos(F)*.78,Q=v+Math.sin(F)*.78,he=new Ni(new z(L,1.18,q),new z((L+Z)/2+Math.cos(F)*.12,1.05,(q+Q)/2+Math.sin(F)*.12),new z(Z,.33,Q)),me=new P(new Vn(he,10,.028,5,!1),$);e.add(me)}this.anim.push(Ie=>{$.opacity=.6+Math.sin(Ie*7)*.12+this.splash*.25});for(let Ie=0;Ie<3;Ie++){let F=Math.PI*.5+(Ie-1)*.95,L=y+Math.cos(F)*.9,q=v+Math.sin(F)*.9,Z=new P(new Te(.1,8,6),c);Z.scale.set(1,.85,1.25),Z.position.set(L,.4,q),e.add(Z);let Q=new P(new ut(.06,.14,6),c);Q.position.set(L+Math.cos(F)*.1,.37,q+Math.sin(F)*.1),Q.rotation.z=-Math.cos(F)*Math.PI/2,Q.rotation.x=Math.sin(F)*Math.PI/2,e.add(Q);let he=new Ni(new z(L+Math.cos(F)*.15,.37,q+Math.sin(F)*.15),new z(L+Math.cos(F)*.34,.42,q+Math.sin(F)*.34),new z(L+Math.cos(F)*.42,.02,q+Math.sin(F)*.42));e.add(new P(new Vn(he,8,.022,5,!1),$))}let te=new $e;te.position.set(y,1.41,v),te.rotation.y=.35,e.add(te);for(let Ie of[-1,1]){let F=new P(new Yt(.065,.34,3,8),u);F.position.set(Ie*.075,.24,Ie*.02),te.add(F)}let fe=new P(new ye(.13,.2,.42,10),u);fe.position.y=.5,te.add(fe);let be=new P(new ye(.16,.13,.36,10),u);be.position.y=.86,te.add(be);let Pe=new P(new dt(.15,.045,6,14,Math.PI*1.2),r);Pe.position.set(0,.98,0),Pe.rotation.set(Math.PI/2.3,0,.6),te.add(Pe);let se=new P(new dt(.135,.02,6,14),l);se.rotation.x=Math.PI/2,se.position.y=.7,te.add(se);let pe=new P(new Yt(.045,.3,3,6),u);pe.position.set(.2,1,.02),pe.rotation.z=-.35,te.add(pe);let Re=new P(new Yt(.045,.28,3,6),u);Re.position.set(-.2,.86,.04),Re.rotation.z=.5,te.add(Re);let Ue=new P(new Te(.105,10,8),u);Ue.position.y=1.15,te.add(Ue);let Se=new P(new ut(.085,.24,8),r);Se.position.set(0,1.02,.06),Se.rotation.x=Math.PI,te.add(Se);let He=new P(new Te(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);He.position.y=1.17,te.add(He);let nt=new P(new ye(.1,.1,.05,10),l);nt.position.y=1.26,te.add(nt);for(let Ie=0;Ie<5;Ie++){let F=Ie/5*Math.PI*2,L=new P(new ut(.018,.07,4),l);L.position.set(Math.cos(F)*.09,1.31,Math.sin(F)*.09),te.add(L)}let ze=new P(new ye(.018,.018,1.75,6),c);ze.position.set(.28,.95,.05),te.add(ze);let Qe=new P(new Le(.22,.025,.025),l);Qe.position.set(.28,1.72,.05),te.add(Qe);for(let Ie of[-.1,0,.1]){let F=new P(new ye(.012,.012,Ie===0?.26:.2,5),l);F.position.set(.28+Ie,1.72+(Ie===0?.13:.1),.05),te.add(F);let L=new P(new ut(.022,.07,5),l);L.position.set(.28+Ie,1.72+(Ie===0?.29:.23),.05),te.add(L)}te.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new $e;e.position.set(_i(118),0,bi(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=cE(),this.styxTex.repeat.set(1.5,1);let t=new ue({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new P(new Dt(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new Mt({color:9071871,transparent:!0,opacity:.35,blending:It,depthWrite:!1});for(let O of[-1,1]){let j=new P(new Dt(3.3,.06),s);j.rotation.x=-Math.PI/2,j.position.set(0,.03,O*.53),e.add(j)}this.anim.push(O=>{this.styxTex.offset.x=-(O*.06)%1,t.emissiveIntensity=.7+Math.sin(O*1.7)*.15}),this.addMist(_i(74),.12,bi(2464),4,.6,.7,10485728,.22,.35);let r=new $e;e.add(r),this.charonBoat=r;let o=new ue({map:pE(),color:9074016,roughness:.85,metalness:.02}),a=new ue({color:2365971,roughness:.9}),c=new ue({color:3816e3,roughness:.5,metalness:.8}),l=new P(new Te(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);l.scale.set(2.3,.62,.78),l.position.y=.3,r.add(l);let u=new P(new Te(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);u.scale.set(2.2,.5,.66),u.position.y=.33,r.add(u);let f=new P(new dt(.5,.035,6,28),a);f.rotation.x=Math.PI/2,f.scale.set(2.3,.78,1),f.position.y=.3,r.add(f);let h=new P(new dt(.28,.035,6,12,Math.PI*.7),o);h.position.set(1.02,.3,0),h.rotation.z=-Math.PI*.25,r.add(h);let p=new P(new ye(.03,.04,.35,6),o);p.position.set(-1.08,.42,0),r.add(p);let g=uE("150,255,170"),x=new P(new Dt(.7,.7),new Mt({map:g,transparent:!0,depthWrite:!1,blending:It}));x.position.set(1.2,.62,0),r.add(x),this.lanternMat=new ue({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let m=new P(new ye(.055,.07,.13,6),this.lanternMat);m.position.set(1.2,.5,0),r.add(m);let d=new P(new ut(.075,.06,6),c);d.position.set(1.2,.59,0),r.add(d);let E=new P(new ye(.008,.008,.12,4),c);E.position.set(1.2,.67,0),r.add(E);let b=new ue({color:1841186,roughness:.9}),M=new ue({color:14209728,roughness:.6}),S=new $e;S.position.set(-.78,.3,0),r.add(S);let _=new P(new ye(.1,.2,.62,8),b);_.position.y=.31,S.add(_);let y=new P(new Te(.13,10,8,0,Math.PI*2,0,Math.PI*.7),b);y.position.y=.7,S.add(y);let v=new P(new Te(.075,8,6),M);v.position.set(.05,.66,0),S.add(v);let D=new Mt({color:10354623});for(let O of[-1,1]){let j=new P(new Te(.016,5,4),D);j.position.set(.11,.68,O*.03),S.add(j)}let T=new P(new ye(.016,.02,1.7,6),o);T.position.set(.12,.55,.16),T.rotation.z=.28,T.rotation.x=-.12,S.add(T);let W=new Mt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:It}),Y=new Mt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:It});for(let O=0;O<4;O++){let j=new $e,N=-.42+O*.3;j.position.set(N,.26,O%2?.1:-.1);let X=new P(new ut(.12,.36,8),W);X.position.y=.18,j.add(X);let G=new P(new Te(.07,8,6),Y);G.position.y=.38,j.add(G),r.add(j),this.souls.push(j)}this.anim.push(O=>{let j=Math.sin(O*.35);r.position.x=j*.75,r.position.y=.04+Math.sin(O*1.6)*.025,r.rotation.z=Math.cos(O*1.6)*.035,r.rotation.x=Math.sin(O*1.1)*.05,r.rotation.y=Math.cos(O*.35)*.08,x.quaternion.copy(this.camera.quaternion),x.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(O*9)*.25+Math.sin(O*23)*.12;for(let N=0;N<this.souls.length;N++){let X=this.souls[N];X.position.y=.26+Math.sin(O*2.2+N*1.3)*.035,X.rotation.z=Math.sin(O*1.4+N)*.08}S.rotation.z=Math.sin(O*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new ue({color:5919050,roughness:.95,flatShading:!0}),t=new ue({color:14998731,roughness:.45}),n=new ue({color:11039802,roughness:.38,metalness:.85}),s=new ue({color:14726734,roughness:.28,metalness:.95}),r=(o,a,c)=>{let l=new P(new Hn(c,0),a);l.scale.set(1,.55,.8),l.position.y=.25,o.add(l)};{let o=new $e;o.position.set(_i(58),0,bi(1110)),o.rotation.y=.9,o.scale.setScalar(1.15),this.scene.add(o),r(o,e,.75);let a=new $e;a.position.y=.45,o.add(a);let c=new P(new Yt(.11,.45,3,8),n);c.rotation.x=Math.PI/2,c.position.set(-.16,.12,-.12),a.add(c);let l=new P(new Yt(.12,.36,3,8),n);l.position.set(.17,.3,.2),l.rotation.x=-.2,a.add(l);let u=new P(new Yt(.1,.34,3,8),n);u.position.set(.17,.25,.42),a.add(u);let f=new P(new ye(.24,.27,.26,10),t);f.position.y=.62,a.add(f);let h=new P(new ye(.34,.24,.7,10),n);h.position.set(0,1.08,.02),h.rotation.x=.18,a.add(h);let p=new P(new Te(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),a.add(p);for(let y of[-1,1]){let v=new P(new Yt(.1,.42,3,8),n);v.position.set(y*.4,1.5,.02),v.rotation.z=y*.35,a.add(v);let D=new P(new Yt(.085,.4,3,8),n);D.position.set(y*.36,1.95,.1),D.rotation.x=-.25,a.add(D)}let g=new P(new Te(.17,10,8),n);g.position.set(0,1.62,.12),g.rotation.x=-.35,a.add(g);let x=new P(new ut(.11,.26,7),t);x.position.set(0,1.46,.24),x.rotation.x=Math.PI,a.add(x);let m=new P(new Te(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);m.position.set(0,1.65,.1),a.add(m);let d=new $e;d.position.set(0,2.55,.08),a.add(d),this.atlasGlobe=d;let E=fE(),b=new P(new Te(.52,20,14),new ue({map:E,emissive:7314687,emissiveMap:E,emissiveIntensity:.9,roughness:.3}));d.add(b);let M=new Mt({color:16767352,transparent:!0,opacity:.85,blending:It,depthWrite:!1}),S=new P(new dt(.72,.018,6,40),M);S.rotation.x=Math.PI/2.4,d.add(S);let _=new P(new dt(.64,.012,6,40),new Mt({color:10475775,transparent:!0,opacity:.7,blending:It,depthWrite:!1}));_.rotation.x=Math.PI/1.8,_.rotation.y=.6,d.add(_),this.anim.push(y=>{b.rotation.y=y*.35,S.rotation.z=y*.5,_.rotation.z=-y*.4,a.position.y=.45+Math.sin(y*1.1)*.02})}{let o=new $e;o.position.set(_i(322),0,bi(2196)),o.scale.setScalar(1.45),o.rotation.y=-1,this.scene.add(o),this.kronos=o;let a=new ue({color:2038306,roughness:.35,metalness:.3}),c=new ue({color:5914404,roughness:.45,metalness:.8});r(o,new ue({color:2893356,roughness:.95,flatShading:!0}),.8);let l=new $e;l.position.y=.45,o.add(l);for(let _ of[-1,1]){let y=new P(new Yt(.13,.75,3,8),c);y.position.set(_*.17,.5,0),l.add(y)}let u=new P(new ye(.28,.42,.9,10),a);u.position.y=.75,l.add(u);let f=new P(new ye(.36,.27,.75,10),c);f.position.y=1.45,l.add(f);let h=new P(new Te(.34,10,8),c);h.scale.set(1.25,.6,.8),h.position.y=1.75,l.add(h);let p=new P(new Te(.18,10,8),c);p.position.set(0,2.05,.03),l.add(p);let g=new P(new ut(.13,.38,7),a);g.position.set(0,1.84,.14),g.rotation.x=Math.PI,l.add(g);let x=new P(new ye(.17,.18,.1,8),s);x.position.y=2.22,l.add(x);for(let _=0;_<6;_++){let y=_/6*Math.PI*2,v=new P(new ut(.035,.16,4),s);v.position.set(Math.cos(y)*.16,2.33,Math.sin(y)*.16),l.add(v)}let m=new P(new Yt(.1,.6,3,8),c);m.position.set(.46,1.45,.12),m.rotation.x=-.5,l.add(m);let d=new P(new Yt(.1,.6,3,8),c);d.position.set(-.44,1.4,.1),d.rotation.x=-.35,l.add(d);let E=new P(new ye(.035,.04,3,6),new ue({color:3811868,roughness:.8}));E.position.set(.5,1.55,.38),E.rotation.z=-.08,l.add(E);let b=new Ni(new z(.5,3,.38),new z(-.2,3.35,.38),new z(-.95,2.75,.38)),M=new P(new Vn(b,14,.055,5,!1),new ue({color:13225170,roughness:.22,metalness:.95}));M.scale.z=.35,l.add(M);let S=new Mt({color:16734778});for(let _ of[-1,1]){let y=new P(new Te(.025,5,4),S);y.position.set(_*.06,2.07,.19),l.add(y)}this.anim.push(_=>{l.rotation.z=Math.sin(_*.8)*.025,l.scale.y=1+Math.sin(_*1.3)*.012,E.rotation.x=Math.sin(_*.8)*.03})}{let o=new $e;o.position.set(_i(320),0,bi(880)),o.scale.setScalar(1.45),o.rotation.y=-1.1,this.scene.add(o),this.hyperion=o;let a=dE();this.lavaMat=new ue({map:a,color:11575448,emissive:16734740,emissiveMap:a,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let c=this.lavaMat;r(o,c,.85);let l=new $e;l.position.y=.4,o.add(l);for(let g of[-1,1]){let x=new P(new ye(.16,.2,.9,7),c);x.position.set(g*.2,.45,0),l.add(x)}let u=new P(new ye(.42,.3,.95,7),c);u.position.y=1.35,l.add(u);for(let g of[-1,1]){let x=new P(new ye(.12,.15,.95,6),c);x.position.set(g*.55,1.35,.05),x.rotation.z=g*.55,l.add(x);let m=new P(new Hn(.16,0),c);m.position.set(g*.8,.95,.1),l.add(m)}let f=new P(new Hn(.22,0),c);f.position.y=2.05,l.add(f);let h=new Mt({color:16757306});for(let g=0;g<7;g++){let x=-Math.PI*.1+g/6*Math.PI*1.2,m=new P(new ut(.035,.28,4),h);m.position.set(Math.cos(x)*.26,2.1+Math.sin(x)*.26,-.02),m.rotation.z=x-Math.PI/2,l.add(m)}let p=new Mt({color:16769162});for(let g of[-1,1]){let x=new P(new Te(.03,5,4),p);x.position.set(g*.07,2.07,.2),l.add(x)}this.anim.push(g=>{l.position.y=.4+Math.sin(g*.7)*.05,l.rotation.x=Math.sin(g*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(g*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new Jt;spartanPart=new bt;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new ue({color:12158268,roughness:.34,metalness:.9}),t=new ue({color:10688027,roughness:.8,side:At}),n=new ue({color:9071173,roughness:.55,metalness:.35}),s=Ui(64,64,(d,E,b)=>{d.fillStyle="#b9853c",d.fillRect(0,0,E,b);let M=d.createRadialGradient(E/2,b/2,2,E/2,b/2,E/2);M.addColorStop(0,"#e2b25a"),M.addColorStop(1,"#8a5e24"),d.fillStyle=M,d.beginPath(),d.arc(E/2,b/2,E/2-2,0,Math.PI*2),d.fill(),d.strokeStyle="#7a1418",d.lineWidth=6,d.lineCap="round",d.beginPath(),d.moveTo(E*.5,b*.22),d.lineTo(E*.28,b*.78),d.stroke(),d.beginPath(),d.moveTo(E*.5,b*.22),d.lineTo(E*.72,b*.78),d.stroke()},!1);this.spartanShieldMat=new ue({map:s,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(d,E,b,M,S=0,_=0,y=0)=>{let v=d.index?d.toNonIndexed():d,D=new bt().compose(new z(E,b,M),new Sn().setFromEuler(new Ln(S,_,y)),new z(1,1,1));return v.applyMatrix4(D),v},o=Xn([r(new ye(.045,.04,.36,5),-.06,.18,0),r(new ye(.045,.04,.36,5),.06,.18,0),r(new ye(.13,.1,.32,6),0,.62,0),r(new Te(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new ye(.084,.078,.1,7,1,!0),0,.8,0)],!1),a=Xn([r(new ye(.1,.14,.16,6),0,.4,0),r(new Dt(.26,.62),0,.46,-.12,.08,0,0),r(new Le(.04,.07,.22),0,.98,-.01),r(new dt(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),c=Xn([r(new ye(.21,.21,.03,10),0,0,0)],!1),l=Xn([r(new ye(.012,.012,1.25,4),0,.35,0),r(new ut(.028,.12,4),0,1.03,0)],!1),u=[o,a,c,l],f=[e,t,this.spartanShieldMat,n],h=["bronze","crimson","shield","spear"];for(let d=0;d<4;d++){let E=new Qs(u[d],f[d],300);E.name="spartan300-"+h[d],E.frustumCulled=!0,E.castShadow=!1,E.receiveShadow=!1,E.instanceMatrix.setUsage(Ul),this.scene.add(E),this.spartanMeshes.push(E)}for(let d=0;d<4;d++)this.spartanLocal.push([]);for(let d of[-1,1])for(let E=0;E<4;E++){let b=new Jt;E===2&&(b.position.set(0,.55,.2),b.rotation.set(Math.PI/2,0,0)),E===3&&(b.position.set(d<0?.14:-.14,.55,.02),b.rotation.set(-.12,0,d<0?-.42:.42)),b.updateMatrix(),this.spartanLocal[E].push(b.matrix.clone())}let p=5,g=30,x=1500,m=1904;for(let d of[-1,1])for(let E=0;E<p;E++)for(let b=0;b<g;b++){let M=d<0?27+E*11:367-E*11,S=x+(b+E%2*.5)*((m-x)/g);this.spartanRoot.push({x:M,y:S,side:d,rank:E,phase:b*.37+E*.9+(d>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let d of this.spartanMeshes)d.computeBoundingSphere(),d.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(d=>({name:d.name,count:d.count})),left:this.spartanRoot.filter(d=>d.side<0).length,right:this.spartanRoot.filter(d=>d.side>0).length}}arrowMesh;arrows=[];arrowDummy=new Jt;arrowDir=new z;arrowUp=new z(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new Jt;spearObj=new Jt;buildArrows(){let t=new ye(.045,.045,1.15,5).toNonIndexed(),n=new ut(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let s=new Dt(.16,.28).toNonIndexed();s.translate(0,-.46,0);let r=s.clone();r.rotateY(Math.PI/2);let o=Xn([t,n,s,r],!1),a=o.getAttribute("position"),c=new Float32Array(a.count*3),l=new Ve(3810838),u=new Ve(16761434),f=new Ve(12852772),h=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let x=0;x<a.count;x++){let m=x<h?l:x<h+p?u:f;c[x*3]=m.r,c[x*3+1]=m.g,c[x*3+2]=m.b}o.setAttribute("color",new jt(c,3));let g=new ue({vertexColors:!0,roughness:.6,side:At,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new Qs(o,g,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(Ul),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let x=0;x<32;x++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(x,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let s=this.arrows[n];if(s.active)continue;let r=t%2===0,o=t*37%11/10-.5,a=e-40+o*150+(r?0:25);s.active=!0,s.t=-t*.045,s.dur=.95+t%3*.08,s.x0=r?40:354,s.x1=r?350:44,s.y0=a,s.z0=1.3,s.z1=.35,s.h=3.4+t%4*.35,s.y1=a-70-o*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let s=0;s<this.arrows.length;s++){let r=this.arrows[s];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let o=r.t/r.dur;if(o>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let a=r.y1,c=h=>_i(r.x0+(r.x1-r.x0)*h),l=h=>bi(r.y0+(a-r.y0)*h),u=h=>r.z0+(r.z1-r.z0)*h+r.h*4*h*(1-h),f=Math.min(1,o+.02);this.arrowDir.set(c(f)-c(o),u(f)-u(o),l(f)-l(o)).normalize(),t.position.set(c(o),u(o),l(o)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,s=1/60){let r=this.spartanDummy,o=1.55,a=0,c=1700;for(let x of t)x.dead||x.y>1500&&x.y<1930&&(x.x<110||x.x>284)&&(a=1,c=x.y);this.shellTimer+=s;let l=this.shellTimer%11<3.2?1:0,u=Math.max(a,l,n>.05?1:0),f=this.shellAmt;this.shellAmt+=(u-this.shellAmt)*Math.min(1,s*5),this.arrowVolleyCd-=s,u>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(a?c:1700),this.arrowVolleyCd=1.35);let h=this.shellAmt,p=this.shieldObj,g=this.spearObj;for(let x=0;x<this.spartanRoot.length;x++){let m=this.spartanRoot[x],d=0;for(let Y of t){if(Y.dead||!(m.side<0?Y.x<120:Y.x>274))continue;let j=m.y-Y.y,N=Math.exp(-(j*j)/9800);N>d&&(d=N)}d*=.55+.45*a;let E=Math.sin(e*1.8+m.phase*.15),b=m.side<0?1:-1,M=d*(1-m.rank*.12),S=m.rank===4,_=S?h*.22:h*.05;r.position.set(_i(m.x+b*M*7),E*.012+M*.05,bi(m.y-M*9)),r.rotation.set(-M*.32,m.side<0?Math.PI/2:-Math.PI/2,b*E*.02),r.scale.set(o,o*(1+E*.015)*(1-_),o),r.updateMatrix();let y=m.side<0?0:1;for(let Y=0;Y<2;Y++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[Y][y]),this.spartanMeshes[Y].setMatrixAt(x,this.spartanPart);S?(p.position.set(0,.55-h*.04,.2+h*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+h*.12)):(p.position.set(0,.55+h*.62,.2-h*.18),p.rotation.set(Math.PI/2-h*(Math.PI/2),0,0),p.scale.setScalar(1+h*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(x,this.spartanPart);let v=e*11-m.y*.02+m.rank*.6,D=Math.max(h,d)*Math.max(0,Math.sin(v)),T=D*D,W=m.side<0?.14:-.14;g.position.set(W,.55+T*.02,.02+T*.42),g.rotation.set(-.12-(1-h)*0+h*1.25-T*.1,0,(Y=>Y<0?-.42*(1-h):.42*(1-h))(m.side)),g.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,g.matrix),this.spartanMeshes[3].setMatrixAt(x,this.spartanPart)}for(let x of this.spartanMeshes)x.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(a*.25,n,h*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(s)}update(e,t,n=0){let s=e.time;for(let o of this.anim)o(s,t);for(let o of this.mist){let a=(s*.35+o.phase)%1;o.mesh.position.set(o.base.x+Math.sin(s*.9+o.phase*6)*o.drift,o.base.y+a*o.rise,o.base.z);let c=o.size*(.6+a*.8);o.mesh.scale.set(c,c,1),o.mesh.quaternion.copy(this.camera.quaternion);let l=Math.sin(a*Math.PI);o.mat.opacity=l*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let o of e.balls)o.dead||Math.abs(o.y-this.fountainPos.y)<90&&o.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(s,e.balls,n,t)}};var Kt=.05,pt=i=>(i-420*.5)*Kt,gt=i=>(i-2500*.5)*Kt,Kl=class i{renderer;scene;camera;envRT=null;morphPrimary=new Ve(je[0].primary);morphAccent=new Ve(je[0].accent);morphAmbient=new Ve(je[0].ambient);targetPrimary=new Ve(je[0].primary);targetAccent=new Ve(je[0].accent);targetAmbient=new Ve(je[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Ve(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new Wl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=ho,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Qt,this.renderer.shadowMap.enabled=!1,this.scene=new qs,this.scene.background=new Ve(395020),this.scene.fog=new Gr(461074,.0095),this.camera=new fn(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new Jl(this.scene,this.camera),this.v12=new $l(this.scene)}v12;keyLight;v10;ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");n(o,e,t);let a=new Hi(r);return s&&(a.colorSpace=Qt),a.wrapS=Pn,a.wrapT=Pn,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(o,a,c)=>{let l=o.createImageData(a,c),u=12345,f=()=>(u=u*16807%2147483647,u/2147483647);for(let h=0;h<c;h++){let p=r?Math.sin(h*.35)*r+Math.sin(h*1.7)*r*.5:0;for(let g=0;g<a;g++){let x=(f()-.5)*n*s+p,m=(h*a+g)*4;l.data[m]=Math.max(0,Math.min(255,t[0]+x)),l.data[m+1]=Math.max(0,Math.min(255,t[1]+x)),l.data[m+2]=Math.max(0,Math.min(255,t[2]+x)),l.data[m+3]=255}}o.putImageData(l,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let o=0;o<160;o++){let a=r()*t,c=20+r()*50;e.strokeStyle="rgba("+Math.round(c+30)+","+Math.round(c*.62+12)+","+Math.round(c*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(a,0);for(let l=0;l<=n;l+=16)e.lineTo(a+Math.sin(l*.02+o)*3+Math.sin(l*.007+o*2)*5,l);e.stroke()}for(let o=0;o<4;o++){let a=r()*t,c=r()*n,l=e.createRadialGradient(a,c,1,a,c,14);l.addColorStop(0,"rgba(10,5,2,0.8)"),l.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=l,e.fillRect(a-16,c-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,o)=>{s.clearRect(0,0,r,o);let a=s.createLinearGradient(0,0,r,o);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.3,"rgba(255,255,255,0)"),a.addColorStop(.4,"rgba(220,235,255,0.16)"),a.addColorStop(.46,"rgba(255,255,255,0.05)"),a.addColorStop(.52,"rgba(255,250,235,0.20)"),a.addColorStop(.6,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=a,s.fillRect(0,0,r,o);let c=s.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(180,210,255,0.10)"),c.addColorStop(.12,"rgba(180,210,255,0)"),c.addColorStop(.88,"rgba(180,210,255,0)"),c.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=c,s.fillRect(0,0,r,o)});e.wrapS=Cn,e.wrapT=Cn;let t=new Mt({map:e,transparent:!0,opacity:.85,blending:It,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new P(new Dt(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let o=r;(o.transparent||o.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new fr(this.renderer);e.compileEquirectangularShader();let t=new qs;t.background=new Ve(723986);let n=(s,r,o,a,c,l,u,f,h)=>{let p=new Ve(s).multiplyScalar(r),g=new P(new Dt(o,a),new Mt({color:p,side:At}));g.position.set(c,l,u),g.rotation.set(f,h,0),t.add(g)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new so(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new lo(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new xi(je[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new xi(je[0].accent,16,44,1.6),this.rimLightR=new xi(je[0].primary,16,44,1.6),this.summitLight=new xi(16769696,30,38,1.5),this.summitLight.position.set(pt(197),11,gt(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*Kt,t=2500*Kt,s=new io().load("./playfield.jpg?v=9");s.colorSpace=Qt,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new ue({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),o=new P(new Dt(e,t),r);o.rotation.x=-Math.PI/2,this.scene.add(o);let a=this.woodTexture();a.repeat.set(1,6);let c=new ue({color:4862498,map:a,roughness:.48,metalness:.05}),l=new ue({color:14923865,roughness:.24,metalness:.88}),u=new Le(1.1,2.3,t+2.2),f=new P(u,c);f.position.set(pt(22)-.65,.95,0),this.scene.add(f);let h=new P(u,c);h.position.set(pt(404)+.65,.95,0),this.scene.add(h);let p=new Le(.45,.22,t+2.2),g=new P(p,l);g.position.set(pt(22)-.55,2.15,0),this.scene.add(g);let x=new P(p,l);x.position.set(pt(404)+.55,2.15,0),this.scene.add(x),this.neonStripMat=new ue({color:je[0].primary,emissive:new Ve(je[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let m=new Le(.18,.3,t),d=new P(m,this.neonStripMat);d.position.set(pt(22)-.04,.82,0),this.scene.add(d);let E=new P(m,this.neonStripMat);E.position.set(pt(404)+.04,.82,0),this.scene.add(E);for(let M=0;M<je.length;M++){let S=je[M],_=new ue({color:S.primary,emissive:new Ve(S.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(_),S.level>1&&S.level<10){let y=new P(new Le(338*Kt,.05,.16),_);y.position.set(pt(394*.5),.03,gt(S.yBot)),this.scene.add(y);let v=new ye(.24,.34,1.2,8),D=new P(v,_);D.position.set(pt(28),.62,gt(S.yBot)),this.scene.add(D);let T=new P(v,_);T.position.set(pt(366),.62,gt(S.yBot)),this.scene.add(T)}}let b=new P(new Le(e+1.2,.5,4),new ue({color:3811356,map:a,roughness:.45,metalness:.05}));b.position.set(0,.2,gt(2528)),this.scene.add(b)}buildWallsAndRails(){let e=new ue({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new ue({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new ue({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new ue({color:15262418,roughness:.7,metalness:0}),r=new ue({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),o=new Set,a=(l,u)=>{let f=Math.round(l)+","+Math.round(u);if(o.has(f))return;o.add(f);let h=pt(l),p=gt(u),g=new P(new ye(.07,.07,1,10),e);g.position.set(h,.5,p);let x=new P(new dt(.15,.075,8,16),s);x.rotation.x=Math.PI/2,x.position.set(h,.42,p);let m=new P(new Te(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);m.position.set(h,1,p),this.scene.add(g,x,m)};for(let l=0;l<4;l++){let u=l<2?je[0].primary:je[8].primary;this.slingMats.push(new ue({color:u,emissive:new Ve(u),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let l of Ho){let u=(l.x2-l.x1)*Kt,f=(l.y2-l.y1)*Kt,h=Math.hypot(u,f);if(h<.01)continue;let p=pt((l.x1+l.x2)*.5),g=gt((l.y1+l.y2)*.5),x=Math.atan2(f,u),m=e,d=.85,E=.22;l.kind==="guide"?(m=t,d=.72,E=.24):l.kind==="lane"?(m=n,d=.95,E=.24):l.kind==="sling"?(m=l.sling&&l.slingId!==void 0?this.slingMats[l.slingId]:t,d=.82,E=l.sling?.28:.22):l.kind==="outer"&&(m=e,d=1.05,E=.26);let b=l.kind==="outer"?.12:E*.5,M=new P(new ye(b,b,h,10),m);M.rotation.z=Math.PI/2,M.rotation.y=-x,M.position.set(p,Math.max(d*.55,b+.28),g),this.scene.add(M),l.kind!=="sling"&&h>.35&&(a(l.x1,l.y1),a(l.x2,l.y2))}let c=(l,u)=>{let f=new qi;f.moveTo(pt(l[0][0]),-gt(l[0][1]));for(let g=1;g<l.length;g++)f.lineTo(pt(l[g][0]),-gt(l[g][1]));f.closePath();let h=new Zi(f,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});h.rotateX(-Math.PI/2);let p=new P(h,new ue({color:1972520,emissive:new Ve(u),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};c([[66,2208],[66,2266],[108,2292]],je[0].primary),c([[328,2208],[328,2266],[286,2292]],je[0].primary),c([[68,258],[68,310],[108,334]],je[8].primary),c([[326,258],[326,310],[286,334]],je[8].primary)}buildFlippers(){this.flipperCoreMat=new ue({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new ue({color:11739164,roughness:.72,metalness:0}),n=new ue({color:14212580,roughness:.22,metalness:.95}),s=new ue({color:3816772,roughness:.4,metalness:.8});for(let r of wi){let o=new $e;o.position.set(pt(r.px),.45,gt(r.py));let a=r.len*Kt,c=r.rBase*Kt,l=r.rTip*Kt,u=b=>{let M=c+b,S=l+b,_=new qi;return _.absarc(0,0,M,Math.PI*.5,Math.PI*1.5,!1),_.lineTo(a,-S),_.absarc(a,0,S,-Math.PI*.5,Math.PI*.5,!1),_.closePath(),_},f=new Zi(u(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});f.rotateX(Math.PI/2);let h=new P(f,t);h.position.y=.31,o.add(h);let p=new Zi(u(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let g=new P(p,e);g.position.y=.4,o.add(g);let x=new P(new Le(a*.7,.035,l*.55),new ue({color:14273972,roughness:.45}));x.position.set(a*.46,.455,0),o.add(x);let m=new P(new ye(c*.4,c*.4,.14,18),n);m.position.set(0,.47,0),o.add(m);let d=new P(new Le(c*.62,.03,.045),s);d.position.set(0,.545,0),o.add(d);let E=new P(new ye(c*.56,c*.56,.03,18),n);E.position.set(0,.41,0),o.add(E),o.rotation.y=-r.restAngle,this.scene.add(o),this.flipperGroups.push(o)}}buildBumpers(){let e=new ue({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new ue({color:13226202,roughness:.25,metalness:.9}),n=new ue({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of oi){let r=je[s.realm-1],o=new Ve(r.primary),a=new Ve(r.primary).lerp(new Ve(r.accent),.35),c=s.r*Kt,l=new $e;l.position.set(pt(s.x),0,gt(s.y));let u=new P(new ye(c*1.12,c*1.16,.08,28),t);u.position.y=.04,l.add(u);let f=new ue({color:o,emissive:o,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(f);let h=new P(new dt(c*.98,.07,8,30),f);h.rotation.x=Math.PI/2,h.position.y=.11,l.add(h);let p=new P(new ye(c*.8,c*1.02,.34,28,1,!0),e);p.material.side=At,p.position.y=.27,l.add(p);let g=new ue({color:a,emissive:o,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),x=new P(new ye(c*.84,c*.8,.4,28),g);x.position.y=.62,l.add(x);let m=new P(new ye(c*.92,c*.92,.05,28),n);m.position.y=.845,l.add(m);let d=new ue({color:new Ve(r.accent).lerp(a,.4),emissive:o,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),E=new P(new Te(c*.8,28,14,0,Math.PI*2,0,Math.PI*.42),d);E.scale.y=.55,E.position.y=.86,l.add(E);let b=new P(new ye(c*.3,c*.34,.07,20),e);b.position.y=.93,l.add(b);let M=new P(new Te(c*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);M.scale.y=.35,M.position.y=.965,l.add(M),this.scene.add(l),this.bumperMeshes.push({group:l,ringMat:g,capMat:d,baseColor:o})}}buildTargets(){for(let e of ai){let t=je[e.realm-1],n=new $e,s=.5;n.position.set(pt(e.x),s,gt(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let o=new ue({color:r,emissive:new Ve(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),a=new P(new Le(e.w*Kt,.92,e.h*Kt),o);if(n.add(a),e.kind==="pegasus"){let c=new ue({color:16777215,emissive:new Ve(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),l=new P(new Le(.18,.7,1.3),c);l.position.set(0,.65,0),l.rotation.z=.25,n.add(l)}this.scene.add(n),this.targetMeshes.push({group:n,mat:o,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of Do){let t=je[e.realm-1],n=new ue({color:t.primary,emissive:new Ve(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let o=e.y+e.h*.36-r*(e.h*.24),a=new P(new Le(e.w*Kt*.55,.08,.2),n);a.position.set(pt(e.x)-e.w*Kt*.18,.06,gt(o)),a.rotation.y=.5,this.scene.add(a),s.push(a);let c=new P(new Le(e.w*Kt*.55,.08,.2),n);c.position.set(pt(e.x)+e.w*Kt*.18,.06,gt(o)),c.rotation.y=-.5,this.scene.add(c),s.push(c)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of br){let t=je[e.realm-1],n=new ue({color:t.accent,emissive:new Ve(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new P(new Le((e.x2-e.x1)*Kt,.34,.24),n);s.position.set(pt((e.x1+e.x2)*.5),.22,gt(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new ue({color:14279148,roughness:.18,metalness:.92}),t=new ue({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new P(new ye(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(pt(776*.5),.45,gt(2462));let n=new P(new ye(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new ue({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new ue({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new ue({color:12897494,roughness:.34,metalness:.9}),s=new ue({color:7041669,roughness:.3,metalness:.85});for(let r of Gi){let o=r.points3d.map(k=>new z(pt(k.x),k.z,gt(k.y))),a=new gi(o,!1,"catmullrom",.35),c=new ue({color:r.color,emissive:new Ve(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(c);let l=r.kind==="express"?72:44,u=a.getPoints(l),f=[],h=[],p=[],g=new z(0,1,0);for(let k=0;k<u.length;k++){let $=u[k],te=a.getTangent(k/l).normalize(),fe=new z().crossVectors(te,g).normalize();f.push($.clone().addScaledVector(fe,-.46)),h.push($.clone().addScaledVector(fe,.46)),p.push($.clone().add(new z(0,-.34,0)))}let x=r.kind==="express"?t:e,m=new P(new Vn(new gi(f),l,.06,8,!1),x),d=new P(new Vn(new gi(h),l,.06,8,!1),x);this.scene.add(m,d);let E=new Ve(r.color).lerp(new Ve(16757850),.45),b=new ue({color:E,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:At,depthWrite:!1}),M=[],S=[];for(let k=0;k<u.length;k++){let $=f[k],te=h[k];if(M.push($.x,$.y-.4,$.z,te.x,te.y-.4,te.z),k<u.length-1){let fe=k*2;S.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}}let _=new Bt;_.setAttribute("position",new ft(M,3)),_.setIndex(S),_.computeVertexNormals();let y=new P(_,b);y.renderOrder=5,this.scene.add(y);let v=new P(new Vn(new gi(p),l,.035,6,!1),c);this.scene.add(v);let D=r.kind==="express"?6:5;for(let k=2;k<u.length-2;k+=D){let $=u[k],te=a.getTangent(k/l).normalize(),fe=Math.atan2(te.z,te.x),be=new P(new Le(.1,.08,.98),x);if(be.position.set($.x,$.y-.34,$.z),be.rotation.y=-fe,this.scene.add(be),k%(D*2)===0&&$.y>.8){let Pe=new P(new ye(.05,.06,$.y-.3,8),n);Pe.position.set($.x,($.y-.3)*.5,$.z),this.scene.add(Pe);let se=new P(new Le(.34,.04,.22),n);se.position.set($.x,.02,$.z),this.scene.add(se)}}let T=new $e;T.position.set(pt(r.mouthX),0,gt(r.mouthY));let W=o[0],Y=o[1],O=Math.atan2(Y.z-W.z,Y.x-W.x);T.rotation.y=-O+Math.PI*.5;let j=new ye(.12,.16,1.85,8),N=new P(j,e);N.position.set(-.78,.92,0);let X=new P(j,e);X.position.set(.78,.92,0);let G=new P(new dt(.78,.12,8,16,Math.PI),c);G.position.set(0,1.75,0),T.add(N,X,G),this.scene.add(T)}}buildZeusGateway(){let e=new ue({color:16052456,roughness:.25,metalness:.18}),t=new ue({color:16766822,roughness:.18,metalness:.92}),n=new ue({color:7533311,emissive:new Ve(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let o=new $e;o.position.set(pt(r),0,gt(252));let a=new P(new Le(.72,.35,.72),t);a.position.y=.18;let c=new P(new ye(.24,.28,2.2,12),e);c.position.y=1.4;let l=new P(new Le(.68,.24,.68),t);l.position.y=2.55;let u=new P(new sr(.32,0),n);u.position.y=3,o.add(a,c,l,u),this.scene.add(o)}let s=new ue({color:16771453,emissive:new Ve(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let o=new P(new Le(1.15,.08,.22),s);o.position.set(pt(197)-.42,.06,gt(r)),o.rotation.y=.48;let a=new P(new Le(1.15,.08,.22),s);a.position.set(pt(197)+.42,.06,gt(r)),a.rotation.y=-.48,this.scene.add(o,a)}}buildGodStatues(){let e=new ue({color:15657180,roughness:.38,metalness:.02}),t=new ue({color:15127472,roughness:.42,metalness:.02}),n=new ue({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new ue({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new ue({color:6177574,roughness:.48,metalness:.8}),o=new ue({color:5214080,roughness:.62,metalness:.45}),a=new ue({color:9274746,roughness:.85,metalness:.02}),c=new ue({color:1709336,roughness:.22,metalness:.15}),l=new ue({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),u=new ue({color:3882308,roughness:.38,metalness:.9}),f=new ue({color:3811868,roughness:.7,metalness:.1}),h=new ue({color:13616822,roughness:.7,metalness:.03}),p=new ue({color:8017196,roughness:.42,metalness:.85}),g=(x,m,d,E)=>new P(new Yt(Math.max(x,m),d,4,10),E);for(let x of No){let m=je[x.level-1],d=new $e,E=x.level===10,b=E?1.55:2.35;d.position.set(pt(x.x),b,gt(x.y)),d.rotation.y=x.facing;let M=new ue({color:m.accent,emissive:new Ve(m.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),S=s,_=r,y=r,v=n;x.level===1?(S=c,_=new ue({color:2365986,roughness:.75,metalness:.05}),y=c,v=r):x.level===2?(S=o,_=o,y=o,v=s):x.level===3?(S=s,_=r,y=r,v=s):x.level===4?(S=s,_=n,y=r,v=n):x.level===5?(S=t,_=e,y=n,v=n):x.level===6?(S=e,_=e,y=t,v=l):x.level===7?(S=r,_=s,y=r,v=u):x.level===8?(S=e,_=t,y=t,v=n):x.level===9?(S=e,_=new ue({color:14208998,roughness:.45,metalness:.02}),y=t,v=n):x.level===10&&(S=e,_=e,y=e,v=n);let D=E?1.7:.95,T=new P(new Le(D*2.1,.22,D*2.1),h);T.position.y=-.62,d.add(T);let W=new P(new Le(D*1.8,.16,D*1.8),h);W.position.y=-.43,d.add(W);let Y=new P(new ye(D*.78,D*.86,.42,24),x.level===1||x.level===7?p:h);Y.position.y=-.14,d.add(Y);let O=new P(new dt(D*.84,.045,8,28),v);O.rotation.x=Math.PI/2,O.position.y=-.14,d.add(O);let j=new P(new dt(D*.8,.05,8,28),M);j.rotation.x=Math.PI/2,j.position.y=.08,d.add(j);let N=new $e;N.scale.setScalar(E?1.38:1.08);for(let F of[-1,1]){let L=g(.15,.13,.55,S);L.position.set(F*.17,.72,F===1?.04:-.02),N.add(L);let q=g(.12,.08,.55,S);q.position.set(F*.18,.3,F===1?.06:-.03),N.add(q);let Z=new P(new Le(.16,.08,.34),S);Z.position.set(F*.18,.05,.06),N.add(Z);let Q=new P(new dt(.08,.015,6,10),v);Q.rotation.x=Math.PI/2,Q.position.set(F*.18,.12,0),N.add(Q)}let X=new P(new Te(.3,16,12),S);X.scale.set(1.05,.7,.8),X.position.y=1.08,N.add(X);let G=[new Ce(.24,0),new Ce(.27,.12),new Ce(.25,.28),new Ce(.31,.46),new Ce(.36,.62),new Ce(.34,.74),new Ce(.22,.82),new Ce(.12,.86)],k=new P(new to(G,20),S);k.scale.z=.72,k.position.y=1.12,N.add(k);for(let F of[-1,1]){let L=new P(new Te(.15,12,10),S);L.scale.set(1.1,.75,.55),L.position.set(F*.15,1.66,.17),N.add(L)}let $=new P(new Te(.16,10,8),S);$.scale.set(.9,1.2,.45),$.position.set(0,1.36,.15),N.add($);let te=new P(new ye(.1,.12,.18,10),S);te.position.y=2.02,N.add(te);let fe=new P(new Te(.25,18,14),S);fe.scale.set(.92,1.12,1),fe.position.y=2.28,N.add(fe);let be=new P(new Te(.17,12,10),S);be.scale.set(.95,.8,.9),be.position.set(0,2.14,.06),N.add(be);let Pe=new P(new ut(.045,.13,6),S);Pe.rotation.x=Math.PI/2+.3,Pe.position.set(0,2.27,.25),N.add(Pe);let se=new P(new Le(.3,.05,.08),S);se.position.set(0,2.36,.2),N.add(se);let pe=new P(new Te(.265,14,10,0,Math.PI*2,0,Math.PI*.62),y);pe.position.set(0,2.31,-.03),pe.rotation.x=-.25,N.add(pe);for(let F of[-1,1]){let L=new P(new Te(.16,12,10),S);L.position.set(F*.4,1.86,0),N.add(L)}let Re=g(.1,.085,.42,S);Re.position.set(-.47,1.58,.02),Re.rotation.z=.18,N.add(Re);let Ue=g(.08,.065,.4,S);Ue.position.set(-.56,1.2,.16),Ue.rotation.x=-.55,N.add(Ue);let Se=new P(new Te(.085,10,8),S);Se.scale.set(.8,1.1,.6),Se.position.set(-.58,.98,.32),N.add(Se);let He=g(.1,.085,.4,S);He.position.set(.5,1.72,.05),He.rotation.z=-.9,N.add(He);let nt=g(.08,.065,.42,S);nt.position.set(.72,1.98,.16),nt.rotation.z=-.15,N.add(nt);let ze=new P(new Te(.085,10,8),S);if(ze.position.set(.76,2.22,.2),N.add(ze),x.level===6||x.level===8||x.level===9){let F=new P(new ye(.3,.5,1.75,22,1,!0),_);F.material.side=At,F.position.y=.95,N.add(F);let L=new P(new ye(.37,.31,.62,20,1,!0),_);L.scale.z=.8,L.position.y=1.55,N.add(L);for(let Z=0;Z<10;Z++){let Q=Z/10*Math.PI*2,he=new P(new ye(.025,.04,1.7,6),_);he.position.set(Math.cos(Q)*.41,.95,Math.sin(Q)*.41),he.rotation.z=-Math.cos(Q)*.11,he.rotation.x=Math.sin(Q)*.11,N.add(he)}let q=new P(new dt(.33,.035,6,20),v);q.rotation.x=Math.PI/2,q.scale.z=.82,q.position.y=1.3,N.add(q)}else{let F=new P(new ye(.32,.46,.62,18,1,!0),_);F.material.side=At,F.position.y=.86,N.add(F);for(let Z=0;Z<8;Z++){let Q=Z/8*Math.PI*2,he=new P(new Le(.05,.58,.06),_);he.position.set(Math.cos(Q)*.4,.86,Math.sin(Q)*.4),N.add(he)}let L=new P(new dt(.3,.09,8,18,Math.PI*1.1),_);L.rotation.x=Math.PI/2,L.rotation.z=.6,L.position.set(-.08,1.78,.02),L.scale.z=.8,N.add(L);let q=new P(new dt(.31,.035,6,18),v);q.rotation.x=Math.PI/2,q.position.y=1.16,N.add(q)}let Ie=(F,L,q,Z,Q,he)=>{let me=new P(new ye(Q,Q,Z,10),he);return me.position.set(F,L,q),N.add(me),me};if(x.level===1){let F=new P(new Te(.36,16,12,0,Math.PI*2,0,Math.PI*.62),_);F.position.set(0,2.36,-.05),F.scale.set(1,1.15,1.05),N.add(F);let L=new P(new ye(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),_);L.material.side=At,L.position.set(0,1.05,-.05),N.add(L);let q=new ue({color:16726554,emissive:16722440,emissiveIntensity:3});for(let Q of[-.09,.09]){let he=new P(new Te(.04,8,6),q);he.position.set(Q,2.3,.22),N.add(he)}Ie(.78,1.55,.22,2.9,.035,r);let Z=new P(new Le(.34,.05,.05),r);Z.position.set(.78,2.95,.22),N.add(Z);for(let Q of[-.15,.15]){let he=new P(new ye(.022,.022,.42,6),r);he.position.set(.78+Q,3.16,.22),N.add(he);let me=new P(new ut(.04,.16,6),M);me.position.set(.78+Q,3.44,.22),N.add(me)}}else if(x.level===2){let F=new P(new ut(.2,.5,10),y);F.rotation.x=Math.PI,F.position.set(0,2,.17),N.add(F);let L=new P(new dt(.24,.04,8,18),v);L.rotation.x=Math.PI/2,L.position.y=2.5,N.add(L);for(let Z=0;Z<5;Z++){let Q=-.9+Z*.45,he=new P(new ut(.035,.2,5),v);he.position.set(Math.sin(Q)*.24,2.6,Math.cos(Q)*.24),N.add(he)}Ie(.78,1.6,.22,3.1,.035,v);let q=new P(new Le(.5,.05,.05),v);q.position.set(.78,3.05,.22),N.add(q);for(let Z of[-.22,0,.22]){let Q=new P(new ye(.02,.02,.36,6),v);Q.position.set(.78+Z,3.24,.22),N.add(Q);let he=new P(new ut(.04,.18,6),v);he.position.set(.78+Z,3.5,.22),N.add(he)}}else if(x.level===3){let F=new P(new ye(.38,.3,.7,18),s);F.scale.z=.78,F.position.y=1.55,N.add(F);let L=new P(new Te(.29,16,12),s);L.scale.set(1,1.15,1.05),L.position.y=2.32,N.add(L);let q=new P(new Le(.06,.26,.06),s);q.position.set(0,2.24,.28),N.add(q);for(let ke of[-.13,.13]){let et=new P(new Le(.08,.24,.18),s);et.position.set(ke,2.2,.18),N.add(et)}let Z=new P(new Le(.08,.12,.5),s);Z.position.set(0,2.64,-.02),N.add(Z);let Q=new P(new Te(.2,12,8),new ue({color:9313302,roughness:.85}));Q.scale.set(.35,.9,1.9),Q.position.set(0,2.78,-.06),N.add(Q);let he=new P(new Te(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);he.rotation.x=Math.PI/2,he.scale.z=.35,he.position.set(-.66,1.25,.34),N.add(he);let me=new P(new Te(.1,10,8),n);me.position.set(-.66,1.25,.55),N.add(me),Ie(.8,1.7,.22,3.2,.028,r);let De=new P(new ut(.07,.36,8),s);De.position.set(.8,3.45,.22),N.add(De)}else if(x.level===4){let F=new P(new ye(.42,.42,.04,20),v);F.position.y=2.5,N.add(F);let L=new P(new Te(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);L.position.y=2.5,N.add(L);for(let Z of[-1,1]){let Q=new P(new Te(.16,10,6),e);Q.scale.set(1.6,.25,.6),Q.position.set(Z*.36,2.6,-.02),Q.rotation.z=Z*-.5,N.add(Q);let he=new P(new Te(.08,8,6),e);he.scale.set(1.6,.25,.6),he.position.set(Z*.26,.16,-.08),N.add(he)}Ie(.78,1.55,.22,2.4,.028,v);let q=new P(new Te(.08,10,8),v);q.position.set(.78,2.78,.22),N.add(q);for(let Z of[-1,1]){let Q=new P(new dt(.09,.022,6,12,Math.PI*1.5),v);Q.position.set(.78+Z*.05,2.55,.22),Q.rotation.y=Z*.6,N.add(Q)}}else if(x.level===5){for(let Z=0;Z<9;Z++){let Q=-.2+Z/8*(Math.PI+.4),he=new P(new ut(.035,.34,5),M);he.position.set(Math.cos(Q)*.36,2.34+Math.sin(Q)*.36,-.08),he.rotation.z=Q-Math.PI*.5,N.add(he)}let F=new P(new dt(.25,.03,6,18),n);F.rotation.x=Math.PI/2,F.position.y=2.46,N.add(F);let L=new $e;for(let Z of[-1,1]){let Q=new P(new dt(.2,.025,6,12,Math.PI),v);Q.rotation.z=Z>0?-Math.PI/2:Math.PI/2,Q.position.x=Z*.02,L.add(Q)}let q=new P(new Le(.42,.03,.03),v);q.position.y=.2,L.add(q);for(let Z=-2;Z<=2;Z++){let Q=new P(new ye(.005,.005,.36,4),l);Q.position.set(Z*.06,.02,0),L.add(Q)}L.position.set(-.6,1.1,.34),N.add(L)}else if(x.level===6){let F=new P(new dt(.18,.035,8,16,Math.PI*1.3),l);F.position.set(0,2.62,.02),F.rotation.z=-Math.PI*.65,N.add(F);let L=new P(new dt(.62,.028,8,20,Math.PI*1.2),v);L.position.set(.72,1.55,.3),L.rotation.z=-Math.PI*.6,N.add(L);let q=new P(new ye(.006,.006,1.15,4),l);q.position.set(.5,1.55,.3),N.add(q);let Z=new P(new ye(.08,.07,.6,10),r);Z.position.set(-.2,1.6,-.28),Z.rotation.z=.4,N.add(Z)}else if(x.level===7){let F=new P(new ut(.2,.46,10),y);F.rotation.x=Math.PI,F.position.set(0,2.02,.17),N.add(F);let L=new P(new ye(.22,.27,.16,12),r);L.position.y=2.52,N.add(L),Ie(.78,2,.22,1.2,.03,new ue({color:5913118,roughness:.7}));let q=new P(new Le(.5,.22,.22),u);q.position.set(.78,2.64,.22),N.add(q);let Z=new P(new Le(.4,.3,.3),u);Z.position.set(-.72,.2,.3),N.add(Z);let Q=new P(new Le(.8,.14,.28),u);Q.position.set(-.72,.42,.3),N.add(Q);let he=new P(new ut(.1,.3,8),u);he.rotation.z=Math.PI/2,he.position.set(-1.22,.42,.3),N.add(he)}else if(x.level===8){let F=new P(new Te(.28,16,12),n);F.scale.set(1,1.05,1.1),F.position.set(0,2.4,-.08),N.add(F);let L=new P(new Te(.2,12,8),new ue({color:2838428,roughness:.8}));L.scale.set(.3,.8,1.8),L.position.set(0,2.72,-.12),N.add(L);let q=new P(new ye(.5,.5,.06,24),n);q.rotation.x=Math.PI/2,q.position.set(-.66,1.2,.34),N.add(q);let Z=new P(new Te(.14,10,8),r);Z.scale.z=.5,Z.position.set(-.66,1.2,.39),N.add(Z);let Q=new $e,he=new P(new Te(.15,12,10),t);he.scale.set(.85,1.3,.85),Q.add(he);let me=new P(new Te(.11,10,8),t);me.position.y=.2,Q.add(me);for(let De of[-.05,.05]){let ke=new P(new ut(.03,.08,5),t);ke.position.set(De,.31,0),Q.add(ke);let et=new P(new Te(.03,6,6),M);et.position.set(De,.21,.09),Q.add(et)}Q.position.set(.74,2.36,.2),N.add(Q)}else if(x.level===9){let F=new P(new ye(.27,.22,.3,16),n);F.position.y=2.62,N.add(F);let L=new P(new Te(.34,14,10,0,Math.PI*2,0,Math.PI*.55),_);L.position.set(0,2.34,-.08),L.scale.set(1.05,1.1,1.1),N.add(L);for(let Q=-4;Q<=4;Q++){let he=Q*.24,me=new P(new Te(.1,8,6),Q%2===0?o:n);me.scale.set(.55,2.6,.18),me.position.set(Math.sin(he)*.62,1.95+Math.cos(he)*.36,-.34),me.rotation.z=-he,N.add(me);let De=new P(new Te(.045,6,6),new ue({color:1912698,roughness:.3,metalness:.3}));De.position.set(Math.sin(he)*.84,1.95+Math.cos(he)*.5,-.33),N.add(De)}let q=Ie(.78,1.5,.22,2.5,.028,n),Z=new P(new Te(.09,8,6),n);Z.scale.y=1.4,Z.position.set(.78,2.8,.22),N.add(Z)}else if(x.level===10){let F=new P(new Le(1.7,2.6,.22),e);F.position.set(0,1.4,-.62),N.add(F);let L=new P(new Le(1.86,.18,.3),n);L.position.set(0,2.76,-.62),N.add(L);for(let me of[-1,1]){let De=new P(new ye(.09,.11,1.2,10),e);De.position.set(me*.85,.7,-.1),N.add(De);let ke=new P(new Te(.12,10,8),n);ke.position.set(me*.85,1.36,-.1),N.add(ke);let et=new P(new Le(.16,.1,.9),e);et.position.set(me*.85,1.25,-.2),N.add(et)}let q=new P(new ut(.22,.62,12),e);q.rotation.x=Math.PI,q.position.set(0,1.98,.17),N.add(q);for(let me=0;me<3;me++){let De=new P(new Te(.07,8,6),e);De.position.set((me-1)*.1,1.78-(me===1?.08:0),.2),N.add(De)}let Z=new P(new dt(.25,.035,6,18),n);Z.rotation.x=Math.PI/2,Z.position.y=2.48,N.add(Z);let Q=new qi;Q.moveTo(0,.55),Q.lineTo(-.16,.05),Q.lineTo(-.04,.05),Q.lineTo(-.14,-.55),Q.lineTo(.18,.02),Q.lineTo(.05,.02),Q.lineTo(.16,.55),Q.closePath();let he=new P(new Zi(Q,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),M);he.position.set(.8,2.55,.22),he.rotation.z=-.2,N.add(he)}d.add(N),this.scene.add(d),this.godStatueGroups.push({group:d,baseY:b,glowMat:M,level:x.level,fig:N})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new $e,this.zeusCrownGroup.position.set(pt(197),1.35,gt(66));let e=new ue({color:16771189,emissive:new Ve(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new P(new dt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=new P(new ut(.22,.95,6),e);o.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(o)}this.scene.add(this.zeusCrownGroup);let n=new Yi({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let a=0;a<=10;a++)r.push(new z((s-1)*4+(Math.random()-.5)*2.2,4.5-a*.25,gt(40+a*32)));let o=new js(new Bt().setFromPoints(r),n.clone());this.scene.add(o),this.lightningBolts.push(o)}}buildPegasus(){this.pegasusGroup=new $e;let e=new ue({color:16183782,roughness:.32,metalness:.02}),t=new ue({color:16769658,emissive:new Ve(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new ue({color:16512746,roughness:.45,metalness:0,side:At}),s=new P(new Yt(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new P(new Te(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let o=new P(new ye(.24,.38,1.05,10),e);o.position.set(0,.62,-1.05),o.rotation.x=.52,this.pegasusGroup.add(o);let a=new P(new Te(.26,16,12),e);a.scale.set(.8,.8,1.5),a.position.set(0,1.02,-1.48),a.rotation.x=.32,this.pegasusGroup.add(a);let c=new P(new Te(.16,12,8),e);c.scale.set(.85,.75,1.2),c.position.set(0,.9,-1.82),this.pegasusGroup.add(c);for(let m of[-1,1]){let d=new P(new ut(.06,.24,6),e);d.position.set(m*.12,1.3,-1.36),d.rotation.x=-.2,this.pegasusGroup.add(d);let E=new P(new Te(.035,8,6),new ue({color:2760984,roughness:.2}));E.position.set(m*.19,1.08,-1.55),this.pegasusGroup.add(E)}for(let m=0;m<5;m++){let d=new P(new Te(.12,8,6),m%2?t:e);d.scale.set(.45,1.6,.9),d.position.set(0,.95-m*.1,-.72-m*.12),d.rotation.x=.7,this.pegasusGroup.add(d)}let l=new ye(.1,.08,.85,8),u=new ye(.09,.11,.16,8),f=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[m,d,E,b]of f){let M=new P(l,e);M.position.set(m,d,E),M.rotation.x=b;let S=new P(u,t);S.position.y=-.44,M.add(S),this.pegasusGroup.add(M)}this.pegasusTail=new $e,this.pegasusTail.position.set(0,.1,.92);let h=new P(new Te(.22,10,8),e);h.scale.set(.8,.7,3.2),h.rotation.x=Math.PI*.62,h.position.set(0,-.18,.62),this.pegasusTail.add(h),this.pegasusGroup.add(this.pegasusTail);let p=m=>{let d=new $e;d.position.set(m*.36,.36,-.25);for(let M=0;M<4;M++){let S=1.65-M*.14,_=new P(new Te(.5,10,6),n);_.scale.set(S,.07,.36),_.position.set(m*(S*.5),0,M*.28-.25),_.rotation.y=m*(-.12-M*.08),d.add(_)}let E=new P(new Le(1.75,.13,.16),t);E.position.set(m*.85,.04,-.36),d.add(E);let b=new $e;b.position.set(m*1.62,0,-.2);for(let M=0;M<5;M++){let S=1.85-M*.22,_=new P(new Te(.5,10,6),M===0?t:n);_.scale.set(S,.055,.3),_.position.set(m*(S*.5),0,M*.24-.15),_.rotation.y=m*(-.2-M*.12),b.add(_)}return d.add(b),this.pegasusGroup.add(d),{inner:d,outer:b}},g=p(-1),x=p(1);this.pegasusWingLInner=g.inner,this.pegasusWingLOuter=g.outer,this.pegasusWingRInner=x.inner,this.pegasusWingROuter=x.outer,this.pegasusAuraLight=new xi(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(pt(260),3.4,gt(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new ue({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new ue({color:16769126,emissive:new Ve(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Te(9.5*Kt,40,28),t=new Tn(9.5*Kt*1.15,16);t.rotateX(-Math.PI/2);let n=new Mt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new P(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let o=new P(t,n);o.position.y=.03,o.visible=!1,this.scene.add(o),this.ballShadowPool.push(o)}}placeBeam(e,t,n,s,r,o,a,c,l){let u=r-t,f=o-n,h=a-s,p=Math.max(.2,Math.hypot(u,f,h));e.visible=!0,e.position.set((t+r)/2,(n+o)/2,(s+a)/2),e.scale.set(c,p,l),e.quaternion.setFromUnitVectors(new z(0,1,0),new z(u/p,f/p,h/p))}buildGodPowerFX(){let e=(r,o)=>new Mt({color:r,transparent:!0,opacity:o,blending:It,depthWrite:!1,side:At});this.attackBeamMat=e(6221567,.9),this.attackBeam=new P(new ye(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new P(new ye(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new P(new Te(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new $e;let t=new Mt({color:14221298,transparent:!0,opacity:.95,blending:It,depthWrite:!1}),n=new P(new ye(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new P(new ut(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new Mt({color:14089215,transparent:!0,opacity:.95,blending:It,depthWrite:!1}),this.attackBolt=new P(new ye(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new xi(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new Bt;t.setAttribute("position",new jt(this.powerPos,3)),t.setAttribute("pcolor",new jt(this.powerCol,3)),t.setAttribute("psize",new jt(this.powerSize,1)),t.setAttribute("palpha",new jt(this.powerAlpha,1));let n=new Wn({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:It});this.powerPts=new Vr(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(c,l)=>new Mt({color:c,transparent:!0,opacity:l,blending:It,depthWrite:!1,side:At});this.powerJetMat=new Mt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:At}),this.powerJet=new P(new ye(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new Mt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:It}),this.powerJetCore=new P(new ye(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let c=0;c<4;c++){let l=s(r[c],.55-c*.06);this.powerFlameMats.push(l)}for(let c=0;c<28;c++){let l=c%4,u=new P(new ut(1,1,9,1,!0),this.powerFlameMats[l]);u.visible=!1,u.renderOrder=21+l,this.scene.add(u),this.powerFlames.push(u)}for(let c=0;c<4;c++){let l=new Mt({color:c%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:At,blending:It}),u=new P(new Dt(1,.22,24,1),l);u.visible=!1,u.renderOrder=22,this.scene.add(u),this.powerRibbons.push(u),this.powerRibbonMats.push(l)}this.powerShieldMat=s(16765286,.8),this.powerShield=new P(new dt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let o=48;this.powerBoltPos=new Float32Array(o*3);let a=new Bt;a.setAttribute("position",new jt(this.powerBoltPos,3)),this.powerBoltGlowMat=new Yi({color:5032191,transparent:!0,opacity:.55,blending:It,depthWrite:!1}),this.powerBoltGlow=new er(a,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new Yi({color:15924991,transparent:!0,opacity:1,blending:It,depthWrite:!1}),this.powerBoltLine=new er(a,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new P(new ye(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,o,a){let c=r-t,l=o-n,u=a-s;e.position.set((t+r)/2,(n+o)/2,(s+a)/2),e.quaternion.setFromUnitVectors(new z(0,1,0),new z(c,l,u).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=pt(t.originX),o=gt(t.originY),a=n===10?5:4.4,c=pt(t.targetX),l=gt(t.targetY),u=1,f=t.phase==="charge",h=t.progress;!f&&(n===2||n===4||n===6)&&(c=pt(t.projX),n===6&&(l=gt(t.projY)));let p=f?.12:Math.min(1,.25+h*3),g=r+(c-r)*p,x=a+(u-a)*p,m=o+(l-o)*p,d=f?.8:Math.max(.2,1-Math.max(0,h-.6)*2),E=g-r,b=m-o,M=Math.max(.001,Math.hypot(E,b)),S=-b/M,_=E/M,y=i.POWER_N,v=0,D=(N,X,G,k,$,te,fe,be)=>{v>=y||(this.powerPos[v*3]=N,this.powerPos[v*3+1]=X,this.powerPos[v*3+2]=G,this.powerCol[v*3]=k,this.powerCol[v*3+1]=$,this.powerCol[v*3+2]=te,this.powerSize[v]=fe,this.powerAlpha[v]=be,v++)},T=(N,X)=>{let G=Math.sin(N*12.9898+X*78.233)*43758.5453;return G-Math.floor(G)},W=n===1||n===3||n===5||n===7;if(W){let X=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let k=0;k<7;k++){let $=k/7,te=Math.min(1,(k+1.6)/7);for(let fe=0;fe<4;fe++){let be=this.powerFlames[k*4+fe],Pe=.8+.2*Math.sin(s*23+k*1.7+fe)+.08*Math.sin(s*41+k*3.1),se=Math.sin(s*13+k*2.2+fe)*.18*($+.3),pe=r+(g-r)*$,Re=a+(x-a)*$+Math.sin(s*9+k)*.12,Ue=o+(m-o)*$,Se=r+(g-r)*te,He=a+(x-a)*te,nt=o+(m-o)*te;this.orientAlong(be,pe+S*se,Re,Ue+_*se,Se+S*se,He,nt+_*se);let ze=Math.max(.3,Math.hypot(Se-pe,He-Re,nt-Ue)),Qe=(.55+te*1.25)*(1-fe*.22)*Pe;be.scale.set(Qe,ze,Qe),be.visible=p>.05}}for(let k=0;k<4;k++){this.powerFlameMats[k].opacity=(.5-k*.05)*d;let $=new Ve(this.powerFlameMats[k].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let G=f?30:150;for(let k=0;k<G;k++){let $=.55+T(k,1)*.6,te=(s*$+T(k,2))%1,fe=.25+te*1.3,be=(T(k,3)-.5)*2*fe,Pe=(T(k,4)-.5)*2*fe,se=te*te*(1.2+T(k,5)*2.2),pe=r+(g-r)*te+S*be*.7+Pe*.3,Re=o+(m-o)*te+_*be*.7,Ue=a+(x-a)*te+se+(T(k,6)-.5)*.6,Se=1-te,He=n===7&&T(k,7)>.6;D(pe,Ue,Re,1,He?.95:.45+Se*.5,He?.6:.08+Se*.25,(He?.35:.55)+T(k,8)*.5,(.9-te*.6)*d)}if(!f&&h>.2)for(let k=0;k<40;k++){let $=T(k,9)*Math.PI*2,te=(s*2.2+T(k,10))%1*2.6;D(c+Math.cos($)*te,u+te*.6+T(k,11)*1.2,l+Math.sin($)*te,1,.55+T(k,12)*.4,.15,.7+T(k,13)*.6,.8*d)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,a,o,g,x,m,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,a+.05,o,g,x+.05,m,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*d,this.powerJetCoreMat.opacity=.8*d);let N=f?30:170;for(let X=0;X<N;X++){let G=.8+T(X,1)*.7,k=(s*G+T(X,2))%1,$=T(X,3)>.45,te=.3+k*1.1,fe=(T(X,4)-.5)*2*te,be=Math.sin(k*Math.PI)*(.4+T(X,5)*1),Pe=r+(g-r)*k+S*fe,se=o+(m-o)*k+_*fe,pe=a+(x-a)*k+be+(T(X,6)-.5)*.5;$?D(Pe,pe,se,.92,.98,1,.5+T(X,7)*.6,(.85-k*.3)*d):D(Pe,pe,se,.25,.65+T(X,8)*.25,1,.6+T(X,7)*.7,(.8-k*.3)*d)}if(!f)for(let X=0;X<50;X++){let G=T(X,9)*Math.PI*2,k=(s*1.8+T(X,10))%1,$=k*3,te=u+Math.sin(k*Math.PI)*(1.5+T(X,11)*1.5);D(c+Math.cos(G)*$,te,l+Math.sin(G)*$*.8,.85,.95,1,.55+T(X,12)*.6,(1-k)*d)}}else if(n===4){let N=Math.max(.3,Math.hypot(g-r,m-o));for(let X=0;X<this.powerRibbons.length;X++){let G=this.powerRibbons[X];this.orientAlong(G,r,a-.6+X*.4,o,g,x+.2+X*.25,m),G.rotateY(Math.PI/2+X*.8+s*(3+X)),G.scale.set(N,1+X*.3,1);let k=G.geometry.getAttribute("position");for(let $=0;$<k.count;$++){let te=k.getX($);k.setZ($,Math.sin(te*9+s*14+X*1.6)*.45)}k.needsUpdate=!0,G.visible=p>.05,this.powerRibbonMats[X].opacity=.5*d}for(let X=0;X<(f?20:90);X++){let G=(s*1.3+T(X,2))%1,k=G*14+X,$=.4+G*1;D(r+(g-r)*G+Math.cos(k)*$*S,a+(x-a)*G+Math.sin(k)*$,o+(m-o)*G+Math.cos(k)*$*_,.9,1,.96,.35+T(X,3)*.3,.6*d)}}else if(n===6){if(!f){this.attackArrow.visible=!0,this.attackArrow.position.set(c,1.7,l),this.attackArrow.scale.setScalar(1.6);let N=c-r,X=l-o;this.attackArrow.rotation.y=Math.atan2(-X,N)+Math.PI,this.placeBeam(this.powerArrowTrail,r,a,o,c,1.7,l,1,1),this.powerArrowTrailMat.opacity=.45*d}for(let N=0;N<(f?16:70);N++){let X=f?T(N,1)*.15:T(N,1),G=.4+.6*Math.abs(Math.sin(s*9+N));D(r+(c-r)*X+(T(N,2)-.5)*.6,a+(1.7-a)*X+(T(N,3)-.5)*.6,o+(l-o)*X+(T(N,4)-.5)*.6,.85,1,.95,.25+T(N,5)*.35,G*.8*d)}}else if(n===8){let N=pt(197),X=gt(525);this.powerShield.visible=!0,this.powerShield.position.set(N,.6,X+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let G=f?.5+h*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(G*1.25,G,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*d;for(let k=0;k<80;k++){let $=Math.PI*.025+T(k,1)*Math.PI*.95,te=2.4*G+(T(k,2)-.5)*.5;D(N+Math.cos($)*te*1.25,.6+Math.sin($)*te,X+.4+(T(k,3)-.5)*.4,1,.85,.4,.3+T(k,4)*.4,(.5+.5*Math.sin(s*8+k))*d)}}else if(n===9){let N=f?r:c,X=f?o:l,G=f?a:1.8;for(let k=0;k<200;k++){let $=T(k,1),te=$*Math.PI*7+s*(5+T(k,2)*3)+k*.3,fe=(.3+$*3)*(f?.5:1),be=T(k,3)>.6,Pe=N+Math.cos(te)*fe,se=X+Math.sin(te)*fe,pe=G+($-.3)*3.2+Math.sin(s*6+k)*.15;be?D(Pe,pe,se,1,.82,.35,.35+T(k,4)*.4,.85*d):D(Pe,pe,se,.72,.35,1,.5+T(k,4)*.6,.8*d)}}else if(n===10){let X=Math.sin(s*47)>-.6?1:.35,G=r,k=a+2,$=o,te=f?r+(c-r)*.2:c,fe=f?o+(l-o)*.2:l,be=f?a:u,Pe=0,se=[];for(let pe=0;pe<14;pe++){let Re=(pe+1)/14,Ue=pe===13?0:1.1,Se=Math.floor(s*24),He=r+(te-r)*Re+(T(pe,Se)-.5)*2*Ue,nt=o+(fe-o)*Re+(T(pe+50,Se)-.5)*2*Ue,ze=j(a,be,Re)+(pe===13?0:(T(pe+90,Se)-.5)*.8);this.powerBoltPos[Pe++]=G,this.powerBoltPos[Pe++]=k,this.powerBoltPos[Pe++]=$,this.powerBoltPos[Pe++]=He,this.powerBoltPos[Pe++]=ze,this.powerBoltPos[Pe++]=nt,pe>2&&pe<12&&pe%3===0&&se.push(He,ze,nt,pe),G=He,k=ze,$=nt}for(let pe=0;pe<se.length&&Pe<this.powerBoltPos.length-12;pe+=4){let Re=se[pe],Ue=se[pe+1],Se=se[pe+2],He=se[pe+3];for(let nt=0;nt<3;nt++){let ze=Re+(T(He+nt,pe)-.3)*2.2,Qe=Ue-.8-T(nt,He)*.6,Ie=Se+(T(He+nt+7,pe)-.5)*2.2;this.powerBoltPos[Pe++]=Re,this.powerBoltPos[Pe++]=Ue,this.powerBoltPos[Pe++]=Se,this.powerBoltPos[Pe++]=ze,this.powerBoltPos[Pe++]=Qe,this.powerBoltPos[Pe++]=Ie,Re=ze,Ue=Qe,Se=Ie}}for(;Pe<this.powerBoltPos.length;)this.powerBoltPos[Pe]=G,Pe++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=X*d,this.powerBoltGlowMat.opacity=.55*X*d;for(let pe=0;pe<60;pe++){let Re=T(pe,1);D(r+(te-r)*Re+(T(pe,2)-.5)*2.4,j(a,be,Re)+(T(pe,3)-.5)*2,o+(fe-o)*Re+(T(pe,4)-.5)*2.4,.75,.92,1,.3+T(pe,5)*.4,X*d*T(pe,6))}}for(let N=v;N<y;N++)this.powerAlpha[N]=0;let Y=this.powerPts.geometry;Y.getAttribute("position").needsUpdate=!0,Y.getAttribute("pcolor").needsUpdate=!0,Y.getAttribute("psize").needsUpdate=!0,Y.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let O=this.powerPts.material;O.uniforms.uScale.value=700,this.attackLight.position.set(f?r:c,f?a:3,f?o:l),this.attackLight.intensity=(f?40:80)*d,this.attackLight.color.setHex(W?16742954:n===2?4245759:n===9?12611839:14678271);function j(N,X,G){return N+(X-N)*G}}buildSisyphus(){let e=new ue({color:14471096,roughness:.5,metalness:.02}),t=new ue({color:11116687,roughness:.78,metalness:.02}),n=new ue({color:10129535,roughness:.85}),s=new ue({color:11569733,roughness:.38,metalness:.85}),r=new $e,o=776*.5;r.position.set(pt(o),0,gt(2470));let a=new $e;r.add(a);let c=new P(new ye(.42,.5,.5,10),t);c.position.y=1.25,a.add(c);let l=new P(new ye(.62,.42,1.15,12),e);l.position.y=2,a.add(l);let u=new P(new ye(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);u.position.y=2.05,u.rotation.y=.6,a.add(u);let f=new P(new ye(.5,.66,.8,12,1,!0),t);f.position.y=.95,a.add(f);let h=new P(new dt(.47,.07,6,16),s);h.rotation.x=Math.PI/2,h.position.y=1.45,a.add(h);let p=new P(new Te(.36,14,12),e);p.position.y=2.85,a.add(p);let g=new P(new Te(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);g.position.y=2.9,a.add(g);let x=new P(new ut(.22,.42,8),n);x.position.set(0,2.58,-.22),x.rotation.x=Math.PI,a.add(x);let m=y=>{let v=new $e;v.position.set(y*.66,2.45,0);let D=new P(new Yt(.19,.62,4,8),e);D.position.y=-.42,v.add(D);let T=new P(new Yt(.16,.6,4,8),e);T.position.set(0,-.78,-.38),T.rotation.x=-.9,v.add(T);let W=new P(new Te(.17,8,8),e);return W.position.set(0,-.95,-.72),v.add(W),a.add(v),v};this.sisyphusArmL=m(-1),this.sisyphusArmR=m(1);let d=y=>{let v=new $e;v.position.set(y*.24,1.1,0);let D=new P(new Yt(.2,.8,4,8),e);D.position.y=-.55,v.add(D);let T=new P(new Le(.3,.14,.5),n);return T.position.set(0,-1.02,-.1),v.add(T),r.add(v),v};this.sisyphusLegL=d(-1),this.sisyphusLegR=d(1);let E=new ue({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),b=new ps(.95,2),M=b.getAttribute("position");for(let y=0;y<M.count;y++){let v=M.getX(y),D=M.getY(y),T=M.getZ(y),W=1+.09*Math.sin(v*7.1+D*3.3)*Math.cos(T*5.7-D*2.1)+.05*Math.sin(T*11+v*4);M.setXYZ(y,v*W,D*W*.92,T*W)}b.computeVertexNormals();let S=new P(b,E);S.position.set(0,1.05,-1.75),r.add(S);let _=new P(new ye(.8,.95,.18,14),new ue({color:6116940,roughness:.9}));_.position.set(0,.09,-1.75),r.add(_),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=a}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,o=776*.5,a=n*.9,c=.12+n*.25;if(s>0){let f=1-s;a=-Math.sin(f*Math.PI)*2.4,c=.45-f*.15}else r>0&&(a=0,c=.1);this.sisyphusGroup.position.set(pt(312),0,gt(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-c,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let l=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=l,this.sisyphusLegR.rotation.x=-l;let u=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(u-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(u-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=oi[Sr],t=new ue({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new ue({color:11565637,roughness:.38,metalness:.85}),s=new ue({color:7168600,roughness:.42,metalness:.9}),r=new ue({color:13616301,roughness:.8}),o=new $e;o.position.set(pt(e.x),0,gt(e.y));let a=new P(new Hn(1,1),t);a.scale.set(.75,1.7,.6),a.position.set(0,1.6,-.55),o.add(a);let c=new $e;c.position.set(0,0,.25);let l=new P(new ye(.3,.24,.95,10),n);l.position.y=1.75,c.add(l);let u=new P(new ye(.27,.34,.45,10),r);u.position.y=1.15,c.add(u);let f=new P(new Te(.24,12,10),n);f.position.y=2.45,c.add(f);let h=new P(new Te(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new ue({color:2825234,roughness:.8}));h.position.y=2.48,c.add(h);for(let D of[-1,1]){let T=new P(new Yt(.09,.7,3,6),n);T.position.set(D*.62,2.12,-.1),T.rotation.z=D*1.25,c.add(T);let W=new P(new Yt(.11,.8,3,6),n);W.position.set(D*.14,.55,0),c.add(W)}for(let D=0;D<3;D++){let T=new P(new dt(.33,.045,6,14),s);T.rotation.x=Math.PI/2,T.rotation.y=.25*D,T.position.y=1.5+D*.26,c.add(T)}for(let D of[-1,1]){let T=new P(new ye(.035,.035,.7,6),s);T.position.set(D*.75,2.35,-.35),T.rotation.x=1.1,T.rotation.z=D*.5,c.add(T)}o.add(c),this.scene.add(o),this.prometheusGroup=o;let p=new ue({color:4861462,roughness:.75,metalness:0}),g=new ue({color:9068076,roughness:.7}),x=new ue({color:14206884,roughness:.7}),m=new ue({color:15909424,roughness:.4}),d=new $e,E=new P(new Te(.28,10,8),p);E.scale.set(.8,.7,1.5),d.add(E);let b=new P(new Te(.17,12,10),x);b.position.set(0,.12,.42),d.add(b);let M=new P(new Te(.2,10,8),g);M.scale.set(.8,.7,1),M.position.set(0,-.08,.18),d.add(M);for(let D of[-1,1]){let T=new P(new Te(.035,6,6),new ue({color:15909424,roughness:.3}));T.position.set(D*.1,.16,.52),d.add(T)}let S=new P(new Te(.2,8,6),x);S.scale.set(.9,.15,1.4),S.position.set(0,0,-.62),d.add(S);let _=new P(new ut(.07,.24,6),m);_.position.set(0,.08,.62),_.rotation.x=Math.PI/2,d.add(_);let y=new P(new Le(.3,.04,.4),g);y.position.set(0,.02,-.55),d.add(y);let v=D=>{let T=new $e;T.position.set(D*.18,.08,0);let W=new P(new Te(.36,10,6),p);W.scale.set(1.05,.1,.62),W.position.x=D*.38,T.add(W);for(let Y=0;Y<5;Y++){let O=new P(new Te(.2,8,5),Y%2?g:p);O.scale.set(1.9-Y*.12,.07,.28),O.position.set(D*(.95+Y*.02),-.01,.16-Y*.09),O.rotation.y=D*(.1+Y*.12),T.add(O)}return d.add(T),T};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(d),this.eagleGroup=d}updatePrometheus(e,t){let n=oi[Sr],s=e.prometheusFlash||0,r=e.prometheusPeck||0,o=e.time,a=(Math.sin(o*1.3)+1)*.5,c=o*1.6,l=2.6-a*1.55-r*.4,u=pt(n.x),f=gt(n.y),h=u+Math.cos(c)*l,p=f+Math.sin(c)*l*.8,g=3.4-a*1.3+Math.sin(o*5)*.12+s*.8;this.eagleGroup.position.set(h,g,p),this.eagleGroup.rotation.y=-c+Math.PI;let x=Math.sin(o*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-x,this.eagleWingR.rotation.z=x,this.eagleGroup.rotation.x=a>.7?Math.sin(o*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(o*40)*.05*s:0}buildLabyrinthSink(){let e=new $e;e.position.set(pt(hn.x),0,gt(hn.y));let t=hn.r*Kt,n=new P(new Tn(t,28),new Mt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new Mt({color:14725184,transparent:!0,opacity:.95,blending:It,depthWrite:!1});let s=new P(new dt(t+.06,.07,8,32),new ue({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let o=0;o<=60;o++){let a=o/60,c=a*Math.PI*5,l=t*(1-a*.9);r.push(new z(Math.cos(c)*l,.04,Math.sin(c)*l))}this.labyrinthSpiral=new P(new Vn(new gi(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new sr(.16,0);for(let t=0;t<56;t++){let n=new Mt({color:16771200,transparent:!0,opacity:0}),s=new P(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}projVec=new z;projectPlayfield(e,t,n=0){let s=this.projVec.set(pt(e),n,gt(t));return s.project(this.camera),{x:(s.x*.5+.5)*this.lastW,y:(-s.y*.5+.5)*this.lastH,visible:s.z>-1&&s.z<1}}spawnBurst(e,t,n,s=8,r=3.5){for(let o=0;o<s;o++){let a=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,a.mesh.position.set(pt(e),.7+Math.random()*.6,gt(t));let c=Math.random()*Math.PI*2,l=2.2+Math.random()*5.2;a.vx=Math.cos(c)*l,a.vy=r+Math.random()*4.5,a.vz=Math.sin(c)*l,a.maxLife=.35+Math.random()*.32,a.life=a.maxLife;let u=a.mesh.material;u.color.setHex(n),u.opacity=1,a.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=je[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=gt(e.camY);this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let h=0;h<this.realmGateMats.length;h++){let p=h===e.activeRealm-1;this.realmGateMats[h].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let h=0;h<e.flippers.length&&h<this.flipperGroups.length;h++)this.flipperGroups[h].rotation.y=-e.flippers[h].angle;for(let h=0;h<this.bumperMeshes.length;h++){let p=this.bumperMeshes[h],g=e.bumperFlash[h]||0,x=1+g*.16;p.group.scale.set(x,1+g*.12,x),p.ringMat.emissiveIntensity=1.25+g*3.8,p.capMat.emissiveIntensity=.8+g*3.2}for(let h=0;h<this.targetMeshes.length;h++){let p=this.targetMeshes[h],g=e.targetDown[h],x=e.targetFlash[h]||0,m=g?-.32:p.baseY;p.group.position.y+=(m-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+x*3.5}for(let h=0;h<this.slingMats.length;h++)this.slingMats[h].emissiveIntensity=1+(e.slingFlash[h]||0)*4;for(let h of this.boostMeshes)h.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let h=0;h<this.rampMats.length;h++){let p=e.rampFlash[h]||0;this.rampMats[h].emissiveIntensity=1.35+Math.sin(e.time*5.5+h)*.35+p*3.5}for(let h of this.zeusGateMats)h.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let h=0;h<this.godStatueGroups.length;h++){let p=this.godStatueGroups[h],g=e.godFlash[h]||0,x=e.activeRealm===p.level,m=e.godAttack,d=!!m&&m.level===p.level&&m.phase!=="idle",E=d&&m.phase==="charge",b=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+h)*.14+g*.25+(d?.55+(E?b*.35:.2):0),p.fig){let M=d?.32:0;p.fig.rotation.x+=(M-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(d?1.12+(E?b*.08:0):1)}p.glowMat.emissiveIntensity=(x?2.1:1.1)+g*3.2+(d?4.5+b*4:0),p.glowMat.emissive.setHex(E?16765514:je[p.level-1].primary)}for(let h=0;h<this.checkpointMeshes.length;h++){let p=this.checkpointMeshes[h],g=e.checkpointArmed[h],x=e.checkpointFlash[h]||0;p.bar.visible=g||x>.02,p.mat.opacity=g?.58+Math.sin(e.time*5+h)*.16:x*.9,p.mat.emissiveIntensity=(g?1.5:.4)+x*4}this.plungerRod.position.z=gt(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let c=e.lightningFlash;this.summitLight.intensity=30+c*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,c));for(let h=0;h<this.lightningBolts.length;h++){let p=this.lightningBolts[h].material;p.opacity=c>.05?Math.min(1,c*(.7+.3*Math.sin(e.time*50+h*2))):0}let l=e.pegasus;this.pegasusGroup.position.set(pt(l.x),l.z,gt(l.y)),this.pegasusGroup.rotation.y=l.heading,this.pegasusGroup.rotation.z=Math.sin(l.wingPhase*.5)*(l.active?.14:.08),this.pegasusGroup.rotation.x=l.active?.16:.04;let u=Math.sin(l.wingPhase)*(l.active?.72:.46),f=Math.sin(l.wingPhase-.75)*(l.active?.58:.36);this.pegasusWingLInner.rotation.z=-u,this.pegasusWingLOuter.rotation.z=-f,this.pegasusWingRInner.rotation.z=u,this.pegasusWingROuter.rotation.z=f,this.pegasusTail.rotation.x=Math.sin(l.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=l.active?44:18+l.charge*6,l.active&&Math.random()<.75&&this.spawnBurst(l.x+(Math.random()-.5)*26,l.y+18,16771189,1,1.4);for(let h=0;h<this.ballPool.length;h++){let p=this.ballPool[h],g=this.ballShadowPool[h];if(h<e.balls.length){let x=e.balls[h],m=x.z!==void 0&&x.z>.5?x.z:x.pegasusCarry?1.85:x.odysseyCarry?.92:9.5*Kt;p.visible=!0,p.material=x.gold||x.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(pt(x.x),m,gt(x.y)),g.visible=!0,g.position.set(pt(x.x)+m*.18,.03,gt(x.y)+m*.22)}else p.visible=!1,g.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v12.update(e,t);for(let h of this.sparks){if(h.life<=0)continue;if(h.life-=t,h.life<=0){h.mesh.visible=!1;continue}h.vy-=12*t,h.mesh.position.x+=h.vx*t,h.mesh.position.y=Math.max(.1,h.mesh.position.y+h.vy*t),h.mesh.position.z+=h.vz*t,h.mesh.rotation.x+=8*t,h.mesh.rotation.y+=6*t;let p=h.life/h.maxLife;h.mesh.material.opacity=p,h.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var Cf="wrath_quest_save_v13",Pf="wrath_quest_mode_v13",Ql=[{id:"might",name:"Olympian Might",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+base hit damage (${25+i*6} dmg)`},{id:"dash",name:"Hero Dash",icon:"\u2604",max:5,costs:[25,50,90,150,240],desc:i=>`+dash force & shorter cooldown (${(2.2*Math.pow(.94,i)).toFixed(2)}s)`},{id:"hearts",name:"Aegis Hearts",icon:"\u2665",max:3,costs:[40,90,170],desc:i=>`+${i} starting heart${i===1?"":"s"} / drain shield`},{id:"midas",name:"Midas Touch",icon:"\u25C9",max:5,costs:[30,60,110,180,280],desc:i=>`+Drachma multiplier (x${(1+i*.25).toFixed(2)})`}];function mE(){return{drachmas:0,upgrades:{might:0,dash:0,hearts:0,midas:0},bestFloor:1,wins:0}}function _s(){let i=mE();try{let e=window.localStorage.getItem(Cf);if(!e)return i;let t=JSON.parse(e);if(t&&typeof t=="object"){Number.isFinite(t.drachmas)&&(i.drachmas=Math.max(0,Math.floor(t.drachmas))),Number.isFinite(t.bestFloor)&&(i.bestFloor=Math.max(1,Math.min(10,Math.floor(t.bestFloor)))),Number.isFinite(t.wins)&&(i.wins=Math.max(0,Math.floor(t.wins)));let n=t.upgrades||{};for(let s of Ql){let r=n[s.id];Number.isFinite(r)&&(i.upgrades[s.id]=Math.max(0,Math.min(s.max,Math.floor(r))))}}}catch{}return i}function bo(i){try{window.localStorage.setItem(Cf,JSON.stringify(i))}catch{}}function Gh(){try{return window.localStorage.getItem(Pf)==="classic"?"classic":"quest"}catch{return"quest"}}function If(i){try{window.localStorage.setItem(Pf,i)}catch{}}function kh(i,e){let t=Ql.find(n=>n.id===i);return e>=t.max?null:t.costs[e]}var jl=[{id:"zeus",god:"ZEUS",name:"Chain Lightning",icon:"\u26A1",color:"#7fd8ff",short:"ZEUS",desc:"Hits arc to 2 nearby enemies for bonus damage"},{id:"poseidon",god:"POSEIDON",name:"Tidal Wave",icon:"\u{1F30A}",color:"#3fb8ff",short:"POSEIDON",desc:"Flipper hits release a shockwave damaging nearby foes"},{id:"ares",god:"ARES",name:"Fury",icon:"\u{1F525}",color:"#ff6a2a",short:"ARES",desc:"+40% ball damage and a fiery trail"},{id:"athena",god:"ATHENA",name:"Aegis",icon:"\u{1F6E1}",color:"#ffd166",short:"ATHENA",desc:"Bottom-drain Shield \u2014 saves the ball once per floor"},{id:"hermes",god:"HERMES",name:"Wings",icon:"\u{1FABD}",color:"#ffe27a",short:"HERMES",desc:"-30% Dash cooldown & stronger Dash strike"},{id:"apollo",god:"APOLLO",name:"Sunburst",icon:"\u2600",color:"#ffb733",short:"APOLLO",desc:"+50% Drachma drops & restores +1 Heart"}],So=[{floor:1,realm:"HADES",title:"UNDERWORLD",foes:["Shade","Shade","Shade"],boss:"Cerberus",bossIcon:"\u{1F415}",foeIcon:"\u{1F47B}"},{floor:2,realm:"POSEIDON",title:"ABYSSAL SEA",foes:["Sea Serpent","Sea Serpent","Sea Serpent"],boss:"Sea Serpent King",bossIcon:"\u{1F40D}",foeIcon:"\u{1F40D}"},{floor:3,realm:"ARES",title:"WAR FORGE",foes:["Warhound","Warhound","Warhound"],boss:"Cyclops",bossIcon:"\u{1F441}",foeIcon:"\u{1F43A}"},{floor:4,realm:"HERMES",title:"WIND LANES",foes:["Harpy","Harpy","Harpy"],boss:"Minotaur",bossIcon:"\u{1F402}",foeIcon:"\u{1F985}"},{floor:5,realm:"APOLLO",title:"SUN CHARIOT",foes:["Hydra Spawn","Hydra Spawn","Hydra Spawn"],boss:"Lernaean Hydra",bossIcon:"\u{1F409}",foeIcon:"\u{1F432}"},{floor:6,realm:"ARTEMIS",title:"MOON HUNT",foes:["Gorgon Sister","Gorgon Sister","Gorgon Sister"],boss:"Medusa",bossIcon:"\u{1F40D}",foeIcon:"\u{1F5FF}"},{floor:7,realm:"HEPHAESTUS",title:"VOLCANO ANVIL",foes:["Warhound","Warhound","Bronze Bull"],boss:"Bronze Talos",bossIcon:"\u{1F916}",foeIcon:"\u{1F43A}"},{floor:8,realm:"ATHENA",title:"OWL SANCTUARY",foes:["Titan Spawn","Titan Spawn","Titan Spawn"],boss:"Titan",bossIcon:"\u{1F5FF}",foeIcon:"\u{1F5FF}"},{floor:9,realm:"HERA",title:"STORM THRONE",foes:["Olympian Guardian","Olympian Guardian","Olympian Guardian"],boss:"Guardian Captain",bossIcon:"\u{1F6E1}",foeIcon:"\u{1F6E1}"},{floor:10,realm:"ZEUS",title:"OLYMPUS SUMMIT",foes:["Storm Guardian","Storm Guardian","Storm Guardian"],boss:"Zeus's Avatar",bossIcon:"\u26A1",foeIcon:"\u26A1"}];function To(){return{active:!1,floor:1,phase:"combat",phaseT:0,enemies:[],nextEnemyId:1,gateOpen:!1,gateShatter:0,dashCd:0,dashFlash:0,dashBallId:null,dashTargetId:-1,dashToGate:!1,dashTx:0,dashTy:0,dashT:0,blessings:{zeus:0,poseidon:0,ares:0,athena:0,hermes:0,apollo:0},picker:[],hearts:0,maxHearts:0,shieldReady:!1,runDrachmas:0,floats:[],fx:[],kills:0,trailT:0,flipperLatch:[],flipperWaveCd:0,callout:"",calloutSub:"",calloutT:0,paused:!1}}function gE(i){return je[Math.max(0,Math.min(9,i-1))].yTop}function Lf(i){return je[Math.max(0,Math.min(9,i-1))].yBot}var Hf=2e3;function wo(i){return Hf}function xE(i,e){if(i>=10)return 36;let t=1/0;for(let n of e)t=Math.min(t,n.y);return Number.isFinite(t)||(t=gE(i)),Math.max(44,t-95)}function yE(i){let e=[];return oi.forEach((t,n)=>{t.realm===i&&e.push({x:t.x,y:t.y,bumper:n,target:-1,r:t.r})}),ai.forEach((t,n)=>{t.realm===i&&t.kind!=="crown"&&e.push({x:t.x,y:t.y,bumper:-1,target:n,r:16})}),e}var EE={1:[{x:197,y:2110},{x:80,y:2240},{x:314,y:2240}],4:[{x:197,y:1560},{x:88,y:1645},{x:306,y:1645},{x:197,y:1690}],7:[{x:197,y:840},{x:80,y:900},{x:314,y:900}],9:[{x:197,y:330},{x:80,y:420},{x:314,y:420}],10:[{x:197,y:66},{x:197,y:200},{x:150,y:110},{x:244,y:110}]};function zh(i,e){let t=So[e-1];i.floor=e,i.phase="combat",i.phaseT=0,i.gateOpen=!1,i.gateShatter=0,i.enemies=[];let n=yE(e),s=(EE[e]||[]).map(g=>({x:g.x,y:g.y,bumper:-1,target:-1,r:16})),r=[...n];for(let g of s)r.length<4&&r.push(g);let o=0,a=1/0;r.forEach((g,x)=>{let m=Math.abs(g.x-197)+(e===10?g.y:0);m<a&&(a=m,o=x)});let c=r[o],l=r.filter((g,x)=>x!==o),u=45+e*14,f=110+e*30,h=(g,x,m,d,E)=>({id:i.nextEnemyId++,name:x,icon:m,x:g.x,y:g.y,hp:d,maxHp:d,boss:E,alive:!0,r:E?g.r+8:g.r+3,hitCd:0,flash:0,deathT:0,bumper:g.bumper,target:g.target,bob:Math.random()*Math.PI*2});c&&i.enemies.push(h(c,t.boss,t.bossIcon,f,!0));let p=Math.min(t.foes.length,Math.max(1,l.length));for(let g=0;g<p;g++){let x=l[g%l.length];i.enemies.push(h(x,t.foes[g],t.foeIcon,u,!1))}i.shieldReady=i.blessings.athena>0,Hf=xE(e,i.enemies)}function Df(i,e){let t=To();Object.assign(i,t),i.active=!0,i.maxHearts=3+e.upgrades.hearts,i.hearts=i.maxHearts,zh(i,1),ns(i,"FLOOR 1 \xB7 HADES","DEFEAT THE SHADES & CERBERUS!",2.2)}function ns(i,e,t,n=1.8){i.callout=e,i.calloutSub=t,i.calloutT=n}function Vh(i){return 25+i.upgrades.might*6}function Wh(i,e){let t=2.2*Math.pow(.94,e.upgrades.dash);return i.blessings.hermes>0&&(t*=Math.pow(.7,i.blessings.hermes)),Math.max(.6,t)}function ME(i,e){return(1+e.upgrades.midas*.25)*(1+.5*i.blessings.apollo)}function Xh(i){return 1+.4*i.blessings.ares}function Er(i,e,t,n,s,r=15){i.floats.length>28&&i.floats.shift(),i.floats.push({x:e,y:t,text:n,color:s,life:.95,maxLife:.95,size:r,vy:-46})}function Ro(i,e){i.fx.length>40&&i.fx.shift(),i.fx.push(e)}function ec(i,e,t,n,s){let r=Math.max(1,Math.round(t*ME(i,e)));return e.drachmas+=r,i.runDrachmas+=r,Er(i,n,s+16,`+${r} \u25C9`,"#ffd75e",13),Ro(i,{kind:"coin",x:n,y:s,x2:n,y2:s,life:.6,maxLife:.6,color:"#ffd75e",r:18}),bo(e),r}function tc(i,e,t,n,s={}){if(!t.alive)return{killed:!1,dmg:0,crit:!1};let r=s.crit??Math.random()<.14,o=Math.max(1,Math.round(n*(r?1.8:1)));t.hp=Math.max(0,t.hp-o),t.flash=1,Er(i,t.x+(Math.random()-.5)*14,t.y-t.r-14,r?`CRIT! -${o}`:`-${o}`,r?"#ffef7a":"#ffffff",r?18:15);let a=!1;if(t.hp<=0&&(a=!0,t.alive=!1,t.deathT=.7,i.kills+=1,ec(i,e,t.boss?14+i.floor*3:4+i.floor,t.x,t.y)),i.blessings.zeus>0&&!s.chain){let c=i.enemies.filter(l=>l.alive&&l.id!==t.id).sort((l,u)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(u.x-t.x,u.y-t.y)).slice(0,2);for(let l of c)Ro(i,{kind:"bolt",x:t.x,y:t.y,x2:l.x,y2:l.y,life:.28,maxLife:.28,color:"#9fe4ff",r:0}),tc(i,e,l,n*.5*i.blessings.zeus,{chain:!0,crit:!1})}return{killed:a,dmg:o,crit:r}}function nc(i){return i.enemies.filter(e=>e.alive)}function vE(i){let e=0,t=0,n=0;for(let s of i.enemies)e+=s.hp,t+=s.maxHp,s.alive&&n++;return{hp:e,max:t,alive:n,total:i.enemies.length}}function Nf(i){let e=jl.map(t=>t.id);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.sort((t,n)=>i.blessings[t]-i.blessings[n]),e.slice(0,3)}function Ff(i,e){i.blessings[e]+=1,e==="athena"&&(i.shieldReady=!0),e==="apollo"&&(i.hearts=Math.min(i.maxHearts,i.hearts+1))}function Bf(i,e){for(let t of i.floats)t.life-=e,t.y+=t.vy*e;i.floats=i.floats.filter(t=>t.life>0);for(let t of i.fx)t.life-=e;i.fx=i.fx.filter(t=>t.life>0);for(let t of i.enemies)t.flash>0&&(t.flash=Math.max(0,t.flash-e*4)),!t.alive&&t.deathT>0&&(t.deathT=Math.max(0,t.deathT-e)),t.hitCd>0&&(t.hitCd=Math.max(0,t.hitCd-e)),t.bob+=e*3;i.dashCd>0&&(i.dashCd=Math.max(0,i.dashCd-e)),i.dashFlash>0&&(i.dashFlash=Math.max(0,i.dashFlash-e*2.5)),i.gateShatter>0&&(i.gateShatter=Math.max(0,i.gateShatter-e*.7)),i.calloutT>0&&(i.calloutT=Math.max(0,i.calloutT-e)),i.flipperWaveCd>0&&(i.flipperWaveCd=Math.max(0,i.flipperWaveCd-e))}function Si(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function Uf(i,e,t,n,s,r,o){let a=So[e.floor-1],c=je[e.floor-1];{let l=wo(e.floor),u=t(26,l),f=t(368,l);if(u.visible&&f.visible){let h=Math.min(u.x,f.x)*n,p=Math.max(u.x,f.x)*n,g=(u.y+f.y)*.5*n,x=13*n;if(i.save(),e.gateOpen){let m=e.gateShatter;if(m>0){i.globalAlpha=Math.min(1,m*1.4),i.fillStyle="#ffd24a";let d=(1-m)*40*n;i.fillRect(h-d,g-x*.4,(p-h)*.28,x*.8),i.fillRect(p-(p-h)*.28+d,g-x*.4,(p-h)*.28,x*.8)}i.globalAlpha=.9,i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#b6ff9a",i.shadowColor="#3cff7a",i.shadowBlur=8*n,i.fillText("\u25B2 GATE OPEN \u2014 CLIMB! \u25B2",(h+p)*.5,g-10*n)}else{let m=.7+.3*Math.sin(o*5);i.shadowColor="#ffd24a",i.shadowBlur=16*n*m;let d=i.createLinearGradient(0,g-x,0,g+x);d.addColorStop(0,"#fff1b0"),d.addColorStop(.5,"#f2b930"),d.addColorStop(1,"#9c6a10"),i.fillStyle=d,Si(i,h,g-x*.5,p-h,x,4*n),i.fill(),i.shadowBlur=0,i.strokeStyle="rgba(90,50,0,0.55)",i.lineWidth=1.2*n;let E=14;for(let D=1;D<E;D++){let T=h+(p-h)*D/E;i.beginPath(),i.moveTo(T,g-x*.5),i.lineTo(T,g+x*.5),i.stroke()}i.strokeStyle="#fff4c8",i.lineWidth=1.4*n,Si(i,h,g-x*.5,p-h,x,4*n),i.stroke();let b=vE(e),M=e.floor>=10?`FINAL GATE \xB7 ${a.boss.toUpperCase()} `:"GOLDEN GATE \xB7 ",S=`${b.alive} FOE${b.alive===1?"":"S"} LEFT \xB7 ${Math.ceil(b.hp)} HP`;i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`;let _=i.measureText(M+S).width+16*n,y=(h+p)*.5,v=g-x*.5-11*n;i.fillStyle="rgba(12,9,4,0.82)",Si(i,y-_*.5,v-8*n,_,16*n,8*n),i.fill(),i.strokeStyle="rgba(255,210,90,0.8)",i.lineWidth=1*n,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText(M+S,y,v+.5*n)}i.restore()}}for(let l of e.enemies){let u=t(l.x,l.y);if(!u.visible)continue;let f=u.x*n,h=u.y*n;if(!(h<-40*n||h>r+40*n)){if(i.save(),l.alive){let p=t(l.x+l.r,l.y),g=Math.max(10*n,Math.abs(p.x-u.x)*n);i.strokeStyle=l.boss?"#ff4d6a":c.cssPrimary,i.globalAlpha=.55+.35*Math.sin(l.bob)+l.flash*.4,i.lineWidth=(l.boss?3:2)*n,i.shadowColor=l.flash>0?"#ffffff":l.boss?"#ff3050":c.cssPrimary,i.shadowBlur=(8+l.flash*14)*n,i.beginPath(),i.arc(f,h,g,0,Math.PI*2),i.stroke(),i.shadowBlur=0,i.globalAlpha=1;let x=(l.boss?62:46)*n,m=(l.boss?8:6.5)*n,d=f-x*.5;d=Math.max(4*n,Math.min(s-x-26*n,d));let E=h-g-(l.boss?24:19)*n;i.font=`800 ${(l.boss?10.5:9.5)*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="bottom",i.lineWidth=3*n,i.strokeStyle="rgba(0,0,0,0.85)";let b=`${l.icon} ${l.name.toUpperCase()}`;i.strokeText(b,d+x*.5,E-1.5*n),i.fillStyle=l.boss?"#ffd1d8":"#ffffff",i.fillText(b,d+x*.5,E-1.5*n),i.fillStyle="rgba(5,5,10,0.85)",Si(i,d-1.5*n,E-1.5*n,x+3*n,m+3*n,(m+3*n)*.5),i.fill();let M=Math.max(0,l.hp/l.maxHp),S=i.createLinearGradient(d,0,d+x,0);l.boss?(S.addColorStop(0,"#ff2d55"),S.addColorStop(1,"#ff8a3d")):(S.addColorStop(0,"#3ddc6a"),S.addColorStop(1,"#b6ff6a")),i.fillStyle=S,M>0&&(Si(i,d,E,Math.max(m,x*M),m,m*.5),i.fill()),i.strokeStyle=l.boss?"#ffd27a":"rgba(255,255,255,0.75)",i.lineWidth=1*n,Si(i,d,E,x,m,m*.5),i.stroke(),i.font=`900 ${8*n}px "Helvetica Neue", Arial, sans-serif`,i.textBaseline="middle",i.fillStyle="#ffffff",i.fillText(`${Math.ceil(l.hp)}`,d+x*.5,E+m*.5+.5*n)}else l.deathT>0&&(i.globalAlpha=l.deathT/.7,i.font=`900 ${13*n}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText("\u2726",f,h));i.restore()}}for(let l of e.fx){let u=l.life/l.maxLife;if(i.save(),i.globalAlpha=Math.max(0,u),l.kind==="ring"||l.kind==="coin"){let f=t(l.x,l.y),h=t(l.x+l.r,l.y),p=Math.abs(h.x-f.x)*n*(1.6-u*.6);i.strokeStyle=l.color,i.lineWidth=3*n*u+1,i.beginPath(),i.arc(f.x*n,f.y*n,p,0,Math.PI*2),i.stroke()}else if(l.kind==="bolt"){let f=t(l.x,l.y),h=t(l.x2,l.y2);i.strokeStyle=l.color,i.lineWidth=2.4*n,i.shadowColor=l.color,i.shadowBlur=8*n,i.beginPath();let p=6;for(let g=0;g<=p;g++){let x=g/p,m=g===0||g===p?0:(Math.random()-.5)*10,d=g===0||g===p?0:(Math.random()-.5)*10,E=(f.x+(h.x-f.x)*x+m)*n,b=(f.y+(h.y-f.y)*x+d)*n;g===0?i.moveTo(E,b):i.lineTo(E,b)}i.stroke()}else if(l.kind==="dash"){let f=t(l.x,l.y),h=t(l.x2,l.y2),p=i.createLinearGradient(f.x*n,f.y*n,h.x*n,h.y*n);p.addColorStop(0,"rgba(255,210,80,0)"),p.addColorStop(1,"rgba(255,240,170,0.95)"),i.strokeStyle=p,i.lineWidth=7*n*u+1,i.lineCap="round",i.beginPath(),i.moveTo(f.x*n,f.y*n),i.lineTo(h.x*n,h.y*n),i.stroke()}i.restore()}for(let l of e.floats){let u=t(l.x,l.y);if(!u.visible)continue;let f=l.life/l.maxLife;i.save(),i.globalAlpha=Math.min(1,f*1.6),i.font=`900 ${l.size*n*(1+(1-f)*.15)}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=3.5*n,i.strokeStyle="rgba(0,0,0,0.9)";let h=i.measureText(l.text).width*.5+4*n,p=Math.max(h,Math.min(s-h-22*n,u.x*n));i.strokeText(l.text,p,u.y*n),i.fillStyle=l.color,i.fillText(l.text,p,u.y*n),i.restore()}}function Of(i,e,t,n,s,r){let o=So[e.floor-1],a=je[e.floor-1];i.save();let c=150*t,l=50*t,u=6*t,f=6*t;i.fillStyle="rgba(8,9,16,0.8)",Si(i,u,f,c,l,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.lineWidth=1.2*t,i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font=`900 ${12*t}px Georgia, serif`,i.fillStyle="#ffe28a",i.fillText(`FLOOR ${e.floor}/10`,u+8*t,f+12*t),i.font=`800 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=a.cssPrimary,i.fillText(`${o.realm} \xB7 ${o.title}`,u+8*t,f+25*t),i.font=`900 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let h=u+8*t;for(let x=0;x<e.maxHearts;x++)i.fillStyle=x<e.hearts?"#ff4d6a":"rgba(255,255,255,0.22)",i.fillText("\u2665",h,f+39*t),h+=11*t;e.blessings.athena>0&&(i.fillStyle=e.shieldReady?"#ffd166":"rgba(255,255,255,0.25)",i.fillText("\u{1F6E1}",h+2*t,f+39*t)),i.textAlign="right",i.font=`900 ${12*t}px "Helvetica Neue", Arial, sans-serif`;let p=92*t;i.fillStyle="rgba(8,9,16,0.8)",Si(i,n-p-28*t,f,p,22*t,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.stroke(),i.fillStyle="#ffd75e",i.fillText(`\u25C9 ${r.drachmas}`,n-34*t,f+11.5*t);let g=jl.filter(x=>e.blessings[x.id]>0);if(g.length){let x=u,m=f+l+5*t;i.textAlign="left";for(let d of g){let E=`${d.icon}${e.blessings[d.id]>1?"x"+e.blessings[d.id]:""}`;i.font=`800 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let b=i.measureText(E).width+10*t;i.fillStyle="rgba(8,9,16,0.78)",Si(i,x,m,b,18*t,9*t),i.fill(),i.strokeStyle=d.color,i.lineWidth=1*t,i.stroke(),i.fillStyle="#ffffff",i.textBaseline="middle",i.fillText(E,x+5*t,m+9.5*t),x+=b+4*t}}if(e.calloutT>0&&e.callout&&e.phase!=="blessing"){let x=Math.min(1,e.calloutT*1.8);i.globalAlpha=x;let m=s*.33,d=Math.min(n-44*t,310*t),E=50*t;i.fillStyle="rgba(8, 9, 16, 0.84)",i.strokeStyle="#ffd24a",i.lineWidth=1.8*t,Si(i,(n-d)*.5,m-E*.5,d,E,10*t),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.font=`900 ${15*t}px Georgia, serif`,i.fillText(e.callout,n*.5,m-9*t),i.fillStyle="#f4ebd0",i.font=`700 ${10.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillText(e.calloutSub,n*.5,m+11*t),i.globalAlpha=1}i.restore()}var Ti=Io(Ao()),vr=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],is=vr[0].length,Mr=vr.length;function Vf({onExit:i}){let e=Vt(null),t=Vt({x:0,y:0,active:!1}),n=Vt({x:0,y:0,active:!1,ox:0,oy:0}),s=Vt({x:0,y:0}),r=Vt(!1),o=Vt(i);o.current=i;let[a,c]=Gn("unknown"),[l,u]=Gn(25);os(()=>{let m=b=>{if(b.beta==null&&b.gamma==null)return;let M=b.gamma??0,S=b.beta??0;t.current.x=Math.max(-1,Math.min(1,M/22)),t.current.y=Math.max(-1,Math.min(1,(S-45)/22)),t.current.active=!0,c(_=>_==="on"?_:"on")},d=window.DeviceOrientationEvent;return!!d&&typeof d.requestPermission=="function"?c("needs"):d&&window.addEventListener("deviceorientation",m),window.__labOrient=m,()=>window.removeEventListener("deviceorientation",m)},[]);let f=()=>{let m=window.DeviceOrientationEvent;m&&typeof m.requestPermission=="function"?m.requestPermission().then(d=>{if(d==="granted"){let E=window.__labOrient;window.addEventListener("deviceorientation",E),c("on")}else c("denied")}).catch(()=>c("denied")):c("on")};os(()=>{let m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},d=new Set,E=()=>{let S=0,_=0;d.forEach(y=>{let v=m[y];v&&(S+=v[0],_+=v[1])}),s.current={x:Math.max(-1,Math.min(1,S)),y:Math.max(-1,Math.min(1,_))}},b=S=>{m[S.code]&&(d.add(S.code),E(),S.preventDefault())},M=S=>{m[S.code]&&(d.delete(S.code),E())};return window.addEventListener("keydown",b),window.addEventListener("keyup",M),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",M)}},[]),os(()=>{let m=e.current;if(!m)return;let d=m.getContext("2d");if(!d)return;let E={c:1,r:1},b={c:is-2,r:Mr-2};for(let G=0;G<Mr;G++)for(let k=0;k<is;k++)vr[G][k]==="S"&&(E={c:k,r:G}),vr[G][k]==="E"&&(b={c:k,r:G});let M={x:E.c+.5,y:E.r+.5,vx:0,vy:0},S=.27,_=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],y=0,v={x:_[0].x,y:_[0].y,stun:0},D=0,T=performance.now(),W=T,Y=25,O=(G,k)=>G<0||k<0||G>=is||k>=Mr||vr[k][G]==="#",j=()=>{let G=Math.floor(M.x-S),k=Math.floor(M.x+S),$=Math.floor(M.y-S),te=Math.floor(M.y+S);for(let fe=$;fe<=te;fe++)for(let be=G;be<=k;be++){if(!O(be,fe))continue;let Pe=Math.max(be,Math.min(M.x,be+1)),se=Math.max(fe,Math.min(M.y,fe+1)),pe=M.x-Pe,Re=M.y-se,Ue=Math.hypot(pe,Re);if(Ue<S)if(Ue>1e-6){let Se=pe/Ue,He=Re/Ue;M.x=Pe+Se*S,M.y=se+He*S;let nt=M.vx*Se+M.vy*He;nt<0&&(M.vx-=1.4*nt*Se,M.vy-=1.4*nt*He)}else{let Se=M.x-be,He=be+1-M.x,nt=M.y-fe,ze=fe+1-M.y,Qe=Math.min(Se,He,nt,ze);Qe===Se?(M.x=be-S,M.vx=-Math.abs(M.vx)*.4):Qe===He?(M.x=be+1+S,M.vx=Math.abs(M.vx)*.4):Qe===nt?(M.y=fe-S,M.vy=-Math.abs(M.vy)*.4):(M.y=fe+1+S,M.vy=Math.abs(M.vy)*.4)}}},N=G=>{r.current||(r.current=!0,o.current(G))},X=G=>{let k=Math.min(.033,Math.max(.001,(G-T)/1e3));T=G;let $=(G-W)/1e3,te=Math.max(0,25-$);Math.ceil(te)!==Y&&(Y=Math.ceil(te),u(Y)),te<=0&&N(!0);let fe=0,be=0;t.current.active&&(fe+=t.current.x,be+=t.current.y),n.current.active&&(fe+=n.current.x,be+=n.current.y),fe+=s.current.x,be+=s.current.y,fe=Math.max(-1.4,Math.min(1.4,fe)),be=Math.max(-1.4,Math.min(1.4,be));let Pe=9.5;M.vx+=fe*Pe*k,M.vy+=be*Pe*k;let se=Math.exp(-2.2*k);M.vx*=se,M.vy*=se;let pe=Math.hypot(M.vx,M.vy);pe>5.5&&(M.vx*=5.5/pe,M.vy*=5.5/pe);let Re=3;for(let he=0;he<Re;he++)M.x+=M.vx*k/Re,M.y+=M.vy*k/Re,j();v.stun>0&&(v.stun-=k);let Ue=_[(y+1)%_.length],Se=Ue.x-v.x,He=Ue.y-v.y,nt=Math.hypot(Se,He);nt<.08?y=(y+1)%_.length:(v.x+=Se/nt*1.15*k,v.y+=He/nt*1.15*k);let ze=Math.hypot(M.x-v.x,M.y-v.y);if(ze<.62&&v.stun<=0){let he=ze>1e-4?(M.x-v.x)/ze:0,me=ze>1e-4?(M.y-v.y)/ze:-1;M.vx=he*4.2,M.vy=me*4.2,v.stun=.8}Math.hypot(M.x-(b.c+.5),M.y-(b.r+.5))<.42&&N(!0);let Qe=Math.min(window.devicePixelRatio||1,2),Ie=m.clientWidth,F=m.clientHeight;(m.width!==Math.floor(Ie*Qe)||m.height!==Math.floor(F*Qe))&&(m.width=Math.floor(Ie*Qe),m.height=Math.floor(F*Qe)),d.setTransform(Qe,0,0,Qe,0,0),d.fillStyle="#050407",d.fillRect(0,0,Ie,F);let L=Math.min((Ie-24)/is,(F-150)/Mr),q=(Ie-L*is)/2,Z=92+Math.max(0,(F-150-L*Mr)/2),Q=$;for(let he=0;he<Mr;he++)for(let me=0;me<is;me++){let De=q+me*L,ke=Z+he*L;if(vr[he][me]==="#"){let et=d.createLinearGradient(De,ke,De,ke+L);et.addColorStop(0,"#4a4036"),et.addColorStop(1,"#241d17"),d.fillStyle=et,d.fillRect(De,ke,L+.5,L+.5),d.strokeStyle="rgba(0,0,0,0.55)",d.lineWidth=1,d.strokeRect(De+.5,ke+.5,L-1,L-1),d.fillStyle="rgba(255,220,160,0.06)",d.fillRect(De+2,ke+2,L-4,L*.18)}else d.fillStyle=(he+me)%2===0?"#1a1512":"#171310",d.fillRect(De,ke,L+.5,L+.5)}for(let[he,me]of[[0,2],[is-1,4],[0,8],[is-1,10],[5,0]]){let De=q+(he+.5)*L,ke=Z+(me+.5)*L,et=.75+.25*Math.sin(Q*13+he*2+me),K=d.createRadialGradient(De,ke,1,De,ke,L*2.2*et);K.addColorStop(0,"rgba(255,170,60,0.55)"),K.addColorStop(1,"rgba(255,120,20,0)"),d.fillStyle=K,d.beginPath(),d.arc(De,ke,L*2.2*et,0,Math.PI*2),d.fill(),d.fillStyle=`rgba(255,${Math.floor(190+40*et)},90,0.95)`,d.beginPath(),d.ellipse(De,ke-2,L*.12,L*.22*et,0,0,Math.PI*2),d.fill()}{let he=q+(b.c+.5)*L,me=Z+(b.r+.5)*L,De=.8+.2*Math.sin(Q*5),ke=d.createRadialGradient(he,me,1,he,me,L*1.1);ke.addColorStop(0,`rgba(255,236,150,${.95*De})`),ke.addColorStop(.6,"rgba(255,190,60,0.55)"),ke.addColorStop(1,"rgba(255,170,40,0)"),d.fillStyle=ke,d.beginPath(),d.arc(he,me,L*1.1,0,Math.PI*2),d.fill(),d.strokeStyle="#ffe27a",d.lineWidth=3,d.beginPath(),d.arc(he,me,L*.38,0,Math.PI*2),d.stroke(),d.save(),d.translate(he,me),d.rotate(Q*1.8),d.strokeStyle="rgba(255,245,200,0.8)",d.lineWidth=2,d.beginPath(),d.arc(0,0,L*.26,0,Math.PI*1.3),d.stroke(),d.restore()}{let he=q+v.x*L,me=Z+v.y*L,De=d.createRadialGradient(he,me,1,he,me,L*.7);De.addColorStop(0,"rgba(10,0,0,0.95)"),De.addColorStop(.7,"rgba(60,10,10,0.55)"),De.addColorStop(1,"rgba(80,0,0,0)"),d.fillStyle=De,d.beginPath(),d.arc(he,me,L*.7,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(210,180,140,0.75)",d.lineWidth=2.5,d.beginPath(),d.arc(he-L*.2,me-L*.18,L*.16,Math.PI*.9,Math.PI*1.9),d.stroke(),d.beginPath(),d.arc(he+L*.2,me-L*.18,L*.16,Math.PI*1.1,Math.PI*2.1),d.stroke(),d.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",d.beginPath(),d.arc(he-L*.1,me-L*.05,L*.045,0,Math.PI*2),d.fill(),d.beginPath(),d.arc(he+L*.1,me-L*.05,L*.045,0,Math.PI*2),d.fill()}{let he=q+M.x*L,me=Z+M.y*L,De=S*L;d.fillStyle="rgba(0,0,0,0.45)",d.beginPath(),d.ellipse(he+2,me+3,De,De*.8,0,0,Math.PI*2),d.fill();let ke=d.createRadialGradient(he-De*.35,me-De*.4,De*.1,he,me,De);ke.addColorStop(0,"#ffffff"),ke.addColorStop(.35,"#f1d59a"),ke.addColorStop(.75,"#b8862f"),ke.addColorStop(1,"#5a3d12"),d.fillStyle=ke,d.beginPath(),d.arc(he,me,De,0,Math.PI*2),d.fill()}n.current.active&&(d.strokeStyle="rgba(255,220,140,0.5)",d.lineWidth=2,d.beginPath(),d.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),d.stroke()),D=requestAnimationFrame(X)};return D=requestAnimationFrame(X),()=>cancelAnimationFrame(D)},[]);let h=m=>{m.preventDefault(),m.stopPropagation();try{m.currentTarget.setPointerCapture(m.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:m.clientX,oy:m.clientY}},p=m=>{if(!n.current.active)return;m.stopPropagation();let d=(m.clientX-n.current.ox)/60,E=(m.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,d)),n.current.y=Math.max(-1,Math.min(1,E))},g=m=>{m.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},x={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Ti.jsxs)("div",{onPointerDown:h,onPointerMove:p,onPointerUp:g,onPointerCancel:g,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Ti.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Ti.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Ti.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Ti.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",l,"s"]})]}),(0,Ti.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[a!=="on"&&(0,Ti.jsx)("button",{style:x,onPointerDown:m=>{m.stopPropagation(),f()},children:a==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Ti.jsx)("button",{style:{...x,opacity:.8},onPointerDown:m=>{m.stopPropagation(),r.current||(r.current=!0,o.current(!0))},children:"Escape"})]})]})}var Ye=Io(Ao()),SE=Gi.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function TE(i,e){let t=Gi[i],n=SE[i],s=Math.max(0,Math.min(n.total,e));for(let o=1;o<n.cum.length;o++)if(s<=n.cum[o]||o===n.cum.length-1){let a=Math.max(1e-4,n.cum[o]-n.cum[o-1]),c=Math.max(0,Math.min(1,(s-n.cum[o-1])/a)),l=t.points3d[o-1],u=t.points3d[o];return{x:l.x+(u.x-l.x)*c,y:l.y+(u.y-l.y)*c,z:l.z+(u.z-l.z)*c,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var qh=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let o=t+r*.065,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.13,o),c.gain.exponentialRampToValueAtTime(.001,o+.24),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.14,r),a.gain.exponentialRampToValueAtTime(.001,r+.36),o.connect(a),a.connect(this.ctx.destination),o.start(r),o.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let o=this.ctx.createGain();o.gain.setValueAtTime(.32,e),o.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let o=t+r*.06,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.14,o),c.gain.exponentialRampToValueAtTime(.001,o+.25),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let o=je[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?o*2:o*.75,n),s.frequency.exponentialRampToValueAtTime(t?o*.55:o*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let o=t+r*.12,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=e?"triangle":"sine",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.14,o),c.gain.exponentialRampToValueAtTime(.001,o+.3),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++){let c=a/this.ctx.sampleRate;n[a]=(Math.random()*2-1)*Math.exp(-c*26)*.6+Math.sin(2*Math.PI*1860*c)*Math.exp(-c*14)*.25+Math.sin(2*Math.PI*2740*c)*Math.exp(-c*18)*.18}let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let o=this.ctx.createGain();o.gain.setValueAtTime(.5,e),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(e),[98,98,130.8].forEach((a,c)=>{if(!this.ctx)return;let l=e+.05+c*.13,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type="sawtooth",u.frequency.setValueAtTime(a,l),u.frequency.linearRampToValueAtTime(a*.94,l+.11),f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(.16,l+.02),f.gain.exponentialRampToValueAtTime(.001,l+.12);let h=this.ctx.createBiquadFilter();h.type="lowpass",h.frequency.value=700,u.connect(h),h.connect(f),f.connect(this.ctx.destination),u.start(l),u.stop(l+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,o)=>{if(!this.ctx)return;let a=e+o*.11,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(r,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.2,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.45),c.connect(l),l.connect(this.ctx.destination),c.start(a),c.stop(a+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=600,t.connect(s),s.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},Wf="wrath_pinball_best_v1";function oc(){try{let i=window.localStorage.getItem(Wf),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function sc(i){try{window.localStorage.setItem(Wf,String(Math.floor(i)))}catch{}}function Yh(){return{mode:"attract",time:0,score:0,best:oc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:wi.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:oi.map(()=>0),targetDown:ai.map(()=>!1),targetFlash:ai.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:Gi.map(()=>0),godFlash:je.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:vn.x,y:vn.y,heading:0,phase:0,t:0,dur:Oh,fromX:vn.x,fromY:vn.y,toX:vn.x,toY:vn.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1},labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function rc(i,e,t,n,s,r){let o=s-t,a=r-n,c=o*o+a*a,l=0;return c>1e-6&&(l=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/c))),{cx:t+l*o,cy:n+l*a,t:l}}function wE({hud:i,onStart:e,onSound:t,questMode:n,onMode:s,onUpgrades:r,onPause:o,paused:a,drachmas:c}){let l=je[Math.max(0,Math.min(9,i.realm-1))],u="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",f={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,Ye.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,Ye.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}}),(0,Ye.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${l.cssPrimary}44`},children:[(0,Ye.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,Ye.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,Ye.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${l.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,Ye.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}})]}),(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,Ye.jsxs)("div",{style:{fontFamily:'"Courier New", ui-monospace, monospace',fontSize:11,fontWeight:700,color:"#d9c28a",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[n==="quest"?"":`BEST ${i.best>0?Math.round(i.best).toLocaleString("en-US"):"---"}`,i.summits>0?` \xB7 \u2605${i.summits}`:""]}),(0,Ye.jsxs)("div",{style:{display:"flex",gap:5,flexShrink:0,alignItems:"center"},children:[(0,Ye.jsx)("div",{"data-v13":"mode-toggle",style:{display:"flex",height:22,borderRadius:999,border:"1px solid #c9a24a",overflow:"hidden",background:"#111217"},children:["quest","classic"].map(h=>(0,Ye.jsx)("button",{type:"button","data-v13-mode":h,onClick:()=>s(h),style:{border:"none",padding:"0 7px",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",color:n===h?"#1a1206":"#d9c28a",background:n===h?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:h==="quest"?"QUEST":"CLASSIC"},h))}),n==="quest"&&(0,Ye.jsxs)("button",{type:"button",style:{...f,padding:"0 7px"},onClick:r,"data-v13":"upgrades-btn",children:["\u25C9",c]}),i.mode==="playing"&&(0,Ye.jsx)("button",{type:"button",style:{...f,padding:"0 7px"},onClick:o,"data-v13":"pause-btn",children:a?"\u25B6":"\u275A\u275A"}),(0,Ye.jsx)("button",{type:"button",style:f,onClick:e,children:"New"}),(0,Ye.jsx)("button",{type:"button",style:f,onClick:t,children:i.sound?"On":"Off"})]})]}),(0,Ye.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${l.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${l.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,Ye.jsx)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:Math.round(i.score).toLocaleString("en-US")}),(0,Ye.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":l.cssPrimary,textShadow:`0 0 7px ${l.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${l.level}/10 ${l.name}`})]}),(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,Ye.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,Ye.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${l.cssPrimary}, ${l.cssAccent})`,boxShadow:`0 0 8px ${l.cssPrimary}`,transition:"width 120ms linear"}})}),(0,Ye.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,Ye.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,Ye.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function RE(){let i=Vt(null),e=Vt(null),t=Vt(null),n=Vt(Yh()),s=Vt(null),r=Vt(!1),o=Vt(new qh),a=Vt(new Map),c=Vt({L:!1,R:!1}),l=Vt(To()),u=Vt(_s()),f=Vt(Gh()),h=Vt(!1),p=Vt(!1),g=Vt(!1),[x,m]=Gn(()=>Gh()),[d,E]=Gn(!1),[b,M]=Gn(!1),[S,_]=Gn([]),[y,v]=Gn(!1),[D,T]=Gn(()=>({drachmas:_s().drachmas,floor:1,phase:"combat",mode:"attract",dashFrac:1,dashReady:!0,upgrades:_s().upgrades,bestFloor:_s().bestFloor})),[W,Y]=Gn(!1),[O,j]=Gn({score:0,best:oc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),N=en(()=>{let F=n.current,L=c.current.L,q=c.current.R;a.current.forEach(he=>{he==="L"&&(L=!0),he==="R"&&(q=!0)}),F.tilted&&(L=!1,q=!1);let Z=!1,Q=!1;for(let he of F.flippers){let me=he.side==="L"?L:q;me&&!he.pressed&&(Z=!0),!me&&he.pressed&&(Q=!0),he.pressed=me}Z?o.current.flipper(!0):Q&&o.current.flipper(!1)},[]),X=en(()=>{a.current.clear(),c.current.L=!1,c.current.R=!1;let F=n.current;for(let L of F.flippers)L.pressed=!1},[]),G=en((F,L,q,Z=1.8)=>{let Q=n.current;Q.bannerText=F,Q.bannerSub=L,Q.bannerColor=q,Q.bannerT=Z},[]),k=en((F=!0)=>{let L=n.current,q={id:L.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};L.balls.push(q),F&&(L.autoLaunchTimer=.42)},[]),$=en((F=1)=>{let L=n.current,q=!1;for(let Z of L.balls)Z.shooter&&(Z.shooter=!1,Z.vy=-(1020+F*240+Math.random()*80),Z.vx=-15,q=!0);q&&(L.sisyphusPush=1,L.sisyphusReturn=0,L.plungerPull=0,L.plungerCharging=!1,o.current.launch())},[]),te=en(()=>{o.current.unlock();let F=Math.max(n.current.best,oc()),L=Yh();L.mode="playing",L.best=F,L.camY=2225,n.current=L,globalThis.__wrathGame=L,k(!0);let q=l.current;f.current==="quest"?(u.current=_s(),Df(q,u.current),globalThis.__wrathQuest=q):Object.assign(q,To()),p.current=!1,E(!1),M(!1),f.current!=="quest"&&G("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",je[0].cssPrimary,2)},[k,G]),fe=en(F=>{let L=n.current;if(!L.labyrinthActive)return;L.labyrinthActive=!1,L.labyrinthCooldown=12;let q=L.balls.find(Z=>Z.id===L.labyrinthBallId)??L.balls.find(Z=>!Z.dead);F&&(L.score+=15e3*L.mult,L.score>L.best&&(L.best=L.score,sc(L.best)),L.labyrinthShield=3,G("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),o.current.labyrinthTone(!0)),q&&(q.x=hn.x,q.y=hn.y-6,q.vx=(Math.random()-.5)*60,q.vy=-980,q.stuckT=0,q.stuckX=q.x,q.stuckY=q.y,q.rampCooldown=Math.max(q.rampCooldown,.6)),s.current?.spawnBurst(hn.x,hn.y,16769658,22,4.5),L.lightningFlash=.6,Y(!1),r.current=!1},[G]),be=en(()=>{o.current.enabled=!o.current.enabled,o.current.enabled&&o.current.unlock(),j(F=>({...F,sound:o.current.enabled}))},[]),Pe=en(F=>{let L=n.current;if(!(L.mode!=="playing"||L.tilted)){L.tiltCount+=1,L.tiltDecay=3.5,L.shakeX=F*10,L.shakeY=-6,L.shakeT=.16;for(let q of L.balls)!q.shooter&&!q.pegasusCarry&&(q.vx+=F*115,q.vy-=75);L.tiltCount>=3?(L.tilted=!0,X(),G("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):G("NUDGE!",L.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[X,G]),se=en(()=>{o.current.unlock(),f.current==="quest"&&(h.current=!0)},[]),pe=en(F=>{if(f.current===F)return;f.current=F,If(F),m(F);let L=Yh();L.best=Math.max(n.current.best,oc()),n.current=L,globalThis.__wrathGame=L,Object.assign(l.current,To()),p.current=!1,E(!1),M(!1),X()},[X]),Re=en(()=>{u.current=_s(),T(F=>({...F,drachmas:u.current.drachmas,upgrades:{...u.current.upgrades},bestFloor:u.current.bestFloor})),g.current=!0,v(!0)},[]),Ue=en(()=>{g.current=!1,v(!1)},[]),Se=en(F=>{let L=u.current,q=L.upgrades[F],Z=kh(F,q);Z===null||L.drachmas<Z||(L.drachmas-=Z,L.upgrades[F]=q+1,bo(L),o.current.bumper(660),T(Q=>({...Q,drachmas:L.drachmas,upgrades:{...L.upgrades}})))},[]),He=en(()=>{if(n.current.mode!=="playing")return;let L=!p.current;p.current=L,E(L),L&&X()},[X]),nt=en(F=>{let L=l.current;if(L.phase!=="blessing")return;Ff(L,F);let q=Math.min(10,L.floor+1);zh(L,q);let Z=So[q-1];ns(L,`FLOOR ${q} \xB7 ${Z.realm}`,`DEFEAT THE ${Z.foes[0].toUpperCase()}S & ${Z.boss.toUpperCase()}!`,2),o.current.realmUp(je[q-1].noteHz),M(!1)},[]),ze=en(F=>{let L=n.current,q=L.pegasus;q.cooldown>0||F.pegasusCarry||(q.cooldown=4.5,q.charge+=1,q.active=!0,q.carryBallId=F.id,q.x=F.x,q.y=F.y,q.z=2.6,F.pegasusCarry=!0,F.pegasusTargetY=Math.max(135,F.y-500),F.vx=0,F.vy=-440,o.current.pegasusSwoop(),s.current?.spawnBurst(F.x,F.y,16771189,18,4.5),q.charge>=2?(q.charge=0,L.mult=Math.min(8,L.mult+1),L.score+=5e4*L.mult,L.score>L.best&&(L.best=L.score,sc(L.best)),G("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${L.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(L.score+=2e4*L.mult,L.score>L.best&&(L.best=L.score,sc(L.best)),G("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[G]),Qe=en(F=>{F.preventDefault(),o.current.unlock();let L=n.current;if(L.mode==="attract"||L.mode==="gameover"){te();return}let q=i.current;if(!q)return;try{q.setPointerCapture(F.pointerId)}catch{}let Z=q.getBoundingClientRect(),Q=(F.clientX-Z.left)/Math.max(1,Z.width),he=(F.clientY-Z.top)/Math.max(1,Z.height);if(L.balls.some(De=>De.shooter)&&$(1),he<.22){Pe(Q<.5?-1:1);return}let me=Q<.5?"L":"R";a.current.set(F.pointerId,me),N()},[te,$,Pe,N]),Ie=en(F=>{a.current.has(F.pointerId)&&(a.current.delete(F.pointerId),N())},[N]);return os(()=>{let F=Q=>{o.current.unlock();let he=n.current;Q.code==="ShiftLeft"||Q.code==="ArrowLeft"||Q.code==="KeyZ"?(c.current.L=!0,N(),Q.code==="ShiftLeft"&&f.current==="quest"&&he.mode==="playing"&&!he.balls.some(me=>me.shooter)&&se()):Q.code==="ShiftRight"||Q.code==="ArrowRight"||Q.code==="Slash"?(c.current.R=!0,N(),Q.code==="ShiftRight"&&f.current==="quest"&&he.mode==="playing"&&!he.balls.some(me=>me.shooter)&&se()):Q.code==="Space"||Q.code==="Enter"?he.mode!=="playing"?te():f.current==="quest"&&Q.code==="Space"&&!he.balls.some(me=>me.shooter)?se():$(1):Q.code==="KeyD"&&f.current==="quest"?se():Q.code==="KeyP"?He():Q.code==="KeyX"?Pe(-1):Q.code==="Period"&&Pe(1)},L=Q=>{Q.code==="ShiftLeft"||Q.code==="ArrowLeft"||Q.code==="KeyZ"?(c.current.L=!1,N()):(Q.code==="ShiftRight"||Q.code==="ArrowRight"||Q.code==="Slash")&&(c.current.R=!1,N())},q=Q=>{Q.touches.length===0&&(a.current.clear(),N())},Z=()=>{document.hidden&&X()};return window.addEventListener("keydown",F),window.addEventListener("keyup",L),window.addEventListener("blur",X),window.addEventListener("touchend",q,{passive:!0}),window.addEventListener("touchcancel",X,{passive:!0}),document.addEventListener("visibilitychange",Z),()=>{window.removeEventListener("keydown",F),window.removeEventListener("keyup",L),window.removeEventListener("blur",X),window.removeEventListener("touchend",q),window.removeEventListener("touchcancel",X),document.removeEventListener("visibilitychange",Z)}},[N,X,te,$,Pe,se,He]),os(()=>{let F=e.current,L=t.current,q=i.current;if(!F||!L||!q)return;let Z=null;try{Z=new Kl(F),s.current=Z,globalThis.__wrathWebGL=!0}catch(I){console.error("WebGL init failed:",I),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let Q=new ResizeObserver(()=>{let I=q.getBoundingClientRect(),A=Math.max(1,Math.floor(I.width)),C=Math.max(1,Math.floor(I.height));Z?.resize(A,C);let V=Math.min(window.devicePixelRatio||1,2);L.width=Math.floor(A*V),L.height=Math.floor(C*V)});Q.observe(q);let he=0,me=performance.now(),De=0,ke=I=>{let A=n.current;A.score+=I*A.mult,A.score>A.best&&(A.best=A.score,sc(A.best))},et=()=>f.current==="quest"&&l.current.active,K=()=>{let I=l.current;return et()&&(p.current||g.current||I.phase==="blessing")},qt=()=>{let I=n.current,A=null;for(let C of I.balls)C.dead||(!A||C.y<A.y)&&(A=C);return A},mt=(I,A,C)=>{let V=l.current,le=u.current;if(!I.alive||V.phase!=="combat")return;let ne=Vh(le)*Xh(V)*A,ve=C!==null&&V.dashBallId===C.id&&V.dashT>0;ve&&(ne*=1.6+le.upgrades.dash*.12+V.blessings.hermes*.35,V.dashBallId=null,V.dashT=0),I.hitCd=.22,tc(V,le,I,ne),ve&&Er(V,I.x,I.y-I.r-34,"DASH STRIKE!","#ffd75e",12),Z?.spawnBurst(I.x,I.y,ve?16766814:16773568,ve?14:6,3),ke(Math.round(ne)*10)},Tt=()=>{let I=l.current,A=u.current;if(I.phase!=="combat"||nc(I).length>0)return;I.gateOpen=!0,I.gateShatter=1,I.phase="cleared",I.phaseT=0;let C=ec(I,A,12+I.floor*4,197,wo(I.floor)+60);A.bestFloor<I.floor&&(A.bestFloor=I.floor),bo(A),ke(1e4*I.floor),Ne(),I.floor>=10?ns(I,"FLOOR CLEARED! GATE UNLOCKED!","ZEUS'S AVATAR HAS FALLEN!",2.2):ns(I,"FLOOR CLEARED! GATE UNLOCKED!","+"+C+" DRACHMAS \xB7 CLIMB TO FLOOR "+(I.floor+1)+"!",2.2),o.current.realmUp(je[I.floor-1].noteHz)},Ne=()=>{let I=n.current;I.lightningFlash=Math.max(I.lightningFlash,.7),I.realmFlash=1},Gt=(I,A)=>{if(!et())return;let V=l.current.enemies.find(le=>le.alive&&le.bumper===I);V&&V.hitCd<=0&&mt(V,1,A),Tt()},st=(I,A)=>{if(!et())return;let V=l.current.enemies.find(le=>le.alive&&le.target===I);V&&V.hitCd<=0&&mt(V,1.25,A),Tt()},lt=(I,A)=>{if(!et())return;let C=l.current,V=u.current;if(C.blessings.poseidon<=0||C.phase!=="combat"||C.flipperWaveCd>0)return;C.flipperWaveCd=.45;let le=170;Ro(C,{kind:"ring",x:I.x,y:I.y,x2:I.x,y2:I.y,life:.5,maxLife:.5,color:"#3fb8ff",r:le*.6});let ne=!1;for(let ve of C.enemies)ve.alive&&Math.hypot(ve.x-I.x,ve.y-I.y)<le&&(tc(C,V,ve,Vh(V)*Xh(C)*.6*C.blessings.poseidon,{crit:!1}),ne=!0);ne&&Tt()},B=I=>{let A=l.current;if(!(A.phase!=="combat"||I.shooter||I.rampId!==null)){for(let C of A.enemies){if(!C.alive||C.bumper>=0||C.target>=0||C.hitCd>0)continue;let V=I.x-C.x,le=I.y-C.y,ne=C.r+9.5,ve=Math.hypot(V,le);if(ve<ne&&ve>1e-4){let Ae=V/ve,Ze=le/ve;I.x=C.x+Ae*(ne+.5),I.y=C.y+Ze*(ne+.5);let Me=I.vx*Ae+I.vy*Ze;Me<0&&(I.vx-=1.6*Me*Ae,I.vy-=1.6*Me*Ze),I.vx+=Ae*120,I.vy+=Ze*120,mt(C,1,I)}}Tt()}},w=I=>{let A=l.current;if(I.shooter||I.rampId!==null||I.pegasusCarry||I.odysseyCarry)return;let C=wo(A.floor);A.gateOpen?A.phase==="cleared"&&A.floor<10&&I.y<C-9.5&&oe():A.phase==="combat"&&I.vy<0&&I.y-9.5<C&&I.y>C-80&&(I.y=C+9.5,I.vy=Math.max(160,Math.abs(I.vy)*.55),A.calloutT<=.2&&ns(A,"GOLDEN GATE SEALED",nc(A).length+" FOES REMAIN ON FLOOR "+A.floor,.9))},oe=()=>{let I=l.current;I.phase!=="cleared"||I.floor>=10||(I.phase="blessing",I.picker=Nf(I),_([...I.picker]),M(!0),X())},we=()=>{let I=l.current,A=u.current,C=n.current;if(!h.current||(h.current=!1,!et()||C.mode!=="playing"||I.dashCd>0||K()))return;let V=C.balls.find(ie=>!ie.dead&&!ie.shooter&&!ie.pegasusCarry&&!ie.odysseyCarry&&ie.rampId===null);if(!V)return;let le=nc(I),ne=197,ve=wo(I.floor)+30,Ae=null;if(le.length>0){let ie=1/0;for(let ee of le){let re=Math.hypot(ee.x-V.x,ee.y-V.y);re<ie&&(ie=re,Ae=ee)}ne=Ae.x,ve=Ae.y}else if(!I.gateOpen)return;let Ze=ne-V.x,Me=ve-V.y,U=Math.hypot(Ze,Me)||1;Ze/=U,Me/=U;let H=1180+A.upgrades.dash*50;V.vx=Ze*H,V.vy=Me*H,V.stuckT=0,V.stuckX=V.x,V.stuckY=V.y,I.dashCd=Wh(I,A),I.dashFlash=1,I.dashBallId=V.id,I.dashT=1.1,I.dashTargetId=Ae?Ae.id:-1,Ro(I,{kind:"dash",x:V.x,y:V.y,x2:V.x+Ze*120,y2:V.y+Me*120,life:.4,maxLife:.4,color:"#ffd75e",r:0}),Z?.spawnBurst(V.x,V.y,16766814,16,2),o.current.pegasusSwoop()},Ee=I=>{let A=l.current,C=u.current,V=n.current;if(!(!et()||V.mode!=="playing")&&!(p.current||g.current)&&(Bf(A,I),A.dashT>0&&(A.dashT-=I,A.dashT<=0&&(A.dashBallId=null)),A.phase!=="blessing")){if(we(),A.blessings.ares>0&&(A.trailT-=I,A.trailT<=0)){A.trailT=.06;for(let le of V.balls)!le.dead&&!le.shooter&&Z?.spawnBurst(le.x,le.y+6,16738858,1,1.2)}if(A.phase==="cleared")if(A.phaseT+=I,A.floor>=10){if(A.phaseT>1.4){A.phase="victory",C.wins+=1,C.bestFloor=10;let le=ec(A,C,120,197,120);bo(C),ns(A,"OLYMPUS CONQUERED!","ODYSSEY COMPLETE \xB7 +"+le+" DRACHMAS",6),V.mode="gameover"}}else{let le=qt();(A.phaseT>6||le&&le.y<Lf(A.floor)-250)&&oe()}}},Fe=I=>{let A=l.current;if(A.shieldReady)A.shieldReady=!1,Er(A,I.x,I.y-60,"AEGIS SAVED YOU!","#ffd166",14);else if(A.hearts>0)A.hearts-=1,Er(A,I.x,I.y-60,"-1 \u2665","#ff4d6a",16);else return!1;return I.dead=!1,I.shooter=!1,I.x=197,I.y=2330,I.vx=(Math.random()-.5)*80,I.vy=-760,I.z=0,I.rampId=null,I.stuckT=0,I.stuckX=I.x,I.stuckY=I.y,Z?.spawnBurst(I.x,I.y,16765286,18,4),ns(A,"THE FATES SPARE YOU!",A.hearts+" HEART"+(A.hearts===1?"":"S")+" LEFT",1.4),o.current.realmUp(330),!0},Be=I=>{let A=n.current;A.time+=I;for(let U=0;U<A.bumperFlash.length;U++)A.bumperFlash[U]=Math.max(0,A.bumperFlash[U]-I*4.5);for(let U=0;U<A.targetFlash.length;U++)A.targetFlash[U]=Math.max(0,A.targetFlash[U]-I*4);for(let U=0;U<A.slingFlash.length;U++)A.slingFlash[U]=Math.max(0,A.slingFlash[U]-I*5);for(let U=0;U<A.checkpointFlash.length;U++)A.checkpointFlash[U]=Math.max(0,A.checkpointFlash[U]-I*3);for(let U=0;U<A.checkpointCooldown.length;U++)A.checkpointCooldown[U]=Math.max(0,A.checkpointCooldown[U]-I);for(let U=0;U<A.rampFlash.length;U++)A.rampFlash[U]=Math.max(0,A.rampFlash[U]-I*2.2);for(let U=0;U<A.godFlash.length;U++)A.godFlash[U]=Math.max(0,A.godFlash[U]-I*2.8);A.lightningFlash=Math.max(0,A.lightningFlash-I*1.4),A.realmFlash=Math.max(0,A.realmFlash-I*1.8),A.bannerT>0&&(A.bannerT=Math.max(0,A.bannerT-I)),A.pegasus.cooldown>0&&(A.pegasus.cooldown=Math.max(0,A.pegasus.cooldown-I)),A.odyssey.cooldown>0&&(A.odyssey.cooldown=Math.max(0,A.odyssey.cooldown-I));{let U=A.odyssey;if(U.phase===0){let H=vn.x+Math.sin(A.time*.5)*26,ie=vn.y+Math.cos(A.time*.37)*10,ee=H-U.x;U.x+=(H-U.x)*Math.min(1,I*3),U.y+=(ie-U.y)*Math.min(1,I*3);let qe=(ee>=0?0:Math.PI)-U.heading;for(;qe>Math.PI;)qe-=Math.PI*2;for(;qe<-Math.PI;)qe+=Math.PI*2;U.heading+=qe*Math.min(1,I*2.5),U.rowRate=1,U.carry=!1}else if(U.phase===1){U.t+=I;let H=Math.min(1,U.t/U.dur),ie=H*H*(3-2*H),ee=U.toX-U.fromX,re=U.toY-U.fromY,qe=Math.hypot(ee,re)||1,kt=Math.sin(H*Math.PI)*Math.min(70,qe*.18)*(U.toX>=U.fromX?-1:1),Pt=U.fromX+ee*ie+-re/qe*kt,Nt=U.fromY+re*ie+ee/qe*kt,Zt=Pt-U.x,zt=Nt-U.y;Zt*Zt+zt*zt>.01&&(U.heading=Math.atan2(zt,Zt)),U.x=Pt,U.y=Nt,U.rowRate=2.6,U.carry=!0;let ot=A.balls.find(an=>an.id===U.ballId);ot&&!ot.dead&&(ot.x=U.x+7,ot.y=U.y,ot.vx=0,ot.vy=0,ot.z=.92,ot.odysseyCarry=!0),H>=1&&(ot&&!ot.dead&&(ot.odysseyCarry=!1,ot.x=U.destX,ot.y=U.destY,ot.z=0,ot.vx=(Math.random()-.5)*120,ot.vy=U.destName==="OLYMPUS"?-150:190,ot.stuckT=0,ot.stuckX=ot.x,ot.stuckY=ot.y,ot.boxT=0,ot.boxMinX=ot.boxMaxX=ot.x,ot.boxMinY=ot.boxMaxY=ot.y,ot.rampCooldown=Math.max(ot.rampCooldown,.8),Z?.spawnBurst(ot.x,ot.y,8382719,18,4)),U.ballId=null,U.carry=!1,U.cooldown=Sf,U.phase=2,U.t=0,U.dur=1.3,U.fromX=U.x,U.fromY=U.y,G(`LANDED AT ${U.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{U.t+=I;let H=Math.min(1,U.t/U.dur),ie=H*H*(3-2*H),ee=vn.x+Math.sin(A.time*.5)*26,re=vn.y+Math.cos(A.time*.37)*10,qe=U.fromX+(ee-U.fromX)*ie,kt=U.fromY+(re-U.fromY)*ie,Pt=qe-U.x,Nt=kt-U.y;Pt*Pt+Nt*Nt>.01&&(U.heading=Math.atan2(Nt,Pt)),U.x=qe,U.y=kt,U.rowRate=1.6,H>=1&&(U.phase=0,U.t=0)}}if(A.shakeT>0&&(A.shakeT=Math.max(0,A.shakeT-I),A.shakeT<=0&&(A.shakeX=0,A.shakeY=0)),A.tiltDecay>0&&(A.tiltDecay-=I,A.tiltDecay<=0&&(A.tiltCount=Math.max(0,A.tiltCount-1))),A.mode==="attract"){let U=(Math.sin(A.time*.28-Math.PI*.5)+1)*.5;A.camY=2160-U*1780,A.activeRealm=Lo(A.camY).level,A.pegasus.wingPhase+=I*7.2,A.pegasus.x=197+Math.sin(A.time*.9)*115,A.pegasus.y=A.camY-120+Math.cos(A.time*1.1)*45,A.pegasus.z=3.6+Math.sin(A.time*2.2)*.45,A.pegasus.heading=Math.cos(A.time*.9)*.42;return}if(A.autoLaunchTimer>0&&(A.autoLaunchTimer-=I,A.plungerPull=Math.min(1,(.42-A.autoLaunchTimer)*2.4),A.autoLaunchTimer<=0&&$(1)),A.labyrinthActive){A.labyrinthTime+=I;return}if(Ee(I),K())return;let C=8,V=I/C,le=570;for(let U=0;U<C;U++){for(let H=0;H<A.flippers.length;H++){let ie=A.flippers[H],ee=wi[H];ie.prevAngle=ie.angle;let re=ie.pressed?ee.upAngle:ee.restAngle,qe=ie.pressed?25:14,kt=re-ie.angle,Pt=qe*V;Math.abs(kt)<=Pt?ie.angle=re:ie.angle+=Math.sign(kt)*Pt,ie.omega=(ie.angle-ie.prevAngle)/V}for(let H of A.balls){if(H.dead)continue;if(H.odysseyCarry){H.vx=0,H.vy=0,H.z=.92;continue}if(H.pegasusCarry){H.x+=(197-H.x)*Math.min(1,V*6),H.y-=520*V,H.vx=0,H.vy=-520,A.pegasus.x=H.x,A.pegasus.y=H.y-10,A.pegasus.z=3.2,A.pegasus.heading=0,H.y<=H.pegasusTargetY&&(H.pegasusCarry=!1,H.vy=-260,H.vx=(Math.random()-.5)*90,A.pegasus.active=!1,A.pegasus.carryBallId=null,Z?.spawnBurst(H.x,H.y,16771189,16,4));continue}if(H.rampId!==null){let ee=Gi[H.rampId];H.rampDist+=ee.speed*V;let re=TE(H.rampId,H.rampDist);H.x=re.x,H.y=re.y,H.z=re.z,H.vx=0,H.vy=ee.kind==="climb"?-ee.speed:ee.speed,A.rampFlash[H.rampId]=Math.max(A.rampFlash[H.rampId],.85),U===0&&Math.random()<.4&&Z?.spawnBurst(H.x,H.y,ee.color,1,2),re.done&&(H.rampId=null,H.rampDist=0,H.z=0,H.vx=ee.exitVx,H.vy=ee.exitVy,H.rampCooldown=1.2,Z?.spawnBurst(H.x,H.y,ee.color,10,3));continue}if(H.rampCooldown>0&&(H.rampCooldown=Math.max(0,H.rampCooldown-V)),H.z=0,H.shooter){H.x=776*.5,H.y=2436,H.vx=0,H.vy=0;continue}H.vy+=le*V;let ie=Math.hypot(H.vx,H.vy);if(ie>1380){let ee=1380/ie;H.vx*=ee,H.vy*=ee}if(H.x+=H.vx*V,H.y+=H.vy*V,H.rampCooldown<=0){for(let ee of Gi){let re=H.x-ee.mouthX,qe=H.y-ee.mouthY;if(re*re+qe*qe<=ee.mouthR*ee.mouthR&&(ee.minVy===0?Math.hypot(H.vx,H.vy)>=90:H.vy<=ee.minVy)){H.rampId=ee.id,H.rampDist=0,A.rampFlash[ee.id]=1,ke(ee.points),o.current.rampRide(ee.kind),Z?.spawnBurst(ee.mouthX,ee.mouthY,ee.color,12,3.5),G(ee.name,ee.subtitle,ee.cssColor,2);break}}if(H.rampId!==null)continue}if(A.labyrinthCooldown<=0&&!A.labyrinthActive&&Math.hypot(H.x-hn.x,H.y-hn.y)<hn.r+9.5*.4){A.labyrinthActive=!0,A.labyrinthBallId=H.id,A.labyrinthTime=0,H.vx=0,H.vy=0,H.x=hn.x,H.y=hn.y,o.current.labyrinthTone(!1),Z?.spawnBurst(hn.x,hn.y,13935671,18,3.5),G("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2);continue}{let ee=A.odyssey;if(ee.phase===0&&ee.cooldown<=0&&A.mode==="playing"&&!H.dead&&!H.shooter&&!H.pegasusCarry&&H.rampId===null&&Math.hypot(H.x-ee.x,H.y-ee.y)<bf){let re=Math.floor(Math.random()*Ms.length);re===ee.lastDrop&&(re=(re+1+Math.floor(Math.random()*(Ms.length-1)))%Ms.length),Math.abs(Ms[re].y-H.y)<160&&(re=(re+3)%Ms.length),ee.lastDrop=re;let qe=Ms[re];ee.phase=1,ee.t=0,ee.dur=Oh,ee.fromX=ee.x,ee.fromY=ee.y,ee.destName=qe.name,ee.destX=qe.x,ee.destY=qe.y,ee.toX=qe.x-7,ee.toY=qe.y,ee.ballId=H.id,ee.carry=!0,H.odysseyCarry=!0,H.vx=0,H.vy=0,H.x=ee.x+7,H.y=ee.y,H.z=.92,H.stuckT=0,ke(500),o.current.odysseyVoyage(),Z?.spawnBurst(ee.x,ee.y,8382719,16,3.5),G("ODYSSEY VOYAGE! +500",`SAILING TO ${qe.name}!`,"#7fe8ff",1.6);continue}}for(let ee of Do)Math.abs(H.x-ee.x)<ee.w*.5+9.5*.5&&Math.abs(H.y-ee.y)<ee.h*.5&&(H.vy=Math.min(H.vy-1800*V,ee.vy),H.vx+=ee.vx*V*4,U===0&&Math.random()<.35&&Z?.spawnBurst(H.x,H.y,je[ee.realm-1].primary,2,2.2));if(!H.shooter&&!H.pegasusCarry&&H.rampId===null){for(let ee of Qh)if(H.x>=ee.x1&&H.x<=ee.x2&&H.y>=ee.y1&&H.y<=ee.y2){H.vy>cc&&(H.vy=Math.max(cc,H.vy-jh*V)),H.vx+=(ee.side<0?1:-1)*60*V,A.phalanxCooldown<=0&&(A.phalanxCooldown=eu,A.phalanxFlash=1,ke(300),o.current.phalanx(),G("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),Z?.spawnBurst(H.x,H.y,14726734,12,3.2));break}}for(let ee=0;ee<br.length;ee++){let re=br[ee];H.y<re.y-165&&H.vy<-80&&!A.checkpointArmed[ee]&&A.checkpointCooldown[ee]<=0&&(A.checkpointArmed[ee]=!0,A.checkpointFlash[ee]=.8),A.checkpointArmed[ee]&&H.vy>0&&H.x>=re.x1-9.5&&H.x<=re.x2+9.5&&H.y+9.5>=re.y-6&&H.y-9.5<=re.y+10&&(H.y=re.y-9.5-6,H.vy=-Math.max(460,Math.abs(H.vy)*.85),H.vx+=(Math.random()-.5)*110,A.checkpointArmed[ee]=!1,A.checkpointCooldown[ee]=4,A.checkpointFlash[ee]=1,ke(2500),o.current.bumper(420),Z?.spawnBurst(H.x,re.y,je[re.realm-1].primary,10,3))}for(let ee of Ho){let{cx:re,cy:qe}=rc(H.x,H.y,ee.x1,ee.y1,ee.x2,ee.y2),kt=H.x-re,Pt=H.y-qe,Nt=Math.hypot(kt,Pt);if(Nt<9.5&&Nt>1e-5){let Zt=kt/Nt,zt=Pt/Nt;H.x=re+Zt*9.5,H.y=qe+zt*9.5;let ot=H.vx*Zt+H.vy*zt;if(ot<0){let an=ee.rest??.55;H.vx-=(1+an)*ot*Zt,H.vy-=(1+an)*ot*zt,ee.sling&&ee.slingId!==void 0&&Math.abs(ot)>65&&(H.vx+=Zt*380,H.vy+=zt*380-110,A.slingFlash[ee.slingId]=1,ke(1200),o.current.bumper(310),Z?.spawnBurst(re,qe,je[A.activeRealm-1].primary,6,2.5))}}}for(let ee=0;ee<A.flippers.length;ee++){let re=wi[ee],qe=A.flippers[ee],kt=re.px+Math.cos(qe.angle)*re.len,Pt=re.py+Math.sin(qe.angle)*re.len,{cx:Nt,cy:Zt,t:zt}=rc(H.x,H.y,re.px,re.py,kt,Pt),ot=re.rBase+(re.rTip-re.rBase)*zt,an=9.5+ot,ni=H.x-Nt,ii=H.y-Zt,Un=Math.hypot(ni,ii);if(Un<an&&Un>1e-5){let _n=ni/Un,bn=ii/Un;H.x=Nt+_n*(an+.3),H.y=Zt+bn*(an+.3);let si=Nt-re.px,On=Zt-re.py,bs=-qe.omega*On,Co=qe.omega*si,ac=H.vx-bs,lc=H.vy-Co,Ss=ac*_n+lc*bn,_r=qe.pressed&&Math.abs(qe.omega)<1.5&&Math.abs(qe.angle-re.upAngle)<.06&&bn<-.2;if(Ss<0){let R=Math.abs(qe.omega)>2?.85:.42;if(_r&&(R=.1),H.vx-=(1+R)*Ss*_n,H.vy-=(1+R)*Ss*bn,re.side==="L"&&qe.omega<-4||re.side==="R"&&qe.omega>4){let J=230+zt*290;H.vx+=_n*J*.55,H.vy=Math.min(H.vy-J*.88,-680-zt*340)}else zt<.25&&Math.hypot(H.vx,H.vy)<95&&!qe.pressed&&(H.vx+=(re.side==="L"?1:-1)*55)}if(et()&&Ss<0&&lt(H,ee),_r){let R=Math.cos(qe.angle),J=Math.sin(qe.angle),de=H.vx*R+H.vy*J;Math.abs(de)<260&&(H.vx-=R*de*.16,H.vy-=J*de*.16)}}}for(let ee=0;ee<oi.length;ee++){let re=oi[ee],qe=H.x-re.x,kt=H.y-re.y,Pt=Math.hypot(qe,kt),Nt=9.5+re.r;if(Pt<Nt&&Pt>1e-5){let Zt=qe/Pt,zt=kt/Pt;H.x=re.x+Zt*(Nt+.5),H.y=re.y+zt*(Nt+.5),H.vx=Zt*re.kick,H.vy=zt*re.kick-(re.kind==="anvil"?210:75),A.bumperFlash[ee]=1,A.godFlash[re.realm-1]=1,ke(re.points),o.current.bumper(je[re.realm-1].noteHz*1.4),Z?.spawnBurst(re.x+Zt*re.r,re.y+zt*re.r,je[re.realm-1].primary,8,3.2),Gt(ee,H),ee===Sr&&(ke(2500),A.prometheusFlash=1,A.prometheusPeck=1,o.current.eagleSquawk(),Z?.spawnBurst(re.x,re.y-10,16761418,14,3.6),G("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let ee=0;ee<ai.length;ee++){let re=ai[ee];if(re.kind==="drop"&&A.targetDown[ee])continue;let qe=Math.max(re.w,re.h)*.48,kt=Math.min(re.w,re.h)*.5,Pt=re.w>re.h,Nt=Pt?Math.cos(re.angle):-Math.sin(re.angle),Zt=Pt?Math.sin(re.angle):Math.cos(re.angle),{cx:zt,cy:ot}=rc(H.x,H.y,re.x-Nt*qe,re.y-Zt*qe,re.x+Nt*qe,re.y+Zt*qe),an=H.x-zt,ni=H.y-ot,ii=kt+9.5;if(an*an+ni*ni<ii*ii){let Un=Math.max(1e-4,Math.hypot(an,ni)),_n=an/Un,bn=ni/Un;if(re.x<90&&_n<.25?(_n=.92,bn=bn*.35):re.x>300&&_n>-.25&&(_n=-.92,bn=bn*.35),H.x=zt+_n*(ii+.8),H.y=ot+bn*(ii+.8),H.vx=_n*420,H.vy=bn*420,A.targetFlash[ee]=1,ke(re.points),st(ee,H),re.kind==="pegasus")ze(H);else if(re.kind==="crown")A.summits+=1,A.mult=Math.min(8,A.mult+1),A.lightningFlash=1,A.realmFlash=1,o.current.zeusThunder(),Z?.spawnBurst(re.x,re.y,16771189,24,5.5),G("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*A.mult).toLocaleString()} \xB7 ${A.mult}X`,"#ffe97d",3),A.godFlash[9]=1,H.gold=!0,H.vx=220,H.vy=180;else if(re.kind==="shield")A.checkpointArmed=[!0,!0,!0,!0],o.current.realmUp(je[7].noteHz),Z?.spawnBurst(re.x,re.y,je[7].primary,12,3.5),G("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",je[7].cssPrimary,1.8);else if(re.kind==="drop"){A.targetDown[ee]=!0,o.current.bumper(je[re.realm-1].noteHz*1.8),Z?.spawnBurst(re.x,re.y,je[re.realm-1].primary,10,3);let si=ai.map((On,bs)=>({d:On,idx:bs})).filter(On=>On.d.kind==="drop"&&On.d.realm===re.realm);si.every(On=>A.targetDown[On.idx])&&(ke(25e3),G(`${je[re.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",je[re.realm-1].cssPrimary,1.6),si.forEach(On=>A.targetDown[On.idx]=!1))}}}et()&&(B(H),w(H)),H.x<22+9.5&&(H.x=22+9.5,H.vx=Math.abs(H.vx)*.6),H.x>404-9.5&&(H.x=404-9.5,H.vx=-Math.abs(H.vx)*.6),H.y<24&&(H.y=24,H.vy=Math.abs(H.vy)*.6),H.y>2535&&(H.dead=!0,et()&&A.mode==="playing"&&l.current.phase!=="victory"&&Fe(H))}}for(let U of A.balls){let H=!1;for(let ie=0;ie<A.flippers.length&&!H;ie++){let ee=A.flippers[ie];if(!ee.pressed)continue;let re=wi[ie],qe=re.px+Math.cos(ee.angle)*re.len,kt=re.py+Math.sin(ee.angle)*re.len,{cx:Pt,cy:Nt}=rc(U.x,U.y,re.px,re.py,qe,kt);(Math.hypot(U.x-Pt,U.y-Nt)<55||Math.hypot(U.x-re.px,U.y-re.py)<55)&&(H=!0)}if(H||U.dead||U.shooter||U.pegasusCarry||U.odysseyCarry||U.rampId!==null||A.labyrinthActive){U.stuckT=0,U.stuckX=U.x,U.stuckY=U.y,U.boxT=0,U.boxMinX=U.boxMaxX=U.x,U.boxMinY=U.boxMaxY=U.y;continue}if(Math.hypot(U.x-U.stuckX,U.y-U.stuckY)>32?(U.stuckX=U.x,U.stuckY=U.y,U.stuckT=0):U.stuckT+=I,U.stuckT>=.9){let ie=U.x<197?1:-1,ee=!1;for(let re of wi)Math.abs(U.y-(re.py-8))<26&&Math.abs(U.x-re.px)<92&&Math.abs(U.x-re.px)>8&&(re.side==="L"?U.x<re.px:U.x>re.px)&&(ee=!0);if(ee){let re=wi.find(qe=>Math.abs(U.y-(qe.py-8))<26&&Math.abs(U.x-qe.px)<92&&(qe.side==="L"?U.x<qe.px:U.x>qe.px));re&&(U.x=re.side==="L"?re.px+44:re.px-44,U.y=re.py+34),U.vx=ie*200,U.vy=220}else U.x=Math.max(22+9.5+10,Math.min(372-9.5-10,U.x+ie*14)),U.y=Math.max(55,U.y-8),U.vx=ie*280,U.vy=-260;U.stuckT=0,U.stuckX=U.x,U.stuckY=U.y,U.boxT=0,U.boxMinX=U.boxMaxX=U.x,U.boxMinY=U.boxMaxY=U.y,Z?.spawnBurst(U.x,U.y,je[A.activeRealm-1].primary,6,2.2)}}A.sisyphusPush>0?(A.sisyphusPush=Math.max(0,A.sisyphusPush-I*2.6),A.sisyphusPush===0&&(A.sisyphusReturn=1)):A.sisyphusReturn>0&&(A.sisyphusReturn=Math.max(0,A.sisyphusReturn-I*.55)),A.prometheusFlash=Math.max(0,A.prometheusFlash-I*1.6),A.prometheusPeck=Math.max(0,A.prometheusPeck-I*1.2),A.labyrinthCooldown>0&&(A.labyrinthCooldown=Math.max(0,A.labyrinthCooldown-I)),A.phalanxCooldown>0&&(A.phalanxCooldown=Math.max(0,A.phalanxCooldown-I)),A.phalanxFlash>0&&(A.phalanxFlash=Math.max(0,A.phalanxFlash-I*1.4)),A.labyrinthShield>0&&(A.labyrinthShield=Math.max(0,A.labyrinthShield-I));let ne=A.godAttack,ve=A.balls.find(U=>!U.dead&&!U.shooter),Ae=A.balls.find(U=>!U.dead&&!U.shooter&&!U.pegasusCarry&&U.rampId===null);if(!A.labyrinthActive){if(ne.phase==="idle"){if(ve&&(ne.cooldown-=I,ne.cooldown<=0)){let U=Ae??ve,H=Lo(U.y).level,ie=No[H-1],ee=je[H-1];ne.level=H,ne.phase="charge",ne.dur=.75,ne.timer=ne.dur,ne.originX=ie.x,ne.originY=ie.y,ne.targetX=Math.max(58,Math.min(336,U.x)),ne.targetY=Math.max(ee.yTop+45,Math.min(ee.yBot-45,U.y)),ne.projX=ie.x,ne.projY=ne.targetY,ne.hitApplied=!1,A.godFlash[H-1]=1,o.current.godPower(H,!1),G(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][H-1],`${ee.name} CHARGES POWER\u2026`,ee.cssPrimary,1.1)}}else if(ne.phase==="charge")ne.timer-=I,A.godFlash[ne.level-1]=1,ne.timer<=0&&(ne.phase="fire",ne.dur=ne.level===8?1.8:1.2,ne.timer=ne.dur,ne.hitApplied=!1,o.current.godPower(ne.level,!0),Z?.spawnBurst(ne.originX,ne.originY,je[ne.level-1].primary,14,3.5),ne.level===7&&(A.shakeX=8,A.shakeY=6,A.shakeT=.24),ne.level===10&&(A.lightningFlash=.95),G(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][ne.level-1],`${je[ne.level-1].name} ATTACKS \u2014 DODGE!`,je[ne.level-1].cssAccent,1.4));else if(ne.phase==="fire"){ne.timer-=I;let U=Math.max(0,Math.min(1,1-ne.timer/ne.dur));A.godFlash[ne.level-1]=Math.max(A.godFlash[ne.level-1],.85);let ie=A.labyrinthShield>0?void 0:Ae;if(ne.level===2||ne.level===4||ne.level===6)ne.projX=390-U*380,ne.projY=ne.targetY,ie&&!ne.hitApplied&&Math.abs(ie.x-ne.projX)<34&&Math.abs(ie.y-ne.projY)<(ne.level===6?32:85)&&(ne.hitApplied=!0,ie.vx-=250,ie.vy+=ne.level===6?140:40,Z?.spawnBurst(ie.x,ie.y,je[ne.level-1].primary,12,2.8));else if(ne.level===5)ne.projX=ne.targetX,ne.projY=ne.targetY,ie&&!ne.hitApplied&&U<.55&&Math.abs(ie.y-ne.targetY)<34&&(ne.hitApplied=!0,ie.vx+=230,ie.vy-=90,Z?.spawnBurst(ie.x,ie.y,je[4].primary,12,2.8));else if(ne.level===1)ie&&ie.y>2200&&(ie.vy+=240*I);else if(ne.level===3||ne.level===7){let ee=30+U*180;if(ie&&!ne.hitApplied&&Math.hypot(ie.x-ne.targetX,ie.y-ne.targetY)<ee){ne.hitApplied=!0;let re=ie.x<197?1:-1;ie.vx+=re*200,ie.vy+=ne.level===3?120:-130}}else if(ne.level===8)ie&&ie.vy<0&&ie.x>=136&&ie.x<=258&&Math.abs(ie.y-525)<16&&(ie.y=542,ie.vy=Math.abs(ie.vy)*.75+140,ie.vx+=(ie.x<197?-1:1)*140,Z?.spawnBurst(ie.x,525,je[7].primary,8,2.5));else if(ne.level===9){if(ie&&Math.hypot(ie.x-ne.targetX,ie.y-ne.targetY)<130){let ee=Math.atan2(ie.y-ne.targetY,ie.x-ne.targetX)+Math.PI*.5;ie.vx+=Math.cos(ee)*300*I,ie.vy+=Math.sin(ee)*220*I}}else ne.level===10&&ie&&!ne.hitApplied&&U<.35&&Math.hypot(ie.x-ne.targetX,ie.y-ne.targetY)<62&&(ne.hitApplied=!0,ie.vy=Math.max(ie.vy+320,300),ie.vx+=(Math.random()-.5)*180,Z?.spawnBurst(ie.x,ie.y,16771189,18,4.2));ne.timer<=0&&(ne.phase="idle",ne.level=0,ne.cooldown=1.55+Math.random()*1)}}let Ze=A.balls.filter(U=>!U.dead);Ze.length<A.balls.length&&(A.balls=Ze,A.balls.length===0&&(o.current.drain(),A.tilted=!1,A.tiltCount=0,A.ballNum<A.maxBalls?(A.ballNum+=1,k(!0),G(`BALL ${A.ballNum} OF ${A.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(A.mode="gameover",G("GAME OVER",`FINAL SCORE ${Math.round(A.score).toLocaleString("en-US")}`,"#ff7b54",6))));let Me=A.camY;if(A.balls.length>0){let U=2500;for(let ie of A.balls)ie.y<U&&(U=ie.y);Me=Math.max(320,Math.min(2235,U-100));let H=Lo(U);if(H.level!==A.activeRealm){let ie=H.level>A.activeRealm;A.activeRealm=H.level,ie&&(A.realmFlash=1,H.level===10?(A.lightningFlash=.9,o.current.zeusThunder()):o.current.realmUp(H.noteHz),H.level>A.highestRealm&&(A.highestRealm=H.level,ke(H.level*5e3)),A.odyssey.phase===1&&A.odyssey.carry||G(`LVL ${H.level} \xB7 ${H.name}`,H.title,H.cssPrimary,1.7))}}if(A.camY+=(Me-A.camY)*Math.min(1,I*6.8),A.pegasus.wingPhase+=I*(A.pegasus.active?15:6.5),!A.pegasus.active){let U=197+Math.sin(A.time*.85)*125,H=Math.max(150,A.camY-210+Math.cos(A.time*1.05)*40);A.pegasus.x+=(U-A.pegasus.x)*Math.min(1,I*3),A.pegasus.y+=(H-A.pegasus.y)*Math.min(1,I*3),A.pegasus.z=3.8+Math.sin(A.time*2.4)*.45,A.pegasus.heading=Math.cos(A.time*.85)*.45}},ge=()=>{let I=L.getContext("2d");if(!I)return;let A=L.width,C=L.height,V=Math.min(window.devicePixelRatio||1,2);I.clearRect(0,0,A,C);let le=n.current,ne=je[Math.max(0,Math.min(9,le.activeRealm-1))],ve=A-16*V,Ae=26*V,Ze=C-30*V,Me=Math.max(60,Ze-Ae);I.save(),I.fillStyle="rgba(8, 10, 18, 0.62)",I.strokeStyle="rgba(218, 180, 92, 0.45)",I.lineWidth=1*V,I.beginPath(),I.roundRect(ve-8*V,Ae-8*V,16*V,Me+16*V,8*V),I.fill(),I.stroke();for(let H=0;H<10;H++){let ie=1-H/9,ee=Ae+ie*Me,re=le.activeRealm===H+1;I.fillStyle=re?je[H].cssPrimary:"rgba(255,255,255,0.28)",I.beginPath(),I.arc(ve,ee,(re?4.2:2.3)*V,0,Math.PI*2),I.fill()}if(le.balls.length>0){let H=2500;for(let re of le.balls)re.y<H&&(H=re.y);let ie=Math.max(0,Math.min(1,H/2500)),ee=Ae+ie*Me;I.fillStyle="#ffffff",I.shadowColor=ne.cssPrimary,I.shadowBlur=8*V,I.beginPath(),I.arc(ve,ee,3.6*V,0,Math.PI*2),I.fill(),I.shadowBlur=0}if(I.restore(),le.bannerT>0&&le.bannerText){let H=Math.min(1,le.bannerT*1.8);I.save(),I.globalAlpha=H;let ie=C*.19;I.fillStyle="rgba(8, 9, 16, 0.78)",I.strokeStyle=le.bannerColor,I.lineWidth=1.6*V;let ee=Math.min(A-44*V,300*V),re=48*V;I.beginPath(),I.roundRect((A-ee)*.5,ie-re*.5,ee,re,10*V),I.fill(),I.stroke(),I.textAlign="center",I.textBaseline="middle",I.fillStyle=le.bannerColor,I.font=`900 ${15*V}px Georgia, serif`,I.fillText(le.bannerText,A*.5,ie-8*V),I.fillStyle="#f4ebd0",I.font=`700 ${10.5*V}px "Helvetica Neue", Arial, sans-serif`,I.fillText(le.bannerSub,A*.5,ie+11*V),I.restore()}let U=l.current;if(f.current==="quest"&&U.active&&Z&&le.mode!=="attract"){let H=(ie,ee)=>Z.projectPlayfield(ie,ee,.6);le.mode==="playing"&&Uf(I,U,H,V,A,C,le.time),Of(I,U,V,A,C,{dashCdMax:2.2,drachmas:u.current.drachmas}),p.current&&le.mode==="playing"&&(I.save(),I.fillStyle="rgba(4,5,10,0.45)",I.fillRect(0,0,A,C),I.textAlign="center",I.textBaseline="middle",I.font="900 "+26*V+"px Georgia, serif",I.fillStyle="#ffe28a",I.fillText("PAUSED",A*.5,C*.42),I.restore())}if(le.mode==="attract"||le.mode==="gameover"){I.save();let H=C*.78,ie=.78+.22*Math.sin(le.time*5.2);I.globalAlpha=ie,I.fillStyle="rgba(10, 10, 18, 0.82)",I.strokeStyle="#f0c869",I.lineWidth=1.8*V;let ee=Math.min(A-48*V,286*V),re=58*V;I.beginPath(),I.roundRect((A-ee)*.5,H-re*.5,ee,re,12*V),I.fill(),I.stroke(),I.textAlign="center",I.textBaseline="middle",I.fillStyle="#ffe89e",I.font=`900 ${15*V}px Georgia, serif`,I.fillText(le.mode==="gameover"?"TAP TO CLIMB AGAIN":f.current==="quest"?"TAP TO BEGIN THE ODYSSEY":"TAP TO CLIMB OLYMPUS",A*.5,H-10*V),I.fillStyle="#cbd6e8",I.font=`600 ${10.5*V}px "Helvetica Neue", Arial, sans-serif`,I.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",A*.5,H+12*V),I.restore()}},xe=I=>{let A=Math.min(.033,Math.max(.001,(I-me)/1e3));me=I,Be(A);let C=n.current,V={time:C.time,activeRealm:C.activeRealm,camY:C.camY,balls:C.balls,flippers:C.flippers,bumperFlash:C.bumperFlash,targetDown:C.targetDown,targetFlash:C.targetFlash,slingFlash:C.slingFlash,checkpointArmed:C.checkpointArmed,checkpointFlash:C.checkpointFlash,rampFlash:C.rampFlash,godFlash:C.godFlash,godAttack:{level:C.godAttack.level,phase:C.godAttack.phase,progress:C.godAttack.dur>0?Math.max(0,Math.min(1,1-C.godAttack.timer/C.godAttack.dur)):0,originX:C.godAttack.originX,originY:C.godAttack.originY,targetX:C.godAttack.targetX,targetY:C.godAttack.targetY,projX:C.godAttack.projX,projY:C.godAttack.projY},pegasus:C.pegasus,plungerPull:C.plungerPull,sisyphusPush:C.sisyphusPush,sisyphusReturn:C.sisyphusReturn,prometheusFlash:C.prometheusFlash,prometheusPeck:C.prometheusPeck,labyrinthActive:C.labyrinthActive,labyrinthCooldown:C.labyrinthCooldown,phalanxFlash:C.phalanxFlash,labyrinthShield:C.labyrinthShield,shooterWaiting:C.balls.some(le=>le.shooter),odyssey:C.odyssey,lightningFlash:C.lightningFlash,realmFlash:C.realmFlash,shakeX:C.shakeX,shakeY:C.shakeY};if(Z?.render(V,A),ge(),C.labyrinthActive!==r.current&&(r.current=C.labyrinthActive,Y(C.labyrinthActive)),De+=A,De>=.08){De=0;let le=C.camY;C.balls.length>0&&(le=Math.min(...C.balls.map(ve=>ve.y)));let ne=Math.round((2500-le)/2500*100);if(f.current==="quest"){let ve=l.current,Ae=u.current,Ze=Wh(ve,Ae),Me=Ze>0?Math.max(0,Math.min(1,1-ve.dashCd/Ze)):1;T(U=>{let H=p.current;return U.drachmas===Ae.drachmas&&U.floor===ve.floor&&U.phase===ve.phase&&U.mode===C.mode&&Math.abs(U.dashFrac-Me)<.02&&U.bestFloor===Ae.bestFloor?U:{...U,drachmas:Ae.drachmas,floor:ve.floor,phase:ve.phase,mode:C.mode,dashFrac:Me,dashReady:ve.dashCd<=0,bestFloor:Ae.bestFloor}}),ve.phase==="blessing"&&M(U=>U||!0)}else T(ve=>ve.mode===C.mode?ve:{...ve,mode:C.mode});j({score:C.score,best:C.best,ballNum:C.ballNum,maxBalls:C.maxBalls,realm:C.activeRealm,altitude:ne,pegasusCharge:C.pegasus.charge,pegasusActive:C.pegasus.active,summits:C.summits,mult:C.mult,mode:C.mode,tilted:C.tilted,sound:o.current.enabled})}he=requestAnimationFrame(xe)};return he=requestAnimationFrame(xe),()=>{cancelAnimationFrame(he),Q.disconnect(),Z?.dispose(),s.current=null}},[$,k,ze,G]),(0,Ye.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[(0,Ye.jsx)(wE,{hud:O,onStart:te,onSound:be,questMode:x,onMode:pe,onUpgrades:Re,onPause:He,paused:d,drachmas:D.drachmas}),(0,Ye.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:Qe,onPointerUp:Ie,onPointerCancel:Ie,onLostPointerCapture:Ie,onContextMenu:F=>F.preventDefault(),children:[(0,Ye.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,Ye.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}}),x==="quest"&&O.mode==="playing"&&(0,Ye.jsxs)("button",{type:"button","data-v13":"dash","aria-label":"Hero Dash",onPointerDown:F=>{F.preventDefault(),F.stopPropagation(),se()},style:{position:"absolute",left:"50%",bottom:"calc(10px + env(safe-area-inset-bottom))",transform:"translateX(-50%)",width:74,height:74,borderRadius:"50%",border:"2.5px solid #ffe28a",background:D.dashReady?"radial-gradient(circle at 50% 35%, #fff3b8 0%, #f2b930 45%, #9c5f08 100%)":"radial-gradient(circle at 50% 35%, #4a4436 0%, #2a2720 60%, #15140f 100%)",color:D.dashReady?"#2a1600":"#a89a72",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,boxShadow:D.dashReady?"0 0 18px rgba(255,205,80,0.75), inset 0 0 0 2px rgba(255,255,255,0.25)":"0 2px 8px rgba(0,0,0,0.6)",zIndex:20,touchAction:"none",cursor:"pointer",padding:0},children:[(0,Ye.jsxs)("svg",{viewBox:"0 0 74 74",style:{position:"absolute",inset:-2,width:78,height:78,pointerEvents:"none",transform:"rotate(-90deg)"},children:[(0,Ye.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"4"}),(0,Ye.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:D.dashReady?"#fffbe0":"#ffd75e",strokeWidth:"4",strokeLinecap:"round",strokeDasharray:2*Math.PI*34,strokeDashoffset:2*Math.PI*34*(1-D.dashFrac)})]}),(0,Ye.jsx)("span",{style:{position:"relative",display:"block",fontSize:20,lineHeight:1},children:"\u2604"}),(0,Ye.jsx)("span",{style:{position:"relative",display:"block",marginTop:2},children:"DASH"})]}),x==="quest"&&(O.mode==="attract"||O.mode==="gameover")&&!y&&(0,Ye.jsxs)("div",{"data-v13":"start-menu",onPointerDown:F=>F.stopPropagation(),style:{position:"absolute",left:"50%",top:"calc(50% - 118px)",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:22,width:280},children:[(0,Ye.jsx)("div",{style:{font:"900 20px/1.1 Georgia, serif",letterSpacing:1.5,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"ODYSSEY QUEST"}),(0,Ye.jsxs)("div",{style:{font:'700 11px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e8dcc0",textAlign:"center",textShadow:"0 1px 3px #000"},children:["10 floors \xB7 Hades \u2192 Zeus \xB7 Best floor ",D.bestFloor,"/10"]}),(0,Ye.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,Ye.jsx)("button",{type:"button","data-v13":"start-quest",onClick:()=>te(),style:{height:36,padding:"0 18px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:O.mode==="gameover"?"NEW RUN":"START QUEST"}),(0,Ye.jsxs)("button",{type:"button","data-v13":"start-upgrades",onClick:()=>Re(),style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.6,cursor:"pointer"},children:["UPGRADES \u25C9",D.drachmas]})]})]}),d&&O.mode==="playing"&&!y&&(0,Ye.jsxs)("div",{"data-v13":"pause-menu",onPointerDown:F=>F.stopPropagation(),style:{position:"absolute",left:"50%",top:"52%",transform:"translate(-50%,-50%)",display:"flex",gap:8,zIndex:24},children:[(0,Ye.jsx)("button",{type:"button",onClick:He,style:{height:36,padding:"0 16px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"RESUME"}),x==="quest"&&(0,Ye.jsx)("button",{type:"button",onClick:Re,style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"UPGRADES"})]}),b&&x==="quest"&&(0,Ye.jsxs)("div",{"data-v13":"blessings","data-grok-keep-colors":"",onPointerDown:F=>F.stopPropagation(),style:{position:"absolute",inset:0,zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,background:"rgba(4,5,12,0.72)",padding:"0 10px"},children:[(0,Ye.jsx)("div",{style:{font:"900 19px/1.1 Georgia, serif",letterSpacing:1.2,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"CHOOSE A GOD BLESSING"}),(0,Ye.jsxs)("div",{style:{font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',color:"#d8ccb0"},children:["Floor ",l.current.floor," cleared \xB7 tap a card to climb on"]}),(0,Ye.jsx)("div",{style:{display:"flex",gap:8,width:"100%",justifyContent:"center"},children:S.map(F=>{let L=jl.find(Z=>Z.id===F),q=l.current.blessings[F];return(0,Ye.jsxs)("button",{type:"button","data-v13-blessing":F,onClick:()=>nt(F),style:{flex:"1 1 0",maxWidth:118,minHeight:190,borderRadius:14,border:"2px solid "+L.color,background:"linear-gradient(180deg, #23263a 0%, #12131f 60%, #0a0a12 100%)",boxShadow:"0 0 16px "+L.color+"66, inset 0 0 0 1px rgba(255,255,255,0.06)",color:"#f4ebd0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:6,padding:"12px 6px 10px",cursor:"pointer",touchAction:"manipulation"},children:[(0,Ye.jsx)("span",{style:{fontSize:34,lineHeight:1},children:L.icon}),(0,Ye.jsx)("span",{style:{font:'900 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,color:L.color},children:L.god}),(0,Ye.jsx)("span",{style:{font:"900 13px/1.15 Georgia, serif",color:"#fff3c4",textAlign:"center"},children:L.name}),(0,Ye.jsx)("span",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e4dcc8",textAlign:"center"},children:L.desc}),q>0&&(0,Ye.jsxs)("span",{style:{font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["OWNED x",q]})]},F)})})]}),y&&(0,Ye.jsx)("div",{"data-v13":"upgrades","data-grok-keep-colors":"",onPointerDown:F=>F.stopPropagation(),style:{position:"absolute",inset:0,zIndex:40,background:"rgba(4,5,12,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:(0,Ye.jsxs)("div",{style:{width:"100%",maxWidth:350,borderRadius:16,border:"2px solid #d4aa4f",background:"linear-gradient(180deg, #1c1a26, #0c0c14)",padding:"14px 12px 12px",boxShadow:"0 0 24px rgba(255,200,80,0.25)"},children:[(0,Ye.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[(0,Ye.jsx)("span",{style:{font:"900 18px/1 Georgia, serif",color:"#ffe9a8",letterSpacing:1},children:"OLYMPIAN UPGRADES"}),(0,Ye.jsxs)("span",{"data-v13":"upgrade-balance",style:{font:'900 14px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["\u25C9 ",D.drachmas]})]}),Ql.map(F=>{let L=D.upgrades[F.id],q=kh(F.id,L),Z=q!==null&&D.drachmas>=q;return(0,Ye.jsxs)("div",{"data-v13-upgrade":F.id,style:{display:"flex",alignItems:"center",gap:8,padding:"8px 6px",borderTop:"1px solid rgba(212,170,79,0.25)"},children:[(0,Ye.jsx)("span",{style:{fontSize:22,width:28,textAlign:"center"},children:F.icon}),(0,Ye.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Ye.jsxs)("div",{style:{font:'900 13px/1.2 "Helvetica Neue", Arial, sans-serif',color:"#fff3c4"},children:[F.name," ",(0,Ye.jsxs)("span",{style:{color:"#d9c28a",fontWeight:700},children:["Lv ",L,"/",F.max]})]}),(0,Ye.jsx)("div",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#cfc6b0"},children:F.desc(L)})]}),(0,Ye.jsx)("button",{type:"button","data-v13-buy":F.id,onClick:()=>Se(F.id),disabled:!Z,style:{minWidth:70,height:32,borderRadius:999,border:"1.5px solid "+(Z?"#ffe28a":"#5a5340"),background:Z?"linear-gradient(180deg, #ffe28a, #d99a2b)":"#1a1a20",color:Z?"#2a1600":"#8a8068",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:Z?"pointer":"default"},children:q===null?"MAX":"\u25C9 "+q})]},F.id)}),(0,Ye.jsx)("button",{type:"button","data-v13":"upgrades-close",onClick:Ue,style:{marginTop:10,width:"100%",height:36,borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#f6db8d",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:"CLOSE"})]})})]}),W&&(0,Ye.jsx)(Vf,{onExit:fe})]})}export{RE as default};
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
