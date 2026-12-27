var rp=Object.create;var su=Object.defineProperty;var op=Object.getOwnPropertyDescriptor;var ap=Object.getOwnPropertyNames;var lp=Object.getPrototypeOf,cp=Object.prototype.hasOwnProperty;var ru=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var hp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ap(e))!cp.call(i,s)&&s!==t&&su(i,s,{get:()=>e[s],enumerable:!(n=op(e,s))||n.enumerable});return i};var Fo=(i,e,t)=>(t=i!=null?rp(lp(i)):{},hp(e||!i||!i.__esModule?su(t,"default",{value:i,enumerable:!0}):t,i));var Qf=ru(uc=>{"use strict";var UE=Symbol.for("react.transitional.element"),OE=Symbol.for("react.fragment");function Kf(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:UE,type:i,key:n,ref:e!==void 0?e:null,props:t}}uc.Fragment=OE;uc.jsx=Kf;uc.jsxs=Kf});var Do=ru((W_,jf)=>{"use strict";jf.exports=Qf()});var $E=globalThis.Audio,JE=globalThis.Avatar,KE=globalThis.AvatarStack,QE=globalThis.Await,jE=globalThis.BackToTop,eM=globalThis.Bars,tM=globalThis.BulletList,nM=globalThis.Button,iM=globalThis.CalendarHeatmap,sM=globalThis.Callout,rM=globalThis.CardCarousel,oM=globalThis.CardGrid,aM=globalThis.Checkbox,lM=globalThis.Checklist,cM=globalThis.CodeBlock,hM=globalThis.ColumnSeries,uM=globalThis.Columns,dM=globalThis.Confirm,fM=globalThis.ConfirmButton,pM=globalThis.DayView,mM=globalThis.Diagram,gM=globalThis.Divider,xM=globalThis.Equation,yM=globalThis.Floating,EM=globalThis.Footnote,MM=globalThis.Frac,vM=globalThis.Fragment,bM=globalThis.Gallery,_M=globalThis.Grid,SM=globalThis.Heatmap,TM=globalThis.Image,wM=globalThis.Input,RM=globalThis.Legend,AM=globalThis.LineChart,CM=globalThis.LinkButton,PM=globalThis.LinkCards,IM=globalThis.MapView,LM=globalThis.Matrix2x2,HM=globalThis.Metrics,DM=globalThis.MonthView,NM=globalThis.NumberedList,BM=globalThis.Page,FM=globalThis.PageHero,UM=globalThis.PageMeta,OM=globalThis.Paren,GM=globalThis.PhotoStrip,kM=globalThis.Pie,zM=globalThis.Pow,VM=globalThis.ProductCard,WM=globalThis.ProductRows,XM=globalThis.Properties,YM=globalThis.ProsCons,qM=globalThis.Quote,ZM=globalThis.RatingSummary,$M=globalThis.ReplyButton,JM=globalThis.Rows,KM=globalThis.Scatter,QM=globalThis.Section,jM=globalThis.Segmented,ev=globalThis.Select,tv=globalThis.Sequence,nv=globalThis.SourceStamp,iv=globalThis.Sqrt,sv=globalThis.StackedBars,rv=globalThis.Stamp,ov=globalThis.Status,av=globalThis.Stepper,lv=globalThis.Steps,cv=globalThis.Suggestions,hv=globalThis.Sum,uv=globalThis.SvgArrow,dv=globalThis.Table,fv=globalThis.TableOfContents,pv=globalThis.Text,mv=globalThis.TextLink,gv=globalThis.Toggle,xv=globalThis.Venn,yv=globalThis.Video,Ev=globalThis.WatchCard,Mv=globalThis.WeekView,vv=globalThis.YearInReview,bv=globalThis.computeDAGLayout,_v=globalThis.definePage,Sv=globalThis.refreshSources,fn=globalThis.useCallback,Li=globalThis.useEffect,Tv=globalThis.useGrokTheme,wv=globalThis.useMemo,Rv=globalThis.useReducer,qt=globalThis.useRef,Av=globalThis.useSource,Fn=globalThis.useState;var ht=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function Uo(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return ht[e]}var Hi=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Cr=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function ou(i,e,t,n,s,r,o="outer"){let a=[];for(let c=0;c<r;c++){let l=n+(s-n)*(c/r),h=n+(s-n)*((c+1)/r);a.push({x1:i+Math.cos(l)*t,y1:e+Math.sin(l)*t,x2:i+Math.cos(h)*t,y2:e+Math.sin(h)*t,rest:.5,kind:o})}return a}var Oo=[...ou(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...ou(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],di=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],fi=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],Go=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],qi=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],ko=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],wn={x:197,y:322,r:15},Pr=8,au=[{side:-1,x1:22,x2:100,y1:1530,y2:1852},{side:1,x1:294,x2:372,y1:1530,y2:1852}],xc=-860,lu=5200,cu=1.6;var Ku=0,sh=1,Qu=2;var xo=1,ju=2,dr=3,rs=0,Dn=1,Ut=2,Ms=0,fr=1,Bt=2,rh=3,oh=4,ed=5;var vs=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,ah=204,lh=205,cd=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,xd=214,_a=0,Sa=1,Ta=2,Xs=3,wa=4,Ra=5,Aa=6,Ca=7,ch=0,yd=1,Ed=2,Si=0,hh=1,uh=2,dh=3,yo=4,fh=5,ph=6,mh=7;var gh=300,Vi=301,os=302,Eo=303,Mo=304,Wn=1e3,Vn=1001,Pa=1002,on=1003,rl=1004;var xh=1005;var Hn=1006,Md=1007;var bs=1008;var Gn=1009,yh=1010,Eh=1011,pr=1012,ol=1013,ai=1014,Nn=1015,li=1016,al=1017,ll=1018,_s=1020,Mh=35902,vh=35899,bh=1021,_h=1022,ci=1023,xi=1026,Ti=1027,cl=1028,hl=1029,as=1030,ul=1031;var dl=1033,vo=33776,bo=33777,_o=33778,So=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,yl=37492,El=37496,Ml=37488,vl=37489,To=37490,bl=37491,_l=37808,Sl=37809,Tl=37810,wl=37811,Rl=37812,Al=37813,Cl=37814,Pl=37815,Il=37816,Ll=37817,Hl=37818,Dl=37819,Nl=37820,Bl=37821,Fl=36492,Ul=36494,Ol=36495,Gl=36283,kl=36284,wo=36285,zl=36286;var kr=2300,Ia=2301,Ma=2302,Yc=2303,qc=2400,Zc=2401,$c=2402;var vd=3200;var Vl=0,bd=1,Wi="",pn="srgb",zr="srgb-linear",Vr="linear",Vt="srgb";var va=7680;var _d=519,Sd=512,Td=513,wd=514,Sh=515,Rd=516,Ad=517,Th=518,wh=519,Cd=35044,Wl=35048;var Rh="300 es",Kn=2e3,Ys=2001;function up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var dp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dp.Float16Array=Float16Array);function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=qs("canvas");return i.style.display="block",i}var hu={},Zs=null;function Ah(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function Id(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=Id(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Et(...i){i=Id(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in hu||(hu[e]=!0,xt(...i))}function Ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hd={[_a]:_a,[Ta]:Aa,[wa]:wa,[Xs]:Ra,[Sa]:Sa,[Aa]:Ta,[Ca]:Ca,[Ra]:Xs},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,La=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function pp(i,e){return(i%e+e)%e}function Ec(i,e,t){return(1-t)*i+t*e}function Xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==p||h!==m){let g=c*u+l*p+h*m+d*x;g<0&&(u=-u,p=-p,m=-m,x=-x,g=-g);let f=1-a;if(g<.9995){let E=Math.acos(g),_=Math.sin(E);f=Math.sin(f*E)/_,a=Math.sin(a*E)/_,c=c*f+u*a,l=l*f+p*a,h=h*f+m*a,d=d*f+x*a}else{c=c*f+u*a,l=l*f+p*a,h=h*f+m*a,d=d*f+x*a;let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-a*p,e[t+2]=l*m+h*p+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new G,uu=new Un,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],f=s[6],E=s[1],_=s[4],M=s[7],S=s[2],b=s[5],y=s[8];return r[0]=o*x+a*E+c*S,r[3]=o*g+a*_+c*b,r[6]=o*f+a*M+c*y,r[1]=l*x+h*E+d*S,r[4]=l*g+h*_+d*b,r[7]=l*f+h*M+d*y,r[2]=u*x+p*E+m*S,r[5]=u*g+p*_+m*b,r[8]=u*f+p*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,p=l*r-o*c,m=t*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new St,du=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var Dt=xp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=qs("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,$s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var Ep=0,_c=new G,Pn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Hn,o=bs,a=ci,c=Gn,l=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=mr(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=gh;Pn.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(p+1)/2,S=(f+1)/2,b=(h+u)/4,y=(d+x)/4,v=(m+g)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,d,u,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,u,p,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,d,u,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*d,m=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u+x*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u-x*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*d,m=a*h,x=a*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-u*d,t[8]=m*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*c,p=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=o*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,vp)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Zi.crossVectors(n,kn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Zi.crossVectors(n,kn)),Zi.normalize(),zo.crossVectors(kn,Zi),s[0]=Zi.x,s[4]=zo.x,s[8]=kn.x,s[1]=Zi.y,s[5]=zo.y,s[9]=kn.y,s[2]=Zi.z,s[6]=zo.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],f=n[14],E=n[3],_=n[7],M=n[11],S=n[15],b=s[0],y=s[4],v=s[8],I=s[12],T=s[1],O=s[5],F=s[9],N=s[13],q=s[2],L=s[6],k=s[10],V=s[14],U=s[3],Y=s[7],J=s[11],ce=s[15];return r[0]=o*b+a*T+c*q+l*U,r[4]=o*y+a*O+c*L+l*Y,r[8]=o*v+a*F+c*k+l*J,r[12]=o*I+a*N+c*V+l*ce,r[1]=h*b+d*T+u*q+p*U,r[5]=h*y+d*O+u*L+p*Y,r[9]=h*v+d*F+u*k+p*J,r[13]=h*I+d*N+u*V+p*ce,r[2]=m*b+x*T+g*q+f*U,r[6]=m*y+x*O+g*L+f*Y,r[10]=m*v+x*F+g*k+f*J,r[14]=m*I+x*N+g*V+f*ce,r[3]=E*b+_*T+M*q+S*U,r[7]=E*y+_*O+M*L+S*Y,r[11]=E*v+_*F+M*k+S*J,r[15]=E*I+_*N+M*V+S*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],E=c*p-l*u,_=a*p-l*d,M=a*u-c*d,S=o*p-l*h,b=o*u-c*h,y=o*d-a*h;return t*(x*E-g*_+f*M)-n*(m*E-g*S+f*b)+s*(m*_-x*S+f*y)-r*(m*M-x*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],E=t*a-n*o,_=t*c-s*o,M=t*l-r*o,S=n*c-s*a,b=n*l-r*a,y=s*l-r*c,v=h*x-d*m,I=h*g-u*m,T=h*f-p*m,O=d*g-u*x,F=d*f-p*x,N=u*f-p*g,q=E*N-_*F+M*O+S*T-b*I+y*v;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/q;return e[0]=(a*N-c*F+l*O)*L,e[1]=(s*F-n*N-r*O)*L,e[2]=(x*y-g*b+f*S)*L,e[3]=(u*b-d*y-p*S)*L,e[4]=(c*T-o*N-l*I)*L,e[5]=(t*N-s*T+r*I)*L,e[6]=(g*M-m*y-f*_)*L,e[7]=(h*y-u*M+p*_)*L,e[8]=(o*F-a*T+l*v)*L,e[9]=(n*T-t*F-r*v)*L,e[10]=(m*b-x*M+f*E)*L,e[11]=(d*M-h*b-p*E)*L,e[12]=(a*I-o*O-c*v)*L,e[13]=(t*O-n*I+s*v)*L,e[14]=(x*_-m*S-g*E)*L,e[15]=(h*S-d*_+u*E)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,p=r*h,m=r*d,x=o*h,g=o*d,f=a*d,E=c*l,_=c*h,M=c*d,S=n.x,b=n.y,y=n.z;return s[0]=(1-(x+f))*S,s[1]=(p+M)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(u+f))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(m+_)*y,s[9]=(g-E)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),c=Ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let l=1/o,h=1/a,d=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Kn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Kn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ys)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Kn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ys)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new G,ni=new Nt,Mp=new G(0,0,0),vp=new G(1,1,1),Zi=new G,zo=new G,kn=new G,pu=new Nt,mu=new Un,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bp=0,gu=new G,Is=new Un,Di=new Nt,Vo=new G,Ir=new G,_p=new G,Sp=new Un,xu=new G(1,0,0),yu=new G(0,1,0),Eu=new G(0,0,1),Mu={type:"added"},Tp={type:"removed"},Ls={type:"childadded",child:null},Sc={type:"childremoved",child:null},Tc=!0,wc=!0,hn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Yn,n=new Un,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new St}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=wc,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ir,Vo,this.up):Di.lookAt(Vo,Ir,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Di),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc=e}};hn.DEFAULT_UP=new G(0,1,0);var $e=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=pp(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rc(o,r,e+1/3),this.g=Rc(o,r,e),this.b=Rc(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Dt.workingToColorSpace(An.copy(this),e),Math.round(Lt(An.r*255,0,255))*65536+Math.round(Lt(An.g*255,0,255))*256+Math.round(Lt(An.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=pn){Dt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(ds),ii.s===0&&(ii.h=ds.h),ds.s===0&&(ds.h=ii.h);let n=Ec(ii.h,ds.h,t),s=Ec(ii.s,ds.s,t),r=Ec(ii.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Xe;Xe.NAMES=Dd;var Yr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new G,Ni=new G,Ac=new G,Bi=new G,Hs=new G,Ds=new G,vu=new G,Cc=new G,Pc=new G,Ic=new G,Lc=new $t,Hc=new $t,Dc=new $t,qr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ni.subVectors(n,t),Ac.subVectors(e,t);let o=si.dot(si),a=si.dot(Ni),c=si.dot(Ac),l=Ni.dot(Ni),h=Ni.dot(Ac),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lc.setScalar(0),Hc.setScalar(0),Dc.setScalar(0),Lc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ni.subVectors(e,t),si.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ds.subVectors(r,n),Cc.subVectors(e,n);let c=Hs.dot(Cc),l=Ds.dot(Cc);if(c<=0&&l<=0)return t.copy(n);Pc.subVectors(e,s);let h=Hs.dot(Pc),d=Ds.dot(Pc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Hs,o);Ic.subVectors(e,r);let p=Hs.dot(Ic),m=Ds.dot(Ic);if(m>=0&&p<=m)return t.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ds,a);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return vu.subVectors(r,s),a=(d-h)/(d-h+(p-m)),t.copy(s).addScaledVector(vu,a);let f=1/(g+x+u);return o=x*f,a=u*f,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lr),Xo.subVectors(this.max,Lr),Ns.subVectors(e.a,Lr),Bs.subVectors(e.b,Lr),Fs.subVectors(e.c,Lr),!Nc(Rp,Ns,Bs,Fs,Xo)))return!1;$i.subVectors(Bs,Ns),Ji.subVectors(Fs,Bs),fs.subVectors(Ns,Fs);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-fs.z,fs.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,fs.z,0,-fs.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-fs.y,fs.x,0];return Nc(t,Ns,Bs,Fs,Xo)?(Yo.crossVectors($i,Ji),t=[Yo.x,Yo.y,Yo.z],Nc(t,Ns,Bs,Fs,Xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],ri=new G,Wo=new Ei,Ns=new G,Bs=new G,Fs=new G,$i=new G,Ji=new G,fs=new G,Lr=new G,Xo=new G,Yo=new G,ps=new G,Rp=[1,0,0,0,1,0,0,0,1];function Nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gn=new G,qo=new He,Ap=0,mn=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gp(e,this.array)}};var Qs=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=new Ei,Hr=new G,Bc=new G,Mi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Bc)),this.expandByPoint(Hr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pp=0,Jn=new Nt,Fc=new hn,Us=new G,zn=new Ei,Dr=new Ei,pi=new G,Zo=new G,$o=new G,Jt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?js:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zo.addVectors(this.boundingBox.min,zn.min),$o.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Zo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zo.addVectors(zn.min,Dr.min),$o.addVectors(zn.max,Dr.max),zn.expandByPoint(Zo),zn.expandByPoint($o)):(zn.expandByPoint(Dr.min),zn.expandByPoint(Dr.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pi.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(e,l),pi.add(Us)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new G,c[I]=new G;let h=new G,d=new G,u=new G,p=new He,m=new He,x=new He,g=new G,f=new G;function E(I,T,O){l[I]=l[T]=l[O]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,O),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,O),d.sub(h),u.sub(h),m.sub(p),x.sub(p);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(F),a[I].add(g),a[T].add(g),a[O].add(g),c[I].add(f),c[T].add(f),c[O].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,T=_.length;I<T;++I){let O=_[I],F=O.start,N=O.count;for(let q=F,L=Math.min(e.count,F+N);q<L;q+=3)E(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let M=new G,S=new G,b=new G,y=new G;function v(I){b.fromBufferAttribute(s,I),y.copy(b);let T=a[I];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),S.crossVectors(y,T);let F=S.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,T=n.count;I<T;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,d=new G;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)u[m++]=l[p++]}return new mn(u,h,d)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new G,Ip=new G,Lp=new St,oi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uc.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hp=0,vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=fr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new G,Oc=new G,Jo=new G,Ko=new G,er=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oc.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=Ko.dot(this.direction),c=-Ko.dot(Jo),l=Ko.lengthSq(),h=Math.abs(1-o*o),d,u,p,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oc).addScaledVector(Jo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,f=n.x-o.x,E=n.y-o.y,_=n.z-o.z,M=Math.abs(c),S=Math.abs(l),b=Math.abs(h),y,v,I,T,O,F,N,q,L,k,V,U;if(M>=S&&M>=b?(I=c,F=d,L=m,U=f,c>=0?(y=l,v=h,T=u,O=p,N=x,q=g,k=E,V=_):(y=h,v=l,T=p,O=u,N=g,q=x,k=_,V=E)):S>=b?(I=l,F=u,L=x,U=E,l>=0?(y=h,v=c,T=p,O=d,N=g,q=m,k=_,V=f):(y=c,v=h,T=d,O=p,N=m,q=g,k=f,V=_)):(I=h,F=p,L=g,U=_,h>=0?(y=c,v=l,T=d,O=u,N=m,q=x,k=f,V=E):(y=l,v=c,T=u,O=d,N=x,q=m,k=E,V=f)),I===0)return null;let Y=y/I,J=v/I,ce=1/I,be=T-Y*F,De=O-J*F,ee=N-Y*L,oe=q-J*L,Re=k-Y*U,Ce=V-J*U,_e=Re*oe-Ce*ee,Oe=be*Ce-De*Re,at=ee*De-oe*be;if(s){if(_e<0||Oe<0||at<0)return null}else if((_e<0||Oe<0||at<0)&&(_e>0||Oe>0||at>0))return null;let et=_e+Oe+at;if(et===0)return null;let ct=ce*(_e*F+Oe*L+at*U);return(et>0?ct<0:ct>0)?null:this.at(ct/et,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bu=new Nt,ms=new er,Qo=new Mi,_u=new G,jo=new G,ea=new G,ta=new G,Su=new G,Tu=new G,wu=new G,na=new He,ia=new He,sa=new He,Gc=new $t,ra=new $t,Ru=new G,oa=new G,A=class extends hn{constructor(e=new Jt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){ra.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=c[l];d!==0&&(Gc.fromBufferAttribute(o[l],t),a?ra.addScaledVector(Gc,d):ra.addScaledVector(Gc.sub(n),d))}n.add(ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Qo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Qo,_u)===null||ms.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(bu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,S=_;M<S;M+=3){let b=a.getX(M),y=a.getX(M+1),v=a.getX(M+2);s=aa(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let E=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=aa(this,o,e,n,l,h,d,E,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,S=_;M<S;M+=3){let b=M,y=M+1,v=M+2;s=aa(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let E=g,_=g+1,M=g+2;s=aa(this,o,e,n,l,h,d,E,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Dp(i,e,t,n,s,r,o,a){let c;if(e.side===Dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===rs,a),c===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oa);return l<t.near||l>t.far?null:{distance:l,point:oa.clone(),object:i}}function aa(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,jo),i.getVertexAttribute("position",c,ea),i.getVertexAttribute("position",l,ta);let h=Dp(i,e,t,n,jo,ea,ta,Ru);if(h){let d=new G;qr.getBarycoord(Ru,jo,ea,ta,d),s&&(i.getVertexAttribute("uv",a,na),i.getVertexAttribute("uv",c,ia),i.getVertexAttribute("uv",l,sa),h.uv=new He().addScaledVector(na,d.x).addScaledVector(ia,d.y).addScaledVector(sa,d.z)),r&&(i.getVertexAttribute("uv1",a,na),i.getVertexAttribute("uv1",c,ia),i.getVertexAttribute("uv1",l,sa),h.uv1=new He().addScaledVector(na,d.x).addScaledVector(ia,d.y).addScaledVector(sa,d.z)),o&&(i.getVertexAttribute("normal",a,Su),i.getVertexAttribute("normal",c,Tu),i.getVertexAttribute("normal",l,wu),h.normal=new G().addScaledVector(Su,d.x).addScaledVector(Tu,d.y).addScaledVector(wu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new G,materialIndex:0};qr.getNormal(jo,ea,ta,u.normal),h.face=u,h.barycoord=d}return h}var Zr=class extends Pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=on,h=on,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Nt,Au=new Nt,la=[],Cu=new Ei,Np=new Nt,Nr=new A,Br=new Mi,nr=class extends A{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Cu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Br.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),e.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Au.multiplyMatrices(n,Os),Nr.matrixWorld=Au,Nr.raycast(e,la);for(let o=0,a=la.length;o<a;o++){let c=la[o];c.instanceId=r,c.object=this,t.push(c)}la.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,cl,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Mi,Bp=new He(.5,.5),ca=new G,Qi=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],E=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,p-h,f-m,S-E).normalize(),s[1].setComponents(l+o,p+h,f+m,S+E).normalize(),s[2].setComponents(l+a,p+d,f+x,S+_).normalize(),s[3].setComponents(l-a,p-d,f-x,S-_).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,p-u,f-g,S-M).normalize();else if(s[4].setComponents(l-c,p-u,f-g,S-M).normalize(),t===Kn)s[5].setComponents(l+c,p+u,f+g,S+M).normalize();else if(t===Ys)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Bp.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Nt,Ba=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ji=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new G,Ua=new G,Iu=new Nt,Fr=new er,ha=new Mi,kc=new G,Lu=new G,ir=class extends hn{constructor(e=new Jt,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fa.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Ua);e.setAttribute("lineDistance",new _t(n,1))}else xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Iu.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Iu);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=l){let f=h.getX(x),E=h.getX(x+1),_=ua(this,e,Fr,c,f,E,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),f=ua(this,e,Fr,c,x,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=l){let f=ua(this,e,Fr,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=ua(this,e,Fr,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ua(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Fa,Ua,kc,Lu)>n)return;kc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kc);if(!(l<e.near||l>e.far))return{distance:l,point:Lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Hu=new G,Du=new G,sr=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Du.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Du);e.setAttribute("lineDistance",new _t(n,1))}else xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oa=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new Nt,Jc=new er,da=new Mi,fa=new G,$r=class extends hn{constructor(e=new Jt,t=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;Nu.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Nu);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,x=p;m<x;m++){let g=l.getX(m);fa.fromBufferAttribute(d,g),Bu(fa,g,c,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,x=p;m<x;m++)fa.fromBufferAttribute(d,m),Bu(fa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bu(i,e,t,n,s,r,o){let a=Jc.distanceSqToPoint(i);if(a<t){let c=new G;Jc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jr=class extends Pn{constructor(e=[],t=Vi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gi=class extends Pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Pn{constructor(e,t,n=ai,s,r,o,a=on,c=on,l,h=xi,d=1){if(h!==xi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends ki{constructor(e,t=ai,n=Vi,s,r,o=on,a=on,c,l=xi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ue=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function m(x,g,f,E,_,M,S,b,y,v,I){let T=M/y,O=S/v,F=M/2,N=S/2,q=b/2,L=y+1,k=v+1,V=0,U=0,Y=new G;for(let J=0;J<k;J++){let ce=J*O-N;for(let be=0;be<L;be++){let De=be*T-F;Y[x]=De*E,Y[g]=ce*_,Y[f]=q,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[f]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(be/y),d.push(1-J/v),V+=1}}for(let J=0;J<v;J++)for(let ce=0;ce<y;ce++){let be=u+ce+L*J,De=u+ce+L*(J+1),ee=u+(ce+1)+L*(J+1),oe=u+(ce+1)+L*J;c.push(be,De,oe),c.push(De,ee,oe),U+=6}a.addGroup(p,U,I),p+=U,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},an=class i extends Jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=n*2+r,x=s+1,g=new G,f=new G;for(let E=0;E<=m;E++){let _=0,M=0,S=0,b=0;if(E<=n){let I=E/n,T=I*Math.PI/2;M=-h-e*Math.cos(T),S=e*Math.sin(T),b=-e*Math.cos(T),_=I*d}else if(E<=n+r){let I=(E-n)/r;M=-h+I*t,S=e,b=0,_=d+I*u}else{let I=(E-n-r)/n,T=I*Math.PI/2;M=h+e*Math.sin(T),S=e*Math.cos(T),b=e*Math.sin(T),_=d+u+I*d}let y=Math.max(0,Math.min(1,_/p)),v=0;E===0?v=-.5/s:E===m&&(v=.5/s);for(let I=0;I<=s;I++){let T=I/s,O=T*Math.PI*2,F=Math.sin(O),N=Math.cos(O);f.x=-S*N,f.y=M,f.z=S*F,a.push(f.x,f.y,f.z),g.set(-S*N,b,S*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(T+v,y)}if(E>0){let I=(E-1)*x;for(let T=0;T<s;T++){let O=I+T,F=I+T+1,N=E*x+T,q=E*x+T+1;o.push(O,F,N),o.push(F,q,N)}}}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},On=class i extends Jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new G,h=new He;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ye=class i extends Jt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,x=[],g=n/2,f=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(p,2));function E(){let M=new G,S=new G,b=0,y=(t-e)/n;for(let v=0;v<=r;v++){let I=[],T=v/r,O=T*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,q=N*c+a,L=Math.sin(q),k=Math.cos(q);S.x=O*L,S.y=-T*n+g,S.z=O*k,d.push(S.x,S.y,S.z),M.set(L,y,k).normalize(),u.push(M.x,M.y,M.z),p.push(N,1-T),I.push(m++)}x.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let T=x[I][v],O=x[I+1][v],F=x[I+1][v+1],N=x[I][v+1];(e>0||I!==0)&&(h.push(T,O,N),b+=3),(t>0||I!==r-1)&&(h.push(O,F,N),b+=3)}l.addGroup(f,b,0),f+=b}function _(M){let S=m,b=new He,y=new G,v=0,I=M===!0?e:t,T=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*T,0),u.push(0,T,0),p.push(.5,.5),m++;let O=m;for(let F=0;F<=s;F++){let q=F/s*c+a,L=Math.cos(q),k=Math.sin(q);y.x=I*k,y.y=g*T,y.z=I*L,d.push(y.x,y.y,y.z),u.push(0,T,0),b.x=L*.5+.5,b.y=k*.5*T+.5,p.push(b.x,b.y),m++}for(let F=0;F<s;F++){let N=S+F,q=O+F;M===!0?h.push(q,q+1,N):h.push(q+1,q,N),v+=3}l.addGroup(f,v,M===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bt=class i extends ye{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rr=class i extends Jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new G,M=new G,S=new G;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],M),p(t[b+2],S),c(_,M,S,E)}function c(E,_,M,S){let b=S+1,y=[];for(let v=0;v<=b;v++){y[v]=[];let I=E.clone().lerp(M,v/b),T=_.clone().lerp(M,v/b),O=b-v;for(let F=0;F<=O;F++)F===0&&v===b?y[v][F]=I:y[v][F]=I.clone().lerp(T,F/O)}for(let v=0;v<b;v++)for(let I=0;I<2*(b-v)-1;I++){let T=Math.floor(I/2);I%2===0?(u(y[v][T+1]),u(y[v+1][T]),u(y[v][T])):(u(y[v][T+1]),u(y[v+1][T+1]),u(y[v+1][T]))}}function l(E){let _=new G;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(E),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let E=new G;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let M=g(E)/2/Math.PI+.5,S=f(E)/Math.PI+.5;o.push(M,1-S)}m(),d()}function d(){for(let E=0;E<o.length;E+=6){let _=o[E+0],M=o[E+2],S=o[E+4],b=Math.max(_,M,S),y=Math.min(_,M,S);b>.9&&y<.1&&(_<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),S<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,_){let M=E*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function m(){let E=new G,_=new G,M=new G,S=new G,b=new He,y=new He,v=new He;for(let I=0,T=0;I<r.length;I+=9,T+=6){E.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),b.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),S.copy(E).add(_).add(M).divideScalar(3);let O=g(S);x(b,T+0,E,O),x(y,T+2,_,O),x(v,T+4,M,O)}}function x(E,_,M,S){S<0&&E.x===1&&(o[_]=E.x-1),M.x===0&&M.z===0&&(o[_]=S/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},qn=class i extends rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new He:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new Nt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ga=class extends or{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fu=new G,Uu=new G,zc=new Ph,Vc=new Ph,Wc=new Ph,bi=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),l=Uu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),zc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),Vc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),Wc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Vc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Wc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(zc.calc(c),Vc.calc(c),Wc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ou(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Fp(i,e){let t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function Op(i,e){return i*i*e}function Or(i,e,t,n){return Fp(i,e)+Up(i,t)+Op(i,n)}function Gp(i,e){let t=1-i;return t*t*t*e}function kp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function Vp(i,e){return i*i*i*e}function Gr(i,e,t,n,s){return Gp(i,e)+kp(i,t)+zp(i,n)+Vp(i,s)}var jr=class extends Zn{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(e,s.x,r.x,o.x,a.x),Gr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends Zn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(e,s.x,r.x,o.x,a.x),Gr(e,s.y,r.y,o.y,a.y),Gr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Zn{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Zn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Zn{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zi=class extends Zn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y),Or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ou(a,c.x,l.x,h.x,d.x),Ou(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:bi,CubicBezierCurve:jr,CubicBezierCurve3:ka,EllipseCurve:or,LineCurve:eo,LineCurve3:za,QuadraticBezierCurve:to,QuadraticBezierCurve3:zi,SplineCurve:no}),Wa=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Va[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},io=class extends Wa{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new to(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jr(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new or(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class extends io{constructor(e){super(e),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new io().fromJSON(s))}return this}};function Wp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$p(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,d=c;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<a&&(a=p),m<c&&(c=m),p>h&&(h=p),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return so(r,o,t,a,c,l,0),o}function Nd(i,e,t,n,s){let r;if(s===o0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gu(o/n|0,i[o],i[o+1],r);return r&&ar(r,r.next)&&(oo(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||rn(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(i,e,t,n,s,r,o){if(!i)return;!o&&r&&e0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Yp(i,n,s,r):Xp(i)){e.push(c.i,i.i,l.i),oo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=qp(ys(i),e),so(i,e,t,n,s,r,2)):o===2&&Zp(i,e,t,n,s,r):so(ys(i),e,t,n,s,r,1);break}}}function Xp(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),p=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Ur(s,a,r,c,o,l,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,p=Math.min(a,c,l),m=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),f=Kc(p,m,e,t,n),E=Kc(x,g,e,t,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=f&&M&&M.z<=E;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ur(a,h,c,d,l,u,_.x,_.y)&&rn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ur(a,h,c,d,l,u,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ur(a,h,c,d,l,u,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=E;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ur(a,h,c,d,l,u,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function qp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ar(n,s)&&Fd(n,t,t.next,s)&&ro(n,s)&&ro(s,n)&&(e.push(n.i,t.i,s.i),oo(t),oo(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function Zp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&i0(o,a)){let c=Ud(o,a);o=ys(o,o.next),c=ys(c,c.next),so(o,e,t,n,s,r,0),so(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $p(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Nd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(n0(l))}s.sort(Jp);for(let r=0;r<s.length;r++)t=Kp(s[r],t);return t}function Jp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kp(i,e){let t=Qp(i,e);if(!t)return e;let n=Ud(t,i);return ys(n,n.next),ys(t,t.next)}function Qp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ar(i,t))return t;do{if(ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ro(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&jp(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function jp(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function e0(i,e,t,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Kc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function n0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ur(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Bd(i,e,t,n,s,r,o,a)}function i0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!s0(i,e)&&(ro(i,e)&&ro(e,i)&&r0(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||ar(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ar(i,e){return i.x===e.x&&i.y===e.y}function Fd(i,e,t,n){let s=ma(rn(i,e,t)),r=ma(rn(i,e,n)),o=ma(rn(t,n,i)),a=ma(rn(t,n,e));return!!(s!==r&&o!==a||s===0&&pa(i,t,e)||r===0&&pa(i,n,e)||o===0&&pa(t,i,n)||a===0&&pa(t,e,n))}function pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ma(i){return i>0?1:i<0?-1:0}function s0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ro(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function r0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ud(i,e){let t=Qc(i.i,i.x,i.y),n=Qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gu(i,e,t,n){let s=Qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jc=class{static triangulate(e,t,n=2){return Wp(e,t,n)}},xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ku(e),zu(n,e);let o=e.length;t.forEach(ku);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zu(n,t[c]);let a=jc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ts=class i extends Jt{constructor(e=new es([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:a0,_,M=!1,S,b,y,v;if(f){_=f.getSpacedPoints(h),M=!0,u=!1;let X=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(h,X),b=new G,y=new G,v=new G}u||(g=0,p=0,m=0,x=0);let I=a.extractPoints(l),T=I.shape,O=I.holes;!xs.isClockWise(T)&&(T=T.reverse());for(let X=0,$=O.length;X<$;X++){let re=O[X];xs.isClockWise(re)&&(O[X]=re.reverse())}function N(X){let re=10000000000000001e-36,ae=X[0];for(let j=1;j<=X.length;j++){let he=j%X.length,Me=X[he],Ye=Me.x-ae.x,nt=Me.y-ae.y,pt=Ye*Ye+nt*nt,P=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(ae.x),Math.abs(ae.y)),le=re*P*P;if(pt<=le){X.splice(he,1),j--;continue}ae=Me}}N(T),O.forEach(N);let q=O.length,L=T;for(let X=0;X<q;X++){let $=O[X];T=T.concat($)}function k(X,$,re){return $||Et("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector($,re)}let V=T.length;function U(X,$,re){let ae,j,he,Me=X.x-$.x,Ye=X.y-$.y,nt=re.x-X.x,pt=re.y-X.y,P=Me*Me+Ye*Ye,le=Me*pt-Ye*nt;if(Math.abs(le)>Number.EPSILON){let Se=Math.sqrt(P),Te=Math.sqrt(nt*nt+pt*pt),me=$.x-Ye/Se,Tt=$.y+Me/Se,st=re.x-pt/Te,mt=re.y+nt/Te,H=((st-me)*pt-(mt-Tt)*nt)/(Me*pt-Ye*nt);ae=me+Me*H-X.x,j=Tt+Ye*H-X.y;let w=ae*ae+j*j;if(w<=2)return new He(ae,j);he=Math.sqrt(w/2)}else{let Se=!1;Me>Number.EPSILON?nt>Number.EPSILON&&(Se=!0):Me<-Number.EPSILON?nt<-Number.EPSILON&&(Se=!0):Math.sign(Ye)===Math.sign(pt)&&(Se=!0),Se?(ae=-Ye,j=Me,he=Math.sqrt(P)):(ae=Me,j=Ye,he=Math.sqrt(P/2))}return new He(ae/he,j/he)}let Y=[];for(let X=0,$=L.length,re=$-1,ae=X+1;X<$;X++,re++,ae++)re===$&&(re=0),ae===$&&(ae=0),Y[X]=U(L[X],L[re],L[ae]);let J=[],ce,be=Y.concat();for(let X=0,$=q;X<$;X++){let re=O[X];ce=[];for(let ae=0,j=re.length,he=j-1,Me=ae+1;ae<j;ae++,he++,Me++)he===j&&(he=0),Me===j&&(Me=0),ce[ae]=U(re[ae],re[he],re[Me]);J.push(ce),be=be.concat(ce)}let De;if(g===0)De=xs.triangulateShape(L,O);else{let X=[],$=[];for(let re=0;re<g;re++){let ae=re/g,j=p*Math.cos(ae*Math.PI/2),he=m*Math.sin(ae*Math.PI/2)+x;for(let Me=0,Ye=L.length;Me<Ye;Me++){let nt=k(L[Me],Y[Me],he);Oe(nt.x,nt.y,-j),ae===0&&X.push(nt)}for(let Me=0,Ye=q;Me<Ye;Me++){let nt=O[Me];ce=J[Me];let pt=[];for(let P=0,le=nt.length;P<le;P++){let Se=k(nt[P],ce[P],he);Oe(Se.x,Se.y,-j),ae===0&&pt.push(Se)}ae===0&&$.push(pt)}}De=xs.triangulateShape(X,$)}let ee=De.length,oe=m+x;for(let X=0;X<V;X++){let $=u?k(T[X],be[X],oe):T[X];M?(y.copy(S.normals[0]).multiplyScalar($.x),b.copy(S.binormals[0]).multiplyScalar($.y),v.copy(_[0]).add(y).add(b),Oe(v.x,v.y,v.z)):Oe($.x,$.y,0)}for(let X=1;X<=h;X++)for(let $=0;$<V;$++){let re=u?k(T[$],be[$],oe):T[$];M?(y.copy(S.normals[X]).multiplyScalar(re.x),b.copy(S.binormals[X]).multiplyScalar(re.y),v.copy(_[X]).add(y).add(b),Oe(v.x,v.y,v.z)):Oe(re.x,re.y,d/h*X)}for(let X=g-1;X>=0;X--){let $=X/g,re=p*Math.cos($*Math.PI/2),ae=m*Math.sin($*Math.PI/2)+x;for(let j=0,he=L.length;j<he;j++){let Me=k(L[j],Y[j],ae);Oe(Me.x,Me.y,d+re)}for(let j=0,he=O.length;j<he;j++){let Me=O[j];ce=J[j];for(let Ye=0,nt=Me.length;Ye<nt;Ye++){let pt=k(Me[Ye],ce[Ye],ae);M?Oe(pt.x,pt.y+_[h-1].y,_[h-1].x+re):Oe(pt.x,pt.y,d+re)}}}Re(),Ce();function Re(){let X=s.length/3;if(u){let $=0,re=V*$;for(let ae=0;ae<ee;ae++){let j=De[ae];at(j[2]+re,j[1]+re,j[0]+re)}$=h+g*2,re=V*$;for(let ae=0;ae<ee;ae++){let j=De[ae];at(j[0]+re,j[1]+re,j[2]+re)}}else{for(let $=0;$<ee;$++){let re=De[$];at(re[2],re[1],re[0])}for(let $=0;$<ee;$++){let re=De[$];at(re[0]+V*h,re[1]+V*h,re[2]+V*h)}}n.addGroup(X,s.length/3-X,0)}function Ce(){let X=s.length/3,$=0;_e(L,$),$+=L.length;for(let re=0,ae=O.length;re<ae;re++){let j=O[re];_e(j,$),$+=j.length}n.addGroup(X,s.length/3-X,1)}function _e(X,$){let re=X.length;for(;--re>=0;){let ae=re,j=re-1;j<0&&(j=X.length-1);for(let he=0,Me=h+g*2;he<Me;he++){let Ye=V*he,nt=V*(he+1),pt=$+ae+Ye,P=$+j+Ye,le=$+j+nt,Se=$+ae+nt;et(pt,P,le,Se)}}}function Oe(X,$,re){c.push(X),c.push($),c.push(re)}function at(X,$,re){ct(X),ct($),ct(re);let ae=s.length/3,j=E.generateTopUV(n,s,ae-3,ae-2,ae-1);Be(j[0]),Be(j[1]),Be(j[2])}function et(X,$,re,ae){ct(X),ct($),ct(ae),ct($),ct(re),ct(ae);let j=s.length/3,he=E.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);Be(he[0]),Be(he[1]),Be(he[3]),Be(he[1]),Be(he[2]),Be(he[3])}function ct(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function Be(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return l0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Va[s.type]().fromJSON(s)),new i(n,e.options)}},a0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new He(r,o),new He(a,c),new He(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new He(o,1-c),new He(l,1-d),new He(u,1-m),new He(x,1-f)]:[new He(a,1-c),new He(h,1-d),new He(p,1-m),new He(g,1-f)]}};function l0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Es=class i extends rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ao=class i extends Jt{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,d=new G,u=new He,p=new G,m=new G,x=new G,g=0,f=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let E=0;E<=t;E++){let _=n+E*h*s,M=Math.sin(_),S=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*M,d.y=e[b].y,d.z=e[b].x*S,o.push(d.x,d.y,d.z),u.x=E/t,u.y=b/(e.length-1),a.push(u.x,u.y);let y=c[3*b+0]*M,v=c[3*b+1],I=c[3*b+0]*S;l.push(y,v,I)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let M=_+E*e.length,S=M,b=M+e.length,y=M+e.length+1,v=M+1;r.push(S,b,v),r.push(y,v,b)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},lr=class i extends rr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xt=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,u=t/c,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let E=f*u-o;for(let _=0;_<l;_++){let M=_*d-r;m.push(M,-E,0),x.push(0,0,1),g.push(_/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){let _=E+l*f,M=E+l*(f+1),S=E+1+l*(f+1),b=E+1+l*f;p.push(_,M,b),p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},lo=class i extends Jt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,u=(t-e)/s,p=new G,m=new He;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let f=r+g/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let f=0;f<n;f++){let E=f+g,_=E,M=E+n+1,S=E+n+2,b=E+1;a.push(_,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var we=class i extends Jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new G,u=new G,p=[],m=[],x=[],g=[];for(let f=0;f<=n;f++){let E=[],_=f/n,M=o+_*a,S=e*Math.cos(M),b=Math.sqrt(e*e-S*S),y=0;f===0&&o===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let I=v/t,T=s+I*r;d.x=-b*Math.cos(T),d.y=S,d.z=b*Math.sin(T),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(I+y,1-_),E.push(l++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){let _=h[f][E+1],M=h[f][E],S=h[f+1][E],b=h[f+1][E+1];(f!==0||o>0)&&p.push(_,M,b),(f!==n-1||c<Math.PI)&&p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vt=class i extends Jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new G,p=new G,m=new G;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let f=0;f<=s;f++){let E=f/s*r;p.x=(e+t*Math.cos(g))*Math.cos(E),p.y=(e+t*Math.cos(g))*Math.sin(E),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(f/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let f=(s+1)*x+g-1,E=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(f,E,M),c.push(E,_,M)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Qn=class i extends Jt{constructor(e=new zi(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new He,h=new G,d=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(p,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),E(),f()}function g(_){h=e.getPointAt(_/t,h);let M=o.normals[_],S=o.binormals[_];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,v=Math.sin(y),I=-Math.cos(y);c.x=I*M.x+v*S.x,c.y=I*M.y+v*S.y,c.z=I*M.z+v*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),b=(s+1)*_+(M-1),y=(s+1)*_+M,v=(s+1)*(_-1)+M;m.push(S,b,v),m.push(b,y,v)}}function E(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)l.x=_/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vu(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function c0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Od={clone:Ss,merge:In},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xa=class extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ya=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,a=2*t-n;break;case $c:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,c=2*n-t;break;case $c:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,f=-u*g+2*u*x-u*m,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,M=p*g-p*x;for(let S=0;S!==a;++S)r[S]=f*o[h+S]+E*o[l+S]+_*o[c+S]+M*o[d+S];return r}},$a=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Ja=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ka=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*m;return r}let u=a*2,p=e-1;for(let m=0;m!==a;++m){let x=o[l+m],g=o[c+m],f=p*u+m*2,E=d[f],_=d[f+1],M=e*u+m*2,S=h[M],b=h[M+1],y=f0(n,t,E,S,s);r[m]=Gd(y,x,_,b,g)}return r}};function Gd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function d0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function f0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=d0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ga(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ga(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ga(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Et("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Et("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&fp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Et("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ia;var is=class extends $n{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=kr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="color";var ja=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="number";var el=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,c);return r}},co=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends $n{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=kr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="vector";var ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new nl,cr=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=new WeakMap,il=class extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=ks.get(o);d===void 0&&(d=[],ks.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=qs("img");function c(){h(),t&&t(this);let d=ks.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}ks.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),ba.remove(`image:${e}`);let u=ks.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(d)}ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ba.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ho=class extends cr{constructor(e){super(e)}load(e,t,n,s){let r=new Pn,o=new il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},hr=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uo=class extends hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new Nt,qu=new G,Zu=new G,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xa=new G,ya=new Un,mi=new G,po=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,ya,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xa,ya,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new G,$u=new He,Ju=new He,Cn=class extends po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Ju),t.subVectors(Ju,$u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var eh=class extends fo{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},_i=class extends hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mo=class extends po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends fo{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zs=-90,Vs=1,ur=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(zs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new Cn(zs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new Cn(zs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new Cn(zs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new Cn(zs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new Cn(zs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sl=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",p0=new RegExp("["+Lh+"]","g"),Hh="[^"+Lh+"]",m0="[^"+Lh.replace("\\.","")+"]",g0=/((?:WC+[\/:])*)/.source.replace("WC",Hh),x0=/(WCOD+)?/.source.replace("WCOD",m0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),M0=new RegExp("^"+g0+x0+y0+E0+"$"),v0=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],nh=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p0,"")}static parseTrackName(e){let t=M0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(t.objectIndex)||Ea.includes(s)||Ea.includes(r)){Et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=nh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);var ih=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Dh(i,e,t,n){let s=b0(n);switch(t){case bh:return i*e;case cl:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case as:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case dl:return i*e*4/s.components*s.byteLength;case vo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case xl:case yl:case Ml:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case To:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Ul:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wo:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(i){switch(i){case Gn:case yh:return{byteLength:1,components:1};case pr:case Eh:case li:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case ai:case ol:case Nn:return{byteLength:4,components:1};case Mh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function P0(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ANISOTROPY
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Am=`uniform sampler2D dfgLUT;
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
}`,Cm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:I0,alphahash_pars_fragment:L0,alphamap_fragment:H0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:B0,aomap_fragment:F0,aomap_pars_fragment:U0,batching_pars_vertex:O0,batching_vertex:G0,begin_vertex:k0,beginnormal_vertex:z0,bsdfs:V0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:$0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:j0,common:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:bm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:ym,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Mm,lights_pars_begin:vm,lights_toon_fragment:_m,lights_toon_pars_fragment:Sm,lights_phong_fragment:Tm,lights_phong_pars_fragment:wm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Am,lights_fragment_begin:Cm,lights_fragment_maps:Pm,lights_fragment_end:Im,lightprobes_pars_fragment:Lm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Bm,map_fragment:Fm,map_pars_fragment:Um,map_particle_fragment:Om,map_particle_pars_fragment:Gm,metalnessmap_fragment:km,metalnessmap_pars_fragment:zm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:Ym,morphtarget_vertex:qm,normal_fragment_begin:Zm,normal_fragment_maps:$m,normal_pars_fragment:Jm,normal_pars_vertex:Km,normal_vertex:Qm,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:fg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:yg,skinnormal_vertex:Eg,specularmap_fragment:Mg,specularmap_pars_fragment:vg,tonemapping_fragment:bg,tonemapping_pars_fragment:_g,transmission_fragment:Sg,transmission_pars_fragment:Tg,uv_pars_fragment:wg,uv_pars_vertex:Rg,uv_vertex:Ag,worldpos_vertex:Cg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Lg,backgroundCube_frag:Hg,cube_vert:Dg,cube_frag:Ng,depth_vert:Bg,depth_frag:Fg,distance_vert:Ug,distance_frag:Og,equirect_vert:Gg,equirect_frag:kg,linedashed_vert:zg,linedashed_frag:Vg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:Yg,meshlambert_frag:qg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:Jg,meshnormal_frag:Kg,meshphong_vert:Qg,meshphong_frag:jg,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},Co=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ms});r.uniforms.tEquirect.value=t;let o=new A(s,r),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=Hn),new ur(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Zl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new A(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Vi||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(i,e,t){return new Co(i,{minFilter:bs,generateMipmaps:e,type:li,colorSpace:zr,depthBuffer:t})}function yr(i,e,t){return new jn({name:i,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:Dn,blending:Ms,depthTest:!1,depthWrite:!1})}function zd(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hx=256,Wd=256,ux=512,Fh=class{constructor(e){this._cubeMapGenerator=new Zl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xl(6/r),16),hx),a=Math.min(2*o,Wd),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=$l(o,!1,!1),n.texture.minFilter=Hn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Vi||e.mapping===os?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xl(s),Wd),ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dx(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var tt={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ri={basic:{uniforms:In([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:In([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:In([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:In([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:In([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new Xe(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:In([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:In([tt.points,tt.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:In([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:In([tt.common,tt.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:In([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:In([tt.sprite,tt.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:In([tt.common,tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:In([tt.lights,tt.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Ri.physical={uniforms:In([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Yl={r:0,b:0,g:0},fx=new Nt,uf=new St;uf.set(-1,0,0,0,1,0,0,0,1);function px(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,m=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Vi||y===os||y===Eo||y===Mo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(S):b=e.get(b)}return b}function g(S){let b=S.background,y=p.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(S,y));let v=S.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==v){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Fh(i)),y.renderTarget=m.fromTexture(b,v,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function f(S){let b=!1,y=x(S);y===null?_(o,a):y&&y.isColor&&(_(y,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(S,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new A(new Ue(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ss(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uf),l.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Vt,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new A(new Xt(2,2),new jn({name:"BackgroundMaterial",uniforms:Ss(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function _(S,b){S.getRGB(Yl,Ih(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,_(o,a)},render:f,addToRenderList:E,dispose:M}}function mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(O,F,N,q,L){let k=!1,V=d(O,q,N,F);r!==V&&(r=V,l(r.object)),k=p(O,q,N,L),k&&m(O,q,N,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(O,F,N,q),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function d(O,F,N,q){let L=q.wireframe===!0,k=n[F.id];k===void 0&&(k={},n[F.id]=k);let V=O.isInstancedMesh===!0?O.id:0,U=k[V];U===void 0&&(U={},k[V]=U);let Y=U[N.id];Y===void 0&&(Y={},U[N.id]=Y);let J=Y[L];return J===void 0&&(J=u(c()),Y[L]=J),J}function u(O){let F=[],N=[],q=[];for(let L=0;L<t;L++)F[L]=0,N[L]=0,q[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:q,object:O,attributes:{},index:null}}function p(O,F,N,q){let L=r.attributes,k=F.attributes,V=0,U=N.getAttributes();for(let Y in U)if(U[Y].location>=0){let ce=L[Y],be=k[Y];if(be===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(be=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(be=O.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;V++}return r.attributesNum!==V||r.index!==q}function m(O,F,N,q){let L={},k=F.attributes,V=0,U=N.getAttributes();for(let Y in U)if(U[Y].location>=0){let ce=k[Y];ce===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(ce=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(ce=O.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),L[Y]=be,V++}r.attributes=L,r.attributesNum=V,r.index=q}function x(){let O=r.newAttributes;for(let F=0,N=O.length;F<N;F++)O[F]=0}function g(O){f(O,0)}function f(O,F){let N=r.newAttributes,q=r.enabledAttributes,L=r.attributeDivisors;N[O]=1,q[O]===0&&(i.enableVertexAttribArray(O),q[O]=1),L[O]!==F&&(i.vertexAttribDivisor(O,F),L[O]=F)}function E(){let O=r.newAttributes,F=r.enabledAttributes;for(let N=0,q=F.length;N<q;N++)F[N]!==O[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function _(O,F,N,q,L,k,V){V===!0?i.vertexAttribIPointer(O,F,N,L,k):i.vertexAttribPointer(O,F,N,q,L,k)}function M(O,F,N,q){x();let L=q.attributes,k=N.getAttributes(),V=F.defaultAttributeValues;for(let U in k){let Y=k[U];if(Y.location>=0){let J=L[U];if(J===void 0&&(U==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),U==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){let ce=J.normalized,be=J.itemSize,De=e.get(J);if(De===void 0)continue;let ee=De.buffer,oe=De.type,Re=De.bytesPerElement,Ce=oe===i.INT||oe===i.UNSIGNED_INT||J.gpuType===ol;if(J.isInterleavedBufferAttribute){let _e=J.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,at=J.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let et=0;et<Y.locationSize;et++)f(Y.location+et,_e.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let et=0;et<Y.locationSize;et++)g(Y.location+et);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let et=0;et<Y.locationSize;et++)_(Y.location+et,be/Y.locationSize,oe,ce,Oe*Re,(at+be/Y.locationSize*et)*Re,Ce)}else{if(J.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)f(Y.location+_e,J.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let _e=0;_e<Y.locationSize;_e++)_(Y.location+_e,be/Y.locationSize,oe,ce,be*Re,be/Y.locationSize*_e*Re,Ce)}}else if(V!==void 0){let ce=V[U];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(Y.location,ce);break;case 3:i.vertexAttrib3fv(Y.location,ce);break;case 4:i.vertexAttrib4fv(Y.location,ce);break;default:i.vertexAttrib1fv(Y.location,ce)}}}}E()}function S(){I();for(let O in n){let F=n[O];for(let N in F){let q=F[N];for(let L in q){let k=q[L];for(let V in k)h(k[V].object),delete k[V];delete q[L]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let F=n[O.id];for(let N in F){let q=F[N];for(let L in q){let k=q[L];for(let V in k)h(k[V].object),delete k[V];delete q[L]}}delete n[O.id]}function y(O){for(let F in n){let N=n[F];for(let q in N){let L=N[q];if(L[O.id]===void 0)continue;let k=L[O.id];for(let V in k)h(k[V].object),delete k[V];delete L[O.id]}}}function v(O){for(let F in n){let N=n[F],q=O.isInstancedMesh===!0?O.id:0,L=N[q];if(L!==void 0){for(let k in L){let V=L[k];for(let U in V)h(V[U].object),delete V[U];delete L[k]}delete N[q],Object.keys(N).length===0&&delete n[F]}}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function gx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ci&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let v=y===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==Nn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:b}}function yx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,_=E*4,M=f.clippingState||null;c.value=M,M=h(m,u,_,p);for(let S=0;S!==_;++S)M[S]=t[S];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let f=p+x*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,M=p;_!==x;++_,M+=4)o.copy(d[_]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Xd=256,Ex=3,Mx=20,df=256,ff=16,vx=3,bx=new G,_x=new Xe,xr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=bx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(_x));let g=new ur(n,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,Xl(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===os?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$l(e,!1,!1),n=Math.log2(e)-Ex;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=Tx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ff);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sx(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function Tx(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function wx(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Rx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Eo||p===Mo)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Co(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Eo||p===Mo,x=p===Vi||p===os;if(m||x){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new xr(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return m&&E&&E.height>0||x&&E&&c(E)?(n===null&&(n=new xr(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,p){return p===Eo?u.mapping=Vi:p===Mo&&(u.mapping=os),u}function c(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ax(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Cx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let E=x!==null?x.count:g.count-1,_=g.count>=65535?js:Qs,M=new _(Math.ceil(E/3)*6,1),S=M.array;if(x!==null){let y=x.array;f=x.version;for(let v=0,I=0;v<E;v+=3){let T=y[v+0],O=y[v+1],F=y[v+2];S[I++]=T,S[I++]=O,S[I++]=O,S[I++]=F,S[I++]=F,S[I++]=T}}else{f=g.version;for(let y=0,v=0;y<E;y+=3){let I=y+0,T=y+1,O=y+2;S[v++]=I,S[v++]=T,S[v++]=T,S[v++]=O,S[v++]=O,S[v++]=I}}M.version=f;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function Px(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lx(i,e,t){let n=new WeakMap,s=new $t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*S*4*d),y=new Wr(b,M,S,d);y.type=Nn,y.needsUpdate=!0;let v=_*4;for(let T=0;T<d;T++){let O=g[T],F=f[T],N=E[T],q=M*S*4*T;for(let L=0;L<O.count;L++){let k=L*v;p===!0&&(s.fromBufferAttribute(O,L),b[q+k+0]=s.x,b[q+k+1]=s.y,b[q+k+2]=s.z,b[q+k+3]=0),m===!0&&(s.fromBufferAttribute(F,L),b[q+k+4]=s.x,b[q+k+5]=s.y,b[q+k+6]=s.z,b[q+k+7]=0),x===!0&&(s.fromBufferAttribute(N,L),b[q+k+8]=s.x,b[q+k+9]=s.y,b[q+k+10]=s.z,b[q+k+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new He(M,S)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hx(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Dx={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[yo]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function Nx(i,e,t,n,s,r){let o=new Xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Jt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,d),p=new mo(-1,1,1,-1,0,1),m=null,x=null,g=!1,f,E=null,_=[],M=!1,S=performance.now();this.setSize=function(b,y){o.setSize(b,y),a!==null&&a.setSize(b,y),c!==null&&c.setSize(b,y);for(let v=0;v<_.length;v++){let I=_[v];I.setSize&&I.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=o.width,v=o.height;_.length>0&&a===null&&(a=new Xn(y,v,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new Xn(y,v,{type:li,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(T=>T.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new ki(y,v),r===!0&&(l.format=Ti,l.type=_s)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let T=0;T<_.length;T++){let O=_[T];O.setSize&&O.setSize(y,v),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(b,y){if(g||b.toneMapping===Si&&_.length===0)return!1;if(E=y,y!==null){let v=y.width,I=y.height;(o.width!==v||o.height!==I)&&this.setSize(v,I)}return M===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=Si,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=f,g=!0;let y=performance.now(),v=(y-S)/1e3;S=y;let I=o,T=a;for(let O=0;O<_.length;O++){let F=_[O];F.enabled!==!1&&(F.render(b,T,I,v),F.needsSwap!==!1&&(I=T,T=T===a?c:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},Dt.getTransfer(m)===Vt&&(d.defines.SRGB_TRANSFER="");let O=Dx[x];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(E),b.render(u,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var pf=new Pn,mf=new ki(1,1),gf=new Kr(1),xf=new Wr,yf=new Na,Ef=new Jr,Yd=[],qd=[],Zd=new Float32Array(16),$d=new Float32Array(9),Jd=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(yn(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),En(t,n)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(yn(t,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),En(t,n)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(yn(t,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),En(t,n)}}function Vx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function Ql(i){return i.version===0&&(i.compareFunction=wh,i.needsUpdate=!0),i}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(mf):r=pf,t.setTexture2D(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yf,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(gf):r=Ef,t.setTextureCube(e||r,s)}function ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xf,s)}function ty(i){switch(i){case 5126:return Bx;case 35664:return Fx;case 35665:return Ux;case 35666:return Ox;case 35674:return Gx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return qx;case 36294:return Zx;case 36295:return $x;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return ey}}function ny(i,e){i.uniform1fv(this.addr,e)}function iy(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function sy(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function ry(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function oy(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ay(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ly(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cy(i,e){i.uniform1iv(this.addr,e)}function hy(i,e){i.uniform2iv(this.addr,e)}function uy(i,e){i.uniform3iv(this.addr,e)}function dy(i,e){i.uniform4iv(this.addr,e)}function fy(i,e){i.uniform1uiv(this.addr,e)}function py(i,e){i.uniform2uiv(this.addr,e)}function my(i,e){i.uniform3uiv(this.addr,e)}function gy(i,e){i.uniform4uiv(this.addr,e)}function xy(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ql(mf):o=pf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function yy(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yf,r[o])}function Ey(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ql(gf):o=Ef;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function My(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xf,r[o])}function vy(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return My}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ty(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vy(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Kd(i,e){i.seq.push(e),i.map[e.id]=e}function by(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Kd(t,l===void 0?new Uh(a,i,e):new Oh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Gh(a),Kd(t,d)),t=d}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);by(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _y=37297,Sy=0;function Ty(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new St;function wy(i){Dt._getMatrix(jd,Dt.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ty(i.getShaderSource(e),a)}else return r}function Ry(i,e){let t=wy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[yo]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function Cy(i,e){let t=Ay[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new G;function Py(){Dt.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Ly(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ao(i){return i!==""}function tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(Dy,Ny)}function Ny(i,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(By,Fy)}function Fy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Uy={[xo]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Oy(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gy={[os]:"ENVMAP_MODE_REFRACTION"};function ky(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[ch]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function Vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Wy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Oy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ky(t),d=Vy(t),u=Iy(t),p=Ly(r),m=s.createProgram(),x,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ao).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ao).join(`
`),g.length>0&&(g+=`
`)):(x=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),g=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?It.tonemapping_pars_fragment:"",t.toneMapping!==Si?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),o=kh(o),o=tf(o,t),o=nf(o,t),a=kh(a),a=tf(a,t),a=nf(a,t),o=sf(o),a=sf(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=f+x+o,_=f+g+a,M=Qd(s,s.VERTEX_SHADER,E),S=Qd(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(T){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(S)||"",q=O.trim(),L=F.trim(),k=N.trim(),V=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let Y=ef(s,M,"vertex"),J=ef(s,S,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+q+`
`+Y+`
`+J)}else q!==""?xt("WebGLProgram: Program Info Log:",q):(L===""||k==="")&&(U=!1);U&&(T.diagnostics={runnable:V,programLog:q,vertexShader:{log:L,prefix:x},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(S),y=new gr(s,m),v=Hy(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,_y)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var Xy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=Xy++,this.code=e,this.usedTimes=0}};function Yy(i){return i===as||i===To||i===wo}function qy(i,e,t,n,s,r){let o=new Xr,a=new zh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,I,T,O,F){let N=T.fog,q=O.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||L,k),U=u[y.type],Y=n.precision;y.precision!==null&&(Y=n.getMaxPrecision(y.precision),Y!==y.precision&&xt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let J=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=J!==void 0?J.length:0,be=0;q.morphAttributes.position!==void 0&&(be=1),q.morphAttributes.normal!==void 0&&(be=2),q.morphAttributes.color!==void 0&&(be=3);let De,ee,oe,Re;if(U){let Ke=Ri[U];De=Ke.vertexShader,ee=Ke.fragmentShader}else{De=y.vertexShader,ee=y.fragmentShader;let Ke=a.getVertexShaderStage(y),D=a.getFragmentShaderStage(y);a.update(y,Ke,D),oe=Ke.id,Re=D.id}let Ce=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,et=!!y.map,ct=!!y.matcap,Be=!!V,X=Be&&V.isPMREMTexture===!0,$=!!y.aoMap,re=!!y.lightMap,ae=!!y.bumpMap&&y.wireframe===!1,j=!!y.normalMap,he=!!y.displacementMap,Me=!!y.emissiveMap,Ye=!!y.metalnessMap,nt=!!y.roughnessMap,pt=y.anisotropy>0,P=y.clearcoat>0,le=y.diffuseRoughness>0,Se=y.dispersion>0,Te=y.retroreflectivity>0,me=y.iridescence>0,Tt=y.sheen>0,st=y.transmission>0,mt=pt&&!!y.anisotropyMap,H=P&&!!y.clearcoatMap,w=P&&!!y.clearcoatNormalMap,te=P&&!!y.clearcoatRoughnessMap,Pe=le&&!!y.diffuseRoughnessMap,Ee=me&&!!y.iridescenceMap,ze=me&&!!y.iridescenceThicknessMap,qe=Tt&&!!y.sheenColorMap,ge=Tt&&!!y.sheenRoughnessMap,xe=!!y.specularMap,We=!!y.specularColorMap,rt=!!y.specularIntensityMap,z=st&&!!y.transmissionMap,pe=st&&!!y.thicknessMap,Ie=!!y.gradientMap,ke=!!y.alphaMap,Ze=y.alphaTest>0,Qe=!!y.alphaHash,gt=!!y.extensions,Le=Si;y.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(Le=i.toneMapping);let At=X?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ut={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:De,fragmentShader:ee,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:at,batchingColor:at&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:ct,envMap:Be,envMapMode:Be&&V.mapping,envMapPMREM:X,envMapMaxLod:X?At.length-1:null,envMapSize:X?At[0].width:null,aoMap:$,lightMap:re,bumpMap:ae,normalMap:j,displacementMap:he,emissiveMap:Me,normalMapObjectSpace:j&&y.normalMapType===bd,normalMapTangentSpace:j&&y.normalMapType===Vl,packedNormalMap:j&&y.normalMapType===Vl&&Yy(y.normalMap.format),metalnessMap:Ye,roughnessMap:nt,anisotropy:pt,anisotropyMap:mt,clearcoat:P,clearcoatMap:H,clearcoatNormalMap:w,clearcoatRoughnessMap:te,diffuseRoughness:le,diffuseRoughnessMap:Pe,dispersion:Se,retroreflection:Te,iridescence:me,iridescenceMap:Ee,iridescenceThicknessMap:ze,sheen:Tt,sheenColorMap:qe,sheenRoughnessMap:ge,specularMap:xe,specularColorMap:We,specularIntensityMap:rt,transmission:st,transmissionMap:z,thicknessMap:pe,gradientMap:Ie,opaque:y.transparent===!1&&y.blending===fr&&y.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ze,alphaHash:Qe,combine:y.combine,mapUv:et&&p(y.map.channel),aoMapUv:$&&p(y.aoMap.channel),lightMapUv:re&&p(y.lightMap.channel),bumpMapUv:ae&&p(y.bumpMap.channel),normalMapUv:j&&p(y.normalMap.channel),displacementMapUv:he&&p(y.displacementMap.channel),emissiveMapUv:Me&&p(y.emissiveMap.channel),metalnessMapUv:Ye&&p(y.metalnessMap.channel),roughnessMapUv:nt&&p(y.roughnessMap.channel),anisotropyMapUv:mt&&p(y.anisotropyMap.channel),clearcoatMapUv:H&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(y.sheenRoughnessMap.channel),specularMapUv:xe&&p(y.specularMap.channel),specularColorMapUv:We&&p(y.specularColorMap.channel),specularIntensityMapUv:rt&&p(y.specularIntensityMap.channel),transmissionMapUv:z&&p(y.transmissionMap.channel),thicknessMapUv:pe&&p(y.thicknessMap.channel),alphaMapUv:ke&&p(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(j||pt),vertexNormals:!!q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(et||ke),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||q.attributes.normal===void 0&&j===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ke=>Ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&Dt.getTransfer(y.map.colorSpace)===Vt,decodeVideoTextureEmissive:Me&&y.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(y.emissiveMap.colorSpace)===Vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ut,flipSided:y.side===Dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:gt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&y.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)v.push(I),v.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(v,y),f(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function f(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function E(y){let v=u[y.type],I;if(v){let T=Ri[v];I=Od.clone(T.uniforms)}else I=y.uniforms;return I}function _(y,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new Wy(i,v,y,s),l.push(I),h.set(v,I)),I}function M(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:E,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function Zy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function of(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,x,g,f){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:f},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=m,E.materialVariant=o(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=g,E.group=f),e++,E}function c(u,p,m,x,g,f,E){E.reversedDepth===!0&&(g=-g);let _=a(u,p,m,x,g,f);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(u,p,m,x,g,f){let E=a(u,p,m,x,g,f);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,p){t.length>1&&t.sort(u||$y),n.length>1&&n.sort(p||of),s.length>1&&s.sort(p||of)}function d(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Jy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Xe};break;case"SpotLight":t={position:new G,direction:new G,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jy=0;function eE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tE(i){let e=new Ky,t=Qy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Nt,o=new Nt;function a(l){let h=0,d=0,u=0,p=0,m=0,x=0,g=0,f=0,E=0,_=0,M=0,S=0,b=0,y=0,v=0,I=0;l.sort(eE);for(let O=0,F=l.length;O<F;O++){let N=l[O],q=N.color,L=N.intensity,k=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===as?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=q.r*L,d+=q.g*L,u+=q.b*L;else if(N.isSunLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,J=t.get(N);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=V;let ce=Y.getViewportCount();for(let be=0;be<ce;be++)n.sunShadowMatrix[x+be]=Y.getMatrix(be),n.sunShadowCascade[x+be]=Y._cascadeData[be];x+=ce,m++}n.sun[p]=U,p++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,J=t.get(N);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=N.shadow.matrix,S++}n.directional[g]=U,g++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(q).multiplyScalar(L),U.distance=k,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[E]=U;let Y=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,Y.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[E]=Y.matrix,N.castShadow){let J=t.get(N);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,n.spotShadow[E]=J,n.spotShadowMap[E]=V,y++}E++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(q).multiplyScalar(L),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=U,_++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let Y=N.shadow,J=t.get(N);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,n.pointShadow[f]=J,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=N.shadow.matrix,b++}n.point[f]=U,f++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(L),U.groundColor.copy(N.groundColor).multiplyScalar(L),n.hemi[M]=U,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=tt.LTC_FLOAT_1,n.rectAreaLTC2=tt.LTC_FLOAT_2):(n.rectAreaLTC1=tt.LTC_HALF_1,n.rectAreaLTC2=tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==f||T.spotLength!==E||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==m||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=_,n.point.length=f,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,T.sunLength=p,T.directionalLength=g,T.pointLength=f,T.spotLength=E,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=m,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=v,n.version=jy++)}function c(l,h){let d=0,u=0,p=0,m=0,x=0,g=0,f=h.matrixWorldInverse;for(let E=0,_=l.length;E<_;E++){let M=l[E];if(M.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),u++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),g++}}}return{setup:a,setupView:c,state:n}}function lf(i){let e=new tE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function nE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lf(i),e.set(s,[a])):r>=o.length?(a=new lf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sE=`uniform sampler2D shadow_pass;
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
}`,rE=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],oE=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],cf=new Nt,Ro=new G,Bh=new G;function aE(i,e,t){let n=new Qi,s=new He,r=new He,o=new $t,a=new Ya,c=new qa,l={},h=t.maxTextureSize,d={[rs]:Dn,[Dn]:rs,[Ut]:Ut},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:iE,fragmentShader:sE}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Jt;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new A(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let f=this.type;this.render=function(b,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===ju&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=f!==this.type;N&&y.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(L=>L.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,L=b.length;q<L;q++){let k=b[q],V=k.shadow;if(V===void 0){xt("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let U=V.getFrameExtents();s.multiply(U),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,V.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===dr){if(k.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Xn(s.x,s.y,{format:as,type:li,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new ki(s.x,s.y,Nn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=xi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on}else k.isPointLight?(V.map=new Co(s.x),V.map.depthTexture=new Kr(s.x,ai)):(V.map=new Xn(s.x,s.y),V.map.depthTexture=new ki(s.x,s.y,ai)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=xi,this.type===xo?(V.map.depthTexture.compareFunction=Y?Th:Sh,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();k.isPointLight!==!0&&V.updateMatrices(k,v);let ce=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let be=0;be<J;be++){let De=V.getCamera(be);if(k.isPointLight){let ee=V.camera,oe=V.matrix,Re=k.distance||ee.far;Re!==ee.far&&(ee.far=Re,ee.updateProjectionMatrix()),Ro.setFromMatrixPosition(k.matrixWorld),ee.position.copy(Ro),Bh.copy(ee.position),Bh.add(rE[be]),ee.up.copy(oE[be]),ee.lookAt(Bh),ee.updateMatrixWorld(),oe.makeTranslation(-Ro.x,-Ro.y,-Ro.z),cf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(cf,ee.coordinateSystem,ee.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,be),i.clear();else{be===0&&(i.setRenderTarget(V.map),i.clear());let ee=V.getViewport(be);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),F.viewport(o)}n=V.getFrustum(be),M(y,v,De,k,ce,this.type)}V.isPointLightShadow!==!0&&this.type===dr&&E(V,v),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(I,T,O)};function E(b,y){let v=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xn(s.x,s.y,{format:as,type:li}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,v,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,v,p,x,null)}function _(b,y,v,I){let T=null,O=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)T=O;else if(T=v.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=T.uuid,N=y.uuid,q=l[F];q===void 0&&(q={},l[F]=q);let L=q[N];L===void 0&&(L=T.clone(),q[N]=L,y.addEventListener("dispose",S)),T=L}if(T.visible=y.visible,T.wireframe=y.wireframe,I===dr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:d[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=v}return T}function M(b,y,v,I,T,O){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===dr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let q=e.update(b),L=b.material;if(Array.isArray(L)){let k=q.groups;for(let V=0,U=k.length;V<U;V++){let Y=k[V],J=L[Y.materialIndex];if(J&&J.visible){let ce=_(b,J,I,O);b.onBeforeShadow(i,b,y,v,q,ce,Y),i.renderBufferDirect(v,null,q,ce,b,Y),b.onAfterShadow(i,b,y,v,q,ce,Y)}}}else if(L.visible){let k=_(b,L,I,O);b.onBeforeShadow(i,b,y,v,q,k,null),i.renderBufferDirect(v,null,q,k,b,null),b.onAfterShadow(i,b,y,v,q,k,null)}}let N=b.children;for(let q=0,L=N.length;q<L;q++)M(N[q],y,v,I,T,O)}function S(b){b.target.removeEventListener("dispose",S);for(let v in l){let I=l[v],T=b.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function lE(i,e){function t(){let z=!1,pe=new $t,Ie=null,ke=new $t(0,0,0,0);return{setMask:function(Ze){Ie!==Ze&&!z&&(i.colorMask(Ze,Ze,Ze,Ze),Ie=Ze)},setLocked:function(Ze){z=Ze},setClear:function(Ze,Qe,gt,Le,At){At===!0&&(Ze*=Le,Qe*=Le,gt*=Le),pe.set(Ze,Qe,gt,Le),ke.equals(pe)===!1&&(i.clearColor(Ze,Qe,gt,Le),ke.copy(pe))},reset:function(){z=!1,Ie=null,ke.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,Ie=null,ke=null,Ze=null;return{setReversed:function(Qe){if(pe!==Qe){let gt=e.get("EXT_clip_control");Qe?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),pe=Qe;let Le=Ze;Ze=null,this.setClear(Le)}},getReversed:function(){return pe},setTest:function(Qe){Qe?_e(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Qe){Ie!==Qe&&!z&&(i.depthMask(Qe),Ie=Qe)},setFunc:function(Qe){if(pe&&(Qe=Hd[Qe]),ke!==Qe){switch(Qe){case _a:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=Qe}},setLocked:function(Qe){z=Qe},setClear:function(Qe){Ze!==Qe&&(Ze=Qe,pe&&(Qe=1-Qe),i.clearDepth(Qe))},reset:function(){z=!1,Ie=null,ke=null,Ze=null,pe=!1}}}function s(){let z=!1,pe=null,Ie=null,ke=null,Ze=null,Qe=null,gt=null,Le=null,At=null;return{setTest:function(ut){z||(ut?_e(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(ut){pe!==ut&&!z&&(i.stencilMask(ut),pe=ut)},setFunc:function(ut,Ke,D){(Ie!==ut||ke!==Ke||Ze!==D)&&(i.stencilFunc(ut,Ke,D),Ie=ut,ke=Ke,Ze=D)},setOp:function(ut,Ke,D){(Qe!==ut||gt!==Ke||Le!==D)&&(i.stencilOp(ut,Ke,D),Qe=ut,gt=Ke,Le=D)},setLocked:function(ut){z=ut},setClear:function(ut){At!==ut&&(i.clearStencil(ut),At=ut)},reset:function(){z=!1,pe=null,Ie=null,ke=null,Ze=null,Qe=null,gt=null,Le=null,At=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],x=null,g=!1,f=null,E=null,_=null,M=null,S=null,b=null,y=null,v=new Xe(0,0,0),I=0,T=!1,O=null,F=null,N=null,q=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=U>=1):Y.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=U>=2);let J=null,ce={},be=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ee=new $t().fromArray(be),oe=new $t().fromArray(De);function Re(z,pe,Ie,ke){let Ze=new Uint8Array(4),Qe=i.createTexture();i.bindTexture(z,Qe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<Ie;gt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Ze):i.texImage2D(pe+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ze);return Qe}let Ce={};Ce[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(Xs),j(!1),he(sh),_e(i.CULL_FACE),re(Ms);function _e(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Oe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function at(z,pe){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pe&&u[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),u[i.DRAW_FRAMEBUFFER]=pe,u[i.READ_FRAMEBUFFER]=pe,!0):u[z]===pe?!1:(i.bindFramebuffer(z,pe),u[z]=pe,!0)}function et(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function ct(z,pe){let Ie=m,ke=!1;if(z){Ie=p.get(pe),Ie===void 0&&(Ie=[],p.set(pe,Ie));let Ze=z.textures;if(Ie.length!==Ze.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let Qe=0,gt=Ze.length;Qe<gt;Qe++)Ie[Qe]=i.COLOR_ATTACHMENT0+Qe;Ie.length=Ze.length,ke=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ie)}function Be(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let X={[vs]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};X[id]=i.MIN,X[sd]=i.MAX;let $={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function re(z,pe,Ie,ke,Ze,Qe,gt,Le,At,ut){if(z===Ms){g===!0&&(Oe(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),z!==ed){if(z!==f||ut!==T){if((E!==vs||S!==vs)&&(i.blendEquation(i.FUNC_ADD),E=vs,S=vs),ut)switch(z){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bt:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Et("WebGLState: Invalid blending: ",z);break}else switch(z){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",z);break}_=null,M=null,b=null,y=null,v.set(0,0,0),I=0,f=z,T=ut}return}Ze=Ze||pe,Qe=Qe||Ie,gt=gt||ke,(pe!==E||Ze!==S)&&(i.blendEquationSeparate(X[pe],X[Ze]),E=pe,S=Ze),(Ie!==_||ke!==M||Qe!==b||gt!==y)&&(i.blendFuncSeparate($[Ie],$[ke],$[Qe],$[gt]),_=Ie,M=ke,b=Qe,y=gt),(Le.equals(v)===!1||At!==I)&&(i.blendColor(Le.r,Le.g,Le.b,At),v.copy(Le),I=At),f=z,T=!1}function ae(z,pe){z.side===Ut?Oe(i.CULL_FACE):_e(i.CULL_FACE);let Ie=z.side===Dn;pe&&(Ie=!Ie),j(Ie),z.blending===fr&&z.transparent===!1?re(Ms):re(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ke=z.stencilWrite;a.setTest(ke),ke&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){O!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),O=z)}function he(z){z!==Ku?(_e(i.CULL_FACE),z!==F&&(z===sh?i.cullFace(i.BACK):z===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),F=z}function Me(z){z!==N&&(V&&i.lineWidth(z),N=z)}function Ye(z,pe,Ie){z?(_e(i.POLYGON_OFFSET_FILL),(q!==pe||L!==Ie)&&(q=pe,L=Ie,o.getReversed()&&(pe=-pe,Ie=-Ie),i.polygonOffset(pe,Ie))):Oe(i.POLYGON_OFFSET_FILL)}function nt(z){z?_e(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function pt(z){z===void 0&&(z=i.TEXTURE0+k-1),J!==z&&(i.activeTexture(z),J=z)}function P(z,pe,Ie){Ie===void 0&&(J===null?Ie=i.TEXTURE0+k-1:Ie=J);let ke=ce[Ie];ke===void 0&&(ke={type:void 0,texture:void 0},ce[Ie]=ke),(ke.type!==z||ke.texture!==pe)&&(J!==Ie&&(i.activeTexture(Ie),J=Ie),i.bindTexture(z,pe||Ce[z]),ke.type=z,ke.texture=pe)}function le(){let z=ce[J];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(z){Et("WebGLState:",z)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(z){Et("WebGLState:",z)}}function me(){try{i.texSubImage2D(...arguments)}catch(z){Et("WebGLState:",z)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(z){Et("WebGLState:",z)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Et("WebGLState:",z)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Et("WebGLState:",z)}}function H(){try{i.texStorage2D(...arguments)}catch(z){Et("WebGLState:",z)}}function w(){try{i.texStorage3D(...arguments)}catch(z){Et("WebGLState:",z)}}function te(){try{i.texImage2D(...arguments)}catch(z){Et("WebGLState:",z)}}function Pe(){try{i.texImage3D(...arguments)}catch(z){Et("WebGLState:",z)}}function Ee(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function ze(z,pe){d[z]!==pe&&(i.pixelStorei(z,pe),d[z]=pe)}function qe(z){ee.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ee.copy(z))}function ge(z){oe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function xe(z,pe){let Ie=l.get(pe);Ie===void 0&&(Ie=new WeakMap,l.set(pe,Ie));let ke=Ie.get(z);ke===void 0&&(ke=i.getUniformBlockIndex(pe,z.name),i.uniformBlockBinding(pe,ke,ke),Ie.set(z,ke))}function We(z,pe,Ie){let Ze=l.get(pe).get(z);c[Ze]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ze,Ie),c[Ze]=Ie)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ce={},u={},c={},p=new WeakMap,m=[],x=null,g=!1,f=null,E=null,_=null,M=null,S=null,b=null,y=null,v=new Xe(0,0,0),I=0,T=!1,O=null,F=null,N=null,q=null,L=null,ee.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Oe,bindFramebuffer:at,getBoundFramebuffer:et,drawBuffers:ct,useProgram:Be,setBlending:re,setMaterial:ae,setFlipSided:j,setCullFace:he,setLineWidth:Me,setPolygonOffset:Ye,setScissorTest:nt,activeTexture:pt,bindTexture:P,unbindTexture:le,compressedTexImage2D:Se,compressedTexImage3D:Te,texImage2D:te,texImage3D:Pe,pixelStorei:ze,getParameter:Ee,updateUBOMapping:xe,uniformBlockBinding:We,texStorage2D:H,texStorage3D:w,texSubImage2D:me,texSubImage3D:Tt,compressedTexSubImage2D:st,compressedTexSubImage3D:mt,scissor:qe,viewport:ge,reset:rt}}function cE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(H=>m.delete(H)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(H,w){return g?new OffscreenCanvas(H,w):qs("canvas")}function E(H,w,te){let Pe=1,Ee=mt(H);if((Ee.width>te||Ee.height>te)&&(Pe=te/Math.max(Ee.width,Ee.height)),Pe<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ze=Math.floor(Pe*Ee.width),qe=Math.floor(Pe*Ee.height);u===void 0&&(u=f(ze,qe));let ge=w?f(ze,qe):u;return ge.width=ze,ge.height=qe,ge.getContext("2d").drawImage(H,0,0,ze,qe),xt("WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+ze+"x"+qe+")."),ge}else return"data"in H&&xt("WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),H;return H}function _(H){return H.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function M(H){i.generateMipmap(H)}function S(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(H,w,te,Pe,Ee,ze=!1){if(H!==null){if(i[H]!==void 0)return i[H];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let qe;Pe&&(qe=e.get("EXT_texture_norm16"),qe||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=w;if(w===i.RED&&(te===i.FLOAT&&(ge=i.R32F),te===i.HALF_FLOAT&&(ge=i.R16F),te===i.UNSIGNED_BYTE&&(ge=i.R8),te===i.UNSIGNED_SHORT&&qe&&(ge=qe.R16_EXT),te===i.SHORT&&qe&&(ge=qe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ge=i.R8UI),te===i.UNSIGNED_SHORT&&(ge=i.R16UI),te===i.UNSIGNED_INT&&(ge=i.R32UI),te===i.BYTE&&(ge=i.R8I),te===i.SHORT&&(ge=i.R16I),te===i.INT&&(ge=i.R32I)),w===i.RG&&(te===i.FLOAT&&(ge=i.RG32F),te===i.HALF_FLOAT&&(ge=i.RG16F),te===i.UNSIGNED_BYTE&&(ge=i.RG8),te===i.UNSIGNED_SHORT&&qe&&(ge=qe.RG16_EXT),te===i.SHORT&&qe&&(ge=qe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ge=i.RG8UI),te===i.UNSIGNED_SHORT&&(ge=i.RG16UI),te===i.UNSIGNED_INT&&(ge=i.RG32UI),te===i.BYTE&&(ge=i.RG8I),te===i.SHORT&&(ge=i.RG16I),te===i.INT&&(ge=i.RG32I)),w===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),te===i.UNSIGNED_INT&&(ge=i.RGB32UI),te===i.BYTE&&(ge=i.RGB8I),te===i.SHORT&&(ge=i.RGB16I),te===i.INT&&(ge=i.RGB32I)),w===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),te===i.UNSIGNED_INT&&(ge=i.RGBA32UI),te===i.BYTE&&(ge=i.RGBA8I),te===i.SHORT&&(ge=i.RGBA16I),te===i.INT&&(ge=i.RGBA32I)),w===i.RGB&&(te===i.UNSIGNED_SHORT&&qe&&(ge=qe.RGB16_EXT),te===i.SHORT&&qe&&(ge=qe.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),w===i.RGBA){let xe=ze?Vr:Dt.getTransfer(Ee);te===i.FLOAT&&(ge=i.RGBA32F),te===i.HALF_FLOAT&&(ge=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ge=xe===Vt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&qe&&(ge=qe.RGBA16_EXT),te===i.SHORT&&qe&&(ge=qe.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function y(H,w){let te;return H?w===null||w===ai||w===_s?te=i.DEPTH24_STENCIL8:w===Nn?te=i.DEPTH32F_STENCIL8:w===pr&&(te=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ai||w===_s?te=i.DEPTH_COMPONENT24:w===Nn?te=i.DEPTH_COMPONENT32F:w===pr&&(te=i.DEPTH_COMPONENT16),te}function v(H,w){return _(H)===!0||H.isFramebufferTexture&&H.minFilter!==on&&H.minFilter!==Hn?Math.log2(Math.max(w.width,w.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?w.mipmaps.length:1}function I(H){let w=new WeakRef(H);n.get(H).__ref=w,m.add(w),x.register(H,w,w)}function T(H){let w=n.get(H).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function O(H){N(H.target)}function F(H){q(H.target)}function N(H){H.removeEventListener("dispose",O),T(H),k(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&d.delete(H)}function q(H){H.removeEventListener("dispose",F),T(H),U(H)}function L(){for(let H of m){let w=H.deref();w!==void 0&&(w.isRenderTarget===!0?q(w):N(w))}m.clear(),d.clear()}function k(H){let w=n.get(H);if(w.__webglInit===void 0)return;let te=H.source,Pe=p.get(te);if(Pe){let Ee=Pe[w.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&V(H),Object.keys(Pe).length===0&&p.delete(te)}n.remove(H)}function V(H){let w=n.get(H);i.deleteTexture(w.__webglTexture);let te=H.source,Pe=p.get(te);delete Pe[w.__cacheKey],o.memory.textures--}function U(H){let w=n.get(H);w.__depthDisposeCallback&&w.__depthDisposeCallback();let te=H.depthTexture;if(te&&te.renderTarget===H&&N(te),H.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(w.__webglFramebuffer[Ee]))for(let ze=0;ze<w.__webglFramebuffer[Ee].length;ze++)i.deleteFramebuffer(w.__webglFramebuffer[Ee][ze]);else i.deleteFramebuffer(w.__webglFramebuffer[Ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let Ee=0;Ee<w.__webglFramebuffer.length;Ee++)i.deleteFramebuffer(w.__webglFramebuffer[Ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Ee=0;Ee<w.__webglColorRenderbuffer.length;Ee++)w.__webglColorRenderbuffer[Ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Pe=H.textures;for(let Ee=0,ze=Pe.length;Ee<ze;Ee++){let qe=n.get(Pe[Ee]);qe.__webglTexture&&(i.deleteTexture(qe.__webglTexture),o.memory.textures--),n.remove(Pe[Ee])}n.remove(H)}let Y=0;function J(){Y=0}function ce(){return Y}function be(H){Y=H}function De(){let H=Y;return H>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,H}function ee(H){let w=[];return w.push(H.wrapS),w.push(H.wrapT),w.push(H.wrapR||0),w.push(H.magFilter),w.push(H.minFilter),w.push(H.anisotropy),w.push(H.internalFormat),w.push(H.format),w.push(H.type),w.push(H.generateMipmaps),w.push(H.mipmapsAutoUpdate),w.push(H.premultiplyAlpha),w.push(H.flipY),w.push(H.unpackAlignment),w.push(H.colorSpace),w.join()}function oe(H,w){let te=n.get(H);if(H.isVideoTexture&&Tt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&te.__version!==H.version){let Pe=H.image;if(Pe===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(te,H,w);return}}else H.isExternalTexture&&(te.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+w)}function Re(H,w){let te=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&te.__version!==H.version){re(te,H,w);return}else H.isExternalTexture&&(te.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+w)}function Ce(H,w){let te=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&te.__version!==H.version){re(te,H,w);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+w)}function _e(H,w){let te=n.get(H);if(H.version>0&&te.__version!==H.version){ae(te,H,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+w)}let Oe={[Wn]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},at={[on]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[xh]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Md]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},et={[Sd]:i.NEVER,[wh]:i.ALWAYS,[Td]:i.LESS,[Sh]:i.LEQUAL,[wd]:i.EQUAL,[Th]:i.GEQUAL,[Rd]:i.GREATER,[Ad]:i.NOTEQUAL};function ct(H,w){let te=w.magFilter,Pe=w.minFilter;if(w.type===Nn&&w.format!==xi&&w.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((te!==on||Pe!==on&&Pe!==rl)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=on,Pe=Pe!==on&&Pe!==Hn&&w.mipmaps.length>0?rl:on),i.texParameteri(H,i.TEXTURE_WRAP_S,Oe[w.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,Oe[w.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,Oe[w.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,at[te]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,at[Pe]),w.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==xh&&w.minFilter!==bs||w.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,Ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Be(H,w){let te=!1;H.__webglInit===void 0&&(H.__webglInit=!0,w.addEventListener("dispose",O),I(w));let Pe=w.source,Ee=p.get(Pe);Ee===void 0&&(Ee={},p.set(Pe,Ee));let ze=ee(w);if(ze!==H.__cacheKey){Ee[ze]===void 0&&(Ee[ze]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),Ee[ze].usedTimes++;let qe=Ee[H.__cacheKey];qe!==void 0&&(Ee[H.__cacheKey].usedTimes--,qe.usedTimes===0&&V(w)),H.__cacheKey=ze,H.__webglTexture=Ee[ze].texture}return te}function X(H,w,te){return Math.floor(Math.floor(H/te)/w)}function $(H,w,te,Pe){let ze=H.updateRanges;if(ze.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,te,Pe,w.data);else{ze.sort((rt,z)=>rt.start-z.start);let qe=0;for(let rt=1;rt<ze.length;rt++){let z=ze[qe],pe=ze[rt],Ie=z.start+z.count,ke=X(pe.start,w.width,4),Ze=X(z.start,w.width,4);pe.start<=Ie+1&&ke===Ze&&X(pe.start+pe.count-1,w.width,4)===ke?z.count=Math.max(z.count,pe.start+pe.count-z.start):(++qe,ze[qe]=pe)}ze.length=qe+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),We=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let rt=0,z=ze.length;rt<z;rt++){let pe=ze[rt],Ie=Math.floor(pe.start/4),ke=Math.ceil(pe.count/4),Ze=Ie%w.width,Qe=Math.floor(Ie/w.width),gt=ke,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,Ze,Qe,gt,Le,te,Pe,w.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,We)}}function re(H,w,te){let Pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Pe=i.TEXTURE_3D);let Ee=Be(H,w),ze=w.source;t.bindTexture(Pe,H.__webglTexture,i.TEXTURE0+te);let qe=n.get(ze);if(ze.version!==qe.__version||Ee===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Le=Dt.getPrimaries(Dt.workingColorSpace),At=w.colorSpace===Wi?null:Dt.getPrimaries(w.colorSpace),ut=w.colorSpace===Wi||Le===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let xe=E(w.image,!1,s.maxTextureSize);xe=st(w,xe);let We=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),z=b(w.internalFormat,We,rt,w.normalized,w.colorSpace,w.isVideoTexture);ct(Pe,w);let pe,Ie=w.mipmaps,ke=w.isVideoTexture!==!0,Ze=qe.__version===void 0||Ee===!0,Qe=ze.dataReady,gt=v(w,xe);if(w.isDepthTexture)z=y(w.format===Ti,w.type),Ze&&(ke?t.texStorage2D(i.TEXTURE_2D,1,z,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,z,xe.width,xe.height,0,We,rt,null));else if(w.isDataTexture)if(Ie.length>0){ke&&Ze&&t.texStorage2D(i.TEXTURE_2D,gt,z,Ie[0].width,Ie[0].height);for(let Le=0,At=Ie.length;Le<At;Le++)pe=Ie[Le],ke?Qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,pe.width,pe.height,We,rt,pe.data):t.texImage2D(i.TEXTURE_2D,Le,z,pe.width,pe.height,0,We,rt,pe.data);w.generateMipmaps=!1}else ke?(Ze&&t.texStorage2D(i.TEXTURE_2D,gt,z,xe.width,xe.height),Qe&&$(w,xe,We,rt)):t.texImage2D(i.TEXTURE_2D,0,z,xe.width,xe.height,0,We,rt,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ke&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,z,Ie[0].width,Ie[0].height,xe.depth);for(let Le=0,At=Ie.length;Le<At;Le++)if(pe=Ie[Le],w.format!==ci)if(We!==null)if(ke){if(Qe)if(w.layerUpdates.size>0){let ut=Dh(pe.width,pe.height,w.format,w.type);for(let Ke of w.layerUpdates){let D=pe.data.subarray(Ke*ut/pe.data.BYTES_PER_ELEMENT,(Ke+1)*ut/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Ke,pe.width,pe.height,1,We,D)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,pe.width,pe.height,xe.depth,We,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,z,pe.width,pe.height,xe.depth,0,pe.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,pe.width,pe.height,xe.depth,We,rt,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,z,pe.width,pe.height,xe.depth,0,We,rt,pe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ke&&Ze&&t.texStorage2D(i.TEXTURE_2D,gt,z,Ie[0].width,Ie[0].height);for(let Le=0,At=Ie.length;Le<At;Le++)pe=Ie[Le],w.format!==ci?We!==null?ke?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,pe.width,pe.height,We,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,z,pe.width,pe.height,0,pe.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,pe.width,pe.height,We,rt,pe.data):t.texImage2D(i.TEXTURE_2D,Le,z,pe.width,pe.height,0,We,rt,pe.data)}else if(w.isDataArrayTexture)if(ke){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,z,xe.width,xe.height,xe.depth),Qe)if(w.layerUpdates.size>0){let Le=Dh(xe.width,xe.height,w.format,w.type);for(let At of w.layerUpdates){let ut=xe.data.subarray(At*Le/xe.data.BYTES_PER_ELEMENT,(At+1)*Le/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,xe.width,xe.height,1,We,rt,ut)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,We,rt,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,xe.width,xe.height,xe.depth,0,We,rt,xe.data);else if(w.isData3DTexture)ke?(Ze&&t.texStorage3D(i.TEXTURE_3D,gt,z,xe.width,xe.height,xe.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,We,rt,xe.data)):t.texImage3D(i.TEXTURE_3D,0,z,xe.width,xe.height,xe.depth,0,We,rt,xe.data);else if(w.isFramebufferTexture){if(Ze)if(ke)t.texStorage2D(i.TEXTURE_2D,gt,z,xe.width,xe.height);else{let Le=xe.width,At=xe.height;for(let ut=0;ut<gt;ut++)t.texImage2D(i.TEXTURE_2D,ut,z,Le,At,0,We,rt,null),Le>>=1,At>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==Le){Le.appendChild(xe),d.add(w),Le.onpaint=D=>{let C=D.changedElements;for(let de of d)C.includes(de.image)&&(de.needsUpdate=!0)},Le.requestPaint();return}let At;try{At=Le.getElementImageDefaultSize(xe)}catch(D){if(D.name!=="InvalidStateError")throw D;Le.requestPaint();return}let ut=Math.ceil(At.width),Ke=Math.ceil(At.height);if(ut===0||Ke===0)return;(Ze||H.__width!==ut||H.__height!==Ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ut,Ke,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=ut,H.__height=Ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:ut,height:Ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(ke&&Ze){let Le=mt(Ie[0]);t.texStorage2D(i.TEXTURE_2D,gt,z,Le.width,Le.height)}for(let Le=0,At=Ie.length;Le<At;Le++)pe=Ie[Le],ke?Qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,We,rt,pe):t.texImage2D(i.TEXTURE_2D,Le,z,We,rt,pe);w.generateMipmaps=!1}else if(ke){if(Ze){let Le=mt(xe);t.texStorage2D(i.TEXTURE_2D,gt,z,Le.width,Le.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,We,rt,xe)}else t.texImage2D(i.TEXTURE_2D,0,z,We,rt,xe);_(w)&&w.mipmapsAutoUpdate===!0&&M(Pe),qe.__version=ze.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function ae(H,w,te){if(w.image.length!==6)return;let Pe=Be(H,w),Ee=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+te);let ze=n.get(Ee);if(Ee.version!==ze.__version||Pe===!0){t.activeTexture(i.TEXTURE0+te);let qe=Dt.getPrimaries(Dt.workingColorSpace),ge=w.colorSpace===Wi?null:Dt.getPrimaries(w.colorSpace),xe=w.colorSpace===Wi||qe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let We=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Ke=0;Ke<6;Ke++)!We&&!rt?z[Ke]=E(w.image[Ke],!0,s.maxCubemapSize):z[Ke]=rt?w.image[Ke].image:w.image[Ke],z[Ke]=st(w,z[Ke]);let pe=z[0],Ie=r.convert(w.format,w.colorSpace),ke=r.convert(w.type),Ze=b(w.internalFormat,Ie,ke,w.normalized,w.colorSpace),Qe=w.isVideoTexture!==!0,gt=ze.__version===void 0||Pe===!0,Le=Ee.dataReady,At=v(w,pe);ct(i.TEXTURE_CUBE_MAP,w);let ut;if(w.isDepthTexture){if(Ze=y(w.format===Ti,w.type),gt)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ze,pe.width,pe.height);else for(let Ke=0;Ke<6;Ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Ze,pe.width,pe.height,0,Ie,ke,null)}else if(We){Qe&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ze,pe.width,pe.height);for(let Ke=0;Ke<6;Ke++){ut=z[Ke].mipmaps;for(let D=0;D<ut.length;D++){let C=ut[D];w.format!==ci?Ie!==null?Qe?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D,0,0,C.width,C.height,Ie,C.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D,Ze,C.width,C.height,0,C.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D,0,0,C.width,C.height,Ie,ke,C.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D,Ze,C.width,C.height,0,Ie,ke,C.data)}}}else{if(ut=w.mipmaps,Qe&&gt){ut.length>0&&At++;let Ke=mt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ze,Ke.width,Ke.height)}for(let Ke=0;Ke<6;Ke++)if(rt){Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,z[Ke].width,z[Ke].height,Ie,ke,z[Ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Ze,z[Ke].width,z[Ke].height,0,Ie,ke,z[Ke].data);for(let D=0;D<ut.length;D++){let de=ut[D].image[Ke].image;Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D+1,0,0,de.width,de.height,Ie,ke,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D+1,Ze,de.width,de.height,0,Ie,ke,de.data)}}else{Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Ie,ke,z[Ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Ze,Ie,ke,z[Ke]);for(let D=0;D<ut.length;D++){let C=ut[D];Qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D+1,0,0,Ie,ke,C.image[Ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,D+1,Ze,Ie,ke,C.image[Ke])}}}_(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ze.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function j(H,w,te,Pe,Ee,ze){let qe=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),xe=b(te.internalFormat,qe,ge,te.normalized,te.colorSpace),We=n.get(w),rt=n.get(te);if(rt.__renderTarget=w,!We.__hasExternalTextures){let z=Math.max(1,w.width>>ze),pe=Math.max(1,w.height>>ze);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,ze,xe,z,pe,w.depth,0,qe,ge,null):t.texImage2D(Ee,ze,xe,z,pe,0,qe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,Ee,rt.__webglTexture,0,Te(w)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pe,Ee,rt.__webglTexture,ze),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(H,w,te){if(i.bindRenderbuffer(i.RENDERBUFFER,H),w.depthBuffer){let Pe=w.depthTexture,Ee=Pe&&Pe.isDepthTexture?Pe.type:null,ze=y(w.stencilBuffer,Ee),qe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),ze,w.width,w.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),ze,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ze,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,H)}else{let Pe=w.textures;for(let Ee=0;Ee<Pe.length;Ee++){let ze=Pe[Ee],qe=r.convert(ze.format,ze.colorSpace),ge=r.convert(ze.type),xe=b(ze.internalFormat,qe,ge,ze.normalized,ze.colorSpace);me(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),xe,w.width,w.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(H,w,te){let Pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ee=n.get(w.depthTexture);Ee.__renderTarget=w;let ze=Pe?w.depthTexture.image[0]:w.depthTexture.image;(!Ee.__webglTexture||ze.width!==w.width||ze.height!==w.height)&&(ze.width=w.width,ze.height=w.height,w.depthTexture.needsUpdate=!0),Pe?_e(w.depthTexture,0):oe(w.depthTexture,0);let qe=Ee.__webglTexture,ge=Te(w),xe=Pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,We=w.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===xi)me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,We,xe,qe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,We,xe,qe,0);else if(w.depthTexture.format===Ti)me(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,We,xe,qe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,We,xe,qe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(H){let w=n.get(H),te=H.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==H.depthTexture){let Pe=H.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Pe){let Ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Pe.removeEventListener("dispose",Ee)};Pe.addEventListener("dispose",Ee),w.__depthDisposeCallback=Ee}w.__boundDepthTexture=Pe}if(H.depthTexture&&!w.__autoAllocateDepthBuffer)if(te)for(let Pe=0;Pe<6;Pe++)Me(w.__webglFramebuffer[Pe],H,Pe);else H.texture.mipmaps.length>0?Me(w.__webglFramebuffer[0],H,0):Me(w.__webglFramebuffer,H,0);else if(te){w.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Pe]),w.__webglDepthbuffer[Pe]===void 0)w.__webglDepthbuffer[Pe]=i.createRenderbuffer(),he(w.__webglDepthbuffer[Pe],H,!1);else{let Ee=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=w.__webglDepthbuffer[Pe];i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,ze)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),he(w.__webglDepthbuffer,H,!1);else{let Ee=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,ze)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(H,w,te){let Pe=n.get(H);w!==void 0&&j(Pe.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ye(H)}function pt(H){let w=H.texture,te=n.get(H),Pe=n.get(w);H.addEventListener("dispose",F),I(H);let Ee=H.textures,ze=H.isWebGLCubeRenderTarget===!0,qe=Ee.length>1;if(qe||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture()),Pe.__version=w.version,o.memory.textures++),ze){te.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps.length>0){te.__webglFramebuffer[ge]=[];for(let xe=0;xe<w.mipmaps.length;xe++)te.__webglFramebuffer[ge][xe]=i.createFramebuffer()}else te.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps.length>0){te.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)te.__webglFramebuffer[ge]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(qe)for(let ge=0,xe=Ee.length;ge<xe;ge++){let We=n.get(Ee[ge]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&me(H)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ge=0;ge<Ee.length;ge++){let xe=Ee[ge];te.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[ge]);let We=r.convert(xe.format,xe.colorSpace),rt=r.convert(xe.type),z=b(xe.internalFormat,We,rt,xe.normalized,xe.colorSpace,H.isXRRenderTarget===!0),pe=Te(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,z,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,te.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),he(te.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ze){t.bindTexture(i.TEXTURE_CUBE_MAP,Pe.__webglTexture),ct(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)j(te.__webglFramebuffer[ge][xe],H,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,xe);else j(te.__webglFramebuffer[ge],H,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);_(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(qe){for(let ge=0,xe=Ee.length;ge<xe;ge++){let We=Ee[ge],rt=n.get(We),z=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(z=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,rt.__webglTexture),ct(z,We),j(te.__webglFramebuffer,H,We,i.COLOR_ATTACHMENT0+ge,z,0),_(We)&&M(z)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ge=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Pe.__webglTexture),ct(ge,w),w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)j(te.__webglFramebuffer[xe],H,w,i.COLOR_ATTACHMENT0,ge,xe);else j(te.__webglFramebuffer,H,w,i.COLOR_ATTACHMENT0,ge,0);_(w)?M(ge):w.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&Ye(H)}function P(H){let w=H.textures;for(let te=0,Pe=w.length;te<Pe;te++){let Ee=w[te];if(_(Ee)&&Ee.mipmapsAutoUpdate===!0){let ze=S(H),qe=n.get(Ee).__webglTexture;t.bindTexture(ze,qe),M(ze),t.unbindTexture()}}}let le=[];function Se(H){if(H.samples>0){if(me(H)===!1){let w=H.textures,te=H.width,Pe=H.height,Ee=i.COLOR_BUFFER_BIT,ze=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=n.get(H),ge=w.length>1;if(ge)for(let We=0;We<w.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let We=0;We<w.length;We++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qe.__webglColorRenderbuffer[We]);let rt=n.get(w[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,te,Pe,0,0,te,Pe,Ee,i.NEAREST),c===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+We),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&le.push(ze),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let We=0;We<w.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,qe.__webglColorRenderbuffer[We]);let rt=n.get(w[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let w=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Te(H){return Math.min(s.maxSamples,H.samples)}function me(H){let w=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Tt(H){let w=o.render.frame;h.get(H)!==w&&(h.set(H,w),H.update())}function st(H,w){let te=H.colorSpace,Pe=H.format,Ee=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||te!==zr&&te!==Wi&&(Dt.getTransfer(te)===Vt?(Pe!==ci||Ee!==Gn)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",te)),w}function mt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=J,this.getTextureUnits=ce,this.setTextureUnits=be,this.setTexture2D=oe,this.setTexture2DArray=Re,this.setTexture3D=Ce,this.setTextureCube=_e,this.rebindTextures=nt,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=j,this.useMultisampledRTT=me,this.dispose=L}function hE(i,e){function t(n,s=Wi){let r,o=Dt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===_h)return i.RGB;if(n===ci)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===as)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===vo||n===bo||n===_o||n===So)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===yl||n===El||n===Ml||n===vl||n===To||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===yl)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===Sl||n===Tl||n===wl||n===Rl||n===Al||n===Cl||n===Pl||n===Il||n===Ll||n===Hl||n===Dl||n===Nl||n===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ul||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===kl||n===wo||n===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dE=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:uE,fragmentShader:dE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Wh,f={},E=t.getContextAttributes(),_=null,M=null,S=[],b=[],y=new He,v=null,I=null,T=new Cn;T.viewport=new $t;let O=new Cn;O.viewport=new $t;let F=[T,O],N=new sl,q=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=S[ee];return oe===void 0&&(oe=new Js,S[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=S[ee];return oe===void 0&&(oe=new Js,S[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=S[ee];return oe===void 0&&(oe=new Js,S[ee]=oe),oe.getHandSpace()};function k(ee){let oe=b.indexOf(ee.inputSource);if(oe===-1)return;let Re=S[oe];Re!==void 0&&(Re.update(ee.inputSource,ee.frame,l||o),Re.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",U);for(let ee=0;ee<S.length;ee++){let oe=b[ee];oe!==null&&(b[ee]=null,S[ee].disconnect(oe))}q=null,L=null,g.reset();for(let ee in f)delete f[ee];if(e.setRenderTarget(_),p=null,u=null,d=null,s=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",U),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ce=null,_e=null;E.depth&&(_e=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=E.stencil?Ti:xi,Ce=E.stencil?_s:ai);let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Xn(u.textureWidth,u.textureHeight,{format:ci,type:Gn,depthTexture:new ki(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Xn(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(ee){for(let oe=0;oe<ee.removed.length;oe++){let Re=ee.removed[oe],Ce=b.indexOf(Re);Ce>=0&&(b[Ce]=null,S[Ce].disconnect(Re))}for(let oe=0;oe<ee.added.length;oe++){let Re=ee.added[oe],Ce=b.indexOf(Re);if(Ce===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=b.length){b.push(Re),Ce=Oe;break}else if(b[Oe]===null){b[Oe]=Re,Ce=Oe;break}if(Ce===-1)break}let _e=S[Ce];_e&&_e.connect(Re)}}function Y(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let oe=ee.near,Re=ee.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),N.near=O.near=T.near=oe,N.far=O.far=T.far=Re,(q!==N.near||L!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),q=N.near,L=N.far),N.layers.mask=ee.layers.mask|6,T.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let Ce=ee.parent,_e=N.cameras;Y(N,Ce);for(let Oe=0;Oe<_e.length;Oe++)Y(_e[Oe],Ce);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),J(ee,N,Ce)};function J(ee,oe,Re){Re===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(Re.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=La*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ee){c=ee,u!==null&&(u.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(ee){return f[ee]};let ce=null;function be(ee,oe){if(h=oe.getViewerPose(l||o),m=oe,h!==null){let Re=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ce=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let et=0;et<Re.length;et++){let ct=Re[et],Be=null;if(p!==null)Be=p.getViewport(ct);else{let $=d.getViewSubImage(u,ct);Be=$.viewport,et===0&&(e.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(M))}let X=F[et];X===void 0&&(X=new Cn,X.layers.enable(et),X.viewport=new $t,F[et]=X),X.matrix.fromArray(ct.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ct.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Be.x,Be.y,Be.width,Be.height),et===0&&(N.matrix.copy(X.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(X)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let et=d.getDepthInformation(Re[0]);et&&et.isValid&&et.texture&&g.init(et,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let et=0;et<Re.length;et++){let ct=Re[et].camera;if(ct){let Be=f[ct];Be||(Be=new Qr,f[ct]=Be);let X=d.getCameraImage(ct);Be.sourceTexture=X}}}}for(let Re=0;Re<S.length;Re++){let Ce=b[Re],_e=S[Re];Ce!==null&&_e!==void 0&&_e.update(Ce,oe,l||o)}ce&&ce(ee,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let De=new hf;De.setAnimationLoop(be),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}},fE=new Nt,Mf=new St;Mf.set(-1,0,0,0,1,0,0,0,1);function pE(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Ih(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,_,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,E,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Dn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Dn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=e.get(f),_=E.envMap,M=E.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(fE.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mf),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,E,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let E=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mE(i,e,t,n){let s={},r={};function o(E,_){let M=_.program;n.uniformBlockBinding(E,M,s[E.id])}function a(E,_){let M=s[E.id];M===void 0&&(m(E),M=c(E),s[E.id]=M,E.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(E,S);let b=e.render.frame;r[E.id]!==b&&(l(E),r[E.id]=b)}function c(E){let _=i.createBuffer(),M=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(E){let _=s[E.id],M=E.uniforms,S=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let v=M[b];if(Array.isArray(v))for(let I=0,T=v.length;I<T;I++)h(v[I],b,I,S);else h(v,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,_,M,S){if(u(E,_,M,S)===!0){let b=E.__offset,y=E.value;if(Array.isArray(y)){let v=0;for(let I=0;I<y.length;I++){let T=y[I],O=x(T,!0);d(T,E.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function d(E,_,M){typeof E=="number"||typeof E=="boolean"?_[M]=E:E.isMatrix3?(_[M]=E.elements[0],_[M+1]=E.elements[1],_[M+2]=E.elements[2],_[M+3]=0,_[M+4]=E.elements[3],_[M+5]=E.elements[4],_[M+6]=E.elements[5],_[M+7]=0,_[M+8]=E.elements[6],_[M+9]=E.elements[7],_[M+10]=E.elements[8],_[M+11]=0):ArrayBuffer.isView(E)?_.set(E.subarray(0,_.length-M),M):E.toArray(_,M)}function u(E,_,M,S){let b=E.value,y=_+"_"+M;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let v=S[y],I=!1;for(let T=0;T<b.length;T++)p(b[T],v,T)===!0&&(I=!0);return I}return p(b,S,y)}function p(E,_,M){if(_[M]===void 0)return typeof E=="number"||typeof E=="boolean"?_[M]=E:ArrayBuffer.isView(E)?_[M]=E.slice():_[M]=E.clone(),!0;{let S=_[M];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return _[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function m(E){let _=E.uniforms,M=0,S=16;for(let y=0,v=_.length;y<v;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,O=I.length;T<O;T++){let F=I[T],N=Array.isArray(F.value)?F.value:[F.value],q=Array.isArray(_[y])||Array.isArray(F.value),L=M;for(let V=0,U=N.length;V<U;V++){let Y=N[V],J=x(Y,q),ce=M%S,be=ce%J.boundary,De=ce+be;M+=be,De!==0&&S-De<J.storage&&(M+=S-De),V===0&&(L=M),M+=J.storage}let k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((M-L)/Float32Array.BYTES_PER_ELEMENT),F.__offset=L}}let b=M%S;return b>0&&(M+=S-b),E.__size=M,E.__cache={},this}function x(E,_){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",E),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(E){let _=E.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:f}}var gE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function xE(){return wi===null&&(wi=new Zr(gE,16,16,as,li),wi.name="DFG_LUT",wi.minFilter=Hn,wi.magFilter=Hn,wi.wrapS=Vn,wi.wrapT=Vn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Jl=class{constructor(e={}){let{canvas:t=Pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,g=new Set([dl,ul,hl]),f=new Set([Gn,ai,pr,_s,al,ll]),E=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,y=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,O=!1,F=null,N=null,q=null,L=null;this._outputColorSpace=pn;let k=0,V=0,U=null,Y=-1,J=null,ce=new $t,be=new $t,De=null,ee=new Xe(0),oe=0,Re=t.width,Ce=t.height,_e=1,Oe=null,at=null,et=new $t(0,0,Re,Ce),ct=new $t(0,0,Re,Ce),Be=!1,X=new Qi,$=new Ba,re=!1,ae=!1,j=new Nt,he=new G,Me=new $t,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function pt(){return U===null?_e:1}let P=n;function le(R,Z){return t.getContext(R,Z)}let Se,Te,me,Tt,st,mt,H,w,te,Pe,Ee,ze,qe,ge,xe,We,rt,z,pe,Ie,ke,Ze,Qe;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),P===null){let Z="webgl2";if(P=le(Z,R),P===null)throw le(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(R){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Et("WebGLRenderer: "+R.message),R}function gt(){Se=new Ax(P),Se.init(),ke=new hE(P,Se),Te=new xx(P,Se,e,ke),me=new lE(P,Se),Te.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),N=P.createFramebuffer(),q=P.createFramebuffer(),L=P.createFramebuffer(),Tt=new Ix(P),st=new Zy,mt=new cE(P,Se,me,st,Te,ke,Tt),H=new Rx(T),w=new P0(P),Ze=new mx(P,w),te=new Cx(P,w,Tt,Ze),Pe=new Hx(P,te,w,Ze,Tt),z=new Lx(P,Te,mt),xe=new yx(st),Ee=new qy(T,H,Se,Te,Ze,xe),ze=new pE(T,st),qe=new Jy,ge=new nE(Se),rt=new px(T,H,me,Pe,m,c),We=new aE(T,Pe,Te),Qe=new mE(P,Tt,Te,me),pe=new gx(P,Se,Tt),Ie=new Px(P,Se,Tt),Tt.programs=Ee.programs,T.capabilities=Te,T.extensions=Se,T.properties=st,T.renderLists=qe,T.shadowMap=We,T.state=me,T.info=Tt}x!==Gn&&(I=new Nx(x,t.width,t.height,a,s,r));let Le=new Xh(T,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R===void 0||R===_e||(_e=R,this.setSize(Re,Ce,!1))},this.getSize=function(R){return R.set(Re,Ce)},this.setSize=function(R,Z,se=!0){if(Le.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=R,Ce=Z,t.width=Math.floor(R*_e),t.height=Math.floor(Z*_e),se===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(Re*_e,Ce*_e).floor()},this.setDrawingBufferSize=function(R,Z,se){Re=R,Ce=Z,_e=se,t.width=Math.floor(R*se),t.height=Math.floor(Z*se),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,Z)},this.setEffects=function(R){if(x===Gn){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Z=0;Z<R.length;Z++)if(R[Z].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,Z,se,K){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,Z,se,K),me.viewport(ce.copy(et).multiplyScalar(pt()).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,Z,se,K){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,Z,se,K),me.scissor(be.copy(ct).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(R){me.setScissorTest(Be=R)},this.setOpaqueSort=function(R){Oe=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,se=!0){let K=0;if(R){let Q=!1;if(U!==null){let Fe=U.texture.format;Q=g.has(Fe)}if(Q){let Fe=U.texture.type,it=f.has(Fe),Ge=rt.getClearColor(),je=rt.getClearAlpha(),ft=Ge.r,yt=Ge.g,Ht=Ge.b;it?(E[0]=ft,E[1]=yt,E[2]=Ht,E[3]=je,P.clearBufferuiv(P.COLOR,0,E)):(_[0]=ft,_[1]=yt,_[2]=Ht,_[3]=je,P.clearBufferiv(P.COLOR,0,_))}else K|=P.COLOR_BUFFER_BIT}Z&&(K|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),I!==null&&I.dispose(),rt.dispose(),qe.dispose(),ge.dispose(),mt.dispose(),st.dispose(),H.dispose(),Pe.dispose(),te.dispose(),Ze.dispose(),Qe.dispose(),Ee.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",fe),Le.removeEventListener("sessionend",zt),Qt.stop()};function At(R){R.preventDefault(),Ah("WebGLRenderer: Context Lost."),O=!0}function ut(){Ah("WebGLRenderer: Context Restored."),O=!1;let R=Tt.autoReset,Z=We.enabled,se=We.autoUpdate,K=We.needsUpdate,Q=We.type;gt(),Tt.autoReset=R,We.enabled=Z,We.autoUpdate=se,We.needsUpdate=K,We.type=Q}function Ke(R){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function D(R){let Z=R.target;Z.removeEventListener("dispose",D),C(Z)}function C(R){de(R),st.remove(R)}function de(R){let Z=st.get(R).programs;Z!==void 0&&(Z.forEach(function(se){Ee.releaseProgram(se)}),(R.isShaderMaterial||R.isNodeMaterial)&&Ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,se,K,Q,Fe){Z===null&&(Z=Ye);let it=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ge=Kt(R,Z,se,K,Q);me.setMaterial(K,it);let je=se.index,ft=1;if(K.wireframe===!0){if(je=te.getWireframeAttribute(se),je===void 0)return;ft=2}let yt=se.drawRange,Ht=se.attributes.position,ot=yt.start*ft,Pt=(yt.start+yt.count)*ft;Fe!==null&&(ot=Math.max(ot,Fe.start*ft),Pt=Math.min(Pt,(Fe.start+Fe.count)*ft)),je!==null?(ot=Math.max(ot,0),Pt=Math.min(Pt,je.count)):Ht!=null&&(ot=Math.max(ot,0),Pt=Math.min(Pt,Ht.count));let Wt=Pt-ot;if(Wt<0||Wt===1/0)return;Ze.setup(Q,K,Ge,se,je);let Ot,Gt=pe;if(je!==null&&(Ot=w.get(je),Gt=Ie,Gt.setIndex(Ot)),Q.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*pt()),Gt.setMode(P.LINES)):Gt.setMode(P.TRIANGLES);else if(Q.isLine){let _n=K.linewidth;_n===void 0&&(_n=1),me.setLineWidth(_n*pt()),Q.isLineSegments?Gt.setMode(P.LINES):Q.isLineLoop?Gt.setMode(P.LINE_LOOP):Gt.setMode(P.LINE_STRIP)}else Q.isPoints?Gt.setMode(P.POINTS):Q.isSprite&&Gt.setMode(P.TRIANGLES);if(Q.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let _n=Q._multiDrawStarts,lt=Q._multiDrawCounts,Ln=Q._multiDrawCount,kt=je?w.get(je).bytesPerElement:1,hs=st.get(K).currentProgram.getUniforms();for(let Tn=0;Tn<Ln;Tn++)hs.setValue(P,"_gl_DrawID",Tn),Gt.render(_n[Tn]/kt,lt[Tn])}else if(Q.isInstancedMesh)Gt.renderInstances(ot,Wt,Q.count);else if(se.isInstancedBufferGeometry){let _n=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,lt=Math.min(se.instanceCount,_n);Gt.renderInstances(ot,Wt,lt)}else Gt.render(ot,Wt)};function Ne(R,Z,se,K){F!==null&&R.isNodeMaterial&&F.setObject(K,R),re===!0&&xe.setState(R,se,!1),R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,ue(R,Z,K),R.side=rs,R.needsUpdate=!0,ue(R,Z,K),R.side=Ut):ue(R,Z,K)}this.compile=function(R,Z,se=null){se===null&&(se=R),F!==null&&F.renderStart(R,Z,se),b=ge.get(se),b.init(Z),v.push(b),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),R!==se&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ae=this.localClippingEnabled,re=xe.init(this.clippingPlanes,ae),re===!0&&xe.setGlobalState(this.clippingPlanes,Z),F!==null&&We.render(b.state.shadowsArray,se,Z);let K=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Fe=Q.material;if(Fe)if(Array.isArray(Fe))for(let it=0;it<Fe.length;it++){let Ge=Fe[it];Ne(Ge,se,Z,Q),K.add(Ge)}else Ne(Fe,se,Z,Q),K.add(Fe)}),b=v.pop(),F!==null&&F.renderEnd(),K},this.compileAsync=function(R,Z,se=null){let K=this.compile(R,Z,se);return new Promise(Q=>{function Fe(){if(K.forEach(function(it){let je=st.get(it).currentProgram;(je===void 0||je.isReady())&&K.delete(it)}),K.size===0){Q(R);return}setTimeout(Fe,10)}Se.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Je=null;function tn(R){Je&&Je(R)}function fe(){Qt.stop()}function zt(){Qt.start()}let Qt=new hf;Qt.setAnimationLoop(tn),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(R){Je=R,Le.setAnimationLoop(R),R===null?Qt.stop():Qt.start()},Le.addEventListener("sessionstart",fe),Le.addEventListener("sessionend",zt),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(R,Z);let se=Le.enabled===!0&&Le.isPresenting===!0,K=I!==null&&(U===null||se)&&I.begin(T,U);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(Z),Z=Le.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,Z,U),b=ge.get(R,v.length),b.init(Z),b.state.textureUnits=mt.getTextureUnits(),v.push(b),j.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?$.setFromArrayCamera(Z):X.setFromProjectionMatrix(j,Kn,Z.reversedDepth),ae=this.localClippingEnabled,re=xe.init(this.clippingPlanes,ae),S=qe.get(R,y.length),S.init(),y.push(S),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let it=T.xr.getDepthSensingMesh();it!==null&&ln(it,Z,-1/0,T.sortObjects)}ln(R,Z,0,T.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(Oe,at),nt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,nt&&rt.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),re===!0&&xe.beginShadows();let Q=b.state.shadowsArray;if(We.render(Q,R,Z),re===!0&&xe.endShadows(),(K&&I.hasRenderPass())===!1){let it=S.opaque,Ge=S.transmissive;if(b.setupLights(),Z.isArrayCamera){let je=Z.cameras;if(Ge.length>0)for(let ft=0,yt=je.length;ft<yt;ft++){let Ht=je[ft];W(it,Ge,R,Ht)}nt&&rt.render(R);for(let ft=0,yt=je.length;ft<yt;ft++){let Ht=je[ft];nn(S,R,Ht,Ht.viewport)}}else Ge.length>0&&W(it,Ge,R,Z),nt&&rt.render(R),nn(S,R,Z)}U!==null&&V===0&&(mt.updateMultisampleRenderTarget(U),mt.updateRenderTargetMipmap(U)),K&&I.end(T),R.isScene===!0&&R.onAfterRender(T,R,Z),Ze.resetDefaultState(),Y=-1,J=null,v.pop(),v.length>0?(b=v[v.length-1],mt.setTextureUnits(b.state.textureUnits),re===!0&&xe.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,F!==null&&F.renderEnd()};function ln(R,Z,se,K){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let it=Z.isArrayCamera?$:X;if(!R.frustumCulled||R.intersectsFrustum(it)){K&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let Ge=Pe.update(R),je=R.material;je.visible&&S.push(R,Ge,je,se,Me.z,null,Z)}}else if(R.isMesh||R.isLine||R.isPoints){let it=Z.isArrayCamera?$:X;if(!R.frustumCulled||R.intersectsFrustum(it)){let Ge=Pe.update(R),je=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Me.copy(Ge.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(je)){let ft=Ge.groups;for(let yt=0,Ht=ft.length;yt<Ht;yt++){let ot=ft[yt],Pt=je[ot.materialIndex];Pt&&Pt.visible&&S.push(R,Ge,Pt,se,Me.z,ot,Z)}}else je.visible&&S.push(R,Ge,je,se,Me.z,null,Z)}}}let Fe=R.children;for(let it=0,Ge=Fe.length;it<Ge;it++)ln(Fe[it],Z,se,K)}function nn(R,Z,se,K){let{opaque:Q,transmissive:Fe,transparent:it}=R;b.setupLightsView(se),re===!0&&xe.setGlobalState(T.clippingPlanes,se),K&&me.viewport(ce.copy(K)),Q.length>0&&B(Q,Z,se),Fe.length>0&&B(Fe,Z,se),it.length>0&&B(it,Z,se),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function W(R,Z,se,K){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let ot=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Xn(1,1,{generateMipmaps:!0,type:ot?li:Gn,minFilter:bs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Fe=b.state.transmissionRenderTarget[K.id],it=K.viewport||ce;Fe.setSize(it.z*T.transmissionResolutionScale,it.w*T.transmissionResolutionScale);let Ge=T.getRenderTarget(),je=T.getActiveCubeFace(),ft=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(ee),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),nt&&rt.render(se);let yt=T.toneMapping;T.toneMapping=Si;let Ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),re===!0&&xe.setGlobalState(T.clippingPlanes,K),B(R,se,K),mt.updateMultisampleRenderTarget(Fe),mt.updateRenderTargetMipmap(Fe),Se.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Pt=0,Wt=Z.length;Pt<Wt;Pt++){let Ot=Z[Pt],{object:Gt,geometry:_n,material:lt,group:Ln}=Ot;if(lt.side===Ut&&Gt.layers.test(K.layers)){let kt=lt.side;lt.side=Dn,lt.needsUpdate=!0,Ae(Gt,se,K,_n,lt,Ln),lt.side=kt,lt.needsUpdate=!0,ot=!0}}ot===!0&&(mt.updateMultisampleRenderTarget(Fe),mt.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Ge,je,ft),T.setClearColor(ee,oe),Ht!==void 0&&(K.viewport=Ht),T.toneMapping=yt}function B(R,Z,se){let K=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Fe=R.length;Q<Fe;Q++){let it=R[Q],{object:Ge,geometry:je,group:ft}=it,yt=it.material;yt.allowOverride===!0&&K!==null&&(yt=K),Ge.layers.test(se.layers)&&Ae(Ge,Z,se,je,yt,ft)}}function Ae(R,Z,se,K,Q,Fe){F!==null&&Q.isNodeMaterial&&F.setObject(R,Q),R.onBeforeRender(T,Z,se,K,Q,Fe),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(T,Z,se,K,R,Fe),Q.transparent===!0&&Q.side===Ut&&Q.forceSinglePass===!1?(Q.side=Dn,Q.needsUpdate=!0,T.renderBufferDirect(se,Z,K,Q,R,Fe),Q.side=rs,Q.needsUpdate=!0,T.renderBufferDirect(se,Z,K,Q,R,Fe),Q.side=Ut):T.renderBufferDirect(se,Z,K,Q,R,Fe),R.onAfterRender(T,Z,se,K,Q,Fe)}function ie(R){let Z=0;for(let se of R)se.texture!==null&&Z++;return Z}function ue(R,Z,se){Z.isScene!==!0&&(Z=Ye);let K=st.get(R),Q=b.state.lights,Fe=b.state.shadowsArray,it=Q.state.version,Ge=Ee.getParameters(R,Q.state,Fe,Z,se,b.state.lightProbeGridArray),je=Ee.getProgramCacheKey(Ge),ft=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Z.environment:null,K.fog=Z.fog;let yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=H.get(R.envMap||K.environment,yt),K.envMapRotation=K.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",D),ft=new Map,K.programs=ft,K.programVariants=new Map);let Ht=ft.get(je);if(Ht!==void 0){if(K.currentProgram===Ht&&K.lightsStateVersion===it)return Zt(R,Ge),Ht}else Ge.uniforms=Ee.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,se,Ge),R.onBeforeCompile(Ge,T),Ht=Ee.acquireProgram(Ge,je),ft.set(je,Ht),K.uniforms=Ge.uniforms;let ot=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ot.clippingPlanes=xe.uniform),Zt(R,Ge),K.needsLights=cn(R),K.lightsStateVersion=it,K.needsLights&&(ot.ambientLightColor.value=Q.state.ambient,ot.sunLights.value=Q.state.sun,ot.sunLightShadows.value=Q.state.sunShadow,ot.directionalLights.value=Q.state.directional,ot.directionalLightShadows.value=Q.state.directionalShadow,ot.spotLights.value=Q.state.spot,ot.spotLightShadows.value=Q.state.spotShadow,ot.rectAreaLights.value=Q.state.rectArea,ot.ltc_1.value=Q.state.rectAreaLTC1,ot.ltc_2.value=Q.state.rectAreaLTC2,ot.pointLights.value=Q.state.point,ot.pointLightShadows.value=Q.state.pointShadow,ot.hemisphereLights.value=Q.state.hemi,ot.sunShadowMatrix.value=Q.state.sunShadowMatrix,ot.sunShadowCascade.value=Q.state.sunShadowCascade,ot.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ot.spotLightMatrix.value=Q.state.spotLightMatrix,ot.spotLightMap.value=Q.state.spotLightMap,ot.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=ie(b.state.lightProbeGridArray),K.currentProgram=Ht,K.uniformsList=null,Ht}function dt(R,Z,se,K,Q){let Fe=st.get(R),it=Fe.currentProgram.id+","+K+","+Q,Ge=Fe.programVariants.get(it);return Ge===void 0?(Ge=ue(R,Z,se),Fe.programVariants.set(it,Ge)):(Fe.currentProgram=Ge,Fe.uniformsList=null,Fe.outputColorSpace=K,Fe.toneMapping=Q),Ge}function sn(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=gr.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Zt(R,Z){let se=st.get(R);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Kt(R,Z,se,K,Q){Z.isScene!==!0&&(Z=Ye),mt.resetTextureUnits();let Fe=Z.fog,it=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?Z.environment:null,Ge=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Dt.workingColorSpace,je=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ft=H.get(K.envMap||it,je),yt=K.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ht=!!se.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ot=!!se.morphAttributes.position,Pt=!!se.morphAttributes.normal,Wt=!!se.morphAttributes.color,Ot=Si;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ot=T.toneMapping);let Gt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,_n=Gt!==void 0?Gt.length:0,lt=st.get(K),Ln=b.state.lights;if(re===!0&&(ae===!0||R!==J)){let jt=R===J&&K.id===Y;xe.setState(K,R,jt)}let kt=!1,hs=!1;K.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==Ln.state.version||Q.isBatchedMesh&&lt.batching===!1||!Q.isBatchedMesh&&lt.batching===!0||Q.isBatchedMesh&&lt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&lt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&lt.instancing===!1||!Q.isInstancedMesh&&lt.instancing===!0||Q.isSkinnedMesh&&lt.skinning===!1||!Q.isSkinnedMesh&&lt.skinning===!0||Q.isInstancedMesh&&lt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&lt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&lt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&lt.instancingMorph===!1&&Q.morphTexture!==null||lt.envMap!==ft||K.fog===!0&&lt.fog!==Fe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==xe.numPlanes||lt.numIntersection!==xe.numIntersection)||lt.vertexAlphas!==yt||lt.vertexTangents!==Ht||lt.morphTargets!==ot||lt.morphNormals!==Pt||lt.morphColors!==Wt||lt.morphTargetsCount!==_n||lt.numLightProbeGrids!==ie(b.state.lightProbeGridArray)?kt=!0:(lt.outputColorSpace!==Ge||lt.toneMapping!==Ot)&&(hs=!0):(kt=!0,lt.__version=K.version);let Tn=lt.currentProgram;(kt===!0||hs===!0)&&(Tn=hs===!0?dt(K,Z,Q,Ge,Ot):ue(K,Z,Q),F&&K.isNodeMaterial&&F.onUpdateProgram(K,Tn,lt));let Bo=!1,Yi=!1,us=!1,Ft=Tn.getUniforms(),vn=lt.uniforms;if(me.useProgram(Tn.program)&&(Bo=!0,Yi=!0,us=!0),K.id!==Y&&(Y=K.id,Yi=!0),Bo||J!==R){me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ft.setValue(P,"projectionMatrix",R.projectionMatrix),Ft.setValue(P,"viewMatrix",R.matrixWorldInverse);let xn=Ft.map.cameraPosition;xn!==void 0&&xn.setValue(P,he.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&Ft.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ft.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,Yi=!0,us=!0)}if(lt.needsLights&&(Ln.state.sunShadowMap.length>0&&Ft.setValue(P,"sunShadowMap",Ln.state.sunShadowMap,mt),Ln.state.directionalShadowMap.length>0&&Ft.setValue(P,"directionalShadowMap",Ln.state.directionalShadowMap,mt),Ln.state.spotShadowMap.length>0&&Ft.setValue(P,"spotShadowMap",Ln.state.spotShadowMap,mt),Ln.state.pointShadowMap.length>0&&Ft.setValue(P,"pointShadowMap",Ln.state.pointShadowMap,mt)),Q.isSkinnedMesh){Ft.setOptional(P,Q,"bindMatrix"),Ft.setOptional(P,Q,"bindMatrixInverse");let jt=Q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Ft.setValue(P,"boneTexture",jt.boneTexture,mt))}Q.isBatchedMesh&&(Ft.setOptional(P,Q,"batchingTexture"),Ft.setValue(P,"batchingTexture",Q._matricesTexture,mt),Ft.setOptional(P,Q,"batchingIdTexture"),Ft.setValue(P,"batchingIdTexture",Q._indirectTexture,mt),Ft.setOptional(P,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ft.setValue(P,"batchingColorTexture",Q._colorsTexture,mt));let ti=se.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&z.update(Q,se,Tn),(Yi||lt.receiveShadow!==Q.receiveShadow)&&(lt.receiveShadow=Q.receiveShadow,Ft.setValue(P,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&Z.environment!==null&&(vn.envMapIntensity.value=Z.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=xE()),Yi){if(Ft.setValue(P,"toneMappingExposure",T.toneMappingExposure),lt.needsLights&&dn(vn,us),Fe&&K.fog===!0&&ze.refreshFogUniforms(vn,Fe),ze.refreshMaterialUniforms(vn,K,_e,Ce,b.state.transmissionRenderTarget[R.id]),lt.needsLights&&lt.numLightProbeGrids>0){let jt=M,xn=0;for(let ui of b.state.lightProbeGridArray)ui.texture!==null&&(jt.textures[xn]=ui.texture,jt.min[xn]=ui.boundingBox.min,jt.max[xn]=ui.boundingBox.max,jt.resolution[xn]=ui.resolution,jt.intensity[xn]=ui.intensity,xn++);for(let ui in jt)jt[ui].length=xn;vn.probesSH.value=jt.textures,vn.probesMin.value=jt.min,vn.probesMax.value=jt.max,vn.probesResolution.value=jt.resolution,vn.probesIntensity.value=jt.intensity}gr.upload(P,sn(lt),vn,mt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(gr.upload(P,sn(lt),vn,mt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ft.setValue(P,"center",Q.center),Ft.setValue(P,"modelViewMatrix",Q.modelViewMatrix),Ft.setValue(P,"normalMatrix",Q.normalMatrix),Ft.setValue(P,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let jt=K.uniformsGroups;for(let xn=0,ui=jt.length;xn<ui;xn++){let iu=jt[xn];Qe.update(iu,Tn),Qe.bind(iu,Tn)}}return Tn}function dn(R,Z){R.ambientLightColor.needsUpdate=Z,R.sunLights.needsUpdate=Z,R.sunLightShadows.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function cn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,Z,se){let K=st.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),st.get(R.texture).__webglTexture=Z,st.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:se,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let se=st.get(R);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,se=0){U=R,k=Z,V=se;let K=null,Q=!1,Fe=!1;if(R){let Ge=st.get(R);if(Ge.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(P.FRAMEBUFFER,Ge.__webglFramebuffer),ce.copy(R.viewport),be.copy(R.scissor),De=R.scissorTest,me.viewport(ce),me.scissor(be),me.setScissorTest(De),Y=-1;return}else if(Ge.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Ge.__hasExternalTextures)mt.rebindTextures(R,st.get(R.texture).__webglTexture,st.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let yt=R.depthTexture;if(Ge.__boundDepthTexture!==yt){if(yt!==null&&st.has(yt)&&(R.width!==yt.image.width||R.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Fe=!0);let ft=st.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ft[Z])?K=ft[Z][se]:K=ft[Z],Q=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?K=st.get(R).__webglMultisampledFramebuffer:Array.isArray(ft)?K=ft[se]:K=ft,ce.copy(R.viewport),be.copy(R.scissor),De=R.scissorTest}else ce.copy(et).multiplyScalar(_e).round(),be.copy(ct).multiplyScalar(_e).round(),De=Be;if(se!==0&&(K=N),me.bindFramebuffer(P.FRAMEBUFFER,K)&&me.drawBuffers(R,K),me.viewport(ce),me.scissor(be),me.setScissorTest(De),Q){let Ge=st.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge.__webglTexture,se)}else if(Fe){let Ge=Z;for(let je=0;je<R.textures.length;je++){let ft=st.get(R.textures[je]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+je,ft.__webglTexture,se,Ge)}}else if(R!==null&&se!==0){let Ge=st.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,se)}Y=-1};function wt(R){let Z=st.get(R);return(Z.__readFormat!==R.format||Z.__readType!==R.type)&&(Z.__readFormat=R.format,Z.__readType=R.type,Z.__formatReadable=Te.textureFormatReadable(R.format),Z.__typeReadable=Te.textureTypeReadable(R.type)),Z}this.readRenderTargetPixels=function(R,Z,se,K,Q,Fe,it,Ge=0){if(!(R&&R.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&it!==void 0&&(je=je[it]),Array.isArray(je)&&(je=je[0]),je){let ft=me.getBoundFramebuffer(P.READ_FRAMEBUFFER);me.bindFramebuffer(P.READ_FRAMEBUFFER,je);try{let yt=R.textures[Ge],Ht=yt.format,ot=yt.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ge);let Pt=wt(yt);if(Pt.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-K&&se>=0&&se<=R.height-Q&&P.readPixels(Z,se,K,Q,ke.convert(Ht),ke.convert(ot),Fe)}finally{me.bindFramebuffer(P.READ_FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(R,Z,se,K,Q,Fe,it,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&it!==void 0&&(je=je[it]),Array.isArray(je)&&(je=je[0]),je)if(Z>=0&&Z<=R.width-K&&se>=0&&se<=R.height-Q){let ft=me.getBoundFramebuffer(P.READ_FRAMEBUFFER);me.bindFramebuffer(P.READ_FRAMEBUFFER,je);let yt=R.textures[Ge],Ht=yt.format,ot=yt.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ge);let Pt=wt(yt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Wt),P.bufferData(P.PIXEL_PACK_BUFFER,Fe.byteLength,P.STREAM_READ),P.readPixels(Z,se,K,Q,ke.convert(Ht),ke.convert(ot),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(P.READ_FRAMEBUFFER,ft);let Ot=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ld(P,Ot,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Wt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Fe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Wt),P.deleteSync(Ot),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,se=0){let K=Math.pow(2,-se),Q=Math.floor(R.image.width*K),Fe=Math.floor(R.image.height*K),it=Z!==null?Z.x:0,Ge=Z!==null?Z.y:0;mt.setTexture2D(R,0),me.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,it,Ge,Q,Fe),me.unbindTexture()},this.copyTextureToTexture=function(R,Z,se=null,K=null,Q=0,Fe=0){let it,Ge,je,ft,yt,Ht,ot,Pt,Wt,Ot=R.isCompressedTexture?R.mipmaps[Fe]:R.image;if(se!==null)it=se.max.x-se.min.x,Ge=se.max.y-se.min.y,je=se.isBox3?se.max.z-se.min.z:1,ft=se.min.x,yt=se.min.y,Ht=se.isBox3?se.min.z:0;else{let Ft=Math.pow(2,-Q);it=Math.floor(R.width*Ft),Ge=Math.floor(R.height*Ft),R.isDataArrayTexture?je=Ot.depth:R.isData3DTexture?je=Math.floor(Ot.depth*Ft):je=1,ft=0,yt=0,Ht=0}K!==null?(ot=K.x,Pt=K.y,Wt=K.z):(ot=0,Pt=0,Wt=0);let Gt=ke.convert(Z.format),_n=ke.convert(Z.type),lt;Z.isData3DTexture?(mt.setTexture3D(Z,0),lt=P.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(mt.setTexture2DArray(Z,0),lt=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(Z,0),lt=P.TEXTURE_2D),me.activeTexture(P.TEXTURE0),me.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),me.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),me.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ln=me.getParameter(P.UNPACK_ROW_LENGTH),kt=me.getParameter(P.UNPACK_IMAGE_HEIGHT),hs=me.getParameter(P.UNPACK_SKIP_PIXELS),Tn=me.getParameter(P.UNPACK_SKIP_ROWS),Bo=me.getParameter(P.UNPACK_SKIP_IMAGES);me.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),me.pixelStorei(P.UNPACK_SKIP_PIXELS,ft),me.pixelStorei(P.UNPACK_SKIP_ROWS,yt),me.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht);let Yi=R.isDataArrayTexture||R.isData3DTexture,us=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let Ft=st.get(R),vn=st.get(Z),ti=st.get(Ft.__renderTarget),jt=st.get(vn.__renderTarget);me.bindFramebuffer(P.READ_FRAMEBUFFER,ti.__webglFramebuffer),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let xn=0;xn<je;xn++)Yi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,st.get(R).__webglTexture,Q,Ht+xn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,st.get(Z).__webglTexture,Fe,Wt+xn)),P.blitFramebuffer(ft,yt,ft+it,yt+Ge,ot,Pt,ot+it,Pt+Ge,P.DEPTH_BUFFER_BIT,P.NEAREST);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||st.has(R)){let Ft=st.get(R),vn=st.get(Z);me.bindFramebuffer(P.READ_FRAMEBUFFER,q),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,L);for(let ti=0;ti<je;ti++)Yi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,Q,Ht+ti):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,Q),us?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vn.__webglTexture,Fe,Wt+ti):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vn.__webglTexture,Fe),Q!==0?P.blitFramebuffer(ft,yt,ft+it,yt+Ge,ot,Pt,ot+it,Pt+Ge,P.COLOR_BUFFER_BIT,P.NEAREST):us?P.copyTexSubImage3D(lt,Fe,ot,Pt,Wt+ti,ft,yt,it,Ge):P.copyTexSubImage2D(lt,Fe,ot,Pt,ft,yt,it,Ge);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else us?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(lt,Fe,ot,Pt,Wt,it,Ge,je,Gt,_n,Ot.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(lt,Fe,ot,Pt,Wt,Ot.width,Ot.height,je,Gt,Ot.data):P.texSubImage3D(lt,Fe,ot,Pt,Wt,it,Ge,je,Gt,_n,Ot):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Fe,ot,Pt,it,Ge,Gt,_n,Ot.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Fe,ot,Pt,Ot.width,Ot.height,Gt,Ot.data):P.texSubImage2D(P.TEXTURE_2D,Fe,ot,Pt,it,Ge,Gt,_n,Ot);me.pixelStorei(P.UNPACK_ROW_LENGTH,Ln),me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,kt),me.pixelStorei(P.UNPACK_SKIP_PIXELS,hs),me.pixelStorei(P.UNPACK_SKIP_ROWS,Tn),me.pixelStorei(P.UNPACK_SKIP_IMAGES,Bo),Fe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&P.generateMipmap(lt),me.unbindTexture()},this.initRenderTarget=function(R){st.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){k=0,V=0,U=null,me.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};function ei(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Jt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=vf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][u]);let m=vf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function vf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new mn(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);a.setComponent(u+d,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var yE=new Float64Array(1),b_=new Int32Array(yE.buffer);var If=.05,Mr=i=>(i-420*.5)*If,vr=i=>(i-2500*.5)*If,Bn={x:197,y:2112},Lf=30,Yh=1.45,Hf=8,Ts=[{name:"HADES",x:197,y:2300},{name:"POSEIDON",x:197,y:2185},{name:"HOT GATES",x:197,y:1690},{name:"APOLLO",x:197,y:1372},{name:"ARTEMIS",x:197,y:1190},{name:"HERCULES",x:197,y:872},{name:"TROY",x:197,y:700},{name:"ITHACA",x:262,y:652},{name:"OLYMPUS",x:150,y:196}],ec={x:80,y:716},tc={x:322,y:712},bf={x:300,y:500},_f={x:62,y:1198};function br(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Gi(s);return o.colorSpace=pn,n&&(o.wrapS=Wn,o.wrapT=Wn),o}function Df(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}var Sf=new G,Tf=new Un,wf=new Yn,Rf=new G,Af=new Nt;function ve(i,e,t,n,s=0,r=0,o=0,a=1,c=1,l=1){let h=i.index?i.toNonIndexed():i;return Sf.set(e,t,n),wf.set(s,r,o),Tf.setFromEuler(wf),Rf.set(a,c,l),Af.compose(Sf,Tf,Rf),h.applyMatrix4(Af),h}function Cf(i,e,t=9){return br(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let o=Df(7);for(let a=0;a<160;a++)n.fillStyle=`rgba(60,35,15,${.05+o()*.12})`,n.fillRect(o()*s,o()*r,6+o()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let a=1;a<t;a++){let c=r/t*a;n.beginPath(),n.moveTo(0,c),n.lineTo(s,c+(o()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let a=1;a<t;a++)for(let c=0;c<4;c++)n.beginPath(),n.arc(12+c*34,r/t*a+r/t/2,1.6,0,Math.PI*2),n.fill()})}function Pf(){return br(128,128,(i,e,t)=>{i.fillStyle="#b9ad95",i.fillRect(0,0,e,t);let n=Df(11),s=6,r=t/s;for(let o=0;o<s;o++){let a=o%2*16;for(let c=-1;c<5;c++){let l=c*32+a,h=.82+n()*.3;i.fillStyle=`rgb(${Math.floor(185*h)},${Math.floor(173*h)},${Math.floor(149*h)})`,i.fillRect(l+1.5,o*r+1.5,29,r-3)}}})}function EE(){return br(128,128,(i,e,t)=>{i.fillStyle="#f3ecdc",i.fillRect(0,0,e,t),i.fillStyle="#a8202a";for(let n=0;n<4;n++)i.fillRect(0,10+n*32,e,13);i.strokeStyle="rgba(90,70,40,0.35)",i.lineWidth=1;for(let n=0;n<8;n++)i.beginPath(),i.moveTo(n*16,0),i.lineTo(n*16,t),i.stroke()},!1)}function ME(){return br(64,64,(i,e,t)=>{i.fillStyle="#1f7a45",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=s*8+n%2*4,o=n*8;i.fillStyle=(s+n)%3===0?"#123d24":"#2f9a58",i.beginPath(),i.arc(r+4,o+4,3.4,0,Math.PI),i.fill()}})}function vE(){return br(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function bE(){return br(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}var nc=class{scene;mats={};glowTex;foamTex;horseRoot=new $e;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new $e;shipBob=new $e;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=vE(),this.foamTex=bE();let t=Cf("#8a5a2e","rgba(45,25,10,0.7)"),n=Cf("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new ne({map:t,color:16777215,roughness:.78}),woodDark:new ne({map:n,roughness:.82}),woodLight:new ne({map:t,color:14268810,roughness:.72}),stone:new ne({map:Pf(),roughness:.9}),stoneDark:new ne({map:Pf(),color:10129534,roughness:.92}),marble:new ne({color:15657178,roughness:.42}),bronze:new ne({color:12158268,roughness:.32,metalness:.9}),gold:new ne({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new ne({color:13209962,roughness:.7}),skinDark:new ne({color:11565650,roughness:.7}),crimson:new ne({color:10688027,roughness:.8,side:Ut}),darkCloak:new ne({color:2301994,roughness:.85,side:Ut}),black:new ne({color:1315350,roughness:.6}),iron:new ne({color:7170662,roughness:.45,metalness:.7}),lion:new ne({color:14065738,roughness:.85}),lionDark:new ne({color:10119718,roughness:.9}),olive:new ne({color:8018482,roughness:.8}),leaf:new ne({color:6257978,roughness:.9,flatShading:!0}),cypress:new ne({color:3101235,roughness:.9,flatShading:!0}),terra:new ne({color:11883823,roughness:.8}),rock:new ne({color:11049080,roughness:.95,flatShading:!0}),sea:new ne({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new ne({map:EE(),roughness:.9,side:Ut}),hydra:new ne({map:ME(),color:16777215,roughness:.55}),hydraBelly:new ne({color:1711386,roughness:.6}),hydraEye:new ne({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new ne({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,s,r,o){let a=new A(e,t);return a.position.set(n,s,r),o.add(a),a}merged(e,t,n){let s=ei(e,!1),r=new A(s,t);return n.add(r),r}warrior(e,t){let n=this.mats,s=new $e,r=[];r.push(ve(new ye(.035,.03,.34,5),-.06,.17,0)),r.push(ve(new ye(.035,.03,.34,5),.06,.17,0)),r.push(ve(new ye(.1,.085,.3,7),0,.5,0)),r.push(ve(new we(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(ve(new ye(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,s);let o=[];o.push(ve(new ye(.1,.13,.12,7),0,.33,0)),o.push(ve(new Xt(.24,.55),0,.42,-.1,.1,0,0)),this.merged(o,t.cloak,s);let a=[];a.push(ve(new we(.07,7,5),0,.76,.005)),this.merged(a,n.skin,s);let c=[];c.push(ve(new we(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),c.push(ve(new ye(.08,.076,.1,8,1,!0),0,.745,.004)),c.push(ve(new Ue(.018,.07,.02),0,.745,.075)),this.merged(c,t.armor,s);let l=[];l.push(ve(new Ue(.03,.09,.2),0,.9,-.01)),l.push(ve(new Ue(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(l,t.crest,s),t.crest2&&this.merged([ve(new Ue(.034,.025,.2),0,.95,-.01)],t.crest2,s);let h=new $e;return h.position.set(.13,.63,0),this.merged([ve(new ye(.028,.026,.26,5),0,-.12,0),ve(new we(.032,6,4),0,-.26,0)],n.skin,h),s.add(h),s.scale.setScalar(t.scale??1),e.add(s),{g:s,arm:h}}shield(e,t,n,s,r,o){let a=this.mesh(new ye(n,n,.025,14),t,s,r,o,e);a.rotation.x=Math.PI/2;let c=this.mesh(new we(n*.22,6,4),this.mats.gold,s,r,o+.02,e);return c.scale.z=.6,a}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(Mr(ec.x),0,vr(ec.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],s=[];n.push(ve(new Ue(1.9,.1,.78),-.05,.3,0));for(let[d,u]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){s.push(ve(new ye(.2,.2,.06,12),d,.2,u,Math.PI/2,0,0)),s.push(ve(new ye(.045,.045,.09,6),d,.2,u,Math.PI/2,0,0));for(let p=0;p<3;p++)s.push(ve(new Ue(.36,.025,.065),d,.2,u,0,0,p*Math.PI/3))}s.push(ve(new ye(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(ve(new ye(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(ve(new we(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(ve(new we(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[d,u]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(ve(new Ue(.13,.62,.12),d,.64,u)),s.push(ve(new Ue(.16,.06,.15),d,.37,u));n.push(ve(new Ue(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(ve(new Ue(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(ve(new Ue(.2,.22,.24),1.2,1.8,0)),n.push(ve(new bt(.05,.18,4),.8,2.06,.08)),n.push(ve(new bt(.05,.18,4),.8,2.06,-.08)),s.push(ve(new Ue(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(s,e.woodDark,t);let r=[];for(let d=0;d<6;d++)r.push(ve(new Ue(.07,.16,.1),.5+d*.065,1.32+d*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let o=[];o.push(ve(new we(.03,6,4),1.02,1.9,.135)),o.push(ve(new we(.03,6,4),1.02,1.9,-.135)),o.push(ve(new vt(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),o.push(ve(new vt(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(o,e.bronze,t);let a=new $e;a.position.set(-.1,.74,.12);for(let d=0;d<3;d++){let u=this.warrior(a,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});u.g.position.set(-.26+d*.26,0,0),this.merged([ve(new ye(.012,.012,1,4),.1,.45,.06,.25,0,0),ve(new bt(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,u.g)}let c=this.mesh(new Ue(.86,.5,.04),e.black,-.1,1,.2,t);t.add(a),a.visible=!1,this.horseSoldiers=a;let l=new $e;l.position.set(-.1,1.24,.285);let h=this.mesh(new Ue(.86,.46,.035),e.woodLight,0,-.23,0,l);this.mesh(new Ue(.8,.03,.04),e.iron,0,-.23,.005,l),t.add(l),this.horseDoor=l}buildTroyDuel(){let e=this.mats,t=new $e;t.name="v12-troy",t.position.set(Mr(tc.x),0,vr(tc.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],s=.42;n.push(ve(new Ue(.34,1.05,4.6),s,.52,0));for(let u=0;u<9;u++){let p=-2.1+u*.52;Math.abs(p)<.3||n.push(ve(new Ue(.36,.22,.26),s,1.15,p))}n.push(ve(new Ue(.5,1.55,.5),s-.02,.78,-.62)),n.push(ve(new Ue(.5,1.55,.5),s-.02,.78,.62));for(let u of[-.62,.62])for(let p of[-.16,.16])n.push(ve(new Ue(.52,.18,.14),s-.02,1.64,u+p));this.merged(n,e.stone,t),this.mesh(new Ue(.06,.95,.7),e.black,s-.18,.47,0,t);let r=[];r.push(ve(new Ue(.05,.72,.3),s-.2,.36,-.17)),r.push(ve(new Ue(.05,.72,.3),s-.2,.36,.17)),this.merged(r,e.woodDark,t);let o=[];for(let u of[.2,.52])o.push(ve(new Ue(.055,.04,.66),s-.2,u,0));this.merged(o,e.bronze,t);let a=this.mesh(new vt(.35,.06,5,10,Math.PI),e.stoneDark,s-.19,.72,0,t);a.rotation.y=Math.PI/2;let c=this.mesh(new On(1.25,16),e.stoneDark,-.55,.012,0,t);c.rotation.x=-Math.PI/2,c.scale.set(.8,1.2,1);let l=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});l.g.position.set(-.5,0,-.62),l.g.rotation.y=0,this.shield(l.g,e.gold,.24,-.17,.5,.12),this.merged([ve(new ye(.014,.014,1.5,4),0,-.1,0,.35,0,0),ve(new bt(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,l.arm),this.achilles=l.g,this.achArm=l.arm;let h=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});h.g.position.set(-.5,0,.62),h.g.rotation.y=Math.PI,this.shield(h.g,e.bronze,.24,-.17,.5,.12);let d=[];d.push(ve(new Ue(.035,.5,.012),0,-.5,.02,0,0,0)),d.push(ve(new Ue(.035,.22,.012),.03,-.82,.02,0,0,-.45)),d.push(ve(new Ue(.12,.025,.03),0,-.27,.02)),this.merged(d,e.iron,h.arm),this.hector=h.g,this.hecArm=h.arm;for(let u=0;u<7;u++){let p=new Mt({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:Bt}),m=new A(new Xt(.16,.16),p);m.position.set(-.5,.75,0),m.visible=!1,t.add(m),this.duelSparks.push(m),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new $e;t.name="v12-ithaca",t.position.set(Mr(bf.x),0,vr(bf.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new On(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let s=[];s.push(ve(new ye(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),s.push(ve(new qn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),s.push(ve(new qn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),s.push(ve(new ye(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(s,e.rock,t);let r=0,o=-.12,a=[];a.push(ve(new Ue(.86,.08,.6),r,.57,o)),a.push(ve(new Ue(.76,.06,.52),r,.64,o));for(let g=0;g<4;g++)a.push(ve(new ye(.04,.045,.5,7),r-.3+g*.2,.92,o+.2));for(let g=0;g<4;g++)a.push(ve(new ye(.04,.045,.5,7),r-.3+g*.2,.92,o-.2));a.push(ve(new Ue(.84,.08,.58),r,1.21,o)),a.push(ve(new Ue(.5,.46,.36),r,.9,o-.02)),this.merged(a,e.marble,t);let c=[];c.push(ve(new ye(0,.5,.26,4,1),r,1.38,o,0,Math.PI/4,0,1.25,1,.9)),this.merged(c,e.terra,t),this.mesh(new Ue(.12,.26,.02),e.woodDark,r,.8,o+.17,t);let l=[],h=[],d=[],u=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[g,f]of u)l.push(ve(new ye(.025,.035,.26,5),g,.62,f)),h.push(ve(new Es(.15,0),g,.82,f,0,0,0,1.1,.8,1));for(let[g,f]of[[.46,-.4],[.3,.55]])d.push(ve(new bt(.09,.62,6),g,.8,f));this.merged(l,e.olive,t),this.merged(h,e.leaf,t),this.merged(d,e.cypress,t);let p=-.12,m=.52;this.merged([ve(new ye(.05,.08,.36,6),p,.66,m),ve(new ye(.13,.07,.1,8),p,.88,m)],e.bronze,t),this.beaconMat=new ne({color:16757051,emissive:16742928,emissiveIntensity:2.4});let x=this.mesh(new bt(.09,.28,6),this.beaconMat,p,1.05,m,t);this.beaconGlowMat=new Mt({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:Bt}),this.mesh(new Xt(.7,.7),this.beaconGlowMat,p,1.06,m+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(Mr(Bn.x),0,vr(Bn.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let s=[];s.push(ve(new we(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),s.push(ve(new Ue(1.7,.16,.62),0,.3,0)),s.push(ve(new Ue(.12,.7,.1),-1.12,.55,0,0,0,.55)),s.push(ve(new Ue(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(s,e.wood,n);let r=[];r.push(ve(new Ue(1.62,.03,.56),0,.39,0)),r.push(ve(new Ue(1.9,.04,.05),-.02,.4,.34)),r.push(ve(new Ue(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let o=[];o.push(ve(new bt(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),o.push(ve(new we(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(o,e.bronze,n),this.mesh(new we(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new we(.025,5,4),e.black,1.02,.33,.315,n),this.merged([ve(new ye(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([ve(new ye(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new Xt(1.15,.95,6,1),e.sail,0,1.22,.03,n);let c=new $e;c.position.set(0,.4,-.1),n.add(c);let l=this.warrior(c,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});l.g.rotation.y=Math.PI,this.merged([ve(new vt(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),ve(new vt(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,c);let h=ei([ve(new ye(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),ve(new Ue(.07,.012,.18),0,0,.66)],!1);for(let d of[1,-1])for(let u=0;u<4;u++){let p=new $e;p.position.set(-.6+u*.38,.38,d*.33);let m=new A(h,e.woodLight);m.rotation.y=d>0?0:Math.PI,m.rotation.x=d>0?.55:-.55,p.add(m),n.add(p),this.oars.push(p)}for(let d=0;d<3;d++){let u=new Mt({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new A(new Xt(.5+d*.2,.5+d*.2),u);p.rotation.x=-Math.PI/2,p.position.set(-1.35-d*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(u)}this.deckGlowMat=new Mt({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:Bt}),this.deckGlow=this.mesh(new Xt(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new $e;t.name="v12-hercules",t.position.set(Mr(_f.x),0,vr(_f.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new On(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let s=new $e;s.position.set(-.05,0,-.55),s.scale.setScalar(1.15),t.add(s);let r=[];r.push(ve(new ye(.055,.045,.42,6),-.08,.21,0)),r.push(ve(new ye(.055,.045,.42,6),.08,.21,.02)),r.push(ve(new ye(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(ve(new we(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(ve(new we(.06,6,4),-.17,.78,0)),r.push(ve(new we(.06,6,4),.17,.78,0)),r.push(ve(new ye(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,s),this.merged([ve(new ye(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,s),this.merged([ve(new we(.085,7,5),0,.92,.01),ve(new we(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,s);let o=[];o.push(ve(new we(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),o.push(ve(new we(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),o.push(ve(new we(.025,5,4),-.07,1.06,.02)),o.push(ve(new we(.025,5,4),.07,1.06,.02)),this.merged(o,e.lion,s);let a=[];for(let u=0;u<9;u++){let p=u/9*Math.PI*2;a.push(ve(new bt(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}a.push(ve(new Xt(.34,.62),0,.5,-.13,.08,0,0)),a.push(ve(new we(.05,5,4),-.1,.2,-.15)),this.merged(a,e.lionDark,s),this.merged([ve(new ye(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),ve(new ye(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,s);let c=new $e;c.position.set(.19,.78,0),this.merged([ve(new ye(.045,.038,.32,6),0,-.15,0),ve(new we(.045,6,4),0,-.32,0)],e.skinDark,c);let l=[];l.push(ve(new ye(.03,.045,.4,6),0,-.5,.02)),l.push(ve(new ye(.085,.05,.42,7),0,-.88,.02));for(let u=0;u<4;u++)l.push(ve(new we(.025,4,3),Math.cos(u*1.7)*.08,-.8-u*.06,Math.sin(u*1.7)*.08+.02));this.merged(l,e.olive,c),c.rotation.x=-2.2,s.add(c),this.hercArm=c;let h=new $e;h.position.set(.08,0,.75),t.add(h);let d=[];d.push(ve(new vt(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),d.push(ve(new vt(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),d.push(ve(new we(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(d,e.hydra,h);for(let u=0;u<5;u++){let p=new $e,m=-.9+u/4*1.8;p.position.set(Math.sin(m)*.16,.42,-Math.cos(m)*.12),p.rotation.y=m;let x=[];x.push(ve(new ye(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),x.push(ve(new we(.05,6,4),0,.6,-.14)),p.add(new A(ei(x,!1),e.hydra));let g=new $e;g.position.set(0,.62,-.16);let f=[];f.push(ve(new we(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),f.push(ve(new bt(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),g.add(new A(ei(f,!1),e.hydra));let E=new $e;E.position.set(0,-.03,-.02),E.add(new A(ve(new bt(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),g.add(E);let _=[];_.push(ve(new we(.018,5,4),-.045,.035,-.04)),_.push(ve(new we(.018,5,4),.045,.035,-.04)),g.add(new A(ei(_,!1),e.hydraEye)),p.add(g),h.add(p),this.hydraNecks.push(p),this.hydraJaws.push(E)}}update(e,t){let n=e.time,s=1e9,r=1e9;for(let o=0;o<e.balls.length;o++){let a=e.balls[o];if(!(a.dead||a.shooter)){s=a.x,r=a.y;break}}{let o=s-ec.x,a=r-ec.y,c=o*o+a*a<12100,l=n%7/7,h=l>.55&&l<.85?1:0,d=c?1:h;this.horseDoorOpen+=(d-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let o=s-tc.x,a=r-tc.y,c=o*o+a*a<14400,h=n*(c?1.7:1)*1.6,d=Math.sin(h),u=Math.max(0,Math.sin(h*2+.6));if(this.achilles.position.z=-.62+Math.max(0,d)*.22,this.hector.position.z=.62-Math.max(0,-d)*.22,this.achilles.rotation.x=Math.max(0,d)*.18,this.hector.rotation.x=Math.max(0,-d)*.18,this.achArm.rotation.x=-1.9+u*1.5,this.hecArm.rotation.x=-.6-u*1.2,this.achilles.rotation.z=Math.sin(h*2)*.05,this.hector.rotation.z=-Math.sin(h*2)*.05,u>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=u,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let m=0;m<this.duelSparks.length;m++){let x=this.duelSparks[m];if(p>=1){x.visible=!1;continue}let g=m/this.duelSparks.length*Math.PI*2;x.visible=!0,x.position.set(-.5+Math.cos(g)*p*.35,.78+Math.sin(g)*p*.3-p*p*.1,Math.sin(g*1.3)*p*.12),this.duelSparkMat[m].opacity=(1-p)*(c?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let o=e.odyssey,a=o?o.x:Bn.x+Math.sin(n*.5)*26,c=o?o.y:Bn.y+Math.cos(n*.37)*10,l=o?o.heading:Math.cos(n*.5)>=0?0:Math.PI,h=o?o.phase:0,d=o?o.rowRate:1,u=o?o.carry:!1;this.ship.position.x=Mr(a),this.ship.position.z=vr(c);let p=Math.cos(l),m=Math.sin(l);this.ship.rotation.y=p>=0?-m*.55:Math.PI+m*.55,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*d;for(let g=0;g<this.oars.length;g++){let f=this.oars[g];f.rotation.z=Math.sin(this.rowPhase+g*.15)*.28,f.rotation.y=Math.cos(this.rowPhase+g*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let x=h===1?1:h===2?.6:.25;for(let g=0;g<this.wake.length;g++)this.wakeMat[g].opacity=x*(.7-g*.18)*(.85+Math.sin(n*6+g)*.15),this.wake[g].rotation.y=-l;this.deckGlowMat.opacity=u?.75+Math.sin(n*10)*.2:0}{let o=Math.sin(n*2.4);this.hercArm.rotation.x=-2+o*.9,this.hercArm.rotation.z=-.3+Math.max(0,-o)*.3;for(let a=0;a<this.hydraNecks.length;a++){let c=this.hydraNecks[a],l=n*1.9+a*1.25;c.rotation.x=-.35+Math.sin(l)*.28-Math.max(0,o)*.12,c.rotation.z=Math.sin(l*.7+a)*.22,this.hydraJaws[a].rotation.x=.15+Math.max(0,Math.sin(l*1.6))*.5}}}};var Ff=.05,Ci=i=>(i-420*.5)*Ff,Pi=i=>(i-2500*.5)*Ff;function Xi(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Gi(s);return o.colorSpace=pn,n&&(o.wrapS=Wn,o.wrapT=Wn),o}function ws(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function Nf(){return Xi(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ws(7);for(let r=0;r<70;r++){let o=s()*e,a=s()*t,c=30+s()*90,l=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+l.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(o,a),i.lineTo(o+(s()-.5)*4,a+c),i.stroke(),a+c>t&&(i.beginPath(),i.moveTo(o,a-t),i.lineTo(o,a+c-t),i.stroke())}for(let r=0;r<26;r++){let o=s()*e,a=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(o,a,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function Bf(i,e,t){return Xi(128,128,(n,s,r)=>{let o=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);o.addColorStop(0,i),o.addColorStop(.6,e),o.addColorStop(1,t),n.fillStyle=o,n.fillRect(0,0,s,r);let a=ws(11);n.lineWidth=1.4;for(let c=0;c<22;c++){let l=a()*s,h=a()*r,d=4+a()*14;n.strokeStyle="rgba(225,255,250,"+(.18+a()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(l,h,d,d*.45,a()*3,0,Math.PI*1.3),n.stroke()}},!1)}function _E(){return Xi(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ws(23);for(let r=0;r<40;r++){let o=s()*e,a=s()*t,c=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+c+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let l=14+s()*40;i.beginPath(),i.moveTo(o,a),i.quadraticCurveTo(o+l/2,a+(s()-.5)*6,o+l,a),i.stroke(),o+l>e&&(i.beginPath(),i.moveTo(o-e,a),i.lineTo(o+l-e,a),i.stroke())}})}function SE(){return Xi(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function TE(i){return Xi(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function wE(){return Xi(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=ws(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,o=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,o);for(let a=0;a<6;a++)r+=(n()-.5)*30,o+=8+n()*16,i.lineTo(r,o);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function RE(){return Xi(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ws(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let o=s()<.15?2:1;i.fillRect(s()*e,s()*t,o,o)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let o=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,o):i.lineTo(r,o)}i.stroke()})}function AE(){return Xi(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=ws(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var ic=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=SE(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,o){let a=new A(e,t);return a.position.set(n,s,r),o.add(a),a}addMist(e,t,n,s,r,o,a,c,l=.2){for(let h=0;h<s;h++){let d=new Mt({map:this.foamTex,color:a,transparent:!0,opacity:c,depthWrite:!1,blending:Bt}),u=new A(new Xt(1,1),d);u.position.set(e,t,n),this.scene.add(u),this.mist.push({mesh:u,mat:d,base:new G(e+(h-(s-1)/2)*r*.45,t,n),phase:h/s,rise:o,size:r,drift:l})}}buildPoseidonFountain(){let e=new $e,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(Ci(t),0,Pi(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new ne({color:15328212,roughness:.42,metalness:.03}),r=new ne({color:13222576,roughness:.6,metalness:.03}),o=new ne({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),a=new ne({color:4147017,roughness:.95,flatShading:!0}),c=new ne({color:12159548,roughness:.32,metalness:.9}),l=new ne({color:15122261,roughness:.25,metalness:.95}),h=new ne({color:14674404,roughness:.4,metalness:.03}),d=-1.55,u=new A(new Ue(1.9,3.6,.7),o);u.position.set(.05,1.8,d),e.add(u);let p=ws(17);for(let Be=0;Be<9;Be++){let X=new A(new qn(.28+p()*.22,0),Be%2?a:o);X.position.set(-.8+p()*1.7,.3+p()*3.1,d+.3+p()*.12),X.rotation.set(p()*3,p()*3,p()*3),e.add(X)}let m=new A(new Ue(2.05,.22,.85),r);m.position.set(.05,3.62,d),e.add(m);let x=Nf();x.repeat.set(1,1.6);let g=new Mt({map:x,transparent:!0,opacity:.9,depthWrite:!1}),f=new A(new Xt(.95,2.75),g);f.position.set(.05,2.05,d+.37),e.add(f);let E=Nf();E.repeat.set(.6,1.4);for(let Be of[-.62,.72]){let X=new A(new Xt(.26,2.2),new Mt({map:E,transparent:!0,opacity:.72,depthWrite:!1}));X.position.set(Be,1.8,d+.38),e.add(X)}this.anim.push(Be=>{x.offset.y=Be*.85%1,E.offset.y=Be*.7%1});let _=Bf("#d8fffa","#3fd6d0","#0f7f96"),M=new ne({map:_,emissive:2086607,emissiveMap:_,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),S=new A(new On(1,28),M);S.rotation.x=-Math.PI/2,S.scale.set(1,.62,1),S.position.set(.05,.035,d+.95),e.add(S);let b=new A(new vt(.98,.07,6,28),a);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(S.position),e.add(b),this.anim.push(Be=>{_.offset.x=Math.sin(Be*.6)*.04,_.offset.y=Be*.08%1,M.emissiveIntensity=.5+Math.sin(Be*2.3)*.12+this.splash*.8}),this.addMist(Ci(t)+.05,.25,Pi(n)+d+.55,4,.55,.55,14679295,.55,.25),this.addMist(Ci(t)+.05,.2,Pi(n)+d+.9,3,.7,.9,12580095,.28,.3);let y=0,v=.55,I=new A(new ye(.92,.8,.3,24),s);I.position.set(y,.15,v),e.add(I);let T=new A(new vt(.9,.06,8,28),r);T.rotation.x=Math.PI/2,T.position.set(y,.3,v),e.add(T);let O=Bf("#e6fffb","#49d8e6","#1689b5"),F=new ne({map:O,emissive:2279648,emissiveMap:O,emissiveIntensity:.6,roughness:.1,metalness:.1}),N=new A(new On(.84,24),F);N.rotation.x=-Math.PI/2,N.position.set(y,.305,v),e.add(N),this.anim.push(Be=>{O.rotation=Be*.25,F.emissiveIntensity=.55+Math.sin(Be*3.1)*.12+this.splash*.9}),this.fountainGlow=F;let q=new A(new ye(.2,.28,.75,12),s);q.position.set(y,.66,v),e.add(q);let L=new A(new ye(.56,.34,.2,22),s);L.position.set(y,1.1,v),e.add(L);let k=new A(new vt(.55,.045,8,24),r);k.rotation.x=Math.PI/2,k.position.set(y,1.2,v),e.add(k);let V=new A(new On(.5,22),F);V.rotation.x=-Math.PI/2,V.position.set(y,1.205,v),e.add(V);let U=new A(new ye(.2,.24,.22,12),r);U.position.set(y,1.3,v),e.add(U);let Y=new Mt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:Bt});for(let Be=0;Be<4;Be++){let X=Be/4*Math.PI*2+Math.PI/4,$=y+Math.cos(X)*.5,re=v+Math.sin(X)*.5,ae=y+Math.cos(X)*.78,j=v+Math.sin(X)*.78,he=new zi(new G($,1.18,re),new G(($+ae)/2+Math.cos(X)*.12,1.05,(re+j)/2+Math.sin(X)*.12),new G(ae,.33,j)),Me=new A(new Qn(he,10,.028,5,!1),Y);e.add(Me)}this.anim.push(Be=>{Y.opacity=.6+Math.sin(Be*7)*.12+this.splash*.25});for(let Be=0;Be<3;Be++){let X=Math.PI*.5+(Be-1)*.95,$=y+Math.cos(X)*.9,re=v+Math.sin(X)*.9,ae=new A(new we(.1,8,6),c);ae.scale.set(1,.85,1.25),ae.position.set($,.4,re),e.add(ae);let j=new A(new bt(.06,.14,6),c);j.position.set($+Math.cos(X)*.1,.37,re+Math.sin(X)*.1),j.rotation.z=-Math.cos(X)*Math.PI/2,j.rotation.x=Math.sin(X)*Math.PI/2,e.add(j);let he=new zi(new G($+Math.cos(X)*.15,.37,re+Math.sin(X)*.15),new G($+Math.cos(X)*.34,.42,re+Math.sin(X)*.34),new G($+Math.cos(X)*.42,.02,re+Math.sin(X)*.42));e.add(new A(new Qn(he,8,.022,5,!1),Y))}let J=new $e;J.position.set(y,1.41,v),J.rotation.y=.35,e.add(J);for(let Be of[-1,1]){let X=new A(new an(.065,.34,3,8),h);X.position.set(Be*.075,.24,Be*.02),J.add(X)}let ce=new A(new ye(.13,.2,.42,10),h);ce.position.y=.5,J.add(ce);let be=new A(new ye(.16,.13,.36,10),h);be.position.y=.86,J.add(be);let De=new A(new vt(.15,.045,6,14,Math.PI*1.2),r);De.position.set(0,.98,0),De.rotation.set(Math.PI/2.3,0,.6),J.add(De);let ee=new A(new vt(.135,.02,6,14),l);ee.rotation.x=Math.PI/2,ee.position.y=.7,J.add(ee);let oe=new A(new an(.045,.3,3,6),h);oe.position.set(.2,1,.02),oe.rotation.z=-.35,J.add(oe);let Re=new A(new an(.045,.28,3,6),h);Re.position.set(-.2,.86,.04),Re.rotation.z=.5,J.add(Re);let Ce=new A(new we(.105,10,8),h);Ce.position.y=1.15,J.add(Ce);let _e=new A(new bt(.085,.24,8),r);_e.position.set(0,1.02,.06),_e.rotation.x=Math.PI,J.add(_e);let Oe=new A(new we(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);Oe.position.y=1.17,J.add(Oe);let at=new A(new ye(.1,.1,.05,10),l);at.position.y=1.26,J.add(at);for(let Be=0;Be<5;Be++){let X=Be/5*Math.PI*2,$=new A(new bt(.018,.07,4),l);$.position.set(Math.cos(X)*.09,1.31,Math.sin(X)*.09),J.add($)}let et=new A(new ye(.018,.018,1.75,6),c);et.position.set(.28,.95,.05),J.add(et);let ct=new A(new Ue(.22,.025,.025),l);ct.position.set(.28,1.72,.05),J.add(ct);for(let Be of[-.1,0,.1]){let X=new A(new ye(.012,.012,Be===0?.26:.2,5),l);X.position.set(.28+Be,1.72+(Be===0?.13:.1),.05),J.add(X);let $=new A(new bt(.022,.07,5),l);$.position.set(.28+Be,1.72+(Be===0?.29:.23),.05),J.add($)}J.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new $e;e.position.set(Ci(118),0,Pi(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=_E(),this.styxTex.repeat.set(1.5,1);let t=new ne({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new A(new Xt(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new Mt({color:9071871,transparent:!0,opacity:.35,blending:Bt,depthWrite:!1});for(let N of[-1,1]){let q=new A(new Xt(3.3,.06),s);q.rotation.x=-Math.PI/2,q.position.set(0,.03,N*.53),e.add(q)}this.anim.push(N=>{this.styxTex.offset.x=-(N*.06)%1,t.emissiveIntensity=.7+Math.sin(N*1.7)*.15}),this.addMist(Ci(74),.12,Pi(2464),4,.6,.7,10485728,.22,.35);let r=new $e;e.add(r),this.charonBoat=r;let o=new ne({map:AE(),color:9074016,roughness:.85,metalness:.02}),a=new ne({color:2365971,roughness:.9}),c=new ne({color:3816e3,roughness:.5,metalness:.8}),l=new A(new we(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);l.scale.set(2.3,.62,.78),l.position.y=.3,r.add(l);let h=new A(new we(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);h.scale.set(2.2,.5,.66),h.position.y=.33,r.add(h);let d=new A(new vt(.5,.035,6,28),a);d.rotation.x=Math.PI/2,d.scale.set(2.3,.78,1),d.position.y=.3,r.add(d);let u=new A(new vt(.28,.035,6,12,Math.PI*.7),o);u.position.set(1.02,.3,0),u.rotation.z=-Math.PI*.25,r.add(u);let p=new A(new ye(.03,.04,.35,6),o);p.position.set(-1.08,.42,0),r.add(p);let m=TE("150,255,170"),x=new A(new Xt(.7,.7),new Mt({map:m,transparent:!0,depthWrite:!1,blending:Bt}));x.position.set(1.2,.62,0),r.add(x),this.lanternMat=new ne({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let g=new A(new ye(.055,.07,.13,6),this.lanternMat);g.position.set(1.2,.5,0),r.add(g);let f=new A(new bt(.075,.06,6),c);f.position.set(1.2,.59,0),r.add(f);let E=new A(new ye(.008,.008,.12,4),c);E.position.set(1.2,.67,0),r.add(E);let _=new ne({color:1841186,roughness:.9}),M=new ne({color:14209728,roughness:.6}),S=new $e;S.position.set(-.78,.3,0),r.add(S);let b=new A(new ye(.1,.2,.62,8),_);b.position.y=.31,S.add(b);let y=new A(new we(.13,10,8,0,Math.PI*2,0,Math.PI*.7),_);y.position.y=.7,S.add(y);let v=new A(new we(.075,8,6),M);v.position.set(.05,.66,0),S.add(v);let I=new Mt({color:10354623});for(let N of[-1,1]){let q=new A(new we(.016,5,4),I);q.position.set(.11,.68,N*.03),S.add(q)}let T=new A(new ye(.016,.02,1.7,6),o);T.position.set(.12,.55,.16),T.rotation.z=.28,T.rotation.x=-.12,S.add(T);let O=new Mt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:Bt}),F=new Mt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:Bt});for(let N=0;N<4;N++){let q=new $e,L=-.42+N*.3;q.position.set(L,.26,N%2?.1:-.1);let k=new A(new bt(.12,.36,8),O);k.position.y=.18,q.add(k);let V=new A(new we(.07,8,6),F);V.position.y=.38,q.add(V),r.add(q),this.souls.push(q)}this.anim.push(N=>{let q=Math.sin(N*.35);r.position.x=q*.75,r.position.y=.04+Math.sin(N*1.6)*.025,r.rotation.z=Math.cos(N*1.6)*.035,r.rotation.x=Math.sin(N*1.1)*.05,r.rotation.y=Math.cos(N*.35)*.08,x.quaternion.copy(this.camera.quaternion),x.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(N*9)*.25+Math.sin(N*23)*.12;for(let L=0;L<this.souls.length;L++){let k=this.souls[L];k.position.y=.26+Math.sin(N*2.2+L*1.3)*.035,k.rotation.z=Math.sin(N*1.4+L)*.08}S.rotation.z=Math.sin(N*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new ne({color:5919050,roughness:.95,flatShading:!0}),t=new ne({color:14998731,roughness:.45}),n=new ne({color:11039802,roughness:.38,metalness:.85}),s=new ne({color:14726734,roughness:.28,metalness:.95}),r=(o,a,c)=>{let l=new A(new qn(c,0),a);l.scale.set(1,.55,.8),l.position.y=.25,o.add(l)};{let o=new $e;o.position.set(Ci(58),0,Pi(1110)),o.rotation.y=.9,o.scale.setScalar(1.15),this.scene.add(o),r(o,e,.75);let a=new $e;a.position.y=.45,o.add(a);let c=new A(new an(.11,.45,3,8),n);c.rotation.x=Math.PI/2,c.position.set(-.16,.12,-.12),a.add(c);let l=new A(new an(.12,.36,3,8),n);l.position.set(.17,.3,.2),l.rotation.x=-.2,a.add(l);let h=new A(new an(.1,.34,3,8),n);h.position.set(.17,.25,.42),a.add(h);let d=new A(new ye(.24,.27,.26,10),t);d.position.y=.62,a.add(d);let u=new A(new ye(.34,.24,.7,10),n);u.position.set(0,1.08,.02),u.rotation.x=.18,a.add(u);let p=new A(new we(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),a.add(p);for(let y of[-1,1]){let v=new A(new an(.1,.42,3,8),n);v.position.set(y*.4,1.5,.02),v.rotation.z=y*.35,a.add(v);let I=new A(new an(.085,.4,3,8),n);I.position.set(y*.36,1.95,.1),I.rotation.x=-.25,a.add(I)}let m=new A(new we(.17,10,8),n);m.position.set(0,1.62,.12),m.rotation.x=-.35,a.add(m);let x=new A(new bt(.11,.26,7),t);x.position.set(0,1.46,.24),x.rotation.x=Math.PI,a.add(x);let g=new A(new we(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);g.position.set(0,1.65,.1),a.add(g);let f=new $e;f.position.set(0,2.55,.08),a.add(f),this.atlasGlobe=f;let E=RE(),_=new A(new we(.52,20,14),new ne({map:E,emissive:7314687,emissiveMap:E,emissiveIntensity:.9,roughness:.3}));f.add(_);let M=new Mt({color:16767352,transparent:!0,opacity:.85,blending:Bt,depthWrite:!1}),S=new A(new vt(.72,.018,6,40),M);S.rotation.x=Math.PI/2.4,f.add(S);let b=new A(new vt(.64,.012,6,40),new Mt({color:10475775,transparent:!0,opacity:.7,blending:Bt,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,f.add(b),this.anim.push(y=>{_.rotation.y=y*.35,S.rotation.z=y*.5,b.rotation.z=-y*.4,a.position.y=.45+Math.sin(y*1.1)*.02})}{let o=new $e;o.position.set(Ci(322),0,Pi(2196)),o.scale.setScalar(1.45),o.rotation.y=-1,this.scene.add(o),this.kronos=o;let a=new ne({color:2038306,roughness:.35,metalness:.3}),c=new ne({color:5914404,roughness:.45,metalness:.8});r(o,new ne({color:2893356,roughness:.95,flatShading:!0}),.8);let l=new $e;l.position.y=.45,o.add(l);for(let b of[-1,1]){let y=new A(new an(.13,.75,3,8),c);y.position.set(b*.17,.5,0),l.add(y)}let h=new A(new ye(.28,.42,.9,10),a);h.position.y=.75,l.add(h);let d=new A(new ye(.36,.27,.75,10),c);d.position.y=1.45,l.add(d);let u=new A(new we(.34,10,8),c);u.scale.set(1.25,.6,.8),u.position.y=1.75,l.add(u);let p=new A(new we(.18,10,8),c);p.position.set(0,2.05,.03),l.add(p);let m=new A(new bt(.13,.38,7),a);m.position.set(0,1.84,.14),m.rotation.x=Math.PI,l.add(m);let x=new A(new ye(.17,.18,.1,8),s);x.position.y=2.22,l.add(x);for(let b=0;b<6;b++){let y=b/6*Math.PI*2,v=new A(new bt(.035,.16,4),s);v.position.set(Math.cos(y)*.16,2.33,Math.sin(y)*.16),l.add(v)}let g=new A(new an(.1,.6,3,8),c);g.position.set(.46,1.45,.12),g.rotation.x=-.5,l.add(g);let f=new A(new an(.1,.6,3,8),c);f.position.set(-.44,1.4,.1),f.rotation.x=-.35,l.add(f);let E=new A(new ye(.035,.04,3,6),new ne({color:3811868,roughness:.8}));E.position.set(.5,1.55,.38),E.rotation.z=-.08,l.add(E);let _=new zi(new G(.5,3,.38),new G(-.2,3.35,.38),new G(-.95,2.75,.38)),M=new A(new Qn(_,14,.055,5,!1),new ne({color:13225170,roughness:.22,metalness:.95}));M.scale.z=.35,l.add(M);let S=new Mt({color:16734778});for(let b of[-1,1]){let y=new A(new we(.025,5,4),S);y.position.set(b*.06,2.07,.19),l.add(y)}this.anim.push(b=>{l.rotation.z=Math.sin(b*.8)*.025,l.scale.y=1+Math.sin(b*1.3)*.012,E.rotation.x=Math.sin(b*.8)*.03})}{let o=new $e;o.position.set(Ci(320),0,Pi(880)),o.scale.setScalar(1.45),o.rotation.y=-1.1,this.scene.add(o),this.hyperion=o;let a=wE();this.lavaMat=new ne({map:a,color:11575448,emissive:16734740,emissiveMap:a,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let c=this.lavaMat;r(o,c,.85);let l=new $e;l.position.y=.4,o.add(l);for(let m of[-1,1]){let x=new A(new ye(.16,.2,.9,7),c);x.position.set(m*.2,.45,0),l.add(x)}let h=new A(new ye(.42,.3,.95,7),c);h.position.y=1.35,l.add(h);for(let m of[-1,1]){let x=new A(new ye(.12,.15,.95,6),c);x.position.set(m*.55,1.35,.05),x.rotation.z=m*.55,l.add(x);let g=new A(new qn(.16,0),c);g.position.set(m*.8,.95,.1),l.add(g)}let d=new A(new qn(.22,0),c);d.position.y=2.05,l.add(d);let u=new Mt({color:16757306});for(let m=0;m<7;m++){let x=-Math.PI*.1+m/6*Math.PI*1.2,g=new A(new bt(.035,.28,4),u);g.position.set(Math.cos(x)*.26,2.1+Math.sin(x)*.26,-.02),g.rotation.z=x-Math.PI/2,l.add(g)}let p=new Mt({color:16769162});for(let m of[-1,1]){let x=new A(new we(.03,5,4),p);x.position.set(m*.07,2.07,.2),l.add(x)}this.anim.push(m=>{l.position.y=.4+Math.sin(m*.7)*.05,l.rotation.x=Math.sin(m*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(m*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new hn;spartanPart=new Nt;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new ne({color:12158268,roughness:.34,metalness:.9}),t=new ne({color:10688027,roughness:.8,side:Ut}),n=new ne({color:9071173,roughness:.55,metalness:.35}),s=Xi(64,64,(f,E,_)=>{f.fillStyle="#b9853c",f.fillRect(0,0,E,_);let M=f.createRadialGradient(E/2,_/2,2,E/2,_/2,E/2);M.addColorStop(0,"#e2b25a"),M.addColorStop(1,"#8a5e24"),f.fillStyle=M,f.beginPath(),f.arc(E/2,_/2,E/2-2,0,Math.PI*2),f.fill(),f.strokeStyle="#7a1418",f.lineWidth=6,f.lineCap="round",f.beginPath(),f.moveTo(E*.5,_*.22),f.lineTo(E*.28,_*.78),f.stroke(),f.beginPath(),f.moveTo(E*.5,_*.22),f.lineTo(E*.72,_*.78),f.stroke()},!1);this.spartanShieldMat=new ne({map:s,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(f,E,_,M,S=0,b=0,y=0)=>{let v=f.index?f.toNonIndexed():f,I=new Nt().compose(new G(E,_,M),new Un().setFromEuler(new Yn(S,b,y)),new G(1,1,1));return v.applyMatrix4(I),v},o=ei([r(new ye(.045,.04,.36,5),-.06,.18,0),r(new ye(.045,.04,.36,5),.06,.18,0),r(new ye(.13,.1,.32,6),0,.62,0),r(new we(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new ye(.084,.078,.1,7,1,!0),0,.8,0)],!1),a=ei([r(new ye(.1,.14,.16,6),0,.4,0),r(new Xt(.26,.62),0,.46,-.12,.08,0,0),r(new Ue(.04,.07,.22),0,.98,-.01),r(new vt(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),c=ei([r(new ye(.21,.21,.03,10),0,0,0)],!1),l=ei([r(new ye(.012,.012,1.25,4),0,.35,0),r(new bt(.028,.12,4),0,1.03,0)],!1),h=[o,a,c,l],d=[e,t,this.spartanShieldMat,n],u=["bronze","crimson","shield","spear"];for(let f=0;f<4;f++){let E=new nr(h[f],d[f],300);E.name="spartan300-"+u[f],E.frustumCulled=!0,E.castShadow=!1,E.receiveShadow=!1,E.instanceMatrix.setUsage(Wl),this.scene.add(E),this.spartanMeshes.push(E)}for(let f=0;f<4;f++)this.spartanLocal.push([]);for(let f of[-1,1])for(let E=0;E<4;E++){let _=new hn;E===2&&(_.position.set(0,.55,.2),_.rotation.set(Math.PI/2,0,0)),E===3&&(_.position.set(f<0?.14:-.14,.55,.02),_.rotation.set(-.12,0,f<0?-.42:.42)),_.updateMatrix(),this.spartanLocal[E].push(_.matrix.clone())}let p=5,m=30,x=1500,g=1904;for(let f of[-1,1])for(let E=0;E<p;E++)for(let _=0;_<m;_++){let M=f<0?27+E*11:367-E*11,S=x+(_+E%2*.5)*((g-x)/m);this.spartanRoot.push({x:M,y:S,side:f,rank:E,phase:_*.37+E*.9+(f>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let f of this.spartanMeshes)f.computeBoundingSphere(),f.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(f=>({name:f.name,count:f.count})),left:this.spartanRoot.filter(f=>f.side<0).length,right:this.spartanRoot.filter(f=>f.side>0).length}}arrowMesh;arrows=[];arrowDummy=new hn;arrowDir=new G;arrowUp=new G(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new hn;spearObj=new hn;buildArrows(){let t=new ye(.045,.045,1.15,5).toNonIndexed(),n=new bt(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let s=new Xt(.16,.28).toNonIndexed();s.translate(0,-.46,0);let r=s.clone();r.rotateY(Math.PI/2);let o=ei([t,n,s,r],!1),a=o.getAttribute("position"),c=new Float32Array(a.count*3),l=new Xe(3810838),h=new Xe(16761434),d=new Xe(12852772),u=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let x=0;x<a.count;x++){let g=x<u?l:x<u+p?h:d;c[x*3]=g.r,c[x*3+1]=g.g,c[x*3+2]=g.b}o.setAttribute("color",new mn(c,3));let m=new ne({vertexColors:!0,roughness:.6,side:Ut,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new nr(o,m,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(Wl),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let x=0;x<32;x++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(x,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let s=this.arrows[n];if(s.active)continue;let r=t%2===0,o=t*37%11/10-.5,a=e-40+o*150+(r?0:25);s.active=!0,s.t=-t*.045,s.dur=.95+t%3*.08,s.x0=r?40:354,s.x1=r?350:44,s.y0=a,s.z0=1.3,s.z1=.35,s.h=3.4+t%4*.35,s.y1=a-70-o*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let s=0;s<this.arrows.length;s++){let r=this.arrows[s];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let o=r.t/r.dur;if(o>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let a=r.y1,c=u=>Ci(r.x0+(r.x1-r.x0)*u),l=u=>Pi(r.y0+(a-r.y0)*u),h=u=>r.z0+(r.z1-r.z0)*u+r.h*4*u*(1-u),d=Math.min(1,o+.02);this.arrowDir.set(c(d)-c(o),h(d)-h(o),l(d)-l(o)).normalize(),t.position.set(c(o),h(o),l(o)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,s=1/60){let r=this.spartanDummy,o=1.55,a=0,c=1700;for(let x of t)x.dead||x.y>1500&&x.y<1930&&(x.x<110||x.x>284)&&(a=1,c=x.y);this.shellTimer+=s;let l=this.shellTimer%11<3.2?1:0,h=Math.max(a,l,n>.05?1:0),d=this.shellAmt;this.shellAmt+=(h-this.shellAmt)*Math.min(1,s*5),this.arrowVolleyCd-=s,h>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(a?c:1700),this.arrowVolleyCd=1.35);let u=this.shellAmt,p=this.shieldObj,m=this.spearObj;for(let x=0;x<this.spartanRoot.length;x++){let g=this.spartanRoot[x],f=0;for(let F of t){if(F.dead||!(g.side<0?F.x<120:F.x>274))continue;let q=g.y-F.y,L=Math.exp(-(q*q)/9800);L>f&&(f=L)}f*=.55+.45*a;let E=Math.sin(e*1.8+g.phase*.15),_=g.side<0?1:-1,M=f*(1-g.rank*.12),S=g.rank===4,b=S?u*.22:u*.05;r.position.set(Ci(g.x+_*M*7),E*.012+M*.05,Pi(g.y-M*9)),r.rotation.set(-M*.32,g.side<0?Math.PI/2:-Math.PI/2,_*E*.02),r.scale.set(o,o*(1+E*.015)*(1-b),o),r.updateMatrix();let y=g.side<0?0:1;for(let F=0;F<2;F++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[F][y]),this.spartanMeshes[F].setMatrixAt(x,this.spartanPart);S?(p.position.set(0,.55-u*.04,.2+u*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+u*.12)):(p.position.set(0,.55+u*.62,.2-u*.18),p.rotation.set(Math.PI/2-u*(Math.PI/2),0,0),p.scale.setScalar(1+u*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(x,this.spartanPart);let v=e*11-g.y*.02+g.rank*.6,I=Math.max(u,f)*Math.max(0,Math.sin(v)),T=I*I,O=g.side<0?.14:-.14;m.position.set(O,.55+T*.02,.02+T*.42),m.rotation.set(-.12-(1-u)*0+u*1.25-T*.1,0,(F=>F<0?-.42*(1-u):.42*(1-u))(g.side)),m.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,m.matrix),this.spartanMeshes[3].setMatrixAt(x,this.spartanPart)}for(let x of this.spartanMeshes)x.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(a*.25,n,u*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(s)}update(e,t,n=0){let s=e.time;for(let o of this.anim)o(s,t);for(let o of this.mist){let a=(s*.35+o.phase)%1;o.mesh.position.set(o.base.x+Math.sin(s*.9+o.phase*6)*o.drift,o.base.y+a*o.rise,o.base.z);let c=o.size*(.6+a*.8);o.mesh.scale.set(c,c,1),o.mesh.quaternion.copy(this.camera.quaternion);let l=Math.sin(a*Math.PI);o.mat.opacity=l*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let o of e.balls)o.dead||Math.abs(o.y-this.fountainPos.y)<90&&o.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(s,e.balls,n,t)}};var Of=.05,_r=i=>(i-420*.5)*Of,qh=i=>(i-2500*.5)*Of;function CE(i){let e=i.toLowerCase();return e.includes("shade")?"shade":e.includes("cerberus")||e.includes("hound")?"hound":e.includes("serpent")||e.includes("hydra")?"serpent":e.includes("cyclops")?"cyclops":e.includes("harpy")?"harpy":e.includes("bull")||e.includes("minotaur")||e.includes("talos")?"bull":e.includes("gorgon")||e.includes("medusa")?"gorgon":e.includes("titan")?"brute":"guardian"}var PE=[8084735,3127039,16730666,16769658,16758579,13162751,16742938,10473727,14191871,16773536],Uf=6,sc=class{scene;root=new $e;slots=[];flashMat;gSphere=new we(1,14,10);gSphereLo=new we(1,10,8);gCone=new bt(1,1,8);gCyl=new ye(1,1,1,10);gBox=new Ue(1,1,1);gRing=new lo(.78,1,28);gate=new $e;gateBarrier;gateBarrierMat;gateGoldMat;gateShards=[];gateWasOpen=!1;gateOpenAnim=0;heroAura;heroAuraMat;heroRing;heroRingMat;heroMat;tail=[];tailMats=[];hist=[];onEnemyDeath=null;onGateShatter=null;constructor(e){this.scene=e,this.scene.add(this.root),this.root.visible=!1,this.flashMat=new Mt({color:16777215,toneMapped:!1});for(let t=0;t<Uf;t++)this.slots.push(this.buildMonster());this.buildGate(),this.buildHero()}mkPart(e,t,n,s,r,o,a,c,l,h,d=0,u=0,p=0){let m=new A(t,n);return m.position.set(r,o,a),m.scale.set(c,l,h),m.rotation.set(d,u,p),m.castShadow=!1,m.receiveShadow=!1,e.add(m),s.push({mesh:m,base:n}),m}buildMonster(){let e=new $e;e.visible=!1,this.root.add(e);let t=[],n=new ne({color:6975632,roughness:.5,metalness:.2,emissive:new Xe(2236996),emissiveIntensity:.45}),s=new ne({color:14201434,roughness:.35,metalness:.7,emissive:new Xe(5913096),emissiveIntensity:.5}),r=new Mt({color:16726843,toneMapped:!1}),o=new ne({color:10475775,roughness:.4,metalness:0,emissive:new Xe(5224703),emissiveIntensity:1.8,transparent:!0,opacity:.86,depthWrite:!1}),a=this.mkPart.bind(this),c=new Mt({color:16731498,transparent:!0,opacity:.7,blending:Bt,depthWrite:!1,toneMapped:!1,side:Ut}),l=new A(this.gRing,c);l.rotation.x=-Math.PI/2,l.position.y=.06,e.add(l);let h=new $e;a(h,this.gCone,o,t,0,.75,0,.62,1.5,.62),a(h,this.gSphere,o,t,0,1.45,0,.46,.5,.46),a(h,this.gSphereLo,r,t,-.16,1.5,.38,.08,.1,.06),a(h,this.gSphereLo,r,t,.16,1.5,.38,.08,.1,.06),a(h,this.gCone,o,t,-.5,.95,0,.16,.7,.16,0,0,.9),a(h,this.gCone,o,t,.5,.95,0,.16,.7,.16,0,0,-.9),e.add(h);let d=new $e;a(d,this.gSphere,n,t,0,.72,-.1,.55,.46,.85);for(let[F,N]of[[-.32,.42],[.32,.42],[-.32,-.6],[.32,-.6]])a(d,this.gCyl,n,t,F,.3,N,.12,.6,.12);a(d,this.gCone,n,t,0,1,-.95,.1,.8,.1,-.9,0,0);let u=(F,N,q,L,k)=>{a(F,this.gSphere,n,t,N,q,L,.34*k,.32*k,.36*k),a(F,this.gBox,n,t,N,q-.08*k,L+.36*k,.34*k,.2*k,.42*k),a(F,this.gCone,s,t,N-.2*k,q+.32*k,L-.05*k,.1*k,.34*k,.08*k),a(F,this.gCone,s,t,N+.2*k,q+.32*k,L-.05*k,.1*k,.34*k,.08*k),a(F,this.gSphereLo,r,t,N-.14*k,q+.06*k,L+.3*k,.06*k,.06*k,.05*k),a(F,this.gSphereLo,r,t,N+.14*k,q+.06*k,L+.3*k,.06*k,.06*k,.05*k)},p=new $e;u(p,0,1.05,.72,1),d.add(p);let m=new $e;u(m,0,1.2,.72,1),u(m,-.52,1.02,.6,.85),u(m,.52,1.02,.6,.85),d.add(m),e.add(d);let x=new $e,g=new A(new vt(.62,.2,8,20),n);g.rotation.x=Math.PI/2,g.position.y=.22,x.add(g),t.push({mesh:g,base:n});let f=new A(new vt(.4,.17,8,18),n);f.rotation.x=Math.PI/2,f.position.y=.52,x.add(f),t.push({mesh:f,base:n});let E=[],_=(F,N)=>{let q=new $e;a(q,this.gCyl,n,t,F*.5,1.05,.05,.15,1.1,.15,.1,0,-N),a(q,this.gSphere,n,t,F,1.62,.18,.26,.22,.4),a(q,this.gCone,s,t,F,1.86,.02,.12,.3,.12,-.3,0,0),a(q,this.gSphereLo,r,t,F-.12,1.68,.46,.06,.06,.05),a(q,this.gSphereLo,r,t,F+.12,1.68,.46,.06,.06,.05),x.add(q),E.push(q)};_(0,0),_(-.62,.45),_(.62,-.45),_(-1.05,.8),_(1.05,-.8),e.add(x);let M=F=>{let N=new $e;return a(N,this.gCyl,n,t,-.26*F,.38,0,.17*F,.76,.17*F),a(N,this.gCyl,n,t,.26*F,.38,0,.17*F,.76,.17*F),a(N,this.gCyl,n,t,0,1.12,0,.5*F,.85,.36*F),a(N,this.gSphere,n,t,-.62*F,1.42,0,.24*F,.24*F,.24*F),a(N,this.gSphere,n,t,.62*F,1.42,0,.24*F,.24*F,.24*F),a(N,this.gCyl,n,t,-.66*F,1,.12,.15*F,.7,.15*F,.3,0,.15),a(N,this.gCyl,n,t,.66*F,1,.12,.15*F,.7,.15*F,.3,0,-.15),e.add(N),N},S=M(1.15);a(S,this.gSphere,n,t,0,1.82,.02,.36,.36,.34),a(S,this.gSphereLo,r,t,0,1.86,.32,.13,.13,.06),a(S,this.gCyl,s,t,.95,1,.2,.12,1.7,.12,.2,0,0);let b=M(1.3);a(b,this.gSphere,n,t,0,1.95,.02,.36,.38,.34),a(b,this.gSphereLo,r,t,-.13,1.98,.32,.06,.06,.05),a(b,this.gSphereLo,r,t,.13,1.98,.32,.06,.06,.05),a(b,this.gBox,s,t,0,1.5,.42,.9,.18,.08);let y=M(1);a(y,this.gSphere,n,t,0,1.78,.02,.3,.32,.3),a(y,this.gSphere,s,t,0,1.86,0,.33,.3,.33),a(y,this.gBox,s,t,0,2.12,0,.08,.26,.5),a(y,this.gSphereLo,r,t,-.1,1.78,.29,.05,.05,.04),a(y,this.gSphereLo,r,t,.1,1.78,.29,.05,.05,.04);let v=new A(new ye(.42,.42,.08,16),s);v.rotation.x=Math.PI/2,v.position.set(-.78,1,.42),y.add(v),t.push({mesh:v,base:s}),a(y,this.gCyl,s,t,.8,1.25,.3,.05,1.9,.05,.1,0,0);let I=M(.85);a(I,this.gSphere,n,t,0,1.7,.02,.3,.32,.3),a(I,this.gSphereLo,r,t,-.1,1.72,.28,.06,.06,.05),a(I,this.gSphereLo,r,t,.1,1.72,.28,.06,.06,.05);for(let F=0;F<6;F++){let N=F/6*Math.PI*2;a(I,this.gCone,s,t,Math.cos(N)*.3,1.95,Math.sin(N)*.3-.05,.07,.42,.07,Math.sin(N)*.6,0,-Math.cos(N)*.6)}let T=new $e;a(T,this.gSphere,n,t,0,.95,-.15,.6,.55,.95);for(let[F,N]of[[-.36,.45],[.36,.45],[-.36,-.7],[.36,-.7]])a(T,this.gCyl,n,t,F,.36,N,.15,.72,.15);a(T,this.gSphere,n,t,0,1.25,.78,.36,.36,.42),a(T,this.gBox,n,t,0,1.08,1.12,.36,.26,.36),a(T,this.gCone,s,t,-.42,1.5,.72,.09,.6,.09,0,0,1),a(T,this.gCone,s,t,.42,1.5,.72,.09,.6,.09,0,0,-1),a(T,this.gSphereLo,r,t,-.18,1.32,1.1,.06,.06,.05),a(T,this.gSphereLo,r,t,.18,1.32,1.1,.06,.06,.05),e.add(T);let O=new $e;return a(O,this.gCone,n,t,0,.8,0,.36,1.3,.36),a(O,this.gSphere,n,t,0,1.55,.05,.26,.28,.26),a(O,this.gSphereLo,r,t,-.09,1.58,.27,.05,.05,.04),a(O,this.gSphereLo,r,t,.09,1.58,.27,.05,.05,.04),a(O,this.gCone,s,t,0,1.5,.32,.06,.26,.06,Math.PI/2,0,0),a(O,this.gBox,n,t,-.75,1.35,-.1,1.1,.06,.5,0,0,.45),a(O,this.gBox,n,t,.75,1.35,-.1,1.1,.06,.5,0,0,-.45),e.add(O),{group:e,parts:t,shade:h,hound:d,serpent:x,cyclops:S,harpy:O,bull:T,gorgon:I,brute:b,guardian:y,heads3:m,heads1:p,serpentHeads:E,ring:l,ringMat:c,bodyMat:n,accentMat:s,eyeMat:r,shadeMat:o,lastId:-1,wasAlive:!1}}buildGate(){this.root.add(this.gate),this.gateGoldMat=new ne({color:15777866,roughness:.25,metalness:.85,emissive:new Xe(9067016),emissiveIntensity:.7});let e=new ne({color:9069600,roughness:.4,metalness:.7}),t=_r(24),n=_r(370);for(let l of[t,n]){let h=new A(this.gBox,e);h.scale.set(1.3,.5,1.3),h.position.set(l,.25,0),this.gate.add(h);let d=new A(this.gCyl,this.gateGoldMat);d.scale.set(.62,4.2,.62),d.position.set(l,2.4,0),this.gate.add(d);let u=new A(this.gBox,this.gateGoldMat);u.scale.set(1.2,.35,1.2),u.position.set(l,4.65,0),this.gate.add(u);let p=new A(this.gSphereLo,new Mt({color:16773296,toneMapped:!1}));p.scale.setScalar(.36),p.position.set(l,5.1,0),this.gate.add(p)}let s=new A(this.gBox,this.gateGoldMat);s.scale.set(n-t+1.3,.55,.8),s.position.set((t+n)*.5,4.75,0),this.gate.add(s);let r=new A(this.gCone,this.gateGoldMat);r.scale.set(1.6,.9,.5),r.position.set((t+n)*.5,5.45,0),this.gate.add(r),this.gateBarrierMat=new Mt({color:16764757,transparent:!0,opacity:.42,blending:Bt,depthWrite:!1,side:Ut,toneMapped:!1}),this.gateBarrier=new A(new Xt(n-t,4.2,1,1),this.gateBarrierMat),this.gateBarrier.position.set((t+n)*.5,2.3,0),this.gate.add(this.gateBarrier);let o=new Mt({color:16774080,transparent:!0,opacity:.75,blending:Bt,depthWrite:!1,toneMapped:!1}),a=new $e;for(let l=1;l<12;l++){let h=new A(this.gBox,o);h.scale.set(.07,4.2,.07),h.position.set(t+(n-t)*l/12,2.3,.02),a.add(h)}this.gateBarrier.add(a.children.length?new $e:new $e);for(let l of[...a.children])this.gateBarrier.add(l);this.gateBarrier.userData.bars=o;let c=new Mt({color:16767082,transparent:!0,opacity:.9,toneMapped:!1});for(let l=0;l<14;l++){let h=new A(this.gBox,c.clone());h.scale.set(.5,.35,.12),h.visible=!1,this.gate.add(h),this.gateShards.push({mesh:h,vx:0,vy:0,vz:0,rx:0})}this.gate.visible=!1}buildHero(){this.heroMat=new ne({color:16765527,roughness:.25,metalness:.2,emissive:new Xe(16756768),emissiveIntensity:1.35}),this.heroAuraMat=new Mt({color:7333631,transparent:!0,opacity:.32,blending:Bt,depthWrite:!1,toneMapped:!1}),this.heroAura=new A(this.gSphereLo,this.heroAuraMat),this.heroAura.visible=!1,this.scene.add(this.heroAura),this.heroRingMat=new Mt({color:16769162,transparent:!0,opacity:.85,blending:Bt,depthWrite:!1,toneMapped:!1,side:Ut}),this.heroRing=new A(new vt(.78,.07,6,28),this.heroRingMat),this.heroRing.rotation.x=Math.PI/2,this.heroRing.visible=!1,this.scene.add(this.heroRing);for(let e=0;e<7;e++){let t=new Mt({color:e<3?16765802:7333631,transparent:!0,opacity:0,blending:Bt,depthWrite:!1,toneMapped:!1}),n=new A(this.gSphereLo,t);n.visible=!1,this.scene.add(n),this.tail.push(n),this.tailMats.push(t)}}heroMaterial(){return this.heroMat}hideHero(){this.heroAura.visible=!1,this.heroRing.visible=!1;for(let e of this.tail)e.visible=!1;this.hist.length=0}update(e,t,n,s){let r=!!e&&e.active;if(this.root.visible=r,!r||!e){this.hideHero();for(let a of this.slots)a.lastId=-1,a.wasAlive=!1;this.gateWasOpen=!1;return}for(let a=0;a<Uf;a++){let c=this.slots[a],l=e.enemies[a];if(!l){c.group.visible=!1,c.lastId=-1,c.wasAlive=!1;continue}c.lastId!==l.id&&(c.lastId=l.id,c.wasAlive=l.alive),c.wasAlive&&!l.alive&&this.onEnemyDeath&&this.onEnemyDeath(l.x,l.y,l.boss),c.wasAlive=l.alive;let h=!l.alive&&l.deathT>0;if(!l.alive&&!h){c.group.visible=!1;continue}c.group.visible=!0;let d=CE(l.name);if(c.shade.visible=d==="shade",c.hound.visible=d==="hound",c.serpent.visible=d==="serpent",c.cyclops.visible=d==="cyclops",c.harpy.visible=d==="harpy",c.bull.visible=d==="bull",c.gorgon.visible=d==="gorgon",c.brute.visible=d==="brute",c.guardian.visible=d==="guardian",d==="hound"){let M=l.name.toLowerCase().includes("cerberus");c.heads3.visible=M,c.heads1.visible=!M}if(d==="serpent"){let M=l.name.toLowerCase().includes("hydra");c.serpentHeads.forEach((S,b)=>{S.visible=b===0||M||l.boss&&b<3})}let u=PE[Math.max(0,Math.min(9,e.floor-1))];d==="shade"?c.bodyMat.color.setHex(2766160):(c.bodyMat.color.setHex(l.boss?9067128:7107478),c.bodyMat.emissive.setHex(u).multiplyScalar(l.boss?.55:.38)),c.shadeMat.emissive.setHex(u).lerp(new Xe(6737151),.5);let p=l.onBumper?.95:0,m=Math.sin(l.bob)*(d==="shade"||d==="harpy"?.22:.07),x=d==="shade"?.35:d==="harpy"?.45:0,g=l.boss?2:1.5,f=0,E=l.flash;if(h){let M=l.deathT/.7;g*=.35+.65*M,f=(1-M)*1.6,c.group.rotation.y=(1-M)*5,E=Math.max(E,M>.6?1:0)}else c.group.rotation.y=Math.sin(t*.8+l.id)*.18;c.group.position.set(_r(l.x),p+x+m+f,qh(l.y)),c.group.scale.setScalar(g),c.group.scale.y=g*(1+Math.sin(l.bob*.9)*.035);let _=E>.05;for(let M of c.parts)M.mesh.material=_?this.flashMat:M.base;c.ringMat.color.setHex(l.boss?16726876:u),c.ringMat.opacity=h?.7*(l.deathT/.7):.55+.25*Math.sin(l.bob)+E*.4,c.ring.scale.setScalar(l.onBumper?1.25:1.05),c.ring.position.y=.06-p/Math.max(.01,g)+(l.onBumper?.02:0)}if(this.gate.visible=!0,this.gate.position.set(0,0,qh(e.gateY)),!this.gateWasOpen&&e.gateOpen&&this.onGateShatter&&this.onGateShatter(e.gateY),this.gateWasOpen&&!e.gateOpen){this.gateOpenAnim=0;for(let a of this.gateShards)a.mesh.visible=!1}e.gateOpen||(this.gateOpenAnim=0),this.gateWasOpen=e.gateOpen;let o=.5+.5*Math.sin(t*5);if(this.gateGoldMat.emissiveIntensity=e.gateOpen?1.4+o*.4:.6+o*.3,!e.gateOpen)this.gateBarrier.visible=!0,this.gateBarrier.scale.set(1,1,1),this.gateBarrier.position.y=2.3,this.gateBarrierMat.opacity=.32+o*.18,this.gateBarrierMat.color.setHex(16764757);else{this.gateOpenAnim=Math.min(1,this.gateOpenAnim+n*1.6);let a=this.gateOpenAnim;if(this.gateBarrier.scale.set(1,Math.max(.001,1-a),1),this.gateBarrier.position.y=2.3*(1-a),this.gateBarrierMat.opacity=.5*(1-a),this.gateBarrier.visible=a<1,a<1){let c=_r(24),l=_r(370);this.gateShards.forEach((h,d)=>{!h.mesh.visible&&a<.08&&(h.mesh.visible=!0,h.mesh.position.set(c+(l-c)*(d+.5)/14,.6+d%4*1,0),h.vx=(Math.random()-.5)*5,h.vy=2+Math.random()*4,h.vz=(Math.random()-.5)*4,h.rx=(Math.random()-.5)*10),h.mesh.visible&&(h.vy-=14*n,h.mesh.position.x+=h.vx*n,h.mesh.position.y+=h.vy*n,h.mesh.position.z+=h.vz*n,h.mesh.rotation.x+=h.rx*n,h.mesh.rotation.z+=h.rx*.7*n,h.mesh.material.opacity=.9*(1-a),h.mesh.position.y<.05&&(h.mesh.visible=!1))})}else for(let c of this.gateShards)c.mesh.visible=!1}if(s&&s.visible){let a=_r(s.x),c=qh(s.y),l=s.liftY,h=Math.hypot(s.vx,s.vy),d=e.dashReady,u=e.fury,m=.5+.5*Math.sin(t*(u?11:d?7:3));this.heroMat.emissive.setHex(u?16730650:16754726),this.heroMat.emissiveIntensity=.85+m*(u?1.1:d?.8:.3),this.heroAura.visible=!1,this.heroAura.position.set(a,l,c),this.heroAura.scale.setScalar(.78+m*(d||u?.22:.1)),this.heroAuraMat.color.setHex(u?16742970:d?9433343:7330047),this.heroAuraMat.opacity=.25+m*(d||u?.3:.12),this.heroRing.visible=!0,this.heroRing.position.set(a,l,c),this.heroRing.rotation.z=t*(d?3.2:1.4),this.heroRing.scale.setScalar(1+m*.08),this.heroRingMat.color.setHex(u?16738858:16769162),this.heroRingMat.opacity=.6+m*.35;let x=this.hist[0];(!x||Math.hypot(x.x-a,x.z-c)>.08)&&this.hist.unshift({x:a,y:l,z:c}),this.hist.length>40&&(this.hist.length=40);let g=h>60;for(let f=0;f<this.tail.length;f++){let E=this.hist[Math.min(this.hist.length-1,(f+1)*3)],_=this.tail[f];if(!E||!g||this.hist.length<3){_.visible=!1;continue}_.visible=!0,_.position.set(E.x,E.y,E.z);let M=1-f/this.tail.length;_.scale.setScalar(.42*M+.06),this.tailMats[f].opacity=.55*M*Math.min(1,h/400)}}else this.hideHero()}};var un=.05,Rt=i=>(i-420*.5)*un,Ct=i=>(i-2500*.5)*un,rc=class i{renderer;scene;camera;envRT=null;morphPrimary=new Xe(ht[0].primary);morphAccent=new Xe(ht[0].accent);morphAmbient=new Xe(ht[0].ambient);targetPrimary=new Xe(ht[0].primary);targetAccent=new Xe(ht[0].accent);targetAmbient=new Xe(ht[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Xe(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new Jl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=yo,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=pn,this.renderer.shadowMap.enabled=!1,this.scene=new Ks,this.scene.background=new Xe(395020),this.scene.fog=new Yr(461074,.0095),this.camera=new Cn(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new ic(this.scene,this.camera),this.v14=new sc(this.scene),this.v14.onEnemyDeath=(t,n,s)=>{this.spawnBurst(t,n,16765514,s?26:16,4.2),this.spawnBurst(t,n,16774344,s?12:7,5.5)},this.v14.onGateShatter=t=>{for(let n=0;n<7;n++)this.spawnBurst(42+310*n/6,t,16767082,5,5)},this.v12=new nc(this.scene)}v12;keyLight;v10;v14;camSX=0;camInit=!1;camPresetNow="high";camDebug={preset:"high",x:0,y:0,z:0,fov:45,pitchDeg:0,lookZ:0};ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");n(o,e,t);let a=new Gi(r);return s&&(a.colorSpace=pn),a.wrapS=Wn,a.wrapT=Wn,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(o,a,c)=>{let l=o.createImageData(a,c),h=12345,d=()=>(h=h*16807%2147483647,h/2147483647);for(let u=0;u<c;u++){let p=r?Math.sin(u*.35)*r+Math.sin(u*1.7)*r*.5:0;for(let m=0;m<a;m++){let x=(d()-.5)*n*s+p,g=(u*a+m)*4;l.data[g]=Math.max(0,Math.min(255,t[0]+x)),l.data[g+1]=Math.max(0,Math.min(255,t[1]+x)),l.data[g+2]=Math.max(0,Math.min(255,t[2]+x)),l.data[g+3]=255}}o.putImageData(l,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let o=0;o<160;o++){let a=r()*t,c=20+r()*50;e.strokeStyle="rgba("+Math.round(c+30)+","+Math.round(c*.62+12)+","+Math.round(c*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(a,0);for(let l=0;l<=n;l+=16)e.lineTo(a+Math.sin(l*.02+o)*3+Math.sin(l*.007+o*2)*5,l);e.stroke()}for(let o=0;o<4;o++){let a=r()*t,c=r()*n,l=e.createRadialGradient(a,c,1,a,c,14);l.addColorStop(0,"rgba(10,5,2,0.8)"),l.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=l,e.fillRect(a-16,c-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,o)=>{s.clearRect(0,0,r,o);let a=s.createLinearGradient(0,0,r,o);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.3,"rgba(255,255,255,0)"),a.addColorStop(.4,"rgba(220,235,255,0.16)"),a.addColorStop(.46,"rgba(255,255,255,0.05)"),a.addColorStop(.52,"rgba(255,250,235,0.20)"),a.addColorStop(.6,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=a,s.fillRect(0,0,r,o);let c=s.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(180,210,255,0.10)"),c.addColorStop(.12,"rgba(180,210,255,0)"),c.addColorStop(.88,"rgba(180,210,255,0)"),c.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=c,s.fillRect(0,0,r,o)});e.wrapS=Vn,e.wrapT=Vn;let t=new Mt({map:e,transparent:!0,opacity:.85,blending:Bt,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new A(new Xt(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let o=r;(o.transparent||o.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new xr(this.renderer);e.compileEquirectangularShader();let t=new Ks;t.background=new Xe(723986);let n=(s,r,o,a,c,l,h,d,u)=>{let p=new Xe(s).multiplyScalar(r),m=new A(new Xt(o,a),new Mt({color:p,side:Ut}));m.position.set(c,l,h),m.rotation.set(d,u,0),t.add(m)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new uo(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new go(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new _i(ht[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new _i(ht[0].accent,16,44,1.6),this.rimLightR=new _i(ht[0].primary,16,44,1.6),this.summitLight=new _i(16769696,30,38,1.5),this.summitLight.position.set(Rt(197),11,Ct(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*un,t=2500*un,s=new ho().load("./playfield.jpg?v=9");s.colorSpace=pn,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new ne({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),o=new A(new Xt(e,t),r);o.rotation.x=-Math.PI/2,this.scene.add(o);let a=this.woodTexture();a.repeat.set(1,6);let c=new ne({color:4862498,map:a,roughness:.48,metalness:.05}),l=new ne({color:14923865,roughness:.24,metalness:.88}),h=new Ue(1.1,2.3,t+2.2),d=new A(h,c);d.position.set(Rt(22)-.65,.95,0),this.scene.add(d);let u=new A(h,c);u.position.set(Rt(404)+.65,.95,0),this.scene.add(u);let p=new Ue(.45,.22,t+2.2),m=new A(p,l);m.position.set(Rt(22)-.55,2.15,0),this.scene.add(m);let x=new A(p,l);x.position.set(Rt(404)+.55,2.15,0),this.scene.add(x),this.neonStripMat=new ne({color:ht[0].primary,emissive:new Xe(ht[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let g=new Ue(.18,.3,t),f=new A(g,this.neonStripMat);f.position.set(Rt(22)-.04,.82,0),this.scene.add(f);let E=new A(g,this.neonStripMat);E.position.set(Rt(404)+.04,.82,0),this.scene.add(E);for(let M=0;M<ht.length;M++){let S=ht[M],b=new ne({color:S.primary,emissive:new Xe(S.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),S.level>1&&S.level<10){let y=new A(new Ue(338*un,.05,.16),b);y.position.set(Rt(394*.5),.03,Ct(S.yBot)),this.scene.add(y);let v=new ye(.24,.34,1.2,8),I=new A(v,b);I.position.set(Rt(28),.62,Ct(S.yBot)),this.scene.add(I);let T=new A(v,b);T.position.set(Rt(366),.62,Ct(S.yBot)),this.scene.add(T)}}let _=new A(new Ue(e+1.2,.5,4),new ne({color:3811356,map:a,roughness:.45,metalness:.05}));_.position.set(0,.2,Ct(2528)),this.scene.add(_)}buildWallsAndRails(){let e=new ne({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new ne({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new ne({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new ne({color:15262418,roughness:.7,metalness:0}),r=new ne({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),o=new Set,a=(l,h)=>{let d=Math.round(l)+","+Math.round(h);if(o.has(d))return;o.add(d);let u=Rt(l),p=Ct(h),m=new A(new ye(.07,.07,1,10),e);m.position.set(u,.5,p);let x=new A(new vt(.15,.075,8,16),s);x.rotation.x=Math.PI/2,x.position.set(u,.42,p);let g=new A(new we(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);g.position.set(u,1,p),this.scene.add(m,x,g)};for(let l=0;l<4;l++){let h=l<2?ht[0].primary:ht[8].primary;this.slingMats.push(new ne({color:h,emissive:new Xe(h),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let l of Oo){let h=(l.x2-l.x1)*un,d=(l.y2-l.y1)*un,u=Math.hypot(h,d);if(u<.01)continue;let p=Rt((l.x1+l.x2)*.5),m=Ct((l.y1+l.y2)*.5),x=Math.atan2(d,h),g=e,f=.85,E=.22;l.kind==="guide"?(g=t,f=.72,E=.24):l.kind==="lane"?(g=n,f=.95,E=.24):l.kind==="sling"?(g=l.sling&&l.slingId!==void 0?this.slingMats[l.slingId]:t,f=.82,E=l.sling?.28:.22):l.kind==="outer"&&(g=e,f=1.05,E=.26);let _=l.kind==="outer"?.12:E*.5,M=new A(new ye(_,_,u,10),g);M.rotation.z=Math.PI/2,M.rotation.y=-x,M.position.set(p,Math.max(f*.55,_+.28),m),this.scene.add(M),l.kind!=="sling"&&u>.35&&(a(l.x1,l.y1),a(l.x2,l.y2))}let c=(l,h)=>{let d=new es;d.moveTo(Rt(l[0][0]),-Ct(l[0][1]));for(let m=1;m<l.length;m++)d.lineTo(Rt(l[m][0]),-Ct(l[m][1]));d.closePath();let u=new ts(d,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});u.rotateX(-Math.PI/2);let p=new A(u,new ne({color:1972520,emissive:new Xe(h),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};c([[66,2208],[66,2266],[108,2292]],ht[0].primary),c([[328,2208],[328,2266],[286,2292]],ht[0].primary),c([[68,258],[68,310],[108,334]],ht[8].primary),c([[326,258],[326,310],[286,334]],ht[8].primary)}buildFlippers(){this.flipperCoreMat=new ne({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new ne({color:11739164,roughness:.72,metalness:0}),n=new ne({color:14212580,roughness:.22,metalness:.95}),s=new ne({color:3816772,roughness:.4,metalness:.8});for(let r of Hi){let o=new $e;o.position.set(Rt(r.px),.45,Ct(r.py));let a=r.len*un,c=r.rBase*un,l=r.rTip*un,h=_=>{let M=c+_,S=l+_,b=new es;return b.absarc(0,0,M,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(a,-S),b.absarc(a,0,S,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},d=new ts(h(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});d.rotateX(Math.PI/2);let u=new A(d,t);u.position.y=.31,o.add(u);let p=new ts(h(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let m=new A(p,e);m.position.y=.4,o.add(m);let x=new A(new Ue(a*.7,.035,l*.55),new ne({color:14273972,roughness:.45}));x.position.set(a*.46,.455,0),o.add(x);let g=new A(new ye(c*.4,c*.4,.14,18),n);g.position.set(0,.47,0),o.add(g);let f=new A(new Ue(c*.62,.03,.045),s);f.position.set(0,.545,0),o.add(f);let E=new A(new ye(c*.56,c*.56,.03,18),n);E.position.set(0,.41,0),o.add(E),o.rotation.y=-r.restAngle,this.scene.add(o),this.flipperGroups.push(o)}}buildBumpers(){let e=new ne({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new ne({color:13226202,roughness:.25,metalness:.9}),n=new ne({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of di){let r=ht[s.realm-1],o=new Xe(r.primary),a=new Xe(r.primary).lerp(new Xe(r.accent),.35),c=s.r*un,l=new $e;l.position.set(Rt(s.x),0,Ct(s.y));let h=new A(new ye(c*1.12,c*1.16,.08,28),t);h.position.y=.04,l.add(h);let d=new ne({color:o,emissive:o,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(d);let u=new A(new vt(c*.98,.07,8,30),d);u.rotation.x=Math.PI/2,u.position.y=.11,l.add(u);let p=new A(new ye(c*.8,c*1.02,.34,28,1,!0),e);p.material.side=Ut,p.position.y=.27,l.add(p);let m=new ne({color:a,emissive:o,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),x=new A(new ye(c*.84,c*.8,.4,28),m);x.position.y=.62,l.add(x);let g=new A(new ye(c*.92,c*.92,.05,28),n);g.position.y=.845,l.add(g);let f=new ne({color:new Xe(r.accent).lerp(a,.4),emissive:o,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),E=new A(new we(c*.8,28,14,0,Math.PI*2,0,Math.PI*.42),f);E.scale.y=.55,E.position.y=.86,l.add(E);let _=new A(new ye(c*.3,c*.34,.07,20),e);_.position.y=.93,l.add(_);let M=new A(new we(c*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);M.scale.y=.35,M.position.y=.965,l.add(M),this.scene.add(l),this.bumperMeshes.push({group:l,ringMat:m,capMat:f,baseColor:o})}}buildTargets(){for(let e of fi){let t=ht[e.realm-1],n=new $e,s=.5;n.position.set(Rt(e.x),s,Ct(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let o=new ne({color:r,emissive:new Xe(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),a=new A(new Ue(e.w*un,.92,e.h*un),o);if(n.add(a),e.kind==="pegasus"){let c=new ne({color:16777215,emissive:new Xe(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),l=new A(new Ue(.18,.7,1.3),c);l.position.set(0,.65,0),l.rotation.z=.25,n.add(l)}this.scene.add(n),this.targetMeshes.push({group:n,mat:o,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of Go){let t=ht[e.realm-1],n=new ne({color:t.primary,emissive:new Xe(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let o=e.y+e.h*.36-r*(e.h*.24),a=new A(new Ue(e.w*un*.55,.08,.2),n);a.position.set(Rt(e.x)-e.w*un*.18,.06,Ct(o)),a.rotation.y=.5,this.scene.add(a),s.push(a);let c=new A(new Ue(e.w*un*.55,.08,.2),n);c.position.set(Rt(e.x)+e.w*un*.18,.06,Ct(o)),c.rotation.y=-.5,this.scene.add(c),s.push(c)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Cr){let t=ht[e.realm-1],n=new ne({color:t.accent,emissive:new Xe(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new A(new Ue((e.x2-e.x1)*un,.34,.24),n);s.position.set(Rt((e.x1+e.x2)*.5),.22,Ct(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new ne({color:14279148,roughness:.18,metalness:.92}),t=new ne({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new A(new ye(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(Rt(776*.5),.45,Ct(2462));let n=new A(new ye(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new ne({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new ne({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new ne({color:12897494,roughness:.34,metalness:.9}),s=new ne({color:7041669,roughness:.3,metalness:.85});for(let r of qi){let o=r.points3d.map(U=>new G(Rt(U.x),U.z,Ct(U.y))),a=new bi(o,!1,"catmullrom",.35),c=new ne({color:r.color,emissive:new Xe(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(c);let l=r.kind==="express"?72:44,h=a.getPoints(l),d=[],u=[],p=[],m=new G(0,1,0);for(let U=0;U<h.length;U++){let Y=h[U],J=a.getTangent(U/l).normalize(),ce=new G().crossVectors(J,m).normalize();d.push(Y.clone().addScaledVector(ce,-.46)),u.push(Y.clone().addScaledVector(ce,.46)),p.push(Y.clone().add(new G(0,-.34,0)))}let x=r.kind==="express"?t:e,g=new A(new Qn(new bi(d),l,.06,8,!1),x),f=new A(new Qn(new bi(u),l,.06,8,!1),x);this.scene.add(g,f);let E=new Xe(r.color).lerp(new Xe(16757850),.45),_=new ne({color:E,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Ut,depthWrite:!1}),M=[],S=[];for(let U=0;U<h.length;U++){let Y=d[U],J=u[U];if(M.push(Y.x,Y.y-.4,Y.z,J.x,J.y-.4,J.z),U<h.length-1){let ce=U*2;S.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2)}}let b=new Jt;b.setAttribute("position",new _t(M,3)),b.setIndex(S),b.computeVertexNormals();let y=new A(b,_);y.renderOrder=5,this.scene.add(y);let v=new A(new Qn(new bi(p),l,.035,6,!1),c);this.scene.add(v);let I=r.kind==="express"?6:5;for(let U=2;U<h.length-2;U+=I){let Y=h[U],J=a.getTangent(U/l).normalize(),ce=Math.atan2(J.z,J.x),be=new A(new Ue(.1,.08,.98),x);if(be.position.set(Y.x,Y.y-.34,Y.z),be.rotation.y=-ce,this.scene.add(be),U%(I*2)===0&&Y.y>.8){let De=new A(new ye(.05,.06,Y.y-.3,8),n);De.position.set(Y.x,(Y.y-.3)*.5,Y.z),this.scene.add(De);let ee=new A(new Ue(.34,.04,.22),n);ee.position.set(Y.x,.02,Y.z),this.scene.add(ee)}}let T=new $e;T.position.set(Rt(r.mouthX),0,Ct(r.mouthY));let O=o[0],F=o[1],N=Math.atan2(F.z-O.z,F.x-O.x);T.rotation.y=-N+Math.PI*.5;let q=new ye(.12,.16,1.85,8),L=new A(q,e);L.position.set(-.78,.92,0);let k=new A(q,e);k.position.set(.78,.92,0);let V=new A(new vt(.78,.12,8,16,Math.PI),c);V.position.set(0,1.75,0),T.add(L,k,V),this.scene.add(T)}}buildZeusGateway(){let e=new ne({color:16052456,roughness:.25,metalness:.18}),t=new ne({color:16766822,roughness:.18,metalness:.92}),n=new ne({color:7533311,emissive:new Xe(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let o=new $e;o.position.set(Rt(r),0,Ct(252));let a=new A(new Ue(.72,.35,.72),t);a.position.y=.18;let c=new A(new ye(.24,.28,2.2,12),e);c.position.y=1.4;let l=new A(new Ue(.68,.24,.68),t);l.position.y=2.55;let h=new A(new lr(.32,0),n);h.position.y=3,o.add(a,c,l,h),this.scene.add(o)}let s=new ne({color:16771453,emissive:new Xe(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let o=new A(new Ue(1.15,.08,.22),s);o.position.set(Rt(197)-.42,.06,Ct(r)),o.rotation.y=.48;let a=new A(new Ue(1.15,.08,.22),s);a.position.set(Rt(197)+.42,.06,Ct(r)),a.rotation.y=-.48,this.scene.add(o,a)}}buildGodStatues(){let e=new ne({color:15657180,roughness:.38,metalness:.02}),t=new ne({color:15127472,roughness:.42,metalness:.02}),n=new ne({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new ne({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new ne({color:6177574,roughness:.48,metalness:.8}),o=new ne({color:5214080,roughness:.62,metalness:.45}),a=new ne({color:9274746,roughness:.85,metalness:.02}),c=new ne({color:1709336,roughness:.22,metalness:.15}),l=new ne({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),h=new ne({color:3882308,roughness:.38,metalness:.9}),d=new ne({color:3811868,roughness:.7,metalness:.1}),u=new ne({color:13616822,roughness:.7,metalness:.03}),p=new ne({color:8017196,roughness:.42,metalness:.85}),m=(x,g,f,E)=>new A(new an(Math.max(x,g),f,4,10),E);for(let x of ko){let g=ht[x.level-1],f=new $e,E=x.level===10,_=E?1.55:2.35;f.position.set(Rt(x.x),_,Ct(x.y)),f.rotation.y=x.facing;let M=new ne({color:g.accent,emissive:new Xe(g.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),S=s,b=r,y=r,v=n;x.level===1?(S=c,b=new ne({color:2365986,roughness:.75,metalness:.05}),y=c,v=r):x.level===2?(S=o,b=o,y=o,v=s):x.level===3?(S=s,b=r,y=r,v=s):x.level===4?(S=s,b=n,y=r,v=n):x.level===5?(S=t,b=e,y=n,v=n):x.level===6?(S=e,b=e,y=t,v=l):x.level===7?(S=r,b=s,y=r,v=h):x.level===8?(S=e,b=t,y=t,v=n):x.level===9?(S=e,b=new ne({color:14208998,roughness:.45,metalness:.02}),y=t,v=n):x.level===10&&(S=e,b=e,y=e,v=n);let I=E?1.7:.95,T=new A(new Ue(I*2.1,.22,I*2.1),u);T.position.y=-.62,f.add(T);let O=new A(new Ue(I*1.8,.16,I*1.8),u);O.position.y=-.43,f.add(O);let F=new A(new ye(I*.78,I*.86,.42,24),x.level===1||x.level===7?p:u);F.position.y=-.14,f.add(F);let N=new A(new vt(I*.84,.045,8,28),v);N.rotation.x=Math.PI/2,N.position.y=-.14,f.add(N);let q=new A(new vt(I*.8,.05,8,28),M);q.rotation.x=Math.PI/2,q.position.y=.08,f.add(q);let L=new $e;L.scale.setScalar(E?1.38:1.08);for(let X of[-1,1]){let $=m(.15,.13,.55,S);$.position.set(X*.17,.72,X===1?.04:-.02),L.add($);let re=m(.12,.08,.55,S);re.position.set(X*.18,.3,X===1?.06:-.03),L.add(re);let ae=new A(new Ue(.16,.08,.34),S);ae.position.set(X*.18,.05,.06),L.add(ae);let j=new A(new vt(.08,.015,6,10),v);j.rotation.x=Math.PI/2,j.position.set(X*.18,.12,0),L.add(j)}let k=new A(new we(.3,16,12),S);k.scale.set(1.05,.7,.8),k.position.y=1.08,L.add(k);let V=[new He(.24,0),new He(.27,.12),new He(.25,.28),new He(.31,.46),new He(.36,.62),new He(.34,.74),new He(.22,.82),new He(.12,.86)],U=new A(new ao(V,20),S);U.scale.z=.72,U.position.y=1.12,L.add(U);for(let X of[-1,1]){let $=new A(new we(.15,12,10),S);$.scale.set(1.1,.75,.55),$.position.set(X*.15,1.66,.17),L.add($)}let Y=new A(new we(.16,10,8),S);Y.scale.set(.9,1.2,.45),Y.position.set(0,1.36,.15),L.add(Y);let J=new A(new ye(.1,.12,.18,10),S);J.position.y=2.02,L.add(J);let ce=new A(new we(.25,18,14),S);ce.scale.set(.92,1.12,1),ce.position.y=2.28,L.add(ce);let be=new A(new we(.17,12,10),S);be.scale.set(.95,.8,.9),be.position.set(0,2.14,.06),L.add(be);let De=new A(new bt(.045,.13,6),S);De.rotation.x=Math.PI/2+.3,De.position.set(0,2.27,.25),L.add(De);let ee=new A(new Ue(.3,.05,.08),S);ee.position.set(0,2.36,.2),L.add(ee);let oe=new A(new we(.265,14,10,0,Math.PI*2,0,Math.PI*.62),y);oe.position.set(0,2.31,-.03),oe.rotation.x=-.25,L.add(oe);for(let X of[-1,1]){let $=new A(new we(.16,12,10),S);$.position.set(X*.4,1.86,0),L.add($)}let Re=m(.1,.085,.42,S);Re.position.set(-.47,1.58,.02),Re.rotation.z=.18,L.add(Re);let Ce=m(.08,.065,.4,S);Ce.position.set(-.56,1.2,.16),Ce.rotation.x=-.55,L.add(Ce);let _e=new A(new we(.085,10,8),S);_e.scale.set(.8,1.1,.6),_e.position.set(-.58,.98,.32),L.add(_e);let Oe=m(.1,.085,.4,S);Oe.position.set(.5,1.72,.05),Oe.rotation.z=-.9,L.add(Oe);let at=m(.08,.065,.42,S);at.position.set(.72,1.98,.16),at.rotation.z=-.15,L.add(at);let et=new A(new we(.085,10,8),S);if(et.position.set(.76,2.22,.2),L.add(et),x.level===6||x.level===8||x.level===9){let X=new A(new ye(.3,.5,1.75,22,1,!0),b);X.material.side=Ut,X.position.y=.95,L.add(X);let $=new A(new ye(.37,.31,.62,20,1,!0),b);$.scale.z=.8,$.position.y=1.55,L.add($);for(let ae=0;ae<10;ae++){let j=ae/10*Math.PI*2,he=new A(new ye(.025,.04,1.7,6),b);he.position.set(Math.cos(j)*.41,.95,Math.sin(j)*.41),he.rotation.z=-Math.cos(j)*.11,he.rotation.x=Math.sin(j)*.11,L.add(he)}let re=new A(new vt(.33,.035,6,20),v);re.rotation.x=Math.PI/2,re.scale.z=.82,re.position.y=1.3,L.add(re)}else{let X=new A(new ye(.32,.46,.62,18,1,!0),b);X.material.side=Ut,X.position.y=.86,L.add(X);for(let ae=0;ae<8;ae++){let j=ae/8*Math.PI*2,he=new A(new Ue(.05,.58,.06),b);he.position.set(Math.cos(j)*.4,.86,Math.sin(j)*.4),L.add(he)}let $=new A(new vt(.3,.09,8,18,Math.PI*1.1),b);$.rotation.x=Math.PI/2,$.rotation.z=.6,$.position.set(-.08,1.78,.02),$.scale.z=.8,L.add($);let re=new A(new vt(.31,.035,6,18),v);re.rotation.x=Math.PI/2,re.position.y=1.16,L.add(re)}let Be=(X,$,re,ae,j,he)=>{let Me=new A(new ye(j,j,ae,10),he);return Me.position.set(X,$,re),L.add(Me),Me};if(x.level===1){let X=new A(new we(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);X.position.set(0,2.36,-.05),X.scale.set(1,1.15,1.05),L.add(X);let $=new A(new ye(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);$.material.side=Ut,$.position.set(0,1.05,-.05),L.add($);let re=new ne({color:16726554,emissive:16722440,emissiveIntensity:3});for(let j of[-.09,.09]){let he=new A(new we(.04,8,6),re);he.position.set(j,2.3,.22),L.add(he)}Be(.78,1.55,.22,2.9,.035,r);let ae=new A(new Ue(.34,.05,.05),r);ae.position.set(.78,2.95,.22),L.add(ae);for(let j of[-.15,.15]){let he=new A(new ye(.022,.022,.42,6),r);he.position.set(.78+j,3.16,.22),L.add(he);let Me=new A(new bt(.04,.16,6),M);Me.position.set(.78+j,3.44,.22),L.add(Me)}}else if(x.level===2){let X=new A(new bt(.2,.5,10),y);X.rotation.x=Math.PI,X.position.set(0,2,.17),L.add(X);let $=new A(new vt(.24,.04,8,18),v);$.rotation.x=Math.PI/2,$.position.y=2.5,L.add($);for(let ae=0;ae<5;ae++){let j=-.9+ae*.45,he=new A(new bt(.035,.2,5),v);he.position.set(Math.sin(j)*.24,2.6,Math.cos(j)*.24),L.add(he)}Be(.78,1.6,.22,3.1,.035,v);let re=new A(new Ue(.5,.05,.05),v);re.position.set(.78,3.05,.22),L.add(re);for(let ae of[-.22,0,.22]){let j=new A(new ye(.02,.02,.36,6),v);j.position.set(.78+ae,3.24,.22),L.add(j);let he=new A(new bt(.04,.18,6),v);he.position.set(.78+ae,3.5,.22),L.add(he)}}else if(x.level===3){let X=new A(new ye(.38,.3,.7,18),s);X.scale.z=.78,X.position.y=1.55,L.add(X);let $=new A(new we(.29,16,12),s);$.scale.set(1,1.15,1.05),$.position.y=2.32,L.add($);let re=new A(new Ue(.06,.26,.06),s);re.position.set(0,2.24,.28),L.add(re);for(let nt of[-.13,.13]){let pt=new A(new Ue(.08,.24,.18),s);pt.position.set(nt,2.2,.18),L.add(pt)}let ae=new A(new Ue(.08,.12,.5),s);ae.position.set(0,2.64,-.02),L.add(ae);let j=new A(new we(.2,12,8),new ne({color:9313302,roughness:.85}));j.scale.set(.35,.9,1.9),j.position.set(0,2.78,-.06),L.add(j);let he=new A(new we(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);he.rotation.x=Math.PI/2,he.scale.z=.35,he.position.set(-.66,1.25,.34),L.add(he);let Me=new A(new we(.1,10,8),n);Me.position.set(-.66,1.25,.55),L.add(Me),Be(.8,1.7,.22,3.2,.028,r);let Ye=new A(new bt(.07,.36,8),s);Ye.position.set(.8,3.45,.22),L.add(Ye)}else if(x.level===4){let X=new A(new ye(.42,.42,.04,20),v);X.position.y=2.5,L.add(X);let $=new A(new we(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);$.position.y=2.5,L.add($);for(let ae of[-1,1]){let j=new A(new we(.16,10,6),e);j.scale.set(1.6,.25,.6),j.position.set(ae*.36,2.6,-.02),j.rotation.z=ae*-.5,L.add(j);let he=new A(new we(.08,8,6),e);he.scale.set(1.6,.25,.6),he.position.set(ae*.26,.16,-.08),L.add(he)}Be(.78,1.55,.22,2.4,.028,v);let re=new A(new we(.08,10,8),v);re.position.set(.78,2.78,.22),L.add(re);for(let ae of[-1,1]){let j=new A(new vt(.09,.022,6,12,Math.PI*1.5),v);j.position.set(.78+ae*.05,2.55,.22),j.rotation.y=ae*.6,L.add(j)}}else if(x.level===5){for(let ae=0;ae<9;ae++){let j=-.2+ae/8*(Math.PI+.4),he=new A(new bt(.035,.34,5),M);he.position.set(Math.cos(j)*.36,2.34+Math.sin(j)*.36,-.08),he.rotation.z=j-Math.PI*.5,L.add(he)}let X=new A(new vt(.25,.03,6,18),n);X.rotation.x=Math.PI/2,X.position.y=2.46,L.add(X);let $=new $e;for(let ae of[-1,1]){let j=new A(new vt(.2,.025,6,12,Math.PI),v);j.rotation.z=ae>0?-Math.PI/2:Math.PI/2,j.position.x=ae*.02,$.add(j)}let re=new A(new Ue(.42,.03,.03),v);re.position.y=.2,$.add(re);for(let ae=-2;ae<=2;ae++){let j=new A(new ye(.005,.005,.36,4),l);j.position.set(ae*.06,.02,0),$.add(j)}$.position.set(-.6,1.1,.34),L.add($)}else if(x.level===6){let X=new A(new vt(.18,.035,8,16,Math.PI*1.3),l);X.position.set(0,2.62,.02),X.rotation.z=-Math.PI*.65,L.add(X);let $=new A(new vt(.62,.028,8,20,Math.PI*1.2),v);$.position.set(.72,1.55,.3),$.rotation.z=-Math.PI*.6,L.add($);let re=new A(new ye(.006,.006,1.15,4),l);re.position.set(.5,1.55,.3),L.add(re);let ae=new A(new ye(.08,.07,.6,10),r);ae.position.set(-.2,1.6,-.28),ae.rotation.z=.4,L.add(ae)}else if(x.level===7){let X=new A(new bt(.2,.46,10),y);X.rotation.x=Math.PI,X.position.set(0,2.02,.17),L.add(X);let $=new A(new ye(.22,.27,.16,12),r);$.position.y=2.52,L.add($),Be(.78,2,.22,1.2,.03,new ne({color:5913118,roughness:.7}));let re=new A(new Ue(.5,.22,.22),h);re.position.set(.78,2.64,.22),L.add(re);let ae=new A(new Ue(.4,.3,.3),h);ae.position.set(-.72,.2,.3),L.add(ae);let j=new A(new Ue(.8,.14,.28),h);j.position.set(-.72,.42,.3),L.add(j);let he=new A(new bt(.1,.3,8),h);he.rotation.z=Math.PI/2,he.position.set(-1.22,.42,.3),L.add(he)}else if(x.level===8){let X=new A(new we(.28,16,12),n);X.scale.set(1,1.05,1.1),X.position.set(0,2.4,-.08),L.add(X);let $=new A(new we(.2,12,8),new ne({color:2838428,roughness:.8}));$.scale.set(.3,.8,1.8),$.position.set(0,2.72,-.12),L.add($);let re=new A(new ye(.5,.5,.06,24),n);re.rotation.x=Math.PI/2,re.position.set(-.66,1.2,.34),L.add(re);let ae=new A(new we(.14,10,8),r);ae.scale.z=.5,ae.position.set(-.66,1.2,.39),L.add(ae);let j=new $e,he=new A(new we(.15,12,10),t);he.scale.set(.85,1.3,.85),j.add(he);let Me=new A(new we(.11,10,8),t);Me.position.y=.2,j.add(Me);for(let Ye of[-.05,.05]){let nt=new A(new bt(.03,.08,5),t);nt.position.set(Ye,.31,0),j.add(nt);let pt=new A(new we(.03,6,6),M);pt.position.set(Ye,.21,.09),j.add(pt)}j.position.set(.74,2.36,.2),L.add(j)}else if(x.level===9){let X=new A(new ye(.27,.22,.3,16),n);X.position.y=2.62,L.add(X);let $=new A(new we(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);$.position.set(0,2.34,-.08),$.scale.set(1.05,1.1,1.1),L.add($);for(let j=-4;j<=4;j++){let he=j*.24,Me=new A(new we(.1,8,6),j%2===0?o:n);Me.scale.set(.55,2.6,.18),Me.position.set(Math.sin(he)*.62,1.95+Math.cos(he)*.36,-.34),Me.rotation.z=-he,L.add(Me);let Ye=new A(new we(.045,6,6),new ne({color:1912698,roughness:.3,metalness:.3}));Ye.position.set(Math.sin(he)*.84,1.95+Math.cos(he)*.5,-.33),L.add(Ye)}let re=Be(.78,1.5,.22,2.5,.028,n),ae=new A(new we(.09,8,6),n);ae.scale.y=1.4,ae.position.set(.78,2.8,.22),L.add(ae)}else if(x.level===10){let X=new A(new Ue(1.7,2.6,.22),e);X.position.set(0,1.4,-.62),L.add(X);let $=new A(new Ue(1.86,.18,.3),n);$.position.set(0,2.76,-.62),L.add($);for(let Me of[-1,1]){let Ye=new A(new ye(.09,.11,1.2,10),e);Ye.position.set(Me*.85,.7,-.1),L.add(Ye);let nt=new A(new we(.12,10,8),n);nt.position.set(Me*.85,1.36,-.1),L.add(nt);let pt=new A(new Ue(.16,.1,.9),e);pt.position.set(Me*.85,1.25,-.2),L.add(pt)}let re=new A(new bt(.22,.62,12),e);re.rotation.x=Math.PI,re.position.set(0,1.98,.17),L.add(re);for(let Me=0;Me<3;Me++){let Ye=new A(new we(.07,8,6),e);Ye.position.set((Me-1)*.1,1.78-(Me===1?.08:0),.2),L.add(Ye)}let ae=new A(new vt(.25,.035,6,18),n);ae.rotation.x=Math.PI/2,ae.position.y=2.48,L.add(ae);let j=new es;j.moveTo(0,.55),j.lineTo(-.16,.05),j.lineTo(-.04,.05),j.lineTo(-.14,-.55),j.lineTo(.18,.02),j.lineTo(.05,.02),j.lineTo(.16,.55),j.closePath();let he=new A(new ts(j,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),M);he.position.set(.8,2.55,.22),he.rotation.z=-.2,L.add(he)}f.add(L),this.scene.add(f),this.godStatueGroups.push({group:f,baseY:_,glowMat:M,level:x.level,fig:L})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new $e,this.zeusCrownGroup.position.set(Rt(197),1.35,Ct(66));let e=new ne({color:16771189,emissive:new Xe(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new A(new vt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=new A(new bt(.22,.95,6),e);o.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(o)}this.scene.add(this.zeusCrownGroup);let n=new ji({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let a=0;a<=10;a++)r.push(new G((s-1)*4+(Math.random()-.5)*2.2,4.5-a*.25,Ct(40+a*32)));let o=new ir(new Jt().setFromPoints(r),n.clone());this.scene.add(o),this.lightningBolts.push(o)}}buildPegasus(){this.pegasusGroup=new $e;let e=new ne({color:16183782,roughness:.32,metalness:.02}),t=new ne({color:16769658,emissive:new Xe(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new ne({color:16512746,roughness:.45,metalness:0,side:Ut}),s=new A(new an(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new A(new we(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let o=new A(new ye(.24,.38,1.05,10),e);o.position.set(0,.62,-1.05),o.rotation.x=.52,this.pegasusGroup.add(o);let a=new A(new we(.26,16,12),e);a.scale.set(.8,.8,1.5),a.position.set(0,1.02,-1.48),a.rotation.x=.32,this.pegasusGroup.add(a);let c=new A(new we(.16,12,8),e);c.scale.set(.85,.75,1.2),c.position.set(0,.9,-1.82),this.pegasusGroup.add(c);for(let g of[-1,1]){let f=new A(new bt(.06,.24,6),e);f.position.set(g*.12,1.3,-1.36),f.rotation.x=-.2,this.pegasusGroup.add(f);let E=new A(new we(.035,8,6),new ne({color:2760984,roughness:.2}));E.position.set(g*.19,1.08,-1.55),this.pegasusGroup.add(E)}for(let g=0;g<5;g++){let f=new A(new we(.12,8,6),g%2?t:e);f.scale.set(.45,1.6,.9),f.position.set(0,.95-g*.1,-.72-g*.12),f.rotation.x=.7,this.pegasusGroup.add(f)}let l=new ye(.1,.08,.85,8),h=new ye(.09,.11,.16,8),d=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[g,f,E,_]of d){let M=new A(l,e);M.position.set(g,f,E),M.rotation.x=_;let S=new A(h,t);S.position.y=-.44,M.add(S),this.pegasusGroup.add(M)}this.pegasusTail=new $e,this.pegasusTail.position.set(0,.1,.92);let u=new A(new we(.22,10,8),e);u.scale.set(.8,.7,3.2),u.rotation.x=Math.PI*.62,u.position.set(0,-.18,.62),this.pegasusTail.add(u),this.pegasusGroup.add(this.pegasusTail);let p=g=>{let f=new $e;f.position.set(g*.36,.36,-.25);for(let M=0;M<4;M++){let S=1.65-M*.14,b=new A(new we(.5,10,6),n);b.scale.set(S,.07,.36),b.position.set(g*(S*.5),0,M*.28-.25),b.rotation.y=g*(-.12-M*.08),f.add(b)}let E=new A(new Ue(1.75,.13,.16),t);E.position.set(g*.85,.04,-.36),f.add(E);let _=new $e;_.position.set(g*1.62,0,-.2);for(let M=0;M<5;M++){let S=1.85-M*.22,b=new A(new we(.5,10,6),M===0?t:n);b.scale.set(S,.055,.3),b.position.set(g*(S*.5),0,M*.24-.15),b.rotation.y=g*(-.2-M*.12),_.add(b)}return f.add(_),this.pegasusGroup.add(f),{inner:f,outer:_}},m=p(-1),x=p(1);this.pegasusWingLInner=m.inner,this.pegasusWingLOuter=m.outer,this.pegasusWingRInner=x.inner,this.pegasusWingROuter=x.outer,this.pegasusAuraLight=new _i(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(Rt(260),3.4,Ct(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new ne({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new ne({color:16769126,emissive:new Xe(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new we(9.5*un,40,28),t=new On(9.5*un*1.15,16);t.rotateX(-Math.PI/2);let n=new Mt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new A(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let o=new A(t,n);o.position.y=.03,o.visible=!1,this.scene.add(o),this.ballShadowPool.push(o)}}placeBeam(e,t,n,s,r,o,a,c,l){let h=r-t,d=o-n,u=a-s,p=Math.max(.2,Math.hypot(h,d,u));e.visible=!0,e.position.set((t+r)/2,(n+o)/2,(s+a)/2),e.scale.set(c,p,l),e.quaternion.setFromUnitVectors(new G(0,1,0),new G(h/p,d/p,u/p))}buildGodPowerFX(){let e=(r,o)=>new Mt({color:r,transparent:!0,opacity:o,blending:Bt,depthWrite:!1,side:Ut});this.attackBeamMat=e(6221567,.9),this.attackBeam=new A(new ye(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new A(new ye(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new A(new we(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new $e;let t=new Mt({color:14221298,transparent:!0,opacity:.95,blending:Bt,depthWrite:!1}),n=new A(new ye(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new A(new bt(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new Mt({color:14089215,transparent:!0,opacity:.95,blending:Bt,depthWrite:!1}),this.attackBolt=new A(new ye(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new _i(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new Jt;t.setAttribute("position",new mn(this.powerPos,3)),t.setAttribute("pcolor",new mn(this.powerCol,3)),t.setAttribute("psize",new mn(this.powerSize,1)),t.setAttribute("palpha",new mn(this.powerAlpha,1));let n=new jn({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:Bt});this.powerPts=new $r(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(c,l)=>new Mt({color:c,transparent:!0,opacity:l,blending:Bt,depthWrite:!1,side:Ut});this.powerJetMat=new Mt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Ut}),this.powerJet=new A(new ye(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new Mt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:Bt}),this.powerJetCore=new A(new ye(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let c=0;c<4;c++){let l=s(r[c],.55-c*.06);this.powerFlameMats.push(l)}for(let c=0;c<28;c++){let l=c%4,h=new A(new bt(1,1,9,1,!0),this.powerFlameMats[l]);h.visible=!1,h.renderOrder=21+l,this.scene.add(h),this.powerFlames.push(h)}for(let c=0;c<4;c++){let l=new Mt({color:c%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Ut,blending:Bt}),h=new A(new Xt(1,.22,24,1),l);h.visible=!1,h.renderOrder=22,this.scene.add(h),this.powerRibbons.push(h),this.powerRibbonMats.push(l)}this.powerShieldMat=s(16765286,.8),this.powerShield=new A(new vt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let o=48;this.powerBoltPos=new Float32Array(o*3);let a=new Jt;a.setAttribute("position",new mn(this.powerBoltPos,3)),this.powerBoltGlowMat=new ji({color:5032191,transparent:!0,opacity:.55,blending:Bt,depthWrite:!1}),this.powerBoltGlow=new sr(a,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new ji({color:15924991,transparent:!0,opacity:1,blending:Bt,depthWrite:!1}),this.powerBoltLine=new sr(a,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new A(new ye(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,o,a){let c=r-t,l=o-n,h=a-s;e.position.set((t+r)/2,(n+o)/2,(s+a)/2),e.quaternion.setFromUnitVectors(new G(0,1,0),new G(c,l,h).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=Rt(t.originX),o=Ct(t.originY),a=n===10?5:4.4,c=Rt(t.targetX),l=Ct(t.targetY),h=1,d=t.phase==="charge",u=t.progress;!d&&(n===2||n===4||n===6)&&(c=Rt(t.projX),n===6&&(l=Ct(t.projY)));let p=d?.12:Math.min(1,.25+u*3),m=r+(c-r)*p,x=a+(h-a)*p,g=o+(l-o)*p,f=d?.8:Math.max(.2,1-Math.max(0,u-.6)*2),E=m-r,_=g-o,M=Math.max(.001,Math.hypot(E,_)),S=-_/M,b=E/M,y=i.POWER_N,v=0,I=(L,k,V,U,Y,J,ce,be)=>{v>=y||(this.powerPos[v*3]=L,this.powerPos[v*3+1]=k,this.powerPos[v*3+2]=V,this.powerCol[v*3]=U,this.powerCol[v*3+1]=Y,this.powerCol[v*3+2]=J,this.powerSize[v]=ce,this.powerAlpha[v]=be,v++)},T=(L,k)=>{let V=Math.sin(L*12.9898+k*78.233)*43758.5453;return V-Math.floor(V)},O=n===1||n===3||n===5||n===7;if(O){let k=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let U=0;U<7;U++){let Y=U/7,J=Math.min(1,(U+1.6)/7);for(let ce=0;ce<4;ce++){let be=this.powerFlames[U*4+ce],De=.8+.2*Math.sin(s*23+U*1.7+ce)+.08*Math.sin(s*41+U*3.1),ee=Math.sin(s*13+U*2.2+ce)*.18*(Y+.3),oe=r+(m-r)*Y,Re=a+(x-a)*Y+Math.sin(s*9+U)*.12,Ce=o+(g-o)*Y,_e=r+(m-r)*J,Oe=a+(x-a)*J,at=o+(g-o)*J;this.orientAlong(be,oe+S*ee,Re,Ce+b*ee,_e+S*ee,Oe,at+b*ee);let et=Math.max(.3,Math.hypot(_e-oe,Oe-Re,at-Ce)),ct=(.55+J*1.25)*(1-ce*.22)*De;be.scale.set(ct,et,ct),be.visible=p>.05}}for(let U=0;U<4;U++){this.powerFlameMats[U].opacity=(.5-U*.05)*f;let Y=new Xe(this.powerFlameMats[U].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let V=d?30:150;for(let U=0;U<V;U++){let Y=.55+T(U,1)*.6,J=(s*Y+T(U,2))%1,ce=.25+J*1.3,be=(T(U,3)-.5)*2*ce,De=(T(U,4)-.5)*2*ce,ee=J*J*(1.2+T(U,5)*2.2),oe=r+(m-r)*J+S*be*.7+De*.3,Re=o+(g-o)*J+b*be*.7,Ce=a+(x-a)*J+ee+(T(U,6)-.5)*.6,_e=1-J,Oe=n===7&&T(U,7)>.6;I(oe,Ce,Re,1,Oe?.95:.45+_e*.5,Oe?.6:.08+_e*.25,(Oe?.35:.55)+T(U,8)*.5,(.9-J*.6)*f)}if(!d&&u>.2)for(let U=0;U<40;U++){let Y=T(U,9)*Math.PI*2,J=(s*2.2+T(U,10))%1*2.6;I(c+Math.cos(Y)*J,h+J*.6+T(U,11)*1.2,l+Math.sin(Y)*J,1,.55+T(U,12)*.4,.15,.7+T(U,13)*.6,.8*f)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,a,o,m,x,g,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,a+.05,o,m,x+.05,g,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*f,this.powerJetCoreMat.opacity=.8*f);let L=d?30:170;for(let k=0;k<L;k++){let V=.8+T(k,1)*.7,U=(s*V+T(k,2))%1,Y=T(k,3)>.45,J=.3+U*1.1,ce=(T(k,4)-.5)*2*J,be=Math.sin(U*Math.PI)*(.4+T(k,5)*1),De=r+(m-r)*U+S*ce,ee=o+(g-o)*U+b*ce,oe=a+(x-a)*U+be+(T(k,6)-.5)*.5;Y?I(De,oe,ee,.92,.98,1,.5+T(k,7)*.6,(.85-U*.3)*f):I(De,oe,ee,.25,.65+T(k,8)*.25,1,.6+T(k,7)*.7,(.8-U*.3)*f)}if(!d)for(let k=0;k<50;k++){let V=T(k,9)*Math.PI*2,U=(s*1.8+T(k,10))%1,Y=U*3,J=h+Math.sin(U*Math.PI)*(1.5+T(k,11)*1.5);I(c+Math.cos(V)*Y,J,l+Math.sin(V)*Y*.8,.85,.95,1,.55+T(k,12)*.6,(1-U)*f)}}else if(n===4){let L=Math.max(.3,Math.hypot(m-r,g-o));for(let k=0;k<this.powerRibbons.length;k++){let V=this.powerRibbons[k];this.orientAlong(V,r,a-.6+k*.4,o,m,x+.2+k*.25,g),V.rotateY(Math.PI/2+k*.8+s*(3+k)),V.scale.set(L,1+k*.3,1);let U=V.geometry.getAttribute("position");for(let Y=0;Y<U.count;Y++){let J=U.getX(Y);U.setZ(Y,Math.sin(J*9+s*14+k*1.6)*.45)}U.needsUpdate=!0,V.visible=p>.05,this.powerRibbonMats[k].opacity=.5*f}for(let k=0;k<(d?20:90);k++){let V=(s*1.3+T(k,2))%1,U=V*14+k,Y=.4+V*1;I(r+(m-r)*V+Math.cos(U)*Y*S,a+(x-a)*V+Math.sin(U)*Y,o+(g-o)*V+Math.cos(U)*Y*b,.9,1,.96,.35+T(k,3)*.3,.6*f)}}else if(n===6){if(!d){this.attackArrow.visible=!0,this.attackArrow.position.set(c,1.7,l),this.attackArrow.scale.setScalar(1.6);let L=c-r,k=l-o;this.attackArrow.rotation.y=Math.atan2(-k,L)+Math.PI,this.placeBeam(this.powerArrowTrail,r,a,o,c,1.7,l,1,1),this.powerArrowTrailMat.opacity=.45*f}for(let L=0;L<(d?16:70);L++){let k=d?T(L,1)*.15:T(L,1),V=.4+.6*Math.abs(Math.sin(s*9+L));I(r+(c-r)*k+(T(L,2)-.5)*.6,a+(1.7-a)*k+(T(L,3)-.5)*.6,o+(l-o)*k+(T(L,4)-.5)*.6,.85,1,.95,.25+T(L,5)*.35,V*.8*f)}}else if(n===8){let L=Rt(197),k=Ct(525);this.powerShield.visible=!0,this.powerShield.position.set(L,.6,k+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let V=d?.5+u*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(V*1.25,V,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*f;for(let U=0;U<80;U++){let Y=Math.PI*.025+T(U,1)*Math.PI*.95,J=2.4*V+(T(U,2)-.5)*.5;I(L+Math.cos(Y)*J*1.25,.6+Math.sin(Y)*J,k+.4+(T(U,3)-.5)*.4,1,.85,.4,.3+T(U,4)*.4,(.5+.5*Math.sin(s*8+U))*f)}}else if(n===9){let L=d?r:c,k=d?o:l,V=d?a:1.8;for(let U=0;U<200;U++){let Y=T(U,1),J=Y*Math.PI*7+s*(5+T(U,2)*3)+U*.3,ce=(.3+Y*3)*(d?.5:1),be=T(U,3)>.6,De=L+Math.cos(J)*ce,ee=k+Math.sin(J)*ce,oe=V+(Y-.3)*3.2+Math.sin(s*6+U)*.15;be?I(De,oe,ee,1,.82,.35,.35+T(U,4)*.4,.85*f):I(De,oe,ee,.72,.35,1,.5+T(U,4)*.6,.8*f)}}else if(n===10){let k=Math.sin(s*47)>-.6?1:.35,V=r,U=a+2,Y=o,J=d?r+(c-r)*.2:c,ce=d?o+(l-o)*.2:l,be=d?a:h,De=0,ee=[];for(let oe=0;oe<14;oe++){let Re=(oe+1)/14,Ce=oe===13?0:1.1,_e=Math.floor(s*24),Oe=r+(J-r)*Re+(T(oe,_e)-.5)*2*Ce,at=o+(ce-o)*Re+(T(oe+50,_e)-.5)*2*Ce,et=q(a,be,Re)+(oe===13?0:(T(oe+90,_e)-.5)*.8);this.powerBoltPos[De++]=V,this.powerBoltPos[De++]=U,this.powerBoltPos[De++]=Y,this.powerBoltPos[De++]=Oe,this.powerBoltPos[De++]=et,this.powerBoltPos[De++]=at,oe>2&&oe<12&&oe%3===0&&ee.push(Oe,et,at,oe),V=Oe,U=et,Y=at}for(let oe=0;oe<ee.length&&De<this.powerBoltPos.length-12;oe+=4){let Re=ee[oe],Ce=ee[oe+1],_e=ee[oe+2],Oe=ee[oe+3];for(let at=0;at<3;at++){let et=Re+(T(Oe+at,oe)-.3)*2.2,ct=Ce-.8-T(at,Oe)*.6,Be=_e+(T(Oe+at+7,oe)-.5)*2.2;this.powerBoltPos[De++]=Re,this.powerBoltPos[De++]=Ce,this.powerBoltPos[De++]=_e,this.powerBoltPos[De++]=et,this.powerBoltPos[De++]=ct,this.powerBoltPos[De++]=Be,Re=et,Ce=ct,_e=Be}}for(;De<this.powerBoltPos.length;)this.powerBoltPos[De]=V,De++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=k*f,this.powerBoltGlowMat.opacity=.55*k*f;for(let oe=0;oe<60;oe++){let Re=T(oe,1);I(r+(J-r)*Re+(T(oe,2)-.5)*2.4,q(a,be,Re)+(T(oe,3)-.5)*2,o+(ce-o)*Re+(T(oe,4)-.5)*2.4,.75,.92,1,.3+T(oe,5)*.4,k*f*T(oe,6))}}for(let L=v;L<y;L++)this.powerAlpha[L]=0;let F=this.powerPts.geometry;F.getAttribute("position").needsUpdate=!0,F.getAttribute("pcolor").needsUpdate=!0,F.getAttribute("psize").needsUpdate=!0,F.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let N=this.powerPts.material;N.uniforms.uScale.value=700,this.attackLight.position.set(d?r:c,d?a:3,d?o:l),this.attackLight.intensity=(d?40:80)*f,this.attackLight.color.setHex(O?16742954:n===2?4245759:n===9?12611839:14678271);function q(L,k,V){return L+(k-L)*V}}buildSisyphus(){let e=new ne({color:14471096,roughness:.5,metalness:.02}),t=new ne({color:11116687,roughness:.78,metalness:.02}),n=new ne({color:10129535,roughness:.85}),s=new ne({color:11569733,roughness:.38,metalness:.85}),r=new $e,o=776*.5;r.position.set(Rt(o),0,Ct(2470));let a=new $e;r.add(a);let c=new A(new ye(.42,.5,.5,10),t);c.position.y=1.25,a.add(c);let l=new A(new ye(.62,.42,1.15,12),e);l.position.y=2,a.add(l);let h=new A(new ye(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);h.position.y=2.05,h.rotation.y=.6,a.add(h);let d=new A(new ye(.5,.66,.8,12,1,!0),t);d.position.y=.95,a.add(d);let u=new A(new vt(.47,.07,6,16),s);u.rotation.x=Math.PI/2,u.position.y=1.45,a.add(u);let p=new A(new we(.36,14,12),e);p.position.y=2.85,a.add(p);let m=new A(new we(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);m.position.y=2.9,a.add(m);let x=new A(new bt(.22,.42,8),n);x.position.set(0,2.58,-.22),x.rotation.x=Math.PI,a.add(x);let g=y=>{let v=new $e;v.position.set(y*.66,2.45,0);let I=new A(new an(.19,.62,4,8),e);I.position.y=-.42,v.add(I);let T=new A(new an(.16,.6,4,8),e);T.position.set(0,-.78,-.38),T.rotation.x=-.9,v.add(T);let O=new A(new we(.17,8,8),e);return O.position.set(0,-.95,-.72),v.add(O),a.add(v),v};this.sisyphusArmL=g(-1),this.sisyphusArmR=g(1);let f=y=>{let v=new $e;v.position.set(y*.24,1.1,0);let I=new A(new an(.2,.8,4,8),e);I.position.y=-.55,v.add(I);let T=new A(new Ue(.3,.14,.5),n);return T.position.set(0,-1.02,-.1),v.add(T),r.add(v),v};this.sisyphusLegL=f(-1),this.sisyphusLegR=f(1);let E=new ne({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),_=new Es(.95,2),M=_.getAttribute("position");for(let y=0;y<M.count;y++){let v=M.getX(y),I=M.getY(y),T=M.getZ(y),O=1+.09*Math.sin(v*7.1+I*3.3)*Math.cos(T*5.7-I*2.1)+.05*Math.sin(T*11+v*4);M.setXYZ(y,v*O,I*O*.92,T*O)}_.computeVertexNormals();let S=new A(_,E);S.position.set(0,1.05,-1.75),r.add(S);let b=new A(new ye(.8,.95,.18,14),new ne({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=a}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,o=776*.5,a=n*.9,c=.12+n*.25;if(s>0){let d=1-s;a=-Math.sin(d*Math.PI)*2.4,c=.45-d*.15}else r>0&&(a=0,c=.1);this.sisyphusGroup.position.set(Rt(312),0,Ct(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-c,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let l=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=l,this.sisyphusLegR.rotation.x=-l;let h=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(h-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(h-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=di[Pr],t=new ne({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new ne({color:11565637,roughness:.38,metalness:.85}),s=new ne({color:7168600,roughness:.42,metalness:.9}),r=new ne({color:13616301,roughness:.8}),o=new $e;o.position.set(Rt(e.x),0,Ct(e.y));let a=new A(new qn(1,1),t);a.scale.set(.75,1.7,.6),a.position.set(0,1.6,-.55),o.add(a);let c=new $e;c.position.set(0,0,.25);let l=new A(new ye(.3,.24,.95,10),n);l.position.y=1.75,c.add(l);let h=new A(new ye(.27,.34,.45,10),r);h.position.y=1.15,c.add(h);let d=new A(new we(.24,12,10),n);d.position.y=2.45,c.add(d);let u=new A(new we(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new ne({color:2825234,roughness:.8}));u.position.y=2.48,c.add(u);for(let I of[-1,1]){let T=new A(new an(.09,.7,3,6),n);T.position.set(I*.62,2.12,-.1),T.rotation.z=I*1.25,c.add(T);let O=new A(new an(.11,.8,3,6),n);O.position.set(I*.14,.55,0),c.add(O)}for(let I=0;I<3;I++){let T=new A(new vt(.33,.045,6,14),s);T.rotation.x=Math.PI/2,T.rotation.y=.25*I,T.position.y=1.5+I*.26,c.add(T)}for(let I of[-1,1]){let T=new A(new ye(.035,.035,.7,6),s);T.position.set(I*.75,2.35,-.35),T.rotation.x=1.1,T.rotation.z=I*.5,c.add(T)}o.add(c),this.scene.add(o),this.prometheusGroup=o;let p=new ne({color:4861462,roughness:.75,metalness:0}),m=new ne({color:9068076,roughness:.7}),x=new ne({color:14206884,roughness:.7}),g=new ne({color:15909424,roughness:.4}),f=new $e,E=new A(new we(.28,10,8),p);E.scale.set(.8,.7,1.5),f.add(E);let _=new A(new we(.17,12,10),x);_.position.set(0,.12,.42),f.add(_);let M=new A(new we(.2,10,8),m);M.scale.set(.8,.7,1),M.position.set(0,-.08,.18),f.add(M);for(let I of[-1,1]){let T=new A(new we(.035,6,6),new ne({color:15909424,roughness:.3}));T.position.set(I*.1,.16,.52),f.add(T)}let S=new A(new we(.2,8,6),x);S.scale.set(.9,.15,1.4),S.position.set(0,0,-.62),f.add(S);let b=new A(new bt(.07,.24,6),g);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,f.add(b);let y=new A(new Ue(.3,.04,.4),m);y.position.set(0,.02,-.55),f.add(y);let v=I=>{let T=new $e;T.position.set(I*.18,.08,0);let O=new A(new we(.36,10,6),p);O.scale.set(1.05,.1,.62),O.position.x=I*.38,T.add(O);for(let F=0;F<5;F++){let N=new A(new we(.2,8,5),F%2?m:p);N.scale.set(1.9-F*.12,.07,.28),N.position.set(I*(.95+F*.02),-.01,.16-F*.09),N.rotation.y=I*(.1+F*.12),T.add(N)}return f.add(T),T};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(f),this.eagleGroup=f}updatePrometheus(e,t){let n=di[Pr],s=e.prometheusFlash||0,r=e.prometheusPeck||0,o=e.time,a=(Math.sin(o*1.3)+1)*.5,c=o*1.6,l=2.6-a*1.55-r*.4,h=Rt(n.x),d=Ct(n.y),u=h+Math.cos(c)*l,p=d+Math.sin(c)*l*.8,m=3.4-a*1.3+Math.sin(o*5)*.12+s*.8;this.eagleGroup.position.set(u,m,p),this.eagleGroup.rotation.y=-c+Math.PI;let x=Math.sin(o*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-x,this.eagleWingR.rotation.z=x,this.eagleGroup.rotation.x=a>.7?Math.sin(o*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(o*40)*.05*s:0}buildLabyrinthSink(){let e=new $e;e.position.set(Rt(wn.x),0,Ct(wn.y));let t=wn.r*un,n=new A(new On(t,28),new Mt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new Mt({color:14725184,transparent:!0,opacity:.95,blending:Bt,depthWrite:!1});let s=new A(new vt(t+.06,.07,8,32),new ne({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let o=0;o<=60;o++){let a=o/60,c=a*Math.PI*5,l=t*(1-a*.9);r.push(new G(Math.cos(c)*l,.04,Math.sin(c)*l))}this.labyrinthSpiral=new A(new Qn(new bi(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new lr(.16,0);for(let t=0;t<56;t++){let n=new Mt({color:16771200,transparent:!0,opacity:0}),s=new A(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}projVec=new G;projectPlayfield(e,t,n=0){let s=this.projVec.set(Rt(e),n,Ct(t));return s.project(this.camera),{x:(s.x*.5+.5)*this.lastW,y:(-s.y*.5+.5)*this.lastH,visible:s.z>-1&&s.z<1}}spawnBurst(e,t,n,s=8,r=3.5){for(let o=0;o<s;o++){let a=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,a.mesh.position.set(Rt(e),.7+Math.random()*.6,Ct(t));let c=Math.random()*Math.PI*2,l=2.2+Math.random()*5.2;a.vx=Math.cos(c)*l,a.vy=r+Math.random()*4.5,a.vz=Math.sin(c)*l,a.maxLife=.35+Math.random()*.32,a.life=a.maxLife;let h=a.mesh.material;h.color.setHex(n),h.opacity=1,a.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=ht[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=Ct(e.camY),o=e.camPreset||"high";if(o!==this.camPresetNow&&(this.camPresetNow=o,this.camInit=!1),o==="high")this.camera.fov!==45&&(this.camera.fov=45,this.camera.updateProjectionMatrix()),this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.camSX=0;else{let u=o==="low",p=74;this.camera.fov!==p&&(this.camera.fov=p,this.camera.updateProjectionMatrix());let m=null;for(let v of e.balls)(!m||v.y<m.y)&&(m=v);let x=m?Rt(m.x):0,g=m?Ct(m.y):r+5,f=m?g*.9+r*.1:r,E=u?12.5:12,_=u?3.8:4.8,M=this.camInit?Math.min(1,t*(u?5.5:4.6)):1;this.camInit=!0;let S=x*(u?.42:.32);this.camSX+=(S-this.camSX)*M;let b=Math.min(f+E,Ct(2500)+12);this.camera.position.set(this.camSX+e.shakeX*.14,_,b+e.shakeY*.14);let y=f-(u?8:6);this.camera.lookAt(this.camSX*.7+e.shakeX*.06,u?1.2:.8,y)}{let u=new G;this.camera.getWorldDirection(u),this.camDebug.preset=o,this.camDebug.x=this.camera.position.x,this.camDebug.y=this.camera.position.y,this.camDebug.z=this.camera.position.z,this.camDebug.fov=this.camera.fov,this.camDebug.pitchDeg=Math.asin(Math.max(-1,Math.min(1,u.y)))*180/Math.PI}this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let u=0;u<this.realmGateMats.length;u++){let p=u===e.activeRealm-1;this.realmGateMats[u].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let u=0;u<e.flippers.length&&u<this.flipperGroups.length;u++)this.flipperGroups[u].rotation.y=-e.flippers[u].angle;for(let u=0;u<this.bumperMeshes.length;u++){let p=this.bumperMeshes[u],m=e.bumperFlash[u]||0,x=1+m*.16;p.group.scale.set(x,1+m*.12,x),p.ringMat.emissiveIntensity=1.25+m*3.8,p.capMat.emissiveIntensity=.8+m*3.2}for(let u=0;u<this.targetMeshes.length;u++){let p=this.targetMeshes[u],m=e.targetDown[u],x=e.targetFlash[u]||0,g=m?-.32:p.baseY;p.group.position.y+=(g-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+x*3.5}for(let u=0;u<this.slingMats.length;u++)this.slingMats[u].emissiveIntensity=1+(e.slingFlash[u]||0)*4;for(let u of this.boostMeshes)u.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let u=0;u<this.rampMats.length;u++){let p=e.rampFlash[u]||0;this.rampMats[u].emissiveIntensity=1.35+Math.sin(e.time*5.5+u)*.35+p*3.5}for(let u of this.zeusGateMats)u.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let u=0;u<this.godStatueGroups.length;u++){let p=this.godStatueGroups[u],m=e.godFlash[u]||0,x=e.activeRealm===p.level,g=e.godAttack,f=!!g&&g.level===p.level&&g.phase!=="idle",E=f&&g.phase==="charge",_=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+u)*.14+m*.25+(f?.55+(E?_*.35:.2):0),p.fig){let M=f?.32:0;p.fig.rotation.x+=(M-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(f?1.12+(E?_*.08:0):1)}p.glowMat.emissiveIntensity=(x?2.1:1.1)+m*3.2+(f?4.5+_*4:0),p.glowMat.emissive.setHex(E?16765514:ht[p.level-1].primary)}for(let u=0;u<this.checkpointMeshes.length;u++){let p=this.checkpointMeshes[u],m=e.checkpointArmed[u],x=e.checkpointFlash[u]||0;p.bar.visible=m||x>.02,p.mat.opacity=m?.58+Math.sin(e.time*5+u)*.16:x*.9,p.mat.emissiveIntensity=(m?1.5:.4)+x*4}this.plungerRod.position.z=Ct(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let a=e.lightningFlash;this.summitLight.intensity=30+a*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,a));for(let u=0;u<this.lightningBolts.length;u++){let p=this.lightningBolts[u].material;p.opacity=a>.05?Math.min(1,a*(.7+.3*Math.sin(e.time*50+u*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(Rt(c.x),c.z,Ct(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let l=Math.sin(c.wingPhase)*(c.active?.72:.46),h=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-l,this.pegasusWingLOuter.rotation.z=-h,this.pegasusWingRInner.rotation.z=l,this.pegasusWingROuter.rotation.z=h,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);let d=null;for(let u=0;u<this.ballPool.length;u++){let p=this.ballPool[u],m=this.ballShadowPool[u];if(u<e.balls.length){let x=e.balls[u],g=x.z!==void 0&&x.z>.5?x.z:x.pegasusCarry?1.85:x.odysseyCarry?.92:9.5*un;p.visible=!0;let f=!!e.quest&&e.quest.active;p.material=f?this.v14.heroMaterial():x.gold||x.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(Rt(x.x),g,Ct(x.y)),u===0&&(d={x:x.x,y:x.y,vx:x.vx,vy:x.vy,liftY:g,visible:!0}),m.visible=!0,m.position.set(Rt(x.x)+g*.18,.03,Ct(x.y)+g*.22)}else p.visible=!1,m.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v14.update(e.quest,e.time,t,d),this.v12.update(e,t);for(let u of this.sparks){if(u.life<=0)continue;if(u.life-=t,u.life<=0){u.mesh.visible=!1;continue}u.vy-=12*t,u.mesh.position.x+=u.vx*t,u.mesh.position.y=Math.max(.1,u.mesh.position.y+u.vy*t),u.mesh.position.z+=u.vz*t,u.mesh.rotation.x+=8*t,u.mesh.rotation.y+=6*t;let p=u.life/u.maxLife;u.mesh.material.opacity=p,u.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var Gf="wrath_quest_save_v13",kf="wrath_quest_mode_v13",oc=[{id:"might",name:"Olympian Might",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+base hit damage (${25+i*6} dmg)`},{id:"dash",name:"Hero Dash",icon:"\u2604",max:5,costs:[25,50,90,150,240],desc:i=>`+dash force & shorter cooldown (${(2.2*Math.pow(.94,i)).toFixed(2)}s)`},{id:"hearts",name:"Aegis Hearts",icon:"\u2665",max:3,costs:[40,90,170],desc:i=>`+${i} starting heart${i===1?"":"s"} / drain shield`},{id:"midas",name:"Midas Touch",icon:"\u25C9",max:5,costs:[30,60,110,180,280],desc:i=>`+Drachma multiplier (x${(1+i*.25).toFixed(2)})`}];function IE(){return{drachmas:0,upgrades:{might:0,dash:0,hearts:0,midas:0},bestFloor:1,wins:0}}function As(){let i=IE();try{let e=window.localStorage.getItem(Gf);if(!e)return i;let t=JSON.parse(e);if(t&&typeof t=="object"){Number.isFinite(t.drachmas)&&(i.drachmas=Math.max(0,Math.floor(t.drachmas))),Number.isFinite(t.bestFloor)&&(i.bestFloor=Math.max(1,Math.min(10,Math.floor(t.bestFloor)))),Number.isFinite(t.wins)&&(i.wins=Math.max(0,Math.floor(t.wins)));let n=t.upgrades||{};for(let s of oc){let r=n[s.id];Number.isFinite(r)&&(i.upgrades[s.id]=Math.max(0,Math.min(s.max,Math.floor(r))))}}}catch{}return i}function Po(i){try{window.localStorage.setItem(Gf,JSON.stringify(i))}catch{}}function Zh(){try{return window.localStorage.getItem(kf)==="classic"?"classic":"quest"}catch{return"quest"}}function zf(i){try{window.localStorage.setItem(kf,i)}catch{}}function $h(i,e){let t=oc.find(n=>n.id===i);return e>=t.max?null:t.costs[e]}var ac=[{id:"zeus",god:"ZEUS",name:"Chain Lightning",icon:"\u26A1",color:"#7fd8ff",short:"ZEUS",desc:"Hits arc to 2 nearby enemies for bonus damage"},{id:"poseidon",god:"POSEIDON",name:"Tidal Wave",icon:"\u{1F30A}",color:"#3fb8ff",short:"POSEIDON",desc:"Flipper hits release a shockwave damaging nearby foes"},{id:"ares",god:"ARES",name:"Fury",icon:"\u{1F525}",color:"#ff6a2a",short:"ARES",desc:"+40% ball damage and a fiery trail"},{id:"athena",god:"ATHENA",name:"Aegis",icon:"\u{1F6E1}",color:"#ffd166",short:"ATHENA",desc:"Bottom-drain Shield \u2014 saves the ball once per floor"},{id:"hermes",god:"HERMES",name:"Wings",icon:"\u{1FABD}",color:"#ffe27a",short:"HERMES",desc:"-30% Dash cooldown & stronger Dash strike"},{id:"apollo",god:"APOLLO",name:"Sunburst",icon:"\u2600",color:"#ffb733",short:"APOLLO",desc:"+50% Drachma drops & restores +1 Heart"}],Io=[{floor:1,realm:"HADES",title:"UNDERWORLD",foes:["Shade","Shade","Shade"],boss:"Cerberus",bossIcon:"\u{1F415}",foeIcon:"\u{1F47B}"},{floor:2,realm:"POSEIDON",title:"ABYSSAL SEA",foes:["Sea Serpent","Sea Serpent","Sea Serpent"],boss:"Sea Serpent King",bossIcon:"\u{1F40D}",foeIcon:"\u{1F40D}"},{floor:3,realm:"ARES",title:"WAR FORGE",foes:["Warhound","Warhound","Warhound"],boss:"Cyclops",bossIcon:"\u{1F441}",foeIcon:"\u{1F43A}"},{floor:4,realm:"HERMES",title:"WIND LANES",foes:["Harpy","Harpy","Harpy"],boss:"Minotaur",bossIcon:"\u{1F402}",foeIcon:"\u{1F985}"},{floor:5,realm:"APOLLO",title:"SUN CHARIOT",foes:["Hydra Spawn","Hydra Spawn","Hydra Spawn"],boss:"Lernaean Hydra",bossIcon:"\u{1F409}",foeIcon:"\u{1F432}"},{floor:6,realm:"ARTEMIS",title:"MOON HUNT",foes:["Gorgon Sister","Gorgon Sister","Gorgon Sister"],boss:"Medusa",bossIcon:"\u{1F40D}",foeIcon:"\u{1F5FF}"},{floor:7,realm:"HEPHAESTUS",title:"VOLCANO ANVIL",foes:["Warhound","Warhound","Bronze Bull"],boss:"Bronze Talos",bossIcon:"\u{1F916}",foeIcon:"\u{1F43A}"},{floor:8,realm:"ATHENA",title:"OWL SANCTUARY",foes:["Titan Spawn","Titan Spawn","Titan Spawn"],boss:"Titan",bossIcon:"\u{1F5FF}",foeIcon:"\u{1F5FF}"},{floor:9,realm:"HERA",title:"STORM THRONE",foes:["Olympian Guardian","Olympian Guardian","Olympian Guardian"],boss:"Guardian Captain",bossIcon:"\u{1F6E1}",foeIcon:"\u{1F6E1}"},{floor:10,realm:"ZEUS",title:"OLYMPUS SUMMIT",foes:["Storm Guardian","Storm Guardian","Storm Guardian"],boss:"Zeus's Avatar",bossIcon:"\u26A1",foeIcon:"\u26A1"}];function Lo(){return{active:!1,floor:1,phase:"combat",phaseT:0,enemies:[],nextEnemyId:1,gateOpen:!1,gateShatter:0,dashCd:0,dashFlash:0,dashBallId:null,dashTargetId:-1,dashToGate:!1,dashTx:0,dashTy:0,dashT:0,blessings:{zeus:0,poseidon:0,ares:0,athena:0,hermes:0,apollo:0},picker:[],hearts:0,maxHearts:0,shieldReady:!1,runDrachmas:0,floats:[],fx:[],kills:0,trailT:0,flipperLatch:[],flipperWaveCd:0,callout:"",calloutSub:"",calloutT:0,paused:!1}}function LE(i){return ht[Math.max(0,Math.min(9,i-1))].yTop}function Vf(i){return ht[Math.max(0,Math.min(9,i-1))].yBot}var Wf=2e3;function Sr(i){return Wf}function HE(i,e){if(i>=10)return 36;let t=1/0;for(let n of e)t=Math.min(t,n.y);return Number.isFinite(t)||(t=LE(i)),Math.max(44,t-95)}function DE(i){let e=[];return di.forEach((t,n)=>{t.realm===i&&e.push({x:t.x,y:t.y,bumper:n,target:-1,r:t.r})}),fi.forEach((t,n)=>{t.realm===i&&t.kind!=="crown"&&e.push({x:t.x,y:t.y,bumper:-1,target:n,r:16})}),e}var NE={1:[{x:197,y:2110},{x:80,y:2240},{x:314,y:2240}],4:[{x:197,y:1560},{x:88,y:1645},{x:306,y:1645},{x:197,y:1690}],7:[{x:197,y:840},{x:80,y:900},{x:314,y:900}],9:[{x:197,y:330},{x:80,y:420},{x:314,y:420}],10:[{x:197,y:66},{x:197,y:200},{x:150,y:110},{x:244,y:110}]};function Jh(i,e){let t=Io[e-1];i.floor=e,i.phase="combat",i.phaseT=0,i.gateOpen=!1,i.gateShatter=0,i.enemies=[];let n=DE(e),s=(NE[e]||[]).map(m=>({x:m.x,y:m.y,bumper:-1,target:-1,r:16})),r=[...n];for(let m of s)r.length<4&&r.push(m);let o=0,a=1/0;r.forEach((m,x)=>{let g=Math.abs(m.x-197)+(e===10?m.y:0);g<a&&(a=g,o=x)});let c=r[o],l=r.filter((m,x)=>x!==o),h=45+e*14,d=110+e*30,u=(m,x,g,f,E)=>({id:i.nextEnemyId++,name:x,icon:g,x:m.x,y:m.y,hp:f,maxHp:f,boss:E,alive:!0,r:E?m.r+8:m.r+3,hitCd:0,flash:0,deathT:0,bumper:m.bumper,target:m.target,bob:Math.random()*Math.PI*2});c&&i.enemies.push(u(c,t.boss,t.bossIcon,d,!0));let p=Math.min(t.foes.length,Math.max(1,l.length));for(let m=0;m<p;m++){let x=l[m%l.length];i.enemies.push(u(x,t.foes[m],t.foeIcon,h,!1))}i.shieldReady=i.blessings.athena>0,Wf=HE(e,i.enemies)}function Xf(i,e){let t=Lo();Object.assign(i,t),i.active=!0,i.maxHearts=3+e.upgrades.hearts,i.hearts=i.maxHearts,Jh(i,1),ls(i,"FLOOR 1 \xB7 HADES","DEFEAT THE SHADES & CERBERUS!",2.2)}function ls(i,e,t,n=1.8){i.callout=e,i.calloutSub=t,i.calloutT=n}function Kh(i){return 25+i.upgrades.might*6}function Qh(i,e){let t=2.2*Math.pow(.94,e.upgrades.dash);return i.blessings.hermes>0&&(t*=Math.pow(.7,i.blessings.hermes)),Math.max(.6,t)}function BE(i,e){return(1+e.upgrades.midas*.25)*(1+.5*i.blessings.apollo)}function jh(i){return 1+.4*i.blessings.ares}function Tr(i,e,t,n,s,r=15){i.floats.length>28&&i.floats.shift(),i.floats.push({x:e,y:t,text:n,color:s,life:.95,maxLife:.95,size:r,vy:-46})}function Ho(i,e){i.fx.length>40&&i.fx.shift(),i.fx.push(e)}function lc(i,e,t,n,s){let r=Math.max(1,Math.round(t*BE(i,e)));return e.drachmas+=r,i.runDrachmas+=r,Tr(i,n,s+16,`+${r} \u25C9`,"#ffd75e",13),Ho(i,{kind:"coin",x:n,y:s,x2:n,y2:s,life:.6,maxLife:.6,color:"#ffd75e",r:18}),Po(e),r}function cc(i,e,t,n,s={}){if(!t.alive)return{killed:!1,dmg:0,crit:!1};let r=s.crit??Math.random()<.14,o=Math.max(1,Math.round(n*(r?1.8:1)));t.hp=Math.max(0,t.hp-o),t.flash=1,Tr(i,t.x+(Math.random()-.5)*14,t.y-t.r-14,r?`CRIT! -${o}`:`-${o}`,r?"#ffef7a":"#ffffff",r?18:15);let a=!1;if(t.hp<=0&&(a=!0,t.alive=!1,t.deathT=.7,i.kills+=1,lc(i,e,t.boss?14+i.floor*3:4+i.floor,t.x,t.y)),i.blessings.zeus>0&&!s.chain){let c=i.enemies.filter(l=>l.alive&&l.id!==t.id).sort((l,h)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(h.x-t.x,h.y-t.y)).slice(0,2);for(let l of c)Ho(i,{kind:"bolt",x:t.x,y:t.y,x2:l.x,y2:l.y,life:.28,maxLife:.28,color:"#9fe4ff",r:0}),cc(i,e,l,n*.5*i.blessings.zeus,{chain:!0,crit:!1})}return{killed:a,dmg:o,crit:r}}function hc(i){return i.enemies.filter(e=>e.alive)}function FE(i){let e=0,t=0,n=0;for(let s of i.enemies)e+=s.hp,t+=s.maxHp,s.alive&&n++;return{hp:e,max:t,alive:n,total:i.enemies.length}}function Yf(i){let e=ac.map(t=>t.id);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.sort((t,n)=>i.blessings[t]-i.blessings[n]),e.slice(0,3)}function qf(i,e){i.blessings[e]+=1,e==="athena"&&(i.shieldReady=!0),e==="apollo"&&(i.hearts=Math.min(i.maxHearts,i.hearts+1))}function Zf(i,e){for(let t of i.floats)t.life-=e,t.y+=t.vy*e;i.floats=i.floats.filter(t=>t.life>0);for(let t of i.fx)t.life-=e;i.fx=i.fx.filter(t=>t.life>0);for(let t of i.enemies)t.flash>0&&(t.flash=Math.max(0,t.flash-e*4)),!t.alive&&t.deathT>0&&(t.deathT=Math.max(0,t.deathT-e)),t.hitCd>0&&(t.hitCd=Math.max(0,t.hitCd-e)),t.bob+=e*3;i.dashCd>0&&(i.dashCd=Math.max(0,i.dashCd-e)),i.dashFlash>0&&(i.dashFlash=Math.max(0,i.dashFlash-e*2.5)),i.gateShatter>0&&(i.gateShatter=Math.max(0,i.gateShatter-e*.7)),i.calloutT>0&&(i.calloutT=Math.max(0,i.calloutT-e)),i.flipperWaveCd>0&&(i.flipperWaveCd=Math.max(0,i.flipperWaveCd-e))}function Rs(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function $f(i,e,t,n,s,r,o){let a=Io[e.floor-1],c=ht[e.floor-1];{let l=Sr(e.floor),h=t(26,l),d=t(368,l);if(h.visible&&d.visible){let u=Math.min(h.x,d.x)*n,p=Math.max(h.x,d.x)*n,m=(h.y+d.y)*.5*n,x=13*n;if(i.save(),e.gateOpen){let g=e.gateShatter;if(g>0){i.globalAlpha=Math.min(1,g*1.4),i.fillStyle="#ffd24a";let f=(1-g)*40*n;i.fillRect(u-f,m-x*.4,(p-u)*.28,x*.8),i.fillRect(p-(p-u)*.28+f,m-x*.4,(p-u)*.28,x*.8)}i.globalAlpha=.9,i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#b6ff9a",i.shadowColor="#3cff7a",i.shadowBlur=8*n,i.fillText("\u25B2 GATE OPEN \u2014 CLIMB! \u25B2",(u+p)*.5,m-10*n)}else{let g=.7+.3*Math.sin(o*5);i.shadowColor="#ffd24a",i.shadowBlur=16*n*g;let f=i.createLinearGradient(0,m-x,0,m+x);f.addColorStop(0,"#fff1b0"),f.addColorStop(.5,"#f2b930"),f.addColorStop(1,"#9c6a10"),i.shadowBlur=0;let E=FE(e),_=e.floor>=10?`FINAL GATE \xB7 ${a.boss.toUpperCase()} `:"GOLDEN GATE \xB7 ",M=`${E.alive} FOE${E.alive===1?"":"S"} LEFT \xB7 ${Math.ceil(E.hp)} HP`;i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`;let S=i.measureText(_+M).width+16*n,b=(u+p)*.5,y=m-x*.5-11*n;i.fillStyle="rgba(12,9,4,0.82)",Rs(i,b-S*.5,y-8*n,S,16*n,8*n),i.fill(),i.strokeStyle="rgba(255,210,90,0.8)",i.lineWidth=1*n,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText(_+M,b,y+.5*n)}i.restore()}}for(let l of e.enemies){let h=t(l.x,l.y);if(!h.visible)continue;let d=h.x*n,u=h.y*n;if(!(u<-40*n||u>r+40*n)){if(i.save(),l.alive){let p=t(l.x+l.r,l.y),m=Math.max(10*n,Math.abs(p.x-h.x)*n);i.strokeStyle=l.boss?"#ff4d6a":c.cssPrimary,i.globalAlpha=.55+.35*Math.sin(l.bob)+l.flash*.4,i.lineWidth=(l.boss?3:2)*n,i.shadowColor=l.flash>0?"#ffffff":l.boss?"#ff3050":c.cssPrimary,i.shadowBlur=(8+l.flash*14)*n,i.beginPath(),i.arc(d,u,m,0,Math.PI*2),i.stroke(),i.shadowBlur=0,i.globalAlpha=1;let x=(l.boss?62:46)*n,g=(l.boss?8:6.5)*n,f=d-x*.5;f=Math.max(4*n,Math.min(s-x-26*n,f));let E=u-m-(l.boss?24:19)*n;i.font=`800 ${(l.boss?10.5:9.5)*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="bottom",i.lineWidth=3*n,i.strokeStyle="rgba(0,0,0,0.85)";let _=`${l.icon} ${l.name.toUpperCase()}`;i.strokeText(_,f+x*.5,E-1.5*n),i.fillStyle=l.boss?"#ffd1d8":"#ffffff",i.fillText(_,f+x*.5,E-1.5*n),i.fillStyle="rgba(5,5,10,0.85)",Rs(i,f-1.5*n,E-1.5*n,x+3*n,g+3*n,(g+3*n)*.5),i.fill();let M=Math.max(0,l.hp/l.maxHp),S=i.createLinearGradient(f,0,f+x,0);l.boss?(S.addColorStop(0,"#ff2d55"),S.addColorStop(1,"#ff8a3d")):(S.addColorStop(0,"#3ddc6a"),S.addColorStop(1,"#b6ff6a")),i.fillStyle=S,M>0&&(Rs(i,f,E,Math.max(g,x*M),g,g*.5),i.fill()),i.strokeStyle=l.boss?"#ffd27a":"rgba(255,255,255,0.75)",i.lineWidth=1*n,Rs(i,f,E,x,g,g*.5),i.stroke(),i.font=`900 ${8*n}px "Helvetica Neue", Arial, sans-serif`,i.textBaseline="middle",i.fillStyle="#ffffff",i.fillText(`${Math.ceil(l.hp)}`,f+x*.5,E+g*.5+.5*n)}else l.deathT>0&&(i.globalAlpha=l.deathT/.7,i.font=`900 ${13*n}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText("\u2726",d,u));i.restore()}}for(let l of e.fx){let h=l.life/l.maxLife;if(i.save(),i.globalAlpha=Math.max(0,h),l.kind==="ring"||l.kind==="coin"){let d=t(l.x,l.y),u=t(l.x+l.r,l.y),p=Math.abs(u.x-d.x)*n*(1.6-h*.6);i.strokeStyle=l.color,i.lineWidth=3*n*h+1,i.beginPath(),i.arc(d.x*n,d.y*n,p,0,Math.PI*2),i.stroke()}else if(l.kind==="bolt"){let d=t(l.x,l.y),u=t(l.x2,l.y2);i.strokeStyle=l.color,i.lineWidth=2.4*n,i.shadowColor=l.color,i.shadowBlur=8*n,i.beginPath();let p=6;for(let m=0;m<=p;m++){let x=m/p,g=m===0||m===p?0:(Math.random()-.5)*10,f=m===0||m===p?0:(Math.random()-.5)*10,E=(d.x+(u.x-d.x)*x+g)*n,_=(d.y+(u.y-d.y)*x+f)*n;m===0?i.moveTo(E,_):i.lineTo(E,_)}i.stroke()}else if(l.kind==="dash"){let d=t(l.x,l.y),u=t(l.x2,l.y2),p=i.createLinearGradient(d.x*n,d.y*n,u.x*n,u.y*n);p.addColorStop(0,"rgba(255,210,80,0)"),p.addColorStop(1,"rgba(255,240,170,0.95)"),i.strokeStyle=p,i.lineWidth=7*n*h+1,i.lineCap="round",i.beginPath(),i.moveTo(d.x*n,d.y*n),i.lineTo(u.x*n,u.y*n),i.stroke()}i.restore()}for(let l of e.floats){let h=t(l.x,l.y);if(!h.visible)continue;let d=l.life/l.maxLife;i.save(),i.globalAlpha=Math.min(1,d*1.6),i.font=`900 ${l.size*n*(1+(1-d)*.15)}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=3.5*n,i.strokeStyle="rgba(0,0,0,0.9)";let u=i.measureText(l.text).width*.5+4*n,p=Math.max(u,Math.min(s-u-22*n,h.x*n));i.strokeText(l.text,p,h.y*n),i.fillStyle=l.color,i.fillText(l.text,p,h.y*n),i.restore()}}function Jf(i,e,t,n,s,r){let o=Io[e.floor-1],a=ht[e.floor-1];i.save();let c=150*t,l=50*t,h=6*t,d=36*t;i.fillStyle="rgba(8,9,16,0.8)",Rs(i,h,d,c,l,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.lineWidth=1.2*t,i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font=`900 ${12*t}px Georgia, serif`,i.fillStyle="#ffe28a",i.fillText(`FLOOR ${e.floor}/10`,h+8*t,d+12*t),i.font=`800 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=a.cssPrimary,i.fillText(`${o.realm} \xB7 ${o.title}`,h+8*t,d+25*t),i.font=`900 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let u=h+8*t;for(let m=0;m<e.maxHearts;m++)i.fillStyle=m<e.hearts?"#ff4d6a":"rgba(255,255,255,0.22)",i.fillText("\u2665",u,d+39*t),u+=11*t;e.blessings.athena>0&&(i.fillStyle=e.shieldReady?"#ffd166":"rgba(255,255,255,0.25)",i.fillText("\u{1F6E1}",u+2*t,d+39*t)),i.textAlign="right";let p=ac.filter(m=>e.blessings[m.id]>0);if(p.length){let m=h,x=d+l+5*t;i.textAlign="left";for(let g of p){let f=`${g.icon}${e.blessings[g.id]>1?"x"+e.blessings[g.id]:""}`;i.font=`800 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let E=i.measureText(f).width+10*t;i.fillStyle="rgba(8,9,16,0.78)",Rs(i,m,x,E,18*t,9*t),i.fill(),i.strokeStyle=g.color,i.lineWidth=1*t,i.stroke(),i.fillStyle="#ffffff",i.textBaseline="middle",i.fillText(f,m+5*t,x+9.5*t),m+=E+4*t}}if(e.calloutT>0&&e.callout&&e.phase!=="blessing"){let m=Math.min(1,e.calloutT*1.8);i.globalAlpha=m;let x=s*.33,g=Math.min(n-44*t,310*t),f=50*t;i.fillStyle="rgba(8, 9, 16, 0.84)",i.strokeStyle="#ffd24a",i.lineWidth=1.8*t,Rs(i,(n-g)*.5,x-f*.5,g,f,10*t),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.font=`900 ${15*t}px Georgia, serif`,i.fillText(e.callout,n*.5,x-9*t),i.fillStyle="#f4ebd0",i.font=`700 ${10.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillText(e.calloutSub,n*.5,x+11*t),i.globalAlpha=1}i.restore()}var Ii=Fo(Do()),Rr=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],cs=Rr[0].length,wr=Rr.length;function ep({onExit:i}){let e=qt(null),t=qt({x:0,y:0,active:!1}),n=qt({x:0,y:0,active:!1,ox:0,oy:0}),s=qt({x:0,y:0}),r=qt(!1),o=qt(i);o.current=i;let[a,c]=Fn("unknown"),[l,h]=Fn(25);Li(()=>{let g=_=>{if(_.beta==null&&_.gamma==null)return;let M=_.gamma??0,S=_.beta??0;t.current.x=Math.max(-1,Math.min(1,M/22)),t.current.y=Math.max(-1,Math.min(1,(S-45)/22)),t.current.active=!0,c(b=>b==="on"?b:"on")},f=window.DeviceOrientationEvent;return!!f&&typeof f.requestPermission=="function"?c("needs"):f&&window.addEventListener("deviceorientation",g),window.__labOrient=g,()=>window.removeEventListener("deviceorientation",g)},[]);let d=()=>{let g=window.DeviceOrientationEvent;g&&typeof g.requestPermission=="function"?g.requestPermission().then(f=>{if(f==="granted"){let E=window.__labOrient;window.addEventListener("deviceorientation",E),c("on")}else c("denied")}).catch(()=>c("denied")):c("on")};Li(()=>{let g={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},f=new Set,E=()=>{let S=0,b=0;f.forEach(y=>{let v=g[y];v&&(S+=v[0],b+=v[1])}),s.current={x:Math.max(-1,Math.min(1,S)),y:Math.max(-1,Math.min(1,b))}},_=S=>{g[S.code]&&(f.add(S.code),E(),S.preventDefault())},M=S=>{g[S.code]&&(f.delete(S.code),E())};return window.addEventListener("keydown",_),window.addEventListener("keyup",M),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",M)}},[]),Li(()=>{let g=e.current;if(!g)return;let f=g.getContext("2d");if(!f)return;let E={c:1,r:1},_={c:cs-2,r:wr-2};for(let V=0;V<wr;V++)for(let U=0;U<cs;U++)Rr[V][U]==="S"&&(E={c:U,r:V}),Rr[V][U]==="E"&&(_={c:U,r:V});let M={x:E.c+.5,y:E.r+.5,vx:0,vy:0},S=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],y=0,v={x:b[0].x,y:b[0].y,stun:0},I=0,T=performance.now(),O=T,F=25,N=(V,U)=>V<0||U<0||V>=cs||U>=wr||Rr[U][V]==="#",q=()=>{let V=Math.floor(M.x-S),U=Math.floor(M.x+S),Y=Math.floor(M.y-S),J=Math.floor(M.y+S);for(let ce=Y;ce<=J;ce++)for(let be=V;be<=U;be++){if(!N(be,ce))continue;let De=Math.max(be,Math.min(M.x,be+1)),ee=Math.max(ce,Math.min(M.y,ce+1)),oe=M.x-De,Re=M.y-ee,Ce=Math.hypot(oe,Re);if(Ce<S)if(Ce>1e-6){let _e=oe/Ce,Oe=Re/Ce;M.x=De+_e*S,M.y=ee+Oe*S;let at=M.vx*_e+M.vy*Oe;at<0&&(M.vx-=1.4*at*_e,M.vy-=1.4*at*Oe)}else{let _e=M.x-be,Oe=be+1-M.x,at=M.y-ce,et=ce+1-M.y,ct=Math.min(_e,Oe,at,et);ct===_e?(M.x=be-S,M.vx=-Math.abs(M.vx)*.4):ct===Oe?(M.x=be+1+S,M.vx=Math.abs(M.vx)*.4):ct===at?(M.y=ce-S,M.vy=-Math.abs(M.vy)*.4):(M.y=ce+1+S,M.vy=Math.abs(M.vy)*.4)}}},L=V=>{r.current||(r.current=!0,o.current(V))},k=V=>{let U=Math.min(.033,Math.max(.001,(V-T)/1e3));T=V;let Y=(V-O)/1e3,J=Math.max(0,25-Y);Math.ceil(J)!==F&&(F=Math.ceil(J),h(F)),J<=0&&L(!0);let ce=0,be=0;t.current.active&&(ce+=t.current.x,be+=t.current.y),n.current.active&&(ce+=n.current.x,be+=n.current.y),ce+=s.current.x,be+=s.current.y,ce=Math.max(-1.4,Math.min(1.4,ce)),be=Math.max(-1.4,Math.min(1.4,be));let De=9.5;M.vx+=ce*De*U,M.vy+=be*De*U;let ee=Math.exp(-2.2*U);M.vx*=ee,M.vy*=ee;let oe=Math.hypot(M.vx,M.vy);oe>5.5&&(M.vx*=5.5/oe,M.vy*=5.5/oe);let Re=3;for(let he=0;he<Re;he++)M.x+=M.vx*U/Re,M.y+=M.vy*U/Re,q();v.stun>0&&(v.stun-=U);let Ce=b[(y+1)%b.length],_e=Ce.x-v.x,Oe=Ce.y-v.y,at=Math.hypot(_e,Oe);at<.08?y=(y+1)%b.length:(v.x+=_e/at*1.15*U,v.y+=Oe/at*1.15*U);let et=Math.hypot(M.x-v.x,M.y-v.y);if(et<.62&&v.stun<=0){let he=et>1e-4?(M.x-v.x)/et:0,Me=et>1e-4?(M.y-v.y)/et:-1;M.vx=he*4.2,M.vy=Me*4.2,v.stun=.8}Math.hypot(M.x-(_.c+.5),M.y-(_.r+.5))<.42&&L(!0);let ct=Math.min(window.devicePixelRatio||1,2),Be=g.clientWidth,X=g.clientHeight;(g.width!==Math.floor(Be*ct)||g.height!==Math.floor(X*ct))&&(g.width=Math.floor(Be*ct),g.height=Math.floor(X*ct)),f.setTransform(ct,0,0,ct,0,0),f.fillStyle="#050407",f.fillRect(0,0,Be,X);let $=Math.min((Be-24)/cs,(X-150)/wr),re=(Be-$*cs)/2,ae=92+Math.max(0,(X-150-$*wr)/2),j=Y;for(let he=0;he<wr;he++)for(let Me=0;Me<cs;Me++){let Ye=re+Me*$,nt=ae+he*$;if(Rr[he][Me]==="#"){let pt=f.createLinearGradient(Ye,nt,Ye,nt+$);pt.addColorStop(0,"#4a4036"),pt.addColorStop(1,"#241d17"),f.fillStyle=pt,f.fillRect(Ye,nt,$+.5,$+.5),f.strokeStyle="rgba(0,0,0,0.55)",f.lineWidth=1,f.strokeRect(Ye+.5,nt+.5,$-1,$-1),f.fillStyle="rgba(255,220,160,0.06)",f.fillRect(Ye+2,nt+2,$-4,$*.18)}else f.fillStyle=(he+Me)%2===0?"#1a1512":"#171310",f.fillRect(Ye,nt,$+.5,$+.5)}for(let[he,Me]of[[0,2],[cs-1,4],[0,8],[cs-1,10],[5,0]]){let Ye=re+(he+.5)*$,nt=ae+(Me+.5)*$,pt=.75+.25*Math.sin(j*13+he*2+Me),P=f.createRadialGradient(Ye,nt,1,Ye,nt,$*2.2*pt);P.addColorStop(0,"rgba(255,170,60,0.55)"),P.addColorStop(1,"rgba(255,120,20,0)"),f.fillStyle=P,f.beginPath(),f.arc(Ye,nt,$*2.2*pt,0,Math.PI*2),f.fill(),f.fillStyle=`rgba(255,${Math.floor(190+40*pt)},90,0.95)`,f.beginPath(),f.ellipse(Ye,nt-2,$*.12,$*.22*pt,0,0,Math.PI*2),f.fill()}{let he=re+(_.c+.5)*$,Me=ae+(_.r+.5)*$,Ye=.8+.2*Math.sin(j*5),nt=f.createRadialGradient(he,Me,1,he,Me,$*1.1);nt.addColorStop(0,`rgba(255,236,150,${.95*Ye})`),nt.addColorStop(.6,"rgba(255,190,60,0.55)"),nt.addColorStop(1,"rgba(255,170,40,0)"),f.fillStyle=nt,f.beginPath(),f.arc(he,Me,$*1.1,0,Math.PI*2),f.fill(),f.strokeStyle="#ffe27a",f.lineWidth=3,f.beginPath(),f.arc(he,Me,$*.38,0,Math.PI*2),f.stroke(),f.save(),f.translate(he,Me),f.rotate(j*1.8),f.strokeStyle="rgba(255,245,200,0.8)",f.lineWidth=2,f.beginPath(),f.arc(0,0,$*.26,0,Math.PI*1.3),f.stroke(),f.restore()}{let he=re+v.x*$,Me=ae+v.y*$,Ye=f.createRadialGradient(he,Me,1,he,Me,$*.7);Ye.addColorStop(0,"rgba(10,0,0,0.95)"),Ye.addColorStop(.7,"rgba(60,10,10,0.55)"),Ye.addColorStop(1,"rgba(80,0,0,0)"),f.fillStyle=Ye,f.beginPath(),f.arc(he,Me,$*.7,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(210,180,140,0.75)",f.lineWidth=2.5,f.beginPath(),f.arc(he-$*.2,Me-$*.18,$*.16,Math.PI*.9,Math.PI*1.9),f.stroke(),f.beginPath(),f.arc(he+$*.2,Me-$*.18,$*.16,Math.PI*1.1,Math.PI*2.1),f.stroke(),f.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",f.beginPath(),f.arc(he-$*.1,Me-$*.05,$*.045,0,Math.PI*2),f.fill(),f.beginPath(),f.arc(he+$*.1,Me-$*.05,$*.045,0,Math.PI*2),f.fill()}{let he=re+M.x*$,Me=ae+M.y*$,Ye=S*$;f.fillStyle="rgba(0,0,0,0.45)",f.beginPath(),f.ellipse(he+2,Me+3,Ye,Ye*.8,0,0,Math.PI*2),f.fill();let nt=f.createRadialGradient(he-Ye*.35,Me-Ye*.4,Ye*.1,he,Me,Ye);nt.addColorStop(0,"#ffffff"),nt.addColorStop(.35,"#f1d59a"),nt.addColorStop(.75,"#b8862f"),nt.addColorStop(1,"#5a3d12"),f.fillStyle=nt,f.beginPath(),f.arc(he,Me,Ye,0,Math.PI*2),f.fill()}n.current.active&&(f.strokeStyle="rgba(255,220,140,0.5)",f.lineWidth=2,f.beginPath(),f.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),f.stroke()),I=requestAnimationFrame(k)};return I=requestAnimationFrame(k),()=>cancelAnimationFrame(I)},[]);let u=g=>{g.preventDefault(),g.stopPropagation();try{g.currentTarget.setPointerCapture(g.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:g.clientX,oy:g.clientY}},p=g=>{if(!n.current.active)return;g.stopPropagation();let f=(g.clientX-n.current.ox)/60,E=(g.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,f)),n.current.y=Math.max(-1,Math.min(1,E))},m=g=>{g.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},x={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Ii.jsxs)("div",{onPointerDown:u,onPointerMove:p,onPointerUp:m,onPointerCancel:m,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Ii.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Ii.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Ii.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Ii.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",l,"s"]})]}),(0,Ii.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[a!=="on"&&(0,Ii.jsx)("button",{style:x,onPointerDown:g=>{g.stopPropagation(),d()},children:a==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Ii.jsx)("button",{style:{...x,opacity:.8},onPointerDown:g=>{g.stopPropagation(),r.current||(r.current=!0,o.current(!0))},children:"Escape"})]})]})}var GE={sparta:{clip:"sparta",speaker:"LEONIDAS \xB7 THE HOT GATES",quote:"\u201CTHIS IS SPARTA! Shields locked \u2014 push them back!\u201D",cooldown:12},floor1_hades:{clip:"floor1_hades",speaker:"HADES \xB7 CHAPTER 1",quote:"\u201CPay the ferryman, mortal. Cerberus guards the gates of the Underworld!\u201D",cooldown:20},floor2_poseidon:{clip:"floor2_poseidon",speaker:"POSEIDON \xB7 CHAPTER 2",quote:"\u201CBy the trident! Sail for Ithaca \u2014 if the Abyssal Sea lets you survive!\u201D",cooldown:20},floor3_ares:{clip:"floor3_ares",speaker:"ARES \xB7 CHAPTER 3",quote:"\u201CBlood and bronze! Prove your might in the War Forge of Ares!\u201D",cooldown:20},floor4_hermes:{clip:"floor4_hermes",speaker:"HERMES \xB7 CHAPTER 4",quote:"\u201CToo slow, hero! Catch the wind of Olympus if you can!\u201D",cooldown:20},floor5_apollo:{clip:"floor5_apollo",speaker:"APOLLO \xB7 CHAPTER 5",quote:"\u201CFace the blinding fire of the Sun Chariot!\u201D",cooldown:20},floor6_artemis:{clip:"floor6_artemis",speaker:"HERCULES \xB7 CHAPTER 6",quote:"\u201CCut one head, two more rise \u2014 strike with the strength of Hercules!\u201D",cooldown:20},floor7_hephaestus:{clip:"floor7_hephaestus",speaker:"HEPHAESTUS \xB7 CHAPTER 7",quote:"\u201CForged in fire and thunder! Let's see if your armor holds!\u201D",cooldown:20},floor8_athena:{clip:"floor8_athena",speaker:"ATHENA \xB7 CHAPTER 8",quote:"\u201CThe walls of Troy stand before you... beware the wooden horse!\u201D",cooldown:20},floor9_hera:{clip:"floor9_hera",speaker:"HERA \xB7 CHAPTER 9",quote:"\u201CYou have battled through legends, hero \u2014 now prove you are worthy of Olympus!\u201D",cooldown:20},floor10_zeus:{clip:"floor10_zeus",speaker:"ZEUS \xB7 CHAPTER 10",quote:"\u201CI am the King of the Gods! Face the wrath of Zeus!\u201D",cooldown:20},odyssey_sail:{clip:"odyssey_sail",speaker:"ODYSSEUS \xB7 THE VOYAGE HOME",quote:"\u201CAll aboard for Ithaca! Hold fast!\u201D",cooldown:12},victory_olympus:{clip:"victory_olympus",speaker:"THE ORACLE \xB7 OLYMPUS CONQUERED",quote:"\u201CMount Olympus is yours! Your legend will echo for eternity!\u201D",cooldown:20}},dc=["floor1_hades","floor2_poseidon","floor3_ares","floor4_hermes","floor5_apollo","floor6_artemis","floor7_hephaestus","floor8_athena","floor9_hera","floor10_zeus"],Ar=["sparta",...dc,"odyssey_sail","victory_olympus"],kE=3.8,zE="15";function No(i){return new URL("./voices/"+i+".mp3?v="+zE,window.location.href).href}var fc=class{audios=new Map;current=null;currentClip=null;unlocked=!1;lastFired=new Map;floorSpoken=new Set;listeners=new Set;bannerTimer=null;soundOn;banner={clip:null,speaker:"",quote:"",visible:!1,seq:0};log=[];installed=!1;constructor(e){this.soundOn=e}installUnlock(){if(this.installed||typeof window>"u")return;this.installed=!0;let e=()=>this.unlock(),t={capture:!0,passive:!0};window.addEventListener("pointerdown",e,t),window.addEventListener("touchstart",e,t),window.addEventListener("touchend",e,t),window.addEventListener("mousedown",e,t),window.addEventListener("keydown",e,t)}getAudio(e){let t=this.audios.get(e);return t||(t=document.createElement("audio"),t.preload="auto",t.src=No(e),t.playsInline=!0,t.setAttribute("playsinline",""),this.audios.set(e,t)),t}preloadAll(){for(let e of Ar)try{this.getAudio(e).load()}catch{}}unlock(){if(!this.unlocked){this.unlocked=!0;for(let e of Ar){let t=this.getAudio(e);try{t.muted=!0;let n=t.play(),s=()=>{if(!(this.current===t&&!t.paused&&!t.muted)){if(this.current===t&&t.muted){t.muted=!1;return}try{t.pause(),t.currentTime=0}catch{}t.muted=!1}};n&&typeof n.then=="function"?n.then(s).catch(()=>{this.current!==t&&(t.muted=!1)}):s()}catch{t.muted=!1}}}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(){for(let e of this.listeners)e(this.banner)}stopVoice(){if(this.current)try{this.current.pause(),this.current.currentTime=0}catch{}this.current=null,this.currentClip=null}hideBanner(){this.bannerTimer!==null&&(window.clearTimeout(this.bannerTimer),this.bannerTimer=null),this.banner.visible&&(this.banner={...this.banner,visible:!1},this.emit())}resetRun(){this.pendingFloor=null,this.floorSpoken.clear(),this.stopVoice(),this.hideBanner()}now(){return performance.now()/1e3}note(e,t,n){this.log.push({clip:e,at:+this.now().toFixed(2),played:t,reason:n}),this.log.length>60&&this.log.shift()}trigger(e,t){let n=GE[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(!t?.force&&r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"cooldown"),!1;if(this.lastFired.set(e,s),this.bannerTimer!==null&&window.clearTimeout(this.bannerTimer),this.banner={clip:e,speaker:n.speaker,quote:n.quote,visible:!0,seq:this.banner.seq+1},this.emit(),this.bannerTimer=window.setTimeout(()=>{this.bannerTimer=null,this.hideBanner()},kE*1e3),this.stopVoice(),!this.soundOn())return this.note(e,!1,"sound-off"),!0;let o=this.getAudio(e);try{o.muted=!1,o.volume=1;try{o.currentTime=0}catch{}this.current=o,this.currentClip=e;let a=o.play();a&&typeof a.catch=="function"?a.then(()=>this.note(e,!0,"played")).catch(c=>this.note(e,!1,"play-blocked:"+String(c?.name??c))):this.note(e,!0,"played")}catch(a){this.note(e,!1,"error:"+String(a))}return!0}pendingFloor=null;pendingTimer=null;enterFloor(e,t=!1){let n=Math.max(1,Math.min(10,Math.round(e)));return!t&&this.floorSpoken.has(n)?!1:(this.floorSpoken.add(n),this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail")?(this.pendingFloor=n,this.schedulePending(),this.note(dc[n-1],!1,"deferred-after-"+this.currentClip),!1):this.trigger(dc[n-1],{force:!0}))}schedulePending(){this.pendingTimer===null&&(this.pendingTimer=window.setTimeout(()=>{if(this.pendingTimer=null,this.pendingFloor===null)return;if(this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail")){this.schedulePending();return}let e=this.pendingFloor;this.pendingFloor=null,this.trigger(dc[e-1],{force:!0})},400))}leaveFloor(e){this.floorSpoken.delete(Math.round(e))}debug(){return{unlocked:this.unlocked,soundOn:this.soundOn(),banner:{...this.banner},currentClip:this.currentClip,speaking:!!this.current&&!this.current.paused,loaded:Ar.map(e=>{let t=this.audios.get(e);return{clip:e,src:t?.src??No(e),readyState:t?.readyState??0}}),log:[...this.log]}}};var Ve=Fo(Do()),ip="wrath_cam_preset_v14",tp=.54,eu=["ball","low","high"];function np(){try{let i=window.localStorage.getItem(ip);if(i==="ball"||i==="low"||i==="high")return i}catch{}return"ball"}function VE(i){try{window.localStorage.setItem(ip,i)}catch{}}var WE=qi.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function XE(i,e){let t=qi[i],n=WE[i],s=Math.max(0,Math.min(n.total,e));for(let o=1;o<n.cum.length;o++)if(s<=n.cum[o]||o===n.cum.length-1){let a=Math.max(1e-4,n.cum[o]-n.cum[o-1]),c=Math.max(0,Math.min(1,(s-n.cum[o-1])/a)),l=t.points3d[o-1],h=t.points3d[o];return{x:l.x+(h.x-l.x)*c,y:l.y+(h.y-l.y)*c,z:l.z+(h.z-l.z)*c,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var nu=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let o=t+r*.065,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.13,o),c.gain.exponentialRampToValueAtTime(.001,o+.24),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.14,r),a.gain.exponentialRampToValueAtTime(.001,r+.36),o.connect(a),a.connect(this.ctx.destination),o.start(r),o.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let o=this.ctx.createGain();o.gain.setValueAtTime(.32,e),o.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let o=t+r*.06,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.14,o),c.gain.exponentialRampToValueAtTime(.001,o+.25),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let o=ht[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?o*2:o*.75,n),s.frequency.exponentialRampToValueAtTime(t?o*.55:o*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let o=t+r*.12,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=e?"triangle":"sine",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.14,o),c.gain.exponentialRampToValueAtTime(.001,o+.3),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++){let c=a/this.ctx.sampleRate;n[a]=(Math.random()*2-1)*Math.exp(-c*26)*.6+Math.sin(2*Math.PI*1860*c)*Math.exp(-c*14)*.25+Math.sin(2*Math.PI*2740*c)*Math.exp(-c*18)*.18}let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let o=this.ctx.createGain();o.gain.setValueAtTime(.5,e),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(e),[98,98,130.8].forEach((a,c)=>{if(!this.ctx)return;let l=e+.05+c*.13,h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(a,l),h.frequency.linearRampToValueAtTime(a*.94,l+.11),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(.16,l+.02),d.gain.exponentialRampToValueAtTime(.001,l+.12);let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=700,h.connect(u),u.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,o)=>{if(!this.ctx)return;let a=e+o*.11,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(r,a),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.2,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.45),c.connect(l),l.connect(this.ctx.destination),c.start(a),c.stop(a+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=600,t.connect(s),s.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},sp="wrath_pinball_best_v1";function gc(){try{let i=window.localStorage.getItem(sp),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function pc(i){try{window.localStorage.setItem(sp,String(Math.floor(i)))}catch{}}function tu(){return{mode:"attract",time:0,score:0,best:gc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:Hi.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:di.map(()=>0),targetDown:fi.map(()=>!1),targetFlash:fi.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:qi.map(()=>0),godFlash:ht.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:Bn.x,y:Bn.y,heading:0,phase:0,t:0,dur:Yh,fromX:Bn.x,fromY:Bn.y,toX:Bn.x,toY:Bn.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1},labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function mc(i,e,t,n,s,r){let o=s-t,a=r-n,c=o*o+a*a,l=0;return c>1e-6&&(l=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/c))),{cx:t+l*o,cy:n+l*a,t:l}}function YE({hud:i,onStart:e,onSound:t,questMode:n,onMode:s,onUpgrades:r,onPause:o,paused:a,drachmas:c,camPreset:l,onCam:h}){let d=ht[Math.max(0,Math.min(9,i.realm-1))],u="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",p={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,Ve.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,Ve.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,Ve.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}}),(0,Ve.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${d.cssPrimary}44`},children:[(0,Ve.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,Ve.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,Ve.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${d.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,Ve.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}})]}),(0,Ve.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,Ve.jsx)("div",{style:{flex:1}}),(0,Ve.jsxs)("div",{style:{display:"flex",gap:3,flexShrink:0,alignItems:"center"},children:[(0,Ve.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":l,onClick:h,title:"Camera: BALL / LOW / HIGH",style:{...p,padding:"0 5px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif'},children:["CAM\xB7",l.toUpperCase()]}),(0,Ve.jsx)("div",{"data-v13":"mode-toggle",style:{display:"flex",height:22,borderRadius:999,border:"1px solid #c9a24a",overflow:"hidden",background:"#111217"},children:["quest","classic"].map(m=>(0,Ve.jsx)("button",{type:"button","data-v13-mode":m,onClick:()=>s(m),style:{border:"none",padding:"0 6px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.3,cursor:"pointer",color:n===m?"#1a1206":"#d9c28a",background:n===m?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:m==="quest"?"QUEST":"CLASSIC"},m))}),n==="quest"&&(0,Ve.jsxs)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:r,"data-v13":"upgrades-btn",children:["\u25C9",c]}),i.mode==="playing"&&(0,Ve.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:o,"data-v13":"pause-btn",children:a?"\u25B6":"\u275A\u275A"}),(0,Ve.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:e,children:"New"}),(0,Ve.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:t,children:i.sound?"On":"Off"})]})]}),(0,Ve.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${d.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${d.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,Ve.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,Ve.jsxs)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:[Math.round(i.score).toLocaleString("en-US"),(0,Ve.jsxs)("span",{"data-v14":"best",style:{marginLeft:8,fontSize:10,fontWeight:700,letterSpacing:.4,color:"#d9c28a",textShadow:"none",verticalAlign:"middle",whiteSpace:"nowrap"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?" \xB7 \u2605"+i.summits:""]})]}),(0,Ve.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":d.cssPrimary,textShadow:`0 0 7px ${d.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${d.level}/10 ${d.name}`})]}),(0,Ve.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,Ve.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,Ve.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${d.cssPrimary}, ${d.cssAccent})`,boxShadow:`0 0 8px ${d.cssPrimary}`,transition:"width 120ms linear"}})}),(0,Ve.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,Ve.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,Ve.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function qE(){let i=qt(null),e=qt(null),t=qt(null),n=qt(tu()),s=qt(null),r=qt(!1),o=qt(new nu),a=qt(new Map),c=qt({L:!1,R:!1}),l=qt(Lo()),h=qt(As()),d=qt(Zh()),u=qt(!1),p=qt(!1),m=qt(!1),[x,g]=Fn(()=>Zh()),f=qt(null);f.current||(f.current=new fc(()=>o.current.enabled));let[E,_]=Fn({clip:null,speaker:"",quote:"",visible:!1,seq:0}),M=qt(0),S=qt(np()),[b,y]=Fn(()=>np()),v=fn(()=>{let P=eu[(eu.indexOf(S.current)+1)%eu.length];S.current=P,VE(P),y(P)},[]),I=qt(0),T=qt(0);Li(()=>(document.body.classList.toggle("wrath-quest-fs",x==="quest"),()=>document.body.classList.remove("wrath-quest-fs")),[x]);let[O,F]=Fn(!1),[N,q]=Fn(!1),[L,k]=Fn([]),[V,U]=Fn(!1),[Y,J]=Fn(()=>({drachmas:As().drachmas,floor:1,phase:"combat",mode:"attract",dashFrac:1,dashReady:!0,upgrades:As().upgrades,bestFloor:As().bestFloor})),[ce,be]=Fn(!1),[De,ee]=Fn({score:0,best:gc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),oe=fn(()=>{let P=n.current,le=c.current.L,Se=c.current.R;a.current.forEach(Tt=>{Tt==="L"&&(le=!0),Tt==="R"&&(Se=!0)}),P.tilted&&(le=!1,Se=!1);let Te=!1,me=!1;for(let Tt of P.flippers){let st=Tt.side==="L"?le:Se;st&&!Tt.pressed&&(Te=!0),!st&&Tt.pressed&&(me=!0),Tt.pressed=st}Te?o.current.flipper(!0):me&&o.current.flipper(!1)},[]),Re=fn(()=>{a.current.clear(),c.current.L=!1,c.current.R=!1;let P=n.current;for(let le of P.flippers)le.pressed=!1},[]),Ce=fn((P,le,Se,Te=1.8)=>{let me=n.current;me.bannerText=P,me.bannerSub=le,me.bannerColor=Se,me.bannerT=Te},[]),_e=fn((P=!0)=>{let le=n.current,Se={id:le.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};le.balls.push(Se),P&&(le.autoLaunchTimer=.42)},[]),Oe=fn((P=1)=>{let le=n.current,Se=!1;for(let Te of le.balls)Te.shooter&&(Te.shooter=!1,Te.vy=-(1020+P*240+Math.random()*80),Te.vx=-15,Se=!0);Se&&(le.sisyphusPush=1,le.sisyphusReturn=0,le.plungerPull=0,le.plungerCharging=!1,o.current.launch())},[]),at=fn(()=>{o.current.unlock(),f.current?.unlock();let P=Math.max(n.current.best,gc()),le=tu();le.mode="playing",le.best=P,le.camY=2225,n.current=le,globalThis.__wrathGame=le,_e(!0);let Se=l.current;d.current==="quest"?(h.current=As(),Xf(Se,h.current),globalThis.__wrathQuest=Se):Object.assign(Se,Lo()),p.current=!1,F(!1),q(!1),d.current!=="quest"&&Ce("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",ht[0].cssPrimary,2),f.current?.resetRun(),M.current=1,f.current?.enterFloor(1,!0)},[_e,Ce]),et=fn(P=>{let le=n.current;if(!le.labyrinthActive)return;le.labyrinthActive=!1,le.labyrinthCooldown=12;let Se=le.balls.find(Te=>Te.id===le.labyrinthBallId)??le.balls.find(Te=>!Te.dead);P&&(le.score+=15e3*le.mult,le.score>le.best&&(le.best=le.score,pc(le.best)),le.labyrinthShield=3,Ce("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),o.current.labyrinthTone(!0)),Se&&(Se.x=wn.x,Se.y=wn.y-6,Se.vx=(Math.random()-.5)*60,Se.vy=-980,Se.stuckT=0,Se.stuckX=Se.x,Se.stuckY=Se.y,Se.rampCooldown=Math.max(Se.rampCooldown,.6)),s.current?.spawnBurst(wn.x,wn.y,16769658,22,4.5),le.lightningFlash=.6,be(!1),r.current=!1},[Ce]),ct=fn(()=>{o.current.enabled=!o.current.enabled,o.current.enabled?o.current.unlock():f.current?.stopVoice(),ee(P=>({...P,sound:o.current.enabled}))},[]),Be=fn(P=>{let le=n.current;if(!(le.mode!=="playing"||le.tilted)){le.tiltCount+=1,le.tiltDecay=3.5,le.shakeX=P*10,le.shakeY=-6,le.shakeT=.16;for(let Se of le.balls)!Se.shooter&&!Se.pegasusCarry&&(Se.vx+=P*115,Se.vy-=75);le.tiltCount>=3?(le.tilted=!0,Re(),Ce("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):Ce("NUDGE!",le.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[Re,Ce]),X=fn(()=>{o.current.unlock(),d.current==="quest"&&(u.current=!0)},[]),$=fn(P=>{if(d.current===P)return;d.current=P,zf(P),g(P);let le=tu();le.best=Math.max(n.current.best,gc()),n.current=le,globalThis.__wrathGame=le,Object.assign(l.current,Lo()),p.current=!1,F(!1),q(!1),f.current?.resetRun(),M.current=0,Re()},[Re]),re=fn(()=>{h.current=As(),J(P=>({...P,drachmas:h.current.drachmas,upgrades:{...h.current.upgrades},bestFloor:h.current.bestFloor})),m.current=!0,U(!0)},[]),ae=fn(()=>{m.current=!1,U(!1)},[]),j=fn(P=>{let le=h.current,Se=le.upgrades[P],Te=$h(P,Se);Te===null||le.drachmas<Te||(le.drachmas-=Te,le.upgrades[P]=Se+1,Po(le),o.current.bumper(660),J(me=>({...me,drachmas:le.drachmas,upgrades:{...le.upgrades}})))},[]),he=fn(()=>{if(n.current.mode!=="playing")return;let le=!p.current;p.current=le,F(le),le&&Re()},[Re]),Me=fn(P=>{let le=l.current;if(le.phase!=="blessing")return;qf(le,P);let Se=Math.min(10,le.floor+1);Jh(le,Se);let Te=Io[Se-1];ls(le,`FLOOR ${Se} \xB7 ${Te.realm}`,`DEFEAT THE ${Te.foes[0].toUpperCase()}S & ${Te.boss.toUpperCase()}!`,2),o.current.realmUp(ht[Se-1].noteHz),M.current=Se,f.current?.enterFloor(Se,!0),q(!1)},[]),Ye=fn(P=>{let le=n.current,Se=le.pegasus;Se.cooldown>0||P.pegasusCarry||(Se.cooldown=4.5,Se.charge+=1,Se.active=!0,Se.carryBallId=P.id,Se.x=P.x,Se.y=P.y,Se.z=2.6,P.pegasusCarry=!0,P.pegasusTargetY=Math.max(135,P.y-500),P.vx=0,P.vy=-440,o.current.pegasusSwoop(),s.current?.spawnBurst(P.x,P.y,16771189,18,4.5),Se.charge>=2?(Se.charge=0,le.mult=Math.min(8,le.mult+1),le.score+=5e4*le.mult,le.score>le.best&&(le.best=le.score,pc(le.best)),Ce("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${le.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(le.score+=2e4*le.mult,le.score>le.best&&(le.best=le.score,pc(le.best)),Ce("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[Ce]),nt=fn(P=>{P.preventDefault(),o.current.unlock();let le=n.current;if(le.mode==="attract"||le.mode==="gameover"){at();return}let Se=i.current;if(!Se)return;try{Se.setPointerCapture(P.pointerId)}catch{}let Te=Se.getBoundingClientRect(),me=(P.clientX-Te.left)/Math.max(1,Te.width),Tt=(P.clientY-Te.top)/Math.max(1,Te.height);if(le.balls.some(mt=>mt.shooter)&&Oe(1),Tt<.22){Be(me<.5?-1:1);return}let st=me<.5?"L":"R";a.current.set(P.pointerId,st),oe()},[at,Oe,Be,oe]),pt=fn(P=>{a.current.has(P.pointerId)&&(a.current.delete(P.pointerId),oe())},[oe]);return Li(()=>{let P=f.current;P.installUnlock();let le=P.subscribe(Te=>_(Te)),Se=window.setTimeout(()=>P.preloadAll(),1200);return globalThis.__wrathStory={clips:Ar,url:Te=>No(Te),trigger:Te=>P.trigger(Te,{force:!0}),enterFloor:Te=>P.enterFloor(Te,!0),unlock:()=>P.unlock(),stop:()=>P.stopVoice(),hide:()=>P.hideBanner(),debug:()=>P.debug(),checkLoads:async()=>Promise.all(Ar.map(async Te=>{try{let me=await fetch(No(Te),{cache:"no-store"}),Tt=await me.arrayBuffer();return{clip:Te,status:me.status,bytes:Tt.byteLength,type:me.headers.get("content-type")}}catch(me){return{clip:Te,status:0,bytes:0,error:String(me)}}}))},()=>{le(),window.clearTimeout(Se)}},[]),Li(()=>{let P=me=>{o.current.unlock();let Tt=n.current;me.code==="ShiftLeft"||me.code==="ArrowLeft"||me.code==="KeyZ"?(c.current.L=!0,oe(),me.code==="ShiftLeft"&&d.current==="quest"&&Tt.mode==="playing"&&!Tt.balls.some(st=>st.shooter)&&X()):me.code==="ShiftRight"||me.code==="ArrowRight"||me.code==="Slash"?(c.current.R=!0,oe(),me.code==="ShiftRight"&&d.current==="quest"&&Tt.mode==="playing"&&!Tt.balls.some(st=>st.shooter)&&X()):me.code==="Space"||me.code==="Enter"?Tt.mode!=="playing"?at():d.current==="quest"&&me.code==="Space"&&!Tt.balls.some(st=>st.shooter)?X():Oe(1):me.code==="KeyD"&&d.current==="quest"?X():me.code==="KeyP"?he():me.code==="KeyX"?Be(-1):me.code==="Period"&&Be(1)},le=me=>{me.code==="ShiftLeft"||me.code==="ArrowLeft"||me.code==="KeyZ"?(c.current.L=!1,oe()):(me.code==="ShiftRight"||me.code==="ArrowRight"||me.code==="Slash")&&(c.current.R=!1,oe())},Se=me=>{me.touches.length===0&&(a.current.clear(),oe())},Te=()=>{document.hidden&&Re()};return window.addEventListener("keydown",P),window.addEventListener("keyup",le),window.addEventListener("blur",Re),window.addEventListener("touchend",Se,{passive:!0}),window.addEventListener("touchcancel",Re,{passive:!0}),document.addEventListener("visibilitychange",Te),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",le),window.removeEventListener("blur",Re),window.removeEventListener("touchend",Se),window.removeEventListener("touchcancel",Re),document.removeEventListener("visibilitychange",Te)}},[oe,Re,at,Oe,Be,X,he]),Li(()=>{let P=e.current,le=t.current,Se=i.current;if(!P||!le||!Se)return;let Te=null;try{Te=new rc(P),s.current=Te,globalThis.__wrathWebGL=!0}catch(D){console.error("WebGL init failed:",D),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let me=new ResizeObserver(()=>{let D=Se.getBoundingClientRect(),C=Math.max(1,Math.floor(D.width)),de=Math.max(1,Math.floor(D.height));Te?.resize(C,de);let Ne=Math.min(window.devicePixelRatio||1,2);le.width=Math.floor(C*Ne),le.height=Math.floor(de*Ne)});me.observe(Se);let Tt=0,st=performance.now(),mt=0,H=D=>{let C=n.current;C.score+=D*C.mult,C.score>C.best&&(C.best=C.score,pc(C.best))},w=()=>d.current==="quest"&&l.current.active,te=()=>{let D=l.current;return w()&&(p.current||m.current||D.phase==="blessing")},Pe=()=>{let D=n.current,C=null;for(let de of D.balls)de.dead||(!C||de.y<C.y)&&(C=de);return C},Ee=()=>n.current,ze=D=>{let C=Ee();C.shakeX=(Math.random()<.5?-1:1)*D,C.shakeY=(Math.random()<.5?-1:1)*D*.6,C.shakeT=Math.max(C.shakeT,.2)},qe=(D,C,de,Ne)=>{(D||C)&&(I.current=Math.max(I.current,.035),T.current=Math.max(T.current,D?.09:.06)),D&&ze(5),de&&Ne&&ze(9)},ge=(D,C,de)=>{let Ne=l.current,Je=h.current;if(!D.alive||Ne.phase!=="combat")return;let tn=Kh(Je)*jh(Ne)*C,fe=de!==null&&Ne.dashBallId===de.id&&Ne.dashT>0;fe&&(tn*=1.6+Je.upgrades.dash*.12+Ne.blessings.hermes*.35,Ne.dashBallId=null,Ne.dashT=0),D.hitCd=.22;let zt=cc(Ne,Je,D,tn);qe(zt.crit,fe,zt.killed,D.boss),fe&&Tr(Ne,D.x,D.y-D.r-34,"DASH STRIKE!","#ffd75e",12),Te?.spawnBurst(D.x,D.y,fe?16766814:16773568,fe?14:6,3),H(Math.round(tn)*10)},xe=()=>{let D=l.current,C=h.current;if(D.phase!=="combat"||hc(D).length>0)return;D.gateOpen=!0,D.gateShatter=1,ze(8),I.current=Math.max(I.current,.035),T.current=Math.max(T.current,.08),D.phase="cleared",D.phaseT=0;let de=lc(D,C,12+D.floor*4,197,Sr(D.floor)+60);C.bestFloor<D.floor&&(C.bestFloor=D.floor),Po(C),H(1e4*D.floor),We(),D.floor>=10?ls(D,"FLOOR CLEARED! GATE UNLOCKED!","ZEUS'S AVATAR HAS FALLEN!",2.2):ls(D,"FLOOR CLEARED! GATE UNLOCKED!","+"+de+" DRACHMAS \xB7 CLIMB TO FLOOR "+(D.floor+1)+"!",2.2),o.current.realmUp(ht[D.floor-1].noteHz)},We=()=>{let D=n.current;D.lightningFlash=Math.max(D.lightningFlash,.7),D.realmFlash=1},rt=(D,C)=>{if(!w())return;let Ne=l.current.enemies.find(Je=>Je.alive&&Je.bumper===D);Ne&&Ne.hitCd<=0&&ge(Ne,1,C),xe()},z=(D,C)=>{if(!w())return;let Ne=l.current.enemies.find(Je=>Je.alive&&Je.target===D);Ne&&Ne.hitCd<=0&&ge(Ne,1.25,C),xe()},pe=(D,C)=>{if(!w())return;let de=l.current,Ne=h.current;if(de.blessings.poseidon<=0||de.phase!=="combat"||de.flipperWaveCd>0)return;de.flipperWaveCd=.45;let Je=170;Ho(de,{kind:"ring",x:D.x,y:D.y,x2:D.x,y2:D.y,life:.5,maxLife:.5,color:"#3fb8ff",r:Je*.6});let tn=!1;for(let fe of de.enemies)fe.alive&&Math.hypot(fe.x-D.x,fe.y-D.y)<Je&&(cc(de,Ne,fe,Kh(Ne)*jh(de)*.6*de.blessings.poseidon,{crit:!1}),tn=!0);tn&&xe()},Ie=D=>{let C=l.current;if(!(C.phase!=="combat"||D.shooter||D.rampId!==null)){for(let de of C.enemies){if(!de.alive||de.bumper>=0||de.target>=0||de.hitCd>0)continue;let Ne=D.x-de.x,Je=D.y-de.y,tn=de.r+9.5,fe=Math.hypot(Ne,Je);if(fe<tn&&fe>1e-4){let zt=Ne/fe,Qt=Je/fe;D.x=de.x+zt*(tn+.5),D.y=de.y+Qt*(tn+.5);let ln=D.vx*zt+D.vy*Qt;ln<0&&(D.vx-=1.6*ln*zt,D.vy-=1.6*ln*Qt),D.vx+=zt*120,D.vy+=Qt*120,ge(de,1,D)}}xe()}},ke=D=>{let C=l.current;if(D.shooter||D.rampId!==null||D.pegasusCarry||D.odysseyCarry)return;let de=Sr(C.floor);C.gateOpen?C.phase==="cleared"&&C.floor<10&&D.y<de-9.5&&Ze():C.phase==="combat"&&D.vy<0&&D.y-9.5<de&&D.y>de-80&&(D.y=de+9.5,D.vy=Math.max(160,Math.abs(D.vy)*.55),C.calloutT<=.2&&ls(C,"GOLDEN GATE SEALED",hc(C).length+" FOES REMAIN ON FLOOR "+C.floor,.9))},Ze=()=>{let D=l.current;D.phase!=="cleared"||D.floor>=10||(D.phase="blessing",D.picker=Yf(D),k([...D.picker]),q(!0),Re())},Qe=()=>{let D=l.current,C=h.current,de=n.current;if(!u.current||(u.current=!1,!w()||de.mode!=="playing"||D.dashCd>0||te()))return;let Ne=de.balls.find(B=>!B.dead&&!B.shooter&&!B.pegasusCarry&&!B.odysseyCarry&&B.rampId===null);if(!Ne)return;let Je=hc(D),tn=197,fe=Sr(D.floor)+30,zt=null;if(Je.length>0){let B=1/0;for(let Ae of Je){let ie=Math.hypot(Ae.x-Ne.x,Ae.y-Ne.y);ie<B&&(B=ie,zt=Ae)}tn=zt.x,fe=zt.y}else if(!D.gateOpen)return;let Qt=tn-Ne.x,ln=fe-Ne.y,nn=Math.hypot(Qt,ln)||1;Qt/=nn,ln/=nn;let W=1180+C.upgrades.dash*50;Ne.vx=Qt*W,Ne.vy=ln*W,Ne.stuckT=0,Ne.stuckX=Ne.x,Ne.stuckY=Ne.y,D.dashCd=Qh(D,C),D.dashFlash=1,D.dashBallId=Ne.id,D.dashT=1.1,D.dashTargetId=zt?zt.id:-1,Ho(D,{kind:"dash",x:Ne.x,y:Ne.y,x2:Ne.x+Qt*120,y2:Ne.y+ln*120,life:.4,maxLife:.4,color:"#ffd75e",r:0}),Te?.spawnBurst(Ne.x,Ne.y,16766814,16,2),o.current.pegasusSwoop()},gt=D=>{let C=l.current,de=h.current,Ne=n.current;if(!(!w()||Ne.mode!=="playing")&&!(p.current||m.current)&&(Zf(C,D),C.dashT>0&&(C.dashT-=D*tp,C.dashT<=0&&(C.dashBallId=null)),C.phase!=="blessing")){if(Qe(),C.blessings.ares>0&&(C.trailT-=D,C.trailT<=0)){C.trailT=.06;for(let Je of Ne.balls)!Je.dead&&!Je.shooter&&Te?.spawnBurst(Je.x,Je.y+6,16738858,1,1.2)}if(C.phase==="cleared")if(C.phaseT+=D,C.floor>=10){if(C.phaseT>1.4){C.phase="victory",de.wins+=1,de.bestFloor=10;let Je=lc(C,de,120,197,120);Po(de),ls(C,"OLYMPUS CONQUERED!","ODYSSEY COMPLETE \xB7 +"+Je+" DRACHMAS",6),f.current?.trigger("victory_olympus"),Ne.mode="gameover"}}else{let Je=Pe();(C.phaseT>6||Je&&Je.y<Vf(C.floor)-250)&&Ze()}}},Le=D=>{let C=l.current;if(C.shieldReady)C.shieldReady=!1,Tr(C,D.x,D.y-60,"AEGIS SAVED YOU!","#ffd166",14);else if(C.hearts>0)C.hearts-=1,Tr(C,D.x,D.y-60,"-1 \u2665","#ff4d6a",16);else return!1;return D.dead=!1,D.shooter=!1,D.x=197,D.y=2330,D.vx=(Math.random()-.5)*80,D.vy=-760,D.z=0,D.rampId=null,D.stuckT=0,D.stuckX=D.x,D.stuckY=D.y,Te?.spawnBurst(D.x,D.y,16765286,18,4),ls(C,"THE FATES SPARE YOU!",C.hearts+" HEART"+(C.hearts===1?"":"S")+" LEFT",1.4),o.current.realmUp(330),!0},At=D=>{let C=n.current;C.time+=D;for(let W=0;W<C.bumperFlash.length;W++)C.bumperFlash[W]=Math.max(0,C.bumperFlash[W]-D*4.5);for(let W=0;W<C.targetFlash.length;W++)C.targetFlash[W]=Math.max(0,C.targetFlash[W]-D*4);for(let W=0;W<C.slingFlash.length;W++)C.slingFlash[W]=Math.max(0,C.slingFlash[W]-D*5);for(let W=0;W<C.checkpointFlash.length;W++)C.checkpointFlash[W]=Math.max(0,C.checkpointFlash[W]-D*3);for(let W=0;W<C.checkpointCooldown.length;W++)C.checkpointCooldown[W]=Math.max(0,C.checkpointCooldown[W]-D);for(let W=0;W<C.rampFlash.length;W++)C.rampFlash[W]=Math.max(0,C.rampFlash[W]-D*2.2);for(let W=0;W<C.godFlash.length;W++)C.godFlash[W]=Math.max(0,C.godFlash[W]-D*2.8);C.lightningFlash=Math.max(0,C.lightningFlash-D*1.4),C.realmFlash=Math.max(0,C.realmFlash-D*1.8),C.bannerT>0&&(C.bannerT=Math.max(0,C.bannerT-D)),C.pegasus.cooldown>0&&(C.pegasus.cooldown=Math.max(0,C.pegasus.cooldown-D)),C.odyssey.cooldown>0&&(C.odyssey.cooldown=Math.max(0,C.odyssey.cooldown-D));{let W=C.odyssey;if(W.phase===0){let B=Bn.x+Math.sin(C.time*.5)*26,Ae=Bn.y+Math.cos(C.time*.37)*10,ie=B-W.x;W.x+=(B-W.x)*Math.min(1,D*3),W.y+=(Ae-W.y)*Math.min(1,D*3);let dt=(ie>=0?0:Math.PI)-W.heading;for(;dt>Math.PI;)dt-=Math.PI*2;for(;dt<-Math.PI;)dt+=Math.PI*2;W.heading+=dt*Math.min(1,D*2.5),W.rowRate=1,W.carry=!1}else if(W.phase===1){W.t+=D;let B=Math.min(1,W.t/W.dur),Ae=B*B*(3-2*B),ie=W.toX-W.fromX,ue=W.toY-W.fromY,dt=Math.hypot(ie,ue)||1,sn=Math.sin(B*Math.PI)*Math.min(70,dt*.18)*(W.toX>=W.fromX?-1:1),Zt=W.fromX+ie*Ae+-ue/dt*sn,Kt=W.fromY+ue*Ae+ie/dt*sn,dn=Zt-W.x,cn=Kt-W.y;dn*dn+cn*cn>.01&&(W.heading=Math.atan2(cn,dn)),W.x=Zt,W.y=Kt,W.rowRate=2.6,W.carry=!0;let wt=C.balls.find(R=>R.id===W.ballId);wt&&!wt.dead&&(wt.x=W.x+7,wt.y=W.y,wt.vx=0,wt.vy=0,wt.z=.92,wt.odysseyCarry=!0),B>=1&&(wt&&!wt.dead&&(wt.odysseyCarry=!1,wt.x=W.destX,wt.y=W.destY,wt.z=0,wt.vx=(Math.random()-.5)*120,wt.vy=W.destName==="OLYMPUS"?-150:190,wt.stuckT=0,wt.stuckX=wt.x,wt.stuckY=wt.y,wt.boxT=0,wt.boxMinX=wt.boxMaxX=wt.x,wt.boxMinY=wt.boxMaxY=wt.y,wt.rampCooldown=Math.max(wt.rampCooldown,.8),Te?.spawnBurst(wt.x,wt.y,8382719,18,4)),W.ballId=null,W.carry=!1,W.cooldown=Hf,W.phase=2,W.t=0,W.dur=1.3,W.fromX=W.x,W.fromY=W.y,Ce(`LANDED AT ${W.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{W.t+=D;let B=Math.min(1,W.t/W.dur),Ae=B*B*(3-2*B),ie=Bn.x+Math.sin(C.time*.5)*26,ue=Bn.y+Math.cos(C.time*.37)*10,dt=W.fromX+(ie-W.fromX)*Ae,sn=W.fromY+(ue-W.fromY)*Ae,Zt=dt-W.x,Kt=sn-W.y;Zt*Zt+Kt*Kt>.01&&(W.heading=Math.atan2(Kt,Zt)),W.x=dt,W.y=sn,W.rowRate=1.6,B>=1&&(W.phase=0,W.t=0)}}if(C.shakeT>0&&(C.shakeT=Math.max(0,C.shakeT-D),C.shakeT<=0&&(C.shakeX=0,C.shakeY=0)),C.tiltDecay>0&&(C.tiltDecay-=D,C.tiltDecay<=0&&(C.tiltCount=Math.max(0,C.tiltCount-1))),C.mode==="attract"){let W=(Math.sin(C.time*.28-Math.PI*.5)+1)*.5;C.camY=2160-W*1780,C.activeRealm=Uo(C.camY).level,C.pegasus.wingPhase+=D*7.2,C.pegasus.x=197+Math.sin(C.time*.9)*115,C.pegasus.y=C.camY-120+Math.cos(C.time*1.1)*45,C.pegasus.z=3.6+Math.sin(C.time*2.2)*.45,C.pegasus.heading=Math.cos(C.time*.9)*.42;return}if(C.autoLaunchTimer>0&&(C.autoLaunchTimer-=D,C.plungerPull=Math.min(1,(.42-C.autoLaunchTimer)*2.4),C.autoLaunchTimer<=0&&Oe(1)),C.labyrinthActive){C.labyrinthTime+=D;return}if(gt(D),te())return;if(I.current>0){I.current-=D;return}let de=8,Ne=D*tp,Je=Ne/de,tn=570;for(let W=0;W<de;W++){for(let B=0;B<C.flippers.length;B++){let Ae=C.flippers[B],ie=Hi[B];Ae.prevAngle=Ae.angle;let ue=Ae.pressed?ie.upAngle:ie.restAngle,dt=Ae.pressed?25:14,sn=ue-Ae.angle,Zt=dt*Je;Math.abs(sn)<=Zt?Ae.angle=ue:Ae.angle+=Math.sign(sn)*Zt,Ae.omega=(Ae.angle-Ae.prevAngle)/Je}for(let B of C.balls){if(B.dead)continue;if(B.odysseyCarry){B.vx=0,B.vy=0,B.z=.92;continue}if(B.pegasusCarry){B.x+=(197-B.x)*Math.min(1,Je*6),B.y-=520*Je,B.vx=0,B.vy=-520,C.pegasus.x=B.x,C.pegasus.y=B.y-10,C.pegasus.z=3.2,C.pegasus.heading=0,B.y<=B.pegasusTargetY&&(B.pegasusCarry=!1,B.vy=-260,B.vx=(Math.random()-.5)*90,C.pegasus.active=!1,C.pegasus.carryBallId=null,Te?.spawnBurst(B.x,B.y,16771189,16,4));continue}if(B.rampId!==null){let ie=qi[B.rampId];B.rampDist+=ie.speed*Je;let ue=XE(B.rampId,B.rampDist);B.x=ue.x,B.y=ue.y,B.z=ue.z,B.vx=0,B.vy=ie.kind==="climb"?-ie.speed:ie.speed,C.rampFlash[B.rampId]=Math.max(C.rampFlash[B.rampId],.85),W===0&&Math.random()<.4&&Te?.spawnBurst(B.x,B.y,ie.color,1,2),ue.done&&(B.rampId=null,B.rampDist=0,B.z=0,B.vx=ie.exitVx,B.vy=ie.exitVy,B.rampCooldown=1.2,Te?.spawnBurst(B.x,B.y,ie.color,10,3));continue}if(B.rampCooldown>0&&(B.rampCooldown=Math.max(0,B.rampCooldown-Je)),B.z=0,B.shooter){B.x=776*.5,B.y=2436,B.vx=0,B.vy=0;continue}B.vy+=tn*Je;let Ae=Math.hypot(B.vx,B.vy);if(Ae>1380){let ie=1380/Ae;B.vx*=ie,B.vy*=ie}if(B.x+=B.vx*Je,B.y+=B.vy*Je,B.rampCooldown<=0){for(let ie of qi){let ue=B.x-ie.mouthX,dt=B.y-ie.mouthY;if(ue*ue+dt*dt<=ie.mouthR*ie.mouthR&&(ie.minVy===0?Math.hypot(B.vx,B.vy)>=90:B.vy<=ie.minVy)){B.rampId=ie.id,B.rampDist=0,C.rampFlash[ie.id]=1,H(ie.points),o.current.rampRide(ie.kind),Te?.spawnBurst(ie.mouthX,ie.mouthY,ie.color,12,3.5),Ce(ie.name,ie.subtitle,ie.cssColor,2);break}}if(B.rampId!==null)continue}if(C.labyrinthCooldown<=0&&!C.labyrinthActive&&Math.hypot(B.x-wn.x,B.y-wn.y)<wn.r+9.5*.4){C.labyrinthActive=!0,C.labyrinthBallId=B.id,C.labyrinthTime=0,B.vx=0,B.vy=0,B.x=wn.x,B.y=wn.y,o.current.labyrinthTone(!1),Te?.spawnBurst(wn.x,wn.y,13935671,18,3.5),Ce("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2);continue}{let ie=C.odyssey;if(ie.phase===0&&ie.cooldown<=0&&C.mode==="playing"&&!B.dead&&!B.shooter&&!B.pegasusCarry&&B.rampId===null&&Math.hypot(B.x-ie.x,B.y-ie.y)<Lf){let ue=Math.floor(Math.random()*Ts.length);ue===ie.lastDrop&&(ue=(ue+1+Math.floor(Math.random()*(Ts.length-1)))%Ts.length),Math.abs(Ts[ue].y-B.y)<160&&(ue=(ue+3)%Ts.length),ie.lastDrop=ue;let dt=Ts[ue];ie.phase=1,ie.t=0,ie.dur=Yh,ie.fromX=ie.x,ie.fromY=ie.y,ie.destName=dt.name,ie.destX=dt.x,ie.destY=dt.y,ie.toX=dt.x-7,ie.toY=dt.y,ie.ballId=B.id,ie.carry=!0,B.odysseyCarry=!0,B.vx=0,B.vy=0,B.x=ie.x+7,B.y=ie.y,B.z=.92,B.stuckT=0,H(500),o.current.odysseyVoyage(),f.current?.trigger("odyssey_sail"),Te?.spawnBurst(ie.x,ie.y,8382719,16,3.5),Ce("ODYSSEY VOYAGE! +500",`SAILING TO ${dt.name}!`,"#7fe8ff",1.6);continue}}for(let ie of Go)Math.abs(B.x-ie.x)<ie.w*.5+9.5*.5&&Math.abs(B.y-ie.y)<ie.h*.5&&(B.vy=Math.min(B.vy-1800*Je,ie.vy),B.vx+=ie.vx*Je*4,W===0&&Math.random()<.35&&Te?.spawnBurst(B.x,B.y,ht[ie.realm-1].primary,2,2.2));if(!B.shooter&&!B.pegasusCarry&&B.rampId===null){for(let ie of au)if(B.x>=ie.x1&&B.x<=ie.x2&&B.y>=ie.y1&&B.y<=ie.y2){B.vy>xc&&(B.vy=Math.max(xc,B.vy-lu*Je)),B.vx+=(ie.side<0?1:-1)*60*Je,C.phalanxCooldown<=0&&(C.phalanxCooldown=cu,C.phalanxFlash=1,H(300),o.current.phalanx(),Ce("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),f.current?.trigger("sparta"),Te?.spawnBurst(B.x,B.y,14726734,12,3.2));break}}for(let ie=0;ie<Cr.length;ie++){let ue=Cr[ie];B.y<ue.y-165&&B.vy<-80&&!C.checkpointArmed[ie]&&C.checkpointCooldown[ie]<=0&&(C.checkpointArmed[ie]=!0,C.checkpointFlash[ie]=.8),C.checkpointArmed[ie]&&B.vy>0&&B.x>=ue.x1-9.5&&B.x<=ue.x2+9.5&&B.y+9.5>=ue.y-6&&B.y-9.5<=ue.y+10&&(B.y=ue.y-9.5-6,B.vy=-Math.max(460,Math.abs(B.vy)*.85),B.vx+=(Math.random()-.5)*110,C.checkpointArmed[ie]=!1,C.checkpointCooldown[ie]=4,C.checkpointFlash[ie]=1,H(2500),o.current.bumper(420),Te?.spawnBurst(B.x,ue.y,ht[ue.realm-1].primary,10,3))}for(let ie of Oo){let{cx:ue,cy:dt}=mc(B.x,B.y,ie.x1,ie.y1,ie.x2,ie.y2),sn=B.x-ue,Zt=B.y-dt,Kt=Math.hypot(sn,Zt);if(Kt<9.5&&Kt>1e-5){let dn=sn/Kt,cn=Zt/Kt;B.x=ue+dn*9.5,B.y=dt+cn*9.5;let wt=B.vx*dn+B.vy*cn;if(wt<0){let R=ie.rest??.55;B.vx-=(1+R)*wt*dn,B.vy-=(1+R)*wt*cn,ie.sling&&ie.slingId!==void 0&&Math.abs(wt)>65&&(B.vx+=dn*380,B.vy+=cn*380-110,C.slingFlash[ie.slingId]=1,H(1200),o.current.bumper(310),Te?.spawnBurst(ue,dt,ht[C.activeRealm-1].primary,6,2.5))}}}for(let ie=0;ie<C.flippers.length;ie++){let ue=Hi[ie],dt=C.flippers[ie],sn=ue.px+Math.cos(dt.angle)*ue.len,Zt=ue.py+Math.sin(dt.angle)*ue.len,{cx:Kt,cy:dn,t:cn}=mc(B.x,B.y,ue.px,ue.py,sn,Zt),wt=ue.rBase+(ue.rTip-ue.rBase)*cn,R=9.5+wt,Z=B.x-Kt,se=B.y-dn,K=Math.hypot(Z,se);if(K<R&&K>1e-5){let Q=Z/K,Fe=se/K;B.x=Kt+Q*(R+.3),B.y=dn+Fe*(R+.3);let it=Kt-ue.px,Ge=dn-ue.py,je=-dt.omega*Ge,ft=dt.omega*it,yt=B.vx-je,Ht=B.vy-ft,ot=yt*Q+Ht*Fe,Pt=dt.pressed&&Math.abs(dt.omega)<1.5&&Math.abs(dt.angle-ue.upAngle)<.06&&Fe<-.2;if(ot<0){let Wt=Math.abs(dt.omega)>2?.85:.42;if(Pt&&(Wt=.1),B.vx-=(1+Wt)*ot*Q,B.vy-=(1+Wt)*ot*Fe,ue.side==="L"&&dt.omega<-4||ue.side==="R"&&dt.omega>4){let Ot=230+cn*290;B.vx+=Q*Ot*.55,B.vy=Math.min(B.vy-Ot*.88,-680-cn*340)}else cn<.25&&Math.hypot(B.vx,B.vy)<95&&!dt.pressed&&(B.vx+=(ue.side==="L"?1:-1)*55)}if(w()&&ot<0&&pe(B,ie),Pt){let Wt=Math.cos(dt.angle),Ot=Math.sin(dt.angle),Gt=B.vx*Wt+B.vy*Ot;Math.abs(Gt)<260&&(B.vx-=Wt*Gt*.16,B.vy-=Ot*Gt*.16)}}}for(let ie=0;ie<di.length;ie++){let ue=di[ie],dt=B.x-ue.x,sn=B.y-ue.y,Zt=Math.hypot(dt,sn),Kt=9.5+ue.r;if(Zt<Kt&&Zt>1e-5){let dn=dt/Zt,cn=sn/Zt;B.x=ue.x+dn*(Kt+.5),B.y=ue.y+cn*(Kt+.5),B.vx=dn*ue.kick,B.vy=cn*ue.kick-(ue.kind==="anvil"?210:75),C.bumperFlash[ie]=1,C.godFlash[ue.realm-1]=1,H(ue.points),o.current.bumper(ht[ue.realm-1].noteHz*1.4),Te?.spawnBurst(ue.x+dn*ue.r,ue.y+cn*ue.r,ht[ue.realm-1].primary,8,3.2),rt(ie,B),ie===Pr&&(H(2500),C.prometheusFlash=1,C.prometheusPeck=1,o.current.eagleSquawk(),Te?.spawnBurst(ue.x,ue.y-10,16761418,14,3.6),Ce("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let ie=0;ie<fi.length;ie++){let ue=fi[ie];if(ue.kind==="drop"&&C.targetDown[ie])continue;let dt=Math.max(ue.w,ue.h)*.48,sn=Math.min(ue.w,ue.h)*.5,Zt=ue.w>ue.h,Kt=Zt?Math.cos(ue.angle):-Math.sin(ue.angle),dn=Zt?Math.sin(ue.angle):Math.cos(ue.angle),{cx:cn,cy:wt}=mc(B.x,B.y,ue.x-Kt*dt,ue.y-dn*dt,ue.x+Kt*dt,ue.y+dn*dt),R=B.x-cn,Z=B.y-wt,se=sn+9.5;if(R*R+Z*Z<se*se){let K=Math.max(1e-4,Math.hypot(R,Z)),Q=R/K,Fe=Z/K;if(ue.x<90&&Q<.25?(Q=.92,Fe=Fe*.35):ue.x>300&&Q>-.25&&(Q=-.92,Fe=Fe*.35),B.x=cn+Q*(se+.8),B.y=wt+Fe*(se+.8),B.vx=Q*420,B.vy=Fe*420,C.targetFlash[ie]=1,H(ue.points),z(ie,B),ue.kind==="pegasus")Ye(B);else if(ue.kind==="crown")C.summits+=1,C.mult=Math.min(8,C.mult+1),C.lightningFlash=1,C.realmFlash=1,o.current.zeusThunder(),Te?.spawnBurst(ue.x,ue.y,16771189,24,5.5),Ce("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*C.mult).toLocaleString()} \xB7 ${C.mult}X`,"#ffe97d",3),f.current?.trigger("victory_olympus"),C.godFlash[9]=1,B.gold=!0,B.vx=220,B.vy=180;else if(ue.kind==="shield")C.checkpointArmed=[!0,!0,!0,!0],o.current.realmUp(ht[7].noteHz),Te?.spawnBurst(ue.x,ue.y,ht[7].primary,12,3.5),Ce("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",ht[7].cssPrimary,1.8);else if(ue.kind==="drop"){C.targetDown[ie]=!0,o.current.bumper(ht[ue.realm-1].noteHz*1.8),Te?.spawnBurst(ue.x,ue.y,ht[ue.realm-1].primary,10,3);let it=fi.map((Ge,je)=>({d:Ge,idx:je})).filter(Ge=>Ge.d.kind==="drop"&&Ge.d.realm===ue.realm);it.every(Ge=>C.targetDown[Ge.idx])&&(H(25e3),Ce(`${ht[ue.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",ht[ue.realm-1].cssPrimary,1.6),it.forEach(Ge=>C.targetDown[Ge.idx]=!1))}}}w()&&(Ie(B),ke(B)),B.x<22+9.5&&(B.x=22+9.5,B.vx=Math.abs(B.vx)*.6),B.x>404-9.5&&(B.x=404-9.5,B.vx=-Math.abs(B.vx)*.6),B.y<24&&(B.y=24,B.vy=Math.abs(B.vy)*.6),B.y>2535&&(B.dead=!0,w()&&C.mode==="playing"&&l.current.phase!=="victory"&&Le(B))}}for(let W of C.balls){let B=!1;for(let Ae=0;Ae<C.flippers.length&&!B;Ae++){let ie=C.flippers[Ae];if(!ie.pressed)continue;let ue=Hi[Ae],dt=ue.px+Math.cos(ie.angle)*ue.len,sn=ue.py+Math.sin(ie.angle)*ue.len,{cx:Zt,cy:Kt}=mc(W.x,W.y,ue.px,ue.py,dt,sn);(Math.hypot(W.x-Zt,W.y-Kt)<55||Math.hypot(W.x-ue.px,W.y-ue.py)<55)&&(B=!0)}if(B||W.dead||W.shooter||W.pegasusCarry||W.odysseyCarry||W.rampId!==null||C.labyrinthActive){W.stuckT=0,W.stuckX=W.x,W.stuckY=W.y,W.boxT=0,W.boxMinX=W.boxMaxX=W.x,W.boxMinY=W.boxMaxY=W.y;continue}if(Math.hypot(W.x-W.stuckX,W.y-W.stuckY)>32?(W.stuckX=W.x,W.stuckY=W.y,W.stuckT=0):W.stuckT+=Ne,W.stuckT>=.9){let Ae=W.x<197?1:-1,ie=!1;for(let ue of Hi)Math.abs(W.y-(ue.py-8))<26&&Math.abs(W.x-ue.px)<92&&Math.abs(W.x-ue.px)>8&&(ue.side==="L"?W.x<ue.px:W.x>ue.px)&&(ie=!0);if(ie){let ue=Hi.find(dt=>Math.abs(W.y-(dt.py-8))<26&&Math.abs(W.x-dt.px)<92&&(dt.side==="L"?W.x<dt.px:W.x>dt.px));ue&&(W.x=ue.side==="L"?ue.px+44:ue.px-44,W.y=ue.py+34),W.vx=Ae*200,W.vy=220}else W.x=Math.max(22+9.5+10,Math.min(372-9.5-10,W.x+Ae*14)),W.y=Math.max(55,W.y-8),W.vx=Ae*280,W.vy=-260;W.stuckT=0,W.stuckX=W.x,W.stuckY=W.y,W.boxT=0,W.boxMinX=W.boxMaxX=W.x,W.boxMinY=W.boxMaxY=W.y,Te?.spawnBurst(W.x,W.y,ht[C.activeRealm-1].primary,6,2.2)}}C.sisyphusPush>0?(C.sisyphusPush=Math.max(0,C.sisyphusPush-D*2.6),C.sisyphusPush===0&&(C.sisyphusReturn=1)):C.sisyphusReturn>0&&(C.sisyphusReturn=Math.max(0,C.sisyphusReturn-D*.55)),C.prometheusFlash=Math.max(0,C.prometheusFlash-D*1.6),C.prometheusPeck=Math.max(0,C.prometheusPeck-D*1.2),C.labyrinthCooldown>0&&(C.labyrinthCooldown=Math.max(0,C.labyrinthCooldown-D)),C.phalanxCooldown>0&&(C.phalanxCooldown=Math.max(0,C.phalanxCooldown-D)),C.phalanxFlash>0&&(C.phalanxFlash=Math.max(0,C.phalanxFlash-D*1.4)),C.labyrinthShield>0&&(C.labyrinthShield=Math.max(0,C.labyrinthShield-D));let fe=C.godAttack,zt=C.balls.find(W=>!W.dead&&!W.shooter),Qt=C.balls.find(W=>!W.dead&&!W.shooter&&!W.pegasusCarry&&W.rampId===null);if(!C.labyrinthActive){if(fe.phase==="idle"){if(zt&&(fe.cooldown-=D,fe.cooldown<=0)){let W=Qt??zt,B=Uo(W.y).level,Ae=ko[B-1],ie=ht[B-1];fe.level=B,fe.phase="charge",fe.dur=.75,fe.timer=fe.dur,fe.originX=Ae.x,fe.originY=Ae.y,fe.targetX=Math.max(58,Math.min(336,W.x)),fe.targetY=Math.max(ie.yTop+45,Math.min(ie.yBot-45,W.y)),fe.projX=Ae.x,fe.projY=fe.targetY,fe.hitApplied=!1,C.godFlash[B-1]=1,o.current.godPower(B,!1),Ce(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][B-1],`${ie.name} CHARGES POWER\u2026`,ie.cssPrimary,1.1)}}else if(fe.phase==="charge")fe.timer-=D,C.godFlash[fe.level-1]=1,fe.timer<=0&&(fe.phase="fire",fe.dur=fe.level===8?1.8:1.2,fe.timer=fe.dur,fe.hitApplied=!1,o.current.godPower(fe.level,!0),Te?.spawnBurst(fe.originX,fe.originY,ht[fe.level-1].primary,14,3.5),fe.level===7&&(C.shakeX=8,C.shakeY=6,C.shakeT=.24),fe.level===10&&(C.lightningFlash=.95),Ce(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][fe.level-1],`${ht[fe.level-1].name} ATTACKS \u2014 DODGE!`,ht[fe.level-1].cssAccent,1.4));else if(fe.phase==="fire"){fe.timer-=D;let W=Math.max(0,Math.min(1,1-fe.timer/fe.dur));C.godFlash[fe.level-1]=Math.max(C.godFlash[fe.level-1],.85);let Ae=C.labyrinthShield>0?void 0:Qt;if(fe.level===2||fe.level===4||fe.level===6)fe.projX=390-W*380,fe.projY=fe.targetY,Ae&&!fe.hitApplied&&Math.abs(Ae.x-fe.projX)<34&&Math.abs(Ae.y-fe.projY)<(fe.level===6?32:85)&&(fe.hitApplied=!0,Ae.vx-=250,Ae.vy+=fe.level===6?140:40,Te?.spawnBurst(Ae.x,Ae.y,ht[fe.level-1].primary,12,2.8));else if(fe.level===5)fe.projX=fe.targetX,fe.projY=fe.targetY,Ae&&!fe.hitApplied&&W<.55&&Math.abs(Ae.y-fe.targetY)<34&&(fe.hitApplied=!0,Ae.vx+=230,Ae.vy-=90,Te?.spawnBurst(Ae.x,Ae.y,ht[4].primary,12,2.8));else if(fe.level===1)Ae&&Ae.y>2200&&(Ae.vy+=240*Ne);else if(fe.level===3||fe.level===7){let ie=30+W*180;if(Ae&&!fe.hitApplied&&Math.hypot(Ae.x-fe.targetX,Ae.y-fe.targetY)<ie){fe.hitApplied=!0;let ue=Ae.x<197?1:-1;Ae.vx+=ue*200,Ae.vy+=fe.level===3?120:-130}}else if(fe.level===8)Ae&&Ae.vy<0&&Ae.x>=136&&Ae.x<=258&&Math.abs(Ae.y-525)<16&&(Ae.y=542,Ae.vy=Math.abs(Ae.vy)*.75+140,Ae.vx+=(Ae.x<197?-1:1)*140,Te?.spawnBurst(Ae.x,525,ht[7].primary,8,2.5));else if(fe.level===9){if(Ae&&Math.hypot(Ae.x-fe.targetX,Ae.y-fe.targetY)<130){let ie=Math.atan2(Ae.y-fe.targetY,Ae.x-fe.targetX)+Math.PI*.5;Ae.vx+=Math.cos(ie)*300*Ne,Ae.vy+=Math.sin(ie)*220*Ne}}else fe.level===10&&Ae&&!fe.hitApplied&&W<.35&&Math.hypot(Ae.x-fe.targetX,Ae.y-fe.targetY)<62&&(fe.hitApplied=!0,Ae.vy=Math.max(Ae.vy+320,300),Ae.vx+=(Math.random()-.5)*180,Te?.spawnBurst(Ae.x,Ae.y,16771189,18,4.2));fe.timer<=0&&(fe.phase="idle",fe.level=0,fe.cooldown=1.55+Math.random()*1)}}let ln=C.balls.filter(W=>!W.dead);ln.length<C.balls.length&&(C.balls=ln,C.balls.length===0&&(o.current.drain(),C.tilted=!1,C.tiltCount=0,C.ballNum<C.maxBalls?(C.ballNum+=1,_e(!0),Ce(`BALL ${C.ballNum} OF ${C.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(C.mode="gameover",Ce("GAME OVER",`FINAL SCORE ${Math.round(C.score).toLocaleString("en-US")}`,"#ff7b54",6))));let nn=C.camY;if(C.balls.length>0){let W=2500;for(let Ae of C.balls)Ae.y<W&&(W=Ae.y);nn=Math.max(320,Math.min(2235,W-100));let B=Uo(W);if(B.level!==C.activeRealm){let Ae=B.level>C.activeRealm;C.activeRealm=B.level,Ae&&(C.realmFlash=1,B.level===10?(C.lightningFlash=.9,o.current.zeusThunder()):o.current.realmUp(B.noteHz),B.level>C.highestRealm&&(C.highestRealm=B.level,H(B.level*5e3)),C.odyssey.phase===1&&C.odyssey.carry||Ce(`LVL ${B.level} \xB7 ${B.name}`,B.title,B.cssPrimary,1.7)),d.current!=="quest"&&Ae&&C.mode==="playing"&&(M.current=B.level,f.current?.enterFloor(B.level,!0))}}if(C.camY+=(nn-C.camY)*Math.min(1,D*6.8),C.pegasus.wingPhase+=D*(C.pegasus.active?15:6.5),!C.pegasus.active){let W=197+Math.sin(C.time*.85)*125,B=Math.max(150,C.camY-210+Math.cos(C.time*1.05)*40);C.pegasus.x+=(W-C.pegasus.x)*Math.min(1,D*3),C.pegasus.y+=(B-C.pegasus.y)*Math.min(1,D*3),C.pegasus.z=3.8+Math.sin(C.time*2.4)*.45,C.pegasus.heading=Math.cos(C.time*.85)*.45}},ut=()=>{let D=le.getContext("2d");if(!D)return;let C=le.width,de=le.height,Ne=Math.min(window.devicePixelRatio||1,2);D.clearRect(0,0,C,de);let Je=n.current,tn=ht[Math.max(0,Math.min(9,Je.activeRealm-1))],fe=C-16*Ne,zt=26*Ne,Qt=de-30*Ne,ln=Math.max(60,Qt-zt);D.save(),D.fillStyle="rgba(8, 10, 18, 0.62)",D.strokeStyle="rgba(218, 180, 92, 0.45)",D.lineWidth=1*Ne,D.beginPath(),D.roundRect(fe-8*Ne,zt-8*Ne,16*Ne,ln+16*Ne,8*Ne),D.fill(),D.stroke();for(let W=0;W<10;W++){let B=1-W/9,Ae=zt+B*ln,ie=Je.activeRealm===W+1;D.fillStyle=ie?ht[W].cssPrimary:"rgba(255,255,255,0.28)",D.beginPath(),D.arc(fe,Ae,(ie?4.2:2.3)*Ne,0,Math.PI*2),D.fill()}if(Je.balls.length>0){let W=2500;for(let ie of Je.balls)ie.y<W&&(W=ie.y);let B=Math.max(0,Math.min(1,W/2500)),Ae=zt+B*ln;D.fillStyle="#ffffff",D.shadowColor=tn.cssPrimary,D.shadowBlur=8*Ne,D.beginPath(),D.arc(fe,Ae,3.6*Ne,0,Math.PI*2),D.fill(),D.shadowBlur=0}if(D.restore(),Je.bannerT>0&&Je.bannerText&&!f.current?.banner.visible){let W=Math.min(1,Je.bannerT*1.8);D.save(),D.globalAlpha=W;let B=de*.19;D.fillStyle="rgba(8, 9, 16, 0.78)",D.strokeStyle=Je.bannerColor,D.lineWidth=1.6*Ne;let Ae=Math.min(C-44*Ne,300*Ne),ie=48*Ne;D.beginPath(),D.roundRect((C-Ae)*.5,B-ie*.5,Ae,ie,10*Ne),D.fill(),D.stroke(),D.textAlign="center",D.textBaseline="middle",D.fillStyle=Je.bannerColor,D.font=`900 ${15*Ne}px Georgia, serif`,D.fillText(Je.bannerText,C*.5,B-8*Ne),D.fillStyle="#f4ebd0",D.font=`700 ${10.5*Ne}px "Helvetica Neue", Arial, sans-serif`,D.fillText(Je.bannerSub,C*.5,B+11*Ne),D.restore()}let nn=l.current;if(d.current==="quest"&&nn.active&&Te&&Je.mode!=="attract"){let W=(B,Ae)=>Te.projectPlayfield(B,Ae,.6);Je.mode==="playing"&&$f(D,nn,W,Ne,C,de,Je.time),Jf(D,nn,Ne,C,de,{dashCdMax:2.2,drachmas:h.current.drachmas}),p.current&&Je.mode==="playing"&&(D.save(),D.fillStyle="rgba(4,5,10,0.45)",D.fillRect(0,0,C,de),D.textAlign="center",D.textBaseline="middle",D.font="900 "+26*Ne+"px Georgia, serif",D.fillStyle="#ffe28a",D.fillText("PAUSED",C*.5,de*.42),D.restore())}if(T.current>0&&(T.current-=1/60,D.save(),D.fillStyle=`rgba(255,244,210,${Math.min(.28,T.current*3.2)})`,D.fillRect(0,0,C,de),D.restore()),Je.mode==="attract"||Je.mode==="gameover"){D.save();let W=de*.78,B=.78+.22*Math.sin(Je.time*5.2);D.globalAlpha=B,D.fillStyle="rgba(10, 10, 18, 0.82)",D.strokeStyle="#f0c869",D.lineWidth=1.8*Ne;let Ae=Math.min(C-48*Ne,286*Ne),ie=58*Ne;D.beginPath(),D.roundRect((C-Ae)*.5,W-ie*.5,Ae,ie,12*Ne),D.fill(),D.stroke(),D.textAlign="center",D.textBaseline="middle",D.fillStyle="#ffe89e",D.font=`900 ${15*Ne}px Georgia, serif`,D.fillText(Je.mode==="gameover"?"TAP TO CLIMB AGAIN":d.current==="quest"?"TAP TO BEGIN THE ODYSSEY":"TAP TO CLIMB OLYMPUS",C*.5,W-10*Ne),D.fillStyle="#cbd6e8",D.font=`600 ${10.5*Ne}px "Helvetica Neue", Arial, sans-serif`,D.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",C*.5,W+12*Ne),D.restore()}},Ke=D=>{let C=Math.min(.033,Math.max(.001,(D-st)/1e3));st=D,At(C);let de=n.current,Ne={time:de.time,activeRealm:de.activeRealm,camY:de.camY,balls:de.balls,flippers:de.flippers,bumperFlash:de.bumperFlash,targetDown:de.targetDown,targetFlash:de.targetFlash,slingFlash:de.slingFlash,checkpointArmed:de.checkpointArmed,checkpointFlash:de.checkpointFlash,rampFlash:de.rampFlash,godFlash:de.godFlash,godAttack:{level:de.godAttack.level,phase:de.godAttack.phase,progress:de.godAttack.dur>0?Math.max(0,Math.min(1,1-de.godAttack.timer/de.godAttack.dur)):0,originX:de.godAttack.originX,originY:de.godAttack.originY,targetX:de.godAttack.targetX,targetY:de.godAttack.targetY,projX:de.godAttack.projX,projY:de.godAttack.projY},pegasus:de.pegasus,plungerPull:de.plungerPull,sisyphusPush:de.sisyphusPush,sisyphusReturn:de.sisyphusReturn,prometheusFlash:de.prometheusFlash,prometheusPeck:de.prometheusPeck,labyrinthActive:de.labyrinthActive,labyrinthCooldown:de.labyrinthCooldown,phalanxFlash:de.phalanxFlash,labyrinthShield:de.labyrinthShield,shooterWaiting:de.balls.some(Je=>Je.shooter),odyssey:de.odyssey,camPreset:S.current,quest:(()=>{let Je=l.current,tn=d.current==="quest"&&Je.active&&de.mode!=="attract";return{active:tn,floor:Je.floor,gateY:Sr(Je.floor),gateOpen:Je.gateOpen,gateShatter:Je.gateShatter,dashReady:Je.dashCd<=0,fury:Je.blessings.ares>0,enemies:tn?Je.enemies.map(fe=>({id:fe.id,name:fe.name,x:fe.x,y:fe.y,boss:fe.boss,alive:fe.alive,flash:fe.flash,deathT:fe.deathT,bob:fe.bob,onBumper:fe.bumper>=0})):[]}})(),lightningFlash:de.lightningFlash,realmFlash:de.realmFlash,shakeX:de.shakeX,shakeY:de.shakeY};if(Te?.render(Ne,C),Te&&(globalThis.__wrathCam={...Te.camDebug}),ut(),de.labyrinthActive!==r.current&&(r.current=de.labyrinthActive,be(de.labyrinthActive)),mt+=C,mt>=.08){mt=0;let Je=de.camY;de.balls.length>0&&(Je=Math.min(...de.balls.map(fe=>fe.y)));let tn=Math.round((2500-Je)/2500*100);if(d.current==="quest"){let fe=l.current,zt=h.current,Qt=Qh(fe,zt),ln=Qt>0?Math.max(0,Math.min(1,1-fe.dashCd/Qt)):1;J(nn=>{let W=p.current;return nn.drachmas===zt.drachmas&&nn.floor===fe.floor&&nn.phase===fe.phase&&nn.mode===de.mode&&Math.abs(nn.dashFrac-ln)<.02&&nn.bestFloor===zt.bestFloor?nn:{...nn,drachmas:zt.drachmas,floor:fe.floor,phase:fe.phase,mode:de.mode,dashFrac:ln,dashReady:fe.dashCd<=0,bestFloor:zt.bestFloor}}),fe.phase==="blessing"&&q(nn=>nn||!0)}else J(fe=>fe.mode===de.mode?fe:{...fe,mode:de.mode});ee({score:de.score,best:de.best,ballNum:de.ballNum,maxBalls:de.maxBalls,realm:de.activeRealm,altitude:tn,pegasusCharge:de.pegasus.charge,pegasusActive:de.pegasus.active,summits:de.summits,mult:de.mult,mode:de.mode,tilted:de.tilted,sound:o.current.enabled})}Tt=requestAnimationFrame(Ke)};return Tt=requestAnimationFrame(Ke),()=>{cancelAnimationFrame(Tt),me.disconnect(),Te?.dispose(),s.current=null}},[Oe,_e,Ye,Ce]),(0,Ve.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[x!=="quest"&&(0,Ve.jsx)(YE,{hud:De,onStart:at,onSound:ct,questMode:x,onMode:$,onUpgrades:re,onPause:he,paused:O,drachmas:Y.drachmas,camPreset:b,onCam:v}),(0,Ve.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:nt,onPointerUp:pt,onPointerCancel:pt,onLostPointerCapture:pt,onContextMenu:P=>P.preventDefault(),children:[(0,Ve.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,Ve.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}}),E.clip&&(0,Ve.jsxs)("div",{"data-v15":"story-banner","data-v15-clip":E.clip,"data-v15-visible":E.visible?"1":"0","aria-live":"polite",style:{position:"absolute",left:"50%",top:x==="quest"?96:"27%",transform:"translateX(-50%)",width:"min(86%, 330px)",zIndex:24,pointerEvents:"none",boxSizing:"border-box",padding:"7px 12px 8px",borderRadius:10,background:"linear-gradient(180deg, rgba(10,9,18,0.80), rgba(6,6,12,0.70))",border:"1px solid rgba(222,180,86,0.85)",boxShadow:"0 0 0 1px rgba(0,0,0,0.45), 0 4px 14px rgba(0,0,0,0.45), inset 0 0 18px rgba(212,170,79,0.10)",textAlign:"center",opacity:E.visible?1:0,transition:"opacity 0.55s ease",animation:"wrathStoryIn 0.28s ease-out"},children:[(0,Ve.jsx)("style",{children:"@keyframes wrathStoryIn{from{opacity:0;transform:translateX(-50%) translateY(-6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}"}),(0,Ve.jsx)("div",{"data-v15":"story-speaker",style:{font:'900 11px/1.2 "Helvetica Neue", Arial, sans-serif',letterSpacing:1.4,color:"#ffd76a",textShadow:"0 1px 2px #000"},children:E.speaker}),(0,Ve.jsx)("div",{"data-v15":"story-quote",style:{marginTop:3,font:'italic 600 13.5px/1.3 Georgia, "Times New Roman", serif',color:"#ffffff",textShadow:"0 1px 3px #000"},children:E.quote})]},E.seq),x==="quest"&&(0,Ve.jsxs)("div",{"data-v14":"quest-hud",style:{position:"absolute",top:6,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:4,zIndex:26,pointerEvents:"none"},children:[(0,Ve.jsx)("div",{"data-v13":"mode-toggle",onPointerDown:P=>P.stopPropagation(),style:{pointerEvents:"auto",display:"flex",height:24,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",overflow:"hidden",background:"rgba(10,11,18,0.72)",backdropFilter:"blur(3px)"},children:["quest","classic"].map(P=>(0,Ve.jsx)("button",{type:"button","data-v13-mode":P,onClick:()=>$(P),style:{border:"none",padding:"0 7px",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",color:x===P?"#1a1206":"#d9c28a",background:x===P?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:P==="quest"?"QUEST":"CLASSIC"},P))}),(0,Ve.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":b,onPointerDown:P=>P.stopPropagation(),onClick:v,style:{pointerEvents:"auto",height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"},children:["CAM ",b.toUpperCase()]})]}),x==="quest"&&(0,Ve.jsxs)("div",{"data-v14":"quest-right",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",top:6,right:6,display:"flex",alignItems:"center",gap:4,zIndex:26},children:[(0,Ve.jsxs)("button",{type:"button","data-v13":"upgrades-btn",onClick:re,style:{height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#ffd75e",font:'800 10.5px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer",whiteSpace:"nowrap"},children:["\u25C9",Y.drachmas]}),De.mode==="playing"&&(0,Ve.jsx)("button",{type:"button","data-v13":"pause-btn",onClick:he,style:{height:24,width:26,padding:0,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:O?"\u25B6":"\u275A\u275A"})]}),x==="quest"&&De.mode==="playing"&&(0,Ve.jsxs)("button",{type:"button","data-v13":"dash","aria-label":"Hero Dash",onPointerDown:P=>{P.preventDefault(),P.stopPropagation(),X()},style:{position:"absolute",left:"50%",bottom:"calc(10px + env(safe-area-inset-bottom))",transform:"translateX(-50%)",width:74,height:74,borderRadius:"50%",border:"2.5px solid #ffe28a",background:Y.dashReady?"radial-gradient(circle at 50% 35%, #fff3b8 0%, #f2b930 45%, #9c5f08 100%)":"radial-gradient(circle at 50% 35%, #4a4436 0%, #2a2720 60%, #15140f 100%)",color:Y.dashReady?"#2a1600":"#a89a72",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,boxShadow:Y.dashReady?"0 0 18px rgba(255,205,80,0.75), inset 0 0 0 2px rgba(255,255,255,0.25)":"0 2px 8px rgba(0,0,0,0.6)",zIndex:20,touchAction:"none",cursor:"pointer",padding:0},children:[(0,Ve.jsxs)("svg",{viewBox:"0 0 74 74",style:{position:"absolute",inset:-2,width:78,height:78,pointerEvents:"none",transform:"rotate(-90deg)"},children:[(0,Ve.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"4"}),(0,Ve.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:Y.dashReady?"#fffbe0":"#ffd75e",strokeWidth:"4",strokeLinecap:"round",strokeDasharray:2*Math.PI*34,strokeDashoffset:2*Math.PI*34*(1-Y.dashFrac)})]}),(0,Ve.jsx)("span",{style:{position:"relative",display:"block",fontSize:20,lineHeight:1},children:"\u2604"}),(0,Ve.jsx)("span",{style:{position:"relative",display:"block",marginTop:2},children:"DASH"})]}),x==="quest"&&(De.mode==="attract"||De.mode==="gameover")&&!V&&(0,Ve.jsxs)("div",{"data-v13":"start-menu",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",left:"50%",top:"calc(50% - 118px)",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:22,width:280},children:[(0,Ve.jsx)("div",{style:{font:"900 20px/1.1 Georgia, serif",letterSpacing:1.5,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"ODYSSEY QUEST"}),(0,Ve.jsxs)("div",{style:{font:'700 11px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e8dcc0",textAlign:"center",textShadow:"0 1px 3px #000"},children:["10 floors \xB7 Hades \u2192 Zeus \xB7 Best floor ",Y.bestFloor,"/10"]}),(0,Ve.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,Ve.jsx)("button",{type:"button","data-v13":"start-quest",onClick:()=>at(),style:{height:36,padding:"0 18px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:De.mode==="gameover"?"NEW RUN":"START QUEST"}),(0,Ve.jsxs)("button",{type:"button","data-v13":"start-upgrades",onClick:()=>re(),style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.6,cursor:"pointer"},children:["UPGRADES \u25C9",Y.drachmas]})]})]}),O&&De.mode==="playing"&&!V&&(0,Ve.jsxs)("div",{"data-v13":"pause-menu",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",left:"50%",top:"52%",transform:"translate(-50%,-50%)",display:"flex",gap:8,zIndex:24},children:[(0,Ve.jsx)("button",{type:"button",onClick:he,style:{height:36,padding:"0 16px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"RESUME"}),x==="quest"&&(0,Ve.jsx)("button",{type:"button",onClick:re,style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"UPGRADES"})]}),N&&x==="quest"&&(0,Ve.jsxs)("div",{"data-v13":"blessings","data-grok-keep-colors":"",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",inset:0,zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,background:"rgba(4,5,12,0.72)",padding:"0 10px"},children:[(0,Ve.jsx)("div",{style:{font:"900 19px/1.1 Georgia, serif",letterSpacing:1.2,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"CHOOSE A GOD BLESSING"}),(0,Ve.jsxs)("div",{style:{font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',color:"#d8ccb0"},children:["Floor ",l.current.floor," cleared \xB7 tap a card to climb on"]}),(0,Ve.jsx)("div",{style:{display:"flex",gap:8,width:"100%",justifyContent:"center"},children:L.map(P=>{let le=ac.find(Te=>Te.id===P),Se=l.current.blessings[P];return(0,Ve.jsxs)("button",{type:"button","data-v13-blessing":P,onClick:()=>Me(P),style:{flex:"1 1 0",maxWidth:118,minHeight:190,borderRadius:14,border:"2px solid "+le.color,background:"linear-gradient(180deg, #23263a 0%, #12131f 60%, #0a0a12 100%)",boxShadow:"0 0 16px "+le.color+"66, inset 0 0 0 1px rgba(255,255,255,0.06)",color:"#f4ebd0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:6,padding:"12px 6px 10px",cursor:"pointer",touchAction:"manipulation"},children:[(0,Ve.jsx)("span",{style:{fontSize:34,lineHeight:1},children:le.icon}),(0,Ve.jsx)("span",{style:{font:'900 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,color:le.color},children:le.god}),(0,Ve.jsx)("span",{style:{font:"900 13px/1.15 Georgia, serif",color:"#fff3c4",textAlign:"center"},children:le.name}),(0,Ve.jsx)("span",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e4dcc8",textAlign:"center"},children:le.desc}),Se>0&&(0,Ve.jsxs)("span",{style:{font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["OWNED x",Se]})]},P)})})]}),V&&(0,Ve.jsx)("div",{"data-v13":"upgrades","data-grok-keep-colors":"",onPointerDown:P=>P.stopPropagation(),style:{position:"absolute",inset:0,zIndex:40,background:"rgba(4,5,12,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:(0,Ve.jsxs)("div",{style:{width:"100%",maxWidth:350,borderRadius:16,border:"2px solid #d4aa4f",background:"linear-gradient(180deg, #1c1a26, #0c0c14)",padding:"14px 12px 12px",boxShadow:"0 0 24px rgba(255,200,80,0.25)"},children:[(0,Ve.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[(0,Ve.jsx)("span",{style:{font:"900 18px/1 Georgia, serif",color:"#ffe9a8",letterSpacing:1},children:"OLYMPIAN UPGRADES"}),(0,Ve.jsxs)("span",{"data-v13":"upgrade-balance",style:{font:'900 14px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["\u25C9 ",Y.drachmas]})]}),oc.map(P=>{let le=Y.upgrades[P.id],Se=$h(P.id,le),Te=Se!==null&&Y.drachmas>=Se;return(0,Ve.jsxs)("div",{"data-v13-upgrade":P.id,style:{display:"flex",alignItems:"center",gap:8,padding:"8px 6px",borderTop:"1px solid rgba(212,170,79,0.25)"},children:[(0,Ve.jsx)("span",{style:{fontSize:22,width:28,textAlign:"center"},children:P.icon}),(0,Ve.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Ve.jsxs)("div",{style:{font:'900 13px/1.2 "Helvetica Neue", Arial, sans-serif',color:"#fff3c4"},children:[P.name," ",(0,Ve.jsxs)("span",{style:{color:"#d9c28a",fontWeight:700},children:["Lv ",le,"/",P.max]})]}),(0,Ve.jsx)("div",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#cfc6b0"},children:P.desc(le)})]}),(0,Ve.jsx)("button",{type:"button","data-v13-buy":P.id,onClick:()=>j(P.id),disabled:!Te,style:{minWidth:70,height:32,borderRadius:999,border:"1.5px solid "+(Te?"#ffe28a":"#5a5340"),background:Te?"linear-gradient(180deg, #ffe28a, #d99a2b)":"#1a1a20",color:Te?"#2a1600":"#8a8068",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:Te?"pointer":"default"},children:Se===null?"MAX":"\u25C9 "+Se})]},P.id)}),(0,Ve.jsx)("button",{type:"button","data-v13":"upgrades-close",onClick:ae,style:{marginTop:10,width:"100%",height:36,borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#f6db8d",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:"CLOSE"})]})})]}),ce&&(0,Ve.jsx)(ep,{onExit:et})]})}export{qE as default};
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
