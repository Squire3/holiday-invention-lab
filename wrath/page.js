var Pp=Object.create;var vu=Object.defineProperty;var Ip=Object.getOwnPropertyDescriptor;var Hp=Object.getOwnPropertyNames;var Lp=Object.getPrototypeOf,Dp=Object.prototype.hasOwnProperty;var bu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Np=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Hp(e))!Dp.call(i,s)&&s!==t&&vu(i,s,{get:()=>e[s],enumerable:!(n=Ip(e,s))||n.enumerable});return i};var Ya=(i,e,t)=>(t=i!=null?Pp(Lp(i)):{},Np(e||!i||!i.__esModule?vu(t,"default",{value:i,enumerable:!0}):t,i));var bp=bu(Tc=>{"use strict";var xM=Symbol.for("react.transitional.element"),yM=Symbol.for("react.fragment");function vp(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:xM,type:i,key:n,ref:e!==void 0?e:null,props:t}}Tc.Fragment=yM;Tc.jsx=vp;Tc.jsxs=vp});var Va=bu((IT,_p)=>{"use strict";_p.exports=bp()});var PM=globalThis.Audio,IM=globalThis.Avatar,HM=globalThis.AvatarStack,LM=globalThis.Await,DM=globalThis.BackToTop,NM=globalThis.Bars,BM=globalThis.BulletList,FM=globalThis.Button,OM=globalThis.CalendarHeatmap,UM=globalThis.Callout,GM=globalThis.CardCarousel,kM=globalThis.CardGrid,zM=globalThis.Checkbox,VM=globalThis.Checklist,WM=globalThis.CodeBlock,XM=globalThis.ColumnSeries,YM=globalThis.Columns,qM=globalThis.Confirm,ZM=globalThis.ConfirmButton,$M=globalThis.DayView,JM=globalThis.Diagram,KM=globalThis.Divider,QM=globalThis.Equation,jM=globalThis.Floating,e1=globalThis.Footnote,t1=globalThis.Frac,n1=globalThis.Fragment,i1=globalThis.Gallery,s1=globalThis.Grid,r1=globalThis.Heatmap,a1=globalThis.Image,o1=globalThis.Input,l1=globalThis.Legend,c1=globalThis.LineChart,h1=globalThis.LinkButton,u1=globalThis.LinkCards,d1=globalThis.MapView,f1=globalThis.Matrix2x2,p1=globalThis.Metrics,m1=globalThis.MonthView,g1=globalThis.NumberedList,x1=globalThis.Page,y1=globalThis.PageHero,E1=globalThis.PageMeta,M1=globalThis.Paren,v1=globalThis.PhotoStrip,b1=globalThis.Pie,_1=globalThis.Pow,T1=globalThis.ProductCard,S1=globalThis.ProductRows,w1=globalThis.Properties,R1=globalThis.ProsCons,A1=globalThis.Quote,C1=globalThis.RatingSummary,P1=globalThis.ReplyButton,I1=globalThis.Rows,H1=globalThis.Scatter,L1=globalThis.Section,D1=globalThis.Segmented,N1=globalThis.Select,B1=globalThis.Sequence,F1=globalThis.SourceStamp,O1=globalThis.Sqrt,U1=globalThis.StackedBars,G1=globalThis.Stamp,k1=globalThis.Status,z1=globalThis.Stepper,V1=globalThis.Steps,W1=globalThis.Suggestions,X1=globalThis.Sum,Y1=globalThis.SvgArrow,q1=globalThis.Table,Z1=globalThis.TableOfContents,$1=globalThis.Text,J1=globalThis.TextLink,K1=globalThis.Toggle,Q1=globalThis.Venn,j1=globalThis.Video,ev=globalThis.WatchCard,tv=globalThis.WeekView,nv=globalThis.YearInReview,iv=globalThis.computeDAGLayout,sv=globalThis.definePage,rv=globalThis.refreshSources,xn=globalThis.useCallback,Ui=globalThis.useEffect,av=globalThis.useGrokTheme,ov=globalThis.useMemo,lv=globalThis.useReducer,jt=globalThis.useRef,cv=globalThis.useSource,Fn=globalThis.useState;var st=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function qa(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return st[e]}var kn=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Or=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function _u(i,e,t,n,s,r,a="outer"){let o=[];for(let c=0;c<r;c++){let l=n+(s-n)*(c/r),h=n+(s-n)*((c+1)/r);o.push({x1:i+Math.cos(l)*t,y1:e+Math.sin(l)*t,x2:i+Math.cos(h)*t,y2:e+Math.sin(h)*t,rest:.5,kind:a})}return o}var Za=[..._u(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},..._u(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],zn=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],Vn=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],$a=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],es=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],Ja=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],En={x:312,y:1246,r:15},gs=8,Tu=[{side:-1,x1:22,x2:100,y1:1530,y2:1852},{side:1,x1:294,x2:372,y1:1530,y2:1852}],Ic=-860,Su=5200,wu=1.6;var pd=0,yh=1,md=2;var _a=1,gd=2,yr=3,hs=0,Dn=1,Ft=2,Ss=0,Er=1,Dt=2,Eh=3,Mh=4,xd=5;var ws=100,yd=101,Ed=102,Md=103,vd=104,bd=200,_d=201,Td=202,Sd=203,vh=204,bh=205,wd=206,Rd=207,Ad=208,Cd=209,Pd=210,Id=211,Hd=212,Ld=213,Dd=214,Lo=0,Do=1,No=2,Ks=3,Bo=4,Fo=5,Oo=6,Uo=7,_h=0,Nd=1,Bd=2,Pi=0,Th=1,Sh=2,wh=3,Ta=4,Rh=5,Ah=6,Ch=7;var Ph=300,Zi=301,us=302,Sa=303,wa=304,qn=1e3,Yn=1001,Go=1002,un=1003,ml=1004;var Ih=1005;var Ln=1006,Fd=1007;var Rs=1008;var Un=1009,Hh=1010,Lh=1011,Mr=1012,gl=1013,pi=1014,Nn=1015,mi=1016,xl=1017,yl=1018,As=1020,Dh=35902,Nh=35899,Bh=1021,Fh=1022,gi=1023,_i=1026,Ii=1027,El=1028,Ml=1029,ds=1030,vl=1031;var bl=1033,Ra=33776,Aa=33777,Ca=33778,Pa=33779,_l=35840,Tl=35841,Sl=35842,wl=35843,Rl=36196,Al=37492,Cl=37496,Pl=37488,Il=37489,Ia=37490,Hl=37491,Ll=37808,Dl=37809,Nl=37810,Bl=37811,Fl=37812,Ol=37813,Ul=37814,Gl=37815,kl=37816,zl=37817,Vl=37818,Wl=37819,Xl=37820,Yl=37821,ql=36492,Zl=36494,$l=36495,Jl=36283,Kl=36284,Ha=36285,Ql=36286;var $r=2300,ko=2301,Po=2302,ah=2303,oh=2400,lh=2401,ch=2402;var Od=3200;var jl=0,Ud=1,$i="",cn="srgb",Jr="srgb-linear",Kr="linear",Kt="srgb";var Io=7680;var Gd=519,kd=512,zd=513,Vd=514,Oh=515,Wd=516,Xd=517,Uh=518,Gh=519,Yd=35044,ec=35048;var kh="300 es",ei=2e3,Qs=2001;function Bp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function Op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=js("canvas");return i.style.display="block",i}var Ru={},er=null;function zh(...i){let e="THREE."+i.shift();er?er("log",e,...i):console.log(e,...i)}function Zd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Mt(...i){i=Zd(i);let e="THREE."+i.shift();if(er)er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function bt(...i){i=Zd(i);let e="THREE."+i.shift();if(er)er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in Ru||(Ru[e]=!0,Mt(...i))}function $d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jd={[Lo]:Lo,[No]:Oo,[Bo]:Bo,[Ks]:Fo,[Do]:Do,[Oo]:No,[Uo]:Uo,[Fo]:Ks},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,zo=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Up(i,e){return(i%e+e)%e}function Lc(i,e,t){return(1-t)*i+t*e}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==p||h!==m){let g=c*u+l*p+h*m+d*x;g<0&&(u=-u,p=-p,m=-m,x=-x,g=-g);let f=1-o;if(g<.9995){let E=Math.acos(g),_=Math.sin(E);f=Math.sin(f*E)/_,o=Math.sin(o*E)/_,c=c*f+u*o,l=l*f+p*o,h=h*f+m*o,d=d*f+x*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+m*o,d=d*f+x*o;let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-o*p,e[t+2]=l*m+h*p+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new z,Au=new On,wt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],f=s[6],E=s[1],_=s[4],M=s[7],T=s[2],b=s[5],y=s[8];return r[0]=a*x+o*E+c*T,r[3]=a*g+o*_+c*b,r[6]=a*f+o*M+c*y,r[1]=l*x+h*E+d*T,r[4]=l*g+h*_+d*b,r[7]=l*f+h*M+d*y,r[2]=u*x+p*E+m*T,r[5]=u*g+p*_+m*b,r[8]=u*f+p*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,m=t*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new wt,Cu=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var Gt=zp();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=js("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vp=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bc(s[a].image)):r.push(Bc(s[a]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}var Wp=0,Fc=new z,In=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Ln,a=Rs,o=gi,c=Un,l=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=vr(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ph;In.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(p+1)/2,T=(f+1)/2,b=(h+u)/4,y=(d+x)/4,v=(m+g)/4;return _>M&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=y/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var kt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u+x*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,Yp)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ts.crossVectors(n,Wn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ts.crossVectors(n,Wn)),ts.normalize(),Ka.crossVectors(Wn,ts),s[0]=ts.x,s[4]=Ka.x,s[8]=Wn.x,s[1]=ts.y,s[5]=Ka.y,s[9]=Wn.y,s[2]=ts.z,s[6]=Ka.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],f=n[14],E=n[3],_=n[7],M=n[11],T=n[15],b=s[0],y=s[4],v=s[8],I=s[12],S=s[1],U=s[5],O=s[9],B=s[13],q=s[2],H=s[6],k=s[10],W=s[14],G=s[3],Y=s[7],J=s[11],ue=s[15];return r[0]=a*b+o*S+c*q+l*G,r[4]=a*y+o*U+c*H+l*Y,r[8]=a*v+o*O+c*k+l*J,r[12]=a*I+o*B+c*W+l*ue,r[1]=h*b+d*S+u*q+p*G,r[5]=h*y+d*U+u*H+p*Y,r[9]=h*v+d*O+u*k+p*J,r[13]=h*I+d*B+u*W+p*ue,r[2]=m*b+x*S+g*q+f*G,r[6]=m*y+x*U+g*H+f*Y,r[10]=m*v+x*O+g*k+f*J,r[14]=m*I+x*B+g*W+f*ue,r[3]=E*b+_*S+M*q+T*G,r[7]=E*y+_*U+M*H+T*Y,r[11]=E*v+_*O+M*k+T*J,r[15]=E*I+_*B+M*W+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],E=c*p-l*u,_=o*p-l*d,M=o*u-c*d,T=a*p-l*h,b=a*u-c*h,y=a*d-o*h;return t*(x*E-g*_+f*M)-n*(m*E-g*T+f*b)+s*(m*_-x*T+f*y)-r*(m*M-x*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],E=t*o-n*a,_=t*c-s*a,M=t*l-r*a,T=n*c-s*o,b=n*l-r*o,y=s*l-r*c,v=h*x-d*m,I=h*g-u*m,S=h*f-p*m,U=d*g-u*x,O=d*f-p*x,B=u*f-p*g,q=E*B-_*O+M*U+T*S-b*I+y*v;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/q;return e[0]=(o*B-c*O+l*U)*H,e[1]=(s*O-n*B-r*U)*H,e[2]=(x*y-g*b+f*T)*H,e[3]=(u*b-d*y-p*T)*H,e[4]=(c*S-a*B-l*I)*H,e[5]=(t*B-s*S+r*I)*H,e[6]=(g*M-m*y-f*_)*H,e[7]=(h*y-u*M+p*_)*H,e[8]=(a*O-o*S+l*v)*H,e[9]=(n*S-t*O-r*v)*H,e[10]=(m*b-x*M+f*E)*H,e[11]=(d*M-h*b-p*E)*H,e[12]=(o*I-a*U-c*v)*H,e[13]=(t*U-n*I+s*v)*H,e[14]=(x*_-m*T-g*E)*H,e[15]=(h*T-d*_+u*E)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,m=r*d,x=a*h,g=a*d,f=o*d,E=c*l,_=c*h,M=c*d,T=n.x,b=n.y,y=n.z;return s[0]=(1-(x+f))*T,s[1]=(p+M)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(u+f))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(m+_)*y,s[9]=(g-E)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),c=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ei,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ei)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ei,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ei)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bs=new z,ri=new kt,Xp=new z(0,0,0),Yp=new z(1,1,1),ts=new z,Ka=new z,Wn=new z,Iu=new kt,Hu=new On,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qp=0,Lu=new z,Fs=new On,Gi=new kt,Qa=new z,Ur=new z,Zp=new z,$p=new On,Du=new z(1,0,0),Nu=new z(0,1,0),Bu=new z(0,0,1),Fu={type:"added"},Jp={type:"removed"},Os={type:"childadded",child:null},Oc={type:"childremoved",child:null},Uc=!0,Gc=!0,mn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new $n,n=new On,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new wt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Gc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Ur,Qa,this.up):Gi.lookAt(Qa,Ur,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),Os.child=e,this.dispatchEvent(Os),Os.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,$p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc=e}};mn.DEFAULT_UP=new z(0,1,0);var Ge=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},xs={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=Up(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return Gt.workingToColorSpace(Cn.copy(this),e),Math.round(Ut(Cn.r*255,0,255))*65536+Math.round(Ut(Cn.g*255,0,255))*256+Math.round(Ut(Cn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=cn){Gt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(xs),ai.s===0&&(ai.h=xs.h),xs.s===0&&(xs.h=ai.h);let n=Lc(ai.h,xs.h,t),s=Lc(ai.s,xs.s,t),r=Lc(ai.l,xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ke;Ke.NAMES=Kd;var ea=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ir=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new z,ki=new z,zc=new z,zi=new z,Us=new z,Gs=new z,Ou=new z,Vc=new z,Wc=new z,Xc=new z,Yc=new en,qc=new en,Zc=new en,ta=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),ki.subVectors(n,t),zc.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(ki),c=oi.dot(zc),l=ki.dot(ki),h=ki.dot(zc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yc.setScalar(0),qc.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Zc,r.z),a}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),ki.subVectors(e,t),oi.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),oi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Gs.subVectors(r,n),Vc.subVectors(e,n);let c=Us.dot(Vc),l=Gs.dot(Vc);if(c<=0&&l<=0)return t.copy(n);Wc.subVectors(e,s);let h=Us.dot(Wc),d=Gs.dot(Wc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Us,a);Xc.subVectors(e,r);let p=Us.dot(Xc),m=Gs.dot(Xc);if(m>=0&&p<=m)return t.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Gs,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Ou.subVectors(r,s),o=(d-h)/(d-h+(p-m)),t.copy(s).addScaledVector(Ou,o);let f=1/(g+x+u);return a=x*f,o=u*f,t.copy(n).addScaledVector(Us,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gr),eo.subVectors(this.max,Gr),ks.subVectors(e.a,Gr),zs.subVectors(e.b,Gr),Vs.subVectors(e.c,Gr),!$c(Qp,ks,zs,Vs,eo)))return!1;ns.subVectors(zs,ks),is.subVectors(Vs,zs),ys.subVectors(ks,Vs);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ys.z,ys.y,ns.z,0,-ns.x,is.z,0,-is.x,ys.z,0,-ys.x,-ns.y,ns.x,0,-is.y,is.x,0,-ys.y,ys.x,0];return $c(t,ks,zs,Vs,eo)?(to.crossVectors(ns,is),t=[to.x,to.y,to.z],$c(t,ks,zs,Vs,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new z,new z,new z,new z,new z,new z,new z,new z],li=new z,ja=new Si,ks=new z,zs=new z,Vs=new z,ns=new z,is=new z,ys=new z,Gr=new z,eo=new z,to=new z,Es=new z,Qp=[1,0,0,0,1,0,0,0,1];function $c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Mn=new z,no=new Fe,jp=0,yn=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yd,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kp(e,this.array)}};var sr=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},e0=new Si,kr=new z,Jc=new z,wi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Jc)),this.expandByPoint(kr.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t0=0,jn=new kt,Kc=new mn,Ws=new z,Xn=new Si,zr=new Si,Mi=new z,io=new z,so=new z,tn=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bp(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,Xn.min),so.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(Xn.min,zr.min),so.addVectors(Xn.max,zr.max),Xn.expandByPoint(io),Xn.expandByPoint(so)):(Xn.expandByPoint(zr.min),Xn.expandByPoint(zr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Mi.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(e,l),Mi.add(Ws)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,c[I]=new z;let h=new z,d=new z,u=new z,p=new Fe,m=new Fe,x=new Fe,g=new z,f=new z;function E(I,S,U){l[I]=l[S]=l[U]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),m.sub(p),x.sub(p);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(O),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(O),o[I].add(g),o[S].add(g),o[U].add(g),c[I].add(f),c[S].add(f),c[U].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,S=_.length;I<S;++I){let U=_[I],O=U.start,B=U.count;for(let q=O,H=Math.min(e.count,O+B);q<H;q+=3)E(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let M=new z,T=new z,b=new z,y=new z;function v(I){b.fromBufferAttribute(s,I),y.copy(b);let S=o[I];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),T.crossVectors(y,S);let O=T.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,S=n.count;I<S;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,d=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)u[m++]=l[p++]}return new yn(u,h,d)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qc=new z,n0=new z,i0=new wt,ci=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qc.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||i0.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},s0=0,Ri=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Er,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=bh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new z,jc=new z,ro=new z,ao=new z,ar=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),c=-ao.dot(ro),l=ao.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jc).addScaledVector(ro,u),p}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,f=n.x-a.x,E=n.y-a.y,_=n.z-a.z,M=Math.abs(c),T=Math.abs(l),b=Math.abs(h),y,v,I,S,U,O,B,q,H,k,W,G;if(M>=T&&M>=b?(I=c,O=d,H=m,G=f,c>=0?(y=l,v=h,S=u,U=p,B=x,q=g,k=E,W=_):(y=h,v=l,S=p,U=u,B=g,q=x,k=_,W=E)):T>=b?(I=l,O=u,H=x,G=E,l>=0?(y=h,v=c,S=p,U=d,B=g,q=m,k=_,W=f):(y=c,v=h,S=d,U=p,B=m,q=g,k=f,W=_)):(I=h,O=p,H=g,G=_,h>=0?(y=c,v=l,S=d,U=u,B=m,q=x,k=f,W=E):(y=l,v=c,S=u,U=d,B=x,q=m,k=E,W=f)),I===0)return null;let Y=y/I,J=v/I,ue=1/I,_e=S-Y*O,Ne=U-J*O,ie=B-Y*H,ce=q-J*H,Ae=k-Y*G,Ce=W-J*G,we=Ae*ce-Ce*ie,ke=_e*Ce-Ne*Ae,ht=ie*Ne-ce*_e;if(s){if(we<0||ke<0||ht<0)return null}else if((we<0||ke<0||ht<0)&&(we>0||ke>0||ht>0))return null;let tt=we+ke+ht;if(tt===0)return null;let ut=ue*(we*O+ke*H+ht*G);return(tt>0?ut<0:ut>0)?null:this.at(ut/tt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new kt,Ms=new ar,oo=new wi,Gu=new z,lo=new z,co=new z,ho=new z,ku=new z,zu=new z,Vu=new z,uo=new Fe,fo=new Fe,po=new Fe,eh=new en,mo=new en,Wu=new z,go=new z,A=class extends mn{constructor(e=new tn,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){mo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(eh.fromBufferAttribute(a[l],t),o?mo.addScaledVector(eh,d):mo.addScaledVector(eh.sub(n),d))}n.add(mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(oo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(oo,Gu)===null||Ms.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=a[g.materialIndex],E=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,T=_;M<T;M+=3){let b=o.getX(M),y=o.getX(M+1),v=o.getX(M+2);s=xo(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let E=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=xo(this,a,e,n,l,h,d,E,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=a[g.materialIndex],E=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,T=_;M<T;M+=3){let b=M,y=M+1,v=M+2;s=xo(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let E=g,_=g+1,M=g+2;s=xo(this,a,e,n,l,h,d,E,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function r0(i,e,t,n,s,r,a,o){let c;if(e.side===Dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===hs,o),c===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(go);return l<t.near||l>t.far?null:{distance:l,point:go.clone(),object:i}}function xo(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,lo),i.getVertexAttribute("position",c,co),i.getVertexAttribute("position",l,ho);let h=r0(i,e,t,n,lo,co,ho,Wu);if(h){let d=new z;ta.getBarycoord(Wu,lo,co,ho,d),s&&(i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",c,fo),i.getVertexAttribute("uv",l,po),h.uv=new Fe().addScaledVector(uo,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),r&&(i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",c,fo),i.getVertexAttribute("uv1",l,po),h.uv1=new Fe().addScaledVector(uo,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),a&&(i.getVertexAttribute("normal",o,ku),i.getVertexAttribute("normal",c,zu),i.getVertexAttribute("normal",l,Vu),h.normal=new z().addScaledVector(ku,d.x).addScaledVector(zu,d.y).addScaledVector(Vu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new z,materialIndex:0};ta.getNormal(lo,co,ho,u.normal),h.face=u,h.barycoord=d}return h}var na=class extends In{constructor(e=null,t=1,n=1,s,r,a,o,c,l=un,h=un,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new kt,Xu=new kt,yo=[],Yu=new Si,a0=new kt,Vr=new A,Wr=new wi,lr=class extends A{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Yu.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Wr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Xu.multiplyMatrices(n,Xs),Vr.matrixWorld=Xu,Vr.raycast(e,yo);for(let a=0,o=yo.length;a<o;a++){let c=yo[a];c.instanceId=r,c.object=this,t.push(c)}yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,El,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new wi,o0=new Fe(.5,.5),Eo=new z,rs=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],E=r[12],_=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,p-h,f-m,T-E).normalize(),s[1].setComponents(l+a,p+h,f+m,T+E).normalize(),s[2].setComponents(l+o,p+d,f+x,T+_).normalize(),s[3].setComponents(l-o,p-d,f-x,T-_).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,p-u,f-g,T-M).normalize();else if(s[4].setComponents(l-c,p-u,f-g,T-M).normalize(),t===ei)s[5].setComponents(l+c,p+u,f+g,T+M).normalize();else if(t===Qs)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=o0.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new kt,Yo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var as=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qo=new z,Zo=new z,Zu=new kt,Xr=new ar,Mo=new wi,th=new z,$u=new z,cr=class extends mn{constructor(e=new tn,t=new as){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qo.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qo.distanceTo(Zo);e.setAttribute("lineDistance",new St(n,1))}else Mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Zu.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(Zu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let f=h.getX(x),E=h.getX(x+1),_=vo(this,e,Xr,c,f,E,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),f=vo(this,e,Xr,c,x,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let f=vo(this,e,Xr,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=vo(this,e,Xr,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(qo,Zo,th,$u)>n)return;th.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(th);if(!(l<e.near||l>e.far))return{distance:l,point:$u.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ju=new z,Ku=new z,hr=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ju.fromBufferAttribute(t,s),Ku.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ju.distanceTo(Ku);e.setAttribute("lineDistance",new St(n,1))}else Mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qu=new kt,hh=new ar,bo=new wi,_o=new z,ia=class extends mn{constructor(e=new tn,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Qu.copy(s).invert(),hh.copy(e.ray).applyMatrix4(Qu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=u,x=p;m<x;m++){let g=l.getX(m);_o.fromBufferAttribute(d,g),ju(_o,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,x=p;m<x;m++)_o.fromBufferAttribute(d,m),ju(_o,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ju(i,e,t,n,s,r,a){let o=hh.distanceSqToPoint(i);if(o<t){let c=new z;hh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends In{constructor(e=[],t=Zi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends In{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends In{constructor(e,t,n=pi,s,r,a,o=un,c=un,l,h=_i,d=1){if(h!==_i&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends Yi{constructor(e,t=pi,n=Zi,s,r,a=un,o=un,c,l=_i){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Be=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(d,2));function m(x,g,f,E,_,M,T,b,y,v,I){let S=M/y,U=T/v,O=M/2,B=T/2,q=b/2,H=y+1,k=v+1,W=0,G=0,Y=new z;for(let J=0;J<k;J++){let ue=J*U-B;for(let _e=0;_e<H;_e++){let Ne=_e*S-O;Y[x]=Ne*E,Y[g]=ue*_,Y[f]=q,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[f]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(_e/y),d.push(1-J/v),W+=1}}for(let J=0;J<v;J++)for(let ue=0;ue<y;ue++){let _e=u+ue+H*J,Ne=u+ue+H*(J+1),ie=u+(ue+1)+H*(J+1),ce=u+(ue+1)+H*J;c.push(_e,Ne,ce),c.push(Ne,ie,ce),G+=6}o.addGroup(p,G,I),p+=G,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},dn=class i extends tn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=n*2+r,x=s+1,g=new z,f=new z;for(let E=0;E<=m;E++){let _=0,M=0,T=0,b=0;if(E<=n){let I=E/n,S=I*Math.PI/2;M=-h-e*Math.cos(S),T=e*Math.sin(S),b=-e*Math.cos(S),_=I*d}else if(E<=n+r){let I=(E-n)/r;M=-h+I*t,T=e,b=0,_=d+I*u}else{let I=(E-n-r)/n,S=I*Math.PI/2;M=h+e*Math.sin(S),T=e*Math.cos(S),b=e*Math.sin(S),_=d+u+I*d}let y=Math.max(0,Math.min(1,_/p)),v=0;E===0?v=-.5/s:E===m&&(v=.5/s);for(let I=0;I<=s;I++){let S=I/s,U=S*Math.PI*2,O=Math.sin(U),B=Math.cos(U);f.x=-T*B,f.y=M,f.z=T*O,o.push(f.x,f.y,f.z),g.set(-T*B,b,T*O),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+v,y)}if(E>0){let I=(E-1)*x;for(let S=0;S<s;S++){let U=I+S,O=I+S+1,B=E*x+S,q=E*x+S+1;a.push(U,O,B),a.push(O,q,B)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wn=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new z,h=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fe=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,x=[],g=n/2,f=0;E(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(p,2));function E(){let M=new z,T=new z,b=0,y=(t-e)/n;for(let v=0;v<=r;v++){let I=[],S=v/r,U=S*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,q=B*c+o,H=Math.sin(q),k=Math.cos(q);T.x=U*H,T.y=-S*n+g,T.z=U*k,d.push(T.x,T.y,T.z),M.set(H,y,k).normalize(),u.push(M.x,M.y,M.z),p.push(B,1-S),I.push(m++)}x.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let S=x[I][v],U=x[I+1][v],O=x[I+1][v+1],B=x[I][v+1];(e>0||I!==0)&&(h.push(S,U,B),b+=3),(t>0||I!==r-1)&&(h.push(U,O,B),b+=3)}l.addGroup(f,b,0),f+=b}function _(M){let T=m,b=new Fe,y=new z,v=0,I=M===!0?e:t,S=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;let U=m;for(let O=0;O<=s;O++){let q=O/s*c+o,H=Math.cos(q),k=Math.sin(q);y.x=I*k,y.y=g*S,y.z=I*H,d.push(y.x,y.y,y.z),u.push(0,S,0),b.x=H*.5+.5,b.y=k*.5*S+.5,p.push(b.x,b.y),m++}for(let O=0;O<s;O++){let B=T+O,q=U+O;M===!0?h.push(q,q+1,B):h.push(q+1,q,B),v+=3}l.addGroup(f,v,M===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tt=class i extends fe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class i extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let _=new z,M=new z,T=new z;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],M),p(t[b+2],T),c(_,M,T,E)}function c(E,_,M,T){let b=T+1,y=[];for(let v=0;v<=b;v++){y[v]=[];let I=E.clone().lerp(M,v/b),S=_.clone().lerp(M,v/b),U=b-v;for(let O=0;O<=U;O++)O===0&&v===b?y[v][O]=I:y[v][O]=I.clone().lerp(S,O/U)}for(let v=0;v<b;v++)for(let I=0;I<2*(b-v)-1;I++){let S=Math.floor(I/2);I%2===0?(u(y[v][S+1]),u(y[v+1][S]),u(y[v][S])):(u(y[v][S+1]),u(y[v+1][S+1]),u(y[v+1][S]))}}function l(E){let _=new z;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(E),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let E=new z;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let M=g(E)/2/Math.PI+.5,T=f(E)/Math.PI+.5;a.push(M,1-T)}m(),d()}function d(){for(let E=0;E<a.length;E+=6){let _=a[E+0],M=a[E+2],T=a[E+4],b=Math.max(_,M,T),y=Math.min(_,M,T);b>.9&&y<.1&&(_<.2&&(a[E+0]+=1),M<.2&&(a[E+2]+=1),T<.2&&(a[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,_){let M=E*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function m(){let E=new z,_=new z,M=new z,T=new z,b=new Fe,y=new Fe,v=new Fe;for(let I=0,S=0;I<r.length;I+=9,S+=6){E.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),b.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),v.set(a[S+4],a[S+5]),T.copy(E).add(_).add(M).divideScalar(3);let U=g(T);x(b,S+0,E,U),x(y,S+2,_,U),x(v,S+4,M,U)}}function x(E,_,M,T){T<0&&E.x===1&&(a[_]=E.x-1),M.x===0&&M.z===0&&(a[_]=T/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Jn=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Fe:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,c=new kt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends dr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ed=new z,td=new z,nh=new Wh,ih=new Wh,sh=new Wh,Ai=class extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(td.subVectors(s[0],s[1]).add(s[0]),l=td);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),nh.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),ih.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),sh.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),ih.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),sh.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(nh.calc(c),ih.calc(c),sh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function l0(i,e){let t=1-i;return t*t*e}function c0(i,e){return 2*(1-i)*i*e}function h0(i,e){return i*i*e}function qr(i,e,t,n){return l0(i,e)+c0(i,t)+h0(i,n)}function u0(i,e){let t=1-i;return t*t*t*e}function d0(i,e){let t=1-i;return 3*t*t*i*e}function f0(i,e){return 3*(1-i)*i*i*e}function p0(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return u0(i,e)+d0(i,t)+f0(i,n)+p0(i,s)}var oa=class extends Kn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Kn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y),Zr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Kn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Kn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Kn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qi=class extends Kn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y),qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(nd(o,c.x,l.x,h.x,d.x),nd(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Ai,CubicBezierCurve:oa,CubicBezierCurve3:Ko,EllipseCurve:dr,LineCurve:la,LineCurve3:Qo,QuadraticBezierCurve:ca,QuadraticBezierCurve3:qi,SplineCurve:ha}),el=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ua=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ca(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new oa(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new dr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ui=class extends ua{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ua().fromJSON(s))}return this}};function m0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=M0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return da(r,a,t,o,c,l,0),a}function Qd(i,e,t,n,s){let r;if(s===I0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=id(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=id(a/n|0,i[a],i[a+1],r);return r&&fr(r,r.next)&&(pa(r),r=r.next),r}function _s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fr(t,t.next)||hn(t.prev,t,t.next)===0)){if(pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&S0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?x0(i,n,s,r):g0(i)){e.push(c.i,i.i,l.i),pa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=y0(_s(i),e),da(i,e,t,n,s,r,2)):a===2&&E0(i,e,t,n,s,r):da(_s(i),e,t,n,s,r,1);break}}}function g0(i){let e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Yr(s,o,r,c,a,l,m.x,m.y)&&hn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function x0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,c,l),m=Math.min(h,d,u),x=Math.max(o,c,l),g=Math.max(h,d,u),f=uh(p,m,e,t,n),E=uh(x,g,e,t,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=f&&M&&M.z<=E;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Yr(o,h,c,d,l,u,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Yr(o,h,c,d,l,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Yr(o,h,c,d,l,u,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=E;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Yr(o,h,c,d,l,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function y0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fr(n,s)&&ef(n,t,t.next,s)&&fa(n,s)&&fa(s,n)&&(e.push(n.i,t.i,s.i),pa(t),pa(t.next),t=i=s),t=t.next}while(t!==i);return _s(t)}function E0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&A0(a,o)){let c=tf(a,o);a=_s(a,a.next),c=_s(c,c.next),da(a,e,t,n,s,r,0),da(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function M0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Qd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(R0(l))}s.sort(v0);for(let r=0;r<s.length;r++)t=b0(s[r],t);return t}function v0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function b0(i,e){let t=_0(i,e);if(!t)return e;let n=tf(t,i);return _s(n,n.next),_s(t,t.next)}function _0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(fr(i,t))return t;do{if(fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&jd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);fa(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&T0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function T0(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function S0(i,e,t,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,w0(s)}function w0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function uh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function R0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&jd(i,e,t,n,s,r,a,o)}function A0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!C0(i,e)&&(fa(i,e)&&fa(e,i)&&P0(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||fr(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fr(i,e){return i.x===e.x&&i.y===e.y}function ef(i,e,t,n){let s=So(hn(i,e,t)),r=So(hn(i,e,n)),a=So(hn(t,n,i)),o=So(hn(t,n,e));return!!(s!==r&&a!==o||s===0&&To(i,t,e)||r===0&&To(i,n,e)||a===0&&To(t,i,n)||o===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function C0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function P0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tf(i,e){let t=dh(i.i,i.x,i.y),n=dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function id(i,e,t,n){let s=dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fh=class{static triangulate(e,t,n=2){return m0(e,t,n)}},bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sd(e),rd(n,e);let a=e.length;t.forEach(sd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,rd(n,t[c]);let o=fh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function sd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var di=class i extends tn{constructor(e=new ui([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:H0,_,M=!1,T,b,y,v;if(f){_=f.getSpacedPoints(h),M=!0,u=!1;let Z=f.isCatmullRomCurve3?f.closed:!1;T=f.computeFrenetFrames(h,Z),b=new z,y=new z,v=new z}u||(g=0,p=0,m=0,x=0);let I=o.extractPoints(l),S=I.shape,U=I.holes;!bs.isClockWise(S)&&(S=S.reverse());for(let Z=0,$=U.length;Z<$;Z++){let le=U[Z];bs.isClockWise(le)&&(U[Z]=le.reverse())}function B(Z){let le=10000000000000001e-36,he=Z[0];for(let ee=1;ee<=Z.length;ee++){let pe=ee%Z.length,Te=Z[pe],$e=Te.x-he.x,rt=Te.y-he.y,xt=$e*$e+rt*rt,P=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(he.x),Math.abs(he.y)),de=le*P*P;if(xt<=de){Z.splice(pe,1),ee--;continue}he=Te}}B(S),U.forEach(B);let q=U.length,H=S;for(let Z=0;Z<q;Z++){let $=U[Z];S=S.concat($)}function k(Z,$,le){return $||bt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector($,le)}let W=S.length;function G(Z,$,le){let he,ee,pe,Te=Z.x-$.x,$e=Z.y-$.y,rt=le.x-Z.x,xt=le.y-Z.y,P=Te*Te+$e*$e,de=Te*xt-$e*rt;if(Math.abs(de)>Number.EPSILON){let Re=Math.sqrt(P),ve=Math.sqrt(rt*rt+xt*xt),xe=$.x-$e/Re,Rt=$.y+Te/Re,lt=le.x-xt/ve,yt=le.y+rt/ve,L=((lt-xe)*xt-(yt-Rt)*rt)/(Te*xt-$e*rt);he=xe+Te*L-Z.x,ee=Rt+$e*L-Z.y;let w=he*he+ee*ee;if(w<=2)return new Fe(he,ee);pe=Math.sqrt(w/2)}else{let Re=!1;Te>Number.EPSILON?rt>Number.EPSILON&&(Re=!0):Te<-Number.EPSILON?rt<-Number.EPSILON&&(Re=!0):Math.sign($e)===Math.sign(xt)&&(Re=!0),Re?(he=-$e,ee=Te,pe=Math.sqrt(P)):(he=Te,ee=$e,pe=Math.sqrt(P/2))}return new Fe(he/pe,ee/pe)}let Y=[];for(let Z=0,$=H.length,le=$-1,he=Z+1;Z<$;Z++,le++,he++)le===$&&(le=0),he===$&&(he=0),Y[Z]=G(H[Z],H[le],H[he]);let J=[],ue,_e=Y.concat();for(let Z=0,$=q;Z<$;Z++){let le=U[Z];ue=[];for(let he=0,ee=le.length,pe=ee-1,Te=he+1;he<ee;he++,pe++,Te++)pe===ee&&(pe=0),Te===ee&&(Te=0),ue[he]=G(le[he],le[pe],le[Te]);J.push(ue),_e=_e.concat(ue)}let Ne;if(g===0)Ne=bs.triangulateShape(H,U);else{let Z=[],$=[];for(let le=0;le<g;le++){let he=le/g,ee=p*Math.cos(he*Math.PI/2),pe=m*Math.sin(he*Math.PI/2)+x;for(let Te=0,$e=H.length;Te<$e;Te++){let rt=k(H[Te],Y[Te],pe);ke(rt.x,rt.y,-ee),he===0&&Z.push(rt)}for(let Te=0,$e=q;Te<$e;Te++){let rt=U[Te];ue=J[Te];let xt=[];for(let P=0,de=rt.length;P<de;P++){let Re=k(rt[P],ue[P],pe);ke(Re.x,Re.y,-ee),he===0&&xt.push(Re)}he===0&&$.push(xt)}}Ne=bs.triangulateShape(Z,$)}let ie=Ne.length,ce=m+x;for(let Z=0;Z<W;Z++){let $=u?k(S[Z],_e[Z],ce):S[Z];M?(y.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),v.copy(_[0]).add(y).add(b),ke(v.x,v.y,v.z)):ke($.x,$.y,0)}for(let Z=1;Z<=h;Z++)for(let $=0;$<W;$++){let le=u?k(S[$],_e[$],ce):S[$];M?(y.copy(T.normals[Z]).multiplyScalar(le.x),b.copy(T.binormals[Z]).multiplyScalar(le.y),v.copy(_[Z]).add(y).add(b),ke(v.x,v.y,v.z)):ke(le.x,le.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){let $=Z/g,le=p*Math.cos($*Math.PI/2),he=m*Math.sin($*Math.PI/2)+x;for(let ee=0,pe=H.length;ee<pe;ee++){let Te=k(H[ee],Y[ee],he);ke(Te.x,Te.y,d+le)}for(let ee=0,pe=U.length;ee<pe;ee++){let Te=U[ee];ue=J[ee];for(let $e=0,rt=Te.length;$e<rt;$e++){let xt=k(Te[$e],ue[$e],he);M?ke(xt.x,xt.y+_[h-1].y,_[h-1].x+le):ke(xt.x,xt.y,d+le)}}}Ae(),Ce();function Ae(){let Z=s.length/3;if(u){let $=0,le=W*$;for(let he=0;he<ie;he++){let ee=Ne[he];ht(ee[2]+le,ee[1]+le,ee[0]+le)}$=h+g*2,le=W*$;for(let he=0;he<ie;he++){let ee=Ne[he];ht(ee[0]+le,ee[1]+le,ee[2]+le)}}else{for(let $=0;$<ie;$++){let le=Ne[$];ht(le[2],le[1],le[0])}for(let $=0;$<ie;$++){let le=Ne[$];ht(le[0]+W*h,le[1]+W*h,le[2]+W*h)}}n.addGroup(Z,s.length/3-Z,0)}function Ce(){let Z=s.length/3,$=0;we(H,$),$+=H.length;for(let le=0,he=U.length;le<he;le++){let ee=U[le];we(ee,$),$+=ee.length}n.addGroup(Z,s.length/3-Z,1)}function we(Z,$){let le=Z.length;for(;--le>=0;){let he=le,ee=le-1;ee<0&&(ee=Z.length-1);for(let pe=0,Te=h+g*2;pe<Te;pe++){let $e=W*pe,rt=W*(pe+1),xt=$+he+$e,P=$+ee+$e,de=$+ee+rt,Re=$+he+rt;tt(xt,P,de,Re)}}}function ke(Z,$,le){c.push(Z),c.push($),c.push(le)}function ht(Z,$,le){ut(Z),ut($),ut(le);let he=s.length/3,ee=E.generateTopUV(n,s,he-3,he-2,he-1);Oe(ee[0]),Oe(ee[1]),Oe(ee[2])}function tt(Z,$,le,he){ut(Z),ut($),ut(he),ut($),ut(le),ut(he);let ee=s.length/3,pe=E.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);Oe(pe[0]),Oe(pe[1]),Oe(pe[3]),Oe(pe[1]),Oe(pe[2]),Oe(pe[3])}function ut(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Oe(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return L0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jo[s.type]().fromJSON(s)),new i(n,e.options)}},H0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Fe(r,a),new Fe(o,c),new Fe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Fe(a,1-c),new Fe(l,1-d),new Fe(u,1-m),new Fe(x,1-f)]:[new Fe(o,1-c),new Fe(h,1-d),new Fe(p,1-m),new Fe(g,1-f)]}};function L0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ma=class i extends tn{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new z,u=new Fe,p=new z,m=new z,x=new z,g=0,f=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let E=0;E<=t;E++){let _=n+E*h*s,M=Math.sin(_),T=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*M,d.y=e[b].y,d.z=e[b].x*T,a.push(d.x,d.y,d.z),u.x=E/t,u.y=b/(e.length-1),o.push(u.x,u.y);let y=c[3*b+0]*M,v=c[3*b+1],I=c[3*b+0]*T;l.push(y,v,I)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let M=_+E*e.length,T=M,b=M+e.length,y=M+e.length+1,v=M+1;r.push(T,b,v),r.push(y,v,b)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},pr=class i extends ur{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yt=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let E=f*u-a;for(let _=0;_<l;_++){let M=_*d-r;m.push(M,-E,0),x.push(0,0,1),g.push(_/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<o;E++){let _=E+l*f,M=E+l*(f+1),T=E+1+l*(f+1),b=E+1+l*f;p.push(_,M,b),p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fi=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,p=new z,m=new Fe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let f=r+g/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let f=0;f<n;f++){let E=f+g,_=E,M=E+n+1,T=E+n+2,b=E+1;o.push(_,M,b),o.push(M,T,b)}}this.setIndex(o),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Me=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new z,u=new z,p=[],m=[],x=[],g=[];for(let f=0;f<=n;f++){let E=[],_=f/n,M=a+_*o,T=e*Math.cos(M),b=Math.sqrt(e*e-T*T),y=0;f===0&&a===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let I=v/t,S=s+I*r;d.x=-b*Math.cos(S),d.y=T,d.z=b*Math.sin(S),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(I+y,1-_),E.push(l++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){let _=h[f][E+1],M=h[f][E],T=h[f+1][E],b=h[f+1][E+1];(f!==0||a>0)&&p.push(_,M,b),(f!==n-1||c<Math.PI)&&p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vt=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new z,p=new z,m=new z;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let f=0;f<=s;f++){let E=f/s*r;p.x=(e+t*Math.cos(g))*Math.cos(E),p.y=(e+t*Math.cos(g))*Math.sin(E),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(f/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let f=(s+1)*x+g-1,E=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(f,E,M),c.push(E,_,M)}this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ti=class i extends tn{constructor(e=new qi(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,c=new z,l=new Fe,h=new z,d=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(p,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),E(),f()}function g(_){h=e.getPointAt(_/t,h);let M=a.normals[_],T=a.binormals[_];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,v=Math.sin(y),I=-Math.cos(y);c.x=I*M.x+v*T.x,c.y=I*M.y+v*T.y,c.z=I*M.z+v*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let T=(s+1)*(_-1)+(M-1),b=(s+1)*_+(M-1),y=(s+1)*_+M,v=(s+1)*(_-1)+M;m.push(T,b,v),m.push(b,y,v)}}function E(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)l.x=_/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ad(s))s.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function D0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var nf={clone:Cs,merge:Hn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=D0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},te=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nl=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-n;break;case ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,c=2*n-t;break;case ch:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,f=-u*g+2*u*x-u*m,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,M=p*g-p*x;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+E*a[l+T]+_*a[c+T]+M*a[d+T];return r}},rl=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},al=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends os{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],f=p*u+m*2,E=d[f],_=d[f+1],M=e*u+m*2,T=h[M],b=h[M+1],y=O0(n,t,E,T,s);r[m]=sf(y,x,_,b,g)}return r}};function sf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function F0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function O0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=sf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=F0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wo(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wo(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wo(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(bt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){bt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){bt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Op(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){bt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ld(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ko;var ls=class extends Qn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$r;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},ga=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Qn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$r;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";var Ho={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new dl,mr=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,fl=class extends mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ho.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=qs.get(a);d===void 0&&(d=[],qs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=js("img");function c(){h(),t&&t(this);let d=qs.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Ho.remove(`image:${e}`);let u=qs.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(d)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ho.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xa=class extends mr{constructor(e){super(e)}load(e,t,n,s){let r=new In,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},gr=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ya=class extends gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rh=new kt,hd=new z,ud=new z,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new z,Ao=new On,vi=new z,Ma=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Ao,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Ao,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Ao,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Ao,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new z,dd=new Fe,fd=new Fe,Pn=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ph=class extends Ea{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},va=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends Ea{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=-90,$s=1,xr=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Zs,$s,e,t);s.layers=this.layers,this.add(s);let r=new Pn(Zs,$s,e,t);r.layers=this.layers,this.add(r);let a=new Pn(Zs,$s,e,t);a.layers=this.layers,this.add(a);let o=new Pn(Zs,$s,e,t);o.layers=this.layers,this.add(o);let c=new Pn(Zs,$s,e,t);c.layers=this.layers,this.add(c);let l=new Pn(Zs,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",U0=new RegExp("["+Yh+"]","g"),qh="[^"+Yh+"]",G0="[^"+Yh.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",qh),z0=/(WCOD+)?/.source.replace("WCOD",G0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),X0=new RegExp("^"+k0+z0+V0+W0+"$"),Y0=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],gh=class{constructor(e,t,n){let s=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(t.objectIndex)||Co.includes(s)||Co.includes(r)){bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=gh;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var xh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Zh(i,e,t,n){let s=q0(n);switch(t){case Bh:return i*e;case El:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case ds:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Fh:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Ra:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case wl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Al:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Ia:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Zl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q0(i){switch(i){case Un:case Hh:return{byteLength:1,components:1};case Mr:case Lh:case mi:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case pi:case gl:case Nn:return{byteLength:4,components:1};case Dh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tm(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Mm,color_fragment:vm,color_pars_fragment:bm,color_pars_vertex:_m,color_vertex:Tm,common:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Rm,displacementmap_vertex:Am,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Im,colorspace_pars_fragment:Hm,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Um,fog_fragment:Gm,fog_pars_fragment:km,gradientmap_pars_fragment:zm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:Ym,lights_toon_fragment:Zm,lights_toon_pars_fragment:$m,lights_phong_fragment:Jm,lights_phong_pars_fragment:Km,lights_physical_fragment:Qm,lights_physical_pars_fragment:jm,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,lightprobes_pars_fragment:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:yg,normal_fragment_begin:Eg,normal_fragment_maps:Mg,normal_pars_fragment:vg,normal_pars_vertex:bg,normal_vertex:_g,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Ag,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Hg,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Ug,shadowmask_pars_fragment:Gg,skinbase_vertex:kg,skinning_pars_vertex:zg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:Yg,tonemapping_fragment:qg,tonemapping_pars_fragment:Zg,transmission_fragment:$g,transmission_pars_fragment:Jg,uv_pars_fragment:Kg,uv_pars_vertex:Qg,uv_vertex:jg,worldpos_vertex:ex,background_vert:tx,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:yx,meshmatcap_vert:Ex,meshmatcap_frag:Mx,meshnormal_vert:vx,meshnormal_frag:bx,meshphong_vert:_x,meshphong_frag:Tx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Rx,meshtoon_frag:Ax,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Hx,sprite_vert:Lx,sprite_frag:Dx},Na=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ss});r.uniforms.tEquirect.value=t;let a=new A(s,r),o=t.minFilter;return t.minFilter===Rs&&(t.minFilter=Ln),new xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new A(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=af(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,e,t){return new Na(i,{minFilter:Rs,generateMipmaps:e,type:mi,colorSpace:Jr,depthBuffer:t})}function Tr(i,e,t){return new ni({name:i,uniforms:e,vertexShader:Ot.cube_vert,fragmentShader:t,side:Dn,blending:Ss,depthTest:!1,depthWrite:!1})}function af(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Nx=256,lf=256,Bx=512,Kh=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),Nx),o=Math.min(2*a,lf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=Ln);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tc(s),lf),Bx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var nt={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Li={basic:{uniforms:Hn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Hn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Hn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Hn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Hn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Hn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Hn([nt.points,nt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Hn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Hn([nt.common,nt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Hn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Hn([nt.sprite,nt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Hn([nt.common,nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Hn([nt.lights,nt.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Li.physical={uniforms:Hn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var nc={r:0,b:0,g:0},Ox=new kt,Af=new wt;Af.set(-1,0,0,0,1,0,0,0,1);function Ux(i,e,t,n,s,r){let a=new Ke(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,m=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Zi||y===us||y===Sa||y===wa)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,y=p.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(T,y));let v=T.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==v){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Kh(i)),y.renderTarget=m.fromTexture(b,v,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function f(T){let b=!1,y=x(T);y===null?_(a,o):y&&y.isColor&&(_(y,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(T,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new A(new Be(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Cs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Af),l.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Kt,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new A(new Yt(2,2),new ni({name:"BackgroundMaterial",uniforms:Cs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function _(T,b){T.getRGB(nc,Xh(i)),t.buffers.color.setClear(nc.r,nc.g,nc.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:f,addToRenderList:E,dispose:M}}function Gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,O,B,q,H){let k=!1,W=d(U,q,B,O);r!==W&&(r=W,l(r.object)),k=p(U,q,B,H),k&&m(U,q,B,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(U,O,B,q),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,O,B,q){let H=q.wireframe===!0,k=n[O.id];k===void 0&&(k={},n[O.id]=k);let W=U.isInstancedMesh===!0?U.id:0,G=k[W];G===void 0&&(G={},k[W]=G);let Y=G[B.id];Y===void 0&&(Y={},G[B.id]=Y);let J=Y[H];return J===void 0&&(J=u(c()),Y[H]=J),J}function u(U){let O=[],B=[],q=[];for(let H=0;H<t;H++)O[H]=0,B[H]=0,q[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:q,object:U,attributes:{},index:null}}function p(U,O,B,q){let H=r.attributes,k=O.attributes,W=0,G=B.getAttributes();for(let Y in G)if(G[Y].location>=0){let ue=H[Y],_e=k[Y];if(_e===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),ue===void 0||ue.attribute!==_e||_e&&ue.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==q}function m(U,O,B,q){let H={},k=O.attributes,W=0,G=B.getAttributes();for(let Y in G)if(G[Y].location>=0){let ue=k[Y];ue===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ue=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ue=U.instanceColor));let _e={};_e.attribute=ue,ue&&ue.data&&(_e.data=ue.data),H[Y]=_e,W++}r.attributes=H,r.attributesNum=W,r.index=q}function x(){let U=r.newAttributes;for(let O=0,B=U.length;O<B;O++)U[O]=0}function g(U){f(U,0)}function f(U,O){let B=r.newAttributes,q=r.enabledAttributes,H=r.attributeDivisors;B[U]=1,q[U]===0&&(i.enableVertexAttribArray(U),q[U]=1),H[U]!==O&&(i.vertexAttribDivisor(U,O),H[U]=O)}function E(){let U=r.newAttributes,O=r.enabledAttributes;for(let B=0,q=O.length;B<q;B++)O[B]!==U[B]&&(i.disableVertexAttribArray(B),O[B]=0)}function _(U,O,B,q,H,k,W){W===!0?i.vertexAttribIPointer(U,O,B,H,k):i.vertexAttribPointer(U,O,B,q,H,k)}function M(U,O,B,q){x();let H=q.attributes,k=B.getAttributes(),W=O.defaultAttributeValues;for(let G in k){let Y=k[G];if(Y.location>=0){let J=H[G];if(J===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let ue=J.normalized,_e=J.itemSize,Ne=e.get(J);if(Ne===void 0)continue;let ie=Ne.buffer,ce=Ne.type,Ae=Ne.bytesPerElement,Ce=ce===i.INT||ce===i.UNSIGNED_INT||J.gpuType===gl;if(J.isInterleavedBufferAttribute){let we=J.data,ke=we.isInterleavedBuffer===!0?we.stride:we.itemSize,ht=J.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let tt=0;tt<Y.locationSize;tt++)f(Y.location+tt,we.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let tt=0;tt<Y.locationSize;tt++)g(Y.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let tt=0;tt<Y.locationSize;tt++)_(Y.location+tt,_e/Y.locationSize,ce,ue,ke*Ae,(ht+_e/Y.locationSize*tt)*Ae,Ce)}else{if(J.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)f(Y.location+we,J.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let we=0;we<Y.locationSize;we++)g(Y.location+we);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let we=0;we<Y.locationSize;we++)_(Y.location+we,_e/Y.locationSize,ce,ue,_e*Ae,_e/Y.locationSize*we*Ae,Ce)}}else if(W!==void 0){let ue=W[G];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Y.location,ue);break;case 3:i.vertexAttrib3fv(Y.location,ue);break;case 4:i.vertexAttrib4fv(Y.location,ue);break;default:i.vertexAttrib1fv(Y.location,ue)}}}}E()}function T(){I();for(let U in n){let O=n[U];for(let B in O){let q=O[B];for(let H in q){let k=q[H];for(let W in k)h(k[W].object),delete k[W];delete q[H]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let B in O){let q=O[B];for(let H in q){let k=q[H];for(let W in k)h(k[W].object),delete k[W];delete q[H]}}delete n[U.id]}function y(U){for(let O in n){let B=n[O];for(let q in B){let H=B[q];if(H[U.id]===void 0)continue;let k=H[U.id];for(let W in k)h(k[W].object),delete k[W];delete H[U.id]}}}function v(U){for(let O in n){let B=n[O],q=U.isInstancedMesh===!0?U.id:0,H=B[q];if(H!==void 0){for(let k in H){let W=H[k];for(let G in W)h(W[G].object),delete W[G];delete H[k]}delete B[q],Object.keys(B).length===0&&delete n[O]}}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function kx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==gi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let v=y===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Un&&y!==Nn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Mt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:M,maxSamples:T,samples:b}}function Vx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ci,o=new wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,_=E*4,M=f.clippingState||null;c.value=M,M=h(m,u,_,p);for(let T=0;T!==_;++T)M[T]=t[T];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let f=p+x*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,M=p;_!==x;++_,M+=4)a.copy(d[_]).applyMatrix4(E,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var cf=256,Wx=3,Xx=20,Cf=256,Pf=16,Yx=3,qx=new z,Zx=new Ke,_r=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=qx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Zx));let g=new xr(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,tc(e))}_fromTexture(e,t){e.mapping===Zi||e.mapping===us?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-Wx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Jx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Cf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function $x(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function Jx(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function Kx(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function Qx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Sa||p===wa)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Na(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Sa||p===wa,x=p===Zi||p===us;if(m||x){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new _r(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return m&&E&&E.height>0||x&&E&&c(E)?(n===null&&(n=new _r(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Sa?u.mapping=Zi:p===wa&&(u.mapping=us),u}function c(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function ey(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let E=x!==null?x.count:g.count-1,_=g.count>=65535?rr:sr,M=new _(Math.ceil(E/3)*6,1),T=M.array;if(x!==null){let y=x.array;f=x.version;for(let v=0,I=0;v<E;v+=3){let S=y[v+0],U=y[v+1],O=y[v+2];T[I++]=S,T[I++]=U,T[I++]=U,T[I++]=O,T[I++]=O,T[I++]=S}}else{f=g.version;for(let y=0,v=0;y<E;y+=3){let I=y+0,S=y+1,U=y+2;T[v++]=I,T[v++]=S,T[v++]=S,T[v++]=U,T[v++]=U,T[v++]=I}}M.version=f;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function ty(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ny(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,e,t){let n=new WeakMap,s=new en;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*T*4*d),y=new Qr(b,M,T,d);y.type=Nn,y.needsUpdate=!0;let v=_*4;for(let S=0;S<d;S++){let U=g[S],O=f[S],B=E[S],q=M*T*4*S;for(let H=0;H<U.count;H++){let k=H*v;p===!0&&(s.fromBufferAttribute(U,H),b[q+k+0]=s.x,b[q+k+1]=s.y,b[q+k+2]=s.z,b[q+k+3]=0),m===!0&&(s.fromBufferAttribute(O,H),b[q+k+4]=s.x,b[q+k+5]=s.y,b[q+k+6]=s.z,b[q+k+7]=0),x===!0&&(s.fromBufferAttribute(B,H),b[q+k+8]=s.x,b[q+k+9]=s.y,b[q+k+10]=s.z,b[q+k+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Fe(M,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ry={[Th]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function ay(i,e,t,n,s,r){let a=new Zn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new tn;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,d),p=new va(-1,1,1,-1,0,1),m=null,x=null,g=!1,f,E=null,_=[],M=!1,T=performance.now();this.setSize=function(b,y){a.setSize(b,y),o!==null&&o.setSize(b,y),c!==null&&c.setSize(b,y);for(let v=0;v<_.length;v++){let I=_[v];I.setSize&&I.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=a.width,v=a.height;_.length>0&&o===null&&(o=new Zn(y,v,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new Zn(y,v,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(S=>S.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Yi(y,v),r===!0&&(l.format=Ii,l.type=As)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let S=0;S<_.length;S++){let U=_[S];U.setSize&&U.setSize(y,v),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,y){if(g||b.toneMapping===Pi&&_.length===0)return!1;if(E=y,y!==null){let v=y.width,I=y.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return M===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=Pi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=f,g=!0;let y=performance.now(),v=(y-T)/1e3;T=y;let I=a,S=o;for(let U=0;U<_.length;U++){let O=_[U];O.enabled!==!1&&(O.render(b,S,I,v),O.needsSwap!==!1&&(I=S,S=S===o?c:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},Gt.getTransfer(m)===Kt&&(d.defines.SRGB_TRANSFER="");let U=ry[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(E),b.render(u,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var If=new In,Hf=new Yi(1,1),Lf=new ra(1),Df=new Qr,Nf=new Xo,Bf=new sa,hf=[],uf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function Sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(_n(t,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),Tn(t,n)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(_n(t,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),Tn(t,n)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(_n(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),Tn(t,n)}}function py(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function lc(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(Hf):r=If,t.setTexture2D(e||r,s)}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nf,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(Lf):r=Bf,t.setTextureCube(e||r,s)}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function wy(i){switch(i){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return Ey;case 36295:return My;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ry(i,e){i.uniform1fv(this.addr,e)}function Ay(i,e){let t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Cy(i,e){let t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Py(i,e){let t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Iy(i,e){let t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hy(i,e){let t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ly(i,e){let t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dy(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function By(i,e){i.uniform3iv(this.addr,e)}function Fy(i,e){i.uniform4iv(this.addr,e)}function Oy(i,e){i.uniform1uiv(this.addr,e)}function Uy(i,e){i.uniform2uiv(this.addr,e)}function Gy(i,e){i.uniform3uiv(this.addr,e)}function ky(i,e){i.uniform4uiv(this.addr,e)}function zy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(Hf):a=If;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Vy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nf,r[a])}function Wy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(Lf):a=Bf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Df,r[a])}function Yy(i){switch(i){case 5126:return Ry;case 35664:return Ay;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Hy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return By;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return Uy;case 36295:return Gy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}var Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function mf(i,e){i.seq.push(e),i.map[e.id]=e}function qy(i,e,t){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){mf(t,l===void 0?new Qh(o,i,e):new jh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new eu(o),mf(t,d)),t=d}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);qy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zy=37297,$y=0;function Jy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xf=new wt;function Ky(i){Gt._getMatrix(xf,Gt.workingColorSpace,i);let e=`mat3( ${xf.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jy(i.getShaderSource(e),o)}else return r}function Qy(i,e){let t=Ky(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jy={[Th]:"Linear",[Sh]:"Reinhard",[wh]:"Cineon",[Ta]:"ACESFilmic",[Ah]:"AgX",[Ch]:"Neutral",[Rh]:"Custom"};function eE(i,e){let t=jy[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new z;function tE(){Gt.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function iE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Da(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rE=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(rE,aE)}function aE(i,e){let t=Ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tu(t)}var oE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(oE,lE)}function lE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var cE={[_a]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function hE(i){return cE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uE={[us]:"ENVMAP_MODE_REFRACTION"};function dE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fE={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function pE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fE[i.combine]||"ENVMAP_BLENDING_NONE"}function mE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=hE(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dE(t),d=pE(t),u=nE(t),p=iE(r),m=s.createProgram(),x,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),g.length>0&&(g+=`
`)):(x=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),g=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ot.tonemapping_pars_fragment:"",t.toneMapping!==Pi?eE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),tE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=tu(a),a=Ef(a,t),a=Mf(a,t),o=tu(o),o=Ef(o,t),o=Mf(o,t),a=vf(a),o=vf(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=f+x+a,_=f+g+o,M=gf(s,s.VERTEX_SHADER,E),T=gf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(S){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(T)||"",q=U.trim(),H=O.trim(),k=B.trim(),W=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let Y=yf(s,M,"vertex"),J=yf(s,T,"fragment");bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+q+`
`+Y+`
`+J)}else q!==""?Mt("WebGLProgram: Program Info Log:",q):(H===""||k==="")&&(G=!1);G&&(S.diagnostics={runnable:W,programLog:q,vertexShader:{log:H,prefix:x},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(T),y=new br(s,m),v=sE(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Zy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var gE=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=gE++,this.code=e,this.usedTimes=0}};function xE(i){return i===ds||i===Ia||i===Ha}function yE(i,e,t,n,s,r){let a=new jr,o=new nu,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,I,S,U,O){let B=S.fog,q=U.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||H,k),G=u[y.type],Y=n.precision;y.precision!==null&&(Y=n.getMaxPrecision(y.precision),Y!==y.precision&&Mt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let J=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=J!==void 0?J.length:0,_e=0;q.morphAttributes.position!==void 0&&(_e=1),q.morphAttributes.normal!==void 0&&(_e=2),q.morphAttributes.color!==void 0&&(_e=3);let Ne,ie,ce,Ae;if(G){let et=Li[G];Ne=et.vertexShader,ie=et.fragmentShader}else{Ne=y.vertexShader,ie=y.fragmentShader;let et=o.getVertexShaderStage(y),Ht=o.getFragmentShaderStage(y);o.update(y,et,Ht),ce=et.id,Ae=Ht.id}let Ce=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,ht=U.isBatchedMesh===!0,tt=!!y.map,ut=!!y.matcap,Oe=!!W,Z=Oe&&W.isPMREMTexture===!0,$=!!y.aoMap,le=!!y.lightMap,he=!!y.bumpMap&&y.wireframe===!1,ee=!!y.normalMap,pe=!!y.displacementMap,Te=!!y.emissiveMap,$e=!!y.metalnessMap,rt=!!y.roughnessMap,xt=y.anisotropy>0,P=y.clearcoat>0,de=y.diffuseRoughness>0,Re=y.dispersion>0,ve=y.retroreflectivity>0,xe=y.iridescence>0,Rt=y.sheen>0,lt=y.transmission>0,yt=xt&&!!y.anisotropyMap,L=P&&!!y.clearcoatMap,w=P&&!!y.clearcoatNormalMap,ne=P&&!!y.clearcoatRoughnessMap,He=de&&!!y.diffuseRoughnessMap,be=xe&&!!y.iridescenceMap,Xe=xe&&!!y.iridescenceThicknessMap,Je=Rt&&!!y.sheenColorMap,ye=Rt&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,Ye=!!y.specularColorMap,ct=!!y.specularIntensityMap,V=lt&&!!y.transmissionMap,ge=lt&&!!y.thicknessMap,Le=!!y.gradientMap,Ve=!!y.alphaMap,Qe=y.alphaTest>0,je=!!y.alphaHash,Et=!!y.extensions,De=Pi;y.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(De=i.toneMapping);let Pt=Z?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ft={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:ie,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:ht,batchingColor:ht&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:ut,envMap:Oe,envMapMode:Oe&&W.mapping,envMapPMREM:Z,envMapMaxLod:Z?Pt.length-1:null,envMapSize:Z?Pt[0].width:null,aoMap:$,lightMap:le,bumpMap:he,normalMap:ee,displacementMap:pe,emissiveMap:Te,normalMapObjectSpace:ee&&y.normalMapType===Ud,normalMapTangentSpace:ee&&y.normalMapType===jl,packedNormalMap:ee&&y.normalMapType===jl&&xE(y.normalMap.format),metalnessMap:$e,roughnessMap:rt,anisotropy:xt,anisotropyMap:yt,clearcoat:P,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:ne,diffuseRoughness:de,diffuseRoughnessMap:He,dispersion:Re,retroreflection:ve,iridescence:xe,iridescenceMap:be,iridescenceThicknessMap:Xe,sheen:Rt,sheenColorMap:Je,sheenRoughnessMap:ye,specularMap:Ee,specularColorMap:Ye,specularIntensityMap:ct,transmission:lt,transmissionMap:V,thicknessMap:ge,gradientMap:Le,opaque:y.transparent===!1&&y.blending===Er&&y.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Qe,alphaHash:je,combine:y.combine,mapUv:tt&&p(y.map.channel),aoMapUv:$&&p(y.aoMap.channel),lightMapUv:le&&p(y.lightMap.channel),bumpMapUv:he&&p(y.bumpMap.channel),normalMapUv:ee&&p(y.normalMap.channel),displacementMapUv:pe&&p(y.displacementMap.channel),emissiveMapUv:Te&&p(y.emissiveMap.channel),metalnessMapUv:$e&&p(y.metalnessMap.channel),roughnessMapUv:rt&&p(y.roughnessMap.channel),anisotropyMapUv:yt&&p(y.anisotropyMap.channel),clearcoatMapUv:L&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:He&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(y.sheenRoughnessMap.channel),specularMapUv:Ee&&p(y.specularMap.channel),specularColorMapUv:Ye&&p(y.specularColorMap.channel),specularIntensityMapUv:ct&&p(y.specularIntensityMap.channel),transmissionMapUv:V&&p(y.transmissionMap.channel),thicknessMapUv:ge&&p(y.thicknessMap.channel),alphaMapUv:Ve&&p(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ee||xt),vertexNormals:!!q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(tt||Ve),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||q.attributes.normal===void 0&&ee===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:_e,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(et=>et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&Gt.getTransfer(y.map.colorSpace)===Kt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(y.emissiveMap.colorSpace)===Kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ft,flipSided:y.side===Dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)v.push(I),v.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(v,y),f(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function f(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let v=u[y.type],I;if(v){let S=Li[v];I=nf.clone(S.uniforms)}else I=y.uniforms;return I}function _(y,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new mE(i,v,y,s),l.push(I),h.set(v,I)),I}function M(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:E,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:b}}function EE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ME(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,x,g,f){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:f},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=m,E.materialVariant=a(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=g,E.group=f),e++,E}function c(u,p,m,x,g,f,E){E.reversedDepth===!0&&(g=-g);let _=o(u,p,m,x,g,f);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(u,p,m,x,g,f){let E=o(u,p,m,x,g,f);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,p){t.length>1&&t.sort(u||ME),n.length>1&&n.sort(p||_f),s.length>1&&s.sort(p||_f)}function d(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function vE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tf,i.set(n,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ke};break;case"SpotLight":t={position:new z,direction:new z,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function _E(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var TE=0;function SE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wE(i){let e=new bE,t=_E(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new kt,a=new kt;function o(l){let h=0,d=0,u=0,p=0,m=0,x=0,g=0,f=0,E=0,_=0,M=0,T=0,b=0,y=0,v=0,I=0;l.sort(SE);for(let U=0,O=l.length;U<O;U++){let B=l[U],q=B.color,H=B.intensity,k=B.distance,W=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ds?W=B.shadow.map.texture:W=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=q.r*H,d+=q.g*H,u+=q.b*H;else if(B.isSunLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,J=t.get(B);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=W;let ue=Y.getViewportCount();for(let _e=0;_e<ue;_e++)n.sunShadowMatrix[x+_e]=Y.getMatrix(_e),n.sunShadowCascade[x+_e]=Y._cascadeData[_e];x+=ue,m++}n.sun[p]=G,p++}else if(B.isDirectionalLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,J=t.get(B);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=B.shadow.matrix,T++}n.directional[g]=G,g++}else if(B.isSpotLight){let G=e.get(B);G.position.setFromMatrixPosition(B.matrixWorld),G.color.copy(q).multiplyScalar(H),G.distance=k,G.coneCos=Math.cos(B.angle),G.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),G.decay=B.decay,n.spot[E]=G;let Y=B.shadow;if(B.map&&(n.spotLightMap[v]=B.map,v++,Y.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[E]=Y.matrix,B.castShadow){let J=t.get(B);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.spotShadow[E]=J,n.spotShadowMap[E]=W,y++}E++}else if(B.isRectAreaLight){let G=e.get(B);G.color.copy(q).multiplyScalar(H),G.halfWidth.set(B.width*.5,0,0),G.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=G,_++}else if(B.isPointLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),G.distance=B.distance,G.decay=B.decay,B.castShadow){let Y=B.shadow,J=t.get(B);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,n.pointShadow[f]=J,n.pointShadowMap[f]=W,n.pointShadowMatrix[f]=B.shadow.matrix,b++}n.point[f]=G,f++}else if(B.isHemisphereLight){let G=e.get(B);G.skyColor.copy(B.color).multiplyScalar(H),G.groundColor.copy(B.groundColor).multiplyScalar(H),n.hemi[M]=G,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==p||S.directionalLength!==g||S.pointLength!==f||S.spotLength!==E||S.rectAreaLength!==_||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==T||S.numPointShadows!==b||S.numSpotShadows!==y||S.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=_,n.point.length=f,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,S.sunLength=p,S.directionalLength=g,S.pointLength=f,S.spotLength=E,S.rectAreaLength=_,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=T,S.numPointShadows=b,S.numSpotShadows=y,S.numSpotMaps=v,n.version=TE++)}function c(l,h){let d=0,u=0,p=0,m=0,x=0,g=0,f=h.matrixWorldInverse;for(let E=0,_=l.length;E<_;E++){let M=l[E];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function Sf(i){let e=new wE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function RE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sf(i),e.set(s,[o])):r>=a.length?(o=new Sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var AE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CE=`uniform sampler2D shadow_pass;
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
}`,PE=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],IE=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],wf=new kt,La=new z,Jh=new z;function HE(i,e,t){let n=new rs,s=new Fe,r=new Fe,a=new en,o=new nl,c=new il,l={},h=t.maxTextureSize,d={[hs]:Dn,[Dn]:hs,[Ft]:Ft},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:AE,fragmentShader:CE}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new A(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let f=this.type;this.render=function(b,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===gd&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let I=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ss),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=f!==this.type;B&&y.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(H=>H.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,H=b.length;q<H;q++){let k=b[q],W=k.shadow;if(W===void 0){Mt("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let G=W.getFrameExtents();s.multiply(G),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===yr){if(k.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Zn(s.x,s.y,{format:ds,type:mi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new Yi(s.x,s.y,Nn),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=_i,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un}else k.isPointLight?(W.map=new Na(s.x),W.map.depthTexture=new ra(s.x,pi)):(W.map=new Zn(s.x,s.y),W.map.depthTexture=new Yi(s.x,s.y,pi)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=_i,this.type===_a?(W.map.depthTexture.compareFunction=Y?Uh:Oh,W.map.depthTexture.minFilter=Ln,W.map.depthTexture.magFilter=Ln):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let J=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();k.isPointLight!==!0&&W.updateMatrices(k,v);let ue=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let _e=0;_e<J;_e++){let Ne=W.getCamera(_e);if(k.isPointLight){let ie=W.camera,ce=W.matrix,Ae=k.distance||ie.far;Ae!==ie.far&&(ie.far=Ae,ie.updateProjectionMatrix()),La.setFromMatrixPosition(k.matrixWorld),ie.position.copy(La),Jh.copy(ie.position),Jh.add(PE[_e]),ie.up.copy(IE[_e]),ie.lookAt(Jh),ie.updateMatrixWorld(),ce.makeTranslation(-La.x,-La.y,-La.z),wf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),W._frustum.setFromProjectionMatrix(wf,ie.coordinateSystem,ie.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(W.map),i.clear());let ie=W.getViewport(_e);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),O.viewport(a)}n=W.getFrustum(_e),M(y,v,Ne,k,ue,this.type)}W.isPointLightShadow!==!0&&this.type===yr&&E(W,v),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(I,S,U)};function E(b,y){let v=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Zn(s.x,s.y,{format:ds,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,v,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,v,p,x,null)}function _(b,y,v,I){let S=null,U=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)S=U;else if(S=v.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=S.uuid,B=y.uuid,q=l[O];q===void 0&&(q={},l[O]=q);let H=q[B];H===void 0&&(H=S.clone(),q[B]=H,y.addEventListener("dispose",T)),S=H}if(S.visible=y.visible,S.wireframe=y.wireframe,I===yr?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:d[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=i.properties.get(S);O.light=v}return S}function M(b,y,v,I,S,U){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===yr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let q=e.update(b),H=b.material;if(Array.isArray(H)){let k=q.groups;for(let W=0,G=k.length;W<G;W++){let Y=k[W],J=H[Y.materialIndex];if(J&&J.visible){let ue=_(b,J,I,U);b.onBeforeShadow(i,b,y,v,q,ue,Y),i.renderBufferDirect(v,null,q,ue,b,Y),b.onAfterShadow(i,b,y,v,q,ue,Y)}}}else if(H.visible){let k=_(b,H,I,U);b.onBeforeShadow(i,b,y,v,q,k,null),i.renderBufferDirect(v,null,q,k,b,null),b.onAfterShadow(i,b,y,v,q,k,null)}}let B=b.children;for(let q=0,H=B.length;q<H;q++)M(B[q],y,v,I,S,U)}function T(b){b.target.removeEventListener("dispose",T);for(let v in l){let I=l[v],S=b.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}}function LE(i,e){function t(){let V=!1,ge=new en,Le=null,Ve=new en(0,0,0,0);return{setMask:function(Qe){Le!==Qe&&!V&&(i.colorMask(Qe,Qe,Qe,Qe),Le=Qe)},setLocked:function(Qe){V=Qe},setClear:function(Qe,je,Et,De,Pt){Pt===!0&&(Qe*=De,je*=De,Et*=De),ge.set(Qe,je,Et,De),Ve.equals(ge)===!1&&(i.clearColor(Qe,je,Et,De),Ve.copy(ge))},reset:function(){V=!1,Le=null,Ve.set(-1,0,0,0)}}}function n(){let V=!1,ge=!1,Le=null,Ve=null,Qe=null;return{setReversed:function(je){if(ge!==je){let Et=e.get("EXT_clip_control");je?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ge=je;let De=Qe;Qe=null,this.setClear(De)}},getReversed:function(){return ge},setTest:function(je){je?we(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(je){Le!==je&&!V&&(i.depthMask(je),Le=je)},setFunc:function(je){if(ge&&(je=Jd[je]),Ve!==je){switch(je){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=je}},setLocked:function(je){V=je},setClear:function(je){Qe!==je&&(Qe=je,ge&&(je=1-je),i.clearDepth(je))},reset:function(){V=!1,Le=null,Ve=null,Qe=null,ge=!1}}}function s(){let V=!1,ge=null,Le=null,Ve=null,Qe=null,je=null,Et=null,De=null,Pt=null;return{setTest:function(ft){V||(ft?we(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(ft){ge!==ft&&!V&&(i.stencilMask(ft),ge=ft)},setFunc:function(ft,et,Ht){(Le!==ft||Ve!==et||Qe!==Ht)&&(i.stencilFunc(ft,et,Ht),Le=ft,Ve=et,Qe=Ht)},setOp:function(ft,et,Ht){(je!==ft||Et!==et||De!==Ht)&&(i.stencilOp(ft,et,Ht),je=ft,Et=et,De=Ht)},setLocked:function(ft){V=ft},setClear:function(ft){Pt!==ft&&(i.clearStencil(ft),Pt=ft)},reset:function(){V=!1,ge=null,Le=null,Ve=null,Qe=null,je=null,Et=null,De=null,Pt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],x=null,g=!1,f=null,E=null,_=null,M=null,T=null,b=null,y=null,v=new Ke(0,0,0),I=0,S=!1,U=null,O=null,B=null,q=null,H=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=G>=2);let J=null,ue={},_e=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),ie=new en().fromArray(_e),ce=new en().fromArray(Ne);function Ae(V,ge,Le,Ve){let Qe=new Uint8Array(4),je=i.createTexture();i.bindTexture(V,je),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<Le;Et++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Qe):i.texImage2D(ge+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Qe);return je}let Ce={};Ce[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Ks),ee(!1),pe(yh),we(i.CULL_FACE),le(Ss);function we(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ke(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ht(V,ge){return V===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ge&&u[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),u[i.DRAW_FRAMEBUFFER]=ge,u[i.READ_FRAMEBUFFER]=ge,!0):u[V]===ge?!1:(i.bindFramebuffer(V,ge),u[V]=ge,!0)}function tt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),u[V]||null}function ut(V,ge){let Le=m,Ve=!1;if(V){Le=p.get(ge),Le===void 0&&(Le=[],p.set(ge,Le));let Qe=V.textures;if(Le.length!==Qe.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let je=0,Et=Qe.length;je<Et;je++)Le[je]=i.COLOR_ATTACHMENT0+je;Le.length=Qe.length,Ve=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Le)}function Oe(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let Z={[ws]:i.FUNC_ADD,[yd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Z[Md]=i.MIN,Z[vd]=i.MAX;let $={[bd]:i.ZERO,[_d]:i.ONE,[Td]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Rd]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(V,ge,Le,Ve,Qe,je,Et,De,Pt,ft){if(V===Ss){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),V!==xd){if(V!==f||ft!==S){if((E!==ws||T!==ws)&&(i.blendEquation(i.FUNC_ADD),E=ws,T=ws),ft)switch(V){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dt:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:bt("WebGLState: Invalid blending: ",V);break}else switch(V){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",V);break}_=null,M=null,b=null,y=null,v.set(0,0,0),I=0,f=V,S=ft}return}Qe=Qe||ge,je=je||Le,Et=Et||Ve,(ge!==E||Qe!==T)&&(i.blendEquationSeparate(Z[ge],Z[Qe]),E=ge,T=Qe),(Le!==_||Ve!==M||je!==b||Et!==y)&&(i.blendFuncSeparate($[Le],$[Ve],$[je],$[Et]),_=Le,M=Ve,b=je,y=Et),(De.equals(v)===!1||Pt!==I)&&(i.blendColor(De.r,De.g,De.b,Pt),v.copy(De),I=Pt),f=V,S=!1}function he(V,ge){V.side===Ft?ke(i.CULL_FACE):we(i.CULL_FACE);let Le=V.side===Dn;ge&&(Le=!Le),ee(Le),V.blending===Er&&V.transparent===!1?le(Ss):le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ve=V.stencilWrite;o.setTest(Ve),Ve&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(V){U!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),U=V)}function pe(V){V!==pd?(we(i.CULL_FACE),V!==O&&(V===yh?i.cullFace(i.BACK):V===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),O=V}function Te(V){V!==B&&(W&&i.lineWidth(V),B=V)}function $e(V,ge,Le){V?(we(i.POLYGON_OFFSET_FILL),(q!==ge||H!==Le)&&(q=ge,H=Le,a.getReversed()&&(ge=-ge,Le=-Le),i.polygonOffset(ge,Le))):ke(i.POLYGON_OFFSET_FILL)}function rt(V){V?we(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function xt(V){V===void 0&&(V=i.TEXTURE0+k-1),J!==V&&(i.activeTexture(V),J=V)}function P(V,ge,Le){Le===void 0&&(J===null?Le=i.TEXTURE0+k-1:Le=J);let Ve=ue[Le];Ve===void 0&&(Ve={type:void 0,texture:void 0},ue[Le]=Ve),(Ve.type!==V||Ve.texture!==ge)&&(J!==Le&&(i.activeTexture(Le),J=Le),i.bindTexture(V,ge||Ce[V]),Ve.type=V,Ve.texture=ge)}function de(){let V=ue[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function xe(){try{i.texSubImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function L(){try{i.texStorage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function w(){try{i.texStorage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function ne(){try{i.texImage2D(...arguments)}catch(V){bt("WebGLState:",V)}}function He(){try{i.texImage3D(...arguments)}catch(V){bt("WebGLState:",V)}}function be(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function Xe(V,ge){d[V]!==ge&&(i.pixelStorei(V,ge),d[V]=ge)}function Je(V){ie.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ie.copy(V))}function ye(V){ce.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ce.copy(V))}function Ee(V,ge){let Le=l.get(ge);Le===void 0&&(Le=new WeakMap,l.set(ge,Le));let Ve=Le.get(V);Ve===void 0&&(Ve=i.getUniformBlockIndex(ge,V.name),i.uniformBlockBinding(ge,Ve,Ve),Le.set(V,Ve))}function Ye(V,ge,Le){let Qe=l.get(ge).get(V);c[Qe]!==Le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Qe,Le),c[Qe]=Le)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ue={},u={},c={},p=new WeakMap,m=[],x=null,g=!1,f=null,E=null,_=null,M=null,T=null,b=null,y=null,v=new Ke(0,0,0),I=0,S=!1,U=null,O=null,B=null,q=null,H=null,ie.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ke,bindFramebuffer:ht,getBoundFramebuffer:tt,drawBuffers:ut,useProgram:Oe,setBlending:le,setMaterial:he,setFlipSided:ee,setCullFace:pe,setLineWidth:Te,setPolygonOffset:$e,setScissorTest:rt,activeTexture:xt,bindTexture:P,unbindTexture:de,compressedTexImage2D:Re,compressedTexImage3D:ve,texImage2D:ne,texImage3D:He,pixelStorei:Xe,getParameter:be,updateUBOMapping:Ee,uniformBlockBinding:Ye,texStorage2D:L,texStorage3D:w,texSubImage2D:xe,texSubImage3D:Rt,compressedTexSubImage2D:lt,compressedTexSubImage3D:yt,scissor:Je,viewport:ye,reset:ct}}function DE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,w){return g?new OffscreenCanvas(L,w):js("canvas")}function E(L,w,ne){let He=1,be=yt(L);if((be.width>ne||be.height>ne)&&(He=ne/Math.max(be.width,be.height)),He<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Xe=Math.floor(He*be.width),Je=Math.floor(He*be.height);u===void 0&&(u=f(Xe,Je));let ye=w?f(Xe,Je):u;return ye.width=Xe,ye.height=Je,ye.getContext("2d").drawImage(L,0,0,Xe,Je),Mt("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+Xe+"x"+Je+")."),ye}else return"data"in L&&Mt("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),L;return L}function _(L){return L.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,ne,He,be,Xe=!1){if(L!==null){if(i[L]!==void 0)return i[L];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Je;He&&(Je=e.get("EXT_texture_norm16"),Je||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=w;if(w===i.RED&&(ne===i.FLOAT&&(ye=i.R32F),ne===i.HALF_FLOAT&&(ye=i.R16F),ne===i.UNSIGNED_BYTE&&(ye=i.R8),ne===i.UNSIGNED_SHORT&&Je&&(ye=Je.R16_EXT),ne===i.SHORT&&Je&&(ye=Je.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ye=i.R8UI),ne===i.UNSIGNED_SHORT&&(ye=i.R16UI),ne===i.UNSIGNED_INT&&(ye=i.R32UI),ne===i.BYTE&&(ye=i.R8I),ne===i.SHORT&&(ye=i.R16I),ne===i.INT&&(ye=i.R32I)),w===i.RG&&(ne===i.FLOAT&&(ye=i.RG32F),ne===i.HALF_FLOAT&&(ye=i.RG16F),ne===i.UNSIGNED_BYTE&&(ye=i.RG8),ne===i.UNSIGNED_SHORT&&Je&&(ye=Je.RG16_EXT),ne===i.SHORT&&Je&&(ye=Je.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ye=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ye=i.RG16UI),ne===i.UNSIGNED_INT&&(ye=i.RG32UI),ne===i.BYTE&&(ye=i.RG8I),ne===i.SHORT&&(ye=i.RG16I),ne===i.INT&&(ye=i.RG32I)),w===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ye=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ye=i.RGB16UI),ne===i.UNSIGNED_INT&&(ye=i.RGB32UI),ne===i.BYTE&&(ye=i.RGB8I),ne===i.SHORT&&(ye=i.RGB16I),ne===i.INT&&(ye=i.RGB32I)),w===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ye=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ye=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ye=i.RGBA32UI),ne===i.BYTE&&(ye=i.RGBA8I),ne===i.SHORT&&(ye=i.RGBA16I),ne===i.INT&&(ye=i.RGBA32I)),w===i.RGB&&(ne===i.UNSIGNED_SHORT&&Je&&(ye=Je.RGB16_EXT),ne===i.SHORT&&Je&&(ye=Je.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ye=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ye=i.R11F_G11F_B10F)),w===i.RGBA){let Ee=Xe?Kr:Gt.getTransfer(be);ne===i.FLOAT&&(ye=i.RGBA32F),ne===i.HALF_FLOAT&&(ye=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ye=Ee===Kt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Je&&(ye=Je.RGBA16_EXT),ne===i.SHORT&&Je&&(ye=Je.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ye=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ye=i.RGB5_A1)}return(ye===i.R16F||ye===i.R32F||ye===i.RG16F||ye===i.RG32F||ye===i.RGBA16F||ye===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function y(L,w){let ne;return L?w===null||w===pi||w===As?ne=i.DEPTH24_STENCIL8:w===Nn?ne=i.DEPTH32F_STENCIL8:w===Mr&&(ne=i.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===pi||w===As?ne=i.DEPTH_COMPONENT24:w===Nn?ne=i.DEPTH_COMPONENT32F:w===Mr&&(ne=i.DEPTH_COMPONENT16),ne}function v(L,w){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==Ln?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function I(L){let w=new WeakRef(L);n.get(L).__ref=w,m.add(w),x.register(L,w,w)}function S(L){let w=n.get(L).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function U(L){B(L.target)}function O(L){q(L.target)}function B(L){L.removeEventListener("dispose",U),S(L),k(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function q(L){L.removeEventListener("dispose",O),S(L),G(L)}function H(){for(let L of m){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?q(w):B(w))}m.clear(),d.clear()}function k(L){let w=n.get(L);if(w.__webglInit===void 0)return;let ne=L.source,He=p.get(ne);if(He){let be=He[w.__cacheKey];be.usedTimes--,be.usedTimes===0&&W(L),Object.keys(He).length===0&&p.delete(ne)}n.remove(L)}function W(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let ne=L.source,He=p.get(ne);delete He[w.__cacheKey],a.memory.textures--}function G(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ne=L.depthTexture;if(ne&&ne.renderTarget===L&&B(ne),L.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(w.__webglFramebuffer[be]))for(let Xe=0;Xe<w.__webglFramebuffer[be].length;Xe++)i.deleteFramebuffer(w.__webglFramebuffer[be][Xe]);else i.deleteFramebuffer(w.__webglFramebuffer[be]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[be])}else{if(Array.isArray(w.__webglFramebuffer))for(let be=0;be<w.__webglFramebuffer.length;be++)i.deleteFramebuffer(w.__webglFramebuffer[be]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let be=0;be<w.__webglColorRenderbuffer.length;be++)w.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[be]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let He=L.textures;for(let be=0,Xe=He.length;be<Xe;be++){let Je=n.get(He[be]);Je.__webglTexture&&(i.deleteTexture(Je.__webglTexture),a.memory.textures--),n.remove(He[be])}n.remove(L)}let Y=0;function J(){Y=0}function ue(){return Y}function _e(L){Y=L}function Ne(){let L=Y;return L>=s.maxTextures&&Mt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,L}function ie(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function ce(L,w){let ne=n.get(L);if(L.isVideoTexture&&Rt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ne.__version!==L.version){let He=L.image;if(He===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(He.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(ne,L,w);return}}else L.isExternalTexture&&(ne.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+w)}function Ae(L,w){let ne=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ne.__version!==L.version){le(ne,L,w);return}else L.isExternalTexture&&(ne.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+w)}function Ce(L,w){let ne=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ne.__version!==L.version){le(ne,L,w);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+w)}function we(L,w){let ne=n.get(L);if(L.version>0&&ne.__version!==L.version){he(ne,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+w)}let ke={[qn]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},ht={[un]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Ih]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Fd]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},tt={[kd]:i.NEVER,[Gh]:i.ALWAYS,[zd]:i.LESS,[Oh]:i.LEQUAL,[Vd]:i.EQUAL,[Uh]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function ut(L,w){let ne=w.magFilter,He=w.minFilter;if(w.type===Nn&&w.format!==_i&&w.format!==Ii&&e.has("OES_texture_float_linear")===!1&&((ne!==un||He!==un&&He!==ml)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=un,He=He!==un&&He!==Ln&&w.mipmaps.length>0?ml:un),i.texParameteri(L,i.TEXTURE_WRAP_S,ke[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ke[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ke[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ht[ne]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ht[He]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,tt[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==Ih&&w.minFilter!==Rs||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let be=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(L,w){let ne=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",U),I(w));let He=w.source,be=p.get(He);be===void 0&&(be={},p.set(He,be));let Xe=ie(w);if(Xe!==L.__cacheKey){be[Xe]===void 0&&(be[Xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),be[Xe].usedTimes++;let Je=be[L.__cacheKey];Je!==void 0&&(be[L.__cacheKey].usedTimes--,Je.usedTimes===0&&W(w)),L.__cacheKey=Xe,L.__webglTexture=be[Xe].texture}return ne}function Z(L,w,ne){return Math.floor(Math.floor(L/ne)/w)}function $(L,w,ne,He){let Xe=L.updateRanges;if(Xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ne,He,w.data);else{Xe.sort((ct,V)=>ct.start-V.start);let Je=0;for(let ct=1;ct<Xe.length;ct++){let V=Xe[Je],ge=Xe[ct],Le=V.start+V.count,Ve=Z(ge.start,w.width,4),Qe=Z(V.start,w.width,4);ge.start<=Le+1&&Ve===Qe&&Z(ge.start+ge.count-1,w.width,4)===Ve?V.count=Math.max(V.count,ge.start+ge.count-V.start):(++Je,Xe[Je]=ge)}Xe.length=Je+1;let ye=t.getParameter(i.UNPACK_ROW_LENGTH),Ee=t.getParameter(i.UNPACK_SKIP_PIXELS),Ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ct=0,V=Xe.length;ct<V;ct++){let ge=Xe[ct],Le=Math.floor(ge.start/4),Ve=Math.ceil(ge.count/4),Qe=Le%w.width,je=Math.floor(Le/w.width),Et=Ve,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Qe,je,Et,De,ne,He,w.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ye),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}}function le(L,w,ne){let He=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(He=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(He=i.TEXTURE_3D);let be=Oe(L,w),Xe=w.source;t.bindTexture(He,L.__webglTexture,i.TEXTURE0+ne);let Je=n.get(Xe);if(Xe.version!==Je.__version||be===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let De=Gt.getPrimaries(Gt.workingColorSpace),Pt=w.colorSpace===$i?null:Gt.getPrimaries(w.colorSpace),ft=w.colorSpace===$i||De===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Ee=E(w.image,!1,s.maxTextureSize);Ee=lt(w,Ee);let Ye=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),V=b(w.internalFormat,Ye,ct,w.normalized,w.colorSpace,w.isVideoTexture);ut(He,w);let ge,Le=w.mipmaps,Ve=w.isVideoTexture!==!0,Qe=Je.__version===void 0||be===!0,je=Xe.dataReady,Et=v(w,Ee);if(w.isDepthTexture)V=y(w.format===Ii,w.type),Qe&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,V,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,V,Ee.width,Ee.height,0,Ye,ct,null));else if(w.isDataTexture)if(Le.length>0){Ve&&Qe&&t.texStorage2D(i.TEXTURE_2D,Et,V,Le[0].width,Le[0].height);for(let De=0,Pt=Le.length;De<Pt;De++)ge=Le[De],Ve?je&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ge.width,ge.height,Ye,ct,ge.data):t.texImage2D(i.TEXTURE_2D,De,V,ge.width,ge.height,0,Ye,ct,ge.data);w.generateMipmaps=!1}else Ve?(Qe&&t.texStorage2D(i.TEXTURE_2D,Et,V,Ee.width,Ee.height),je&&$(w,Ee,Ye,ct)):t.texImage2D(i.TEXTURE_2D,0,V,Ee.width,Ee.height,0,Ye,ct,Ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ve&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Et,V,Le[0].width,Le[0].height,Ee.depth);for(let De=0,Pt=Le.length;De<Pt;De++)if(ge=Le[De],w.format!==gi)if(Ye!==null)if(Ve){if(je)if(w.layerUpdates.size>0){let ft=Zh(ge.width,ge.height,w.format,w.type);for(let et of w.layerUpdates){let Ht=ge.data.subarray(et*ft/ge.data.BYTES_PER_ELEMENT,(et+1)*ft/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,et,ge.width,ge.height,1,Ye,Ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ge.width,ge.height,Ee.depth,Ye,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,V,ge.width,ge.height,Ee.depth,0,ge.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ge.width,ge.height,Ee.depth,Ye,ct,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,V,ge.width,ge.height,Ee.depth,0,Ye,ct,ge.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ve&&Qe&&t.texStorage2D(i.TEXTURE_2D,Et,V,Le[0].width,Le[0].height);for(let De=0,Pt=Le.length;De<Pt;De++)ge=Le[De],w.format!==gi?Ye!==null?Ve?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,ge.width,ge.height,Ye,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,De,V,ge.width,ge.height,0,ge.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?je&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ge.width,ge.height,Ye,ct,ge.data):t.texImage2D(i.TEXTURE_2D,De,V,ge.width,ge.height,0,Ye,ct,ge.data)}else if(w.isDataArrayTexture)if(Ve){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Et,V,Ee.width,Ee.height,Ee.depth),je)if(w.layerUpdates.size>0){let De=Zh(Ee.width,Ee.height,w.format,w.type);for(let Pt of w.layerUpdates){let ft=Ee.data.subarray(Pt*De/Ee.data.BYTES_PER_ELEMENT,(Pt+1)*De/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,Ee.width,Ee.height,1,Ye,ct,ft)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ye,ct,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,Ee.width,Ee.height,Ee.depth,0,Ye,ct,Ee.data);else if(w.isData3DTexture)Ve?(Qe&&t.texStorage3D(i.TEXTURE_3D,Et,V,Ee.width,Ee.height,Ee.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ye,ct,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,V,Ee.width,Ee.height,Ee.depth,0,Ye,ct,Ee.data);else if(w.isFramebufferTexture){if(Qe)if(Ve)t.texStorage2D(i.TEXTURE_2D,Et,V,Ee.width,Ee.height);else{let De=Ee.width,Pt=Ee.height;for(let ft=0;ft<Et;ft++)t.texImage2D(i.TEXTURE_2D,ft,V,De,Pt,0,Ye,ct,null),De>>=1,Pt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let De=i.canvas;if(De.getAttribute("content")!=="drawable"&&De.setAttribute("content","drawable"),Ee.hasAttribute("drawable")||Ee.setAttribute("drawable",""),Ee.parentNode!==De){De.appendChild(Ee),d.add(w),De.onpaint=Ht=>{let pn=Ht.changedElements;for(let Bn of d)pn.includes(Bn.image)&&(Bn.needsUpdate=!0)},De.requestPaint();return}let Pt;try{Pt=De.getElementImageDefaultSize(Ee)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;De.requestPaint();return}let ft=Math.ceil(Pt.width),et=Math.ceil(Pt.height);if(ft===0||et===0)return;(Qe||L.__width!==ft||L.__height!==et)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ft,et,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=ft,L.__height=et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ee,{width:ft,height:et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ve&&Qe){let De=yt(Le[0]);t.texStorage2D(i.TEXTURE_2D,Et,V,De.width,De.height)}for(let De=0,Pt=Le.length;De<Pt;De++)ge=Le[De],Ve?je&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Ye,ct,ge):t.texImage2D(i.TEXTURE_2D,De,V,Ye,ct,ge);w.generateMipmaps=!1}else if(Ve){if(Qe){let De=yt(Ee);t.texStorage2D(i.TEXTURE_2D,Et,V,De.width,De.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ye,ct,Ee)}else t.texImage2D(i.TEXTURE_2D,0,V,Ye,ct,Ee);_(w)&&w.mipmapsAutoUpdate===!0&&M(He),Je.__version=Xe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function he(L,w,ne){if(w.image.length!==6)return;let He=Oe(L,w),be=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ne);let Xe=n.get(be);if(be.version!==Xe.__version||He===!0){t.activeTexture(i.TEXTURE0+ne);let Je=Gt.getPrimaries(Gt.workingColorSpace),ye=w.colorSpace===$i?null:Gt.getPrimaries(w.colorSpace),Ee=w.colorSpace===$i||Je===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ye=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,V=[];for(let et=0;et<6;et++)!Ye&&!ct?V[et]=E(w.image[et],!0,s.maxCubemapSize):V[et]=ct?w.image[et].image:w.image[et],V[et]=lt(w,V[et]);let ge=V[0],Le=r.convert(w.format,w.colorSpace),Ve=r.convert(w.type),Qe=b(w.internalFormat,Le,Ve,w.normalized,w.colorSpace),je=w.isVideoTexture!==!0,Et=Xe.__version===void 0||He===!0,De=be.dataReady,Pt=v(w,ge);ut(i.TEXTURE_CUBE_MAP,w);let ft;if(w.isDepthTexture){if(Qe=y(w.format===Ii,w.type),Et)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Qe,ge.width,ge.height);else for(let et=0;et<6;et++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qe,ge.width,ge.height,0,Le,Ve,null)}else if(Ye){je&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Qe,ge.width,ge.height);for(let et=0;et<6;et++){ft=V[et].mipmaps;for(let Ht=0;Ht<ft.length;Ht++){let pn=ft[Ht];w.format!==gi?Le!==null?je?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht,0,0,pn.width,pn.height,Le,pn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht,Qe,pn.width,pn.height,0,pn.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht,0,0,pn.width,pn.height,Le,Ve,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht,Qe,pn.width,pn.height,0,Le,Ve,pn.data)}}}else{if(ft=w.mipmaps,je&&Et){ft.length>0&&Pt++;let et=yt(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Qe,et.width,et.height)}for(let et=0;et<6;et++)if(ct){je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,V[et].width,V[et].height,Le,Ve,V[et].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qe,V[et].width,V[et].height,0,Le,Ve,V[et].data);for(let Ht=0;Ht<ft.length;Ht++){let Bn=ft[Ht].image[et].image;je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht+1,0,0,Bn.width,Bn.height,Le,Ve,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht+1,Qe,Bn.width,Bn.height,0,Le,Ve,Bn.data)}}else{je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Le,Ve,V[et]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qe,Le,Ve,V[et]);for(let Ht=0;Ht<ft.length;Ht++){let pn=ft[Ht];je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht+1,0,0,Le,Ve,pn.image[et]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht+1,Qe,Le,Ve,pn.image[et])}}}_(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Xe.__version=be.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ee(L,w,ne,He,be,Xe){let Je=r.convert(ne.format,ne.colorSpace),ye=r.convert(ne.type),Ee=b(ne.internalFormat,Je,ye,ne.normalized,ne.colorSpace),Ye=n.get(w),ct=n.get(ne);if(ct.__renderTarget=w,!Ye.__hasExternalTextures){let V=Math.max(1,w.width>>Xe),ge=Math.max(1,w.height>>Xe);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,Xe,Ee,V,ge,w.depth,0,Je,ye,null):t.texImage2D(be,Xe,Ee,V,ge,0,Je,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),xe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,be,ct.__webglTexture,0,ve(w)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,He,be,ct.__webglTexture,Xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(L,w,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let He=w.depthTexture,be=He&&He.isDepthTexture?He.type:null,Xe=y(w.stencilBuffer,be),Je=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),Xe,w.width,w.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),Xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Je,i.RENDERBUFFER,L)}else{let He=w.textures;for(let be=0;be<He.length;be++){let Xe=He[be],Je=r.convert(Xe.format,Xe.colorSpace),ye=r.convert(Xe.type),Ee=b(Xe.internalFormat,Je,ye,Xe.normalized,Xe.colorSpace);xe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),Ee,w.width,w.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(L,w,ne){let He=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=n.get(w.depthTexture);be.__renderTarget=w;let Xe=He?w.depthTexture.image[0]:w.depthTexture.image;(!be.__webglTexture||Xe.width!==w.width||Xe.height!==w.height)&&(Xe.width=w.width,Xe.height=w.height,w.depthTexture.needsUpdate=!0),He?we(w.depthTexture,0):ce(w.depthTexture,0);let Je=be.__webglTexture,ye=ve(w),Ee=He?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ye=w.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_i)xe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ye,Ee,Je,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Ye,Ee,Je,0);else if(w.depthTexture.format===Ii)xe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ye,Ee,Je,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Ye,Ee,Je,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(L){let w=n.get(L),ne=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let He=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),He){let be=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,He.removeEventListener("dispose",be)};He.addEventListener("dispose",be),w.__depthDisposeCallback=be}w.__boundDepthTexture=He}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let He=0;He<6;He++)Te(w.__webglFramebuffer[He],L,He);else L.texture.mipmaps.length>0?Te(w.__webglFramebuffer[0],L,0):Te(w.__webglFramebuffer,L,0);else if(ne){w.__webglDepthbuffer=[];for(let He=0;He<6;He++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[He]),w.__webglDepthbuffer[He]===void 0)w.__webglDepthbuffer[He]=i.createRenderbuffer(),pe(w.__webglDepthbuffer[He],L,!1);else{let be=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=w.__webglDepthbuffer[He];i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Xe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),pe(w.__webglDepthbuffer,L,!1);else{let be=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,w,ne){let He=n.get(L);w!==void 0&&ee(He.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&$e(L)}function xt(L){let w=L.texture,ne=n.get(L),He=n.get(w);L.addEventListener("dispose",O),I(L);let be=L.textures,Xe=L.isWebGLCubeRenderTarget===!0,Je=be.length>1;if(Je||(He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture()),He.__version=w.version,a.memory.textures++),Xe){ne.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(w.mipmaps.length>0){ne.__webglFramebuffer[ye]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)ne.__webglFramebuffer[ye][Ee]=i.createFramebuffer()}else ne.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ye=0;ye<w.mipmaps.length;ye++)ne.__webglFramebuffer[ye]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Je)for(let ye=0,Ee=be.length;ye<Ee;ye++){let Ye=n.get(be[ye]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&xe(L)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ye=0;ye<be.length;ye++){let Ee=be[ye];ne.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ye]);let Ye=r.convert(Ee.format,Ee.colorSpace),ct=r.convert(Ee.type),V=b(Ee.internalFormat,Ye,ct,Ee.normalized,Ee.colorSpace,L.isXRRenderTarget===!0),ge=ve(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,V,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(ne.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xe){t.bindTexture(i.TEXTURE_CUBE_MAP,He.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let ye=0;ye<6;ye++)if(w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)ee(ne.__webglFramebuffer[ye][Ee],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ee);else ee(ne.__webglFramebuffer[ye],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);_(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Je){for(let ye=0,Ee=be.length;ye<Ee;ye++){let Ye=be[ye],ct=n.get(Ye),V=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,ct.__webglTexture),ut(V,Ye),ee(ne.__webglFramebuffer,L,Ye,i.COLOR_ATTACHMENT0+ye,V,0),_(Ye)&&M(V)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,He.__webglTexture),ut(ye,w),w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)ee(ne.__webglFramebuffer[Ee],L,w,i.COLOR_ATTACHMENT0,ye,Ee);else ee(ne.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ye,0);_(w)?M(ye):w.mipmaps.length>0&&i.texParameteri(ye,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&$e(L)}function P(L){let w=L.textures;for(let ne=0,He=w.length;ne<He;ne++){let be=w[ne];if(_(be)&&be.mipmapsAutoUpdate===!0){let Xe=T(L),Je=n.get(be).__webglTexture;t.bindTexture(Xe,Je),M(Xe),t.unbindTexture()}}}let de=[];function Re(L){if(L.samples>0){if(xe(L)===!1){let w=L.textures,ne=L.width,He=L.height,be=i.COLOR_BUFFER_BIT,Xe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=n.get(L),ye=w.length>1;if(ye)for(let Ye=0;Ye<w.length;Ye++)t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ye=0;Ye<w.length;Ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Ye]);let ct=n.get(w[Ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,ne,He,0,0,ne,He,be,i.NEAREST),c===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+Ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&de.push(Xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Ye=0;Ye<w.length;Ye++){t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,Je.__webglColorRenderbuffer[Ye]);let ct=n.get(w[Ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,ct,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ve(L){return Math.min(s.maxSamples,L.samples)}function xe(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function lt(L,w){let ne=L.colorSpace,He=L.format,be=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ne!==Jr&&ne!==$i&&(Gt.getTransfer(ne)===Kt?(He!==gi||be!==Un)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",ne)),w}function yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=J,this.getTextureUnits=ue,this.setTextureUnits=_e,this.setTexture2D=ce,this.setTexture2DArray=Ae,this.setTexture3D=Ce,this.setTextureCube=we,this.rebindTextures=rt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=xe,this.dispose=H}function NE(i,e){function t(n,s=$i){let r,a=Gt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Lh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===gi)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Ra||n===Aa||n===Ca||n===Pa)if(a===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Tl||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Al||n===Cl||n===Pl||n===Il||n===Ia||n===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Al)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Bl||n===Fl||n===Ol||n===Ul||n===Gl||n===kl||n===zl||n===Vl||n===Wl||n===Xl||n===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Zl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===Ha||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var BE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FE=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:BE,fragmentShader:FE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new su,f={},E=t.getContextAttributes(),_=null,M=null,T=[],b=[],y=new Fe,v=null,I=null,S=new Pn;S.viewport=new en;let U=new Pn;U.viewport=new en;let O=[S,U],B=new pl,q=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=T[ie];return ce===void 0&&(ce=new nr,T[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=T[ie];return ce===void 0&&(ce=new nr,T[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=T[ie];return ce===void 0&&(ce=new nr,T[ie]=ce),ce.getHandSpace()};function k(ie){let ce=b.indexOf(ie.inputSource);if(ce===-1)return;let Ae=T[ce];Ae!==void 0&&(Ae.update(ie.inputSource,ie.frame,l||a),Ae.dispatchEvent({type:ie.type,data:ie.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",G);for(let ie=0;ie<T.length;ie++){let ce=b[ie];ce!==null&&(b[ie]=null,T[ie].disconnect(ce))}q=null,H=null,g.reset();for(let ie in f)delete f[ie];if(e.setRenderTarget(_),p=null,u=null,d=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),I!==null){let ie=I.camera;ie.fov=I.fov,ie.zoom=I.zoom,ie.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",G),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ce=null,we=null;E.depth&&(we=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=E.stencil?Ii:_i,Ce=E.stencil?As:pi);let ke={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Zn(u.textureWidth,u.textureHeight,{format:gi,type:Un,depthTexture:new Yi(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Zn(p.framebufferWidth,p.framebufferHeight,{format:gi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(ie){for(let ce=0;ce<ie.removed.length;ce++){let Ae=ie.removed[ce],Ce=b.indexOf(Ae);Ce>=0&&(b[Ce]=null,T[Ce].disconnect(Ae))}for(let ce=0;ce<ie.added.length;ce++){let Ae=ie.added[ce],Ce=b.indexOf(Ae);if(Ce===-1){for(let ke=0;ke<T.length;ke++)if(ke>=b.length){b.push(Ae),Ce=ke;break}else if(b[ke]===null){b[ke]=Ae,Ce=ke;break}if(Ce===-1)break}let we=T[Ce];we&&we.connect(Ae)}}function Y(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ce=ie.near,Ae=ie.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),B.near=U.near=S.near=ce,B.far=U.far=S.far=Ae,(q!==B.near||H!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,H=B.far),B.layers.mask=ie.layers.mask|6,S.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let Ce=ie.parent,we=B.cameras;Y(B,Ce);for(let ke=0;ke<we.length;ke++)Y(we[ke],Ce);B.projectionMatrix.copy(S.projectionMatrix),B.projectionMatrixInverse.copy(S.projectionMatrixInverse),I===null&&ie.isPerspectiveCamera&&(I={camera:ie,fov:ie.fov,zoom:ie.zoom}),J(ie,B,Ce)};function J(ie,ce,Ae){Ae===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(Ae.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=zo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ie){c=ie,u!==null&&(u.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ie){return f[ie]};let ue=null;function _e(ie,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ce=!1;Ae.length!==B.cameras.length&&(B.cameras.length=0,Ce=!0);for(let tt=0;tt<Ae.length;tt++){let ut=Ae[tt],Oe=null;if(p!==null)Oe=p.getViewport(ut);else{let $=d.getViewSubImage(u,ut);Oe=$.viewport,tt===0&&(e.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(M))}let Z=O[tt];Z===void 0&&(Z=new Pn,Z.layers.enable(tt),Z.viewport=new en,O[tt]=Z),Z.matrix.fromArray(ut.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ut.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),tt===0&&(B.matrix.copy(Z.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ce===!0&&B.cameras.push(Z)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let tt=d.getDepthInformation(Ae[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let tt=0;tt<Ae.length;tt++){let ut=Ae[tt].camera;if(ut){let Oe=f[ut];Oe||(Oe=new aa,f[ut]=Oe);let Z=d.getCameraImage(ut);Oe.sourceTexture=Z}}}}for(let Ae=0;Ae<T.length;Ae++){let Ce=b[Ae],we=T[Ae];Ce!==null&&we!==void 0&&we.update(Ce,ce,l||a)}ue&&ue(ie,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let Ne=new Rf;Ne.setAnimationLoop(_e),this.setAnimationLoop=function(ie){ue=ie},this.dispose=function(){}}},OE=new kt,Ff=new wt;Ff.set(-1,0,0,0,1,0,0,0,1);function UE(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Xh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,_,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,E,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Dn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Dn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=e.get(f),_=E.envMap,M=E.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(OE.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ff),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,E,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let E=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function GE(i,e,t,n){let s={},r={};function a(E,_){let M=_.program;n.uniformBlockBinding(E,M,s[E.id])}function o(E,_){let M=s[E.id];M===void 0&&(m(E),M=c(E),s[E.id]=M,E.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(E,T);let b=e.render.frame;r[E.id]!==b&&(l(E),r[E.id]=b)}function c(E){let _=i.createBuffer(),M=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(E){let _=s[E.id],M=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let v=M[b];if(Array.isArray(v))for(let I=0,S=v.length;I<S;I++)h(v[I],b,I,T);else h(v,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,_,M,T){if(u(E,_,M,T)===!0){let b=E.__offset,y=E.value;if(Array.isArray(y)){let v=0;for(let I=0;I<y.length;I++){let S=y[I],U=x(S,!0);d(S,E.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function d(E,_,M){typeof E=="number"||typeof E=="boolean"?_[M]=E:E.isMatrix3?(_[M]=E.elements[0],_[M+1]=E.elements[1],_[M+2]=E.elements[2],_[M+3]=0,_[M+4]=E.elements[3],_[M+5]=E.elements[4],_[M+6]=E.elements[5],_[M+7]=0,_[M+8]=E.elements[6],_[M+9]=E.elements[7],_[M+10]=E.elements[8],_[M+11]=0):ArrayBuffer.isView(E)?_.set(E.subarray(0,_.length-M),M):E.toArray(_,M)}function u(E,_,M,T){let b=E.value,y=_+"_"+M;if(Array.isArray(b)){T[y]===void 0&&(T[y]=[]);let v=T[y],I=!1;for(let S=0;S<b.length;S++)p(b[S],v,S)===!0&&(I=!0);return I}return p(b,T,y)}function p(E,_,M){if(_[M]===void 0)return typeof E=="number"||typeof E=="boolean"?_[M]=E:ArrayBuffer.isView(E)?_[M]=E.slice():_[M]=E.clone(),!0;{let T=_[M];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return _[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function m(E){let _=E.uniforms,M=0,T=16;for(let y=0,v=_.length;y<v;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,U=I.length;S<U;S++){let O=I[S],B=Array.isArray(O.value)?O.value:[O.value],q=Array.isArray(_[y])||Array.isArray(O.value),H=M;for(let W=0,G=B.length;W<G;W++){let Y=B[W],J=x(Y,q),ue=M%T,_e=ue%J.boundary,Ne=ue+_e;M+=_e,Ne!==0&&T-Ne<J.storage&&(M+=T-Ne),W===0&&(H=M),M+=J.storage}let k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let b=M%T;return b>0&&(M+=T-b),E.__size=M,E.__cache={},this}function x(E,_){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",E),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(E){let _=E.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:f}}var kE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function zE(){return Hi===null&&(Hi=new na(kE,16,16,ds,mi),Hi.name="DFG_LUT",Hi.minFilter=Ln,Hi.magFilter=Ln,Hi.wrapS=Yn,Hi.wrapT=Yn,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var ac=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,g=new Set([bl,vl,Ml]),f=new Set([Un,pi,Mr,As,xl,yl]),E=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,y=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,U=!1,O=null,B=null,q=null,H=null;this._outputColorSpace=cn;let k=0,W=0,G=null,Y=-1,J=null,ue=new en,_e=new en,Ne=null,ie=new Ke(0),ce=0,Ae=t.width,Ce=t.height,we=1,ke=null,ht=null,tt=new en(0,0,Ae,Ce),ut=new en(0,0,Ae,Ce),Oe=!1,Z=new rs,$=new Yo,le=!1,he=!1,ee=new kt,pe=new z,Te=new en,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function xt(){return G===null?we:1}let P=n;function de(R,X){return t.getContext(R,X)}let Re,ve,xe,Rt,lt,yt,L,w,ne,He,be,Xe,Je,ye,Ee,Ye,ct,V,ge,Le,Ve,Qe,je;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Pt,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",et,!1),P===null){let X="webgl2";if(P=de(X,R),P===null)throw de(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(R){throw t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",et,!1),bt("WebGLRenderer: "+R.message),R}function Et(){Re=new jx(P),Re.init(),Ve=new NE(P,Re),ve=new zx(P,Re,e,Ve),xe=new LE(P,Re),ve.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),B=P.createFramebuffer(),q=P.createFramebuffer(),H=P.createFramebuffer(),Rt=new ny(P),lt=new EE,yt=new DE(P,Re,xe,lt,ve,Ve,Rt),L=new Qx(S),w=new tm(P),Qe=new Gx(P,w),ne=new ey(P,w,Rt,Qe),He=new sy(P,ne,w,Qe,Rt),V=new iy(P,ve,yt),Ee=new Vx(lt),be=new yE(S,L,Re,ve,Qe,Ee),Xe=new UE(S,lt),Je=new vE,ye=new RE(Re),ct=new Ux(S,L,xe,He,m,c),Ye=new HE(S,He,ve),je=new GE(P,Rt,ve,xe),ge=new kx(P,Re,Rt),Le=new ty(P,Re,Rt),Rt.programs=be.programs,S.capabilities=ve,S.extensions=Re,S.properties=lt,S.renderLists=Je,S.shadowMap=Ye,S.state=xe,S.info=Rt}x!==Un&&(I=new ay(x,t.width,t.height,o,s,r));let De=new ru(S,P);this.xr=De,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=Re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(R){R===void 0||R===we||(we=R,this.setSize(Ae,Ce,!1))},this.getSize=function(R){return R.set(Ae,Ce)},this.setSize=function(R,X,K=!0){if(De.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=R,Ce=X,t.width=Math.floor(R*we),t.height=Math.floor(X*we),K===!0&&(t.style.width=R+"px",t.style.height=X+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Ae*we,Ce*we).floor()},this.setDrawingBufferSize=function(R,X,K){Ae=R,Ce=X,we=K,t.width=Math.floor(R*K),t.height=Math.floor(X*K),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(x===Un){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ue)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,X,K,j){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,X,K,j),xe.viewport(ue.copy(tt).multiplyScalar(xt()).round())},this.getScissor=function(R){return R.copy(ut)},this.setScissor=function(R,X,K,j){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,X,K,j),xe.scissor(_e.copy(ut).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){xe.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){ke=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,K=!0){let j=0;if(R){let se=!1;if(G!==null){let qe=G.texture.format;se=g.has(qe)}if(se){let qe=G.texture.type,it=f.has(qe),Ue=ct.getClearColor(),Ze=ct.getClearAlpha(),pt=Ue.r,mt=Ue.g,Nt=Ue.b;it?(E[0]=pt,E[1]=mt,E[2]=Nt,E[3]=Ze,P.clearBufferuiv(P.COLOR,0,E)):(_[0]=pt,_[1]=mt,_[2]=Nt,_[3]=Ze,P.clearBufferiv(P.COLOR,0,_))}else j|=P.COLOR_BUFFER_BIT}X&&(j|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",et,!1),I!==null&&I.dispose(),ct.dispose(),Je.dispose(),ye.dispose(),yt.dispose(),lt.dispose(),L.dispose(),He.dispose(),ne.dispose(),Qe.dispose(),je.dispose(),be.dispose(),De.dispose(),De.removeEventListener("sessionstart",me),De.removeEventListener("sessionend",Ie),ot.stop()};function Pt(R){R.preventDefault(),zh("WebGLRenderer: Context Lost."),U=!0}function ft(){zh("WebGLRenderer: Context Restored."),U=!1;let R=Rt.autoReset,X=Ye.enabled,K=Ye.autoUpdate,j=Ye.needsUpdate,se=Ye.type;Et(),Rt.autoReset=R,Ye.enabled=X,Ye.autoUpdate=K,Ye.needsUpdate=j,Ye.type=se}function et(R){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ht(R){let X=R.target;X.removeEventListener("dispose",Ht),pn(X)}function pn(R){Bn(R),lt.remove(R)}function Bn(R){let X=lt.get(R).programs;X!==void 0&&(X.forEach(function(K){be.releaseProgram(K)}),(R.isShaderMaterial||R.isNodeMaterial)&&be.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,K,j,se,qe){X===null&&(X=$e);let it=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ue=ze(R,X,K,j,se);xe.setMaterial(j,it);let Ze=K.index,pt=1;if(j.wireframe===!0){if(Ze=ne.getWireframeAttribute(K),Ze===void 0)return;pt=2}let mt=K.drawRange,Nt=K.attributes.position,dt=mt.start*pt,Bt=(mt.start+mt.count)*pt;qe!==null&&(dt=Math.max(dt,qe.start*pt),Bt=Math.min(Bt,(qe.start+qe.count)*pt)),Ze!==null?(dt=Math.max(dt,0),Bt=Math.min(Bt,Ze.count)):Nt!=null&&(dt=Math.max(dt,0),Bt=Math.min(Bt,Nt.count));let on=Bt-dt;if(on<0||on===1/0)return;Qe.setup(se,j,Ue,K,Ze);let $t,Jt=ge;if(Ze!==null&&($t=w.get(Ze),Jt=Le,Jt.setIndex($t)),se.isMesh)j.wireframe===!0?(xe.setLineWidth(j.wireframeLinewidth*xt()),Jt.setMode(P.LINES)):Jt.setMode(P.TRIANGLES);else if(se.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),xe.setLineWidth(ln*xt()),se.isLineSegments?Jt.setMode(P.LINES):se.isLineLoop?Jt.setMode(P.LINE_LOOP):Jt.setMode(P.LINE_STRIP)}else se.isPoints?Jt.setMode(P.POINTS):se.isSprite&&Jt.setMode(P.TRIANGLES);if(se.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Jt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let ln=se._multiDrawStarts,at=se._multiDrawCounts,vn=se._multiDrawCount,qt=Ze?w.get(Ze).bytesPerElement:1,ps=lt.get(j).currentProgram.getUniforms();for(let Rn=0;Rn<vn;Rn++)ps.setValue(P,"_gl_DrawID",Rn),Jt.render(ln[Rn]/qt,at[Rn])}else if(se.isInstancedMesh)Jt.renderInstances(dt,on,se.count);else if(K.isInstancedBufferGeometry){let ln=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,at=Math.min(K.instanceCount,ln);Jt.renderInstances(dt,on,at)}else Jt.render(dt,on)};function N(R,X,K,j){O!==null&&R.isNodeMaterial&&O.setObject(j,R),le===!0&&Ee.setState(R,K,!1),R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,D(R,X,j),R.side=hs,R.needsUpdate=!0,D(R,X,j),R.side=Ft):D(R,X,j)}this.compile=function(R,X,K=null){K===null&&(K=R),O!==null&&O.renderStart(R,X,K),b=ye.get(K),b.init(X),v.push(b),K.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),R!==K&&R.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),he=this.localClippingEnabled,le=Ee.init(this.clippingPlanes,he),le===!0&&Ee.setGlobalState(this.clippingPlanes,X),O!==null&&Ye.render(b.state.shadowsArray,K,X);let j=new Set;return R.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let qe=se.material;if(qe)if(Array.isArray(qe))for(let it=0;it<qe.length;it++){let Ue=qe[it];N(Ue,K,X,se),j.add(Ue)}else N(qe,K,X,se),j.add(qe)}),b=v.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(R,X,K=null){let j=this.compile(R,X,K);return new Promise(se=>{function qe(){if(j.forEach(function(it){let Ze=lt.get(it).currentProgram;(Ze===void 0||Ze.isReady())&&j.delete(it)}),j.size===0){se(R);return}setTimeout(qe,10)}Re.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let C=null;function ae(R){C&&C(R)}function me(){ot.stop()}function Ie(){ot.start()}let ot=new Rf;ot.setAnimationLoop(ae),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(R){C=R,De.setAnimationLoop(R),R===null?ot.stop():ot.start()},De.addEventListener("sessionstart",me),De.addEventListener("sessionend",Ie),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(R,X);let K=De.enabled===!0&&De.isPresenting===!0,j=I!==null&&(G===null||K)&&I.begin(S,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(X),X=De.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,X,G),b=ye.get(R,v.length),b.init(X),b.state.textureUnits=yt.getTextureUnits(),v.push(b),ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?$.setFromArrayCamera(X):Z.setFromProjectionMatrix(ee,ei,X.reversedDepth),he=this.localClippingEnabled,le=Ee.init(this.clippingPlanes,he),T=Je.get(R,y.length),T.init(),y.push(T),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let it=S.xr.getDepthSensingMesh();it!==null&&oe(it,X,-1/0,S.sortObjects)}oe(R,X,0,S.sortObjects),T.finish(),O!==null&&O.updateLights(b.state.lightsArray),S.sortObjects===!0&&T.sort(ke,ht),rt=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,rt&&ct.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&Ee.beginShadows();let se=b.state.shadowsArray;if(Ye.render(se,R,X),le===!0&&Ee.endShadows(),(j&&I.hasRenderPass())===!1){let it=T.opaque,Ue=T.transmissive;if(b.setupLights(),X.isArrayCamera){let Ze=X.cameras;if(Ue.length>0)for(let pt=0,mt=Ze.length;pt<mt;pt++){let Nt=Ze[pt];Vt(it,Ue,R,Nt)}rt&&ct.render(R);for(let pt=0,mt=Ze.length;pt<mt;pt++){let Nt=Ze[pt];Lt(T,R,Nt,Nt.viewport)}}else Ue.length>0&&Vt(it,Ue,R,X),rt&&ct.render(R),Lt(T,R,X)}G!==null&&W===0&&(yt.updateMultisampleRenderTarget(G),yt.updateRenderTargetMipmap(G)),j&&I.end(S),R.isScene===!0&&R.onAfterRender(S,R,X),Qe.resetDefaultState(),Y=-1,J=null,v.pop(),v.length>0?(b=v[v.length-1],yt.setTextureUnits(b.state.textureUnits),le===!0&&Ee.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,O!==null&&O.renderEnd()};function oe(R,X,K,j){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let it=X.isArrayCamera?$:Z;if(!R.frustumCulled||R.intersectsFrustum(it)){j&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);let Ue=He.update(R),Ze=R.material;Ze.visible&&T.push(R,Ue,Ze,K,Te.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let it=X.isArrayCamera?$:Z;if(!R.frustumCulled||R.intersectsFrustum(it)){let Ue=He.update(R),Ze=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Te.copy(Ue.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(Ze)){let pt=Ue.groups;for(let mt=0,Nt=pt.length;mt<Nt;mt++){let dt=pt[mt],Bt=Ze[dt.materialIndex];Bt&&Bt.visible&&T.push(R,Ue,Bt,K,Te.z,dt,X)}}else Ze.visible&&T.push(R,Ue,Ze,K,Te.z,null,X)}}}let qe=R.children;for(let it=0,Ue=qe.length;it<Ue;it++)oe(qe[it],X,K,j)}function Lt(R,X,K,j){let{opaque:se,transmissive:qe,transparent:it}=R;b.setupLightsView(K),le===!0&&Ee.setGlobalState(S.clippingPlanes,K),j&&xe.viewport(ue.copy(j)),se.length>0&&Wt(se,X,K),qe.length>0&&Wt(qe,X,K),it.length>0&&Wt(it,X,K),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Vt(R,X,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let dt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Zn(1,1,{generateMipmaps:!0,type:dt?mi:Un,minFilter:Rs,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let qe=b.state.transmissionRenderTarget[j.id],it=j.viewport||ue;qe.setSize(it.z*S.transmissionResolutionScale,it.w*S.transmissionResolutionScale);let Ue=S.getRenderTarget(),Ze=S.getActiveCubeFace(),pt=S.getActiveMipmapLevel();S.setRenderTarget(qe),S.getClearColor(ie),ce=S.getClearAlpha(),ce<1&&S.setClearColor(16777215,.5),S.clear(),rt&&ct.render(K);let mt=S.toneMapping;S.toneMapping=Pi;let Nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),le===!0&&Ee.setGlobalState(S.clippingPlanes,j),Wt(R,K,j),yt.updateMultisampleRenderTarget(qe),yt.updateRenderTargetMipmap(qe),Re.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Bt=0,on=X.length;Bt<on;Bt++){let $t=X[Bt],{object:Jt,geometry:ln,material:at,group:vn}=$t;if(at.side===Ft&&Jt.layers.test(j.layers)){let qt=at.side;at.side=Dn,at.needsUpdate=!0,Qt(Jt,K,j,ln,at,vn),at.side=qt,at.needsUpdate=!0,dt=!0}}dt===!0&&(yt.updateMultisampleRenderTarget(qe),yt.updateRenderTargetMipmap(qe))}S.setRenderTarget(Ue,Ze,pt),S.setClearColor(ie,ce),Nt!==void 0&&(j.viewport=Nt),S.toneMapping=mt}function Wt(R,X,K){let j=X.isScene===!0?X.overrideMaterial:null;for(let se=0,qe=R.length;se<qe;se++){let it=R[se],{object:Ue,geometry:Ze,group:pt}=it,mt=it.material;mt.allowOverride===!0&&j!==null&&(mt=j),Ue.layers.test(K.layers)&&Qt(Ue,X,K,Ze,mt,pt)}}function Qt(R,X,K,j,se,qe){O!==null&&se.isNodeMaterial&&O.setObject(R,se),R.onBeforeRender(S,X,K,j,se,qe),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),se.onBeforeRender(S,X,K,j,R,qe),se.transparent===!0&&se.side===Ft&&se.forceSinglePass===!1?(se.side=Dn,se.needsUpdate=!0,S.renderBufferDirect(K,X,j,se,R,qe),se.side=hs,se.needsUpdate=!0,S.renderBufferDirect(K,X,j,se,R,qe),se.side=Ft):S.renderBufferDirect(K,X,j,se,R,qe),R.onAfterRender(S,X,K,j,se,qe)}function F(R){let X=0;for(let K of R)K.texture!==null&&X++;return X}function D(R,X,K){X.isScene!==!0&&(X=$e);let j=lt.get(R),se=b.state.lights,qe=b.state.shadowsArray,it=se.state.version,Ue=be.getParameters(R,se.state,qe,X,K,b.state.lightProbeGridArray),Ze=be.getProgramCacheKey(Ue),pt=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let mt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=L.get(R.envMap||j.environment,mt),j.envMapRotation=j.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,pt===void 0&&(R.addEventListener("dispose",Ht),pt=new Map,j.programs=pt,j.programVariants=new Map);let Nt=pt.get(Ze);if(Nt!==void 0){if(j.currentProgram===Nt&&j.lightsStateVersion===it)return Q(R,Ue),Nt}else Ue.uniforms=be.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,K,Ue),R.onBeforeCompile(Ue,S),Nt=be.acquireProgram(Ue,Ze),pt.set(Ze,Nt),j.uniforms=Ue.uniforms;let dt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(dt.clippingPlanes=Ee.uniform),Q(R,Ue),j.needsLights=_t(R),j.lightsStateVersion=it,j.needsLights&&(dt.ambientLightColor.value=se.state.ambient,dt.sunLights.value=se.state.sun,dt.sunLightShadows.value=se.state.sunShadow,dt.directionalLights.value=se.state.directional,dt.directionalLightShadows.value=se.state.directionalShadow,dt.spotLights.value=se.state.spot,dt.spotLightShadows.value=se.state.spotShadow,dt.rectAreaLights.value=se.state.rectArea,dt.ltc_1.value=se.state.rectAreaLTC1,dt.ltc_2.value=se.state.rectAreaLTC2,dt.pointLights.value=se.state.point,dt.pointLightShadows.value=se.state.pointShadow,dt.hemisphereLights.value=se.state.hemi,dt.sunShadowMatrix.value=se.state.sunShadowMatrix,dt.sunShadowCascade.value=se.state.sunShadowCascade,dt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,dt.spotLightMatrix.value=se.state.spotLightMatrix,dt.spotLightMap.value=se.state.spotLightMap,dt.pointShadowMatrix.value=se.state.pointShadowMatrix),j.numLightProbeGrids=F(b.state.lightProbeGridArray),j.currentProgram=Nt,j.uniformsList=null,Nt}function Pe(R,X,K,j,se){let qe=lt.get(R),it=qe.currentProgram.id+","+j+","+se,Ue=qe.programVariants.get(it);return Ue===void 0?(Ue=D(R,X,K),qe.programVariants.set(it,Ue)):(qe.currentProgram=Ue,qe.uniformsList=null,qe.outputColorSpace=j,qe.toneMapping=se),Ue}function re(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Q(R,X){let K=lt.get(R);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function ze(R,X,K,j,se){X.isScene!==!0&&(X=$e),yt.resetTextureUnits();let qe=X.fog,it=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Ue=G===null?S.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Gt.workingColorSpace,Ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,pt=L.get(j.envMap||it,Ze),mt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Nt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),dt=!!K.morphAttributes.position,Bt=!!K.morphAttributes.normal,on=!!K.morphAttributes.color,$t=Pi;j.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&($t=S.toneMapping);let Jt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ln=Jt!==void 0?Jt.length:0,at=lt.get(j),vn=b.state.lights;if(le===!0&&(he===!0||R!==J)){let sn=R===J&&j.id===Y;Ee.setState(j,R,sn)}let qt=!1,ps=!1;j.version===at.__version?at.needsLights&&at.lightsStateVersion!==vn.state.version||se.isBatchedMesh&&at.batching===!1||!se.isBatchedMesh&&at.batching===!0||se.isBatchedMesh&&at.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&at.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&at.instancing===!1||!se.isInstancedMesh&&at.instancing===!0||se.isSkinnedMesh&&at.skinning===!1||!se.isSkinnedMesh&&at.skinning===!0||se.isInstancedMesh&&at.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&at.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&at.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&at.instancingMorph===!1&&se.morphTexture!==null||at.envMap!==pt||j.fog===!0&&at.fog!==qe||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ee.numPlanes||at.numIntersection!==Ee.numIntersection)||at.vertexAlphas!==mt||at.vertexTangents!==Nt||at.morphTargets!==dt||at.morphNormals!==Bt||at.morphColors!==on||at.morphTargetsCount!==ln||at.numLightProbeGrids!==F(b.state.lightProbeGridArray)?qt=!0:(at.outputColorSpace!==Ue||at.toneMapping!==$t)&&(ps=!0):(qt=!0,at.__version=j.version);let Rn=at.currentProgram;(qt===!0||ps===!0)&&(Rn=ps===!0?Pe(j,X,se,Ue,$t):D(j,X,se),O&&j.isNodeMaterial&&O.onUpdateProgram(j,Rn,at));let Xa=!1,ji=!1,ms=!1,Xt=Rn.getUniforms(),Sn=at.uniforms;if(xe.useProgram(Rn.program)&&(Xa=!0,ji=!0,ms=!0),j.id!==Y&&(Y=j.id,ji=!0),Xa||J!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Xt.setValue(P,"projectionMatrix",R.projectionMatrix),Xt.setValue(P,"viewMatrix",R.matrixWorldInverse);let bn=Xt.map.cameraPosition;bn!==void 0&&bn.setValue(P,pe.setFromMatrixPosition(R.matrixWorld)),ve.logarithmicDepthBuffer&&Xt.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Xt.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,ji=!0,ms=!0)}if(at.needsLights&&(vn.state.sunShadowMap.length>0&&Xt.setValue(P,"sunShadowMap",vn.state.sunShadowMap,yt),vn.state.directionalShadowMap.length>0&&Xt.setValue(P,"directionalShadowMap",vn.state.directionalShadowMap,yt),vn.state.spotShadowMap.length>0&&Xt.setValue(P,"spotShadowMap",vn.state.spotShadowMap,yt),vn.state.pointShadowMap.length>0&&Xt.setValue(P,"pointShadowMap",vn.state.pointShadowMap,yt)),se.isSkinnedMesh){Xt.setOptional(P,se,"bindMatrix"),Xt.setOptional(P,se,"bindMatrixInverse");let sn=se.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Xt.setValue(P,"boneTexture",sn.boneTexture,yt))}se.isBatchedMesh&&(Xt.setOptional(P,se,"batchingTexture"),Xt.setValue(P,"batchingTexture",se._matricesTexture,yt),Xt.setOptional(P,se,"batchingIdTexture"),Xt.setValue(P,"batchingIdTexture",se._indirectTexture,yt),Xt.setOptional(P,se,"batchingColorTexture"),se._colorsTexture!==null&&Xt.setValue(P,"batchingColorTexture",se._colorsTexture,yt));let si=K.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&V.update(se,K,Rn),(ji||at.receiveShadow!==se.receiveShadow)&&(at.receiveShadow=se.receiveShadow,Xt.setValue(P,"receiveShadow",se.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(Sn.envMapIntensity.value=X.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=zE()),ji){if(Xt.setValue(P,"toneMappingExposure",S.toneMappingExposure),at.needsLights&&zt(Sn,ms),qe&&j.fog===!0&&Xe.refreshFogUniforms(Sn,qe),Xe.refreshMaterialUniforms(Sn,j,we,Ce,b.state.transmissionRenderTarget[R.id]),at.needsLights&&at.numLightProbeGrids>0){let sn=M,bn=0;for(let Ei of b.state.lightProbeGridArray)Ei.texture!==null&&(sn.textures[bn]=Ei.texture,sn.min[bn]=Ei.boundingBox.min,sn.max[bn]=Ei.boundingBox.max,sn.resolution[bn]=Ei.resolution,sn.intensity[bn]=Ei.intensity,bn++);for(let Ei in sn)sn[Ei].length=bn;Sn.probesSH.value=sn.textures,Sn.probesMin.value=sn.min,Sn.probesMax.value=sn.max,Sn.probesResolution.value=sn.resolution,Sn.probesIntensity.value=sn.intensity}br.upload(P,re(at),Sn,yt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(br.upload(P,re(at),Sn,yt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Xt.setValue(P,"center",se.center),Xt.setValue(P,"modelViewMatrix",se.modelViewMatrix),Xt.setValue(P,"normalMatrix",se.normalMatrix),Xt.setValue(P,"modelMatrix",se.matrixWorld),j.uniformsGroups!==void 0){let sn=j.uniformsGroups;for(let bn=0,Ei=sn.length;bn<Ei;bn++){let Mu=sn[bn];je.update(Mu,Rn),je.bind(Mu,Rn)}}return Rn}function zt(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function _t(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,X,K){let j=lt.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=X,lt.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let K=lt.get(R);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,K=0){G=R,k=X,W=K;let j=null,se=!1,qe=!1;if(R){let Ue=lt.get(R);if(Ue.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(P.FRAMEBUFFER,Ue.__webglFramebuffer),ue.copy(R.viewport),_e.copy(R.scissor),Ne=R.scissorTest,xe.viewport(ue),xe.scissor(_e),xe.setScissorTest(Ne),Y=-1;return}else if(Ue.__webglFramebuffer===void 0)yt.setupRenderTarget(R);else if(Ue.__hasExternalTextures)yt.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let mt=R.depthTexture;if(Ue.__boundDepthTexture!==mt){if(mt!==null&&lt.has(mt)&&(R.width!==mt.image.width||R.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(R)}}let Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(qe=!0);let pt=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(pt[X])?j=pt[X][K]:j=pt[X],se=!0):R.samples>0&&yt.useMultisampledRTT(R)===!1?j=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(pt)?j=pt[K]:j=pt,ue.copy(R.viewport),_e.copy(R.scissor),Ne=R.scissorTest}else ue.copy(tt).multiplyScalar(we).round(),_e.copy(ut).multiplyScalar(we).round(),Ne=Oe;if(K!==0&&(j=B),xe.bindFramebuffer(P.FRAMEBUFFER,j)&&xe.drawBuffers(R,j),xe.viewport(ue),xe.scissor(_e),xe.setScissorTest(Ne),se){let Ue=lt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,K)}else if(qe){let Ue=X;for(let Ze=0;Ze<R.textures.length;Ze++){let pt=lt.get(R.textures[Ze]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ze,pt.__webglTexture,K,Ue)}}else if(R!==null&&K!==0){let Ue=lt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ue.__webglTexture,K)}Y=-1};function At(R){let X=lt.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=ve.textureFormatReadable(R.format),X.__typeReadable=ve.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,K,j,se,qe,it,Ue=0){if(!(R&&R.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&it!==void 0&&(Ze=Ze[it]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze){let pt=xe.getBoundFramebuffer(P.READ_FRAMEBUFFER);xe.bindFramebuffer(P.READ_FRAMEBUFFER,Ze);try{let mt=R.textures[Ue],Nt=mt.format,dt=mt.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ue);let Bt=At(mt);if(Bt.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-j&&K>=0&&K<=R.height-se&&P.readPixels(X,K,j,se,Ve.convert(Nt),Ve.convert(dt),qe)}finally{xe.bindFramebuffer(P.READ_FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(R,X,K,j,se,qe,it,Ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&it!==void 0&&(Ze=Ze[it]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze)if(X>=0&&X<=R.width-j&&K>=0&&K<=R.height-se){let pt=xe.getBoundFramebuffer(P.READ_FRAMEBUFFER);xe.bindFramebuffer(P.READ_FRAMEBUFFER,Ze);let mt=R.textures[Ue],Nt=mt.format,dt=mt.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ue);let Bt=At(mt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,on),P.bufferData(P.PIXEL_PACK_BUFFER,qe.byteLength,P.STREAM_READ),P.readPixels(X,K,j,se,Ve.convert(Nt),Ve.convert(dt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(P.READ_FRAMEBUFFER,pt);let $t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $d(P,$t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,on),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,qe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(on),P.deleteSync($t),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,K=0){let j=Math.pow(2,-K),se=Math.floor(R.image.width*j),qe=Math.floor(R.image.height*j),it=X!==null?X.x:0,Ue=X!==null?X.y:0;yt.setTexture2D(R,0),xe.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,it,Ue,se,qe),xe.unbindTexture()},this.copyTextureToTexture=function(R,X,K=null,j=null,se=0,qe=0){let it,Ue,Ze,pt,mt,Nt,dt,Bt,on,$t=R.isCompressedTexture?R.mipmaps[qe]:R.image;if(K!==null)it=K.max.x-K.min.x,Ue=K.max.y-K.min.y,Ze=K.isBox3?K.max.z-K.min.z:1,pt=K.min.x,mt=K.min.y,Nt=K.isBox3?K.min.z:0;else{let Xt=Math.pow(2,-se);it=Math.floor(R.width*Xt),Ue=Math.floor(R.height*Xt),R.isDataArrayTexture?Ze=$t.depth:R.isData3DTexture?Ze=Math.floor($t.depth*Xt):Ze=1,pt=0,mt=0,Nt=0}j!==null?(dt=j.x,Bt=j.y,on=j.z):(dt=0,Bt=0,on=0);let Jt=Ve.convert(X.format),ln=Ve.convert(X.type),at;X.isData3DTexture?(yt.setTexture3D(X,0),at=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),at=P.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),at=P.TEXTURE_2D),xe.activeTexture(P.TEXTURE0),xe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),xe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xe.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);let vn=xe.getParameter(P.UNPACK_ROW_LENGTH),qt=xe.getParameter(P.UNPACK_IMAGE_HEIGHT),ps=xe.getParameter(P.UNPACK_SKIP_PIXELS),Rn=xe.getParameter(P.UNPACK_SKIP_ROWS),Xa=xe.getParameter(P.UNPACK_SKIP_IMAGES);xe.pixelStorei(P.UNPACK_ROW_LENGTH,$t.width),xe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$t.height),xe.pixelStorei(P.UNPACK_SKIP_PIXELS,pt),xe.pixelStorei(P.UNPACK_SKIP_ROWS,mt),xe.pixelStorei(P.UNPACK_SKIP_IMAGES,Nt);let ji=R.isDataArrayTexture||R.isData3DTexture,ms=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Xt=lt.get(R),Sn=lt.get(X),si=lt.get(Xt.__renderTarget),sn=lt.get(Sn.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,si.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let bn=0;bn<Ze;bn++)ji&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,se,Nt+bn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(X).__webglTexture,qe,on+bn)),P.blitFramebuffer(pt,mt,pt+it,mt+Ue,dt,Bt,dt+it,Bt+Ue,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(se!==0||R.isRenderTargetTexture||lt.has(R)){let Xt=lt.get(R),Sn=lt.get(X);xe.bindFramebuffer(P.READ_FRAMEBUFFER,q),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let si=0;si<Ze;si++)ji?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xt.__webglTexture,se,Nt+si):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xt.__webglTexture,se),ms?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,qe,on+si):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,qe),se!==0?P.blitFramebuffer(pt,mt,pt+it,mt+Ue,dt,Bt,dt+it,Bt+Ue,P.COLOR_BUFFER_BIT,P.NEAREST):ms?P.copyTexSubImage3D(at,qe,dt,Bt,on+si,pt,mt,it,Ue):P.copyTexSubImage2D(at,qe,dt,Bt,pt,mt,it,Ue);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ms?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(at,qe,dt,Bt,on,it,Ue,Ze,Jt,ln,$t.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(at,qe,dt,Bt,on,$t.width,$t.height,Ze,Jt,$t.data):P.texSubImage3D(at,qe,dt,Bt,on,it,Ue,Ze,Jt,ln,$t):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,qe,dt,Bt,it,Ue,Jt,ln,$t.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,qe,dt,Bt,$t.width,$t.height,Jt,$t.data):P.texSubImage2D(P.TEXTURE_2D,qe,dt,Bt,it,Ue,Jt,ln,$t);xe.pixelStorei(P.UNPACK_ROW_LENGTH,vn),xe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qt),xe.pixelStorei(P.UNPACK_SKIP_PIXELS,ps),xe.pixelStorei(P.UNPACK_SKIP_ROWS,Rn),xe.pixelStorei(P.UNPACK_SKIP_IMAGES,Xa),qe===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&P.generateMipmap(at),xe.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?yt.setTextureCube(R,0):R.isData3DTexture?yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?yt.setTexture2DArray(R,0):yt.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){k=0,W=0,G=null,xe.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};function ii(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new tn;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Of(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let m=Of(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Of(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new yn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var VE=new Float64Array(1),iT=new Int32Array(VE.buffer);var Yf=.05,Rr=i=>(i-420*.5)*Yf,Ar=i=>(i-2500*.5)*Yf,xi={x:197,y:2112},au=30,ou=1.45,qf=8,Is=[{name:"HADES",x:197,y:2300},{name:"POSEIDON",x:197,y:2185},{name:"HOT GATES",x:197,y:1690},{name:"APOLLO",x:197,y:1372},{name:"ARTEMIS",x:197,y:1190},{name:"HERCULES",x:197,y:872},{name:"TROY",x:197,y:700},{name:"ITHACA",x:262,y:652},{name:"OLYMPUS",x:150,y:196}],Ps={x:80,y:716},Ji={x:322,y:712},Ba={x:300,y:500},Fa={x:62,y:1198};function Cr(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new hi(s);return a.colorSpace=cn,n&&(a.wrapS=qn,a.wrapT=qn),a}function Zf(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}var Uf=new z,Gf=new On,kf=new $n,zf=new z,Vf=new kt;function Se(i,e,t,n,s=0,r=0,a=0,o=1,c=1,l=1){let h=i.index?i.toNonIndexed():i;return Uf.set(e,t,n),kf.set(s,r,a),Gf.setFromEuler(kf),zf.set(o,c,l),Vf.compose(Uf,Gf,zf),h.applyMatrix4(Vf),h}function Wf(i,e,t=9){return Cr(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let a=Zf(7);for(let o=0;o<160;o++)n.fillStyle=`rgba(60,35,15,${.05+a()*.12})`,n.fillRect(a()*s,a()*r,6+a()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let o=1;o<t;o++){let c=r/t*o;n.beginPath(),n.moveTo(0,c),n.lineTo(s,c+(a()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let o=1;o<t;o++)for(let c=0;c<4;c++)n.beginPath(),n.arc(12+c*34,r/t*o+r/t/2,1.6,0,Math.PI*2),n.fill()})}function Xf(){return Cr(128,128,(i,e,t)=>{i.fillStyle="#b9ad95",i.fillRect(0,0,e,t);let n=Zf(11),s=6,r=t/s;for(let a=0;a<s;a++){let o=a%2*16;for(let c=-1;c<5;c++){let l=c*32+o,h=.82+n()*.3;i.fillStyle=`rgb(${Math.floor(185*h)},${Math.floor(173*h)},${Math.floor(149*h)})`,i.fillRect(l+1.5,a*r+1.5,29,r-3)}}})}function WE(){return Cr(128,128,(i,e,t)=>{i.fillStyle="#f3ecdc",i.fillRect(0,0,e,t),i.fillStyle="#a8202a";for(let n=0;n<4;n++)i.fillRect(0,10+n*32,e,13);i.strokeStyle="rgba(90,70,40,0.35)",i.lineWidth=1;for(let n=0;n<8;n++)i.beginPath(),i.moveTo(n*16,0),i.lineTo(n*16,t),i.stroke()},!1)}function XE(){return Cr(64,64,(i,e,t)=>{i.fillStyle="#1f7a45",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=s*8+n%2*4,a=n*8;i.fillStyle=(s+n)%3===0?"#123d24":"#2f9a58",i.beginPath(),i.arc(r+4,a+4,3.4,0,Math.PI),i.fill()}})}function YE(){return Cr(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function qE(){return Cr(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}var cc=class{scene;mats={};glowTex;foamTex;horseRoot=new Ge;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new Ge;shipBob=new Ge;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=YE(),this.foamTex=qE();let t=Wf("#8a5a2e","rgba(45,25,10,0.7)"),n=Wf("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new te({map:t,color:16777215,roughness:.78}),woodDark:new te({map:n,roughness:.82}),woodLight:new te({map:t,color:14268810,roughness:.72}),stone:new te({map:Xf(),roughness:.9}),stoneDark:new te({map:Xf(),color:10129534,roughness:.92}),marble:new te({color:15657178,roughness:.42}),bronze:new te({color:12158268,roughness:.32,metalness:.9}),gold:new te({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new te({color:13209962,roughness:.7}),skinDark:new te({color:11565650,roughness:.7}),crimson:new te({color:10688027,roughness:.8,side:Ft}),darkCloak:new te({color:2301994,roughness:.85,side:Ft}),black:new te({color:1315350,roughness:.6}),iron:new te({color:7170662,roughness:.45,metalness:.7}),lion:new te({color:14065738,roughness:.85}),lionDark:new te({color:10119718,roughness:.9}),olive:new te({color:8018482,roughness:.8}),leaf:new te({color:6257978,roughness:.9,flatShading:!0}),cypress:new te({color:3101235,roughness:.9,flatShading:!0}),terra:new te({color:11883823,roughness:.8}),rock:new te({color:11049080,roughness:.95,flatShading:!0}),sea:new te({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new te({map:WE(),roughness:.9,side:Ft}),hydra:new te({map:XE(),color:16777215,roughness:.55}),hydraBelly:new te({color:1711386,roughness:.6}),hydraEye:new te({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new te({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,s,r,a){let o=new A(e,t);return o.position.set(n,s,r),a.add(o),o}merged(e,t,n){let s=ii(e,!1),r=new A(s,t);return n.add(r),r}warrior(e,t){let n=this.mats,s=new Ge,r=[];r.push(Se(new fe(.035,.03,.34,5),-.06,.17,0)),r.push(Se(new fe(.035,.03,.34,5),.06,.17,0)),r.push(Se(new fe(.1,.085,.3,7),0,.5,0)),r.push(Se(new Me(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(Se(new fe(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,s);let a=[];a.push(Se(new fe(.1,.13,.12,7),0,.33,0)),a.push(Se(new Yt(.24,.55),0,.42,-.1,.1,0,0)),this.merged(a,t.cloak,s);let o=[];o.push(Se(new Me(.07,7,5),0,.76,.005)),this.merged(o,n.skin,s);let c=[];c.push(Se(new Me(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),c.push(Se(new fe(.08,.076,.1,8,1,!0),0,.745,.004)),c.push(Se(new Be(.018,.07,.02),0,.745,.075)),this.merged(c,t.armor,s);let l=[];l.push(Se(new Be(.03,.09,.2),0,.9,-.01)),l.push(Se(new Be(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(l,t.crest,s),t.crest2&&this.merged([Se(new Be(.034,.025,.2),0,.95,-.01)],t.crest2,s);let h=new Ge;return h.position.set(.13,.63,0),this.merged([Se(new fe(.028,.026,.26,5),0,-.12,0),Se(new Me(.032,6,4),0,-.26,0)],n.skin,h),s.add(h),s.scale.setScalar(t.scale??1),e.add(s),{g:s,arm:h}}shield(e,t,n,s,r,a){let o=this.mesh(new fe(n,n,.025,14),t,s,r,a,e);o.rotation.x=Math.PI/2;let c=this.mesh(new Me(n*.22,6,4),this.mats.gold,s,r,a+.02,e);return c.scale.z=.6,o}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(Rr(Ps.x),0,Ar(Ps.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],s=[];n.push(Se(new Be(1.9,.1,.78),-.05,.3,0));for(let[d,u]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){s.push(Se(new fe(.2,.2,.06,12),d,.2,u,Math.PI/2,0,0)),s.push(Se(new fe(.045,.045,.09,6),d,.2,u,Math.PI/2,0,0));for(let p=0;p<3;p++)s.push(Se(new Be(.36,.025,.065),d,.2,u,0,0,p*Math.PI/3))}s.push(Se(new fe(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(Se(new fe(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(Se(new Me(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(Se(new Me(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[d,u]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(Se(new Be(.13,.62,.12),d,.64,u)),s.push(Se(new Be(.16,.06,.15),d,.37,u));n.push(Se(new Be(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(Se(new Be(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(Se(new Be(.2,.22,.24),1.2,1.8,0)),n.push(Se(new Tt(.05,.18,4),.8,2.06,.08)),n.push(Se(new Tt(.05,.18,4),.8,2.06,-.08)),s.push(Se(new Be(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(s,e.woodDark,t);let r=[];for(let d=0;d<6;d++)r.push(Se(new Be(.07,.16,.1),.5+d*.065,1.32+d*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let a=[];a.push(Se(new Me(.03,6,4),1.02,1.9,.135)),a.push(Se(new Me(.03,6,4),1.02,1.9,-.135)),a.push(Se(new vt(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),a.push(Se(new vt(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(a,e.bronze,t);let o=new Ge;o.position.set(-.1,.74,.12);for(let d=0;d<3;d++){let u=this.warrior(o,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});u.g.position.set(-.26+d*.26,0,0),this.merged([Se(new fe(.012,.012,1,4),.1,.45,.06,.25,0,0),Se(new Tt(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,u.g)}let c=this.mesh(new Be(.86,.5,.04),e.black,-.1,1,.2,t);t.add(o),o.visible=!1,this.horseSoldiers=o;let l=new Ge;l.position.set(-.1,1.24,.285);let h=this.mesh(new Be(.86,.46,.035),e.woodLight,0,-.23,0,l);this.mesh(new Be(.8,.03,.04),e.iron,0,-.23,.005,l),t.add(l),this.horseDoor=l}buildTroyDuel(){let e=this.mats,t=new Ge;t.name="v12-troy",t.position.set(Rr(Ji.x),0,Ar(Ji.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],s=.42;n.push(Se(new Be(.34,1.05,4.6),s,.52,0));for(let u=0;u<9;u++){let p=-2.1+u*.52;Math.abs(p)<.3||n.push(Se(new Be(.36,.22,.26),s,1.15,p))}n.push(Se(new Be(.5,1.55,.5),s-.02,.78,-.62)),n.push(Se(new Be(.5,1.55,.5),s-.02,.78,.62));for(let u of[-.62,.62])for(let p of[-.16,.16])n.push(Se(new Be(.52,.18,.14),s-.02,1.64,u+p));this.merged(n,e.stone,t),this.mesh(new Be(.06,.95,.7),e.black,s-.18,.47,0,t);let r=[];r.push(Se(new Be(.05,.72,.3),s-.2,.36,-.17)),r.push(Se(new Be(.05,.72,.3),s-.2,.36,.17)),this.merged(r,e.woodDark,t);let a=[];for(let u of[.2,.52])a.push(Se(new Be(.055,.04,.66),s-.2,u,0));this.merged(a,e.bronze,t);let o=this.mesh(new vt(.35,.06,5,10,Math.PI),e.stoneDark,s-.19,.72,0,t);o.rotation.y=Math.PI/2;let c=this.mesh(new wn(1.25,16),e.stoneDark,-.55,.012,0,t);c.rotation.x=-Math.PI/2,c.scale.set(.8,1.2,1);let l=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});l.g.position.set(-.5,0,-.62),l.g.rotation.y=0,this.shield(l.g,e.gold,.24,-.17,.5,.12),this.merged([Se(new fe(.014,.014,1.5,4),0,-.1,0,.35,0,0),Se(new Tt(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,l.arm),this.achilles=l.g,this.achArm=l.arm;let h=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});h.g.position.set(-.5,0,.62),h.g.rotation.y=Math.PI,this.shield(h.g,e.bronze,.24,-.17,.5,.12);let d=[];d.push(Se(new Be(.035,.5,.012),0,-.5,.02,0,0,0)),d.push(Se(new Be(.035,.22,.012),.03,-.82,.02,0,0,-.45)),d.push(Se(new Be(.12,.025,.03),0,-.27,.02)),this.merged(d,e.iron,h.arm),this.hector=h.g,this.hecArm=h.arm;for(let u=0;u<7;u++){let p=new gt({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:Dt}),m=new A(new Yt(.16,.16),p);m.position.set(-.5,.75,0),m.visible=!1,t.add(m),this.duelSparks.push(m),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new Ge;t.name="v12-ithaca",t.position.set(Rr(Ba.x),0,Ar(Ba.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new wn(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let s=[];s.push(Se(new fe(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),s.push(Se(new Jn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),s.push(Se(new Jn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),s.push(Se(new fe(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(s,e.rock,t);let r=0,a=-.12,o=[];o.push(Se(new Be(.86,.08,.6),r,.57,a)),o.push(Se(new Be(.76,.06,.52),r,.64,a));for(let g=0;g<4;g++)o.push(Se(new fe(.04,.045,.5,7),r-.3+g*.2,.92,a+.2));for(let g=0;g<4;g++)o.push(Se(new fe(.04,.045,.5,7),r-.3+g*.2,.92,a-.2));o.push(Se(new Be(.84,.08,.58),r,1.21,a)),o.push(Se(new Be(.5,.46,.36),r,.9,a-.02)),this.merged(o,e.marble,t);let c=[];c.push(Se(new fe(0,.5,.26,4,1),r,1.38,a,0,Math.PI/4,0,1.25,1,.9)),this.merged(c,e.terra,t),this.mesh(new Be(.12,.26,.02),e.woodDark,r,.8,a+.17,t);let l=[],h=[],d=[],u=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[g,f]of u)l.push(Se(new fe(.025,.035,.26,5),g,.62,f)),h.push(Se(new Ts(.15,0),g,.82,f,0,0,0,1.1,.8,1));for(let[g,f]of[[.46,-.4],[.3,.55]])d.push(Se(new Tt(.09,.62,6),g,.8,f));this.merged(l,e.olive,t),this.merged(h,e.leaf,t),this.merged(d,e.cypress,t);let p=-.12,m=.52;this.merged([Se(new fe(.05,.08,.36,6),p,.66,m),Se(new fe(.13,.07,.1,8),p,.88,m)],e.bronze,t),this.beaconMat=new te({color:16757051,emissive:16742928,emissiveIntensity:2.4});let x=this.mesh(new Tt(.09,.28,6),this.beaconMat,p,1.05,m,t);this.beaconGlowMat=new gt({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:Dt}),this.mesh(new Yt(.7,.7),this.beaconGlowMat,p,1.06,m+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(Rr(xi.x),0,Ar(xi.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let s=[];s.push(Se(new Me(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),s.push(Se(new Be(1.7,.16,.62),0,.3,0)),s.push(Se(new Be(.12,.7,.1),-1.12,.55,0,0,0,.55)),s.push(Se(new Be(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(s,e.wood,n);let r=[];r.push(Se(new Be(1.62,.03,.56),0,.39,0)),r.push(Se(new Be(1.9,.04,.05),-.02,.4,.34)),r.push(Se(new Be(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let a=[];a.push(Se(new Tt(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),a.push(Se(new Me(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(a,e.bronze,n),this.mesh(new Me(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new Me(.025,5,4),e.black,1.02,.33,.315,n),this.merged([Se(new fe(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([Se(new fe(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new Yt(1.15,.95,6,1),e.sail,0,1.22,.03,n);let c=new Ge;c.position.set(0,.4,-.1),n.add(c);let l=this.warrior(c,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});l.g.rotation.y=Math.PI,this.merged([Se(new vt(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),Se(new vt(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,c);let h=ii([Se(new fe(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),Se(new Be(.07,.012,.18),0,0,.66)],!1);for(let d of[1,-1])for(let u=0;u<4;u++){let p=new Ge;p.position.set(-.6+u*.38,.38,d*.33);let m=new A(h,e.woodLight);m.rotation.y=d>0?0:Math.PI,m.rotation.x=d>0?.55:-.55,p.add(m),n.add(p),this.oars.push(p)}for(let d=0;d<3;d++){let u=new gt({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new A(new Yt(.5+d*.2,.5+d*.2),u);p.rotation.x=-Math.PI/2,p.position.set(-1.35-d*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(u)}this.deckGlowMat=new gt({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:Dt}),this.deckGlow=this.mesh(new Yt(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new Ge;t.name="v12-hercules",t.position.set(Rr(Fa.x),0,Ar(Fa.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new wn(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let s=new Ge;s.position.set(-.05,0,-.55),s.scale.setScalar(1.15),t.add(s);let r=[];r.push(Se(new fe(.055,.045,.42,6),-.08,.21,0)),r.push(Se(new fe(.055,.045,.42,6),.08,.21,.02)),r.push(Se(new fe(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(Se(new Me(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(Se(new Me(.06,6,4),-.17,.78,0)),r.push(Se(new Me(.06,6,4),.17,.78,0)),r.push(Se(new fe(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,s),this.merged([Se(new fe(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,s),this.merged([Se(new Me(.085,7,5),0,.92,.01),Se(new Me(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,s);let a=[];a.push(Se(new Me(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),a.push(Se(new Me(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),a.push(Se(new Me(.025,5,4),-.07,1.06,.02)),a.push(Se(new Me(.025,5,4),.07,1.06,.02)),this.merged(a,e.lion,s);let o=[];for(let u=0;u<9;u++){let p=u/9*Math.PI*2;o.push(Se(new Tt(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}o.push(Se(new Yt(.34,.62),0,.5,-.13,.08,0,0)),o.push(Se(new Me(.05,5,4),-.1,.2,-.15)),this.merged(o,e.lionDark,s),this.merged([Se(new fe(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),Se(new fe(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,s);let c=new Ge;c.position.set(.19,.78,0),this.merged([Se(new fe(.045,.038,.32,6),0,-.15,0),Se(new Me(.045,6,4),0,-.32,0)],e.skinDark,c);let l=[];l.push(Se(new fe(.03,.045,.4,6),0,-.5,.02)),l.push(Se(new fe(.085,.05,.42,7),0,-.88,.02));for(let u=0;u<4;u++)l.push(Se(new Me(.025,4,3),Math.cos(u*1.7)*.08,-.8-u*.06,Math.sin(u*1.7)*.08+.02));this.merged(l,e.olive,c),c.rotation.x=-2.2,s.add(c),this.hercArm=c;let h=new Ge;h.position.set(.08,0,.75),t.add(h);let d=[];d.push(Se(new vt(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),d.push(Se(new vt(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),d.push(Se(new Me(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(d,e.hydra,h);for(let u=0;u<5;u++){let p=new Ge,m=-.9+u/4*1.8;p.position.set(Math.sin(m)*.16,.42,-Math.cos(m)*.12),p.rotation.y=m;let x=[];x.push(Se(new fe(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),x.push(Se(new Me(.05,6,4),0,.6,-.14)),p.add(new A(ii(x,!1),e.hydra));let g=new Ge;g.position.set(0,.62,-.16);let f=[];f.push(Se(new Me(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),f.push(Se(new Tt(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),g.add(new A(ii(f,!1),e.hydra));let E=new Ge;E.position.set(0,-.03,-.02),E.add(new A(Se(new Tt(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),g.add(E);let _=[];_.push(Se(new Me(.018,5,4),-.045,.035,-.04)),_.push(Se(new Me(.018,5,4),.045,.035,-.04)),g.add(new A(ii(_,!1),e.hydraEye)),p.add(g),h.add(p),this.hydraNecks.push(p),this.hydraJaws.push(E)}}update(e,t){let n=e.time,s=1e9,r=1e9;for(let a=0;a<e.balls.length;a++){let o=e.balls[a];if(!(o.dead||o.shooter)){s=o.x,r=o.y;break}}{let a=s-Ps.x,o=r-Ps.y,c=a*a+o*o<12100,l=n%7/7,h=l>.55&&l<.85?1:0,d=c?1:h;this.horseDoorOpen+=(d-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let a=s-Ji.x,o=r-Ji.y,c=a*a+o*o<14400,h=n*(c?1.7:1)*1.6,d=Math.sin(h),u=Math.max(0,Math.sin(h*2+.6));if(this.achilles.position.z=-.62+Math.max(0,d)*.22,this.hector.position.z=.62-Math.max(0,-d)*.22,this.achilles.rotation.x=Math.max(0,d)*.18,this.hector.rotation.x=Math.max(0,-d)*.18,this.achArm.rotation.x=-1.9+u*1.5,this.hecArm.rotation.x=-.6-u*1.2,this.achilles.rotation.z=Math.sin(h*2)*.05,this.hector.rotation.z=-Math.sin(h*2)*.05,u>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=u,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let m=0;m<this.duelSparks.length;m++){let x=this.duelSparks[m];if(p>=1){x.visible=!1;continue}let g=m/this.duelSparks.length*Math.PI*2;x.visible=!0,x.position.set(-.5+Math.cos(g)*p*.35,.78+Math.sin(g)*p*.3-p*p*.1,Math.sin(g*1.3)*p*.12),this.duelSparkMat[m].opacity=(1-p)*(c?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let a=e.odyssey,o=a?a.x:xi.x+Math.sin(n*.5)*26,c=a?a.y:xi.y+Math.cos(n*.37)*10,l=a?a.heading:Math.cos(n*.5)>=0?0:Math.PI,h=a?a.phase:0,d=a?a.rowRate:1,u=a?a.carry:!1;this.ship.position.x=Rr(o),this.ship.position.z=Ar(c);let p=Math.cos(l),m=Math.sin(l);this.ship.rotation.y=-l,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*d;for(let g=0;g<this.oars.length;g++){let f=this.oars[g];f.rotation.z=Math.sin(this.rowPhase+g*.15)*.28,f.rotation.y=Math.cos(this.rowPhase+g*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let x=h===1?1:h===2?.6:.25;for(let g=0;g<this.wake.length;g++)this.wakeMat[g].opacity=x*(.7-g*.18)*(.85+Math.sin(n*6+g)*.15),this.wake[g].rotation.y=-l;this.deckGlowMat.opacity=u?.75+Math.sin(n*10)*.2:0}{let a=Math.sin(n*2.4);this.hercArm.rotation.x=-2+a*.9,this.hercArm.rotation.z=-.3+Math.max(0,-a)*.3;for(let o=0;o<this.hydraNecks.length;o++){let c=this.hydraNecks[o],l=n*1.9+o*1.25;c.rotation.x=-.35+Math.sin(l)*.28-Math.max(0,a)*.12,c.rotation.z=Math.sin(l*.7+o)*.22,this.hydraJaws[o].rotation.x=.15+Math.max(0,Math.sin(l*1.6))*.5}}}};var lu=.05,$f=i=>(i-420*.5)*lu,Jf=i=>(i-2500*.5)*lu,Oa=[{x:197,y:130},{x:150,y:196},{x:250,y:205},{x:197,y:318},{x:120,y:330},{x:276,y:330},{x:197,y:560},{x:80,y:690},{x:250,y:690},{x:197,y:760},{x:197,y:1060},{x:90,y:1215},{x:197,y:1218},{x:312,y:1060},{x:197,y:1360},{x:197,y:1560},{x:150,y:1700},{x:246,y:1700},{x:197,y:1800},{x:90,y:1880},{x:304,y:1880},{x:140,y:2060},{x:256,y:2090},{x:197,y:2112},{x:197,y:2200},{x:150,y:2240},{x:246,y:2240}];function Kf(){return{x:197,y:2112,heading:-Math.PI/2,tx:197,ty:1560,wpIdx:15,speed:40,cruise:70,curve:Math.random()*6.28,curveAmp:.5,retargetT:2,lastWp:23}}function ZE(i,e){for(let t of kn)if(Math.hypot(i-t.px,e-t.py)<t.len+14)return!1;return!0}function hc(i,e){let t=-1;for(let n=0;n<12;n++){let s=Math.floor(Math.random()*Oa.length);if(s===i.wpIdx||s===i.lastWp)continue;let r=Oa[s];if(!(Math.hypot(r.x-i.x,r.y-i.y)<260)&&!(e!==void 0&&Math.abs(r.y-e)<120)){t=s;break}}t<0&&(t=(i.wpIdx+7+Math.floor(Math.random()*9))%Oa.length),i.lastWp=i.wpIdx,i.wpIdx=t,i.tx=Oa[t].x+(Math.random()-.5)*36,i.ty=Oa[t].y+(Math.random()-.5)*50,i.tx=Math.max(70,Math.min(324,i.tx)),i.cruise=48+Math.random()*62,i.curveAmp=.25+Math.random()*.75,i.retargetT=3.5+Math.random()*4}function Qf(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function jf(i,e,t){i.retargetT-=e,(Math.hypot(i.tx-i.x,i.ty-i.y)<34||i.retargetT<=0)&&hc(i);let s=Math.atan2(i.ty-i.y,i.tx-i.x);i.curve+=e*(.9+.5*Math.sin(t*.23)),s+=Math.sin(i.curve)*i.curveAmp*.55,i.x<82&&(s=Ua(s,0,(82-i.x)/60)),i.x>312&&(s=Ua(s,Math.PI,(i.x-312)/60)),i.y<70&&(s=Ua(s,Math.PI/2,(70-i.y)/50)),i.y>2270&&(s=Ua(s,-Math.PI/2,(i.y-2270)/50));for(let c of kn){let l=i.x-c.px,h=i.y-c.py,d=Math.hypot(l,h);d<c.len+24&&(s=Ua(s,Math.atan2(h,l),Math.min(1,(c.len+24-d)/22)*.9))}let r=1.9,a=Qf(s,i.heading);i.heading+=Math.max(-r*e,Math.min(r*e,a)),i.stuckT=(i.stuckT??0)+e,i.stuckT>2.5&&(Math.hypot(i.x-(i.sx??i.x),i.y-(i.sy??i.y))<25&&hc(i),i.stuckT=0,i.sx=i.x,i.sy=i.y);let o=i.cruise*(1-.45*Math.min(1,Math.abs(a)/1.6))*(.88+.12*Math.sin(t*1.7));if(i.speed+=(o-i.speed)*Math.min(1,e*1.6),i.x+=Math.cos(i.heading)*i.speed*e,i.y+=Math.sin(i.heading)*i.speed*e,i.x=Math.max(62,Math.min(332,i.x)),i.y=Math.max(50,Math.min(2280,i.y)),!ZE(i.x,i.y)){for(let c of kn){let l=i.x-c.px,h=i.y-c.py,d=Math.hypot(l,h)||1;d<c.len+14&&(i.x=c.px+l/d*(c.len+15),i.y=c.py+h/d*(c.len+15))}i.x=Math.max(62,Math.min(332,i.x)),i.y=Math.max(50,Math.min(2280,i.y))}}function Ua(i,e,t){return t=Math.max(0,Math.min(1,t)),i+Qf(e,i)*t}var Pr=[{id:"charybdis",name:"CHARYBDIS WHIRLPOOL",x:197,y:2140,r:112,pull:760,swirl:900,color:2087167,color2:679167},{id:"siren",name:"SIREN SONG REEF",x:84,y:1232,r:128,pull:330,swirl:120,color:16765802,color2:6288127},{id:"styx",name:"STYX UNDERTOW",x:150,y:2262,r:110,pull:520,swirl:260,color:2086576,color2:3811962},{id:"labyrinth",name:"LABYRINTH PULL",x:En.x,y:En.y,r:92,pull:300,swirl:160,color:14725184,color2:16747050},{id:"storm",name:"ZEUS STORM VORTEX",x:196,y:262,r:120,pull:420,swirl:640,color:10475775,color2:14202111}],Ir=class{states=Pr.map((e,t)=>({holdT:0,coolT:0,spinDir:t%2?-1:1,pulse:Math.random()*6,snagCd:0,trapped:!1}));stormPhase=0;events=[];stats={pulls:0,holds:0,releases:0,maxHold:0};stormPos(e){let t=Pr[4];return{x:t.x+Math.sin(e*.55)*62,y:t.y+Math.cos(e*.37)*34}}step(e,t,n,s,r){if(!(e.dead||e.shooter||e.pegasusCarry||e.odysseyCarry||e.rampId!==null))for(let a=0;a<Pr.length;a++){let o=Pr[a],c=this.states[a];if(c.coolT>0||s){c.trapped&&(c.trapped=!1,c.holdT=0);continue}let l=o.x,h=o.y;if(o.id==="storm"){let b=this.stormPos(n);l=b.x,h=b.y}if(o.id==="labyrinth"&&!r)continue;let d=l-e.x,u=h-e.y,p=Math.hypot(d,u);if(p>o.r){c.trapped&&o.id!=="charybdis"&&(c.trapped=!1);continue}let m=p>1e-4?d/p:0,x=p>1e-4?u/p:1,g=1-p/o.r;if(this.stats.pulls++,o.id==="charybdis"){if(c.holdT>0){c.holdT-=t,this.stats.maxHold=Math.max(this.stats.maxHold,1.15-c.holdT);let b=70;if(e.vx+=m*(p-14)*6*t-x*c.spinDir*b*6*t*.2,e.vy+=x*(p-14)*6*t+m*c.spinDir*b*6*t*.2,e.vx*=Math.pow(.2,t),e.vy*=Math.pow(.2,t),e.vx+=-x*c.spinDir*260*t,e.vy+=m*c.spinDir*260*t,c.holdT<=0){let y=Math.random()*Math.PI*2,v=520+Math.random()*220;e.vx=Math.cos(y)*v,e.vy=Math.sin(y)*v,c.trapped=!1,c.coolT=2.6,this.stats.releases++,this.events.push({id:o.id,kind:"release",x:e.x,y:e.y})}continue}if(p<20){c.holdT=.85+Math.random()*.3,c.trapped=!0,this.stats.holds++,this.events.push({id:o.id,kind:"snag",x:e.x,y:e.y});continue}}let f=1;o.id==="siren"&&(f=.45+.55*Math.max(0,Math.sin(n*2.2)));let E=o.id==="charybdis"?.35+.65*g:Math.sin(Math.min(1,g*1.25)*Math.PI*.5)*(.35+.65*Math.min(1,p/26)),_=o.pull*E*f,M=o.swirl*g*f;if(o.id==="styx"&&(e.vy+=260*g*t),e.vx*m+e.vy*x>620&&(_=0),e.vx+=(m*_-x*c.spinDir*M)*t,e.vy+=(x*_+m*c.spinDir*M)*t,o.id==="siren"&&p<34&&c.snagCd<=0&&(c.snagCd=5,this.events.push({id:o.id,kind:"snag",x:e.x,y:e.y})),o.id!=="charybdis"&&p<16&&!c.trapped&&(c.trapped=!0),o.id!=="charybdis"&&p<22){if(c.holdT+=t,c.holdT>.9){let b=Math.atan2(-x,-m)+(Math.random()-.5)*1.6;e.vx=Math.cos(b)*480,e.vy=Math.sin(b)*480+(o.id==="styx"?120:0),c.holdT=0,c.coolT=2.2,c.trapped=!1,this.stats.releases++,this.events.push({id:o.id,kind:"release",x:e.x,y:e.y})}}else o.id!=="charybdis"&&p>=22&&(c.holdT=Math.max(0,c.holdT-t*.5))}}tick(e){for(let t of this.states)t.coolT>0&&(t.coolT=Math.max(0,t.coolT-e)),t.snagCd>0&&(t.snagCd=Math.max(0,t.snagCd-e))}};function $E(i,e,t){let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");s.clearRect(0,0,256,256);let r=s.createRadialGradient(128,128,6,128,128,124);r.addColorStop(0,"rgba(0,0,0,0.92)"),r.addColorStop(.55,t),r.addColorStop(.9,t.replace(/[\d.]+\)$/,"0.25)")),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.beginPath(),s.arc(128,128,124,0,Math.PI*2),s.fill();for(let o=0;o<4;o++){s.beginPath();for(let l=0;l<=70;l++){let h=l/70,d=o*(Math.PI/2)+h*Math.PI*2.6,u=10+h*104,p=128+Math.cos(d)*u,m=128+Math.sin(d)*u;l===0?s.moveTo(p,m):s.lineTo(p,m)}let c=s.createRadialGradient(128,128,4,128,128,120);c.addColorStop(0,"#ffffff"),c.addColorStop(.25,i),c.addColorStop(1,e),s.strokeStyle=c,s.lineWidth=13,s.lineCap="round",s.globalAlpha=.95,s.stroke()}let a=new hi(n);return a.colorSpace=cn,a}var uc=class{visuals=[];field;constructor(e,t){this.field=t,Pr.forEach((n,s)=>{let r=new Ge;r.position.set($f(n.x),0,Jf(n.y));let a=new Ge;r.add(a);let o=n.r*lu,c=[],l=[],h=[],d=T=>"#"+T.toString(16).padStart(6,"0"),u={charybdis:"rgba(2,20,60,0.72)",siren:"rgba(40,26,4,0.62)",styx:"rgba(4,30,28,0.74)",labyrinth:"rgba(40,20,2,0.66)",storm:"rgba(16,10,50,0.66)"},p=$E(d(n.color),d(n.color2),u[n.id]),m=new gt({map:p,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),x=new A(new Yt(o*1.9,o*1.9),m);x.rotation.x=-Math.PI/2,x.position.y=.035,a.add(x),c.push(m),l.push(x);let g=n.id==="siren"?3:2;for(let T=0;T<g;T++){let b=new gt({color:T%2?n.color2:n.color,transparent:!0,opacity:.6,blending:Dt,depthWrite:!1,toneMapped:!1}),y=new A(new fi(o*(.55+T*.22),o*(.6+T*.22),40),b);y.rotation.x=-Math.PI/2,y.position.y=.04+T*.004,r.add(y),h.push(y),c.push(b)}let f=new gt({color:n.id==="siren"?3811848:132620,transparent:!0,opacity:.85,depthWrite:!1}),E=new A(new wn(o*.2,24),f);E.rotation.x=-Math.PI/2,E.position.y=.03,r.add(E);let _=new gt({color:n.color,transparent:!0,opacity:.7,blending:Dt,depthWrite:!1,toneMapped:!1}),M=new A(new fi(o*.2,o*.3,28),_);M.rotation.x=-Math.PI/2,M.position.y=.045,r.add(M),c.push(_),r.traverse(T=>{T.renderOrder=6}),e.add(r),this.visuals.push({group:r,spin:a,arms:l,rings:h,mats:c,core:M,coreMat:_})})}update(e,t,n){Pr.forEach((s,r)=>{let a=this.visuals[r],o=this.field.states[r],c=o.spinDir,l=o.coolT>0||s.id==="labyrinth"&&!n;if(s.id==="storm"){let d=this.field.stormPos(e);a.group.position.set($f(d.x),0,Jf(d.y))}let h=o.holdT>0&&s.id==="charybdis"?2.2:1;a.spin.rotation.y+=t*c*(s.id==="siren"?.9:2)*h,a.rings.forEach((d,u)=>{if(d.rotation.z+=t*c*(u%2?-1.3:1.6),s.id==="siren"){let p=(e*.55+u/a.rings.length)%1;d.scale.setScalar(.55+p*.75),d.material.opacity=l?.12:.75*(1-p)}else d.material.opacity=l?.15:.45+.25*Math.sin(e*3+u)}),a.arms[0].material.opacity=l?.18:.7+.2*Math.sin(e*4+r),a.coreMat.opacity=l?.2:.55+.35*Math.sin(e*6+r),a.group.scale.setScalar(1+(o.holdT>0?.08*Math.sin(e*14):0))})}};var np=.05,Di=i=>(i-420*.5)*np,Ni=i=>(i-2500*.5)*np;function Ki(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new hi(s);return a.colorSpace=cn,n&&(a.wrapS=qn,a.wrapT=qn),a}function Hs(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function ep(){return Ki(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Hs(7);for(let r=0;r<70;r++){let a=s()*e,o=s()*t,c=30+s()*90,l=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+l.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(a,o),i.lineTo(a+(s()-.5)*4,o+c),i.stroke(),o+c>t&&(i.beginPath(),i.moveTo(a,o-t),i.lineTo(a,o+c-t),i.stroke())}for(let r=0;r<26;r++){let a=s()*e,o=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(a,o,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function tp(i,e,t){return Ki(128,128,(n,s,r)=>{let a=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);a.addColorStop(0,i),a.addColorStop(.6,e),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,s,r);let o=Hs(11);n.lineWidth=1.4;for(let c=0;c<22;c++){let l=o()*s,h=o()*r,d=4+o()*14;n.strokeStyle="rgba(225,255,250,"+(.18+o()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(l,h,d,d*.45,o()*3,0,Math.PI*1.3),n.stroke()}},!1)}function JE(){return Ki(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Hs(23);for(let r=0;r<40;r++){let a=s()*e,o=s()*t,c=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+c+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let l=14+s()*40;i.beginPath(),i.moveTo(a,o),i.quadraticCurveTo(a+l/2,o+(s()-.5)*6,a+l,o),i.stroke(),a+l>e&&(i.beginPath(),i.moveTo(a-e,o),i.lineTo(a+l-e,o),i.stroke())}})}function KE(){return Ki(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function QE(i){return Ki(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function jE(){return Ki(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=Hs(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,a=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,a);for(let o=0;o<6;o++)r+=(n()-.5)*30,a+=8+n()*16,i.lineTo(r,a);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function eM(){return Ki(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Hs(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let a=s()<.15?2:1;i.fillRect(s()*e,s()*t,a,a)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let a=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,a):i.lineTo(r,a)}i.stroke()})}function tM(){return Ki(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=Hs(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var dc=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=KE(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,a){let o=new A(e,t);return o.position.set(n,s,r),a.add(o),o}addMist(e,t,n,s,r,a,o,c,l=.2){for(let h=0;h<s;h++){let d=new gt({map:this.foamTex,color:o,transparent:!0,opacity:c,depthWrite:!1,blending:Dt}),u=new A(new Yt(1,1),d);u.position.set(e,t,n),this.scene.add(u),this.mist.push({mesh:u,mat:d,base:new z(e+(h-(s-1)/2)*r*.45,t,n),phase:h/s,rise:a,size:r,drift:l})}}buildPoseidonFountain(){let e=new Ge,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(Di(t),0,Ni(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new te({color:15328212,roughness:.42,metalness:.03}),r=new te({color:13222576,roughness:.6,metalness:.03}),a=new te({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),o=new te({color:4147017,roughness:.95,flatShading:!0}),c=new te({color:12159548,roughness:.32,metalness:.9}),l=new te({color:15122261,roughness:.25,metalness:.95}),h=new te({color:14674404,roughness:.4,metalness:.03}),d=-1.55,u=new A(new Be(1.9,3.6,.7),a);u.position.set(.05,1.8,d),e.add(u);let p=Hs(17);for(let Oe=0;Oe<9;Oe++){let Z=new A(new Jn(.28+p()*.22,0),Oe%2?o:a);Z.position.set(-.8+p()*1.7,.3+p()*3.1,d+.3+p()*.12),Z.rotation.set(p()*3,p()*3,p()*3),e.add(Z)}let m=new A(new Be(2.05,.22,.85),r);m.position.set(.05,3.62,d),e.add(m);let x=ep();x.repeat.set(1,1.6);let g=new gt({map:x,transparent:!0,opacity:.9,depthWrite:!1}),f=new A(new Yt(.95,2.75),g);f.position.set(.05,2.05,d+.37),e.add(f);let E=ep();E.repeat.set(.6,1.4);for(let Oe of[-.62,.72]){let Z=new A(new Yt(.26,2.2),new gt({map:E,transparent:!0,opacity:.72,depthWrite:!1}));Z.position.set(Oe,1.8,d+.38),e.add(Z)}this.anim.push(Oe=>{x.offset.y=Oe*.85%1,E.offset.y=Oe*.7%1});let _=tp("#d8fffa","#3fd6d0","#0f7f96"),M=new te({map:_,emissive:2086607,emissiveMap:_,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),T=new A(new wn(1,28),M);T.rotation.x=-Math.PI/2,T.scale.set(1,.62,1),T.position.set(.05,.035,d+.95),e.add(T);let b=new A(new vt(.98,.07,6,28),o);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(T.position),e.add(b),this.anim.push(Oe=>{_.offset.x=Math.sin(Oe*.6)*.04,_.offset.y=Oe*.08%1,M.emissiveIntensity=.5+Math.sin(Oe*2.3)*.12+this.splash*.8}),this.addMist(Di(t)+.05,.25,Ni(n)+d+.55,4,.55,.55,14679295,.55,.25),this.addMist(Di(t)+.05,.2,Ni(n)+d+.9,3,.7,.9,12580095,.28,.3);let y=0,v=.55,I=new A(new fe(.92,.8,.3,24),s);I.position.set(y,.15,v),e.add(I);let S=new A(new vt(.9,.06,8,28),r);S.rotation.x=Math.PI/2,S.position.set(y,.3,v),e.add(S);let U=tp("#e6fffb","#49d8e6","#1689b5"),O=new te({map:U,emissive:2279648,emissiveMap:U,emissiveIntensity:.6,roughness:.1,metalness:.1}),B=new A(new wn(.84,24),O);B.rotation.x=-Math.PI/2,B.position.set(y,.305,v),e.add(B),this.anim.push(Oe=>{U.rotation=Oe*.25,O.emissiveIntensity=.55+Math.sin(Oe*3.1)*.12+this.splash*.9}),this.fountainGlow=O;let q=new A(new fe(.2,.28,.75,12),s);q.position.set(y,.66,v),e.add(q);let H=new A(new fe(.56,.34,.2,22),s);H.position.set(y,1.1,v),e.add(H);let k=new A(new vt(.55,.045,8,24),r);k.rotation.x=Math.PI/2,k.position.set(y,1.2,v),e.add(k);let W=new A(new wn(.5,22),O);W.rotation.x=-Math.PI/2,W.position.set(y,1.205,v),e.add(W);let G=new A(new fe(.2,.24,.22,12),r);G.position.set(y,1.3,v),e.add(G);let Y=new gt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:Dt});for(let Oe=0;Oe<4;Oe++){let Z=Oe/4*Math.PI*2+Math.PI/4,$=y+Math.cos(Z)*.5,le=v+Math.sin(Z)*.5,he=y+Math.cos(Z)*.78,ee=v+Math.sin(Z)*.78,pe=new qi(new z($,1.18,le),new z(($+he)/2+Math.cos(Z)*.12,1.05,(le+ee)/2+Math.sin(Z)*.12),new z(he,.33,ee)),Te=new A(new ti(pe,10,.028,5,!1),Y);e.add(Te)}this.anim.push(Oe=>{Y.opacity=.6+Math.sin(Oe*7)*.12+this.splash*.25});for(let Oe=0;Oe<3;Oe++){let Z=Math.PI*.5+(Oe-1)*.95,$=y+Math.cos(Z)*.9,le=v+Math.sin(Z)*.9,he=new A(new Me(.1,8,6),c);he.scale.set(1,.85,1.25),he.position.set($,.4,le),e.add(he);let ee=new A(new Tt(.06,.14,6),c);ee.position.set($+Math.cos(Z)*.1,.37,le+Math.sin(Z)*.1),ee.rotation.z=-Math.cos(Z)*Math.PI/2,ee.rotation.x=Math.sin(Z)*Math.PI/2,e.add(ee);let pe=new qi(new z($+Math.cos(Z)*.15,.37,le+Math.sin(Z)*.15),new z($+Math.cos(Z)*.34,.42,le+Math.sin(Z)*.34),new z($+Math.cos(Z)*.42,.02,le+Math.sin(Z)*.42));e.add(new A(new ti(pe,8,.022,5,!1),Y))}let J=new Ge;J.position.set(y,1.41,v),J.rotation.y=.35,e.add(J);for(let Oe of[-1,1]){let Z=new A(new dn(.065,.34,3,8),h);Z.position.set(Oe*.075,.24,Oe*.02),J.add(Z)}let ue=new A(new fe(.13,.2,.42,10),h);ue.position.y=.5,J.add(ue);let _e=new A(new fe(.16,.13,.36,10),h);_e.position.y=.86,J.add(_e);let Ne=new A(new vt(.15,.045,6,14,Math.PI*1.2),r);Ne.position.set(0,.98,0),Ne.rotation.set(Math.PI/2.3,0,.6),J.add(Ne);let ie=new A(new vt(.135,.02,6,14),l);ie.rotation.x=Math.PI/2,ie.position.y=.7,J.add(ie);let ce=new A(new dn(.045,.3,3,6),h);ce.position.set(.2,1,.02),ce.rotation.z=-.35,J.add(ce);let Ae=new A(new dn(.045,.28,3,6),h);Ae.position.set(-.2,.86,.04),Ae.rotation.z=.5,J.add(Ae);let Ce=new A(new Me(.105,10,8),h);Ce.position.y=1.15,J.add(Ce);let we=new A(new Tt(.085,.24,8),r);we.position.set(0,1.02,.06),we.rotation.x=Math.PI,J.add(we);let ke=new A(new Me(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);ke.position.y=1.17,J.add(ke);let ht=new A(new fe(.1,.1,.05,10),l);ht.position.y=1.26,J.add(ht);for(let Oe=0;Oe<5;Oe++){let Z=Oe/5*Math.PI*2,$=new A(new Tt(.018,.07,4),l);$.position.set(Math.cos(Z)*.09,1.31,Math.sin(Z)*.09),J.add($)}let tt=new A(new fe(.018,.018,1.75,6),c);tt.position.set(.28,.95,.05),J.add(tt);let ut=new A(new Be(.22,.025,.025),l);ut.position.set(.28,1.72,.05),J.add(ut);for(let Oe of[-.1,0,.1]){let Z=new A(new fe(.012,.012,Oe===0?.26:.2,5),l);Z.position.set(.28+Oe,1.72+(Oe===0?.13:.1),.05),J.add(Z);let $=new A(new Tt(.022,.07,5),l);$.position.set(.28+Oe,1.72+(Oe===0?.29:.23),.05),J.add($)}J.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new Ge;e.position.set(Di(118),0,Ni(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=JE(),this.styxTex.repeat.set(1.5,1);let t=new te({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new A(new Yt(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new gt({color:9071871,transparent:!0,opacity:.35,blending:Dt,depthWrite:!1});for(let B of[-1,1]){let q=new A(new Yt(3.3,.06),s);q.rotation.x=-Math.PI/2,q.position.set(0,.03,B*.53),e.add(q)}this.anim.push(B=>{this.styxTex.offset.x=-(B*.06)%1,t.emissiveIntensity=.7+Math.sin(B*1.7)*.15}),this.addMist(Di(74),.12,Ni(2464),4,.6,.7,10485728,.22,.35);let r=new Ge;e.add(r),this.charonBoat=r;let a=new te({map:tM(),color:9074016,roughness:.85,metalness:.02}),o=new te({color:2365971,roughness:.9}),c=new te({color:3816e3,roughness:.5,metalness:.8}),l=new A(new Me(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);l.scale.set(2.3,.62,.78),l.position.y=.3,r.add(l);let h=new A(new Me(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);h.scale.set(2.2,.5,.66),h.position.y=.33,r.add(h);let d=new A(new vt(.5,.035,6,28),o);d.rotation.x=Math.PI/2,d.scale.set(2.3,.78,1),d.position.y=.3,r.add(d);let u=new A(new vt(.28,.035,6,12,Math.PI*.7),a);u.position.set(1.02,.3,0),u.rotation.z=-Math.PI*.25,r.add(u);let p=new A(new fe(.03,.04,.35,6),a);p.position.set(-1.08,.42,0),r.add(p);let m=QE("150,255,170"),x=new A(new Yt(.7,.7),new gt({map:m,transparent:!0,depthWrite:!1,blending:Dt}));x.position.set(1.2,.62,0),r.add(x),this.lanternMat=new te({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let g=new A(new fe(.055,.07,.13,6),this.lanternMat);g.position.set(1.2,.5,0),r.add(g);let f=new A(new Tt(.075,.06,6),c);f.position.set(1.2,.59,0),r.add(f);let E=new A(new fe(.008,.008,.12,4),c);E.position.set(1.2,.67,0),r.add(E);let _=new te({color:1841186,roughness:.9}),M=new te({color:14209728,roughness:.6}),T=new Ge;T.position.set(-.78,.3,0),r.add(T);let b=new A(new fe(.1,.2,.62,8),_);b.position.y=.31,T.add(b);let y=new A(new Me(.13,10,8,0,Math.PI*2,0,Math.PI*.7),_);y.position.y=.7,T.add(y);let v=new A(new Me(.075,8,6),M);v.position.set(.05,.66,0),T.add(v);let I=new gt({color:10354623});for(let B of[-1,1]){let q=new A(new Me(.016,5,4),I);q.position.set(.11,.68,B*.03),T.add(q)}let S=new A(new fe(.016,.02,1.7,6),a);S.position.set(.12,.55,.16),S.rotation.z=.28,S.rotation.x=-.12,T.add(S);let U=new gt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:Dt}),O=new gt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:Dt});for(let B=0;B<4;B++){let q=new Ge,H=-.42+B*.3;q.position.set(H,.26,B%2?.1:-.1);let k=new A(new Tt(.12,.36,8),U);k.position.y=.18,q.add(k);let W=new A(new Me(.07,8,6),O);W.position.y=.38,q.add(W),r.add(q),this.souls.push(q)}this.anim.push(B=>{let q=Math.sin(B*.35);r.position.x=q*.75,r.position.y=.04+Math.sin(B*1.6)*.025,r.rotation.z=Math.cos(B*1.6)*.035,r.rotation.x=Math.sin(B*1.1)*.05,r.rotation.y=Math.cos(B*.35)*.08,x.quaternion.copy(this.camera.quaternion),x.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(B*9)*.25+Math.sin(B*23)*.12;for(let H=0;H<this.souls.length;H++){let k=this.souls[H];k.position.y=.26+Math.sin(B*2.2+H*1.3)*.035,k.rotation.z=Math.sin(B*1.4+H)*.08}T.rotation.z=Math.sin(B*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new te({color:5919050,roughness:.95,flatShading:!0}),t=new te({color:14998731,roughness:.45}),n=new te({color:11039802,roughness:.38,metalness:.85}),s=new te({color:14726734,roughness:.28,metalness:.95}),r=(a,o,c)=>{let l=new A(new Jn(c,0),o);l.scale.set(1,.55,.8),l.position.y=.25,a.add(l)};{let a=new Ge;a.position.set(Di(58),0,Ni(1110)),a.rotation.y=.9,a.scale.setScalar(1.15),this.scene.add(a),r(a,e,.75);let o=new Ge;o.position.y=.45,a.add(o);let c=new A(new dn(.11,.45,3,8),n);c.rotation.x=Math.PI/2,c.position.set(-.16,.12,-.12),o.add(c);let l=new A(new dn(.12,.36,3,8),n);l.position.set(.17,.3,.2),l.rotation.x=-.2,o.add(l);let h=new A(new dn(.1,.34,3,8),n);h.position.set(.17,.25,.42),o.add(h);let d=new A(new fe(.24,.27,.26,10),t);d.position.y=.62,o.add(d);let u=new A(new fe(.34,.24,.7,10),n);u.position.set(0,1.08,.02),u.rotation.x=.18,o.add(u);let p=new A(new Me(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),o.add(p);for(let y of[-1,1]){let v=new A(new dn(.1,.42,3,8),n);v.position.set(y*.4,1.5,.02),v.rotation.z=y*.35,o.add(v);let I=new A(new dn(.085,.4,3,8),n);I.position.set(y*.36,1.95,.1),I.rotation.x=-.25,o.add(I)}let m=new A(new Me(.17,10,8),n);m.position.set(0,1.62,.12),m.rotation.x=-.35,o.add(m);let x=new A(new Tt(.11,.26,7),t);x.position.set(0,1.46,.24),x.rotation.x=Math.PI,o.add(x);let g=new A(new Me(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);g.position.set(0,1.65,.1),o.add(g);let f=new Ge;f.position.set(0,2.55,.08),o.add(f),this.atlasGlobe=f;let E=eM(),_=new A(new Me(.52,20,14),new te({map:E,emissive:7314687,emissiveMap:E,emissiveIntensity:.9,roughness:.3}));f.add(_);let M=new gt({color:16767352,transparent:!0,opacity:.85,blending:Dt,depthWrite:!1}),T=new A(new vt(.72,.018,6,40),M);T.rotation.x=Math.PI/2.4,f.add(T);let b=new A(new vt(.64,.012,6,40),new gt({color:10475775,transparent:!0,opacity:.7,blending:Dt,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,f.add(b),this.anim.push(y=>{_.rotation.y=y*.35,T.rotation.z=y*.5,b.rotation.z=-y*.4,o.position.y=.45+Math.sin(y*1.1)*.02})}{let a=new Ge;a.position.set(Di(322),0,Ni(2196)),a.scale.setScalar(1.45),a.rotation.y=-1,this.scene.add(a),this.kronos=a;let o=new te({color:2038306,roughness:.35,metalness:.3}),c=new te({color:5914404,roughness:.45,metalness:.8});r(a,new te({color:2893356,roughness:.95,flatShading:!0}),.8);let l=new Ge;l.position.y=.45,a.add(l);for(let b of[-1,1]){let y=new A(new dn(.13,.75,3,8),c);y.position.set(b*.17,.5,0),l.add(y)}let h=new A(new fe(.28,.42,.9,10),o);h.position.y=.75,l.add(h);let d=new A(new fe(.36,.27,.75,10),c);d.position.y=1.45,l.add(d);let u=new A(new Me(.34,10,8),c);u.scale.set(1.25,.6,.8),u.position.y=1.75,l.add(u);let p=new A(new Me(.18,10,8),c);p.position.set(0,2.05,.03),l.add(p);let m=new A(new Tt(.13,.38,7),o);m.position.set(0,1.84,.14),m.rotation.x=Math.PI,l.add(m);let x=new A(new fe(.17,.18,.1,8),s);x.position.y=2.22,l.add(x);for(let b=0;b<6;b++){let y=b/6*Math.PI*2,v=new A(new Tt(.035,.16,4),s);v.position.set(Math.cos(y)*.16,2.33,Math.sin(y)*.16),l.add(v)}let g=new A(new dn(.1,.6,3,8),c);g.position.set(.46,1.45,.12),g.rotation.x=-.5,l.add(g);let f=new A(new dn(.1,.6,3,8),c);f.position.set(-.44,1.4,.1),f.rotation.x=-.35,l.add(f);let E=new A(new fe(.035,.04,3,6),new te({color:3811868,roughness:.8}));E.position.set(.5,1.55,.38),E.rotation.z=-.08,l.add(E);let _=new qi(new z(.5,3,.38),new z(-.2,3.35,.38),new z(-.95,2.75,.38)),M=new A(new ti(_,14,.055,5,!1),new te({color:13225170,roughness:.22,metalness:.95}));M.scale.z=.35,l.add(M);let T=new gt({color:16734778});for(let b of[-1,1]){let y=new A(new Me(.025,5,4),T);y.position.set(b*.06,2.07,.19),l.add(y)}this.anim.push(b=>{l.rotation.z=Math.sin(b*.8)*.025,l.scale.y=1+Math.sin(b*1.3)*.012,E.rotation.x=Math.sin(b*.8)*.03})}{let a=new Ge;a.position.set(Di(320),0,Ni(880)),a.scale.setScalar(1.45),a.rotation.y=-1.1,this.scene.add(a),this.hyperion=a;let o=jE();this.lavaMat=new te({map:o,color:11575448,emissive:16734740,emissiveMap:o,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let c=this.lavaMat;r(a,c,.85);let l=new Ge;l.position.y=.4,a.add(l);for(let m of[-1,1]){let x=new A(new fe(.16,.2,.9,7),c);x.position.set(m*.2,.45,0),l.add(x)}let h=new A(new fe(.42,.3,.95,7),c);h.position.y=1.35,l.add(h);for(let m of[-1,1]){let x=new A(new fe(.12,.15,.95,6),c);x.position.set(m*.55,1.35,.05),x.rotation.z=m*.55,l.add(x);let g=new A(new Jn(.16,0),c);g.position.set(m*.8,.95,.1),l.add(g)}let d=new A(new Jn(.22,0),c);d.position.y=2.05,l.add(d);let u=new gt({color:16757306});for(let m=0;m<7;m++){let x=-Math.PI*.1+m/6*Math.PI*1.2,g=new A(new Tt(.035,.28,4),u);g.position.set(Math.cos(x)*.26,2.1+Math.sin(x)*.26,-.02),g.rotation.z=x-Math.PI/2,l.add(g)}let p=new gt({color:16769162});for(let m of[-1,1]){let x=new A(new Me(.03,5,4),p);x.position.set(m*.07,2.07,.2),l.add(x)}this.anim.push(m=>{l.position.y=.4+Math.sin(m*.7)*.05,l.rotation.x=Math.sin(m*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(m*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new mn;spartanPart=new kt;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new te({color:12158268,roughness:.34,metalness:.9}),t=new te({color:10688027,roughness:.8,side:Ft}),n=new te({color:9071173,roughness:.55,metalness:.35}),s=Ki(64,64,(f,E,_)=>{f.fillStyle="#b9853c",f.fillRect(0,0,E,_);let M=f.createRadialGradient(E/2,_/2,2,E/2,_/2,E/2);M.addColorStop(0,"#e2b25a"),M.addColorStop(1,"#8a5e24"),f.fillStyle=M,f.beginPath(),f.arc(E/2,_/2,E/2-2,0,Math.PI*2),f.fill(),f.strokeStyle="#7a1418",f.lineWidth=6,f.lineCap="round",f.beginPath(),f.moveTo(E*.5,_*.22),f.lineTo(E*.28,_*.78),f.stroke(),f.beginPath(),f.moveTo(E*.5,_*.22),f.lineTo(E*.72,_*.78),f.stroke()},!1);this.spartanShieldMat=new te({map:s,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(f,E,_,M,T=0,b=0,y=0)=>{let v=f.index?f.toNonIndexed():f,I=new kt().compose(new z(E,_,M),new On().setFromEuler(new $n(T,b,y)),new z(1,1,1));return v.applyMatrix4(I),v},a=ii([r(new fe(.045,.04,.36,5),-.06,.18,0),r(new fe(.045,.04,.36,5),.06,.18,0),r(new fe(.13,.1,.32,6),0,.62,0),r(new Me(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new fe(.084,.078,.1,7,1,!0),0,.8,0)],!1),o=ii([r(new fe(.1,.14,.16,6),0,.4,0),r(new Yt(.26,.62),0,.46,-.12,.08,0,0),r(new Be(.04,.07,.22),0,.98,-.01),r(new vt(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),c=ii([r(new fe(.21,.21,.03,10),0,0,0)],!1),l=ii([r(new fe(.012,.012,1.25,4),0,.35,0),r(new Tt(.028,.12,4),0,1.03,0)],!1),h=[a,o,c,l],d=[e,t,this.spartanShieldMat,n],u=["bronze","crimson","shield","spear"];for(let f=0;f<4;f++){let E=new lr(h[f],d[f],300);E.name="spartan300-"+u[f],E.frustumCulled=!0,E.castShadow=!1,E.receiveShadow=!1,E.instanceMatrix.setUsage(ec),this.scene.add(E),this.spartanMeshes.push(E)}for(let f=0;f<4;f++)this.spartanLocal.push([]);for(let f of[-1,1])for(let E=0;E<4;E++){let _=new mn;E===2&&(_.position.set(0,.55,.2),_.rotation.set(Math.PI/2,0,0)),E===3&&(_.position.set(f<0?.14:-.14,.55,.02),_.rotation.set(-.12,0,f<0?-.42:.42)),_.updateMatrix(),this.spartanLocal[E].push(_.matrix.clone())}let p=5,m=30,x=1500,g=1904;for(let f of[-1,1])for(let E=0;E<p;E++)for(let _=0;_<m;_++){let M=f<0?27+E*11:367-E*11,T=x+(_+E%2*.5)*((g-x)/m);this.spartanRoot.push({x:M,y:T,side:f,rank:E,phase:_*.37+E*.9+(f>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let f of this.spartanMeshes)f.computeBoundingSphere(),f.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(f=>({name:f.name,count:f.count})),left:this.spartanRoot.filter(f=>f.side<0).length,right:this.spartanRoot.filter(f=>f.side>0).length}}arrowMesh;arrows=[];arrowDummy=new mn;arrowDir=new z;arrowUp=new z(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new mn;spearObj=new mn;buildArrows(){let t=new fe(.045,.045,1.15,5).toNonIndexed(),n=new Tt(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let s=new Yt(.16,.28).toNonIndexed();s.translate(0,-.46,0);let r=s.clone();r.rotateY(Math.PI/2);let a=ii([t,n,s,r],!1),o=a.getAttribute("position"),c=new Float32Array(o.count*3),l=new Ke(3810838),h=new Ke(16761434),d=new Ke(12852772),u=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let x=0;x<o.count;x++){let g=x<u?l:x<u+p?h:d;c[x*3]=g.r,c[x*3+1]=g.g,c[x*3+2]=g.b}a.setAttribute("color",new yn(c,3));let m=new te({vertexColors:!0,roughness:.6,side:Ft,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new lr(a,m,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(ec),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let x=0;x<32;x++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(x,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let s=this.arrows[n];if(s.active)continue;let r=t%2===0,a=t*37%11/10-.5,o=e-40+a*150+(r?0:25);s.active=!0,s.t=-t*.045,s.dur=.95+t%3*.08,s.x0=r?40:354,s.x1=r?350:44,s.y0=o,s.z0=1.3,s.z1=.35,s.h=3.4+t%4*.35,s.y1=o-70-a*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let s=0;s<this.arrows.length;s++){let r=this.arrows[s];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let a=r.t/r.dur;if(a>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let o=r.y1,c=u=>Di(r.x0+(r.x1-r.x0)*u),l=u=>Ni(r.y0+(o-r.y0)*u),h=u=>r.z0+(r.z1-r.z0)*u+r.h*4*u*(1-u),d=Math.min(1,a+.02);this.arrowDir.set(c(d)-c(a),h(d)-h(a),l(d)-l(a)).normalize(),t.position.set(c(a),h(a),l(a)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,s=1/60){let r=this.spartanDummy,a=1.55,o=0,c=1700;for(let x of t)x.dead||x.y>1500&&x.y<1930&&(x.x<110||x.x>284)&&(o=1,c=x.y);this.shellTimer+=s;let l=this.shellTimer%11<3.2?1:0,h=Math.max(o,l,n>.05?1:0),d=this.shellAmt;this.shellAmt+=(h-this.shellAmt)*Math.min(1,s*5),this.arrowVolleyCd-=s,h>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(o?c:1700),this.arrowVolleyCd=1.35);let u=this.shellAmt,p=this.shieldObj,m=this.spearObj;for(let x=0;x<this.spartanRoot.length;x++){let g=this.spartanRoot[x],f=0;for(let O of t){if(O.dead||!(g.side<0?O.x<120:O.x>274))continue;let q=g.y-O.y,H=Math.exp(-(q*q)/9800);H>f&&(f=H)}f*=.55+.45*o;let E=Math.sin(e*1.8+g.phase*.15),_=g.side<0?1:-1,M=f*(1-g.rank*.12),T=g.rank===4,b=T?u*.22:u*.05;r.position.set(Di(g.x+_*M*7),E*.012+M*.05,Ni(g.y-M*9)),r.rotation.set(-M*.32,g.side<0?Math.PI/2:-Math.PI/2,_*E*.02),r.scale.set(a,a*(1+E*.015)*(1-b),a),r.updateMatrix();let y=g.side<0?0:1;for(let O=0;O<2;O++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[O][y]),this.spartanMeshes[O].setMatrixAt(x,this.spartanPart);T?(p.position.set(0,.55-u*.04,.2+u*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+u*.12)):(p.position.set(0,.55+u*.62,.2-u*.18),p.rotation.set(Math.PI/2-u*(Math.PI/2),0,0),p.scale.setScalar(1+u*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(x,this.spartanPart);let v=e*11-g.y*.02+g.rank*.6,I=Math.max(u,f)*Math.max(0,Math.sin(v)),S=I*I,U=g.side<0?.14:-.14;m.position.set(U,.55+S*.02,.02+S*.42),m.rotation.set(-.12-(1-u)*0+u*1.25-S*.1,0,(O=>O<0?-.42*(1-u):.42*(1-u))(g.side)),m.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,m.matrix),this.spartanMeshes[3].setMatrixAt(x,this.spartanPart)}for(let x of this.spartanMeshes)x.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(o*.25,n,u*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(s)}update(e,t,n=0){let s=e.time;for(let a of this.anim)a(s,t);for(let a of this.mist){let o=(s*.35+a.phase)%1;a.mesh.position.set(a.base.x+Math.sin(s*.9+a.phase*6)*a.drift,a.base.y+o*a.rise,a.base.z);let c=a.size*(.6+o*.8);a.mesh.scale.set(c,c,1),a.mesh.quaternion.copy(this.camera.quaternion);let l=Math.sin(o*Math.PI);a.mat.opacity=l*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let a of e.balls)a.dead||Math.abs(a.y-this.fountainPos.y)<90&&a.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(s,e.balls,n,t)}};var sp=.05,Hr=i=>(i-420*.5)*sp,cu=i=>(i-2500*.5)*sp;function nM(i){let e=i.toLowerCase();return e.includes("shade")?"shade":e.includes("cerberus")||e.includes("hound")?"hound":e.includes("serpent")||e.includes("hydra")?"serpent":e.includes("cyclops")?"cyclops":e.includes("harpy")?"harpy":e.includes("bull")||e.includes("minotaur")||e.includes("talos")?"bull":e.includes("gorgon")||e.includes("medusa")?"gorgon":e.includes("titan")?"brute":"guardian"}var iM=[8084735,3127039,16730666,16769658,16758579,13162751,16742938,10473727,14191871,16773536],ip=6,fc=class{scene;root=new Ge;slots=[];flashMat;gSphere=new Me(1,14,10);gSphereLo=new Me(1,10,8);gCone=new Tt(1,1,8);gCyl=new fe(1,1,1,10);gBox=new Be(1,1,1);gRing=new fi(.78,1,28);gate=new Ge;gateBarrier;gateBarrierMat;gateGoldMat;gateShards=[];gateWasOpen=!1;gateOpenAnim=0;heroAura;heroAuraMat;heroRing;heroRingMat;heroMat;tail=[];tailMats=[];hist=[];onEnemyDeath=null;onGateShatter=null;constructor(e){this.scene=e,this.scene.add(this.root),this.root.visible=!1,this.flashMat=new gt({color:16777215,toneMapped:!1});for(let t=0;t<ip;t++)this.slots.push(this.buildMonster());this.buildGate(),this.buildHero()}mkPart(e,t,n,s,r,a,o,c,l,h,d=0,u=0,p=0){let m=new A(t,n);return m.position.set(r,a,o),m.scale.set(c,l,h),m.rotation.set(d,u,p),m.castShadow=!1,m.receiveShadow=!1,e.add(m),s.push({mesh:m,base:n}),m}buildMonster(){let e=new Ge;e.visible=!1,this.root.add(e);let t=[],n=new te({color:6975632,roughness:.5,metalness:.2,emissive:new Ke(2236996),emissiveIntensity:.45}),s=new te({color:14201434,roughness:.35,metalness:.7,emissive:new Ke(5913096),emissiveIntensity:.5}),r=new gt({color:16726843,toneMapped:!1}),a=new te({color:10475775,roughness:.4,metalness:0,emissive:new Ke(5224703),emissiveIntensity:1.8,transparent:!0,opacity:.86,depthWrite:!1}),o=this.mkPart.bind(this),c=new gt({color:16731498,transparent:!0,opacity:.7,blending:Dt,depthWrite:!1,toneMapped:!1,side:Ft}),l=new A(this.gRing,c);l.rotation.x=-Math.PI/2,l.position.y=.06,e.add(l);let h=new Ge;o(h,this.gCone,a,t,0,.75,0,.62,1.5,.62),o(h,this.gSphere,a,t,0,1.45,0,.46,.5,.46),o(h,this.gSphereLo,r,t,-.16,1.5,.38,.08,.1,.06),o(h,this.gSphereLo,r,t,.16,1.5,.38,.08,.1,.06),o(h,this.gCone,a,t,-.5,.95,0,.16,.7,.16,0,0,.9),o(h,this.gCone,a,t,.5,.95,0,.16,.7,.16,0,0,-.9),e.add(h);let d=new Ge;o(d,this.gSphere,n,t,0,.72,-.1,.55,.46,.85);for(let[O,B]of[[-.32,.42],[.32,.42],[-.32,-.6],[.32,-.6]])o(d,this.gCyl,n,t,O,.3,B,.12,.6,.12);o(d,this.gCone,n,t,0,1,-.95,.1,.8,.1,-.9,0,0);let u=(O,B,q,H,k)=>{o(O,this.gSphere,n,t,B,q,H,.34*k,.32*k,.36*k),o(O,this.gBox,n,t,B,q-.08*k,H+.36*k,.34*k,.2*k,.42*k),o(O,this.gCone,s,t,B-.2*k,q+.32*k,H-.05*k,.1*k,.34*k,.08*k),o(O,this.gCone,s,t,B+.2*k,q+.32*k,H-.05*k,.1*k,.34*k,.08*k),o(O,this.gSphereLo,r,t,B-.14*k,q+.06*k,H+.3*k,.06*k,.06*k,.05*k),o(O,this.gSphereLo,r,t,B+.14*k,q+.06*k,H+.3*k,.06*k,.06*k,.05*k)},p=new Ge;u(p,0,1.05,.72,1),d.add(p);let m=new Ge;u(m,0,1.2,.72,1),u(m,-.52,1.02,.6,.85),u(m,.52,1.02,.6,.85),d.add(m),e.add(d);let x=new Ge,g=new A(new vt(.62,.2,8,20),n);g.rotation.x=Math.PI/2,g.position.y=.22,x.add(g),t.push({mesh:g,base:n});let f=new A(new vt(.4,.17,8,18),n);f.rotation.x=Math.PI/2,f.position.y=.52,x.add(f),t.push({mesh:f,base:n});let E=[],_=(O,B)=>{let q=new Ge;o(q,this.gCyl,n,t,O*.5,1.05,.05,.15,1.1,.15,.1,0,-B),o(q,this.gSphere,n,t,O,1.62,.18,.26,.22,.4),o(q,this.gCone,s,t,O,1.86,.02,.12,.3,.12,-.3,0,0),o(q,this.gSphereLo,r,t,O-.12,1.68,.46,.06,.06,.05),o(q,this.gSphereLo,r,t,O+.12,1.68,.46,.06,.06,.05),x.add(q),E.push(q)};_(0,0),_(-.62,.45),_(.62,-.45),_(-1.05,.8),_(1.05,-.8),e.add(x);let M=O=>{let B=new Ge;return o(B,this.gCyl,n,t,-.26*O,.38,0,.17*O,.76,.17*O),o(B,this.gCyl,n,t,.26*O,.38,0,.17*O,.76,.17*O),o(B,this.gCyl,n,t,0,1.12,0,.5*O,.85,.36*O),o(B,this.gSphere,n,t,-.62*O,1.42,0,.24*O,.24*O,.24*O),o(B,this.gSphere,n,t,.62*O,1.42,0,.24*O,.24*O,.24*O),o(B,this.gCyl,n,t,-.66*O,1,.12,.15*O,.7,.15*O,.3,0,.15),o(B,this.gCyl,n,t,.66*O,1,.12,.15*O,.7,.15*O,.3,0,-.15),e.add(B),B},T=M(1.15);o(T,this.gSphere,n,t,0,1.82,.02,.36,.36,.34),o(T,this.gSphereLo,r,t,0,1.86,.32,.13,.13,.06),o(T,this.gCyl,s,t,.95,1,.2,.12,1.7,.12,.2,0,0);let b=M(1.3);o(b,this.gSphere,n,t,0,1.95,.02,.36,.38,.34),o(b,this.gSphereLo,r,t,-.13,1.98,.32,.06,.06,.05),o(b,this.gSphereLo,r,t,.13,1.98,.32,.06,.06,.05),o(b,this.gBox,s,t,0,1.5,.42,.9,.18,.08);let y=M(1);o(y,this.gSphere,n,t,0,1.78,.02,.3,.32,.3),o(y,this.gSphere,s,t,0,1.86,0,.33,.3,.33),o(y,this.gBox,s,t,0,2.12,0,.08,.26,.5),o(y,this.gSphereLo,r,t,-.1,1.78,.29,.05,.05,.04),o(y,this.gSphereLo,r,t,.1,1.78,.29,.05,.05,.04);let v=new A(new fe(.42,.42,.08,16),s);v.rotation.x=Math.PI/2,v.position.set(-.78,1,.42),y.add(v),t.push({mesh:v,base:s}),o(y,this.gCyl,s,t,.8,1.25,.3,.05,1.9,.05,.1,0,0);let I=M(.85);o(I,this.gSphere,n,t,0,1.7,.02,.3,.32,.3),o(I,this.gSphereLo,r,t,-.1,1.72,.28,.06,.06,.05),o(I,this.gSphereLo,r,t,.1,1.72,.28,.06,.06,.05);for(let O=0;O<6;O++){let B=O/6*Math.PI*2;o(I,this.gCone,s,t,Math.cos(B)*.3,1.95,Math.sin(B)*.3-.05,.07,.42,.07,Math.sin(B)*.6,0,-Math.cos(B)*.6)}let S=new Ge;o(S,this.gSphere,n,t,0,.95,-.15,.6,.55,.95);for(let[O,B]of[[-.36,.45],[.36,.45],[-.36,-.7],[.36,-.7]])o(S,this.gCyl,n,t,O,.36,B,.15,.72,.15);o(S,this.gSphere,n,t,0,1.25,.78,.36,.36,.42),o(S,this.gBox,n,t,0,1.08,1.12,.36,.26,.36),o(S,this.gCone,s,t,-.42,1.5,.72,.09,.6,.09,0,0,1),o(S,this.gCone,s,t,.42,1.5,.72,.09,.6,.09,0,0,-1),o(S,this.gSphereLo,r,t,-.18,1.32,1.1,.06,.06,.05),o(S,this.gSphereLo,r,t,.18,1.32,1.1,.06,.06,.05),e.add(S);let U=new Ge;return o(U,this.gCone,n,t,0,.8,0,.36,1.3,.36),o(U,this.gSphere,n,t,0,1.55,.05,.26,.28,.26),o(U,this.gSphereLo,r,t,-.09,1.58,.27,.05,.05,.04),o(U,this.gSphereLo,r,t,.09,1.58,.27,.05,.05,.04),o(U,this.gCone,s,t,0,1.5,.32,.06,.26,.06,Math.PI/2,0,0),o(U,this.gBox,n,t,-.75,1.35,-.1,1.1,.06,.5,0,0,.45),o(U,this.gBox,n,t,.75,1.35,-.1,1.1,.06,.5,0,0,-.45),e.add(U),{group:e,parts:t,shade:h,hound:d,serpent:x,cyclops:T,harpy:U,bull:S,gorgon:I,brute:b,guardian:y,heads3:m,heads1:p,serpentHeads:E,ring:l,ringMat:c,bodyMat:n,accentMat:s,eyeMat:r,shadeMat:a,lastId:-1,wasAlive:!1}}buildGate(){this.root.add(this.gate),this.gateGoldMat=new te({color:15777866,roughness:.25,metalness:.85,emissive:new Ke(9067016),emissiveIntensity:.7});let e=new te({color:9069600,roughness:.4,metalness:.7}),t=Hr(24),n=Hr(370);for(let l of[t,n]){let h=new A(this.gBox,e);h.scale.set(1.3,.5,1.3),h.position.set(l,.25,0),this.gate.add(h);let d=new A(this.gCyl,this.gateGoldMat);d.scale.set(.62,4.2,.62),d.position.set(l,2.4,0),this.gate.add(d);let u=new A(this.gBox,this.gateGoldMat);u.scale.set(1.2,.35,1.2),u.position.set(l,4.65,0),this.gate.add(u);let p=new A(this.gSphereLo,new gt({color:16773296,toneMapped:!1}));p.scale.setScalar(.36),p.position.set(l,5.1,0),this.gate.add(p)}let s=new A(this.gBox,this.gateGoldMat);s.scale.set(n-t+1.3,.55,.8),s.position.set((t+n)*.5,4.75,0),this.gate.add(s);let r=new A(this.gCone,this.gateGoldMat);r.scale.set(1.6,.9,.5),r.position.set((t+n)*.5,5.45,0),this.gate.add(r),this.gateBarrierMat=new gt({color:16764757,transparent:!0,opacity:.42,blending:Dt,depthWrite:!1,side:Ft,toneMapped:!1}),this.gateBarrier=new A(new Yt(n-t,4.2,1,1),this.gateBarrierMat),this.gateBarrier.position.set((t+n)*.5,2.3,0),this.gate.add(this.gateBarrier);let a=new gt({color:16774080,transparent:!0,opacity:.75,blending:Dt,depthWrite:!1,toneMapped:!1}),o=new Ge;for(let l=1;l<12;l++){let h=new A(this.gBox,a);h.scale.set(.07,4.2,.07),h.position.set(t+(n-t)*l/12,2.3,.02),o.add(h)}this.gateBarrier.add(o.children.length?new Ge:new Ge);for(let l of[...o.children])this.gateBarrier.add(l);this.gateBarrier.userData.bars=a;let c=new gt({color:16767082,transparent:!0,opacity:.9,toneMapped:!1});for(let l=0;l<14;l++){let h=new A(this.gBox,c.clone());h.scale.set(.5,.35,.12),h.visible=!1,this.gate.add(h),this.gateShards.push({mesh:h,vx:0,vy:0,vz:0,rx:0})}this.gate.visible=!1}buildHero(){this.heroMat=new te({color:16765527,roughness:.25,metalness:.2,emissive:new Ke(16756768),emissiveIntensity:1.35}),this.heroAuraMat=new gt({color:7333631,transparent:!0,opacity:.32,blending:Dt,depthWrite:!1,toneMapped:!1}),this.heroAura=new A(this.gSphereLo,this.heroAuraMat),this.heroAura.visible=!1,this.scene.add(this.heroAura),this.heroRingMat=new gt({color:16769162,transparent:!0,opacity:.85,blending:Dt,depthWrite:!1,toneMapped:!1,side:Ft}),this.heroRing=new A(new vt(.78,.07,6,28),this.heroRingMat),this.heroRing.rotation.x=Math.PI/2,this.heroRing.visible=!1,this.scene.add(this.heroRing);for(let e=0;e<7;e++){let t=new gt({color:e<3?16765802:7333631,transparent:!0,opacity:0,blending:Dt,depthWrite:!1,toneMapped:!1}),n=new A(this.gSphereLo,t);n.visible=!1,this.scene.add(n),this.tail.push(n),this.tailMats.push(t)}}heroMaterial(){return this.heroMat}hideHero(){this.heroAura.visible=!1,this.heroRing.visible=!1;for(let e of this.tail)e.visible=!1;this.hist.length=0}update(e,t,n,s){let r=!!e&&e.active;if(this.root.visible=r,!r||!e){this.hideHero();for(let o of this.slots)o.lastId=-1,o.wasAlive=!1;this.gateWasOpen=!1;return}for(let o=0;o<ip;o++){let c=this.slots[o],l=e.enemies[o];if(!l){c.group.visible=!1,c.lastId=-1,c.wasAlive=!1;continue}c.lastId!==l.id&&(c.lastId=l.id,c.wasAlive=l.alive),c.wasAlive&&!l.alive&&this.onEnemyDeath&&this.onEnemyDeath(l.x,l.y,l.boss),c.wasAlive=l.alive;let h=!l.alive&&l.deathT>0;if(!l.alive&&!h){c.group.visible=!1;continue}c.group.visible=!0;let d=nM(l.name);if(c.shade.visible=d==="shade",c.hound.visible=d==="hound",c.serpent.visible=d==="serpent",c.cyclops.visible=d==="cyclops",c.harpy.visible=d==="harpy",c.bull.visible=d==="bull",c.gorgon.visible=d==="gorgon",c.brute.visible=d==="brute",c.guardian.visible=d==="guardian",d==="hound"){let M=l.name.toLowerCase().includes("cerberus");c.heads3.visible=M,c.heads1.visible=!M}if(d==="serpent"){let M=l.name.toLowerCase().includes("hydra");c.serpentHeads.forEach((T,b)=>{T.visible=b===0||M||l.boss&&b<3})}let u=iM[Math.max(0,Math.min(9,e.floor-1))];d==="shade"?c.bodyMat.color.setHex(2766160):(c.bodyMat.color.setHex(l.boss?9067128:7107478),c.bodyMat.emissive.setHex(u).multiplyScalar(l.boss?.55:.38)),c.shadeMat.emissive.setHex(u).lerp(new Ke(6737151),.5);let p=l.onBumper?.95:0,m=Math.sin(l.bob)*(d==="shade"||d==="harpy"?.22:.07),x=d==="shade"?.35:d==="harpy"?.45:0,g=l.boss?2:1.5,f=0,E=l.flash;if(h){let M=l.deathT/.7;g*=.35+.65*M,f=(1-M)*1.6,c.group.rotation.y=(1-M)*5,E=Math.max(E,M>.6?1:0)}else c.group.rotation.y=Math.sin(t*.8+l.id)*.18;c.group.position.set(Hr(l.x),p+x+m+f,cu(l.y)),c.group.scale.setScalar(g),c.group.scale.y=g*(1+Math.sin(l.bob*.9)*.035);let _=E>.05;for(let M of c.parts)M.mesh.material=_?this.flashMat:M.base;c.ringMat.color.setHex(l.boss?16726876:u),c.ringMat.opacity=h?.7*(l.deathT/.7):.55+.25*Math.sin(l.bob)+E*.4,c.ring.scale.setScalar(l.onBumper?1.25:1.05),c.ring.position.y=.06-p/Math.max(.01,g)+(l.onBumper?.02:0)}if(this.gate.visible=!0,this.gate.position.set(0,0,cu(e.gateY)),!this.gateWasOpen&&e.gateOpen&&this.onGateShatter&&this.onGateShatter(e.gateY),this.gateWasOpen&&!e.gateOpen){this.gateOpenAnim=0;for(let o of this.gateShards)o.mesh.visible=!1}e.gateOpen||(this.gateOpenAnim=0),this.gateWasOpen=e.gateOpen;let a=.5+.5*Math.sin(t*5);if(this.gateGoldMat.emissiveIntensity=e.gateOpen?1.4+a*.4:.6+a*.3,!e.gateOpen)this.gateBarrier.visible=!0,this.gateBarrier.scale.set(1,1,1),this.gateBarrier.position.y=2.3,this.gateBarrierMat.opacity=.32+a*.18,this.gateBarrierMat.color.setHex(16764757);else{this.gateOpenAnim=Math.min(1,this.gateOpenAnim+n*1.6);let o=this.gateOpenAnim;if(this.gateBarrier.scale.set(1,Math.max(.001,1-o),1),this.gateBarrier.position.y=2.3*(1-o),this.gateBarrierMat.opacity=.5*(1-o),this.gateBarrier.visible=o<1,o<1){let c=Hr(24),l=Hr(370);this.gateShards.forEach((h,d)=>{!h.mesh.visible&&o<.08&&(h.mesh.visible=!0,h.mesh.position.set(c+(l-c)*(d+.5)/14,.6+d%4*1,0),h.vx=(Math.random()-.5)*5,h.vy=2+Math.random()*4,h.vz=(Math.random()-.5)*4,h.rx=(Math.random()-.5)*10),h.mesh.visible&&(h.vy-=14*n,h.mesh.position.x+=h.vx*n,h.mesh.position.y+=h.vy*n,h.mesh.position.z+=h.vz*n,h.mesh.rotation.x+=h.rx*n,h.mesh.rotation.z+=h.rx*.7*n,h.mesh.material.opacity=.9*(1-o),h.mesh.position.y<.05&&(h.mesh.visible=!1))})}else for(let c of this.gateShards)c.mesh.visible=!1}if(s&&s.visible){let o=Hr(s.x),c=cu(s.y),l=s.liftY,h=Math.hypot(s.vx,s.vy),d=e.dashReady,u=e.fury,m=.5+.5*Math.sin(t*(u?11:d?7:3));this.heroMat.emissive.setHex(u?16730650:16754726),this.heroMat.emissiveIntensity=.85+m*(u?1.1:d?.8:.3),this.heroAura.visible=!1,this.heroAura.position.set(o,l,c),this.heroAura.scale.setScalar(.78+m*(d||u?.22:.1)),this.heroAuraMat.color.setHex(u?16742970:d?9433343:7330047),this.heroAuraMat.opacity=.25+m*(d||u?.3:.12),this.heroRing.visible=!0,this.heroRing.position.set(o,l,c),this.heroRing.rotation.z=t*(d?3.2:1.4),this.heroRing.scale.setScalar(1+m*.08),this.heroRingMat.color.setHex(u?16738858:16769162),this.heroRingMat.opacity=.6+m*.35;let x=this.hist[0];(!x||Math.hypot(x.x-o,x.z-c)>.08)&&this.hist.unshift({x:o,y:l,z:c}),this.hist.length>40&&(this.hist.length=40);let g=h>60;for(let f=0;f<this.tail.length;f++){let E=this.hist[Math.min(this.hist.length-1,(f+1)*3)],_=this.tail[f];if(!E||!g||this.hist.length<3){_.visible=!1;continue}_.visible=!0,_.position.set(E.x,E.y,E.z);let M=1-f/this.tail.length;_.scale.setScalar(.42*M+.06),this.tailMats[f].opacity=.55*M*Math.min(1,h/400)}}else this.hideHero()}};var pc=.05,sM=i=>(i-420*.5)*pc,rM=i=>(i-2500*.5)*pc;function aM(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var mc=class{root=new Ge;body=new Ge;figure=new Ge;cape;capePivot=new Ge;crest;spearArm=new Ge;ring;ringMat;aura;auraMat;trail=[];trailMats=[];heading=Math.PI;slashT=0;lastSlash=0;dashAmt=0;bob=0;hist=[];swordArm=new Ge;sword;crescent=new Ge;crescentMats=[];swingT=0;lastSwing=0;slashTimer=0;constructor(e){let t=new te({color:13867580,roughness:.28,metalness:.9,emissive:5911560,emissiveIntensity:.55}),n=new te({color:16766054,roughness:.22,metalness:.95,emissive:9067024,emissiveIntensity:.6}),s=new te({color:12850719,roughness:.75,emissive:4850952,emissiveIntensity:.6,side:Ft}),r=new te({color:14262384,roughness:.6,emissive:3809296,emissiveIntensity:.35}),a=new te({color:2759184,roughness:.8}),o=new te({color:10121280,roughness:.5,metalness:.3}),c=new te({color:15922943,roughness:.15,metalness:1,emissive:8952251,emissiveIntensity:.5}),l=(U,O,B,q,H,k,W=1,G=1,Y=1,J=0,ue=0,_e=0)=>{let Ne=new A(O,B);return Ne.position.set(q,H,k),Ne.scale.set(W,G,Y),Ne.rotation.set(J,ue,_e),U.add(Ne),Ne},h=this.figure;for(let U of[-1,1])l(h,new fe(.075,.06,.46,7),r,U*.1,.25,0),l(h,new fe(.085,.062,.3,7),t,U*.1,.2,.005),l(h,new Be(.12,.05,.2),a,U*.1,.025,.03);l(h,new fe(.2,.25,.2,9),s,0,.5,0),l(h,new fe(.2,.17,.4,9),t,0,.78,0,1,1,.72),l(h,new Me(.1,8,6),t,-.085,.86,.1,1,.8,.5),l(h,new Me(.1,8,6),t,.085,.86,.1,1,.8,.5),l(h,new vt(.17,.025,5,12),n,0,.6,0,1,1,.75,Math.PI/2),l(h,new Me(.09,8,6),n,-.22,.95,0),l(h,new Me(.09,8,6),n,.22,.95,0),l(h,new fe(.06,.07,.08,6),r,0,1.02,0),l(h,new Me(.125,10,8),r,0,1.13,0),l(h,new Me(.16,12,9,0,Math.PI*2,0,Math.PI*.62),n,0,1.14,-.005,1,1.05,1.05),l(h,new fe(.165,.185,.12,12,1,!0),n,0,1.08,-.01),l(h,new Be(.035,.17,.04),n,0,1.1,.15);for(let U of[-1,1])l(h,new Be(.05,.14,.1),n,U*.12,1.08,.09,1,1,1,0,U*.4,0);let d=new ui;d.moveTo(-.2,0),d.quadraticCurveTo(-.24,.2,-.1,.27),d.quadraticCurveTo(.08,.32,.2,.2),d.quadraticCurveTo(.27,.1,.22,-.02),d.lineTo(-.2,0);let u=new di(d,{depth:.055,bevelEnabled:!1,curveSegments:6});u.rotateY(Math.PI/2),u.translate(.027,0,0),this.crest=new A(u,s),this.crest.position.set(0,1.27,0),h.add(this.crest),l(h,new Be(.07,.05,.42),n,0,1.28,0),l(h,new fe(.055,.05,.34,6),r,-.27,.8,.06,1,1,1,.3,0,.35);let p=l(h,new fe(.25,.25,.035,18),t,-.36,.74,.17,1,1,1,Math.PI/2,0,0);l(h,new vt(.24,.022,5,18),n,-.36,.74,.19),l(h,new Me(.06,8,6),n,-.36,.74,.2,1,1,.6),l(h,new Be(.025,.16,.01),s,-.385,.75,.192,1,1,1,0,0,-.35),l(h,new Be(.025,.16,.01),s,-.335,.75,.192,1,1,1,0,0,.35),this.spearArm.position.set(.25,.92,0),h.add(this.spearArm),l(this.spearArm,new fe(.055,.05,.34,6),r,.02,-.1,.1,1,1,1,-.9,0,-.2);let m=new te({color:14723656,roughness:.2,metalness:.95,emissive:8014346,emissiveIntensity:.7,side:Ft}),x=new te({color:16773572,roughness:.12,metalness:1,emissive:11569722,emissiveIntensity:.55,side:Ft});this.swordArm.position.set(.3,.84,.16),this.spearArm.add(this.swordArm),this.sword=new Ge,this.swordArm.add(this.sword);let g=new ui;g.moveTo(0,0),g.lineTo(.075,.1),g.quadraticCurveTo(.125,.42,.07,.72),g.quadraticCurveTo(.035,.9,0,1.02),g.quadraticCurveTo(-.035,.9,-.07,.72),g.quadraticCurveTo(-.125,.42,-.075,.1),g.lineTo(0,0);let f=new di(g,{depth:.028,bevelEnabled:!1,curveSegments:6});f.translate(0,0,-.014);let E=new A(f,m);E.position.y=.1,this.sword.add(E);let _=new A(new Be(.022,.86,.05),x);_.position.set(0,.56,0),this.sword.add(_);let M=new A(new Be(.3,.05,.07),n);M.position.y=.09,this.sword.add(M);let T=new A(new fe(.035,.04,.2,6),a);T.position.y=-.03,this.sword.add(T);let b=new A(new Me(.055,8,6),n);b.position.y=-.16,this.sword.add(b),this.sword.scale.setScalar(1.25),this.sword.rotation.set(-.3,0,-.7);let y=(U,O,B,q,H)=>{let k=new gt({color:q,transparent:!0,opacity:H,depthWrite:!1,depthTest:!1,toneMapped:!1,side:Ft}),W=new A(new fi(U,O,30,1,0,B),k);return W.renderOrder=20,W.rotation.x=-Math.PI/2,this.crescent.add(W),this.crescentMats.push(k),W};y(1.2,2.8,Math.PI*1.12,16753950,.8),y(1.45,2.35,Math.PI*1.02,14686234,.85),y(2.35,2.85,Math.PI*1.12,16773280,1),y(1.2,1.45,Math.PI*1.12,16765514,.9),this.crescent.position.y=.95,this.crescent.visible=!1,this.root.add(this.crescent),this.capePivot.position.set(0,.98,-.12),h.add(this.capePivot);let v=new Yt(.42,.78,3,5);v.translate(0,-.39,0),this.cape=new A(v,s),this.cape.rotation.x=.25,this.capePivot.add(this.cape),l(h,new Me(.04,6,5),n,-.17,.98,-.1),l(h,new Me(.04,6,5),n,.17,.98,-.1),this.body.add(h),this.root.add(this.body),this.body.scale.setScalar(1.3);let I=9.5*pc;this.ringMat=new gt({color:16769162,transparent:!0,opacity:.9,blending:Dt,depthWrite:!1,toneMapped:!1,side:Ft}),this.ring=new A(new fi(I*1.25,I*1.6,32),this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.035,this.root.add(this.ring),this.auraMat=new gt({color:16761418,transparent:!0,opacity:.28,blending:Dt,depthWrite:!1,toneMapped:!1,side:Ft}),this.aura=new A(new wn(I*1.25,28),this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.03,this.root.add(this.aura);let S=new Me(1,8,6);for(let U=0;U<6;U++){let O=new gt({color:U<3?16773280:16761402,transparent:!0,opacity:0,blending:Dt,depthWrite:!1,toneMapped:!1}),B=new A(S,O);B.visible=!1,e.add(B),this.trail.push(B),this.trailMats.push(O)}this.root.visible=!1,e.add(this.root)}hide(){this.root.visible=!1,this.crescent.visible=!1;for(let e of this.trail)e.visible=!1}update(e,t,n){if(!e||!e.visible){this.hide();return}this.root.visible=!0;let s=sM(e.x),r=rM(e.y),a=Math.max(0,e.liftY-9.5*pc);this.root.position.set(s,a,r);let o=Math.hypot(e.vx,e.vy);if(o>40){let E=Math.atan2(e.vx,e.vy);this.heading+=aM(E,this.heading)*Math.min(1,n*9)}this.figure.rotation.y=this.heading,e.slashSeq!==this.lastSlash&&(this.lastSlash=e.slashSeq,this.slashT=.38);let c=e.swingSeq??0;c!==this.lastSwing&&(this.lastSwing=c,this.swingT=.28),this.swingT>0&&(this.swingT=Math.max(0,this.swingT-n)),this.slashTimer=this.swingT,this.slashT>0&&(this.slashT=Math.max(0,this.slashT-n)),this.dashAmt+=((e.dashing?1:0)-this.dashAmt)*Math.min(1,n*10);let l=this.slashT>0?1-this.slashT/.38:0,h=this.slashT>0?l*Math.PI*2:0,d=this.swingT>0?1-this.swingT/.28:0,u=this.swingT>0?1.75-d*3.5:0;this.body.rotation.y=h+(this.swingT>0?Math.sin(d*Math.PI)*0+u*.28:0),this.swordArm.rotation.y=u,this.sword.rotation.z=-.55-(this.swingT>0?Math.sin(d*Math.PI)*.9:0),this.sword.rotation.x=-.35+(this.swingT>0?Math.sin(d*Math.PI)*.8:0);let p=Math.min(.22,o/3e3)+this.dashAmt*.42;this.body.rotation.x=0,this.figure.rotation.x=p,this.spearArm.rotation.x=this.slashT>0?-Math.sin(l*Math.PI)*1.2:-this.dashAmt*.25,this.bob+=n*(6+o*.01),this.body.position.y=o>40?Math.abs(Math.sin(this.bob))*.05:Math.sin(t*2.2)*.015;let m=Math.sin(t*(8+o*.01))*.12,x=Math.min(1.15,.25+o/700+this.dashAmt*.35);this.cape.rotation.x=x+m,this.cape.rotation.z=Math.sin(t*5.3)*.08,this.crest.rotation.x=Math.sin(t*6)*.04-this.dashAmt*.15;let g=.5+.5*Math.sin(t*(e.dashing?14:5));if(this.ringMat.opacity=.7+g*.3,this.ringMat.color.setHex(e.dashing?16774320:16769162),this.ring.scale.setScalar(1+g*.06+this.dashAmt*.15),this.auraMat.opacity=.2+g*.15+this.dashAmt*.25,this.ring.position.y=.035-a,this.aura.position.y=.03-a,this.swingT>0){this.crescent.visible=!0,this.crescent.rotation.y=this.heading+u-Math.PI*.56;let E=d<.25?d/.25:1-(d-.25)/.75,_=.8+d*.35;this.crescent.scale.setScalar(_),this.crescentMats[0].opacity=.8*E,this.crescentMats[1].opacity=.85*E,this.crescentMats[2].opacity=1*E,this.crescentMats[3].opacity=.9*E,this.crescent.position.y=.95-a}else this.crescent.visible=!1;let f=this.hist[0];(!f||Math.hypot(f.x-s,f.z-r)>.06)&&this.hist.unshift({x:s,z:r}),this.hist.length>24&&(this.hist.length=24);for(let E=0;E<this.trail.length;E++){let _=this.hist[Math.min(this.hist.length-1,(E+1)*2)],M=this.trail[E];if(!_||this.dashAmt<.15){M.visible=!1;continue}M.visible=!0,M.position.set(_.x,a+.55,_.z);let T=1-E/this.trail.length;M.scale.setScalar((.34*T+.08)*this.dashAmt),this.trailMats[E].opacity=.75*T*this.dashAmt}}};var gn=.05,Ct=i=>(i-420*.5)*gn,It=i=>(i-2500*.5)*gn,gc=class i{renderer;scene;camera;envRT=null;morphPrimary=new Ke(st[0].primary);morphAccent=new Ke(st[0].accent);morphAmbient=new Ke(st[0].ambient);targetPrimary=new Ke(st[0].primary);targetAccent=new Ke(st[0].accent);targetAmbient=new Ke(st[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Ke(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new ac({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=Ta,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=cn,this.renderer.shadowMap.enabled=!1,this.scene=new ir,this.scene.background=new Ke(395020),this.scene.fog=new ea(461074,.0095),this.camera=new Pn(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new dc(this.scene,this.camera),this.v14=new fc(this.scene),this.v14.onEnemyDeath=(t,n,s)=>{this.spawnBurst(t,n,16765514,s?26:16,4.2),this.spawnBurst(t,n,16774344,s?12:7,5.5)},this.v14.onGateShatter=t=>{for(let n=0;n<7;n++)this.spawnBurst(42+310*n/6,t,16767082,5,5)},this.v12=new cc(this.scene),this.v17Field=new Ir,this.v17=new uc(this.scene,this.v17Field),this.achilles=new mc(this.scene)}v17;v17Field;achilles;v12;keyLight;v10;v14;camSX=0;camInit=!1;camPresetNow="high";camDebug={preset:"high",x:0,y:0,z:0,fov:45,pitchDeg:0,lookZ:0};ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");n(a,e,t);let o=new hi(r);return s&&(o.colorSpace=cn),o.wrapS=qn,o.wrapT=qn,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),o}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(a,o,c)=>{let l=a.createImageData(o,c),h=12345,d=()=>(h=h*16807%2147483647,h/2147483647);for(let u=0;u<c;u++){let p=r?Math.sin(u*.35)*r+Math.sin(u*1.7)*r*.5:0;for(let m=0;m<o;m++){let x=(d()-.5)*n*s+p,g=(u*o+m)*4;l.data[g]=Math.max(0,Math.min(255,t[0]+x)),l.data[g+1]=Math.max(0,Math.min(255,t[1]+x)),l.data[g+2]=Math.max(0,Math.min(255,t[2]+x)),l.data[g+3]=255}}a.putImageData(l,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let a=0;a<160;a++){let o=r()*t,c=20+r()*50;e.strokeStyle="rgba("+Math.round(c+30)+","+Math.round(c*.62+12)+","+Math.round(c*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(o,0);for(let l=0;l<=n;l+=16)e.lineTo(o+Math.sin(l*.02+a)*3+Math.sin(l*.007+a*2)*5,l);e.stroke()}for(let a=0;a<4;a++){let o=r()*t,c=r()*n,l=e.createRadialGradient(o,c,1,o,c,14);l.addColorStop(0,"rgba(10,5,2,0.8)"),l.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=l,e.fillRect(o-16,c-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.3,"rgba(255,255,255,0)"),o.addColorStop(.4,"rgba(220,235,255,0.16)"),o.addColorStop(.46,"rgba(255,255,255,0.05)"),o.addColorStop(.52,"rgba(255,250,235,0.20)"),o.addColorStop(.6,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,r,a);let c=s.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(180,210,255,0.10)"),c.addColorStop(.12,"rgba(180,210,255,0)"),c.addColorStop(.88,"rgba(180,210,255,0)"),c.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=c,s.fillRect(0,0,r,a)});e.wrapS=Yn,e.wrapT=Yn;let t=new gt({map:e,transparent:!0,opacity:.85,blending:Dt,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new A(new Yt(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let a=r;(a.transparent||a.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new _r(this.renderer);e.compileEquirectangularShader();let t=new ir;t.background=new Ke(723986);let n=(s,r,a,o,c,l,h,d,u)=>{let p=new Ke(s).multiplyScalar(r),m=new A(new Yt(a,o),new gt({color:p,side:Ft}));m.position.set(c,l,h),m.rotation.set(d,u,0),t.add(m)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new ya(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new ba(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new Ci(st[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new Ci(st[0].accent,16,44,1.6),this.rimLightR=new Ci(st[0].primary,16,44,1.6),this.summitLight=new Ci(16769696,30,38,1.5),this.summitLight.position.set(Ct(197),11,It(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*gn,t=2500*gn,s=new xa().load("./playfield.jpg?v=9");s.colorSpace=cn,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new te({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),a=new A(new Yt(e,t),r);a.rotation.x=-Math.PI/2,this.scene.add(a);let o=this.woodTexture();o.repeat.set(1,6);let c=new te({color:4862498,map:o,roughness:.48,metalness:.05}),l=new te({color:14923865,roughness:.24,metalness:.88}),h=new Be(1.1,2.3,t+2.2),d=new A(h,c);d.position.set(Ct(22)-.65,.95,0),this.scene.add(d);let u=new A(h,c);u.position.set(Ct(404)+.65,.95,0),this.scene.add(u);let p=new Be(.45,.22,t+2.2),m=new A(p,l);m.position.set(Ct(22)-.55,2.15,0),this.scene.add(m);let x=new A(p,l);x.position.set(Ct(404)+.55,2.15,0),this.scene.add(x),this.neonStripMat=new te({color:st[0].primary,emissive:new Ke(st[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let g=new Be(.18,.3,t),f=new A(g,this.neonStripMat);f.position.set(Ct(22)-.04,.82,0),this.scene.add(f);let E=new A(g,this.neonStripMat);E.position.set(Ct(404)+.04,.82,0),this.scene.add(E);for(let M=0;M<st.length;M++){let T=st[M],b=new te({color:T.primary,emissive:new Ke(T.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),T.level>1&&T.level<10){let y=new A(new Be(338*gn,.05,.16),b);y.position.set(Ct(394*.5),.03,It(T.yBot)),this.scene.add(y);let v=new fe(.24,.34,1.2,8),I=new A(v,b);I.position.set(Ct(28),.62,It(T.yBot)),this.scene.add(I);let S=new A(v,b);S.position.set(Ct(366),.62,It(T.yBot)),this.scene.add(S)}}let _=new A(new Be(e+1.2,.5,4),new te({color:3811356,map:o,roughness:.45,metalness:.05}));_.position.set(0,.2,It(2528)),this.scene.add(_)}buildWallsAndRails(){let e=new te({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new te({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new te({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new te({color:15262418,roughness:.7,metalness:0}),r=new te({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),a=new Set,o=(l,h)=>{let d=Math.round(l)+","+Math.round(h);if(a.has(d))return;a.add(d);let u=Ct(l),p=It(h),m=new A(new fe(.07,.07,1,10),e);m.position.set(u,.5,p);let x=new A(new vt(.15,.075,8,16),s);x.rotation.x=Math.PI/2,x.position.set(u,.42,p);let g=new A(new Me(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);g.position.set(u,1,p),this.scene.add(m,x,g)};for(let l=0;l<4;l++){let h=l<2?st[0].primary:st[8].primary;this.slingMats.push(new te({color:h,emissive:new Ke(h),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let l of Za){let h=(l.x2-l.x1)*gn,d=(l.y2-l.y1)*gn,u=Math.hypot(h,d);if(u<.01)continue;let p=Ct((l.x1+l.x2)*.5),m=It((l.y1+l.y2)*.5),x=Math.atan2(d,h),g=e,f=.85,E=.22;l.kind==="guide"?(g=t,f=.72,E=.24):l.kind==="lane"?(g=n,f=.95,E=.24):l.kind==="sling"?(g=l.sling&&l.slingId!==void 0?this.slingMats[l.slingId]:t,f=.82,E=l.sling?.28:.22):l.kind==="outer"&&(g=e,f=1.05,E=.26);let _=l.kind==="outer"?.12:E*.5,M=new A(new fe(_,_,u,10),g);M.rotation.z=Math.PI/2,M.rotation.y=-x,M.position.set(p,Math.max(f*.55,_+.28),m),this.scene.add(M),l.kind!=="sling"&&u>.35&&(o(l.x1,l.y1),o(l.x2,l.y2))}let c=(l,h)=>{let d=new ui;d.moveTo(Ct(l[0][0]),-It(l[0][1]));for(let m=1;m<l.length;m++)d.lineTo(Ct(l[m][0]),-It(l[m][1]));d.closePath();let u=new di(d,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});u.rotateX(-Math.PI/2);let p=new A(u,new te({color:1972520,emissive:new Ke(h),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};c([[66,2208],[66,2266],[108,2292]],st[0].primary),c([[328,2208],[328,2266],[286,2292]],st[0].primary),c([[68,258],[68,310],[108,334]],st[8].primary),c([[326,258],[326,310],[286,334]],st[8].primary)}buildFlippers(){this.flipperCoreMat=new te({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new te({color:11739164,roughness:.72,metalness:0}),n=new te({color:14212580,roughness:.22,metalness:.95}),s=new te({color:3816772,roughness:.4,metalness:.8});for(let r of kn){let a=new Ge;a.position.set(Ct(r.px),.45,It(r.py));let o=r.len*gn,c=r.rBase*gn,l=r.rTip*gn,h=_=>{let M=c+_,T=l+_,b=new ui;return b.absarc(0,0,M,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(o,-T),b.absarc(o,0,T,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},d=new di(h(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});d.rotateX(Math.PI/2);let u=new A(d,t);u.position.y=.31,a.add(u);let p=new di(h(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let m=new A(p,e);m.position.y=.4,a.add(m);let x=new A(new Be(o*.7,.035,l*.55),new te({color:14273972,roughness:.45}));x.position.set(o*.46,.455,0),a.add(x);let g=new A(new fe(c*.4,c*.4,.14,18),n);g.position.set(0,.47,0),a.add(g);let f=new A(new Be(c*.62,.03,.045),s);f.position.set(0,.545,0),a.add(f);let E=new A(new fe(c*.56,c*.56,.03,18),n);E.position.set(0,.41,0),a.add(E),a.rotation.y=-r.restAngle,this.scene.add(a),this.flipperGroups.push(a)}}buildBumpers(){let e=new te({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new te({color:13226202,roughness:.25,metalness:.9}),n=new te({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of zn){let r=st[s.realm-1],a=new Ke(r.primary),o=new Ke(r.primary).lerp(new Ke(r.accent),.35),c=s.r*gn,l=new Ge;l.position.set(Ct(s.x),0,It(s.y));let h=new A(new fe(c*1.12,c*1.16,.08,28),t);h.position.y=.04,l.add(h);let d=new te({color:a,emissive:a,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(d);let u=new A(new vt(c*.98,.07,8,30),d);u.rotation.x=Math.PI/2,u.position.y=.11,l.add(u);let p=new A(new fe(c*.8,c*1.02,.34,28,1,!0),e);p.material.side=Ft,p.position.y=.27,l.add(p);let m=new te({color:o,emissive:a,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),x=new A(new fe(c*.84,c*.8,.4,28),m);x.position.y=.62,l.add(x);let g=new A(new fe(c*.92,c*.92,.05,28),n);g.position.y=.845,l.add(g);let f=new te({color:new Ke(r.accent).lerp(o,.4),emissive:a,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),E=new A(new Me(c*.8,28,14,0,Math.PI*2,0,Math.PI*.42),f);E.scale.y=.55,E.position.y=.86,l.add(E);let _=new A(new fe(c*.3,c*.34,.07,20),e);_.position.y=.93,l.add(_);let M=new A(new Me(c*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);M.scale.y=.35,M.position.y=.965,l.add(M),this.scene.add(l),this.bumperMeshes.push({group:l,ringMat:m,capMat:f,baseColor:a})}}buildTargets(){for(let e of Vn){let t=st[e.realm-1],n=new Ge,s=.5;n.position.set(Ct(e.x),s,It(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let a=new te({color:r,emissive:new Ke(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),o=new A(new Be(e.w*gn,.92,e.h*gn),a);if(n.add(o),e.kind==="pegasus"){let c=new te({color:16777215,emissive:new Ke(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),l=new A(new Be(.18,.7,1.3),c);l.position.set(0,.65,0),l.rotation.z=.25,n.add(l)}this.scene.add(n),this.targetMeshes.push({group:n,mat:a,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of $a){let t=st[e.realm-1],n=new te({color:t.primary,emissive:new Ke(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let a=e.y+e.h*.36-r*(e.h*.24),o=new A(new Be(e.w*gn*.55,.08,.2),n);o.position.set(Ct(e.x)-e.w*gn*.18,.06,It(a)),o.rotation.y=.5,this.scene.add(o),s.push(o);let c=new A(new Be(e.w*gn*.55,.08,.2),n);c.position.set(Ct(e.x)+e.w*gn*.18,.06,It(a)),c.rotation.y=-.5,this.scene.add(c),s.push(c)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Or){let t=st[e.realm-1],n=new te({color:t.accent,emissive:new Ke(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new A(new Be((e.x2-e.x1)*gn,.34,.24),n);s.position.set(Ct((e.x1+e.x2)*.5),.22,It(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new te({color:14279148,roughness:.18,metalness:.92}),t=new te({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new A(new fe(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(Ct(776*.5),.45,It(2462));let n=new A(new fe(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new te({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new te({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new te({color:12897494,roughness:.34,metalness:.9}),s=new te({color:7041669,roughness:.3,metalness:.85});for(let r of es){let a=r.points3d.map(G=>new z(Ct(G.x),G.z,It(G.y))),o=new Ai(a,!1,"catmullrom",.35),c=new te({color:r.color,emissive:new Ke(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(c);let l=r.kind==="express"?72:44,h=o.getPoints(l),d=[],u=[],p=[],m=new z(0,1,0);for(let G=0;G<h.length;G++){let Y=h[G],J=o.getTangent(G/l).normalize(),ue=new z().crossVectors(J,m).normalize();d.push(Y.clone().addScaledVector(ue,-.46)),u.push(Y.clone().addScaledVector(ue,.46)),p.push(Y.clone().add(new z(0,-.34,0)))}let x=r.kind==="express"?t:e,g=new A(new ti(new Ai(d),l,.06,8,!1),x),f=new A(new ti(new Ai(u),l,.06,8,!1),x);this.scene.add(g,f);let E=new Ke(r.color).lerp(new Ke(16757850),.45),_=new te({color:E,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Ft,depthWrite:!1}),M=[],T=[];for(let G=0;G<h.length;G++){let Y=d[G],J=u[G];if(M.push(Y.x,Y.y-.4,Y.z,J.x,J.y-.4,J.z),G<h.length-1){let ue=G*2;T.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2)}}let b=new tn;b.setAttribute("position",new St(M,3)),b.setIndex(T),b.computeVertexNormals();let y=new A(b,_);y.renderOrder=5,this.scene.add(y);let v=new A(new ti(new Ai(p),l,.035,6,!1),c);this.scene.add(v);let I=r.kind==="express"?6:5;for(let G=2;G<h.length-2;G+=I){let Y=h[G],J=o.getTangent(G/l).normalize(),ue=Math.atan2(J.z,J.x),_e=new A(new Be(.1,.08,.98),x);if(_e.position.set(Y.x,Y.y-.34,Y.z),_e.rotation.y=-ue,this.scene.add(_e),G%(I*2)===0&&Y.y>.8){let Ne=new A(new fe(.05,.06,Y.y-.3,8),n);Ne.position.set(Y.x,(Y.y-.3)*.5,Y.z),this.scene.add(Ne);let ie=new A(new Be(.34,.04,.22),n);ie.position.set(Y.x,.02,Y.z),this.scene.add(ie)}}let S=new Ge;S.position.set(Ct(r.mouthX),0,It(r.mouthY));let U=a[0],O=a[1],B=Math.atan2(O.z-U.z,O.x-U.x);S.rotation.y=-B+Math.PI*.5;let q=new fe(.12,.16,1.85,8),H=new A(q,e);H.position.set(-.78,.92,0);let k=new A(q,e);k.position.set(.78,.92,0);let W=new A(new vt(.78,.12,8,16,Math.PI),c);W.position.set(0,1.75,0),S.add(H,k,W),this.scene.add(S)}}buildZeusGateway(){let e=new te({color:16052456,roughness:.25,metalness:.18}),t=new te({color:16766822,roughness:.18,metalness:.92}),n=new te({color:7533311,emissive:new Ke(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let a=new Ge;a.position.set(Ct(r),0,It(252));let o=new A(new Be(.72,.35,.72),t);o.position.y=.18;let c=new A(new fe(.24,.28,2.2,12),e);c.position.y=1.4;let l=new A(new Be(.68,.24,.68),t);l.position.y=2.55;let h=new A(new pr(.32,0),n);h.position.y=3,a.add(o,c,l,h),this.scene.add(a)}let s=new te({color:16771453,emissive:new Ke(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let a=new A(new Be(1.15,.08,.22),s);a.position.set(Ct(197)-.42,.06,It(r)),a.rotation.y=.48;let o=new A(new Be(1.15,.08,.22),s);o.position.set(Ct(197)+.42,.06,It(r)),o.rotation.y=-.48,this.scene.add(a,o)}}buildGodStatues(){let e=new te({color:15657180,roughness:.38,metalness:.02}),t=new te({color:15127472,roughness:.42,metalness:.02}),n=new te({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new te({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new te({color:6177574,roughness:.48,metalness:.8}),a=new te({color:5214080,roughness:.62,metalness:.45}),o=new te({color:9274746,roughness:.85,metalness:.02}),c=new te({color:1709336,roughness:.22,metalness:.15}),l=new te({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),h=new te({color:3882308,roughness:.38,metalness:.9}),d=new te({color:3811868,roughness:.7,metalness:.1}),u=new te({color:13616822,roughness:.7,metalness:.03}),p=new te({color:8017196,roughness:.42,metalness:.85}),m=(x,g,f,E)=>new A(new dn(Math.max(x,g),f,4,10),E);for(let x of Ja){let g=st[x.level-1],f=new Ge,E=x.level===10,_=E?1.55:2.35;f.position.set(Ct(x.x),_,It(x.y)),f.rotation.y=x.facing;let M=new te({color:g.accent,emissive:new Ke(g.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),T=s,b=r,y=r,v=n;x.level===1?(T=c,b=new te({color:2365986,roughness:.75,metalness:.05}),y=c,v=r):x.level===2?(T=a,b=a,y=a,v=s):x.level===3?(T=s,b=r,y=r,v=s):x.level===4?(T=s,b=n,y=r,v=n):x.level===5?(T=t,b=e,y=n,v=n):x.level===6?(T=e,b=e,y=t,v=l):x.level===7?(T=r,b=s,y=r,v=h):x.level===8?(T=e,b=t,y=t,v=n):x.level===9?(T=e,b=new te({color:14208998,roughness:.45,metalness:.02}),y=t,v=n):x.level===10&&(T=e,b=e,y=e,v=n);let I=E?1.7:.95,S=new A(new Be(I*2.1,.22,I*2.1),u);S.position.y=-.62,f.add(S);let U=new A(new Be(I*1.8,.16,I*1.8),u);U.position.y=-.43,f.add(U);let O=new A(new fe(I*.78,I*.86,.42,24),x.level===1||x.level===7?p:u);O.position.y=-.14,f.add(O);let B=new A(new vt(I*.84,.045,8,28),v);B.rotation.x=Math.PI/2,B.position.y=-.14,f.add(B);let q=new A(new vt(I*.8,.05,8,28),M);q.rotation.x=Math.PI/2,q.position.y=.08,f.add(q);let H=new Ge;H.scale.setScalar(E?1.38:1.08);for(let Z of[-1,1]){let $=m(.15,.13,.55,T);$.position.set(Z*.17,.72,Z===1?.04:-.02),H.add($);let le=m(.12,.08,.55,T);le.position.set(Z*.18,.3,Z===1?.06:-.03),H.add(le);let he=new A(new Be(.16,.08,.34),T);he.position.set(Z*.18,.05,.06),H.add(he);let ee=new A(new vt(.08,.015,6,10),v);ee.rotation.x=Math.PI/2,ee.position.set(Z*.18,.12,0),H.add(ee)}let k=new A(new Me(.3,16,12),T);k.scale.set(1.05,.7,.8),k.position.y=1.08,H.add(k);let W=[new Fe(.24,0),new Fe(.27,.12),new Fe(.25,.28),new Fe(.31,.46),new Fe(.36,.62),new Fe(.34,.74),new Fe(.22,.82),new Fe(.12,.86)],G=new A(new ma(W,20),T);G.scale.z=.72,G.position.y=1.12,H.add(G);for(let Z of[-1,1]){let $=new A(new Me(.15,12,10),T);$.scale.set(1.1,.75,.55),$.position.set(Z*.15,1.66,.17),H.add($)}let Y=new A(new Me(.16,10,8),T);Y.scale.set(.9,1.2,.45),Y.position.set(0,1.36,.15),H.add(Y);let J=new A(new fe(.1,.12,.18,10),T);J.position.y=2.02,H.add(J);let ue=new A(new Me(.25,18,14),T);ue.scale.set(.92,1.12,1),ue.position.y=2.28,H.add(ue);let _e=new A(new Me(.17,12,10),T);_e.scale.set(.95,.8,.9),_e.position.set(0,2.14,.06),H.add(_e);let Ne=new A(new Tt(.045,.13,6),T);Ne.rotation.x=Math.PI/2+.3,Ne.position.set(0,2.27,.25),H.add(Ne);let ie=new A(new Be(.3,.05,.08),T);ie.position.set(0,2.36,.2),H.add(ie);let ce=new A(new Me(.265,14,10,0,Math.PI*2,0,Math.PI*.62),y);ce.position.set(0,2.31,-.03),ce.rotation.x=-.25,H.add(ce);for(let Z of[-1,1]){let $=new A(new Me(.16,12,10),T);$.position.set(Z*.4,1.86,0),H.add($)}let Ae=m(.1,.085,.42,T);Ae.position.set(-.47,1.58,.02),Ae.rotation.z=.18,H.add(Ae);let Ce=m(.08,.065,.4,T);Ce.position.set(-.56,1.2,.16),Ce.rotation.x=-.55,H.add(Ce);let we=new A(new Me(.085,10,8),T);we.scale.set(.8,1.1,.6),we.position.set(-.58,.98,.32),H.add(we);let ke=m(.1,.085,.4,T);ke.position.set(.5,1.72,.05),ke.rotation.z=-.9,H.add(ke);let ht=m(.08,.065,.42,T);ht.position.set(.72,1.98,.16),ht.rotation.z=-.15,H.add(ht);let tt=new A(new Me(.085,10,8),T);if(tt.position.set(.76,2.22,.2),H.add(tt),x.level===6||x.level===8||x.level===9){let Z=new A(new fe(.3,.5,1.75,22,1,!0),b);Z.material.side=Ft,Z.position.y=.95,H.add(Z);let $=new A(new fe(.37,.31,.62,20,1,!0),b);$.scale.z=.8,$.position.y=1.55,H.add($);for(let he=0;he<10;he++){let ee=he/10*Math.PI*2,pe=new A(new fe(.025,.04,1.7,6),b);pe.position.set(Math.cos(ee)*.41,.95,Math.sin(ee)*.41),pe.rotation.z=-Math.cos(ee)*.11,pe.rotation.x=Math.sin(ee)*.11,H.add(pe)}let le=new A(new vt(.33,.035,6,20),v);le.rotation.x=Math.PI/2,le.scale.z=.82,le.position.y=1.3,H.add(le)}else{let Z=new A(new fe(.32,.46,.62,18,1,!0),b);Z.material.side=Ft,Z.position.y=.86,H.add(Z);for(let he=0;he<8;he++){let ee=he/8*Math.PI*2,pe=new A(new Be(.05,.58,.06),b);pe.position.set(Math.cos(ee)*.4,.86,Math.sin(ee)*.4),H.add(pe)}let $=new A(new vt(.3,.09,8,18,Math.PI*1.1),b);$.rotation.x=Math.PI/2,$.rotation.z=.6,$.position.set(-.08,1.78,.02),$.scale.z=.8,H.add($);let le=new A(new vt(.31,.035,6,18),v);le.rotation.x=Math.PI/2,le.position.y=1.16,H.add(le)}let Oe=(Z,$,le,he,ee,pe)=>{let Te=new A(new fe(ee,ee,he,10),pe);return Te.position.set(Z,$,le),H.add(Te),Te};if(x.level===1){let Z=new A(new Me(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);Z.position.set(0,2.36,-.05),Z.scale.set(1,1.15,1.05),H.add(Z);let $=new A(new fe(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);$.material.side=Ft,$.position.set(0,1.05,-.05),H.add($);let le=new te({color:16726554,emissive:16722440,emissiveIntensity:3});for(let ee of[-.09,.09]){let pe=new A(new Me(.04,8,6),le);pe.position.set(ee,2.3,.22),H.add(pe)}Oe(.78,1.55,.22,2.9,.035,r);let he=new A(new Be(.34,.05,.05),r);he.position.set(.78,2.95,.22),H.add(he);for(let ee of[-.15,.15]){let pe=new A(new fe(.022,.022,.42,6),r);pe.position.set(.78+ee,3.16,.22),H.add(pe);let Te=new A(new Tt(.04,.16,6),M);Te.position.set(.78+ee,3.44,.22),H.add(Te)}}else if(x.level===2){let Z=new A(new Tt(.2,.5,10),y);Z.rotation.x=Math.PI,Z.position.set(0,2,.17),H.add(Z);let $=new A(new vt(.24,.04,8,18),v);$.rotation.x=Math.PI/2,$.position.y=2.5,H.add($);for(let he=0;he<5;he++){let ee=-.9+he*.45,pe=new A(new Tt(.035,.2,5),v);pe.position.set(Math.sin(ee)*.24,2.6,Math.cos(ee)*.24),H.add(pe)}Oe(.78,1.6,.22,3.1,.035,v);let le=new A(new Be(.5,.05,.05),v);le.position.set(.78,3.05,.22),H.add(le);for(let he of[-.22,0,.22]){let ee=new A(new fe(.02,.02,.36,6),v);ee.position.set(.78+he,3.24,.22),H.add(ee);let pe=new A(new Tt(.04,.18,6),v);pe.position.set(.78+he,3.5,.22),H.add(pe)}}else if(x.level===3){let Z=new A(new fe(.38,.3,.7,18),s);Z.scale.z=.78,Z.position.y=1.55,H.add(Z);let $=new A(new Me(.29,16,12),s);$.scale.set(1,1.15,1.05),$.position.y=2.32,H.add($);let le=new A(new Be(.06,.26,.06),s);le.position.set(0,2.24,.28),H.add(le);for(let rt of[-.13,.13]){let xt=new A(new Be(.08,.24,.18),s);xt.position.set(rt,2.2,.18),H.add(xt)}let he=new A(new Be(.08,.12,.5),s);he.position.set(0,2.64,-.02),H.add(he);let ee=new A(new Me(.2,12,8),new te({color:9313302,roughness:.85}));ee.scale.set(.35,.9,1.9),ee.position.set(0,2.78,-.06),H.add(ee);let pe=new A(new Me(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);pe.rotation.x=Math.PI/2,pe.scale.z=.35,pe.position.set(-.66,1.25,.34),H.add(pe);let Te=new A(new Me(.1,10,8),n);Te.position.set(-.66,1.25,.55),H.add(Te),Oe(.8,1.7,.22,3.2,.028,r);let $e=new A(new Tt(.07,.36,8),s);$e.position.set(.8,3.45,.22),H.add($e)}else if(x.level===4){let Z=new A(new fe(.42,.42,.04,20),v);Z.position.y=2.5,H.add(Z);let $=new A(new Me(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);$.position.y=2.5,H.add($);for(let he of[-1,1]){let ee=new A(new Me(.16,10,6),e);ee.scale.set(1.6,.25,.6),ee.position.set(he*.36,2.6,-.02),ee.rotation.z=he*-.5,H.add(ee);let pe=new A(new Me(.08,8,6),e);pe.scale.set(1.6,.25,.6),pe.position.set(he*.26,.16,-.08),H.add(pe)}Oe(.78,1.55,.22,2.4,.028,v);let le=new A(new Me(.08,10,8),v);le.position.set(.78,2.78,.22),H.add(le);for(let he of[-1,1]){let ee=new A(new vt(.09,.022,6,12,Math.PI*1.5),v);ee.position.set(.78+he*.05,2.55,.22),ee.rotation.y=he*.6,H.add(ee)}}else if(x.level===5){for(let he=0;he<9;he++){let ee=-.2+he/8*(Math.PI+.4),pe=new A(new Tt(.035,.34,5),M);pe.position.set(Math.cos(ee)*.36,2.34+Math.sin(ee)*.36,-.08),pe.rotation.z=ee-Math.PI*.5,H.add(pe)}let Z=new A(new vt(.25,.03,6,18),n);Z.rotation.x=Math.PI/2,Z.position.y=2.46,H.add(Z);let $=new Ge;for(let he of[-1,1]){let ee=new A(new vt(.2,.025,6,12,Math.PI),v);ee.rotation.z=he>0?-Math.PI/2:Math.PI/2,ee.position.x=he*.02,$.add(ee)}let le=new A(new Be(.42,.03,.03),v);le.position.y=.2,$.add(le);for(let he=-2;he<=2;he++){let ee=new A(new fe(.005,.005,.36,4),l);ee.position.set(he*.06,.02,0),$.add(ee)}$.position.set(-.6,1.1,.34),H.add($)}else if(x.level===6){let Z=new A(new vt(.18,.035,8,16,Math.PI*1.3),l);Z.position.set(0,2.62,.02),Z.rotation.z=-Math.PI*.65,H.add(Z);let $=new A(new vt(.62,.028,8,20,Math.PI*1.2),v);$.position.set(.72,1.55,.3),$.rotation.z=-Math.PI*.6,H.add($);let le=new A(new fe(.006,.006,1.15,4),l);le.position.set(.5,1.55,.3),H.add(le);let he=new A(new fe(.08,.07,.6,10),r);he.position.set(-.2,1.6,-.28),he.rotation.z=.4,H.add(he)}else if(x.level===7){let Z=new A(new Tt(.2,.46,10),y);Z.rotation.x=Math.PI,Z.position.set(0,2.02,.17),H.add(Z);let $=new A(new fe(.22,.27,.16,12),r);$.position.y=2.52,H.add($),Oe(.78,2,.22,1.2,.03,new te({color:5913118,roughness:.7}));let le=new A(new Be(.5,.22,.22),h);le.position.set(.78,2.64,.22),H.add(le);let he=new A(new Be(.4,.3,.3),h);he.position.set(-.72,.2,.3),H.add(he);let ee=new A(new Be(.8,.14,.28),h);ee.position.set(-.72,.42,.3),H.add(ee);let pe=new A(new Tt(.1,.3,8),h);pe.rotation.z=Math.PI/2,pe.position.set(-1.22,.42,.3),H.add(pe)}else if(x.level===8){let Z=new A(new Me(.28,16,12),n);Z.scale.set(1,1.05,1.1),Z.position.set(0,2.4,-.08),H.add(Z);let $=new A(new Me(.2,12,8),new te({color:2838428,roughness:.8}));$.scale.set(.3,.8,1.8),$.position.set(0,2.72,-.12),H.add($);let le=new A(new fe(.5,.5,.06,24),n);le.rotation.x=Math.PI/2,le.position.set(-.66,1.2,.34),H.add(le);let he=new A(new Me(.14,10,8),r);he.scale.z=.5,he.position.set(-.66,1.2,.39),H.add(he);let ee=new Ge,pe=new A(new Me(.15,12,10),t);pe.scale.set(.85,1.3,.85),ee.add(pe);let Te=new A(new Me(.11,10,8),t);Te.position.y=.2,ee.add(Te);for(let $e of[-.05,.05]){let rt=new A(new Tt(.03,.08,5),t);rt.position.set($e,.31,0),ee.add(rt);let xt=new A(new Me(.03,6,6),M);xt.position.set($e,.21,.09),ee.add(xt)}ee.position.set(.74,2.36,.2),H.add(ee)}else if(x.level===9){let Z=new A(new fe(.27,.22,.3,16),n);Z.position.y=2.62,H.add(Z);let $=new A(new Me(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);$.position.set(0,2.34,-.08),$.scale.set(1.05,1.1,1.1),H.add($);for(let ee=-4;ee<=4;ee++){let pe=ee*.24,Te=new A(new Me(.1,8,6),ee%2===0?a:n);Te.scale.set(.55,2.6,.18),Te.position.set(Math.sin(pe)*.62,1.95+Math.cos(pe)*.36,-.34),Te.rotation.z=-pe,H.add(Te);let $e=new A(new Me(.045,6,6),new te({color:1912698,roughness:.3,metalness:.3}));$e.position.set(Math.sin(pe)*.84,1.95+Math.cos(pe)*.5,-.33),H.add($e)}let le=Oe(.78,1.5,.22,2.5,.028,n),he=new A(new Me(.09,8,6),n);he.scale.y=1.4,he.position.set(.78,2.8,.22),H.add(he)}else if(x.level===10){let Z=new A(new Be(1.7,2.6,.22),e);Z.position.set(0,1.4,-.62),H.add(Z);let $=new A(new Be(1.86,.18,.3),n);$.position.set(0,2.76,-.62),H.add($);for(let Te of[-1,1]){let $e=new A(new fe(.09,.11,1.2,10),e);$e.position.set(Te*.85,.7,-.1),H.add($e);let rt=new A(new Me(.12,10,8),n);rt.position.set(Te*.85,1.36,-.1),H.add(rt);let xt=new A(new Be(.16,.1,.9),e);xt.position.set(Te*.85,1.25,-.2),H.add(xt)}let le=new A(new Tt(.22,.62,12),e);le.rotation.x=Math.PI,le.position.set(0,1.98,.17),H.add(le);for(let Te=0;Te<3;Te++){let $e=new A(new Me(.07,8,6),e);$e.position.set((Te-1)*.1,1.78-(Te===1?.08:0),.2),H.add($e)}let he=new A(new vt(.25,.035,6,18),n);he.rotation.x=Math.PI/2,he.position.y=2.48,H.add(he);let ee=new ui;ee.moveTo(0,.55),ee.lineTo(-.16,.05),ee.lineTo(-.04,.05),ee.lineTo(-.14,-.55),ee.lineTo(.18,.02),ee.lineTo(.05,.02),ee.lineTo(.16,.55),ee.closePath();let pe=new A(new di(ee,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),M);pe.position.set(.8,2.55,.22),pe.rotation.z=-.2,H.add(pe)}f.add(H),this.scene.add(f),this.godStatueGroups.push({group:f,baseY:_,glowMat:M,level:x.level,fig:H})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new Ge,this.zeusCrownGroup.position.set(Ct(197),1.35,It(66));let e=new te({color:16771189,emissive:new Ke(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new A(new vt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new A(new Tt(.22,.95,6),e);a.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(a)}this.scene.add(this.zeusCrownGroup);let n=new as({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let o=0;o<=10;o++)r.push(new z((s-1)*4+(Math.random()-.5)*2.2,4.5-o*.25,It(40+o*32)));let a=new cr(new tn().setFromPoints(r),n.clone());this.scene.add(a),this.lightningBolts.push(a)}}buildPegasus(){this.pegasusGroup=new Ge;let e=new te({color:16183782,roughness:.32,metalness:.02}),t=new te({color:16769658,emissive:new Ke(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new te({color:16512746,roughness:.45,metalness:0,side:Ft}),s=new A(new dn(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new A(new Me(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let a=new A(new fe(.24,.38,1.05,10),e);a.position.set(0,.62,-1.05),a.rotation.x=.52,this.pegasusGroup.add(a);let o=new A(new Me(.26,16,12),e);o.scale.set(.8,.8,1.5),o.position.set(0,1.02,-1.48),o.rotation.x=.32,this.pegasusGroup.add(o);let c=new A(new Me(.16,12,8),e);c.scale.set(.85,.75,1.2),c.position.set(0,.9,-1.82),this.pegasusGroup.add(c);for(let g of[-1,1]){let f=new A(new Tt(.06,.24,6),e);f.position.set(g*.12,1.3,-1.36),f.rotation.x=-.2,this.pegasusGroup.add(f);let E=new A(new Me(.035,8,6),new te({color:2760984,roughness:.2}));E.position.set(g*.19,1.08,-1.55),this.pegasusGroup.add(E)}for(let g=0;g<5;g++){let f=new A(new Me(.12,8,6),g%2?t:e);f.scale.set(.45,1.6,.9),f.position.set(0,.95-g*.1,-.72-g*.12),f.rotation.x=.7,this.pegasusGroup.add(f)}let l=new fe(.1,.08,.85,8),h=new fe(.09,.11,.16,8),d=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[g,f,E,_]of d){let M=new A(l,e);M.position.set(g,f,E),M.rotation.x=_;let T=new A(h,t);T.position.y=-.44,M.add(T),this.pegasusGroup.add(M)}this.pegasusTail=new Ge,this.pegasusTail.position.set(0,.1,.92);let u=new A(new Me(.22,10,8),e);u.scale.set(.8,.7,3.2),u.rotation.x=Math.PI*.62,u.position.set(0,-.18,.62),this.pegasusTail.add(u),this.pegasusGroup.add(this.pegasusTail);let p=g=>{let f=new Ge;f.position.set(g*.36,.36,-.25);for(let M=0;M<4;M++){let T=1.65-M*.14,b=new A(new Me(.5,10,6),n);b.scale.set(T,.07,.36),b.position.set(g*(T*.5),0,M*.28-.25),b.rotation.y=g*(-.12-M*.08),f.add(b)}let E=new A(new Be(1.75,.13,.16),t);E.position.set(g*.85,.04,-.36),f.add(E);let _=new Ge;_.position.set(g*1.62,0,-.2);for(let M=0;M<5;M++){let T=1.85-M*.22,b=new A(new Me(.5,10,6),M===0?t:n);b.scale.set(T,.055,.3),b.position.set(g*(T*.5),0,M*.24-.15),b.rotation.y=g*(-.2-M*.12),_.add(b)}return f.add(_),this.pegasusGroup.add(f),{inner:f,outer:_}},m=p(-1),x=p(1);this.pegasusWingLInner=m.inner,this.pegasusWingLOuter=m.outer,this.pegasusWingRInner=x.inner,this.pegasusWingROuter=x.outer,this.pegasusAuraLight=new Ci(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(Ct(260),3.4,It(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new te({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new te({color:16769126,emissive:new Ke(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Me(9.5*gn,40,28),t=new wn(9.5*gn*1.15,16);t.rotateX(-Math.PI/2);let n=new gt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new A(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let a=new A(t,n);a.position.y=.03,a.visible=!1,this.scene.add(a),this.ballShadowPool.push(a)}}placeBeam(e,t,n,s,r,a,o,c,l){let h=r-t,d=a-n,u=o-s,p=Math.max(.2,Math.hypot(h,d,u));e.visible=!0,e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.scale.set(c,p,l),e.quaternion.setFromUnitVectors(new z(0,1,0),new z(h/p,d/p,u/p))}buildGodPowerFX(){let e=(r,a)=>new gt({color:r,transparent:!0,opacity:a,blending:Dt,depthWrite:!1,side:Ft});this.attackBeamMat=e(6221567,.9),this.attackBeam=new A(new fe(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new A(new fe(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new A(new Me(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new Ge;let t=new gt({color:14221298,transparent:!0,opacity:.95,blending:Dt,depthWrite:!1}),n=new A(new fe(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new A(new Tt(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new gt({color:14089215,transparent:!0,opacity:.95,blending:Dt,depthWrite:!1}),this.attackBolt=new A(new fe(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new Ci(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new tn;t.setAttribute("position",new yn(this.powerPos,3)),t.setAttribute("pcolor",new yn(this.powerCol,3)),t.setAttribute("psize",new yn(this.powerSize,1)),t.setAttribute("palpha",new yn(this.powerAlpha,1));let n=new ni({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:Dt});this.powerPts=new ia(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(c,l)=>new gt({color:c,transparent:!0,opacity:l,blending:Dt,depthWrite:!1,side:Ft});this.powerJetMat=new gt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Ft}),this.powerJet=new A(new fe(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new gt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:Dt}),this.powerJetCore=new A(new fe(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let c=0;c<4;c++){let l=s(r[c],.55-c*.06);this.powerFlameMats.push(l)}for(let c=0;c<28;c++){let l=c%4,h=new A(new Tt(1,1,9,1,!0),this.powerFlameMats[l]);h.visible=!1,h.renderOrder=21+l,this.scene.add(h),this.powerFlames.push(h)}for(let c=0;c<4;c++){let l=new gt({color:c%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Ft,blending:Dt}),h=new A(new Yt(1,.22,24,1),l);h.visible=!1,h.renderOrder=22,this.scene.add(h),this.powerRibbons.push(h),this.powerRibbonMats.push(l)}this.powerShieldMat=s(16765286,.8),this.powerShield=new A(new vt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let a=48;this.powerBoltPos=new Float32Array(a*3);let o=new tn;o.setAttribute("position",new yn(this.powerBoltPos,3)),this.powerBoltGlowMat=new as({color:5032191,transparent:!0,opacity:.55,blending:Dt,depthWrite:!1}),this.powerBoltGlow=new hr(o,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new as({color:15924991,transparent:!0,opacity:1,blending:Dt,depthWrite:!1}),this.powerBoltLine=new hr(o,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new A(new fe(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,a,o){let c=r-t,l=a-n,h=o-s;e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.quaternion.setFromUnitVectors(new z(0,1,0),new z(c,l,h).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=Ct(t.originX),a=It(t.originY),o=n===10?5:4.4,c=Ct(t.targetX),l=It(t.targetY),h=1,d=t.phase==="charge",u=t.progress;!d&&(n===2||n===4||n===6)&&(c=Ct(t.projX),n===6&&(l=It(t.projY)));let p=d?.12:Math.min(1,.25+u*3),m=r+(c-r)*p,x=o+(h-o)*p,g=a+(l-a)*p,f=d?.8:Math.max(.2,1-Math.max(0,u-.6)*2),E=m-r,_=g-a,M=Math.max(.001,Math.hypot(E,_)),T=-_/M,b=E/M,y=i.POWER_N,v=0,I=(H,k,W,G,Y,J,ue,_e)=>{v>=y||(this.powerPos[v*3]=H,this.powerPos[v*3+1]=k,this.powerPos[v*3+2]=W,this.powerCol[v*3]=G,this.powerCol[v*3+1]=Y,this.powerCol[v*3+2]=J,this.powerSize[v]=ue,this.powerAlpha[v]=_e,v++)},S=(H,k)=>{let W=Math.sin(H*12.9898+k*78.233)*43758.5453;return W-Math.floor(W)},U=n===1||n===3||n===5||n===7;if(U){let k=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let G=0;G<7;G++){let Y=G/7,J=Math.min(1,(G+1.6)/7);for(let ue=0;ue<4;ue++){let _e=this.powerFlames[G*4+ue],Ne=.8+.2*Math.sin(s*23+G*1.7+ue)+.08*Math.sin(s*41+G*3.1),ie=Math.sin(s*13+G*2.2+ue)*.18*(Y+.3),ce=r+(m-r)*Y,Ae=o+(x-o)*Y+Math.sin(s*9+G)*.12,Ce=a+(g-a)*Y,we=r+(m-r)*J,ke=o+(x-o)*J,ht=a+(g-a)*J;this.orientAlong(_e,ce+T*ie,Ae,Ce+b*ie,we+T*ie,ke,ht+b*ie);let tt=Math.max(.3,Math.hypot(we-ce,ke-Ae,ht-Ce)),ut=(.55+J*1.25)*(1-ue*.22)*Ne;_e.scale.set(ut,tt,ut),_e.visible=p>.05}}for(let G=0;G<4;G++){this.powerFlameMats[G].opacity=(.5-G*.05)*f;let Y=new Ke(this.powerFlameMats[G].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let W=d?30:150;for(let G=0;G<W;G++){let Y=.55+S(G,1)*.6,J=(s*Y+S(G,2))%1,ue=.25+J*1.3,_e=(S(G,3)-.5)*2*ue,Ne=(S(G,4)-.5)*2*ue,ie=J*J*(1.2+S(G,5)*2.2),ce=r+(m-r)*J+T*_e*.7+Ne*.3,Ae=a+(g-a)*J+b*_e*.7,Ce=o+(x-o)*J+ie+(S(G,6)-.5)*.6,we=1-J,ke=n===7&&S(G,7)>.6;I(ce,Ce,Ae,1,ke?.95:.45+we*.5,ke?.6:.08+we*.25,(ke?.35:.55)+S(G,8)*.5,(.9-J*.6)*f)}if(!d&&u>.2)for(let G=0;G<40;G++){let Y=S(G,9)*Math.PI*2,J=(s*2.2+S(G,10))%1*2.6;I(c+Math.cos(Y)*J,h+J*.6+S(G,11)*1.2,l+Math.sin(Y)*J,1,.55+S(G,12)*.4,.15,.7+S(G,13)*.6,.8*f)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,o,a,m,x,g,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,o+.05,a,m,x+.05,g,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*f,this.powerJetCoreMat.opacity=.8*f);let H=d?30:170;for(let k=0;k<H;k++){let W=.8+S(k,1)*.7,G=(s*W+S(k,2))%1,Y=S(k,3)>.45,J=.3+G*1.1,ue=(S(k,4)-.5)*2*J,_e=Math.sin(G*Math.PI)*(.4+S(k,5)*1),Ne=r+(m-r)*G+T*ue,ie=a+(g-a)*G+b*ue,ce=o+(x-o)*G+_e+(S(k,6)-.5)*.5;Y?I(Ne,ce,ie,.92,.98,1,.5+S(k,7)*.6,(.85-G*.3)*f):I(Ne,ce,ie,.25,.65+S(k,8)*.25,1,.6+S(k,7)*.7,(.8-G*.3)*f)}if(!d)for(let k=0;k<50;k++){let W=S(k,9)*Math.PI*2,G=(s*1.8+S(k,10))%1,Y=G*3,J=h+Math.sin(G*Math.PI)*(1.5+S(k,11)*1.5);I(c+Math.cos(W)*Y,J,l+Math.sin(W)*Y*.8,.85,.95,1,.55+S(k,12)*.6,(1-G)*f)}}else if(n===4){let H=Math.max(.3,Math.hypot(m-r,g-a));for(let k=0;k<this.powerRibbons.length;k++){let W=this.powerRibbons[k];this.orientAlong(W,r,o-.6+k*.4,a,m,x+.2+k*.25,g),W.rotateY(Math.PI/2+k*.8+s*(3+k)),W.scale.set(H,1+k*.3,1);let G=W.geometry.getAttribute("position");for(let Y=0;Y<G.count;Y++){let J=G.getX(Y);G.setZ(Y,Math.sin(J*9+s*14+k*1.6)*.45)}G.needsUpdate=!0,W.visible=p>.05,this.powerRibbonMats[k].opacity=.5*f}for(let k=0;k<(d?20:90);k++){let W=(s*1.3+S(k,2))%1,G=W*14+k,Y=.4+W*1;I(r+(m-r)*W+Math.cos(G)*Y*T,o+(x-o)*W+Math.sin(G)*Y,a+(g-a)*W+Math.cos(G)*Y*b,.9,1,.96,.35+S(k,3)*.3,.6*f)}}else if(n===6){if(!d){this.attackArrow.visible=!0,this.attackArrow.position.set(c,1.7,l),this.attackArrow.scale.setScalar(1.6);let H=c-r,k=l-a;this.attackArrow.rotation.y=Math.atan2(-k,H)+Math.PI,this.placeBeam(this.powerArrowTrail,r,o,a,c,1.7,l,1,1),this.powerArrowTrailMat.opacity=.45*f}for(let H=0;H<(d?16:70);H++){let k=d?S(H,1)*.15:S(H,1),W=.4+.6*Math.abs(Math.sin(s*9+H));I(r+(c-r)*k+(S(H,2)-.5)*.6,o+(1.7-o)*k+(S(H,3)-.5)*.6,a+(l-a)*k+(S(H,4)-.5)*.6,.85,1,.95,.25+S(H,5)*.35,W*.8*f)}}else if(n===8){let H=Ct(197),k=It(525);this.powerShield.visible=!0,this.powerShield.position.set(H,.6,k+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let W=d?.5+u*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(W*1.25,W,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*f;for(let G=0;G<80;G++){let Y=Math.PI*.025+S(G,1)*Math.PI*.95,J=2.4*W+(S(G,2)-.5)*.5;I(H+Math.cos(Y)*J*1.25,.6+Math.sin(Y)*J,k+.4+(S(G,3)-.5)*.4,1,.85,.4,.3+S(G,4)*.4,(.5+.5*Math.sin(s*8+G))*f)}}else if(n===9){let H=d?r:c,k=d?a:l,W=d?o:1.8;for(let G=0;G<200;G++){let Y=S(G,1),J=Y*Math.PI*7+s*(5+S(G,2)*3)+G*.3,ue=(.3+Y*3)*(d?.5:1),_e=S(G,3)>.6,Ne=H+Math.cos(J)*ue,ie=k+Math.sin(J)*ue,ce=W+(Y-.3)*3.2+Math.sin(s*6+G)*.15;_e?I(Ne,ce,ie,1,.82,.35,.35+S(G,4)*.4,.85*f):I(Ne,ce,ie,.72,.35,1,.5+S(G,4)*.6,.8*f)}}else if(n===10){let k=Math.sin(s*47)>-.6?1:.35,W=r,G=o+2,Y=a,J=d?r+(c-r)*.2:c,ue=d?a+(l-a)*.2:l,_e=d?o:h,Ne=0,ie=[];for(let ce=0;ce<14;ce++){let Ae=(ce+1)/14,Ce=ce===13?0:1.1,we=Math.floor(s*24),ke=r+(J-r)*Ae+(S(ce,we)-.5)*2*Ce,ht=a+(ue-a)*Ae+(S(ce+50,we)-.5)*2*Ce,tt=q(o,_e,Ae)+(ce===13?0:(S(ce+90,we)-.5)*.8);this.powerBoltPos[Ne++]=W,this.powerBoltPos[Ne++]=G,this.powerBoltPos[Ne++]=Y,this.powerBoltPos[Ne++]=ke,this.powerBoltPos[Ne++]=tt,this.powerBoltPos[Ne++]=ht,ce>2&&ce<12&&ce%3===0&&ie.push(ke,tt,ht,ce),W=ke,G=tt,Y=ht}for(let ce=0;ce<ie.length&&Ne<this.powerBoltPos.length-12;ce+=4){let Ae=ie[ce],Ce=ie[ce+1],we=ie[ce+2],ke=ie[ce+3];for(let ht=0;ht<3;ht++){let tt=Ae+(S(ke+ht,ce)-.3)*2.2,ut=Ce-.8-S(ht,ke)*.6,Oe=we+(S(ke+ht+7,ce)-.5)*2.2;this.powerBoltPos[Ne++]=Ae,this.powerBoltPos[Ne++]=Ce,this.powerBoltPos[Ne++]=we,this.powerBoltPos[Ne++]=tt,this.powerBoltPos[Ne++]=ut,this.powerBoltPos[Ne++]=Oe,Ae=tt,Ce=ut,we=Oe}}for(;Ne<this.powerBoltPos.length;)this.powerBoltPos[Ne]=W,Ne++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=k*f,this.powerBoltGlowMat.opacity=.55*k*f;for(let ce=0;ce<60;ce++){let Ae=S(ce,1);I(r+(J-r)*Ae+(S(ce,2)-.5)*2.4,q(o,_e,Ae)+(S(ce,3)-.5)*2,a+(ue-a)*Ae+(S(ce,4)-.5)*2.4,.75,.92,1,.3+S(ce,5)*.4,k*f*S(ce,6))}}for(let H=v;H<y;H++)this.powerAlpha[H]=0;let O=this.powerPts.geometry;O.getAttribute("position").needsUpdate=!0,O.getAttribute("pcolor").needsUpdate=!0,O.getAttribute("psize").needsUpdate=!0,O.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let B=this.powerPts.material;B.uniforms.uScale.value=700,this.attackLight.position.set(d?r:c,d?o:3,d?a:l),this.attackLight.intensity=(d?40:80)*f,this.attackLight.color.setHex(U?16742954:n===2?4245759:n===9?12611839:14678271);function q(H,k,W){return H+(k-H)*W}}buildSisyphus(){let e=new te({color:14471096,roughness:.5,metalness:.02}),t=new te({color:11116687,roughness:.78,metalness:.02}),n=new te({color:10129535,roughness:.85}),s=new te({color:11569733,roughness:.38,metalness:.85}),r=new Ge,a=776*.5;r.position.set(Ct(a),0,It(2470));let o=new Ge;r.add(o);let c=new A(new fe(.42,.5,.5,10),t);c.position.y=1.25,o.add(c);let l=new A(new fe(.62,.42,1.15,12),e);l.position.y=2,o.add(l);let h=new A(new fe(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);h.position.y=2.05,h.rotation.y=.6,o.add(h);let d=new A(new fe(.5,.66,.8,12,1,!0),t);d.position.y=.95,o.add(d);let u=new A(new vt(.47,.07,6,16),s);u.rotation.x=Math.PI/2,u.position.y=1.45,o.add(u);let p=new A(new Me(.36,14,12),e);p.position.y=2.85,o.add(p);let m=new A(new Me(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);m.position.y=2.9,o.add(m);let x=new A(new Tt(.22,.42,8),n);x.position.set(0,2.58,-.22),x.rotation.x=Math.PI,o.add(x);let g=y=>{let v=new Ge;v.position.set(y*.66,2.45,0);let I=new A(new dn(.19,.62,4,8),e);I.position.y=-.42,v.add(I);let S=new A(new dn(.16,.6,4,8),e);S.position.set(0,-.78,-.38),S.rotation.x=-.9,v.add(S);let U=new A(new Me(.17,8,8),e);return U.position.set(0,-.95,-.72),v.add(U),o.add(v),v};this.sisyphusArmL=g(-1),this.sisyphusArmR=g(1);let f=y=>{let v=new Ge;v.position.set(y*.24,1.1,0);let I=new A(new dn(.2,.8,4,8),e);I.position.y=-.55,v.add(I);let S=new A(new Be(.3,.14,.5),n);return S.position.set(0,-1.02,-.1),v.add(S),r.add(v),v};this.sisyphusLegL=f(-1),this.sisyphusLegR=f(1);let E=new te({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),_=new Ts(.95,2),M=_.getAttribute("position");for(let y=0;y<M.count;y++){let v=M.getX(y),I=M.getY(y),S=M.getZ(y),U=1+.09*Math.sin(v*7.1+I*3.3)*Math.cos(S*5.7-I*2.1)+.05*Math.sin(S*11+v*4);M.setXYZ(y,v*U,I*U*.92,S*U)}_.computeVertexNormals();let T=new A(_,E);T.position.set(0,1.05,-1.75),r.add(T);let b=new A(new fe(.8,.95,.18,14),new te({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=o}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,a=776*.5,o=n*.9,c=.12+n*.25;if(s>0){let d=1-s;o=-Math.sin(d*Math.PI)*2.4,c=.45-d*.15}else r>0&&(o=0,c=.1);this.sisyphusGroup.position.set(Ct(312),0,It(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-c,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let l=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=l,this.sisyphusLegR.rotation.x=-l;let h=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(h-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(h-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=zn[gs],t=new te({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new te({color:11565637,roughness:.38,metalness:.85}),s=new te({color:7168600,roughness:.42,metalness:.9}),r=new te({color:13616301,roughness:.8}),a=new Ge;a.position.set(Ct(e.x),0,It(e.y));let o=new A(new Jn(1,1),t);o.scale.set(.75,1.7,.6),o.position.set(0,1.6,-.55),a.add(o);let c=new Ge;c.position.set(0,0,.25);let l=new A(new fe(.3,.24,.95,10),n);l.position.y=1.75,c.add(l);let h=new A(new fe(.27,.34,.45,10),r);h.position.y=1.15,c.add(h);let d=new A(new Me(.24,12,10),n);d.position.y=2.45,c.add(d);let u=new A(new Me(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new te({color:2825234,roughness:.8}));u.position.y=2.48,c.add(u);for(let I of[-1,1]){let S=new A(new dn(.09,.7,3,6),n);S.position.set(I*.62,2.12,-.1),S.rotation.z=I*1.25,c.add(S);let U=new A(new dn(.11,.8,3,6),n);U.position.set(I*.14,.55,0),c.add(U)}for(let I=0;I<3;I++){let S=new A(new vt(.33,.045,6,14),s);S.rotation.x=Math.PI/2,S.rotation.y=.25*I,S.position.y=1.5+I*.26,c.add(S)}for(let I of[-1,1]){let S=new A(new fe(.035,.035,.7,6),s);S.position.set(I*.75,2.35,-.35),S.rotation.x=1.1,S.rotation.z=I*.5,c.add(S)}a.add(c),this.scene.add(a),this.prometheusGroup=a;let p=new te({color:4861462,roughness:.75,metalness:0}),m=new te({color:9068076,roughness:.7}),x=new te({color:14206884,roughness:.7}),g=new te({color:15909424,roughness:.4}),f=new Ge,E=new A(new Me(.28,10,8),p);E.scale.set(.8,.7,1.5),f.add(E);let _=new A(new Me(.17,12,10),x);_.position.set(0,.12,.42),f.add(_);let M=new A(new Me(.2,10,8),m);M.scale.set(.8,.7,1),M.position.set(0,-.08,.18),f.add(M);for(let I of[-1,1]){let S=new A(new Me(.035,6,6),new te({color:15909424,roughness:.3}));S.position.set(I*.1,.16,.52),f.add(S)}let T=new A(new Me(.2,8,6),x);T.scale.set(.9,.15,1.4),T.position.set(0,0,-.62),f.add(T);let b=new A(new Tt(.07,.24,6),g);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,f.add(b);let y=new A(new Be(.3,.04,.4),m);y.position.set(0,.02,-.55),f.add(y);let v=I=>{let S=new Ge;S.position.set(I*.18,.08,0);let U=new A(new Me(.36,10,6),p);U.scale.set(1.05,.1,.62),U.position.x=I*.38,S.add(U);for(let O=0;O<5;O++){let B=new A(new Me(.2,8,5),O%2?m:p);B.scale.set(1.9-O*.12,.07,.28),B.position.set(I*(.95+O*.02),-.01,.16-O*.09),B.rotation.y=I*(.1+O*.12),S.add(B)}return f.add(S),S};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(f),this.eagleGroup=f}updatePrometheus(e,t){let n=zn[gs],s=e.prometheusFlash||0,r=e.prometheusPeck||0,a=e.time,o=(Math.sin(a*1.3)+1)*.5,c=a*1.6,l=2.6-o*1.55-r*.4,h=Ct(n.x),d=It(n.y),u=h+Math.cos(c)*l,p=d+Math.sin(c)*l*.8,m=3.4-o*1.3+Math.sin(a*5)*.12+s*.8;this.eagleGroup.position.set(u,m,p),this.eagleGroup.rotation.y=-c+Math.PI;let x=Math.sin(a*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-x,this.eagleWingR.rotation.z=x,this.eagleGroup.rotation.x=o>.7?Math.sin(a*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(a*40)*.05*s:0}buildLabyrinthSink(){let e=new Ge;e.position.set(Ct(En.x),0,It(En.y));let t=En.r*gn,n=new A(new wn(t,28),new gt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new gt({color:14725184,transparent:!0,opacity:.95,blending:Dt,depthWrite:!1});let s=new A(new vt(t+.06,.07,8,32),new te({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let a=0;a<=60;a++){let o=a/60,c=o*Math.PI*5,l=t*(1-o*.9);r.push(new z(Math.cos(c)*l,.04,Math.sin(c)*l))}this.labyrinthSpiral=new A(new ti(new Ai(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new pr(.16,0);for(let t=0;t<56;t++){let n=new gt({color:16771200,transparent:!0,opacity:0}),s=new A(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}projVec=new z;projectPlayfield(e,t,n=0){let s=this.projVec.set(Ct(e),n,It(t));return s.project(this.camera),{x:(s.x*.5+.5)*this.lastW,y:(-s.y*.5+.5)*this.lastH,visible:s.z>-1&&s.z<1}}spawnBurst(e,t,n,s=8,r=3.5){for(let a=0;a<s;a++){let o=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,o.mesh.position.set(Ct(e),.7+Math.random()*.6,It(t));let c=Math.random()*Math.PI*2,l=2.2+Math.random()*5.2;o.vx=Math.cos(c)*l,o.vy=r+Math.random()*4.5,o.vz=Math.sin(c)*l,o.maxLife=.35+Math.random()*.32,o.life=o.maxLife;let h=o.mesh.material;h.color.setHex(n),h.opacity=1,o.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=st[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=It(e.camY),a=e.camPreset||"high";if(a!==this.camPresetNow&&(this.camPresetNow=a,this.camInit=!1),a==="high")this.camera.fov!==45&&(this.camera.fov=45,this.camera.updateProjectionMatrix()),this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.camSX=0;else{let u=a==="low",p=74;this.camera.fov!==p&&(this.camera.fov=p,this.camera.updateProjectionMatrix());let m=null;for(let v of e.balls)(!m||v.y<m.y)&&(m=v);let x=m?Ct(m.x):0,g=m?It(m.y):r+5,f=m?g*.9+r*.1:r,E=u?12.5:12,_=u?3.8:4.8,M=this.camInit?Math.min(1,t*(u?5.5:4.6)):1;this.camInit=!0;let T=x*(u?.42:.32);this.camSX+=(T-this.camSX)*M;let b=Math.min(f+E,It(2500)+12);this.camera.position.set(this.camSX+e.shakeX*.14,_,b+e.shakeY*.14);let y=f-(u?8:6);this.camera.lookAt(this.camSX*.7+e.shakeX*.06,u?1.2:.8,y)}{let u=new z;this.camera.getWorldDirection(u),this.camDebug.preset=a,this.camDebug.x=this.camera.position.x,this.camDebug.y=this.camera.position.y,this.camDebug.z=this.camera.position.z,this.camDebug.fov=this.camera.fov,this.camDebug.pitchDeg=Math.asin(Math.max(-1,Math.min(1,u.y)))*180/Math.PI}this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let u=0;u<this.realmGateMats.length;u++){let p=u===e.activeRealm-1;this.realmGateMats[u].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let u=0;u<e.flippers.length&&u<this.flipperGroups.length;u++)this.flipperGroups[u].rotation.y=-e.flippers[u].angle;for(let u=0;u<this.bumperMeshes.length;u++){let p=this.bumperMeshes[u],m=e.bumperFlash[u]||0,x=1+m*.16;p.group.scale.set(x,1+m*.12,x),p.ringMat.emissiveIntensity=1.25+m*3.8,p.capMat.emissiveIntensity=.8+m*3.2}for(let u=0;u<this.targetMeshes.length;u++){let p=this.targetMeshes[u],m=e.targetDown[u],x=e.targetFlash[u]||0,g=m?-.32:p.baseY;p.group.position.y+=(g-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+x*3.5}for(let u=0;u<this.slingMats.length;u++)this.slingMats[u].emissiveIntensity=1+(e.slingFlash[u]||0)*4;for(let u of this.boostMeshes)u.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let u=0;u<this.rampMats.length;u++){let p=e.rampFlash[u]||0;this.rampMats[u].emissiveIntensity=1.35+Math.sin(e.time*5.5+u)*.35+p*3.5}for(let u of this.zeusGateMats)u.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let u=0;u<this.godStatueGroups.length;u++){let p=this.godStatueGroups[u],m=e.godFlash[u]||0,x=e.activeRealm===p.level,g=e.godAttack,f=!!g&&g.level===p.level&&g.phase!=="idle",E=f&&g.phase==="charge",_=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+u)*.14+m*.25+(f?.55+(E?_*.35:.2):0),p.fig){let M=f?.32:0;p.fig.rotation.x+=(M-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(f?1.12+(E?_*.08:0):1)}p.glowMat.emissiveIntensity=(x?2.1:1.1)+m*3.2+(f?4.5+_*4:0),p.glowMat.emissive.setHex(E?16765514:st[p.level-1].primary)}for(let u=0;u<this.checkpointMeshes.length;u++){let p=this.checkpointMeshes[u],m=e.checkpointArmed[u],x=e.checkpointFlash[u]||0;p.bar.visible=m||x>.02,p.mat.opacity=m?.58+Math.sin(e.time*5+u)*.16:x*.9,p.mat.emissiveIntensity=(m?1.5:.4)+x*4}this.plungerRod.position.z=It(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let o=e.lightningFlash;this.summitLight.intensity=30+o*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,o));for(let u=0;u<this.lightningBolts.length;u++){let p=this.lightningBolts[u].material;p.opacity=o>.05?Math.min(1,o*(.7+.3*Math.sin(e.time*50+u*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(Ct(c.x),c.z,It(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let l=Math.sin(c.wingPhase)*(c.active?.72:.46),h=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-l,this.pegasusWingLOuter.rotation.z=-h,this.pegasusWingRInner.rotation.z=l,this.pegasusWingROuter.rotation.z=h,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);let d=null;for(let u=0;u<this.ballPool.length;u++){let p=this.ballPool[u],m=this.ballShadowPool[u];if(u<e.balls.length){let x=e.balls[u],g=x.z!==void 0&&x.z>.5?x.z:x.pegasusCarry?1.85:x.odysseyCarry?.92:9.5*gn;p.visible=!0;let f=!!e.quest&&e.quest.active;p.material=f?this.v14.heroMaterial():x.gold||x.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(Ct(x.x),g,It(x.y)),u===0&&!x.shooter&&(p.visible=!1),u===0&&(d={x:x.x,y:x.y,vx:x.vx,vy:x.vy,liftY:g,visible:!0}),m.visible=!0,m.position.set(Ct(x.x)+g*.18,.03,It(x.y)+g*.22)}else p.visible=!1,m.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v14.update(e.quest,e.time,t,d),this.v17.update(e.time,t,e.attractorLabyrinthReady!==!1);{let u=e.balls.find(p=>!p.shooter)??null;u&&d?this.achilles.update({x:u.x,y:u.y,vx:u.vx,vy:u.vy,liftY:d.liftY,visible:!0,dashing:!!e.achilles?.dashing,slashSeq:e.achilles?.slashSeq??0,swingSeq:e.achilles?.swingSeq??0,onRamp:!1},e.time,t):this.achilles.hide()}this.v12.update(e,t);for(let u of this.sparks){if(u.life<=0)continue;if(u.life-=t,u.life<=0){u.mesh.visible=!1;continue}u.vy-=12*t,u.mesh.position.x+=u.vx*t,u.mesh.position.y=Math.max(.1,u.mesh.position.y+u.vy*t),u.mesh.position.z+=u.vz*t,u.mesh.rotation.x+=8*t,u.mesh.rotation.y+=6*t;let p=u.life/u.maxLife;u.mesh.material.opacity=p,u.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var rp="wrath_quest_save_v13",ap="wrath_quest_mode_v13",oM=3.2,lM=1,op=100,hu=3,cM=2,xc=[{id:"might",name:"Olympian Might",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+base hit damage (${25+i*6} dmg)`},{id:"dash",name:"Blade Mastery",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+sword damage & faster slash cooldown (${Mc(i,0).toFixed(2)}s)`},{id:"hearts",name:"Aegis Hearts",icon:"\u2665",max:3,costs:[40,90,170],desc:i=>`+${i} starting heart${i===1?"":"s"} / drain shield`},{id:"midas",name:"Midas Touch",icon:"\u25C9",max:5,costs:[30,60,110,180,280],desc:i=>`+Drachma multiplier (x${(1+i*.25).toFixed(2)})`}];function hM(){return{drachmas:0,upgrades:{might:0,dash:0,hearts:0,midas:0},bestFloor:1,wins:0}}function Ls(){let i=hM();try{let e=window.localStorage.getItem(rp);if(!e)return i;let t=JSON.parse(e);if(t&&typeof t=="object"){Number.isFinite(t.drachmas)&&(i.drachmas=Math.max(0,Math.floor(t.drachmas))),Number.isFinite(t.bestFloor)&&(i.bestFloor=Math.max(1,Math.min(10,Math.floor(t.bestFloor)))),Number.isFinite(t.wins)&&(i.wins=Math.max(0,Math.floor(t.wins)));let n=t.upgrades||{};for(let s of xc){let r=n[s.id];Number.isFinite(r)&&(i.upgrades[s.id]=Math.max(0,Math.min(s.max,Math.floor(r))))}}}catch{}return i}function Ga(i){try{window.localStorage.setItem(rp,JSON.stringify(i))}catch{}}function uu(){try{return window.localStorage.getItem(ap)==="classic"?"classic":"quest"}catch{return"quest"}}function lp(i){try{window.localStorage.setItem(ap,i)}catch{}}function du(i,e){let t=xc.find(n=>n.id===i);return e>=t.max?null:t.costs[e]}var yc=[{id:"zeus",god:"ZEUS",name:"Chain Lightning",icon:"\u26A1",color:"#7fd8ff",short:"ZEUS",desc:"Hits arc to 2 nearby enemies for bonus damage"},{id:"poseidon",god:"POSEIDON",name:"Tidal Wave",icon:"\u{1F30A}",color:"#3fb8ff",short:"POSEIDON",desc:"Flipper hits release a shockwave damaging nearby foes"},{id:"ares",god:"ARES",name:"Fury",icon:"\u{1F525}",color:"#ff6a2a",short:"ARES",desc:"+40% ball damage and a fiery trail"},{id:"athena",god:"ATHENA",name:"Aegis",icon:"\u{1F6E1}",color:"#ffd166",short:"ATHENA",desc:"Bottom-drain Shield \u2014 saves the ball once per floor"},{id:"hermes",god:"HERMES",name:"Wings",icon:"\u{1FABD}",color:"#ffe27a",short:"HERMES",desc:"-30% Dash cooldown & stronger Dash strike"},{id:"apollo",god:"APOLLO",name:"Sunburst",icon:"\u2600",color:"#ffb733",short:"APOLLO",desc:"+50% Drachma drops & restores +1 Heart"}],Ds=[{floor:1,realm:"HADES",title:"UNDERWORLD",foes:["Shade","Shade","Shade"],boss:"Cerberus",bossIcon:"\u{1F415}",foeIcon:"\u{1F47B}"},{floor:2,realm:"POSEIDON",title:"ABYSSAL SEA",foes:["Sea Serpent","Sea Serpent","Sea Serpent"],boss:"Sea Serpent King",bossIcon:"\u{1F40D}",foeIcon:"\u{1F40D}"},{floor:3,realm:"ARES",title:"WAR FORGE",foes:["Warhound","Warhound","Warhound"],boss:"Cyclops",bossIcon:"\u{1F441}",foeIcon:"\u{1F43A}"},{floor:4,realm:"HERMES",title:"WIND LANES",foes:["Harpy","Harpy","Harpy"],boss:"Minotaur",bossIcon:"\u{1F402}",foeIcon:"\u{1F985}"},{floor:5,realm:"APOLLO",title:"SUN CHARIOT",foes:["Hydra Spawn","Hydra Spawn","Hydra Spawn"],boss:"Lernaean Hydra",bossIcon:"\u{1F409}",foeIcon:"\u{1F432}"},{floor:6,realm:"ARTEMIS",title:"MOON HUNT",foes:["Gorgon Sister","Gorgon Sister","Gorgon Sister"],boss:"Medusa",bossIcon:"\u{1F40D}",foeIcon:"\u{1F5FF}"},{floor:7,realm:"HEPHAESTUS",title:"VOLCANO ANVIL",foes:["Warhound","Warhound","Bronze Bull"],boss:"Bronze Talos",bossIcon:"\u{1F916}",foeIcon:"\u{1F43A}"},{floor:8,realm:"ATHENA",title:"OWL SANCTUARY",foes:["Titan Spawn","Titan Spawn","Titan Spawn"],boss:"Titan",bossIcon:"\u{1F5FF}",foeIcon:"\u{1F5FF}"},{floor:9,realm:"HERA",title:"STORM THRONE",foes:["Olympian Guardian","Olympian Guardian","Olympian Guardian"],boss:"Guardian Captain",bossIcon:"\u{1F6E1}",foeIcon:"\u{1F6E1}"},{floor:10,realm:"ZEUS",title:"OLYMPUS SUMMIT",foes:["Storm Guardian","Storm Guardian","Storm Guardian"],boss:"Zeus's Avatar",bossIcon:"\u26A1",foeIcon:"\u26A1"}];function ka(){return{active:!1,floor:1,phase:"combat",phaseT:0,enemies:[],nextEnemyId:1,gateOpen:!1,gateShatter:0,dashCd:0,dashFlash:0,dashBallId:null,dashTargetId:-1,dashToGate:!1,dashTx:0,dashTy:0,dashT:0,blessings:{zeus:0,poseidon:0,ares:0,athena:0,hermes:0,apollo:0},picker:[],hearts:0,maxHearts:0,shieldReady:!1,runDrachmas:0,floats:[],fx:[],kills:0,trailT:0,flipperLatch:[],flipperWaveCd:0,callout:"",calloutSub:"",calloutT:0,paused:!1,wave:1,wavesTotal:hu,waveDelay:0,cursedCd:0,slashSeq:0,stagesCleared:0}}function uM(i){return st[Math.max(0,Math.min(9,i-1))].yTop}function cp(i){return st[Math.max(0,Math.min(9,i-1))].yBot}var hp=2e3;function Lr(i){return hp}function dM(i,e){if(i>=10)return 36;let t=1/0;for(let n of e)t=Math.min(t,n.y);return Number.isFinite(t)||(t=uM(i)),Math.max(44,t-95)}function fM(i){let e=[];return zn.forEach((t,n)=>{t.realm===i&&e.push({x:t.x,y:t.y,bumper:n,target:-1,r:t.r})}),Vn.forEach((t,n)=>{t.realm===i&&t.kind!=="crown"&&e.push({x:t.x,y:t.y,bumper:-1,target:n,r:16})}),e}var pM={1:[{x:197,y:2110},{x:80,y:2240},{x:314,y:2240}],4:[{x:197,y:1560},{x:88,y:1645},{x:306,y:1645},{x:197,y:1690}],7:[{x:197,y:840},{x:80,y:900},{x:314,y:900}],9:[{x:197,y:330},{x:80,y:420},{x:314,y:420}],10:[{x:197,y:66},{x:197,y:200},{x:150,y:110},{x:244,y:110}]};function up(i,e){return Math.round((70+i*22)*(1+.3*(e-1)))}function mM(i){return Math.round(240+i*70)}function fu(i,e){i.floor=e,i.wave=1,i.wavesTotal=hu,i.waveDelay=0,pu(i,e,1)}function pu(i,e,t){let n=Ds[e-1];i.floor=e,i.wave=t,i.phase="combat",i.phaseT=0,i.gateOpen=!1,i.gateShatter=0,i.enemies=[];let s=fM(e),r=(pM[e]||[]).map(p=>({x:p.x,y:p.y,bumper:-1,target:-1,r:16})),a=[...s];for(let p of r)a.length<4&&a.push(p);let o=0,c=1/0;a.forEach((p,m)=>{let x=Math.abs(p.x-197)+(e===10?p.y:0);x<c&&(c=x,o=m)});let l=a[o],h=a.filter((p,m)=>m!==o),d=(p,m,x,g,f)=>({id:i.nextEnemyId++,name:m,icon:x,x:p.x,y:p.y,hp:g,maxHp:g,boss:f,alive:!0,r:f?p.r+8:p.r+3,hitCd:0,flash:0,deathT:0,bumper:p.bumper,target:p.target,bob:Math.random()*Math.PI*2,armored:!1,armor:0,maxArmor:0,patrol:!1,homeX:p.x,homeY:p.y,regen:0,sinceHit:99,pulseCd:4+Math.random()*2,summoned:!1,wave:t}),u=up(e,t);if(t>=hu){if(l){let m=d(l,n.boss,n.bossIcon,mM(e),!0);m.regen=3+e*.9,e>=6&&(m.armored=!0,m.maxArmor=m.armor=Math.round(40+e*10)),i.enemies.push(m)}let p=e>=4?2:1;for(let m=0;m<Math.min(p,h.length);m++){let x=d(h[m],n.foes[m%n.foes.length],n.foeIcon,Math.round(u*.8),!1);x.bumper<0&&x.target<0&&(x.patrol=!0),i.enemies.push(x)}}else{let p=Math.min(t===1?3:4,Math.max(2,h.length+(l?1:0))),m=t===1?h.concat(l?[l]:[]):(l?[l]:[]).concat(h);for(let x=0;x<p;x++){let g=m[x%m.length],f=d(g,n.foes[x%n.foes.length],n.foeIcon,u,!1);t===2&&(x%2===0||e>=5)&&(f.armored=!0,f.maxArmor=f.armor=Math.round(30+e*8)),f.bumper<0&&f.target<0&&(t===2||e>=3)&&(f.patrol=!0),i.enemies.push(f)}}t===1&&(i.shieldReady=i.blessings.athena>0),hp=dM(e,i.enemies)}function dp(i,e){if(i.enemies.length>=6)return null;let t=Ds[i.floor-1],n=Math.random()<.5?-1:1,s=Math.max(62,Math.min(332,e.x+n*70)),r=Math.min(2440,e.y+70),a=Math.round(up(i.floor,2)*.7),o={id:i.nextEnemyId++,name:t.foes[0],icon:t.foeIcon,x:s,y:r,hp:a,maxHp:a,boss:!1,alive:!0,r:19,hitCd:0,flash:0,deathT:0,bumper:-1,target:-1,bob:0,armored:!1,armor:0,maxArmor:0,patrol:!0,homeX:s,homeY:r,regen:0,sinceHit:99,pulseCd:99,summoned:!1,wave:i.wave};return i.enemies.push(o),o}function fp(i,e){let t=ka();Object.assign(i,t),i.active=!0,i.maxHearts=cM+e.upgrades.hearts,i.hearts=i.maxHearts,fu(i,1),Fi(i,"FLOOR 1 \xB7 HADES","DEFEAT THE SHADES & CERBERUS!",2.2)}function Fi(i,e,t,n=1.8){i.callout=e,i.calloutSub=t,i.calloutT=n}function Ec(i){return 25+i.upgrades.might*6}function Mc(i,e){let t=lM*Math.pow(.92,i);return e>0&&(t*=Math.pow(.8,e)),Math.max(.5,t)}function pp(i,e){let t=oM*Math.pow(.94,e.upgrades.dash);return i.blessings.hermes>0&&(t*=Math.pow(.7,i.blessings.hermes)),Math.max(.6,t)}function gM(i,e){return(1+e.upgrades.midas*.25)*(1+.5*i.blessings.apollo)}function vc(i){return 1+.4*i.blessings.ares}function Bi(i,e,t,n,s,r=15){i.floats.length>28&&i.floats.shift(),i.floats.push({x:e,y:t,text:n,color:s,life:.95,maxLife:.95,size:r,vy:-46})}function Dr(i,e){i.fx.length>40&&i.fx.shift(),i.fx.push(e)}function bc(i,e,t,n,s){let r=Math.max(1,Math.round(t*gM(i,e)));return e.drachmas+=r,i.runDrachmas+=r,Bi(i,n,s+16,`+${r} \u25C9`,"#ffd75e",13),Dr(i,{kind:"coin",x:n,y:s,x2:n,y2:s,life:.6,maxLife:.6,color:"#ffd75e",r:18}),Ga(e),r}function za(i,e,t,n,s={}){if(!t.alive)return{killed:!1,dmg:0,crit:!1};let r=s.crit??Math.random()<.14,a=Math.max(1,Math.round(n*(r?1.8:1)));t.sinceHit=0,t.armored&&t.armor>0&&(s.dash||s.slash?(t.armor=0,Bi(i,t.x,t.y-t.r-30,"SHIELD BROKEN!","#8fe8ff",13)):(t.armor=Math.max(0,t.armor-a),a=Math.max(1,Math.round(a*.35)),Bi(i,t.x+18,t.y-t.r-28,t.armor>0?"BLOCKED":"SHIELD BROKEN!","#8fe8ff",11)),t.armor<=0&&(t.armored=!1)),t.hp=Math.max(0,t.hp-a),t.flash=1,Bi(i,t.x+(Math.random()-.5)*14,t.y-t.r-14,r?`CRIT! -${a}`:`-${a}`,r?"#ffef7a":"#ffffff",r?18:15);let o=!1;if(t.hp<=0&&(o=!0,t.alive=!1,t.deathT=.7,i.kills+=1,bc(i,e,t.boss?14+i.floor*3:4+i.floor,t.x,t.y)),i.blessings.zeus>0&&!s.chain){let c=i.enemies.filter(l=>l.alive&&l.id!==t.id).sort((l,h)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(h.x-t.x,h.y-t.y)).slice(0,2);for(let l of c)Dr(i,{kind:"bolt",x:t.x,y:t.y,x2:l.x,y2:l.y,life:.28,maxLife:.28,color:"#9fe4ff",r:0}),za(i,e,l,n*.5*i.blessings.zeus,{chain:!0,crit:!1})}return{killed:o,dmg:a,crit:r}}function _c(i){return i.enemies.filter(e=>e.alive)}function mp(i){let e=0,t=0,n=0;for(let s of i.enemies)e+=s.hp,t+=s.maxHp,s.alive&&n++;return{hp:e,max:t,alive:n,total:i.enemies.length}}function gp(i){let e=yc.map(t=>t.id);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.sort((t,n)=>i.blessings[t]-i.blessings[n]),e.slice(0,3)}function xp(i,e){i.blessings[e]+=1,e==="athena"&&(i.shieldReady=!0),e==="apollo"&&(i.hearts=Math.min(i.maxHearts,i.hearts+1))}function yp(i,e){for(let t of i.floats)t.life-=e,t.y+=t.vy*e;i.floats=i.floats.filter(t=>t.life>0);for(let t of i.fx)t.life-=e;i.fx=i.fx.filter(t=>t.life>0);for(let t of i.enemies){if(t.flash>0&&(t.flash=Math.max(0,t.flash-e*4)),!t.alive&&t.deathT>0&&(t.deathT=Math.max(0,t.deathT-e)),t.hitCd>0&&(t.hitCd=Math.max(0,t.hitCd-e)),t.sinceHit+=e,t.bob+=e*3,t.alive&&t.patrol){let n=t.bob*.45;t.x=Math.max(52,Math.min(342,t.homeX+Math.sin(n)*46)),t.y=t.homeY+Math.sin(n*2)*22}t.alive&&t.regen>0&&t.sinceHit>2.5&&t.hp<t.maxHp&&(t.hp=Math.min(t.maxHp,t.hp+t.regen*e))}i.dashCd>0&&(i.dashCd=Math.max(0,i.dashCd-e)),i.dashFlash>0&&(i.dashFlash=Math.max(0,i.dashFlash-e*2.5)),i.gateShatter>0&&(i.gateShatter=Math.max(0,i.gateShatter-e*.7)),i.calloutT>0&&(i.calloutT=Math.max(0,i.calloutT-e)),i.flipperWaveCd>0&&(i.flipperWaveCd=Math.max(0,i.flipperWaveCd-e))}function Qi(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function Ep(i,e,t,n,s,r,a){let o=Ds[e.floor-1],c=st[e.floor-1];{let l=Lr(e.floor),h=t(26,l),d=t(368,l);if(h.visible&&d.visible){let u=Math.min(h.x,d.x)*n,p=Math.max(h.x,d.x)*n,m=(h.y+d.y)*.5*n,x=13*n;if(i.save(),e.gateOpen){let g=e.gateShatter;if(g>0){i.globalAlpha=Math.min(1,g*1.4),i.fillStyle="#ffd24a";let f=(1-g)*40*n;i.fillRect(u-f,m-x*.4,(p-u)*.28,x*.8),i.fillRect(p-(p-u)*.28+f,m-x*.4,(p-u)*.28,x*.8)}i.globalAlpha=.9,i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#b6ff9a",i.shadowColor="#3cff7a",i.shadowBlur=8*n,i.fillText("\u25B2 GATE OPEN \u2014 CLIMB! \u25B2",(u+p)*.5,m-10*n)}else{let g=.7+.3*Math.sin(a*5);i.shadowColor="#ffd24a",i.shadowBlur=16*n*g;let f=i.createLinearGradient(0,m-x,0,m+x);f.addColorStop(0,"#fff1b0"),f.addColorStop(.5,"#f2b930"),f.addColorStop(1,"#9c6a10"),i.shadowBlur=0;let E=mp(e),_=e.floor>=10?`FINAL GATE \xB7 ${o.boss.toUpperCase()} `:"GOLDEN GATE \xB7 ",M=`${E.alive} FOE${E.alive===1?"":"S"} LEFT \xB7 ${Math.ceil(E.hp)} HP`;i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`;let T=i.measureText(_+M).width+16*n,b=(u+p)*.5,y=m-x*.5-11*n;i.fillStyle="rgba(12,9,4,0.82)",Qi(i,b-T*.5,y-8*n,T,16*n,8*n),i.fill(),i.strokeStyle="rgba(255,210,90,0.8)",i.lineWidth=1*n,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText(_+M,b,y+.5*n)}i.restore()}}for(let l of e.enemies){let h=t(l.x,l.y);if(!h.visible)continue;let d=h.x*n,u=h.y*n;if(!(u<-40*n||u>r+40*n)){if(i.save(),l.alive){let p=t(l.x+l.r,l.y),m=Math.max(10*n,Math.abs(p.x-h.x)*n);i.strokeStyle=l.boss?"#ff4d6a":c.cssPrimary,i.globalAlpha=.55+.35*Math.sin(l.bob)+l.flash*.4,i.lineWidth=(l.boss?3:2)*n,i.shadowColor=l.flash>0?"#ffffff":l.boss?"#ff3050":c.cssPrimary,i.shadowBlur=(8+l.flash*14)*n,i.beginPath(),i.arc(d,u,m,0,Math.PI*2),i.stroke(),i.shadowBlur=0,l.armored&&l.armor>0&&(i.globalAlpha=.9,i.strokeStyle="#8fe8ff",i.lineWidth=3.2*n,i.setLineDash([6*n,4*n]),i.beginPath(),i.arc(d,u,m+5*n,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.05,l.armor/Math.max(1,l.maxArmor))),i.stroke(),i.setLineDash([])),i.globalAlpha=1;let x=(l.boss?62:46)*n,g=(l.boss?8:6.5)*n,f=d-x*.5;f=Math.max(4*n,Math.min(s-x-26*n,f));let E=u-m-(l.boss?24:19)*n;i.font=`800 ${(l.boss?10.5:9.5)*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="bottom",i.lineWidth=3*n,i.strokeStyle="rgba(0,0,0,0.85)";let _=`${l.armored&&l.armor>0?"\u{1F6E1} ":""}${l.icon} ${l.name.toUpperCase()}`;i.strokeText(_,f+x*.5,E-1.5*n),i.fillStyle=l.boss?"#ffd1d8":"#ffffff",i.fillText(_,f+x*.5,E-1.5*n),i.fillStyle="rgba(5,5,10,0.85)",Qi(i,f-1.5*n,E-1.5*n,x+3*n,g+3*n,(g+3*n)*.5),i.fill();let M=Math.max(0,l.hp/l.maxHp),T=i.createLinearGradient(f,0,f+x,0);l.boss?(T.addColorStop(0,"#ff2d55"),T.addColorStop(1,"#ff8a3d")):(T.addColorStop(0,"#3ddc6a"),T.addColorStop(1,"#b6ff6a")),i.fillStyle=T,M>0&&(Qi(i,f,E,Math.max(g,x*M),g,g*.5),i.fill()),i.strokeStyle=l.boss?"#ffd27a":"rgba(255,255,255,0.75)",i.lineWidth=1*n,Qi(i,f,E,x,g,g*.5),i.stroke(),i.font=`900 ${8*n}px "Helvetica Neue", Arial, sans-serif`,i.textBaseline="middle",i.fillStyle="#ffffff",i.fillText(`${Math.ceil(l.hp)}`,f+x*.5,E+g*.5+.5*n)}else l.deathT>0&&(i.globalAlpha=l.deathT/.7,i.font=`900 ${13*n}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText("\u2726",d,u));i.restore()}}for(let l of e.fx){let h=l.life/l.maxLife;if(i.save(),i.globalAlpha=Math.max(0,h),l.kind==="ring"||l.kind==="coin"){let d=t(l.x,l.y),u=t(l.x+l.r,l.y),p=Math.abs(u.x-d.x)*n*(1.6-h*.6);i.strokeStyle=l.color,i.lineWidth=3*n*h+1,i.beginPath(),i.arc(d.x*n,d.y*n,p,0,Math.PI*2),i.stroke()}else if(l.kind==="bolt"){let d=t(l.x,l.y),u=t(l.x2,l.y2);i.strokeStyle=l.color,i.lineWidth=2.4*n,i.shadowColor=l.color,i.shadowBlur=8*n,i.beginPath();let p=6;for(let m=0;m<=p;m++){let x=m/p,g=m===0||m===p?0:(Math.random()-.5)*10,f=m===0||m===p?0:(Math.random()-.5)*10,E=(d.x+(u.x-d.x)*x+g)*n,_=(d.y+(u.y-d.y)*x+f)*n;m===0?i.moveTo(E,_):i.lineTo(E,_)}i.stroke()}else if(l.kind==="dash"){let d=t(l.x,l.y),u=t(l.x2,l.y2),p=i.createLinearGradient(d.x*n,d.y*n,u.x*n,u.y*n);p.addColorStop(0,"rgba(255,210,80,0)"),p.addColorStop(1,"rgba(255,240,170,0.95)"),i.strokeStyle=p,i.lineWidth=7*n*h+1,i.lineCap="round",i.beginPath(),i.moveTo(d.x*n,d.y*n),i.lineTo(u.x*n,u.y*n),i.stroke()}i.restore()}for(let l of e.floats){let h=t(l.x,l.y);if(!h.visible)continue;let d=l.life/l.maxLife;i.save(),i.globalAlpha=Math.min(1,d*1.6),i.font=`900 ${l.size*n*(1+(1-d)*.15)}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=3.5*n,i.strokeStyle="rgba(0,0,0,0.9)";let u=i.measureText(l.text).width*.5+4*n,p=Math.max(u,Math.min(s-u-22*n,h.x*n));i.strokeText(l.text,p,h.y*n),i.fillStyle=l.color,i.fillText(l.text,p,h.y*n),i.restore()}}function Mp(i,e,t,n,s,r){let a=Ds[e.floor-1],o=st[e.floor-1];i.save();let c=150*t,l=50*t,h=6*t,d=36*t;i.fillStyle="rgba(8,9,16,0.8)",Qi(i,h,d,c,l,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.lineWidth=1.2*t,i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font=`900 ${12*t}px Georgia, serif`,i.fillStyle="#ffe28a",i.fillText(`FLOOR ${e.floor}/10`,h+8*t,d+12*t);{let m=e.wave>=e.wavesTotal,x=m?`BOSS WAVE ${e.wave}/${e.wavesTotal}`:`WAVE ${e.wave}/${e.wavesTotal}`;i.textAlign="right",i.font=`900 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=m?"#ff7a8a":"#9fe8ff",i.fillText(x,h+c-8*t,d+12*t),i.textAlign="left"}i.font=`800 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=o.cssPrimary,i.fillText(`${a.realm} \xB7 ${a.title}`,h+8*t,d+25*t);{let m=mp(e),x=m.max>0?1-m.hp/m.max:1,g=e.phase==="combat"?Math.min(1,(e.wave-1+x)/e.wavesTotal):1,f=h+8*t,E=d+l-5*t,_=c-16*t,M=3.5*t;i.fillStyle="rgba(255,255,255,0.16)",Qi(i,f,E,_,M,M*.5),i.fill(),i.fillStyle=e.wave>=e.wavesTotal?"#ff5a72":"#5fd0ff",g>0&&(Qi(i,f,E,Math.max(M,_*g),M,M*.5),i.fill());for(let T=1;T<e.wavesTotal;T++)i.fillStyle="rgba(0,0,0,0.7)",i.fillRect(f+_*T/e.wavesTotal-.5*t,E-1*t,1*t,M+2*t)}i.font=`900 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let u=h+8*t;for(let m=0;m<e.maxHearts;m++)i.fillStyle=m<e.hearts?"#ff4d6a":"rgba(255,255,255,0.22)",i.fillText("\u2665",u,d+39*t),u+=11*t;e.blessings.athena>0&&(i.fillStyle=e.shieldReady?"#ffd166":"rgba(255,255,255,0.25)",i.fillText("\u{1F6E1}",u+2*t,d+39*t)),i.textAlign="right";let p=yc.filter(m=>e.blessings[m.id]>0);if(p.length){let m=h,x=d+l+5*t;i.textAlign="left";for(let g of p){let f=`${g.icon}${e.blessings[g.id]>1?"x"+e.blessings[g.id]:""}`;i.font=`800 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let E=i.measureText(f).width+10*t;i.fillStyle="rgba(8,9,16,0.78)",Qi(i,m,x,E,18*t,9*t),i.fill(),i.strokeStyle=g.color,i.lineWidth=1*t,i.stroke(),i.fillStyle="#ffffff",i.textBaseline="middle",i.fillText(f,m+5*t,x+9.5*t),m+=E+4*t}}if(e.calloutT>0&&e.callout&&e.phase!=="blessing"){let m=Math.min(1,e.calloutT*1.8);i.globalAlpha=m;let x=s*.33,g=Math.min(n-44*t,310*t),f=50*t;i.fillStyle="rgba(8, 9, 16, 0.84)",i.strokeStyle="#ffd24a",i.lineWidth=1.8*t,Qi(i,(n-g)*.5,x-f*.5,g,f,10*t),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.font=`900 ${15*t}px Georgia, serif`,i.fillText(e.callout,n*.5,x-9*t),i.fillStyle="#f4ebd0",i.font=`700 ${10.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillText(e.calloutSub,n*.5,x+11*t),i.globalAlpha=1}i.restore()}var Oi=Ya(Va()),Br=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],fs=Br[0].length,Nr=Br.length;function Tp({onExit:i}){let e=jt(null),t=jt({x:0,y:0,active:!1}),n=jt({x:0,y:0,active:!1,ox:0,oy:0}),s=jt({x:0,y:0}),r=jt(!1),a=jt(i);a.current=i;let[o,c]=Fn("unknown"),[l,h]=Fn(25);Ui(()=>{let g=_=>{if(_.beta==null&&_.gamma==null)return;let M=_.gamma??0,T=_.beta??0;t.current.x=Math.max(-1,Math.min(1,M/22)),t.current.y=Math.max(-1,Math.min(1,(T-45)/22)),t.current.active=!0,c(b=>b==="on"?b:"on")},f=window.DeviceOrientationEvent;return!!f&&typeof f.requestPermission=="function"?c("needs"):f&&window.addEventListener("deviceorientation",g),window.__labOrient=g,()=>window.removeEventListener("deviceorientation",g)},[]);let d=()=>{let g=window.DeviceOrientationEvent;g&&typeof g.requestPermission=="function"?g.requestPermission().then(f=>{if(f==="granted"){let E=window.__labOrient;window.addEventListener("deviceorientation",E),c("on")}else c("denied")}).catch(()=>c("denied")):c("on")};Ui(()=>{let g={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},f=new Set,E=()=>{let T=0,b=0;f.forEach(y=>{let v=g[y];v&&(T+=v[0],b+=v[1])}),s.current={x:Math.max(-1,Math.min(1,T)),y:Math.max(-1,Math.min(1,b))}},_=T=>{g[T.code]&&(f.add(T.code),E(),T.preventDefault())},M=T=>{g[T.code]&&(f.delete(T.code),E())};return window.addEventListener("keydown",_),window.addEventListener("keyup",M),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",M)}},[]),Ui(()=>{let g=e.current;if(!g)return;let f=g.getContext("2d");if(!f)return;let E={c:1,r:1},_={c:fs-2,r:Nr-2};for(let W=0;W<Nr;W++)for(let G=0;G<fs;G++)Br[W][G]==="S"&&(E={c:G,r:W}),Br[W][G]==="E"&&(_={c:G,r:W});let M={x:E.c+.5,y:E.r+.5,vx:0,vy:0},T=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],y=0,v={x:b[0].x,y:b[0].y,stun:0},I=0,S=performance.now(),U=S,O=25,B=(W,G)=>W<0||G<0||W>=fs||G>=Nr||Br[G][W]==="#",q=()=>{let W=Math.floor(M.x-T),G=Math.floor(M.x+T),Y=Math.floor(M.y-T),J=Math.floor(M.y+T);for(let ue=Y;ue<=J;ue++)for(let _e=W;_e<=G;_e++){if(!B(_e,ue))continue;let Ne=Math.max(_e,Math.min(M.x,_e+1)),ie=Math.max(ue,Math.min(M.y,ue+1)),ce=M.x-Ne,Ae=M.y-ie,Ce=Math.hypot(ce,Ae);if(Ce<T)if(Ce>1e-6){let we=ce/Ce,ke=Ae/Ce;M.x=Ne+we*T,M.y=ie+ke*T;let ht=M.vx*we+M.vy*ke;ht<0&&(M.vx-=1.4*ht*we,M.vy-=1.4*ht*ke)}else{let we=M.x-_e,ke=_e+1-M.x,ht=M.y-ue,tt=ue+1-M.y,ut=Math.min(we,ke,ht,tt);ut===we?(M.x=_e-T,M.vx=-Math.abs(M.vx)*.4):ut===ke?(M.x=_e+1+T,M.vx=Math.abs(M.vx)*.4):ut===ht?(M.y=ue-T,M.vy=-Math.abs(M.vy)*.4):(M.y=ue+1+T,M.vy=Math.abs(M.vy)*.4)}}},H=W=>{r.current||(r.current=!0,a.current(W))},k=W=>{let G=Math.min(.033,Math.max(.001,(W-S)/1e3));S=W;let Y=(W-U)/1e3,J=Math.max(0,25-Y);Math.ceil(J)!==O&&(O=Math.ceil(J),h(O)),J<=0&&H(!0);let ue=0,_e=0;t.current.active&&(ue+=t.current.x,_e+=t.current.y),n.current.active&&(ue+=n.current.x,_e+=n.current.y),ue+=s.current.x,_e+=s.current.y,ue=Math.max(-1.4,Math.min(1.4,ue)),_e=Math.max(-1.4,Math.min(1.4,_e));let Ne=9.5;M.vx+=ue*Ne*G,M.vy+=_e*Ne*G;let ie=Math.exp(-2.2*G);M.vx*=ie,M.vy*=ie;let ce=Math.hypot(M.vx,M.vy);ce>5.5&&(M.vx*=5.5/ce,M.vy*=5.5/ce);let Ae=3;for(let pe=0;pe<Ae;pe++)M.x+=M.vx*G/Ae,M.y+=M.vy*G/Ae,q();v.stun>0&&(v.stun-=G);let Ce=b[(y+1)%b.length],we=Ce.x-v.x,ke=Ce.y-v.y,ht=Math.hypot(we,ke);ht<.08?y=(y+1)%b.length:(v.x+=we/ht*1.15*G,v.y+=ke/ht*1.15*G);let tt=Math.hypot(M.x-v.x,M.y-v.y);if(tt<.62&&v.stun<=0){let pe=tt>1e-4?(M.x-v.x)/tt:0,Te=tt>1e-4?(M.y-v.y)/tt:-1;M.vx=pe*4.2,M.vy=Te*4.2,v.stun=.8}Math.hypot(M.x-(_.c+.5),M.y-(_.r+.5))<.42&&H(!0);let ut=Math.min(window.devicePixelRatio||1,2),Oe=g.clientWidth,Z=g.clientHeight;(g.width!==Math.floor(Oe*ut)||g.height!==Math.floor(Z*ut))&&(g.width=Math.floor(Oe*ut),g.height=Math.floor(Z*ut)),f.setTransform(ut,0,0,ut,0,0),f.fillStyle="#050407",f.fillRect(0,0,Oe,Z);let $=Math.min((Oe-24)/fs,(Z-150)/Nr),le=(Oe-$*fs)/2,he=92+Math.max(0,(Z-150-$*Nr)/2),ee=Y;for(let pe=0;pe<Nr;pe++)for(let Te=0;Te<fs;Te++){let $e=le+Te*$,rt=he+pe*$;if(Br[pe][Te]==="#"){let xt=f.createLinearGradient($e,rt,$e,rt+$);xt.addColorStop(0,"#4a4036"),xt.addColorStop(1,"#241d17"),f.fillStyle=xt,f.fillRect($e,rt,$+.5,$+.5),f.strokeStyle="rgba(0,0,0,0.55)",f.lineWidth=1,f.strokeRect($e+.5,rt+.5,$-1,$-1),f.fillStyle="rgba(255,220,160,0.06)",f.fillRect($e+2,rt+2,$-4,$*.18)}else f.fillStyle=(pe+Te)%2===0?"#1a1512":"#171310",f.fillRect($e,rt,$+.5,$+.5)}for(let[pe,Te]of[[0,2],[fs-1,4],[0,8],[fs-1,10],[5,0]]){let $e=le+(pe+.5)*$,rt=he+(Te+.5)*$,xt=.75+.25*Math.sin(ee*13+pe*2+Te),P=f.createRadialGradient($e,rt,1,$e,rt,$*2.2*xt);P.addColorStop(0,"rgba(255,170,60,0.55)"),P.addColorStop(1,"rgba(255,120,20,0)"),f.fillStyle=P,f.beginPath(),f.arc($e,rt,$*2.2*xt,0,Math.PI*2),f.fill(),f.fillStyle=`rgba(255,${Math.floor(190+40*xt)},90,0.95)`,f.beginPath(),f.ellipse($e,rt-2,$*.12,$*.22*xt,0,0,Math.PI*2),f.fill()}{let pe=le+(_.c+.5)*$,Te=he+(_.r+.5)*$,$e=.8+.2*Math.sin(ee*5),rt=f.createRadialGradient(pe,Te,1,pe,Te,$*1.1);rt.addColorStop(0,`rgba(255,236,150,${.95*$e})`),rt.addColorStop(.6,"rgba(255,190,60,0.55)"),rt.addColorStop(1,"rgba(255,170,40,0)"),f.fillStyle=rt,f.beginPath(),f.arc(pe,Te,$*1.1,0,Math.PI*2),f.fill(),f.strokeStyle="#ffe27a",f.lineWidth=3,f.beginPath(),f.arc(pe,Te,$*.38,0,Math.PI*2),f.stroke(),f.save(),f.translate(pe,Te),f.rotate(ee*1.8),f.strokeStyle="rgba(255,245,200,0.8)",f.lineWidth=2,f.beginPath(),f.arc(0,0,$*.26,0,Math.PI*1.3),f.stroke(),f.restore()}{let pe=le+v.x*$,Te=he+v.y*$,$e=f.createRadialGradient(pe,Te,1,pe,Te,$*.7);$e.addColorStop(0,"rgba(10,0,0,0.95)"),$e.addColorStop(.7,"rgba(60,10,10,0.55)"),$e.addColorStop(1,"rgba(80,0,0,0)"),f.fillStyle=$e,f.beginPath(),f.arc(pe,Te,$*.7,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(210,180,140,0.75)",f.lineWidth=2.5,f.beginPath(),f.arc(pe-$*.2,Te-$*.18,$*.16,Math.PI*.9,Math.PI*1.9),f.stroke(),f.beginPath(),f.arc(pe+$*.2,Te-$*.18,$*.16,Math.PI*1.1,Math.PI*2.1),f.stroke(),f.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",f.beginPath(),f.arc(pe-$*.1,Te-$*.05,$*.045,0,Math.PI*2),f.fill(),f.beginPath(),f.arc(pe+$*.1,Te-$*.05,$*.045,0,Math.PI*2),f.fill()}{let pe=le+M.x*$,Te=he+M.y*$,$e=T*$;f.fillStyle="rgba(0,0,0,0.45)",f.beginPath(),f.ellipse(pe+2,Te+3,$e,$e*.8,0,0,Math.PI*2),f.fill();let rt=f.createRadialGradient(pe-$e*.35,Te-$e*.4,$e*.1,pe,Te,$e);rt.addColorStop(0,"#ffffff"),rt.addColorStop(.35,"#f1d59a"),rt.addColorStop(.75,"#b8862f"),rt.addColorStop(1,"#5a3d12"),f.fillStyle=rt,f.beginPath(),f.arc(pe,Te,$e,0,Math.PI*2),f.fill()}n.current.active&&(f.strokeStyle="rgba(255,220,140,0.5)",f.lineWidth=2,f.beginPath(),f.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),f.stroke()),I=requestAnimationFrame(k)};return I=requestAnimationFrame(k),()=>cancelAnimationFrame(I)},[]);let u=g=>{g.preventDefault(),g.stopPropagation();try{g.currentTarget.setPointerCapture(g.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:g.clientX,oy:g.clientY}},p=g=>{if(!n.current.active)return;g.stopPropagation();let f=(g.clientX-n.current.ox)/60,E=(g.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,f)),n.current.y=Math.max(-1,Math.min(1,E))},m=g=>{g.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},x={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Oi.jsxs)("div",{onPointerDown:u,onPointerMove:p,onPointerUp:m,onPointerCancel:m,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Oi.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Oi.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Oi.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Oi.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",l,"s"]})]}),(0,Oi.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[o!=="on"&&(0,Oi.jsx)("button",{style:x,onPointerDown:g=>{g.stopPropagation(),d()},children:o==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Oi.jsx)("button",{style:{...x,opacity:.8},onPointerDown:g=>{g.stopPropagation(),r.current||(r.current=!0,a.current(!0))},children:"Escape"})]})]})}var EM={sparta:{clip:"sparta",speaker:"LEONIDAS \xB7 THE HOT GATES",quote:"\u201CTHIS IS SPARTA! Shields locked \u2014 push them back!\u201D",cooldown:12},floor1_hades:{clip:"floor1_hades",speaker:"HADES \xB7 CHAPTER 1",quote:"\u201CPay the ferryman, mortal. Cerberus guards the gates of the Underworld!\u201D",cooldown:20},floor2_poseidon:{clip:"floor2_poseidon",speaker:"POSEIDON \xB7 CHAPTER 2",quote:"\u201CBy the trident! Sail for Ithaca \u2014 if the Abyssal Sea lets you survive!\u201D",cooldown:20},floor3_ares:{clip:"floor3_ares",speaker:"ARES \xB7 CHAPTER 3",quote:"\u201CBlood and bronze! Prove your might in the War Forge of Ares!\u201D",cooldown:20},floor4_hermes:{clip:"floor4_hermes",speaker:"HERMES \xB7 CHAPTER 4",quote:"\u201CToo slow, hero! Catch the wind of Olympus if you can!\u201D",cooldown:20},floor5_apollo:{clip:"floor5_apollo",speaker:"APOLLO \xB7 CHAPTER 5",quote:"\u201CFace the blinding fire of the Sun Chariot!\u201D",cooldown:20},floor6_artemis:{clip:"floor6_artemis",speaker:"HERCULES \xB7 CHAPTER 6",quote:"\u201CCut one head, two more rise \u2014 strike with the strength of Hercules!\u201D",cooldown:20},floor7_hephaestus:{clip:"floor7_hephaestus",speaker:"HEPHAESTUS \xB7 CHAPTER 7",quote:"\u201CForged in fire and thunder! Let's see if your armor holds!\u201D",cooldown:20},floor8_athena:{clip:"floor8_athena",speaker:"ATHENA \xB7 CHAPTER 8",quote:"\u201CThe walls of Troy stand before you... beware the wooden horse!\u201D",cooldown:20},floor9_hera:{clip:"floor9_hera",speaker:"HERA \xB7 CHAPTER 9",quote:"\u201CYou have battled through legends, hero \u2014 now prove you are worthy of Olympus!\u201D",cooldown:20},floor10_zeus:{clip:"floor10_zeus",speaker:"ZEUS \xB7 CHAPTER 10",quote:"\u201CI am the King of the Gods! Face the wrath of Zeus!\u201D",cooldown:20},odyssey_sail:{clip:"odyssey_sail",speaker:"ODYSSEUS \xB7 THE VOYAGE HOME",quote:"\u201CAll aboard for Ithaca! Hold fast!\u201D",cooldown:12},victory_olympus:{clip:"victory_olympus",speaker:"THE ORACLE \xB7 OLYMPUS CONQUERED",quote:"\u201CMount Olympus is yours! Your legend will echo for eternity!\u201D",cooldown:20}},Sc=["floor1_hades","floor2_poseidon","floor3_ares","floor4_hermes","floor5_apollo","floor6_artemis","floor7_hephaestus","floor8_athena","floor9_hera","floor10_zeus"],mu={hit_cerberus:{clip:"hit_cerberus",speaker:"CERBERUS \xB7 HOUND OF HADES",quote:"\u201CThree heads! One doom for you, mortal!\u201D",cooldown:5},hit_shades:{clip:"hit_shades",speaker:"UNDERWORLD SHADES",quote:"\u201CCold hands... stay with us in the dark...\u201D",cooldown:5},hit_charon:{clip:"hit_charon",speaker:"CHARON \xB7 FERRYMAN OF THE STYX",quote:"\u201CPay the ferryman... or drift forever.\u201D",cooldown:6},hit_hades:{clip:"hit_hades",speaker:"HADES \xB7 LORD OF THE DEAD",quote:"\u201CThe Underworld claims all who fall.\u201D",cooldown:5},hit_poseidon:{clip:"hit_poseidon",speaker:"POSEIDON \xB7 LORD OF THE SEA",quote:"\u201CThe sea remembers every insult!\u201D",cooldown:5},hit_serpent:{clip:"hit_serpent",speaker:"SEA SERPENT",quote:"\u201CThe deep will swallow you whole!\u201D",cooldown:5},hit_cyclops:{clip:"hit_cyclops",speaker:"CYCLOPS",quote:"\u201CNobody escapes my cave, little one!\u201D",cooldown:5},hit_ares:{clip:"hit_ares",speaker:"ARES \xB7 GOD OF WAR",quote:"\u201CBleed for the god of war!\u201D",cooldown:5},hit_spartans:{clip:"hit_spartans",speaker:"THE 300 SPARTANS",quote:"\u201CHold the line! Spartans, push!\u201D",cooldown:6},hit_hermes:{clip:"hit_hermes",speaker:"HERMES \xB7 MESSENGER OF THE GODS",quote:"\u201CToo slow, little hero! Catch me!\u201D",cooldown:5},hit_harpy:{clip:"hit_harpy",speaker:"HARPY",quote:"\u201CSkreee! The winds are mine!\u201D",cooldown:5},hit_minotaur:{clip:"hit_minotaur",speaker:"MINOTAUR \xB7 THE LABYRINTH",quote:"\u201CYou will never leave my labyrinth!\u201D",cooldown:5},hit_apollo:{clip:"hit_apollo",speaker:"APOLLO \xB7 GOD OF THE SUN",quote:"\u201CBurn beneath the fire of the sun!\u201D",cooldown:5},hit_hydra:{clip:"hit_hydra",speaker:"LERNAEAN HYDRA",quote:"\u201CCut one head, and two more rise!\u201D",cooldown:5},hit_hercules:{clip:"hit_hercules",speaker:"HERCULES",quote:"\u201CFeel the strength of Hercules!\u201D",cooldown:5},hit_artemis:{clip:"hit_artemis",speaker:"ARTEMIS \xB7 GODDESS OF THE HUNT",quote:"\u201CMy silver arrow never misses.\u201D",cooldown:5},hit_medusa:{clip:"hit_medusa",speaker:"MEDUSA \xB7 THE GORGON",quote:"\u201CLook into my eyes, hero... and turn to stone!\u201D",cooldown:5},hit_hephaestus:{clip:"hit_hephaestus",speaker:"HEPHAESTUS \xB7 GOD OF THE FORGE",quote:"\u201CForged on my anvil! Feel the heat!\u201D",cooldown:5},hit_talos:{clip:"hit_talos",speaker:"TALOS \xB7 THE BRONZE GIANT",quote:"\u201CBronze does not yield!\u201D",cooldown:5},hit_trojan:{clip:"hit_trojan",speaker:"THE TROJAN HORSE \xB7 THE GREEKS",quote:"\u201CGreeks! Out of the horse! For Troy!\u201D",cooldown:6},hit_achilles:{clip:"hit_achilles",speaker:"ACHILLES \xB7 CHAMPION OF THE GREEKS",quote:"\u201CAchilles strikes! No mortal stands before me!\u201D",cooldown:5},hit_hector:{clip:"hit_hector",speaker:"HECTOR \xB7 PRINCE OF TROY",quote:"\u201CHector of Troy stands firm!\u201D",cooldown:5},hit_athena:{clip:"hit_athena",speaker:"ATHENA \xB7 GODDESS OF WISDOM",quote:"\u201CWisdom is the sharpest weapon, hero.\u201D",cooldown:5},hit_titans:{clip:"hit_titans",speaker:"THE TITANS",quote:"\u201CThe Titans rise again!\u201D",cooldown:5},hit_kronos:{clip:"hit_kronos",speaker:"KRONOS \xB7 TITAN OF TIME",quote:"\u201CTime devours every hero.\u201D",cooldown:6},hit_hera:{clip:"hit_hera",speaker:"HERA \xB7 QUEEN OF OLYMPUS",quote:"\u201CBow before the Queen of Olympus!\u201D",cooldown:5},hit_zeus:{clip:"hit_zeus",speaker:"ZEUS \xB7 KING OF THE GODS",quote:"\u201CKneel! The thunder answers to me!\u201D",cooldown:5},hit_odysseus:{clip:"hit_odysseus",speaker:"ODYSSEUS \xB7 KING OF ITHACA",quote:"\u201CNo one outwits Odysseus, hero!\u201D",cooldown:5},hit_sirens:{clip:"hit_sirens",speaker:"THE SIRENS",quote:"\u201CCome closer, sailor... stay with us forever...\u201D",cooldown:6},hit_prometheus:{clip:"hit_prometheus",speaker:"PROMETHEUS \xB7 CHAINED TITAN",quote:"\u201CThe eagle takes its due... endure, hero.\u201D",cooldown:6},achilles_dash:{clip:"achilles_dash",speaker:"ACHILLES \xB7 SWORD SLASH",quote:"\u201CFor glory!\u201D",cooldown:4},achilles_strike:{clip:"achilles_strike",speaker:"ACHILLES",quote:"\u201CFall before me! Hah!\u201D",cooldown:4.5}},Sp=Object.keys(mu),Fr=["sparta",...Sc,"odyssey_sail","victory_olympus",...Sp],MM=3.8,vM="17";function Wa(i){return new URL("./voices/"+i+".mp3?v="+vM,window.location.href).href}var wc=class{audios=new Map;current=null;currentClip=null;unlocked=!1;lastFired=new Map;floorSpoken=new Set;listeners=new Set;bannerTimer=null;soundOn;banner={clip:null,speaker:"",quote:"",visible:!1,seq:0};log=[];installed=!1;constructor(e){this.soundOn=e}installUnlock(){if(this.installed||typeof window>"u")return;this.installed=!0;let e=()=>this.unlock(),t={capture:!0,passive:!0};window.addEventListener("pointerdown",e,t),window.addEventListener("touchstart",e,t),window.addEventListener("touchend",e,t),window.addEventListener("mousedown",e,t),window.addEventListener("keydown",e,t)}getAudio(e){let t=this.audios.get(e);return t||(t=document.createElement("audio"),t.preload="auto",t.src=Wa(e),t.playsInline=!0,t.setAttribute("playsinline",""),this.audios.set(e,t)),t}preloadAll(){for(let e of Fr)try{this.getAudio(e).load()}catch{}}unlock(){if(!this.unlocked){this.unlocked=!0;for(let e of Fr){let t=this.getAudio(e);try{t.muted=!0;let n=t.play(),s=()=>{if(!(this.current===t&&!t.paused&&!t.muted)){if(this.current===t&&t.muted){t.muted=!1;return}try{t.pause(),t.currentTime=0}catch{}t.muted=!1}};n&&typeof n.then=="function"?n.then(s).catch(()=>{this.current!==t&&(t.muted=!1)}):s()}catch{t.muted=!1}}}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(){for(let e of this.listeners)e(this.banner)}stopVoice(){if(this.current)try{this.current.pause(),this.current.currentTime=0}catch{}this.current=null,this.currentClip=null}hideBanner(){this.bannerTimer!==null&&(window.clearTimeout(this.bannerTimer),this.bannerTimer=null),this.banner.visible&&(this.banner={...this.banner,visible:!1},this.emit())}resetRun(){this.pendingFloor=null,this.floorSpoken.clear(),this.stopVoice(),this.hideBanner()}now(){return performance.now()/1e3}note(e,t,n){this.log.push({clip:e,at:+this.now().toFixed(2),played:t,reason:n}),this.log.length>60&&this.log.shift()}trigger(e,t){let n=EM[e]??mu[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(!t?.force&&r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"cooldown"),!1;if(this.lastFired.set(e,s),this.bannerTimer!==null&&window.clearTimeout(this.bannerTimer),this.banner={clip:e,speaker:n.speaker,quote:n.quote,visible:!0,seq:this.banner.seq+1},this.emit(),this.bannerTimer=window.setTimeout(()=>{this.bannerTimer=null,this.hideBanner()},MM*1e3),this.stopVoice(),!this.soundOn())return this.note(e,!1,"sound-off"),!0;let a=this.getAudio(e);try{a.muted=!1,a.volume=1;try{a.currentTime=0}catch{}this.current=a,this.currentClip=e;let o=a.play();o&&typeof o.catch=="function"?o.then(()=>this.note(e,!0,"played")).catch(c=>this.note(e,!1,"play-blocked:"+String(c?.name??c))):this.note(e,!0,"played")}catch(o){this.note(e,!1,"error:"+String(o))}return!0}pendingFloor=null;pendingTimer=null;enterFloor(e,t=!1){let n=Math.max(1,Math.min(10,Math.round(e)));return!t&&this.floorSpoken.has(n)?!1:(this.floorSpoken.add(n),this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail")?(this.pendingFloor=n,this.schedulePending(),this.note(Sc[n-1],!1,"deferred-after-"+this.currentClip),!1):this.trigger(Sc[n-1],{force:!0}))}schedulePending(){this.pendingTimer===null&&(this.pendingTimer=window.setTimeout(()=>{if(this.pendingTimer=null,this.pendingFloor===null)return;if(this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail")){this.schedulePending();return}let e=this.pendingFloor;this.pendingFloor=null,this.trigger(Sc[e-1],{force:!0})},400))}leaveFloor(e){this.floorSpoken.delete(Math.round(e))}isSpeaking(){return!!this.current&&!this.current.paused&&!this.current.ended}hit(e,t){let n=mu[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"hit-cooldown"),!1;if(this.isSpeaking()){let a=!!this.currentClip&&Sp.includes(this.currentClip);if(!(t?.priority&&a))return this.note(e,!1,"voice-busy:"+this.currentClip),!1}return!t?.priority&&s-this.lastBarkAt<.9?(this.note(e,!1,"bark-spacing"),!1):(this.lastBarkAt=s,this.hitCount++,this.lastHitClip=e,this.trigger(e,{force:!0}))}lastBarkAt=-10;hitCount=0;lastHitClip=null;debug(){return{unlocked:this.unlocked,soundOn:this.soundOn(),banner:{...this.banner},currentClip:this.currentClip,hitCount:this.hitCount,lastHitClip:this.lastHitClip,speaking:!!this.current&&!this.current.paused,loaded:Fr.map(e=>{let t=this.audios.get(e);return{clip:e,src:t?.src??Wa(e),readyState:t?.readyState??0}}),log:[...this.log]}}};var We=Ya(Va()),Ap="wrath_cam_preset_v14",Rc=.54,gu=["ball","low","high"];function wp(){try{let i=window.localStorage.getItem(Ap);if(i==="ball"||i==="low"||i==="high")return i}catch{}return"ball"}function bM(i){try{window.localStorage.setItem(Ap,i)}catch{}}function _M(i){let t={2:{x:197,y:2160},3:{x:197,y:1880},4:{x:197,y:1690},5:{x:197,y:1390},6:{x:197,y:1100},7:{x:197,y:880},8:{x:197,y:680},9:{x:197,y:380},10:{x:197,y:200}}[i]||{x:197,y:1200};return{x:t.x,y:t.y,r:62}}var TM=[{clip:"hit_charon",x:118,y:2446,r:62},{clip:"hit_kronos",x:330,y:2196,r:50},{clip:"hit_hercules",x:Fa.x,y:Fa.y,r:52},{clip:"hit_titans",x:58,y:1110,r:50},{clip:"hit_titans",x:320,y:880,r:50},{clip:"hit_trojan",x:Ps.x,y:Ps.y,r:54},{clip:"hit_achilles",x:Ji.x-30,y:Ji.y-20,r:40},{clip:"hit_hector",x:Ji.x-10,y:Ji.y+30,r:44},{clip:"hit_odysseus",x:Ba.x,y:Ba.y,r:52}],Rp={0:"hit_cerberus",1:"hit_cerberus",2:"hit_poseidon",3:"hit_serpent",4:"hit_serpent",5:"hit_ares",6:"hit_cyclops",7:"hit_hermes",8:"hit_prometheus",9:"hit_apollo",10:"hit_artemis",11:"hit_artemis",12:"hit_hydra",13:"hit_hephaestus",14:"hit_talos",15:"hit_athena",16:"hit_athena",17:"hit_trojan",18:"hit_hera",19:"hit_hera",20:"hit_zeus",21:"hit_zeus"};function xu(i,e){let t=i.toLowerCase();return t.includes("cerberus")?"hit_cerberus":t.includes("shade")?"hit_shades":t.includes("sea serpent")?"hit_serpent":t.includes("hydra")?"hit_hydra":t.includes("cyclops")?"hit_cyclops":t.includes("hound")?"hit_ares":t.includes("harpy")?"hit_harpy":t.includes("minotaur")?"hit_minotaur":t.includes("medusa")||t.includes("gorgon")?"hit_medusa":t.includes("talos")||t.includes("bull")?"hit_talos":t.includes("titan")?"hit_titans":t.includes("zeus")?"hit_zeus":t.includes("guardian")?e?"hit_hera":"hit_athena":"hit_ares"}var SM=es.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function wM(i,e){let t=es[i],n=SM[i],s=Math.max(0,Math.min(n.total,e));for(let a=1;a<n.cum.length;a++)if(s<=n.cum[a]||a===n.cum.length-1){let o=Math.max(1e-4,n.cum[a]-n.cum[a-1]),c=Math.max(0,Math.min(1,(s-n.cum[a-1])/o)),l=t.points3d[a-1],h=t.points3d[a];return{x:l.x+(h.x-l.x)*c,y:l.y+(h.y-l.y)*c,z:l.z+(h.z-l.z)*c,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var Eu=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.065,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.13,a),c.gain.exponentialRampToValueAtTime(.001,a+.24),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,r),o.gain.setValueAtTime(.14,r),o.gain.exponentialRampToValueAtTime(.001,r+.36),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=(Math.random()*2-1)*Math.exp(-o/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.06,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.14,a),c.gain.exponentialRampToValueAtTime(.001,a+.25),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let a=st[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?a*2:a*.75,n),s.frequency.exponentialRampToValueAtTime(t?a*.55:a*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}swordWhoosh(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=Math.floor(this.ctx.sampleRate*.22),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<t;c++){let l=c/t;s[c]=(Math.random()*2-1)*Math.sin(Math.PI*l)*(.4+.6*l)}let r=this.ctx.createBufferSource();r.buffer=n;let a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=1.6,a.frequency.setValueAtTime(700,e),a.frequency.exponentialRampToValueAtTime(4200,e+.12),a.frequency.exponentialRampToValueAtTime(900,e+.22);let o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.34,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.22),r.connect(a),a.connect(o),o.connect(this.ctx.destination),r.start(e)}swordClang(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=[[2350,.16,.28],[3720,.11,.2],[5410,.08,.14],[7100,.05,.09]];for(let[n,s,r]of t){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(n*.97,e+s),o.gain.setValueAtTime(r,e),o.gain.exponentialRampToValueAtTime(.001,e+s),a.connect(o),o.connect(this.ctx.destination),a.start(e),a.stop(e+s+.01)}}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let a=t+r*.12,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.14,a),c.gain.exponentialRampToValueAtTime(.001,a+.3),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++){let c=o/this.ctx.sampleRate;n[o]=(Math.random()*2-1)*Math.exp(-c*26)*.6+Math.sin(2*Math.PI*1860*c)*Math.exp(-c*14)*.25+Math.sin(2*Math.PI*2740*c)*Math.exp(-c*18)*.18}let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let a=this.ctx.createGain();a.gain.setValueAtTime(.5,e),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),[98,98,130.8].forEach((o,c)=>{if(!this.ctx)return;let l=e+.05+c*.13,h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(o,l),h.frequency.linearRampToValueAtTime(o*.94,l+.11),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(.16,l+.02),d.gain.exponentialRampToValueAtTime(.001,l+.12);let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=700,h.connect(u),u.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,a)=>{if(!this.ctx)return;let o=e+a*.11,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(r,o),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(.2,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+.45),c.connect(l),l.connect(this.ctx.destination),c.start(o),c.stop(o+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=600,t.connect(s),s.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},Cp="wrath_pinball_best_v1";function Pc(){try{let i=window.localStorage.getItem(Cp),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Ac(i){try{window.localStorage.setItem(Cp,String(Math.floor(i)))}catch{}}function yu(){return{mode:"attract",time:0,score:0,best:Pc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:kn.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:zn.map(()=>0),targetDown:Vn.map(()=>!1),targetFlash:Vn.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:es.map(()=>0),godFlash:st.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:xi.x,y:xi.y,heading:0,phase:0,t:0,dur:ou,fromX:xi.x,fromY:xi.y,toX:xi.x,toY:xi.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1,roam:Kf()},v17Attractors:new Ir,achillesSlash:0,slashCd:0,slashCdMax:1,slashSwingSeq:0,slashAnimT:0,slashFreeT:0,slashCount:0,slashHits:0,labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function Cc(i,e,t,n,s,r){let a=s-t,o=r-n,c=a*a+o*o,l=0;return c>1e-6&&(l=Math.max(0,Math.min(1,((i-t)*a+(e-n)*o)/c))),{cx:t+l*a,cy:n+l*o,t:l}}function RM({hud:i,onStart:e,onSound:t,questMode:n,onMode:s,onUpgrades:r,onPause:a,paused:o,drachmas:c,camPreset:l,onCam:h}){let d=st[Math.max(0,Math.min(9,i.realm-1))],u="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",p={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,We.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,We.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,We.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}}),(0,We.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${d.cssPrimary}44`},children:[(0,We.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,We.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,We.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${d.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,We.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}})]}),(0,We.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,We.jsx)("div",{style:{flex:1}}),(0,We.jsxs)("div",{style:{display:"flex",gap:3,flexShrink:0,alignItems:"center"},children:[(0,We.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":l,onClick:h,title:"Camera: BALL / LOW / HIGH",style:{...p,padding:"0 5px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif'},children:["CAM\xB7",l.toUpperCase()]}),(0,We.jsx)("div",{"data-v13":"mode-toggle",style:{display:"flex",height:22,borderRadius:999,border:"1px solid #c9a24a",overflow:"hidden",background:"#111217"},children:["quest","classic"].map(m=>(0,We.jsx)("button",{type:"button","data-v13-mode":m,onClick:()=>s(m),style:{border:"none",padding:"0 6px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.3,cursor:"pointer",color:n===m?"#1a1206":"#d9c28a",background:n===m?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:m==="quest"?"QUEST":"CLASSIC"},m))}),n==="quest"&&(0,We.jsxs)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:r,"data-v13":"upgrades-btn",children:["\u25C9",c]}),i.mode==="playing"&&(0,We.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:a,"data-v13":"pause-btn",children:o?"\u25B6":"\u275A\u275A"}),(0,We.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:e,children:"New"}),(0,We.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:t,children:i.sound?"On":"Off"})]})]}),(0,We.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${d.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${d.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,We.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,We.jsxs)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:[Math.round(i.score).toLocaleString("en-US"),(0,We.jsxs)("span",{"data-v14":"best",style:{marginLeft:8,fontSize:10,fontWeight:700,letterSpacing:.4,color:"#d9c28a",textShadow:"none",verticalAlign:"middle",whiteSpace:"nowrap"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?" \xB7 \u2605"+i.summits:""]})]}),(0,We.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":d.cssPrimary,textShadow:`0 0 7px ${d.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${d.level}/10 ${d.name}`})]}),(0,We.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,We.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,We.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${d.cssPrimary}, ${d.cssAccent})`,boxShadow:`0 0 8px ${d.cssPrimary}`,transition:"width 120ms linear"}})}),(0,We.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,We.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,We.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function AM(){let i=jt(null),e=jt(null),t=jt(null),n=jt(yu()),s=jt(null),r=jt(!1),a=jt(new Eu),o=jt(new Map),c=jt({L:!1,R:!1}),l=jt(ka()),h=jt(Ls()),d=jt(uu()),u=jt(!1),p=jt(!1),m=jt(!1),[x,g]=Fn(()=>uu()),f=jt(null);f.current||(f.current=new wc(()=>a.current.enabled));let[E,_]=Fn({clip:null,speaker:"",quote:"",visible:!1,seq:0}),M=jt(0),T=jt(wp()),[b,y]=Fn(()=>wp()),v=xn(()=>{let P=gu[(gu.indexOf(T.current)+1)%gu.length];T.current=P,bM(P),y(P)},[]),I=jt(0),S=jt(0);Ui(()=>(document.body.classList.toggle("wrath-quest-fs",x==="quest"),()=>document.body.classList.remove("wrath-quest-fs")),[x]);let[U,O]=Fn(!1),[B,q]=Fn(!1),[H,k]=Fn([]),[W,G]=Fn(!1),[Y,J]=Fn(()=>({drachmas:Ls().drachmas,floor:1,phase:"combat",mode:"attract",dashFrac:1,dashReady:!0,upgrades:Ls().upgrades,bestFloor:Ls().bestFloor})),[ue,_e]=Fn(!1),[Ne,ie]=Fn({score:0,best:Pc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),ce=xn(()=>{let P=n.current,de=c.current.L,Re=c.current.R;o.current.forEach(Rt=>{Rt==="L"&&(de=!0),Rt==="R"&&(Re=!0)}),P.tilted&&(de=!1,Re=!1);let ve=!1,xe=!1;for(let Rt of P.flippers){let lt=Rt.side==="L"?de:Re;lt&&!Rt.pressed&&(ve=!0),!lt&&Rt.pressed&&(xe=!0),Rt.pressed=lt}ve?a.current.flipper(!0):xe&&a.current.flipper(!1)},[]),Ae=xn(()=>{o.current.clear(),c.current.L=!1,c.current.R=!1;let P=n.current;for(let de of P.flippers)de.pressed=!1},[]),Ce=xn((P,de,Re,ve=1.8)=>{let xe=n.current;xe.bannerText=P,xe.bannerSub=de,xe.bannerColor=Re,xe.bannerT=ve},[]),we=xn((P=!0)=>{let de=n.current,Re={id:de.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};de.balls.push(Re),P&&(de.autoLaunchTimer=.42)},[]),ke=xn((P=1)=>{let de=n.current,Re=!1;for(let ve of de.balls)ve.shooter&&(ve.shooter=!1,ve.vy=-(1020+P*240+Math.random()*80),ve.vx=-15,Re=!0);Re&&(de.sisyphusPush=1,de.sisyphusReturn=0,de.plungerPull=0,de.plungerCharging=!1,a.current.launch())},[]),ht=xn(()=>{a.current.unlock(),f.current?.unlock();let P=Math.max(n.current.best,Pc()),de=yu();de.mode="playing",de.best=P,de.camY=2225,n.current=de,globalThis.__wrathGame=de,we(!0);let Re=l.current;d.current==="quest"?(h.current=Ls(),fp(Re,h.current),globalThis.__wrathQuest=Re):Object.assign(Re,ka()),p.current=!1,O(!1),q(!1),d.current!=="quest"&&Ce("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",st[0].cssPrimary,2),f.current?.resetRun(),M.current=1,f.current?.enterFloor(1,!0)},[we,Ce]),tt=xn(P=>{let de=n.current;if(!de.labyrinthActive)return;de.labyrinthActive=!1,de.labyrinthCooldown=12;let Re=de.balls.find(ve=>ve.id===de.labyrinthBallId)??de.balls.find(ve=>!ve.dead);P&&(de.score+=15e3*de.mult,de.score>de.best&&(de.best=de.score,Ac(de.best)),de.labyrinthShield=3,Ce("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),a.current.labyrinthTone(!0)),Re&&(Re.x=En.x,Re.y=En.y-6,Re.vx=(Math.random()-.5)*60,Re.vy=-980,Re.stuckT=0,Re.stuckX=Re.x,Re.stuckY=Re.y,Re.rampCooldown=Math.max(Re.rampCooldown,.6)),s.current?.spawnBurst(En.x,En.y,16769658,22,4.5),de.lightningFlash=.6,_e(!1),r.current=!1},[Ce]),ut=xn(()=>{a.current.enabled=!a.current.enabled,a.current.enabled?a.current.unlock():f.current?.stopVoice(),ie(P=>({...P,sound:a.current.enabled}))},[]),Oe=xn(P=>{let de=n.current;if(!(de.mode!=="playing"||de.tilted)){de.tiltCount+=1,de.tiltDecay=3.5,de.shakeX=P*10,de.shakeY=-6,de.shakeT=.16;for(let Re of de.balls)!Re.shooter&&!Re.pegasusCarry&&(Re.vx+=P*115,Re.vy-=75);de.tiltCount>=3?(de.tilted=!0,Ae(),Ce("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):Ce("NUDGE!",de.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[Ae,Ce]),Z=xn(()=>{a.current.unlock(),u.current=!0},[]),$=xn(P=>{if(d.current===P)return;d.current=P,lp(P),g(P);let de=yu();de.best=Math.max(n.current.best,Pc()),n.current=de,globalThis.__wrathGame=de,Object.assign(l.current,ka()),p.current=!1,O(!1),q(!1),f.current?.resetRun(),M.current=0,Ae()},[Ae]),le=xn(()=>{h.current=Ls(),J(P=>({...P,drachmas:h.current.drachmas,upgrades:{...h.current.upgrades},bestFloor:h.current.bestFloor})),m.current=!0,G(!0)},[]),he=xn(()=>{m.current=!1,G(!1)},[]),ee=xn(P=>{let de=h.current,Re=de.upgrades[P],ve=du(P,Re);ve===null||de.drachmas<ve||(de.drachmas-=ve,de.upgrades[P]=Re+1,Ga(de),a.current.bumper(660),J(xe=>({...xe,drachmas:de.drachmas,upgrades:{...de.upgrades}})))},[]),pe=xn(()=>{if(n.current.mode!=="playing")return;let de=!p.current;p.current=de,O(de),de&&Ae()},[Ae]),Te=xn(P=>{let de=l.current;if(de.phase!=="blessing")return;xp(de,P);let Re=Math.min(10,de.floor+1);fu(de,Re);let ve=Ds[Re-1];Fi(de,`FLOOR ${Re} \xB7 ${ve.realm}`,`DEFEAT THE ${ve.foes[0].toUpperCase()}S & ${ve.boss.toUpperCase()}!`,2),a.current.realmUp(st[Re-1].noteHz),M.current=Re,f.current?.enterFloor(Re,!0),q(!1)},[]),$e=xn(P=>{let de=n.current,Re=de.pegasus;Re.cooldown>0||P.pegasusCarry||(Re.cooldown=4.5,Re.charge+=1,Re.active=!0,Re.carryBallId=P.id,Re.x=P.x,Re.y=P.y,Re.z=2.6,P.pegasusCarry=!0,P.pegasusTargetY=Math.max(135,P.y-500),P.vx=0,P.vy=-440,a.current.pegasusSwoop(),s.current?.spawnBurst(P.x,P.y,16771189,18,4.5),Re.charge>=2?(Re.charge=0,de.mult=Math.min(8,de.mult+1),de.score+=5e4*de.mult,de.score>de.best&&(de.best=de.score,Ac(de.best)),Ce("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${de.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(de.score+=2e4*de.mult,de.score>de.best&&(de.best=de.score,Ac(de.best)),Ce("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[Ce]),rt=xn(P=>{P.preventDefault(),a.current.unlock();let de=n.current;if(de.mode==="attract"||de.mode==="gameover"){ht();return}let Re=i.current;if(!Re)return;try{Re.setPointerCapture(P.pointerId)}catch{}let ve=Re.getBoundingClientRect(),xe=(P.clientX-ve.left)/Math.max(1,ve.width),Rt=(P.clientY-ve.top)/Math.max(1,ve.height);if(de.balls.some(yt=>yt.shooter)&&ke(1),Rt<.22){Oe(xe<.5?-1:1);return}let lt=xe<.5?"L":"R";o.current.set(P.pointerId,lt),ce()},[ht,ke,Oe,ce]),xt=xn(P=>{o.current.has(P.pointerId)&&(o.current.delete(P.pointerId),ce())},[ce]);return Ui(()=>{let P=f.current;P.installUnlock();let de=P.subscribe(ve=>_(ve)),Re=window.setTimeout(()=>P.preloadAll(),1200);return globalThis.__wrathStory={clips:Fr,url:ve=>Wa(ve),trigger:ve=>P.trigger(ve,{force:!0}),enterFloor:ve=>P.enterFloor(ve,!0),unlock:()=>P.unlock(),stop:()=>P.stopVoice(),hide:()=>P.hideBanner(),debug:()=>P.debug(),checkLoads:async()=>Promise.all(Fr.map(async ve=>{try{let xe=await fetch(Wa(ve),{cache:"no-store"}),Rt=await xe.arrayBuffer();return{clip:ve,status:xe.status,bytes:Rt.byteLength,type:xe.headers.get("content-type")}}catch(xe){return{clip:ve,status:0,bytes:0,error:String(xe)}}}))},()=>{de(),window.clearTimeout(Re)}},[]),Ui(()=>{let P=xe=>{a.current.unlock();let Rt=n.current;xe.code==="ShiftLeft"||xe.code==="ArrowLeft"||xe.code==="KeyZ"?(c.current.L=!0,ce(),xe.code==="ShiftLeft"&&Rt.mode==="playing"&&!Rt.balls.some(lt=>lt.shooter)&&Z()):xe.code==="ShiftRight"||xe.code==="ArrowRight"||xe.code==="Slash"?(c.current.R=!0,ce(),xe.code==="ShiftRight"&&Rt.mode==="playing"&&!Rt.balls.some(lt=>lt.shooter)&&Z()):xe.code==="Space"||xe.code==="Enter"?Rt.mode!=="playing"?ht():xe.code==="Space"&&!Rt.balls.some(lt=>lt.shooter)?Z():ke(1):xe.code==="KeyD"?Z():xe.code==="KeyP"?pe():xe.code==="KeyX"?Oe(-1):xe.code==="Period"&&Oe(1)},de=xe=>{xe.code==="ShiftLeft"||xe.code==="ArrowLeft"||xe.code==="KeyZ"?(c.current.L=!1,ce()):(xe.code==="ShiftRight"||xe.code==="ArrowRight"||xe.code==="Slash")&&(c.current.R=!1,ce())},Re=xe=>{xe.touches.length===0&&(o.current.clear(),ce())},ve=()=>{document.hidden&&Ae()};return window.addEventListener("keydown",P),window.addEventListener("keyup",de),window.addEventListener("blur",Ae),window.addEventListener("touchend",Re,{passive:!0}),window.addEventListener("touchcancel",Ae,{passive:!0}),document.addEventListener("visibilitychange",ve),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",de),window.removeEventListener("blur",Ae),window.removeEventListener("touchend",Re),window.removeEventListener("touchcancel",Ae),document.removeEventListener("visibilitychange",ve)}},[ce,Ae,ht,ke,Oe,Z,pe]),Ui(()=>{let P=e.current,de=t.current,Re=i.current;if(!P||!de||!Re)return;let ve=null;try{ve=new gc(P),s.current=ve,globalThis.__wrathWebGL=!0}catch(N){console.error("WebGL init failed:",N),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let xe=new ResizeObserver(()=>{let N=Re.getBoundingClientRect(),C=Math.max(1,Math.floor(N.width)),ae=Math.max(1,Math.floor(N.height));ve?.resize(C,ae);let me=Math.min(window.devicePixelRatio||1,2);de.width=Math.floor(C*me),de.height=Math.floor(ae*me)});xe.observe(Re);let Rt=0,lt=performance.now(),yt=0,L=N=>{let C=n.current;C.score+=N*C.mult,C.score>C.best&&(C.best=C.score,Ac(C.best))},w=()=>d.current==="quest"&&l.current.active,ne=()=>{let N=l.current;return w()&&(p.current||m.current||N.phase==="blessing")},He=()=>{let N=n.current,C=null;for(let ae of N.balls)ae.dead||(!C||ae.y<C.y)&&(C=ae);return C},be=()=>n.current,Xe=N=>{let C=be();C.shakeX=(Math.random()<.5?-1:1)*N,C.shakeY=(Math.random()<.5?-1:1)*N*.6,C.shakeT=Math.max(C.shakeT,.2)},Je=(N,C,ae,me)=>{(N||C)&&(I.current=Math.max(I.current,.035),S.current=Math.max(S.current,N?.09:.06)),N&&Xe(5),ae&&me&&Xe(9)},ye=(N,C,ae)=>{let me=l.current,Ie=h.current;if(!N.alive||me.phase!=="combat")return;let ot=Ec(Ie)*vc(me)*C,oe=ae!==null&&me.dashBallId===ae.id&&me.dashT>0;oe&&(ot*=1.6+Ie.upgrades.dash*.12+me.blessings.hermes*.35,me.dashBallId=null,me.dashT=0),N.hitCd=.22;let Lt=za(me,Ie,N,ot,{dash:oe});Je(Lt.crit,oe,Lt.killed,N.boss),Ee(),oe&&f.current?.hit("achilles_strike",{priority:!0}),f.current?.hit(xu(N.name,N.boss)),oe&&Bi(me,N.x,N.y-N.r-34,"DASH STRIKE!","#ffd75e",12),ve?.spawnBurst(N.x,N.y,oe?16766814:16773568,oe?14:6,3),L(Math.round(ot)*10)},Ee=()=>{n.current.achillesSlash++},Ye=()=>{let N=l.current,C=h.current;if(N.phase!=="combat"||_c(N).length>0)return;if(N.wave<N.wavesTotal){N.stagesCleared++;let me=N.wave+1;pu(N,N.floor,me);let Ie=me>=N.wavesTotal;Fi(N,Ie?`BOSS WAVE ${me}/${N.wavesTotal}!`:`WAVE ${me}/${N.wavesTotal}`,Ie?`${Ds[N.floor-1].boss.toUpperCase()} ENTERS THE BATTLE!`:"THE ENEMY REINFORCEMENTS ARRIVE!",1.8),a.current.realmUp(st[N.floor-1].noteHz*1.2),Xe(6);return}N.stagesCleared++,N.gateOpen=!0,N.gateShatter=1,Xe(8),I.current=Math.max(I.current,.035),S.current=Math.max(S.current,.08),N.phase="cleared",N.phaseT=0;let ae=bc(N,C,12+N.floor*4,197,Lr(N.floor)+60);C.bestFloor<N.floor&&(C.bestFloor=N.floor),Ga(C),L(1e4*N.floor),ct(),N.floor>=10?Fi(N,"FLOOR CLEARED! GATE UNLOCKED!","ZEUS'S AVATAR HAS FALLEN!",2.2):Fi(N,"FLOOR CLEARED! GATE UNLOCKED!","+"+ae+" DRACHMAS \xB7 CLIMB TO FLOOR "+(N.floor+1)+"!",2.2),a.current.realmUp(st[N.floor-1].noteHz)},ct=()=>{let N=n.current;N.lightningFlash=Math.max(N.lightningFlash,.7),N.realmFlash=1},V=(N,C)=>{if(!w())return;let me=l.current.enemies.find(Ie=>Ie.alive&&Ie.bumper===N);me&&me.hitCd<=0&&ye(me,1,C),Ye()},ge=(N,C)=>{if(!w())return;let me=l.current.enemies.find(Ie=>Ie.alive&&Ie.target===N);me&&me.hitCd<=0&&ye(me,1.25,C),Ye()},Le=(N,C)=>{if(!w())return;let ae=l.current,me=h.current;if(ae.blessings.poseidon<=0||ae.phase!=="combat"||ae.flipperWaveCd>0)return;ae.flipperWaveCd=.45;let Ie=170;Dr(ae,{kind:"ring",x:N.x,y:N.y,x2:N.x,y2:N.y,life:.5,maxLife:.5,color:"#3fb8ff",r:Ie*.6});let ot=!1;for(let oe of ae.enemies)oe.alive&&Math.hypot(oe.x-N.x,oe.y-N.y)<Ie&&(za(ae,me,oe,Ec(me)*vc(ae)*.6*ae.blessings.poseidon,{crit:!1}),ot=!0);ot&&Ye()},Ve=N=>{let C=l.current;if(!(C.phase!=="combat"||N.shooter||N.rampId!==null)){for(let ae of C.enemies){if(!ae.alive||ae.bumper>=0||ae.target>=0||ae.hitCd>0)continue;let me=N.x-ae.x,Ie=N.y-ae.y,ot=ae.r+9.5,oe=Math.hypot(me,Ie);if(oe<ot&&oe>1e-4){let Lt=me/oe,Vt=Ie/oe;N.x=ae.x+Lt*(ot+.5),N.y=ae.y+Vt*(ot+.5);let Wt=N.vx*Lt+N.vy*Vt;Wt<0&&(N.vx-=1.6*Wt*Lt,N.vy-=1.6*Wt*Vt),N.vx+=Lt*120,N.vy+=Vt*120,ye(ae,1,N)}}Ye()}},Qe=N=>{let C=l.current;if(N.shooter||N.rampId!==null||N.pegasusCarry||N.odysseyCarry)return;let ae=Lr(C.floor);C.gateOpen?C.phase==="cleared"&&C.floor<10&&N.y<ae-9.5&&je():C.phase==="combat"&&N.vy<0&&N.y-9.5<ae&&N.y>ae-80&&(N.y=ae+9.5,N.vy=Math.max(160,Math.abs(N.vy)*.55),C.calloutT<=.2&&Fi(C,"GOLDEN GATE SEALED",_c(C).length+" FOES REMAIN ON FLOOR "+C.floor,.9))},je=()=>{let N=l.current;N.phase!=="cleared"||N.floor>=10||(N.phase="blessing",N.picker=gp(N),k([...N.picker]),q(!0),Ae())},Et=()=>{let N=d.current==="quest",C=h.current;return Mc(N?C.upgrades.dash:0,N?l.current.blessings.hermes:0)},De=()=>{let N=l.current,C=h.current,ae=n.current;if(!u.current||(u.current=!1,ae.mode!=="playing"||ae.slashCd>0||ne()||p.current||ae.labyrinthActive))return;let me=ae.balls.find(Q=>!Q.dead&&!Q.shooter&&!Q.pegasusCarry&&!Q.odysseyCarry&&Q.rampId===null);if(!me)return;let Ie=w(),ot=op;ae.slashCount++,ae.slashSwingSeq++,ae.slashAnimT=.28,ae.slashCdMax=Et(),ae.slashCd=ae.slashCdMax,ae.slashFreeT=.45,a.current.swordWhoosh(),f.current?.hit("achilles_dash",{priority:!0});let oe=0,Lt=new Set,Vt=Q=>{if(!Ie||!Q.alive||N.phase!=="combat"||Lt.has(Q.id))return;Lt.add(Q.id);let ze=C.upgrades.dash,zt=Ec(C)*vc(N)*(1.7+ze*.12+N.blessings.hermes*.2),_t=za(N,C,Q,zt,{dash:!1,slash:!0});Q.hitCd=.22,Je(_t.crit,!0,_t.killed,Q.boss),ae.achillesSlash++,f.current?.hit(xu(Q.name,Q.boss)),Bi(N,Q.x,Q.y-Q.r-36,`SLASH! -${_t.dmg}`,"#ffb347",14),ve?.spawnBurst(Q.x,Q.y,16761418,14,3.2),L(Math.round(zt)*10),oe++};if(Ie&&N.phase==="combat")for(let Q of N.enemies)Q.alive&&Math.hypot(Q.x-me.x,Q.y-me.y)<=ot+Q.r&&Vt(Q);for(let Q=0;Q<zn.length;Q++){let ze=zn[Q];if(Math.hypot(ze.x-me.x,ze.y-me.y)>ot+ze.r)continue;if(ae.bumperFlash[Q]=1,ae.godFlash[ze.realm-1]=1,L(ze.points),a.current.bumper(st[ze.realm-1].noteHz*1.4),ve?.spawnBurst(ze.x,ze.y,st[ze.realm-1].primary,10,3.2),oe++,Ie){let _t=N.enemies.find(At=>At.alive&&At.bumper===Q);_t&&Vt(_t)}let zt=Rp[Q];zt&&f.current?.hit(zt),Q===gs&&(L(2500),ae.prometheusFlash=1,ae.prometheusPeck=1,a.current.eagleSquawk())}for(let Q=0;Q<Vn.length;Q++){let ze=Vn[Q];if(ze.kind==="drop"&&ae.targetDown[Q])continue;let zt=ot+Math.max(ze.w,ze.h)*.5;if(!(Math.hypot(ze.x-me.x,ze.y-me.y)>zt)){if(ae.targetFlash[Q]=1,L(ze.points),ve?.spawnBurst(ze.x,ze.y,st[ze.realm-1].primary,10,3),oe++,Ie){let _t=N.enemies.find(At=>At.alive&&At.target===Q);_t&&Vt(_t)}else{let _t=ze.kind==="shield"?"hit_athena":ze.kind==="crown"?"hit_zeus":ze.realm===3?"hit_ares":ze.realm===6?"hit_artemis":"hit_hermes";f.current?.hit(_t)}if(ze.kind==="pegasus")$e(me);else if(ze.kind==="crown")ae.summits+=1,ae.mult=Math.min(8,ae.mult+1),ae.lightningFlash=1,ae.realmFlash=1,a.current.zeusThunder(),Ce("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! \xB7 ${ae.mult}X`,"#ffe97d",3),f.current?.trigger("victory_olympus"),ae.godFlash[9]=1,me.gold=!0;else if(ze.kind==="shield")ae.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(st[7].noteHz),Ce("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",st[7].cssPrimary,1.8);else if(ze.kind==="drop"){ae.targetDown[Q]=!0,a.current.bumper(st[ze.realm-1].noteHz*1.8);let _t=Vn.map((At,R)=>({d:At,idx:R})).filter(At=>At.d.kind==="drop"&&At.d.realm===ze.realm);_t.every(At=>ae.targetDown[At.idx])&&(L(25e3),Ce(`${st[ze.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",st[ze.realm-1].cssPrimary,1.6),_t.forEach(At=>ae.targetDown[At.idx]=!1))}}}Ie&&Ye(),ae.slashHits+=oe,oe>0&&(a.current.swordClang(),I.current=Math.max(I.current,.04),f.current?.hit("achilles_strike",{priority:!0}),Ie||Ce("SWORD SLASH!",`${oe} TARGET${oe===1?"":"S"} STRUCK`,"#ffcf5a",.8));let Wt=me.vx,Qt=me.vy,F=Math.hypot(Wt,Qt);if(F<30){let Q=me.x,ze=me.y-100,zt=1/0;if(Ie)for(let _t of N.enemies){if(!_t.alive)continue;let At=Math.hypot(_t.x-me.x,_t.y-me.y);At<zt&&(zt=At,Q=_t.x,ze=_t.y)}Wt=Q-me.x,Qt=ze-me.y,F=Math.hypot(Wt,Qt)||1}Wt/=F,Qt/=F;let D=300+(Ie?C.upgrades.dash*15:0),Pe=me.vx*Wt+me.vy*Qt;Pe<D&&(me.vx+=Wt*(D-Math.max(0,Pe)),me.vy+=Qt*(D-Math.max(0,Pe)));let re=Math.hypot(me.vx,me.vy);re>900&&(me.vx*=900/re,me.vy*=900/re),me.stuckT=0,me.stuckX=me.x,me.stuckY=me.y,ve?.spawnBurst(me.x,me.y,16766814,8,2)},Pt=()=>{let N=l.current,C=h.current,ae=n.current},ft=N=>{let C=l.current,ae=h.current,me=n.current;if(!(!w()||me.mode!=="playing")&&!(p.current||m.current)&&(yp(C,N),C.dashT>0&&(C.dashT-=N*Rc,C.dashT<=0&&(C.dashBallId=null)),C.phase!=="blessing")){if(Pt(),C.phase==="combat"){let Ie=me.balls.filter(ot=>!ot.dead&&!ot.shooter&&ot.rampId===null&&!ot.pegasusCarry&&!ot.odysseyCarry);for(let ot of C.enemies)if(!(!ot.alive||!ot.boss)){if(ot.pulseCd-=N,ot.pulseCd<=0){ot.pulseCd=Math.max(2.6,4.6-C.floor*.18);let oe=!1;for(let Lt of Ie){let Vt=Lt.x-ot.x,Wt=Lt.y-ot.y,Qt=Math.hypot(Vt,Wt);if(Qt<150&&Qt>.001){if(C.dashBallId===Lt.id&&C.dashT>0||me.slashFreeT>0)continue;let D=520*(1-Qt/150)+160;Lt.vx+=Vt/Qt*D,Lt.vy+=Wt/Qt*D+120,oe=!0}}oe&&(Dr(C,{kind:"ring",x:ot.x,y:ot.y,x2:ot.x,y2:ot.y,life:.5,maxLife:.5,color:"#ff5a72",r:90}),Bi(C,ot.x,ot.y+ot.r+18,"COUNTER-PULSE!","#ff8a9a",11),f.current?.hit(xu(ot.name,!0)))}if(!ot.summoned&&ot.hp<ot.maxHp*.5&&C.floor>=3){ot.summoned=!0;let oe=dp(C,ot);oe&&(Fi(C,`${ot.name.toUpperCase()} SUMMONS AID!`,"A MINION JOINS THE FIGHT",1.4),ve?.spawnBurst(oe.x,oe.y,16734834,14,3.5))}}if(C.floor>=2){let ot=_M(C.floor);for(let oe of Ie){let Lt=Math.hypot(oe.x-ot.x,oe.y-ot.y);if(Lt<ot.r){let Vt=1-Lt/ot.r;oe.vy+=380*Vt*N*Rc,oe.vx+=(ot.x-oe.x)*1.2*Vt*N*Rc}}}}if(C.blessings.ares>0&&(C.trailT-=N,C.trailT<=0)){C.trailT=.06;for(let Ie of me.balls)!Ie.dead&&!Ie.shooter&&ve?.spawnBurst(Ie.x,Ie.y+6,16738858,1,1.2)}if(C.phase==="cleared")if(C.phaseT+=N,C.floor>=10){if(C.phaseT>1.4){C.phase="victory",ae.wins+=1,ae.bestFloor=10;let Ie=bc(C,ae,120,197,120);Ga(ae),Fi(C,"OLYMPUS CONQUERED!","ODYSSEY COMPLETE \xB7 +"+Ie+" DRACHMAS",6),f.current?.trigger("victory_olympus"),me.mode="gameover"}}else{let Ie=He();(C.phaseT>6||Ie&&Ie.y<cp(C.floor)-250)&&je()}}},et=N=>{let C=l.current;if(C.shieldReady)C.shieldReady=!1,Bi(C,N.x,N.y-60,"AEGIS SAVED YOU!","#ffd166",14);else if(C.hearts>0)C.hearts-=1,Bi(C,N.x,N.y-60,"-1 \u2665","#ff4d6a",16);else return!1;return N.dead=!1,N.shooter=!1,N.x=197,N.y=2330,N.vx=(Math.random()-.5)*80,N.vy=-760,N.z=0,N.rampId=null,N.stuckT=0,N.stuckX=N.x,N.stuckY=N.y,ve?.spawnBurst(N.x,N.y,16765286,18,4),Fi(C,"THE FATES SPARE YOU!",C.hearts+" HEART"+(C.hearts===1?"":"S")+" LEFT",1.4),a.current.realmUp(330),!0},Ht=N=>{let C=n.current;C.time+=N;for(let F=0;F<C.bumperFlash.length;F++)C.bumperFlash[F]=Math.max(0,C.bumperFlash[F]-N*4.5);for(let F=0;F<C.targetFlash.length;F++)C.targetFlash[F]=Math.max(0,C.targetFlash[F]-N*4);for(let F=0;F<C.slingFlash.length;F++)C.slingFlash[F]=Math.max(0,C.slingFlash[F]-N*5);for(let F=0;F<C.checkpointFlash.length;F++)C.checkpointFlash[F]=Math.max(0,C.checkpointFlash[F]-N*3);for(let F=0;F<C.checkpointCooldown.length;F++)C.checkpointCooldown[F]=Math.max(0,C.checkpointCooldown[F]-N);for(let F=0;F<C.rampFlash.length;F++)C.rampFlash[F]=Math.max(0,C.rampFlash[F]-N*2.2);for(let F=0;F<C.godFlash.length;F++)C.godFlash[F]=Math.max(0,C.godFlash[F]-N*2.8);C.lightningFlash=Math.max(0,C.lightningFlash-N*1.4),C.realmFlash=Math.max(0,C.realmFlash-N*1.8),C.bannerT>0&&(C.bannerT=Math.max(0,C.bannerT-N)),C.pegasus.cooldown>0&&(C.pegasus.cooldown=Math.max(0,C.pegasus.cooldown-N)),C.odyssey.cooldown>0&&(C.odyssey.cooldown=Math.max(0,C.odyssey.cooldown-N));{let F=C.odyssey;if(F.phase===0){let D=F.roam;D.x=F.x,D.y=F.y,D.heading=F.heading,jf(D,N,C.time),F.x=D.x,F.y=D.y,F.heading=D.heading,F.rowRate=.8+D.speed/70,F.carry=!1}else if(F.phase===1){F.t+=N;let D=Math.min(1,F.t/F.dur),Pe=D*D*(3-2*D),re=F.toX-F.fromX,Q=F.toY-F.fromY,ze=Math.hypot(re,Q)||1,zt=Math.sin(D*Math.PI)*Math.min(70,ze*.18)*(F.toX>=F.fromX?-1:1),_t=F.fromX+re*Pe+-Q/ze*zt,At=F.fromY+Q*Pe+re/ze*zt,R=_t-F.x,X=At-F.y;R*R+X*X>.01&&(F.heading=Math.atan2(X,R)),F.x=_t,F.y=At,F.rowRate=2.6,F.carry=!0;let K=C.balls.find(j=>j.id===F.ballId);K&&!K.dead&&(K.x=F.x+7,K.y=F.y,K.vx=0,K.vy=0,K.z=.92,K.odysseyCarry=!0),D>=1&&(K&&!K.dead&&(K.odysseyCarry=!1,K.x=F.destX,K.y=F.destY,K.z=0,K.vx=(Math.random()-.5)*120,K.vy=F.destName==="OLYMPUS"?-150:190,K.stuckT=0,K.stuckX=K.x,K.stuckY=K.y,K.boxT=0,K.boxMinX=K.boxMaxX=K.x,K.boxMinY=K.boxMaxY=K.y,K.rampCooldown=Math.max(K.rampCooldown,.8),ve?.spawnBurst(K.x,K.y,8382719,18,4)),F.ballId=null,F.carry=!1,F.cooldown=qf,F.phase=2,F.t=0,F.dur=1.3,F.fromX=F.x,F.fromY=F.y,hc(F.roam,F.destY),F.toX=F.roam.tx,F.toY=F.roam.ty,Ce(`LANDED AT ${F.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{F.t+=N;let D=Math.min(1,F.t/F.dur),Pe=D*D*(3-2*D),re=F.toX,Q=F.toY,ze=F.fromX+(re-F.fromX)*Pe,zt=F.fromY+(Q-F.fromY)*Pe,_t=ze-F.x,At=zt-F.y;_t*_t+At*At>.01&&(F.heading=Math.atan2(At,_t)),F.x=ze,F.y=zt,F.rowRate=1.6,D>=1&&(F.phase=0,F.t=0,F.roam.x=F.x,F.roam.y=F.y,F.roam.heading=F.heading)}}if(C.shakeT>0&&(C.shakeT=Math.max(0,C.shakeT-N),C.shakeT<=0&&(C.shakeX=0,C.shakeY=0)),C.tiltDecay>0&&(C.tiltDecay-=N,C.tiltDecay<=0&&(C.tiltCount=Math.max(0,C.tiltCount-1))),C.mode==="attract"){let F=(Math.sin(C.time*.28-Math.PI*.5)+1)*.5;C.camY=2160-F*1780,C.activeRealm=qa(C.camY).level,C.pegasus.wingPhase+=N*7.2,C.pegasus.x=197+Math.sin(C.time*.9)*115,C.pegasus.y=C.camY-120+Math.cos(C.time*1.1)*45,C.pegasus.z=3.6+Math.sin(C.time*2.2)*.45,C.pegasus.heading=Math.cos(C.time*.9)*.42;return}if(C.autoLaunchTimer>0&&(C.autoLaunchTimer-=N,C.plungerPull=Math.min(1,(.42-C.autoLaunchTimer)*2.4),C.autoLaunchTimer<=0&&ke(1)),C.labyrinthActive){C.labyrinthTime+=N;return}ft(N);{let F=n.current;F.slashCd>0&&(F.slashCd=Math.max(0,F.slashCd-N)),F.slashAnimT>0&&(F.slashAnimT=Math.max(0,F.slashAnimT-N)),F.slashFreeT>0&&(F.slashFreeT=Math.max(0,F.slashFreeT-N)),De()}if(ne())return;if(I.current>0){I.current-=N;return}let ae=8,me=N*Rc,Ie=me/ae,ot=570;for(let F=0;F<ae;F++){for(let D=0;D<C.flippers.length;D++){let Pe=C.flippers[D],re=kn[D];Pe.prevAngle=Pe.angle;let Q=Pe.pressed?re.upAngle:re.restAngle,ze=Pe.pressed?25:14,zt=Q-Pe.angle,_t=ze*Ie;Math.abs(zt)<=_t?Pe.angle=Q:Pe.angle+=Math.sign(zt)*_t,Pe.omega=(Pe.angle-Pe.prevAngle)/Ie}for(let D of C.balls){if(D.dead)continue;if(D.odysseyCarry){D.vx=0,D.vy=0,D.z=.92;continue}if(D.pegasusCarry){D.x+=(197-D.x)*Math.min(1,Ie*6),D.y-=520*Ie,D.vx=0,D.vy=-520,C.pegasus.x=D.x,C.pegasus.y=D.y-10,C.pegasus.z=3.2,C.pegasus.heading=0,D.y<=D.pegasusTargetY&&(D.pegasusCarry=!1,D.vy=-260,D.vx=(Math.random()-.5)*90,C.pegasus.active=!1,C.pegasus.carryBallId=null,ve?.spawnBurst(D.x,D.y,16771189,16,4));continue}if(D.rampId!==null){let re=es[D.rampId];D.rampDist+=re.speed*Ie;let Q=wM(D.rampId,D.rampDist);D.x=Q.x,D.y=Q.y,D.z=Q.z,D.vx=0,D.vy=re.kind==="climb"?-re.speed:re.speed,C.rampFlash[D.rampId]=Math.max(C.rampFlash[D.rampId],.85),F===0&&Math.random()<.4&&ve?.spawnBurst(D.x,D.y,re.color,1,2),Q.done&&(D.rampId=null,D.rampDist=0,D.z=0,D.vx=re.exitVx,D.vy=re.exitVy,D.rampCooldown=1.2,ve?.spawnBurst(D.x,D.y,re.color,10,3));continue}if(D.rampCooldown>0&&(D.rampCooldown=Math.max(0,D.rampCooldown-Ie)),D.z=0,D.shooter){D.x=776*.5,D.y=2436,D.vx=0,D.vy=0;continue}D.vy+=ot*Ie;let Pe=Math.hypot(D.vx,D.vy);if(Pe>1380){let re=1380/Pe;D.vx*=re,D.vy*=re}if(D.x+=D.vx*Ie,D.y+=D.vy*Ie,D.rampCooldown<=0){for(let re of es){let Q=D.x-re.mouthX,ze=D.y-re.mouthY;if(Q*Q+ze*ze<=re.mouthR*re.mouthR&&(re.minVy===0?Math.hypot(D.vx,D.vy)>=90:D.vy<=re.minVy)){D.rampId=re.id,D.rampDist=0,C.rampFlash[re.id]=1,L(re.points),a.current.rampRide(re.kind),ve?.spawnBurst(re.mouthX,re.mouthY,re.color,12,3.5),Ce(re.name,re.subtitle,re.cssColor,2);break}}if(D.rampId!==null)continue}if(C.labyrinthCooldown<=0&&!C.labyrinthActive&&Math.hypot(D.x-En.x,D.y-En.y)<En.r+9.5*.4){C.labyrinthActive=!0,C.labyrinthBallId=D.id,C.labyrinthTime=0,D.vx=0,D.vy=0,D.x=En.x,D.y=En.y,a.current.labyrinthTone(!1),ve?.spawnBurst(En.x,En.y,13935671,18,3.5),Ce("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2),f.current?.hit("hit_minotaur",{priority:!0});continue}{let re=C.odyssey;if(re.phase===0&&re.cooldown<=0&&C.mode==="playing"&&!D.dead&&!D.shooter&&!D.pegasusCarry&&D.rampId===null&&Math.hypot(D.x-re.x,D.y-re.y)<au){let Q=Math.floor(Math.random()*Is.length);Q===re.lastDrop&&(Q=(Q+1+Math.floor(Math.random()*(Is.length-1)))%Is.length),Math.abs(Is[Q].y-D.y)<160&&(Q=(Q+3)%Is.length),re.lastDrop=Q;let ze=Is[Q];re.phase=1,re.t=0,re.dur=ou,re.fromX=re.x,re.fromY=re.y,re.destName=ze.name,re.destX=ze.x,re.destY=ze.y,re.toX=ze.x-7,re.toY=ze.y,re.ballId=D.id,re.carry=!0,D.odysseyCarry=!0,D.vx=0,D.vy=0,D.x=re.x+7,D.y=re.y,D.z=.92,D.stuckT=0,L(500),a.current.odysseyVoyage(),f.current?.trigger("odyssey_sail"),ve?.spawnBurst(re.x,re.y,8382719,16,3.5),Ce("ODYSSEY VOYAGE! +500",`SAILING TO ${ze.name}!`,"#7fe8ff",1.6);continue}}for(let re of $a)Math.abs(D.x-re.x)<re.w*.5+9.5*.5&&Math.abs(D.y-re.y)<re.h*.5&&(D.vy=Math.min(D.vy-1800*Ie,re.vy),D.vx+=re.vx*Ie*4,F===0&&Math.random()<.35&&ve?.spawnBurst(D.x,D.y,st[re.realm-1].primary,2,2.2));if(!D.shooter&&!D.pegasusCarry&&D.rampId===null){for(let re of Tu)if(D.x>=re.x1&&D.x<=re.x2&&D.y>=re.y1&&D.y<=re.y2){D.vy>Ic&&(D.vy=Math.max(Ic,D.vy-Su*Ie)),D.vx+=(re.side<0?1:-1)*60*Ie,C.phalanxCooldown<=0&&(C.phalanxCooldown=wu,C.phalanxFlash=1,L(300),a.current.phalanx(),Ce("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),f.current?.trigger("sparta"),ve?.spawnBurst(D.x,D.y,14726734,12,3.2));break}}for(let re=0;re<Or.length;re++){let Q=Or[re];D.y<Q.y-165&&D.vy<-80&&!C.checkpointArmed[re]&&C.checkpointCooldown[re]<=0&&(C.checkpointArmed[re]=!0,C.checkpointFlash[re]=.8),C.checkpointArmed[re]&&D.vy>0&&D.x>=Q.x1-9.5&&D.x<=Q.x2+9.5&&D.y+9.5>=Q.y-6&&D.y-9.5<=Q.y+10&&(D.y=Q.y-9.5-6,D.vy=-Math.max(460,Math.abs(D.vy)*.85),D.vx+=(Math.random()-.5)*110,C.checkpointArmed[re]=!1,C.checkpointCooldown[re]=4,C.checkpointFlash[re]=1,L(2500),a.current.bumper(420),ve?.spawnBurst(D.x,Q.y,st[Q.realm-1].primary,10,3))}for(let re of Za){let{cx:Q,cy:ze}=Cc(D.x,D.y,re.x1,re.y1,re.x2,re.y2),zt=D.x-Q,_t=D.y-ze,At=Math.hypot(zt,_t);if(At<9.5&&At>1e-5){let R=zt/At,X=_t/At;D.x=Q+R*9.5,D.y=ze+X*9.5;let K=D.vx*R+D.vy*X;if(K<0){let j=re.rest??.55;D.vx-=(1+j)*K*R,D.vy-=(1+j)*K*X,re.sling&&re.slingId!==void 0&&Math.abs(K)>65&&(D.vx+=R*380,D.vy+=X*380-110,C.slingFlash[re.slingId]=1,L(1200),a.current.bumper(310),ve?.spawnBurst(Q,ze,st[C.activeRealm-1].primary,6,2.5))}}}for(let re=0;re<C.flippers.length;re++){let Q=kn[re],ze=C.flippers[re],zt=Q.px+Math.cos(ze.angle)*Q.len,_t=Q.py+Math.sin(ze.angle)*Q.len,{cx:At,cy:R,t:X}=Cc(D.x,D.y,Q.px,Q.py,zt,_t),K=Q.rBase+(Q.rTip-Q.rBase)*X,j=9.5+K,se=D.x-At,qe=D.y-R,it=Math.hypot(se,qe);if(it<j&&it>1e-5){let Ue=se/it,Ze=qe/it;D.x=At+Ue*(j+.3),D.y=R+Ze*(j+.3);let pt=At-Q.px,mt=R-Q.py,Nt=-ze.omega*mt,dt=ze.omega*pt,Bt=D.vx-Nt,on=D.vy-dt,$t=Bt*Ue+on*Ze,Jt=ze.pressed&&Math.abs(ze.omega)<1.5&&Math.abs(ze.angle-Q.upAngle)<.06&&Ze<-.2;if($t<0){let ln=Math.abs(ze.omega)>2?.85:.42;if(Jt&&(ln=.1),D.vx-=(1+ln)*$t*Ue,D.vy-=(1+ln)*$t*Ze,Q.side==="L"&&ze.omega<-4||Q.side==="R"&&ze.omega>4){let at=230+X*290;D.vx+=Ue*at*.55,D.vy=Math.min(D.vy-at*.88,-680-X*340)}else X<.25&&Math.hypot(D.vx,D.vy)<95&&!ze.pressed&&(D.vx+=(Q.side==="L"?1:-1)*55)}if(w()&&$t<0&&Le(D,re),Jt){let ln=Math.cos(ze.angle),at=Math.sin(ze.angle),vn=D.vx*ln+D.vy*at;Math.abs(vn)<260&&(D.vx-=ln*vn*.16,D.vy-=at*vn*.16)}}}for(let re=0;re<zn.length;re++){let Q=zn[re],ze=D.x-Q.x,zt=D.y-Q.y,_t=Math.hypot(ze,zt),At=9.5+Q.r;if(_t<At&&_t>1e-5){let R=ze/_t,X=zt/_t;if(D.x=Q.x+R*(At+.5),D.y=Q.y+X*(At+.5),D.vx=R*Q.kick,D.vy=X*Q.kick-(Q.kind==="anvil"?210:75),C.bumperFlash[re]=1,C.godFlash[Q.realm-1]=1,L(Q.points),a.current.bumper(st[Q.realm-1].noteHz*1.4),ve?.spawnBurst(Q.x+R*Q.r,Q.y+X*Q.r,st[Q.realm-1].primary,8,3.2),V(re,D),d.current!=="quest"||re===gs){let K=Rp[re];K&&f.current?.hit(K)}re===gs&&(L(2500),C.prometheusFlash=1,C.prometheusPeck=1,a.current.eagleSquawk(),ve?.spawnBurst(Q.x,Q.y-10,16761418,14,3.6),Ce("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let re=0;re<Vn.length;re++){let Q=Vn[re];if(Q.kind==="drop"&&C.targetDown[re])continue;let ze=Math.max(Q.w,Q.h)*.48,zt=Math.min(Q.w,Q.h)*.5,_t=Q.w>Q.h,At=_t?Math.cos(Q.angle):-Math.sin(Q.angle),R=_t?Math.sin(Q.angle):Math.cos(Q.angle),{cx:X,cy:K}=Cc(D.x,D.y,Q.x-At*ze,Q.y-R*ze,Q.x+At*ze,Q.y+R*ze),j=D.x-X,se=D.y-K,qe=zt+9.5;if(j*j+se*se<qe*qe){let it=Math.max(1e-4,Math.hypot(j,se)),Ue=j/it,Ze=se/it;if(Q.x<90&&Ue<.25?(Ue=.92,Ze=Ze*.35):Q.x>300&&Ue>-.25&&(Ue=-.92,Ze=Ze*.35),D.x=X+Ue*(qe+.8),D.y=K+Ze*(qe+.8),D.vx=Ue*420,D.vy=Ze*420,C.targetFlash[re]=1,L(Q.points),ge(re,D),d.current!=="quest"){let pt=Q.kind==="shield"?"hit_athena":Q.kind==="crown"?"hit_zeus":Q.realm===3?"hit_ares":Q.realm===6?"hit_artemis":"hit_hermes";Q.kind!=="crown"&&f.current?.hit(pt)}if(Q.kind==="pegasus")$e(D);else if(Q.kind==="crown")C.summits+=1,C.mult=Math.min(8,C.mult+1),C.lightningFlash=1,C.realmFlash=1,a.current.zeusThunder(),ve?.spawnBurst(Q.x,Q.y,16771189,24,5.5),Ce("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*C.mult).toLocaleString()} \xB7 ${C.mult}X`,"#ffe97d",3),f.current?.trigger("victory_olympus"),C.godFlash[9]=1,D.gold=!0,D.vx=220,D.vy=180;else if(Q.kind==="shield")C.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(st[7].noteHz),ve?.spawnBurst(Q.x,Q.y,st[7].primary,12,3.5),Ce("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",st[7].cssPrimary,1.8);else if(Q.kind==="drop"){C.targetDown[re]=!0,a.current.bumper(st[Q.realm-1].noteHz*1.8),ve?.spawnBurst(Q.x,Q.y,st[Q.realm-1].primary,10,3);let pt=Vn.map((mt,Nt)=>({d:mt,idx:Nt})).filter(mt=>mt.d.kind==="drop"&&mt.d.realm===Q.realm);pt.every(mt=>C.targetDown[mt.idx])&&(L(25e3),Ce(`${st[Q.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",st[Q.realm-1].cssPrimary,1.6),pt.forEach(mt=>C.targetDown[mt.idx]=!1))}}}w()&&(Ve(D),Qe(D)),D.x<22+9.5&&(D.x=22+9.5,D.vx=Math.abs(D.vx)*.6),D.x>404-9.5&&(D.x=404-9.5,D.vx=-Math.abs(D.vx)*.6),D.y<24&&(D.y=24,D.vy=Math.abs(D.vy)*.6),C.mode;{let re=l.current,Q=d.current==="quest"&&re.dashBallId===D.id&&re.dashT>0||C.slashFreeT>0;C.v17Attractors.step(D,Ie,C.time,Q,C.labyrinthCooldown<=0&&!C.labyrinthActive)}D.y>2535&&(D.dead=!0,w()&&C.mode==="playing"&&l.current.phase!=="victory"&&et(D))}}{let F=C.v17Attractors;if(F.tick(me),F.events.length){for(let D of F.events)D.id==="siren"&&D.kind==="snag"?(f.current?.hit("hit_sirens"),ve?.spawnBurst(D.x,D.y,6288127,10,3)):D.id==="charybdis"&&D.kind==="snag"?(f.current?.hit("hit_poseidon"),ve?.spawnBurst(D.x,D.y,2087167,12,3.4)):D.kind==="release"&&ve?.spawnBurst(D.x,D.y,16777215,14,4.5);F.events.length=0}}if(C.mode==="playing"&&!C.labyrinthActive){for(let F of C.balls)if(!(F.dead||F.shooter||F.rampId!==null||F.pegasusCarry)){for(let D of TM)Math.hypot(F.x-D.x,F.y-D.y)<D.r&&f.current?.hit(D.clip);Math.hypot(F.x-C.odyssey.x,F.y-C.odyssey.y)<au+14&&C.odyssey.phase===0&&C.odyssey.cooldown>0&&f.current?.hit("hit_odysseus")}}for(let F of C.balls){let D=!1;for(let Pe=0;Pe<C.flippers.length&&!D;Pe++){let re=C.flippers[Pe];if(!re.pressed)continue;let Q=kn[Pe],ze=Q.px+Math.cos(re.angle)*Q.len,zt=Q.py+Math.sin(re.angle)*Q.len,{cx:_t,cy:At}=Cc(F.x,F.y,Q.px,Q.py,ze,zt);(Math.hypot(F.x-_t,F.y-At)<55||Math.hypot(F.x-Q.px,F.y-Q.py)<55)&&(D=!0)}if(D||F.dead||F.shooter||F.pegasusCarry||F.odysseyCarry||F.rampId!==null||C.labyrinthActive){F.stuckT=0,F.stuckX=F.x,F.stuckY=F.y,F.boxT=0,F.boxMinX=F.boxMaxX=F.x,F.boxMinY=F.boxMaxY=F.y;continue}if(Math.hypot(F.x-F.stuckX,F.y-F.stuckY)>32?(F.stuckX=F.x,F.stuckY=F.y,F.stuckT=0):F.stuckT+=me,F.stuckT>=.9){let Pe=F.x<197?1:-1,re=!1;for(let Q of kn)Math.abs(F.y-(Q.py-8))<26&&Math.abs(F.x-Q.px)<92&&Math.abs(F.x-Q.px)>8&&(Q.side==="L"?F.x<Q.px:F.x>Q.px)&&(re=!0);if(re){let Q=kn.find(ze=>Math.abs(F.y-(ze.py-8))<26&&Math.abs(F.x-ze.px)<92&&(ze.side==="L"?F.x<ze.px:F.x>ze.px));Q&&(F.x=Q.side==="L"?Q.px+44:Q.px-44,F.y=Q.py+34),F.vx=Pe*200,F.vy=220}else F.x=Math.max(22+9.5+10,Math.min(372-9.5-10,F.x+Pe*14)),F.y=Math.max(55,F.y-8),F.vx=Pe*280,F.vy=-260;F.stuckT=0,F.stuckX=F.x,F.stuckY=F.y,F.boxT=0,F.boxMinX=F.boxMaxX=F.x,F.boxMinY=F.boxMaxY=F.y,ve?.spawnBurst(F.x,F.y,st[C.activeRealm-1].primary,6,2.2)}}C.sisyphusPush>0?(C.sisyphusPush=Math.max(0,C.sisyphusPush-N*2.6),C.sisyphusPush===0&&(C.sisyphusReturn=1)):C.sisyphusReturn>0&&(C.sisyphusReturn=Math.max(0,C.sisyphusReturn-N*.55)),C.prometheusFlash=Math.max(0,C.prometheusFlash-N*1.6),C.prometheusPeck=Math.max(0,C.prometheusPeck-N*1.2),C.labyrinthCooldown>0&&(C.labyrinthCooldown=Math.max(0,C.labyrinthCooldown-N)),C.phalanxCooldown>0&&(C.phalanxCooldown=Math.max(0,C.phalanxCooldown-N)),C.phalanxFlash>0&&(C.phalanxFlash=Math.max(0,C.phalanxFlash-N*1.4)),C.labyrinthShield>0&&(C.labyrinthShield=Math.max(0,C.labyrinthShield-N));let oe=C.godAttack,Lt=C.balls.find(F=>!F.dead&&!F.shooter),Vt=C.balls.find(F=>!F.dead&&!F.shooter&&!F.pegasusCarry&&F.rampId===null);if(!C.labyrinthActive){if(oe.phase==="idle"){if(Lt&&(oe.cooldown-=N,oe.cooldown<=0)){let F=Vt??Lt,D=qa(F.y).level,Pe=Ja[D-1],re=st[D-1];oe.level=D,oe.phase="charge",oe.dur=.75,oe.timer=oe.dur,oe.originX=Pe.x,oe.originY=Pe.y,oe.targetX=Math.max(58,Math.min(336,F.x)),oe.targetY=Math.max(re.yTop+45,Math.min(re.yBot-45,F.y)),oe.projX=Pe.x,oe.projY=oe.targetY,oe.hitApplied=!1,C.godFlash[D-1]=1,a.current.godPower(D,!1),Ce(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][D-1],`${re.name} CHARGES POWER\u2026`,re.cssPrimary,1.1)}}else if(oe.phase==="charge")oe.timer-=N,C.godFlash[oe.level-1]=1,oe.timer<=0&&(oe.phase="fire",oe.dur=oe.level===8?1.8:1.2,oe.timer=oe.dur,oe.hitApplied=!1,a.current.godPower(oe.level,!0),ve?.spawnBurst(oe.originX,oe.originY,st[oe.level-1].primary,14,3.5),oe.level===7&&(C.shakeX=8,C.shakeY=6,C.shakeT=.24),oe.level===10&&(C.lightningFlash=.95),Ce(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][oe.level-1],`${st[oe.level-1].name} ATTACKS \u2014 DODGE!`,st[oe.level-1].cssAccent,1.4));else if(oe.phase==="fire"){oe.timer-=N;let F=Math.max(0,Math.min(1,1-oe.timer/oe.dur));C.godFlash[oe.level-1]=Math.max(C.godFlash[oe.level-1],.85);let Pe=C.labyrinthShield>0?void 0:Vt;if(oe.level===2||oe.level===4||oe.level===6)oe.projX=390-F*380,oe.projY=oe.targetY,Pe&&!oe.hitApplied&&Math.abs(Pe.x-oe.projX)<34&&Math.abs(Pe.y-oe.projY)<(oe.level===6?32:85)&&(oe.hitApplied=!0,Pe.vx-=250,Pe.vy+=oe.level===6?140:40,ve?.spawnBurst(Pe.x,Pe.y,st[oe.level-1].primary,12,2.8));else if(oe.level===5)oe.projX=oe.targetX,oe.projY=oe.targetY,Pe&&!oe.hitApplied&&F<.55&&Math.abs(Pe.y-oe.targetY)<34&&(oe.hitApplied=!0,Pe.vx+=230,Pe.vy-=90,ve?.spawnBurst(Pe.x,Pe.y,st[4].primary,12,2.8));else if(oe.level===1)Pe&&Pe.y>2200&&(Pe.vy+=240*me);else if(oe.level===3||oe.level===7){let re=30+F*180;if(Pe&&!oe.hitApplied&&Math.hypot(Pe.x-oe.targetX,Pe.y-oe.targetY)<re){oe.hitApplied=!0;let Q=Pe.x<197?1:-1;Pe.vx+=Q*200,Pe.vy+=oe.level===3?120:-130}}else if(oe.level===8)Pe&&Pe.vy<0&&Pe.x>=136&&Pe.x<=258&&Math.abs(Pe.y-525)<16&&(Pe.y=542,Pe.vy=Math.abs(Pe.vy)*.75+140,Pe.vx+=(Pe.x<197?-1:1)*140,ve?.spawnBurst(Pe.x,525,st[7].primary,8,2.5));else if(oe.level===9){if(Pe&&Math.hypot(Pe.x-oe.targetX,Pe.y-oe.targetY)<130){let re=Math.atan2(Pe.y-oe.targetY,Pe.x-oe.targetX)+Math.PI*.5;Pe.vx+=Math.cos(re)*300*me,Pe.vy+=Math.sin(re)*220*me}}else oe.level===10&&Pe&&!oe.hitApplied&&F<.35&&Math.hypot(Pe.x-oe.targetX,Pe.y-oe.targetY)<62&&(oe.hitApplied=!0,Pe.vy=Math.max(Pe.vy+320,300),Pe.vx+=(Math.random()-.5)*180,ve?.spawnBurst(Pe.x,Pe.y,16771189,18,4.2));oe.timer<=0&&(oe.phase="idle",oe.level=0,oe.cooldown=1.55+Math.random()*1)}}let Wt=C.balls.filter(F=>!F.dead);Wt.length<C.balls.length&&(C.balls=Wt,C.balls.length===0&&(a.current.drain(),C.tilted=!1,C.tiltCount=0,C.ballNum<C.maxBalls?(C.ballNum+=1,we(!0),Ce(`BALL ${C.ballNum} OF ${C.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(C.mode="gameover",Ce("GAME OVER",`FINAL SCORE ${Math.round(C.score).toLocaleString("en-US")}`,"#ff7b54",6))));let Qt=C.camY;if(C.balls.length>0){let F=2500;for(let Pe of C.balls)Pe.y<F&&(F=Pe.y);Qt=Math.max(320,Math.min(2235,F-100));let D=qa(F);if(D.level!==C.activeRealm){let Pe=D.level>C.activeRealm;C.activeRealm=D.level,Pe&&(C.realmFlash=1,D.level===10?(C.lightningFlash=.9,a.current.zeusThunder()):a.current.realmUp(D.noteHz),D.level>C.highestRealm&&(C.highestRealm=D.level,L(D.level*5e3)),C.odyssey.phase===1&&C.odyssey.carry||Ce(`LVL ${D.level} \xB7 ${D.name}`,D.title,D.cssPrimary,1.7)),d.current!=="quest"&&Pe&&C.mode==="playing"&&(M.current=D.level,f.current?.enterFloor(D.level,!0))}}if(C.camY+=(Qt-C.camY)*Math.min(1,N*6.8),C.pegasus.wingPhase+=N*(C.pegasus.active?15:6.5),!C.pegasus.active){let F=197+Math.sin(C.time*.85)*125,D=Math.max(150,C.camY-210+Math.cos(C.time*1.05)*40);C.pegasus.x+=(F-C.pegasus.x)*Math.min(1,N*3),C.pegasus.y+=(D-C.pegasus.y)*Math.min(1,N*3),C.pegasus.z=3.8+Math.sin(C.time*2.4)*.45,C.pegasus.heading=Math.cos(C.time*.85)*.45}},pn=()=>{let N=de.getContext("2d");if(!N)return;let C=de.width,ae=de.height,me=Math.min(window.devicePixelRatio||1,2);N.clearRect(0,0,C,ae);let Ie=n.current,ot=st[Math.max(0,Math.min(9,Ie.activeRealm-1))],oe=C-16*me,Lt=26*me,Vt=ae-30*me,Wt=Math.max(60,Vt-Lt);N.save(),N.fillStyle="rgba(8, 10, 18, 0.62)",N.strokeStyle="rgba(218, 180, 92, 0.45)",N.lineWidth=1*me,N.beginPath(),N.roundRect(oe-8*me,Lt-8*me,16*me,Wt+16*me,8*me),N.fill(),N.stroke();for(let F=0;F<10;F++){let D=1-F/9,Pe=Lt+D*Wt,re=Ie.activeRealm===F+1;N.fillStyle=re?st[F].cssPrimary:"rgba(255,255,255,0.28)",N.beginPath(),N.arc(oe,Pe,(re?4.2:2.3)*me,0,Math.PI*2),N.fill()}if(Ie.balls.length>0){let F=2500;for(let re of Ie.balls)re.y<F&&(F=re.y);let D=Math.max(0,Math.min(1,F/2500)),Pe=Lt+D*Wt;N.fillStyle="#ffffff",N.shadowColor=ot.cssPrimary,N.shadowBlur=8*me,N.beginPath(),N.arc(oe,Pe,3.6*me,0,Math.PI*2),N.fill(),N.shadowBlur=0}if(N.restore(),Ie.bannerT>0&&Ie.bannerText&&!f.current?.banner.visible){let F=Math.min(1,Ie.bannerT*1.8);N.save(),N.globalAlpha=F;let D=ae*.19;N.fillStyle="rgba(8, 9, 16, 0.78)",N.strokeStyle=Ie.bannerColor,N.lineWidth=1.6*me;let Pe=Math.min(C-44*me,300*me),re=48*me;N.beginPath(),N.roundRect((C-Pe)*.5,D-re*.5,Pe,re,10*me),N.fill(),N.stroke(),N.textAlign="center",N.textBaseline="middle",N.fillStyle=Ie.bannerColor,N.font=`900 ${15*me}px Georgia, serif`,N.fillText(Ie.bannerText,C*.5,D-8*me),N.fillStyle="#f4ebd0",N.font=`700 ${10.5*me}px "Helvetica Neue", Arial, sans-serif`,N.fillText(Ie.bannerSub,C*.5,D+11*me),N.restore()}let Qt=l.current;if(d.current==="quest"&&Qt.active&&ve&&Ie.mode!=="attract"){let F=(D,Pe)=>ve.projectPlayfield(D,Pe,.6);Ie.mode==="playing"&&Ep(N,Qt,F,me,C,ae,Ie.time),Mp(N,Qt,me,C,ae,{dashCdMax:2.2,drachmas:h.current.drachmas}),p.current&&Ie.mode==="playing"&&(N.save(),N.fillStyle="rgba(4,5,10,0.45)",N.fillRect(0,0,C,ae),N.textAlign="center",N.textBaseline="middle",N.font="900 "+26*me+"px Georgia, serif",N.fillStyle="#ffe28a",N.fillText("PAUSED",C*.5,ae*.42),N.restore())}if(S.current>0&&(S.current-=1/60,N.save(),N.fillStyle=`rgba(255,244,210,${Math.min(.28,S.current*3.2)})`,N.fillRect(0,0,C,ae),N.restore()),Ie.mode==="attract"||Ie.mode==="gameover"){N.save();let F=ae*.78,D=.78+.22*Math.sin(Ie.time*5.2);N.globalAlpha=D,N.fillStyle="rgba(10, 10, 18, 0.82)",N.strokeStyle="#f0c869",N.lineWidth=1.8*me;let Pe=Math.min(C-48*me,286*me),re=58*me;N.beginPath(),N.roundRect((C-Pe)*.5,F-re*.5,Pe,re,12*me),N.fill(),N.stroke(),N.textAlign="center",N.textBaseline="middle",N.fillStyle="#ffe89e",N.font=`900 ${15*me}px Georgia, serif`,N.fillText(Ie.mode==="gameover"?"TAP TO CLIMB AGAIN":d.current==="quest"?"TAP TO BEGIN THE ODYSSEY":"TAP TO CLIMB OLYMPUS",C*.5,F-10*me),N.fillStyle="#cbd6e8",N.font=`600 ${10.5*me}px "Helvetica Neue", Arial, sans-serif`,N.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",C*.5,F+12*me),N.restore()}},Bn=N=>{let C=Math.min(.033,Math.max(.001,(N-lt)/1e3));lt=N,Ht(C);let ae=n.current,me={time:ae.time,activeRealm:ae.activeRealm,camY:ae.camY,balls:ae.balls,flippers:ae.flippers,bumperFlash:ae.bumperFlash,targetDown:ae.targetDown,targetFlash:ae.targetFlash,slingFlash:ae.slingFlash,checkpointArmed:ae.checkpointArmed,checkpointFlash:ae.checkpointFlash,rampFlash:ae.rampFlash,godFlash:ae.godFlash,godAttack:{level:ae.godAttack.level,phase:ae.godAttack.phase,progress:ae.godAttack.dur>0?Math.max(0,Math.min(1,1-ae.godAttack.timer/ae.godAttack.dur)):0,originX:ae.godAttack.originX,originY:ae.godAttack.originY,targetX:ae.godAttack.targetX,targetY:ae.godAttack.targetY,projX:ae.godAttack.projX,projY:ae.godAttack.projY},pegasus:ae.pegasus,plungerPull:ae.plungerPull,sisyphusPush:ae.sisyphusPush,sisyphusReturn:ae.sisyphusReturn,prometheusFlash:ae.prometheusFlash,prometheusPeck:ae.prometheusPeck,labyrinthActive:ae.labyrinthActive,labyrinthCooldown:ae.labyrinthCooldown,phalanxFlash:ae.phalanxFlash,labyrinthShield:ae.labyrinthShield,shooterWaiting:ae.balls.some(Ie=>Ie.shooter),odyssey:ae.odyssey,labyrinthSink:En,achilles:(()=>{let Ie=l.current;return{dashing:d.current==="quest"&&Ie.dashT>0||ae.slashFreeT>0,swingSeq:ae.slashSwingSeq,slashSeq:ae.achillesSlash+(d.current==="quest"?Ie.slashSeq:0)}})(),attractorLabyrinthReady:ae.labyrinthCooldown<=0&&!ae.labyrinthActive,camPreset:T.current,quest:(()=>{let Ie=l.current,ot=d.current==="quest"&&Ie.active&&ae.mode!=="attract";return{active:ot,floor:Ie.floor,gateY:Lr(Ie.floor),gateOpen:Ie.gateOpen,gateShatter:Ie.gateShatter,dashReady:Ie.dashCd<=0,fury:Ie.blessings.ares>0,enemies:ot?Ie.enemies.map(oe=>({id:oe.id,name:oe.name,x:oe.x,y:oe.y,boss:oe.boss,alive:oe.alive,flash:oe.flash,deathT:oe.deathT,bob:oe.bob,onBumper:oe.bumper>=0})):[]}})(),lightningFlash:ae.lightningFlash,realmFlash:ae.realmFlash,shakeX:ae.shakeX,shakeY:ae.shakeY};ve?.render(me,C),ve&&(globalThis.__wrathCam={...ve.camDebug});{let Ie=n.current;globalThis.__wrathSlash={slashTimer:Ie.slashAnimT,cd:Ie.slashCd,cdMax:Ie.slashCdMax,swingSeq:Ie.slashSwingSeq,count:Ie.slashCount,hits:Ie.slashHits,freeT:Ie.slashFreeT,crescentVisible:Ie.slashAnimT>0}}if(pn(),ae.labyrinthActive!==r.current&&(r.current=ae.labyrinthActive,_e(ae.labyrinthActive)),yt+=C,yt>=.08){yt=0;let Ie=ae.camY;ae.balls.length>0&&(Ie=Math.min(...ae.balls.map(oe=>oe.y)));let ot=Math.round((2500-Ie)/2500*100);{let oe=l.current,Lt=h.current,Vt=n.current,Wt=Vt.slashCdMax>0?Vt.slashCdMax:Mc(d.current==="quest"?Lt.upgrades.dash:0,0),Qt=Wt>0?Math.max(0,Math.min(1,1-Vt.slashCd/Wt)):1;J(F=>{let D=p.current;return F.dashReady===Vt.slashCd<=0&&F.drachmas===Lt.drachmas&&F.floor===oe.floor&&F.phase===oe.phase&&F.mode===ae.mode&&Math.abs(F.dashFrac-Qt)<.02&&F.bestFloor===Lt.bestFloor?F:{...F,drachmas:Lt.drachmas,floor:oe.floor,phase:oe.phase,mode:ae.mode,dashFrac:Qt,dashReady:Vt.slashCd<=0,bestFloor:Lt.bestFloor}}),d.current==="quest"&&oe.phase==="blessing"&&q(F=>F||!0)}ie({score:ae.score,best:ae.best,ballNum:ae.ballNum,maxBalls:ae.maxBalls,realm:ae.activeRealm,altitude:ot,pegasusCharge:ae.pegasus.charge,pegasusActive:ae.pegasus.active,summits:ae.summits,mult:ae.mult,mode:ae.mode,tilted:ae.tilted,sound:a.current.enabled})}Rt=requestAnimationFrame(Bn)};return Rt=requestAnimationFrame(Bn),()=>{cancelAnimationFrame(Rt),xe.disconnect(),ve?.dispose(),s.current=null}},[ke,we,$e,Ce]),(0,We.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[x!=="quest"&&(0,We.jsx)(RM,{hud:Ne,onStart:ht,onSound:ut,questMode:x,onMode:$,onUpgrades:le,onPause:pe,paused:U,drachmas:Y.drachmas,camPreset:b,onCam:v}),(0,We.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:rt,onPointerUp:xt,onPointerCancel:xt,onLostPointerCapture:xt,onContextMenu:P=>P.preventDefault(),children:[(0,We.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,We.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}}),E.clip&&(0,We.jsxs)("div",{"data-v15":"story-banner","data-v15-clip":E.clip,"data-v15-visible":E.visible?"1":"0","aria-live":"polite",style:{position:"absolute",left:"50%",top:x==="quest"?96:"27%",transform:"translateX(-50%)",width:"min(86%, 330px)",zIndex:24,pointerEvents:"none",boxSizing:"border-box",padding:"7px 12px 8px",borderRadius:10,background:"linear-gradient(180deg, rgba(10,9,18,0.80), rgba(6,6,12,0.70))",border:"1px solid rgba(222,180,86,0.85)",boxShadow:"0 0 0 1px rgba(0,0,0,0.45), 0 4px 14px rgba(0,0,0,0.45), inset 0 0 18px rgba(212,170,79,0.10)",textAlign:"center",opacity:E.visible?1:0,transition:"opacity 0.55s ease",animation:"wrathStoryIn 0.28s ease-out"},children:[(0,We.jsx)("style",{children:"@keyframes wrathStoryIn{from{opacity:0;transform:translateX(-50%) translateY(-6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}"}),(0,We.jsx)("div",{"data-v15":"story-speaker",style:{font:'900 11px/1.2 "Helvetica Neue", Arial, sans-serif',letterSpacing:1.4,color:"#ffd76a",textShadow:"0 1px 2px #000"},children:E.speaker}),(0,We.jsx)("div",{"data-v15":"story-quote",style:{marginTop:3,font:'italic 600 13.5px/1.3 Georgia, "Times New Roman", serif',color:"#ffffff",textShadow:"0 1px 3px #000"},children:E.quote})]},E.seq),x==="quest"&&(0,We.jsxs)("div",{"data-v14":"quest-hud",style:{position:"absolute",top:6,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:4,zIndex:26,pointerEvents:"none"},children:[(0,We.jsx)("div",{"data-v13":"mode-toggle",onPointerDown:P=>P.stopPropagation(),style:{pointerEvents:"auto",display:"flex",height:24,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",overflow:"hidden",background:"rgba(10,11,18,0.72)",backdropFilter:"blur(3px)"},children:["quest","classic"].map(P=>(0,We.jsx)("button",{type:"button","data-v13-mode":P,onClick:()=>$(P),style:{border:"none",padding:"0 7px",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",color:x===P?"#1a1206":"#d9c28a",background:x===P?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:P==="quest"?"QUEST":"CLASSIC"},P))}),(0,We.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":b,onPointerDown:P=>P.stopPropagation(),onClick:v,style:{pointerEvents:"auto",height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"},children:["CAM ",b.toUpperCase()]})]}),x==="quest"&&(0,We.jsxs)("div",{"data-v14":"quest-right",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",top:6,right:6,display:"flex",alignItems:"center",gap:4,zIndex:26},children:[(0,We.jsxs)("button",{type:"button","data-v13":"upgrades-btn",onClick:le,style:{height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#ffd75e",font:'800 10.5px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer",whiteSpace:"nowrap"},children:["\u25C9",Y.drachmas]}),Ne.mode==="playing"&&(0,We.jsx)("button",{type:"button","data-v13":"pause-btn",onClick:pe,style:{height:24,width:26,padding:0,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:U?"\u25B6":"\u275A\u275A"})]}),Ne.mode==="playing"&&(0,We.jsxs)("button",{type:"button","data-v13":"dash","data-v18":"slash","aria-label":"Sword Slash",onPointerDown:P=>{P.preventDefault(),P.stopPropagation(),Z()},onTouchStart:P=>{P.stopPropagation()},style:{position:"absolute",left:"50%",bottom:"calc(10px + env(safe-area-inset-bottom))",transform:"translateX(-50%)",width:78,height:78,borderRadius:"50%",border:Y.dashReady?"2.5px solid #ffe28a":"2.5px solid #8a7440",background:Y.dashReady?"radial-gradient(circle at 50% 32%, #ff8a4a 0%, #c8321e 42%, #5e1208 100%)":"radial-gradient(circle at 50% 32%, #4a3a36 0%, #2a2220 60%, #15100f 100%)",color:Y.dashReady?"#fff4d0":"#a89a72",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,boxShadow:Y.dashReady?"0 0 18px rgba(255,120,60,0.8), inset 0 0 0 2px rgba(255,230,160,0.35)":"0 2px 8px rgba(0,0,0,0.6)",zIndex:20,touchAction:"none",cursor:"pointer",padding:0},children:[(0,We.jsxs)("svg",{viewBox:"0 0 78 78",style:{position:"absolute",inset:-2,width:82,height:82,pointerEvents:"none",transform:"rotate(-90deg)"},children:[(0,We.jsx)("circle",{cx:"39",cy:"39",r:"35",fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"4.5"}),(0,We.jsx)("circle",{cx:"39",cy:"39",r:"35",fill:"none",stroke:Y.dashReady?"#fff6c8":"#ffd75e",strokeWidth:"4.5",strokeLinecap:"round",strokeDasharray:2*Math.PI*35,strokeDashoffset:2*Math.PI*35*(1-Y.dashFrac)})]}),(0,We.jsxs)("svg",{viewBox:"0 0 32 32",style:{position:"relative",display:"block",width:30,height:30,margin:"0 auto",pointerEvents:"none",filter:"drop-shadow(0 1px 1px rgba(0,0,0,0.6))"},children:[(0,We.jsx)("path",{d:"M16 1.5 L19 6 L18.2 19 L13.8 19 L13 6 Z",fill:Y.dashReady?"#fff1b8":"#9a8a62",stroke:"#5a3408",strokeWidth:"0.8"}),(0,We.jsx)("path",{d:"M16 3.5 L16 18.5",stroke:"#c98a2a",strokeWidth:"0.9"}),(0,We.jsx)("rect",{x:"8.5",y:"19",width:"15",height:"2.8",rx:"1.2",fill:Y.dashReady?"#ffd75e":"#8a7440",stroke:"#5a3408",strokeWidth:"0.7"}),(0,We.jsx)("rect",{x:"14.6",y:"21.6",width:"2.8",height:"6",rx:"1",fill:"#6b3d14"}),(0,We.jsx)("circle",{cx:"16",cy:"28.8",r:"2",fill:Y.dashReady?"#ffd75e":"#8a7440",stroke:"#5a3408",strokeWidth:"0.7"})]}),(0,We.jsx)("span",{style:{position:"relative",display:"block",marginTop:1,textShadow:"0 1px 2px rgba(0,0,0,0.7)"},children:"SLASH"})]}),x==="quest"&&(Ne.mode==="attract"||Ne.mode==="gameover")&&!W&&(0,We.jsxs)("div",{"data-v13":"start-menu",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",left:"50%",top:"calc(50% - 118px)",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:22,width:280},children:[(0,We.jsx)("div",{style:{font:"900 20px/1.1 Georgia, serif",letterSpacing:1.5,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"ODYSSEY QUEST"}),(0,We.jsxs)("div",{style:{font:'700 11px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e8dcc0",textAlign:"center",textShadow:"0 1px 3px #000"},children:["10 floors \xB7 Hades \u2192 Zeus \xB7 Best floor ",Y.bestFloor,"/10"]}),(0,We.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,We.jsx)("button",{type:"button","data-v13":"start-quest",onClick:()=>ht(),style:{height:36,padding:"0 18px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:Ne.mode==="gameover"?"NEW RUN":"START QUEST"}),(0,We.jsxs)("button",{type:"button","data-v13":"start-upgrades",onClick:()=>le(),style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.6,cursor:"pointer"},children:["UPGRADES \u25C9",Y.drachmas]})]})]}),U&&Ne.mode==="playing"&&!W&&(0,We.jsxs)("div",{"data-v13":"pause-menu",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",left:"50%",top:"52%",transform:"translate(-50%,-50%)",display:"flex",gap:8,zIndex:24},children:[(0,We.jsx)("button",{type:"button",onClick:pe,style:{height:36,padding:"0 16px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"RESUME"}),x==="quest"&&(0,We.jsx)("button",{type:"button",onClick:le,style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"UPGRADES"})]}),B&&x==="quest"&&(0,We.jsxs)("div",{"data-v13":"blessings","data-grok-keep-colors":"",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",inset:0,zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,background:"rgba(4,5,12,0.72)",padding:"0 10px"},children:[(0,We.jsx)("div",{style:{font:"900 19px/1.1 Georgia, serif",letterSpacing:1.2,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"CHOOSE A GOD BLESSING"}),(0,We.jsxs)("div",{style:{font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',color:"#d8ccb0"},children:["Floor ",l.current.floor," cleared \xB7 tap a card to climb on"]}),(0,We.jsx)("div",{style:{display:"flex",gap:8,width:"100%",justifyContent:"center"},children:H.map(P=>{let de=yc.find(ve=>ve.id===P),Re=l.current.blessings[P];return(0,We.jsxs)("button",{type:"button","data-v13-blessing":P,onClick:()=>Te(P),style:{flex:"1 1 0",maxWidth:118,minHeight:190,borderRadius:14,border:"2px solid "+de.color,background:"linear-gradient(180deg, #23263a 0%, #12131f 60%, #0a0a12 100%)",boxShadow:"0 0 16px "+de.color+"66, inset 0 0 0 1px rgba(255,255,255,0.06)",color:"#f4ebd0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:6,padding:"12px 6px 10px",cursor:"pointer",touchAction:"manipulation"},children:[(0,We.jsx)("span",{style:{fontSize:34,lineHeight:1},children:de.icon}),(0,We.jsx)("span",{style:{font:'900 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,color:de.color},children:de.god}),(0,We.jsx)("span",{style:{font:"900 13px/1.15 Georgia, serif",color:"#fff3c4",textAlign:"center"},children:de.name}),(0,We.jsx)("span",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e4dcc8",textAlign:"center"},children:de.desc}),Re>0&&(0,We.jsxs)("span",{style:{font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["OWNED x",Re]})]},P)})})]}),W&&(0,We.jsx)("div",{"data-v13":"upgrades","data-grok-keep-colors":"",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",inset:0,zIndex:40,background:"rgba(4,5,12,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:(0,We.jsxs)("div",{style:{width:"100%",maxWidth:350,borderRadius:16,border:"2px solid #d4aa4f",background:"linear-gradient(180deg, #1c1a26, #0c0c14)",padding:"14px 12px 12px",boxShadow:"0 0 24px rgba(255,200,80,0.25)"},children:[(0,We.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[(0,We.jsx)("span",{style:{font:"900 18px/1 Georgia, serif",color:"#ffe9a8",letterSpacing:1},children:"OLYMPIAN UPGRADES"}),(0,We.jsxs)("span",{"data-v13":"upgrade-balance",style:{font:'900 14px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["\u25C9 ",Y.drachmas]})]}),xc.map(P=>{let de=Y.upgrades[P.id],Re=du(P.id,de),ve=Re!==null&&Y.drachmas>=Re;return(0,We.jsxs)("div",{"data-v13-upgrade":P.id,style:{display:"flex",alignItems:"center",gap:8,padding:"8px 6px",borderTop:"1px solid rgba(212,170,79,0.25)"},children:[(0,We.jsx)("span",{style:{fontSize:22,width:28,textAlign:"center"},children:P.icon}),(0,We.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,We.jsxs)("div",{style:{font:'900 13px/1.2 "Helvetica Neue", Arial, sans-serif',color:"#fff3c4"},children:[P.name," ",(0,We.jsxs)("span",{style:{color:"#d9c28a",fontWeight:700},children:["Lv ",de,"/",P.max]})]}),(0,We.jsx)("div",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#cfc6b0"},children:P.desc(de)})]}),(0,We.jsx)("button",{type:"button","data-v13-buy":P.id,onClick:()=>ee(P.id),disabled:!ve,style:{minWidth:70,height:32,borderRadius:999,border:"1.5px solid "+(ve?"#ffe28a":"#5a5340"),background:ve?"linear-gradient(180deg, #ffe28a, #d99a2b)":"#1a1a20",color:ve?"#2a1600":"#8a8068",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:ve?"pointer":"default"},children:Re===null?"MAX":"\u25C9 "+Re})]},P.id)}),(0,We.jsx)("button",{type:"button","data-v13":"upgrades-close",onClick:he,style:{marginTop:10,width:"100%",height:36,borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#f6db8d",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:"CLOSE"})]})})]}),ue&&(0,We.jsx)(Tp,{onExit:tt})]})}export{AM as default};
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
