var ep=Object.create;var eu=Object.defineProperty;var tp=Object.getOwnPropertyDescriptor;var np=Object.getOwnPropertyNames;var ip=Object.getPrototypeOf,sp=Object.prototype.hasOwnProperty;var tu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var rp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of np(e))!sp.call(i,s)&&s!==t&&eu(i,s,{get:()=>e[s],enumerable:!(n=tp(e,s))||n.enumerable});return i};var Da=(i,e,t)=>(t=i!=null?ep(ip(i)):{},rp(e||!i||!i.__esModule?eu(t,"default",{value:i,enumerable:!0}):t,i));var Zf=tu(cc=>{"use strict";var HE=Symbol.for("react.transitional.element"),DE=Symbol.for("react.fragment");function qf(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:HE,type:i,key:n,ref:e!==void 0?e:null,props:t}}cc.Fragment=DE;cc.jsx=qf;cc.jsxs=qf});var La=tu((B_,$f)=>{"use strict";$f.exports=Zf()});var kE=globalThis.Audio,zE=globalThis.Avatar,VE=globalThis.AvatarStack,WE=globalThis.Await,XE=globalThis.BackToTop,YE=globalThis.Bars,qE=globalThis.BulletList,ZE=globalThis.Button,$E=globalThis.CalendarHeatmap,JE=globalThis.Callout,KE=globalThis.CardCarousel,QE=globalThis.CardGrid,jE=globalThis.Checkbox,eM=globalThis.Checklist,tM=globalThis.CodeBlock,nM=globalThis.ColumnSeries,iM=globalThis.Columns,sM=globalThis.Confirm,rM=globalThis.ConfirmButton,aM=globalThis.DayView,oM=globalThis.Diagram,lM=globalThis.Divider,cM=globalThis.Equation,hM=globalThis.Floating,uM=globalThis.Footnote,dM=globalThis.Frac,fM=globalThis.Fragment,pM=globalThis.Gallery,mM=globalThis.Grid,gM=globalThis.Heatmap,xM=globalThis.Image,yM=globalThis.Input,EM=globalThis.Legend,MM=globalThis.LineChart,vM=globalThis.LinkButton,bM=globalThis.LinkCards,_M=globalThis.MapView,SM=globalThis.Matrix2x2,TM=globalThis.Metrics,wM=globalThis.MonthView,RM=globalThis.NumberedList,AM=globalThis.Page,CM=globalThis.PageHero,PM=globalThis.PageMeta,IM=globalThis.Paren,LM=globalThis.PhotoStrip,HM=globalThis.Pie,DM=globalThis.Pow,NM=globalThis.ProductCard,BM=globalThis.ProductRows,FM=globalThis.Properties,UM=globalThis.ProsCons,OM=globalThis.Quote,GM=globalThis.RatingSummary,kM=globalThis.ReplyButton,zM=globalThis.Rows,VM=globalThis.Scatter,WM=globalThis.Section,XM=globalThis.Segmented,YM=globalThis.Select,qM=globalThis.Sequence,ZM=globalThis.SourceStamp,$M=globalThis.Sqrt,JM=globalThis.StackedBars,KM=globalThis.Stamp,QM=globalThis.Status,jM=globalThis.Stepper,ev=globalThis.Steps,tv=globalThis.Suggestions,nv=globalThis.Sum,iv=globalThis.SvgArrow,sv=globalThis.Table,rv=globalThis.TableOfContents,av=globalThis.Text,ov=globalThis.TextLink,lv=globalThis.Toggle,cv=globalThis.Venn,hv=globalThis.Video,uv=globalThis.WatchCard,dv=globalThis.WeekView,fv=globalThis.YearInReview,pv=globalThis.computeDAGLayout,mv=globalThis.definePage,gv=globalThis.refreshSources,on=globalThis.useCallback,Yi=globalThis.useEffect,xv=globalThis.useGrokTheme,yv=globalThis.useMemo,Ev=globalThis.useReducer,Zt=globalThis.useRef,Mv=globalThis.useSource,Fn=globalThis.useState;var at=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function Na(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return at[e]}var Li=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Ar=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function nu(i,e,t,n,s,r,a="outer"){let o=[];for(let c=0;c<r;c++){let l=n+(s-n)*(c/r),h=n+(s-n)*((c+1)/r);o.push({x1:i+Math.cos(l)*t,y1:e+Math.sin(l)*t,x2:i+Math.cos(h)*t,y2:e+Math.sin(h)*t,rest:.5,kind:a})}return o}var Ba=[...nu(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...nu(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],ci=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],hi=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],Fa=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],qi=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],Ua=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],bn={x:197,y:322,r:15},Cr=8,iu=[{side:-1,x1:22,x2:100,y1:1530,y2:1852},{side:1,x1:294,x2:372,y1:1530,y2:1852}],fc=-860,su=5200,ru=1.6;var qu=0,eh=1,Zu=2;var ma=1,$u=2,dr=3,rs=0,Pn=1,Dt=2,Ms=0,fr=1,It=2,th=3,nh=4,Ju=5;var vs=100,Ku=101,Qu=102,ju=103,ed=104,td=200,nd=201,id=202,sd=203,ih=204,sh=205,rd=206,ad=207,od=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,vo=0,bo=1,_o=2,Xs=3,So=4,To=5,wo=6,Ro=7,rh=0,pd=1,md=2,vi=0,ah=1,oh=2,lh=3,ga=4,ch=5,hh=6,uh=7;var dh=300,zi=301,as=302,xa=303,ya=304,kn=1e3,Gn=1001,Ao=1002,jt=1003,il=1004;var fh=1005;var Cn=1006,gd=1007;var bs=1008;var Bn=1009,ph=1010,mh=1011,pr=1012,sl=1013,si=1014,In=1015,ri=1016,rl=1017,al=1018,_s=1020,gh=35902,xh=35899,yh=1021,Eh=1022,ai=1023,pi=1026,bi=1027,ol=1028,ll=1029,os=1030,cl=1031;var hl=1033,Ea=33776,Ma=33777,va=33778,ba=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,xl=37496,yl=37488,El=37489,_a=37490,Ml=37491,vl=37808,bl=37809,_l=37810,Sl=37811,Tl=37812,wl=37813,Rl=37814,Al=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Hl=37820,Dl=37821,Nl=36492,Bl=36494,Fl=36495,Ul=36283,Ol=36284,Sa=36285,Gl=36286;var Gr=2300,Co=2301,yo=2302,zc=2303,Vc=2400,Wc=2401,Xc=2402;var xd=3200;var kl=0,yd=1,Vi="",ln="srgb",kr="srgb-linear",zr="linear",Ut="srgb";var Eo=7680;var Ed=519,Md=512,vd=513,bd=514,Mh=515,_d=516,Sd=517,vh=518,bh=519,Td=35044,zl=35048;var _h="300 es",Zn=2e3,Ys=2001;function ap(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(op.Float16Array=Float16Array);function lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=qs("canvas");return i.style.display="block",i}var au={},Zs=null;function Sh(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function Rd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=Rd(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Rd(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fi(...i){let e=i.join(" ");e in au||(au[e]=!0,ft(...i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cd={[vo]:vo,[_o]:wo,[So]:So,[Xs]:To,[bo]:bo,[wo]:_o,[Ro]:Ro,[To]:Xs},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pc=Math.PI/180,Po=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function cp(i,e){return(i%e+e)%e}function mc(i,e,t){return(1-t)*i+t*e}function Vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function up(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==p||h!==m){let g=c*u+l*p+h*m+d*x;g<0&&(u=-u,p=-p,m=-m,x=-x,g=-g);let f=1-o;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);f=Math.sin(f*M)/_,o=Math.sin(o*M)/_,c=c*f+u*o,l=l*f+p*o,h=h*f+m*o,d=d*f+x*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+m*o,d=d*f+x*o;let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-o*p,e[t+2]=l*m+h*p+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new G,ou=new Dn,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],f=s[6],M=s[1],_=s[4],E=s[7],S=s[2],b=s[5],y=s[8];return r[0]=a*x+o*M+c*S,r[3]=a*g+o*_+c*b,r[6]=a*f+o*E+c*y,r[1]=l*x+h*M+d*S,r[4]=l*g+h*_+d*b,r[7]=l*f+h*E+d*y,r[2]=u*x+p*M+m*S,r[5]=u*g+p*_+m*b,r[8]=u*f+p*E+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,m=t*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Mt,lu=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ct=dp();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=qs("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,$s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var pp=0,Ec=new G,wn=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Cn,a=bs,o=ai,c=Bn,l=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=mr(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=dh;wn.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,E=(p+1)/2,S=(f+1)/2,b=(h+u)/4,y=(d+x)/4,v=(m+g)/4;return _>E&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=y/n):E>S?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u+x*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Zi.crossVectors(n,Un),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Zi.crossVectors(n,Un)),Zi.normalize(),Oa.crossVectors(Un,Zi),s[0]=Zi.x,s[4]=Oa.x,s[8]=Un.x,s[1]=Zi.y,s[5]=Oa.y,s[9]=Un.y,s[2]=Zi.z,s[6]=Oa.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],f=n[14],M=n[3],_=n[7],E=n[11],S=n[15],b=s[0],y=s[4],v=s[8],L=s[12],T=s[1],k=s[5],B=s[9],D=s[13],q=s[2],I=s[6],O=s[10],V=s[14],U=s[3],Z=s[7],Q=s[11],he=s[15];return r[0]=a*b+o*T+c*q+l*U,r[4]=a*y+o*k+c*I+l*Z,r[8]=a*v+o*B+c*O+l*Q,r[12]=a*L+o*D+c*V+l*he,r[1]=h*b+d*T+u*q+p*U,r[5]=h*y+d*k+u*I+p*Z,r[9]=h*v+d*B+u*O+p*Q,r[13]=h*L+d*D+u*V+p*he,r[2]=m*b+x*T+g*q+f*U,r[6]=m*y+x*k+g*I+f*Z,r[10]=m*v+x*B+g*O+f*Q,r[14]=m*L+x*D+g*V+f*he,r[3]=M*b+_*T+E*q+S*U,r[7]=M*y+_*k+E*I+S*Z,r[11]=M*v+_*B+E*O+S*Q,r[15]=M*L+_*D+E*V+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],M=c*p-l*u,_=o*p-l*d,E=o*u-c*d,S=a*p-l*h,b=a*u-c*h,y=a*d-o*h;return t*(x*M-g*_+f*E)-n*(m*M-g*S+f*b)+s*(m*_-x*S+f*y)-r*(m*E-x*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],M=t*o-n*a,_=t*c-s*a,E=t*l-r*a,S=n*c-s*o,b=n*l-r*o,y=s*l-r*c,v=h*x-d*m,L=h*g-u*m,T=h*f-p*m,k=d*g-u*x,B=d*f-p*x,D=u*f-p*g,q=M*D-_*B+E*k+S*T-b*L+y*v;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/q;return e[0]=(o*D-c*B+l*k)*I,e[1]=(s*B-n*D-r*k)*I,e[2]=(x*y-g*b+f*S)*I,e[3]=(u*b-d*y-p*S)*I,e[4]=(c*T-a*D-l*L)*I,e[5]=(t*D-s*T+r*L)*I,e[6]=(g*E-m*y-f*_)*I,e[7]=(h*y-u*E+p*_)*I,e[8]=(a*B-o*T+l*v)*I,e[9]=(n*T-t*B-r*v)*I,e[10]=(m*b-x*E+f*M)*I,e[11]=(d*E-h*b-p*M)*I,e[12]=(o*L-a*k-c*v)*I,e[13]=(t*k-n*L+s*v)*I,e[14]=(x*_-m*S-g*M)*I,e[15]=(h*S-d*_+u*M)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,m=r*d,x=a*h,g=a*d,f=o*d,M=c*l,_=c*h,E=c*d,S=n.x,b=n.y,y=n.z;return s[0]=(1-(x+f))*S,s[1]=(p+E)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(p-E)*b,s[5]=(1-(u+f))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+_)*y,s[9]=(g-M)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),c=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let l=1/a,h=1/o,d=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Zn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ys)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Zn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ys)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new G,jn=new Pt,mp=new G(0,0,0),gp=new G(1,1,1),Zi=new G,Oa=new G,Un=new G,hu=new Pt,uu=new Dn,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xp=0,du=new G,Is=new Dn,Hi=new Pt,Ga=new G,Pr=new G,yp=new G,Ep=new Dn,fu=new G(1,0,0),pu=new G(0,1,0),mu=new G(0,0,1),gu={type:"added"},Mp={type:"removed"},Ls={type:"childadded",child:null},Mc={type:"childremoved",child:null},vc=!0,bc=!0,sn=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Vn,n=new Dn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Mt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=vc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(fu,e)}rotateY(e){return this.rotateOnAxis(pu,e)}rotateZ(e){return this.rotateOnAxis(mu,e)}translateOnAxis(e,t){return du.copy(e).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fu,e)}translateY(e){return this.translateOnAxis(pu,e)}translateZ(e){return this.translateOnAxis(mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Pr,Ga,this.up):Hi.lookAt(Ga,Pr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Hi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gu),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gu),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=e}};sn.DEFAULT_UP=new G(0,1,0);var Ze=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ds={h:0,s:0,l:0};function _c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=cp(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_c(a,r,e+1/3),this.g=_c(a,r,e),this.b=_c(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Ct.workingToColorSpace(Sn.copy(this),e),Math.round(Rt(Sn.r*255,0,255))*65536+Math.round(Rt(Sn.g*255,0,255))*256+Math.round(Rt(Sn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=ln){Ct.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(ds),ei.s===0&&(ei.h=ds.h),ds.s===0&&(ds.h=ei.h);let n=mc(ei.h,ds.h,t),s=mc(ei.s,ds.s,t),r=mc(ei.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ze;ze.NAMES=Pd;var Xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new G,Di=new G,Sc=new G,Ni=new G,Hs=new G,Ds=new G,xu=new G,Tc=new G,wc=new G,Rc=new G,Ac=new Wt,Cc=new Wt,Pc=new Wt,Yr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Di.subVectors(n,t),Sc.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Di),c=ti.dot(Sc),l=Di.dot(Di),h=Di.dot(Sc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ac.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Ac.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ac,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Di.subVectors(e,t),ti.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ds.subVectors(r,n),Tc.subVectors(e,n);let c=Hs.dot(Tc),l=Ds.dot(Tc);if(c<=0&&l<=0)return t.copy(n);wc.subVectors(e,s);let h=Hs.dot(wc),d=Ds.dot(wc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Hs,a);Rc.subVectors(e,r);let p=Hs.dot(Rc),m=Ds.dot(Rc);if(m>=0&&p<=m)return t.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ds,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return xu.subVectors(r,s),o=(d-h)/(d-h+(p-m)),t.copy(s).addScaledVector(xu,o);let f=1/(g+x+u);return a=x*f,o=u*f,t.copy(n).addScaledVector(Hs,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ir),za.subVectors(this.max,Ir),Ns.subVectors(e.a,Ir),Bs.subVectors(e.b,Ir),Fs.subVectors(e.c,Ir),!Ic(bp,Ns,Bs,Fs,za)))return!1;$i.subVectors(Bs,Ns),Ji.subVectors(Fs,Bs),fs.subVectors(Ns,Fs);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-fs.z,fs.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,fs.z,0,-fs.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-fs.y,fs.x,0];return Ic(t,Ns,Bs,Fs,za)?(Va.crossVectors($i,Ji),t=[Va.x,Va.y,Va.z],Ic(t,Ns,Bs,Fs,za)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new G,new G,new G,new G,new G,new G,new G,new G],ni=new G,ka=new gi,Ns=new G,Bs=new G,Fs=new G,$i=new G,Ji=new G,fs=new G,Ir=new G,za=new G,Va=new G,ps=new G,bp=[1,0,0,0,1,0,0,0,1];function Ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var un=new G,Wa=new He,_p=0,cn=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):up(e,this.array)}};var Qs=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sp=new gi,Lr=new G,Lc=new G,xi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(Lc)),this.expandByPoint(Lr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tp=0,qn=new Pt,Hc=new sn,Us=new G,On=new gi,Hr=new gi,ui=new G,Xa=new G,Ya=new G,Xt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?js:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,On.min),Ya.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(On.min,Hr.min),Ya.addVectors(On.max,Hr.max),On.expandByPoint(Xa),On.expandByPoint(Ya)):(On.expandByPoint(Hr.min),On.expandByPoint(Hr.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ui.fromBufferAttribute(o,l),c&&(Us.fromBufferAttribute(e,l),ui.add(Us)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new G,c[L]=new G;let h=new G,d=new G,u=new G,p=new He,m=new He,x=new He,g=new G,f=new G;function M(L,T,k){l[L]=l[T]=l[k]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,k),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,k),d.sub(h),u.sub(h),m.sub(p),x.sub(p);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(B),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),o[L].add(g),o[T].add(g),o[k].add(g),c[L].add(f),c[T].add(f),c[k].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,T=_.length;L<T;++L){let k=_[L],B=k.start,D=k.count;for(let q=B,I=Math.min(e.count,B+D);q<I;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new G,S=new G,b=new G,y=new G;function v(L){b.fromBufferAttribute(s,L),y.copy(b);let T=o[L];E.copy(T),E.sub(b.multiplyScalar(b.dot(T))).normalize(),E.lengthSq()===0&&(Math.abs(y.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(y,E).normalize()),S.crossVectors(y,T);let B=S.dot(c[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,B)}for(let L=0,T=n.count;L<T;++L)l[L]&&v(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,d=new G;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)u[m++]=l[p++]}return new cn(u,h,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new G,wp=new G,Rp=new Mt,ii=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dc.subVectors(n,t).cross(wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ap=0,yi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=fr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new G,Nc=new G,qa=new G,Za=new G,er=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Za.dot(this.direction),c=-Za.dot(qa),l=Za.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(qa,u),p}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,f=n.x-a.x,M=n.y-a.y,_=n.z-a.z,E=Math.abs(c),S=Math.abs(l),b=Math.abs(h),y,v,L,T,k,B,D,q,I,O,V,U;if(E>=S&&E>=b?(L=c,B=d,I=m,U=f,c>=0?(y=l,v=h,T=u,k=p,D=x,q=g,O=M,V=_):(y=h,v=l,T=p,k=u,D=g,q=x,O=_,V=M)):S>=b?(L=l,B=u,I=x,U=M,l>=0?(y=h,v=c,T=p,k=d,D=g,q=m,O=_,V=f):(y=c,v=h,T=d,k=p,D=m,q=g,O=f,V=_)):(L=h,B=p,I=g,U=_,h>=0?(y=c,v=l,T=d,k=u,D=m,q=x,O=f,V=M):(y=l,v=c,T=u,k=d,D=x,q=m,O=M,V=f)),L===0)return null;let Z=y/L,Q=v/L,he=1/L,Me=T-Z*B,we=k-Q*B,ne=D-Z*I,fe=q-Q*I,Ie=O-Z*U,Xe=V-Q*U,Ae=Ie*fe-Xe*ne,Be=Me*Xe-we*Ie,nt=ne*we-fe*Me;if(s){if(Ae<0||Be<0||nt<0)return null}else if((Ae<0||Be<0||nt<0)&&(Ae>0||Be>0||nt>0))return null;let Je=Ae+Be+nt;if(Je===0)return null;let et=he*(Ae*B+Be*I+nt*U);return(Je>0?et<0:et>0)?null:this.at(et/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new Pt,ms=new er,$a=new xi,Eu=new G,Ja=new G,Ka=new G,Qa=new G,Mu=new G,vu=new G,bu=new G,ja=new He,eo=new He,to=new He,Bc=new Wt,no=new Wt,_u=new G,io=new G,P=class extends sn{constructor(e=new Xt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){no.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Bc.fromBufferAttribute(a[l],t),o?no.addScaledVector(Bc,d):no.addScaledVector(Bc.sub(n),d))}n.add(no)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!($a.containsPoint(ms.origin)===!1&&(ms.intersectSphere($a,Eu)===null||ms.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let E=M,S=_;E<S;E+=3){let b=o.getX(E),y=o.getX(E+1),v=o.getX(E+2);s=so(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let M=o.getX(g),_=o.getX(g+1),E=o.getX(g+2);s=so(this,a,e,n,l,h,d,M,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=M,S=_;E<S;E+=3){let b=E,y=E+1,v=E+2;s=so(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let M=g,_=g+1,E=g+2;s=so(this,a,e,n,l,h,d,M,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cp(i,e,t,n,s,r,a,o){let c;if(e.side===Pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===rs,o),c===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(io);return l<t.near||l>t.far?null:{distance:l,point:io.clone(),object:i}}function so(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",c,Ka),i.getVertexAttribute("position",l,Qa);let h=Cp(i,e,t,n,Ja,Ka,Qa,_u);if(h){let d=new G;Yr.getBarycoord(_u,Ja,Ka,Qa,d),s&&(i.getVertexAttribute("uv",o,ja),i.getVertexAttribute("uv",c,eo),i.getVertexAttribute("uv",l,to),h.uv=new He().addScaledVector(ja,d.x).addScaledVector(eo,d.y).addScaledVector(to,d.z)),r&&(i.getVertexAttribute("uv1",o,ja),i.getVertexAttribute("uv1",c,eo),i.getVertexAttribute("uv1",l,to),h.uv1=new He().addScaledVector(ja,d.x).addScaledVector(eo,d.y).addScaledVector(to,d.z)),a&&(i.getVertexAttribute("normal",o,Mu),i.getVertexAttribute("normal",c,vu),i.getVertexAttribute("normal",l,bu),h.normal=new G().addScaledVector(Mu,d.x).addScaledVector(vu,d.y).addScaledVector(bu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};Yr.getNormal(Ja,Ka,Qa,u.normal),h.face=u,h.barycoord=d}return h}var qr=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,h=jt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Pt,Su=new Pt,ro=[],Tu=new gi,Pp=new Pt,Dr=new P,Nr=new xi,nr=class extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Tu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Nr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Su.multiplyMatrices(n,Os),Dr.matrixWorld=Su,Dr.raycast(e,ro);for(let a=0,o=ro.length;a<o;a++){let c=ro[a];c.instanceId=r,c.object=this,t.push(c)}ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,ol,In));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new xi,Ip=new He(.5,.5),ao=new G,Qi=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],M=r[12],_=r[13],E=r[14],S=r[15];if(s[0].setComponents(l-a,p-h,f-m,S-M).normalize(),s[1].setComponents(l+a,p+h,f+m,S+M).normalize(),s[2].setComponents(l+o,p+d,f+x,S+_).normalize(),s[3].setComponents(l-o,p-d,f-x,S-_).normalize(),n)s[4].setComponents(c,u,g,E).normalize(),s[5].setComponents(l-c,p-u,f-g,S-E).normalize();else if(s[4].setComponents(l-c,p-u,f-g,S-E).normalize(),t===Zn)s[5].setComponents(l+c,p+u,f+g,S+E).normalize();else if(t===Ys)s[5].setComponents(c,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Ip.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new Pt,Do=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ji=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new G,Bo=new G,Ru=new Pt,Br=new er,oo=new xi,Fc=new G,Au=new G,ir=class extends sn{constructor(e=new Xt,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)No.fromBufferAttribute(t,s-1),Bo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=No.distanceTo(Bo);e.setAttribute("lineDistance",new Et(n,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,e.ray.intersectsSphere(oo)===!1)return;Ru.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Ru);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let f=h.getX(x),M=h.getX(x+1),_=lo(this,e,Br,c,f,M,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),f=lo(this,e,Br,c,x,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let f=lo(this,e,Br,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=lo(this,e,Br,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(No.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),t.distanceSqToSegment(No,Bo,Fc,Au)>n)return;Fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fc);if(!(l<e.near||l>e.far))return{distance:l,point:Au.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Cu=new G,Pu=new G,sr=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cu.fromBufferAttribute(t,s),Pu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cu.distanceTo(Pu);e.setAttribute("lineDistance",new Et(n,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fo=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new Pt,Yc=new er,co=new xi,ho=new G,Zr=class extends sn{constructor(e=new Xt,t=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;Iu.copy(s).invert(),Yc.copy(e.ray).applyMatrix4(Iu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=u,x=p;m<x;m++){let g=l.getX(m);ho.fromBufferAttribute(d,g),Lu(ho,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,x=p;m<x;m++)ho.fromBufferAttribute(d,m),Lu(ho,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(i,e,t,n,s,r,a){let o=Yc.distanceSqToPoint(i);if(o<t){let c=new G;Yc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $r=class extends wn{constructor(e=[],t=zi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oi=class extends wn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends wn{constructor(e,t,n=si,s,r,a,o=jt,c=jt,l,h=pi,d=1){if(h!==pi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends Gi{constructor(e,t=si,n=zi,s,r,a=jt,o=jt,c,l=pi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kr=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ne=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function m(x,g,f,M,_,E,S,b,y,v,L){let T=E/y,k=S/v,B=E/2,D=S/2,q=b/2,I=y+1,O=v+1,V=0,U=0,Z=new G;for(let Q=0;Q<O;Q++){let he=Q*k-D;for(let Me=0;Me<I;Me++){let we=Me*T-B;Z[x]=we*M,Z[g]=he*_,Z[f]=q,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[f]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(Me/y),d.push(1-Q/v),V+=1}}for(let Q=0;Q<v;Q++)for(let he=0;he<y;he++){let Me=u+he+I*Q,we=u+he+I*(Q+1),ne=u+(he+1)+I*(Q+1),fe=u+(he+1)+I*Q;c.push(Me,we,fe),c.push(we,ne,fe),U+=6}o.addGroup(p,U,L),p+=U,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},en=class i extends Xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=n*2+r,x=s+1,g=new G,f=new G;for(let M=0;M<=m;M++){let _=0,E=0,S=0,b=0;if(M<=n){let L=M/n,T=L*Math.PI/2;E=-h-e*Math.cos(T),S=e*Math.sin(T),b=-e*Math.cos(T),_=L*d}else if(M<=n+r){let L=(M-n)/r;E=-h+L*t,S=e,b=0,_=d+L*u}else{let L=(M-n-r)/n,T=L*Math.PI/2;E=h+e*Math.sin(T),S=e*Math.cos(T),b=e*Math.sin(T),_=d+u+L*d}let y=Math.max(0,Math.min(1,_/p)),v=0;M===0?v=-.5/s:M===m&&(v=.5/s);for(let L=0;L<=s;L++){let T=L/s,k=T*Math.PI*2,B=Math.sin(k),D=Math.cos(k);f.x=-S*D,f.y=E,f.z=S*B,o.push(f.x,f.y,f.z),g.set(-S*D,b,S*B),g.normalize(),c.push(g.x,g.y,g.z),l.push(T+v,y)}if(M>0){let L=(M-1)*x;for(let T=0;T<s;T++){let k=L+T,B=L+T+1,D=M*x+T,q=M*x+T+1;a.push(k,B,D),a.push(B,q,D)}}}this.setIndex(a),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Nn=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,h=new He;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ye=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,x=[],g=n/2,f=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function M(){let E=new G,S=new G,b=0,y=(t-e)/n;for(let v=0;v<=r;v++){let L=[],T=v/r,k=T*(t-e)+e;for(let B=0;B<=s;B++){let D=B/s,q=D*c+o,I=Math.sin(q),O=Math.cos(q);S.x=k*I,S.y=-T*n+g,S.z=k*O,d.push(S.x,S.y,S.z),E.set(I,y,O).normalize(),u.push(E.x,E.y,E.z),p.push(D,1-T),L.push(m++)}x.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let T=x[L][v],k=x[L+1][v],B=x[L+1][v+1],D=x[L][v+1];(e>0||L!==0)&&(h.push(T,k,D),b+=3),(t>0||L!==r-1)&&(h.push(k,B,D),b+=3)}l.addGroup(f,b,0),f+=b}function _(E){let S=m,b=new He,y=new G,v=0,L=E===!0?e:t,T=E===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,g*T,0),u.push(0,T,0),p.push(.5,.5),m++;let k=m;for(let B=0;B<=s;B++){let q=B/s*c+o,I=Math.cos(q),O=Math.sin(q);y.x=L*O,y.y=g*T,y.z=L*I,d.push(y.x,y.y,y.z),u.push(0,T,0),b.x=I*.5+.5,b.y=O*.5*T+.5,p.push(b.x,b.y),m++}for(let B=0;B<s;B++){let D=S+B,q=k+B;E===!0?h.push(q,q+1,D):h.push(q+1,q,D),v+=3}l.addGroup(f,v,E===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yt=class i extends ye{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rr=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new G,E=new G,S=new G;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],E),p(t[b+2],S),c(_,E,S,M)}function c(M,_,E,S){let b=S+1,y=[];for(let v=0;v<=b;v++){y[v]=[];let L=M.clone().lerp(E,v/b),T=_.clone().lerp(E,v/b),k=b-v;for(let B=0;B<=k;B++)B===0&&v===b?y[v][B]=L:y[v][B]=L.clone().lerp(T,B/k)}for(let v=0;v<b;v++)for(let L=0;L<2*(b-v)-1;L++){let T=Math.floor(L/2);L%2===0?(u(y[v][T+1]),u(y[v+1][T]),u(y[v][T])):(u(y[v][T+1]),u(y[v+1][T+1]),u(y[v+1][T]))}}function l(M){let _=new G;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(M),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function h(){let M=new G;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let E=g(M)/2/Math.PI+.5,S=f(M)/Math.PI+.5;a.push(E,1-S)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let _=a[M+0],E=a[M+2],S=a[M+4],b=Math.max(_,E,S),y=Math.min(_,E,S);b>.9&&y<.1&&(_<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),S<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,_){let E=M*3;_.x=e[E+0],_.y=e[E+1],_.z=e[E+2]}function m(){let M=new G,_=new G,E=new G,S=new G,b=new He,y=new He,v=new He;for(let L=0,T=0;L<r.length;L+=9,T+=6){M.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),E.set(r[L+6],r[L+7],r[L+8]),b.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),v.set(a[T+4],a[T+5]),S.copy(M).add(_).add(E).divideScalar(3);let k=g(S);x(b,T+0,M,k),x(y,T+2,_,k),x(v,T+4,E,k)}}function x(M,_,E,S){S<0&&M.x===1&&(a[_]=M.x-1),E.x===0&&E.z===0&&(a[_]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Wn=class i extends rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new He:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,c=new Pt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uo=class extends ar{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Hu=new G,Du=new G,Uc=new wh,Oc=new wh,Gc=new wh,Ei=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Du.subVectors(s[0],s[1]).add(s[0]),l=Du);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Uc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),Oc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),Gc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Oc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Gc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Uc.calc(c),Oc.calc(c),Gc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Lp(i,e){let t=1-i;return t*t*e}function Hp(i,e){return 2*(1-i)*i*e}function Dp(i,e){return i*i*e}function Ur(i,e,t,n){return Lp(i,e)+Hp(i,t)+Dp(i,n)}function Np(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function Fp(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function Or(i,e,t,n,s){return Np(i,e)+Bp(i,t)+Fp(i,n)+Up(i,s)}var Qr=class extends Xn{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends Xn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y),Or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jr=class extends Xn{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Xn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Xn{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ki=class extends Xn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Nu(o,c.x,l.x,h.x,d.x),Nu(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:Ei,CubicBezierCurve:Qr,CubicBezierCurve3:Oo,EllipseCurve:ar,LineCurve:jr,LineCurve3:Go,QuadraticBezierCurve:ea,QuadraticBezierCurve3:ki,SplineCurve:ta}),zo=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ko[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},na=class extends zo{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jr(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ea(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Qr(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ar(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class extends na{constructor(e){super(e),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new na().fromJSON(s))}return this}};function Op(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Id(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Wp(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ia(r,a,t,o,c,l,0),a}function Id(i,e,t,n,s){let r;if(s===t0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bu(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(ra(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(or(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ia(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$p(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?kp(i,n,s,r):Gp(i)){e.push(c.i,i.i,l.i),ra(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=zp(ys(i),e),ia(i,e,t,n,s,r,2)):a===2&&Vp(i,e,t,n,s,r):ia(ys(i),e,t,n,s,r,1);break}}}function Gp(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Fr(s,o,r,c,a,l,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,c,l),m=Math.min(h,d,u),x=Math.max(o,c,l),g=Math.max(h,d,u),f=qc(p,m,e,t,n),M=qc(x,g,e,t,n),_=i.prevZ,E=i.nextZ;for(;_&&_.z>=f&&E&&E.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Fr(o,h,c,d,l,u,_.x,_.y)&&Qt(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=p&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Fr(o,h,c,d,l,u,E.x,E.y)&&Qt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Fr(o,h,c,d,l,u,_.x,_.y)&&Qt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=M;){if(E.x>=p&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Fr(o,h,c,d,l,u,E.x,E.y)&&Qt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function zp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!or(n,s)&&Hd(n,t,t.next,s)&&sa(n,s)&&sa(s,n)&&(e.push(n.i,t.i,s.i),ra(t),ra(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function Vp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qp(a,o)){let c=Dd(a,o);a=ys(a,a.next),c=ys(c,c.next),ia(a,e,t,n,s,r,0),ia(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Wp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Id(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Kp(l))}s.sort(Xp);for(let r=0;r<s.length;r++)t=Yp(s[r],t);return t}function Xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yp(i,e){let t=qp(i,e);if(!t)return e;let n=Dd(t,i);return ys(n,n.next),ys(t,t.next)}function qp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(or(i,t))return t;do{if(or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ld(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);sa(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Zp(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Zp(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function $p(i,e,t,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ld(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Fr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ld(i,e,t,n,s,r,a,o)}function Qp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jp(i,e)&&(sa(i,e)&&sa(e,i)&&e0(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||or(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function or(i,e){return i.x===e.x&&i.y===e.y}function Hd(i,e,t,n){let s=fo(Qt(i,e,t)),r=fo(Qt(i,e,n)),a=fo(Qt(t,n,i)),o=fo(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&uo(i,t,e)||r===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fo(i){return i>0?1:i<0?-1:0}function jp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sa(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function e0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dd(i,e){let t=Zc(i.i,i.x,i.y),n=Zc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){let s=Zc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $c=class{static triangulate(e,t,n=2){return Op(e,t,n)}},xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fu(e),Uu(n,e);let a=e.length;t.forEach(Fu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Uu(n,t[c]);let o=$c.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Fu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ts=class i extends Xt{constructor(e=new es([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:n0,_,E=!1,S,b,y,v;if(f){_=f.getSpacedPoints(h),E=!0,u=!1;let Y=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(h,Y),b=new G,y=new G,v=new G}u||(g=0,p=0,m=0,x=0);let L=o.extractPoints(l),T=L.shape,k=L.holes;!xs.isClockWise(T)&&(T=T.reverse());for(let Y=0,J=k.length;Y<J;Y++){let ue=k[Y];xs.isClockWise(ue)&&(k[Y]=ue.reverse())}function D(Y){let ue=10000000000000001e-36,de=Y[0];for(let te=1;te<=Y.length;te++){let me=te%Y.length,W=Y[me],K=W.x-de.x,pe=W.y-de.y,be=K*K+pe*pe,F=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(de.x),Math.abs(de.y)),St=ue*F*F;if(be<=St){Y.splice(me,1),te--;continue}de=W}}D(T),k.forEach(D);let q=k.length,I=T;for(let Y=0;Y<q;Y++){let J=k[Y];T=T.concat(J)}function O(Y,J,ue){return J||pt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(J,ue)}let V=T.length;function U(Y,J,ue){let de,te,me,W=Y.x-J.x,K=Y.y-J.y,pe=ue.x-Y.x,be=ue.y-Y.y,F=W*W+K*K,St=W*be-K*pe;if(Math.abs(St)>Number.EPSILON){let ut=Math.sqrt(F),Lt=Math.sqrt(pe*pe+be*be),De=J.x-K/ut,Nt=J.y+W/ut,ct=ue.x-be/Lt,mt=ue.y+pe/Lt,H=((ct-De)*be-(mt-Nt)*pe)/(W*be-K*pe);de=De+W*H-Y.x,te=Nt+K*H-Y.y;let w=de*de+te*te;if(w<=2)return new He(de,te);me=Math.sqrt(w/2)}else{let ut=!1;W>Number.EPSILON?pe>Number.EPSILON&&(ut=!0):W<-Number.EPSILON?pe<-Number.EPSILON&&(ut=!0):Math.sign(K)===Math.sign(be)&&(ut=!0),ut?(de=-K,te=W,me=Math.sqrt(F)):(de=W,te=K,me=Math.sqrt(F/2))}return new He(de/me,te/me)}let Z=[];for(let Y=0,J=I.length,ue=J-1,de=Y+1;Y<J;Y++,ue++,de++)ue===J&&(ue=0),de===J&&(de=0),Z[Y]=U(I[Y],I[ue],I[de]);let Q=[],he,Me=Z.concat();for(let Y=0,J=q;Y<J;Y++){let ue=k[Y];he=[];for(let de=0,te=ue.length,me=te-1,W=de+1;de<te;de++,me++,W++)me===te&&(me=0),W===te&&(W=0),he[de]=U(ue[de],ue[me],ue[W]);Q.push(he),Me=Me.concat(he)}let we;if(g===0)we=xs.triangulateShape(I,k);else{let Y=[],J=[];for(let ue=0;ue<g;ue++){let de=ue/g,te=p*Math.cos(de*Math.PI/2),me=m*Math.sin(de*Math.PI/2)+x;for(let W=0,K=I.length;W<K;W++){let pe=O(I[W],Z[W],me);Be(pe.x,pe.y,-te),de===0&&Y.push(pe)}for(let W=0,K=q;W<K;W++){let pe=k[W];he=Q[W];let be=[];for(let F=0,St=pe.length;F<St;F++){let ut=O(pe[F],he[F],me);Be(ut.x,ut.y,-te),de===0&&be.push(ut)}de===0&&J.push(be)}}we=xs.triangulateShape(Y,J)}let ne=we.length,fe=m+x;for(let Y=0;Y<V;Y++){let J=u?O(T[Y],Me[Y],fe):T[Y];E?(y.copy(S.normals[0]).multiplyScalar(J.x),b.copy(S.binormals[0]).multiplyScalar(J.y),v.copy(_[0]).add(y).add(b),Be(v.x,v.y,v.z)):Be(J.x,J.y,0)}for(let Y=1;Y<=h;Y++)for(let J=0;J<V;J++){let ue=u?O(T[J],Me[J],fe):T[J];E?(y.copy(S.normals[Y]).multiplyScalar(ue.x),b.copy(S.binormals[Y]).multiplyScalar(ue.y),v.copy(_[Y]).add(y).add(b),Be(v.x,v.y,v.z)):Be(ue.x,ue.y,d/h*Y)}for(let Y=g-1;Y>=0;Y--){let J=Y/g,ue=p*Math.cos(J*Math.PI/2),de=m*Math.sin(J*Math.PI/2)+x;for(let te=0,me=I.length;te<me;te++){let W=O(I[te],Z[te],de);Be(W.x,W.y,d+ue)}for(let te=0,me=k.length;te<me;te++){let W=k[te];he=Q[te];for(let K=0,pe=W.length;K<pe;K++){let be=O(W[K],he[K],de);E?Be(be.x,be.y+_[h-1].y,_[h-1].x+ue):Be(be.x,be.y,d+ue)}}}Ie(),Xe();function Ie(){let Y=s.length/3;if(u){let J=0,ue=V*J;for(let de=0;de<ne;de++){let te=we[de];nt(te[2]+ue,te[1]+ue,te[0]+ue)}J=h+g*2,ue=V*J;for(let de=0;de<ne;de++){let te=we[de];nt(te[0]+ue,te[1]+ue,te[2]+ue)}}else{for(let J=0;J<ne;J++){let ue=we[J];nt(ue[2],ue[1],ue[0])}for(let J=0;J<ne;J++){let ue=we[J];nt(ue[0]+V*h,ue[1]+V*h,ue[2]+V*h)}}n.addGroup(Y,s.length/3-Y,0)}function Xe(){let Y=s.length/3,J=0;Ae(I,J),J+=I.length;for(let ue=0,de=k.length;ue<de;ue++){let te=k[ue];Ae(te,J),J+=te.length}n.addGroup(Y,s.length/3-Y,1)}function Ae(Y,J){let ue=Y.length;for(;--ue>=0;){let de=ue,te=ue-1;te<0&&(te=Y.length-1);for(let me=0,W=h+g*2;me<W;me++){let K=V*me,pe=V*(me+1),be=J+de+K,F=J+te+K,St=J+te+pe,ut=J+de+pe;Je(be,F,St,ut)}}}function Be(Y,J,ue){c.push(Y),c.push(J),c.push(ue)}function nt(Y,J,ue){et(Y),et(J),et(ue);let de=s.length/3,te=M.generateTopUV(n,s,de-3,de-2,de-1);Fe(te[0]),Fe(te[1]),Fe(te[2])}function Je(Y,J,ue,de){et(Y),et(J),et(de),et(J),et(ue),et(de);let te=s.length/3,me=M.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Fe(me[0]),Fe(me[1]),Fe(me[3]),Fe(me[1]),Fe(me[2]),Fe(me[3])}function et(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function Fe(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return i0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,e.options)}},n0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new He(r,a),new He(o,c),new He(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new He(a,1-c),new He(l,1-d),new He(u,1-m),new He(x,1-f)]:[new He(o,1-c),new He(h,1-d),new He(p,1-m),new He(g,1-f)]}};function i0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Es=class i extends rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},aa=class i extends Xt{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Rt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new G,u=new He,p=new G,m=new G,x=new G,g=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let M=0;M<=t;M++){let _=n+M*h*s,E=Math.sin(_),S=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*E,d.y=e[b].y,d.z=e[b].x*S,a.push(d.x,d.y,d.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);let y=c[3*b+0]*E,v=c[3*b+1],L=c[3*b+0]*S;l.push(y,v,L)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let E=_+M*e.length,S=E,b=E+e.length,y=E+e.length+1,v=E+1;r.push(S,b,v),r.push(y,v,b)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},lr=class i extends rr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ot=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let M=f*u-a;for(let _=0;_<l;_++){let E=_*d-r;m.push(E,-M,0),x.push(0,0,1),g.push(_/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){let _=M+l*f,E=M+l*(f+1),S=M+1+l*(f+1),b=M+1+l*f;p.push(_,E,b),p.push(E,S,b)}this.setIndex(p),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oa=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,p=new G,m=new He;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let f=r+g/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let f=0;f<n;f++){let M=f+g,_=M,E=M+n+1,S=M+n+2,b=M+1;o.push(_,E,b),o.push(E,S,b)}}this.setIndex(o),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Re=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new G,u=new G,p=[],m=[],x=[],g=[];for(let f=0;f<=n;f++){let M=[],_=f/n,E=a+_*o,S=e*Math.cos(E),b=Math.sqrt(e*e-S*S),y=0;f===0&&a===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let L=v/t,T=s+L*r;d.x=-b*Math.cos(T),d.y=S,d.z=b*Math.sin(T),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(L+y,1-_),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let _=h[f][M+1],E=h[f][M],S=h[f+1][M],b=h[f+1][M+1];(f!==0||a>0)&&p.push(_,E,b),(f!==n-1||c<Math.PI)&&p.push(E,S,b)}this.setIndex(p),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xt=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new G,p=new G,m=new G;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let f=0;f<=s;f++){let M=f/s*r;p.x=(e+t*Math.cos(g))*Math.cos(M),p.y=(e+t*Math.cos(g))*Math.sin(M),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(f/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let f=(s+1)*x+g-1,M=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,E=(s+1)*x+g;c.push(f,M,E),c.push(M,_,E)}this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var $n=class i extends Xt{constructor(e=new ki(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,c=new G,l=new He,h=new G,d=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),M(),f()}function g(_){h=e.getPointAt(_/t,h);let E=a.normals[_],S=a.binormals[_];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,v=Math.sin(y),L=-Math.cos(y);c.x=L*E.x+v*S.x,c.y=L*E.y+v*S.y,c.z=L*E.z+v*S.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let E=1;E<=s;E++){let S=(s+1)*(_-1)+(E-1),b=(s+1)*_+(E-1),y=(s+1)*_+E,v=(s+1)*(_-1)+E;m.push(S,b,v),m.push(b,y,v)}}function M(){for(let _=0;_<=t;_++)for(let E=0;E<=s;E++)l.x=_/t,l.y=E/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ou(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function s0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Nd={clone:Ss,merge:Rn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ae=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,o=2*t-n;break;case Xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wc:a=e,c=2*n-t;break;case Xc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,f=-u*g+2*u*x-u*m,M=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,E=p*g-p*x;for(let S=0;S!==o;++S)r[S]=f*a[h+S]+M*a[l+S]+_*a[c+S]+E*a[d+S];return r}},qo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Zo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],f=p*u+m*2,M=d[f],_=d[f+1],E=e*u+m*2,S=h[E],b=h[E+1],y=l0(n,t,M,S,s);r[m]=Bd(y,x,_,b,g)}return r}};function Bd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function o0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function l0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Bd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=o0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),po(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;po(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;po(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){pt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){pt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&lp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Co;var is=class extends Yn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Gr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var Qo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},la=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Yn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Gr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var el=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new el,cr=class{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=new WeakMap,tl=class extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ks.get(a);d===void 0&&(d=[],ks.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=qs("img");function c(){h(),t&&t(this);let d=ks.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}ks.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Mo.remove(`image:${e}`);let u=ks.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(d)}ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ca=class extends cr{constructor(e){super(e)}load(e,t,n,s){let r=new wn,a=new tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},hr=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ha=class extends hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kc=new Pt,Vu=new G,Wu=new G,ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new G,go=new Dn,di=new G,da=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mo,go,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new G,Xu=new He,Yu=new He,Tn=class extends da{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,Yu),t.subVectors(Yu,Xu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jc=class extends ua{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Mi=class extends hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fa=class extends da{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends ua{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zs=-90,Vs=1,ur=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(zs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new Tn(zs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new Tn(zs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new Tn(zs,Vs,e,t);o.layers=this.layers,this.add(o);let c=new Tn(zs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new Tn(zs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",c0=new RegExp("["+Ah+"]","g"),Ch="[^"+Ah+"]",h0="[^"+Ah.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),d0=/(WCOD+)?/.source.replace("WCOD",h0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),m0=new RegExp("^"+u0+d0+f0+p0+"$"),g0=["material","materials","bones","map"],xo=["__proto__","constructor","prototype"],Qc=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(xo.includes(n)||xo.includes(t.objectIndex)||xo.includes(s)||xo.includes(r)){pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Qc;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);var jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ph(i,e,t,n){let s=x0(n);switch(t){case yh:return i*e;case ol:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Eh:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case Ea:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(i,16)*Math.max(e,8)/4;case ul:case fl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:case yl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case _a:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Bl:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ul:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(i){switch(i){case Bn:case ph:return{byteLength:1,components:1};case pr:case mh:case ri:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case si:case sl:case In:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ANISOTROPY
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,Sm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:w0,alphahash_pars_fragment:R0,alphamap_fragment:A0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:L0,aomap_pars_fragment:H0,batching_pars_vertex:D0,batching_vertex:N0,begin_vertex:B0,beginnormal_vertex:F0,bsdfs:U0,iridescence_fragment:O0,bumpmap_pars_fragment:G0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:Y0,color_pars_vertex:q0,color_vertex:Z0,common:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:K0,displacementmap_vertex:Q0,emissivemap_fragment:j0,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:ym,lights_toon_pars_fragment:Em,lights_phong_fragment:Mm,lights_phong_pars_fragment:vm,lights_physical_fragment:bm,lights_physical_pars_fragment:_m,lights_fragment_begin:Sm,lights_fragment_maps:Tm,lights_fragment_end:wm,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Hm,map_particle_fragment:Dm,map_particle_pars_fragment:Nm,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Um,morphcolor_vertex:Om,morphnormal_vertex:Gm,morphtarget_pars_vertex:km,morphtarget_vertex:zm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:qm,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:yg,transmission_fragment:Eg,transmission_pars_fragment:Mg,uv_pars_fragment:vg,uv_pars_vertex:bg,uv_vertex:_g,worldpos_vertex:Sg,background_vert:Tg,background_frag:wg,backgroundCube_vert:Rg,backgroundCube_frag:Ag,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Hg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Bg,linedashed_vert:Fg,linedashed_frag:Ug,meshbasic_vert:Og,meshbasic_frag:Gg,meshlambert_vert:kg,meshlambert_frag:zg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:qg,meshphong_frag:Zg,meshphysical_vert:$g,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:jg,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Ra=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ms});r.uniforms.tEquirect.value=t;let a=new P(s,r),o=t.minFilter;return t.minFilter===bs&&(t.minFilter=Cn),new ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new P(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===zi||e.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,e,t){return new Ra(i,{minFilter:bs,generateMipmaps:e,type:ri,colorSpace:kr,depthBuffer:t})}function yr(i,e,t){return new Jn({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Pn,blending:Ms,depthTest:!1,depthWrite:!1})}function Ud(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Od(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rx=256,Gd=256,ax=512,Hh=class{constructor(e){this._cubeMapGenerator=new Yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vl(6/r),16),rx),o=Math.min(2*a,Gd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=Cn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ox());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===as?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vl(s),Gd),ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ox(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Si={basic:{uniforms:Rn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Rn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Rn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Rn([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Rn([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new ze(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Rn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Rn([Qe.points,Qe.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Rn([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Rn([Qe.common,Qe.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Rn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Rn([Qe.sprite,Qe.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Rn([Qe.common,Qe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Rn([Qe.lights,Qe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Si.physical={uniforms:Rn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Wl={r:0,b:0,g:0},lx=new Pt,of=new Mt;of.set(-1,0,0,0,1,0,0,0,1);function cx(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,m=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=b.mapping;(y===zi||y===as||y===xa||y===ya)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(S):b=e.get(b)}return b}function g(S){let b=S.background,y=p.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(S,y));let v=S.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==v){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new Hh(i)),y.renderTarget=m.fromTexture(b,v,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function f(S){let b=!1,y=x(S);y===null?_(a,o):y&&y.isColor&&(_(y,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new P(new Ne(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ss(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(of),l.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Ut,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new P(new Ot(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ss(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function _(S,b){S.getRGB(Wl,Rh(i)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,b,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:f,addToRenderList:M,dispose:E}}function hx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(k,B,D,q,I){let O=!1,V=d(k,q,D,B);r!==V&&(r=V,l(r.object)),O=p(k,q,D,I),O&&m(k,q,D,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,E(k,B,D,q),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function d(k,B,D,q){let I=q.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let V=k.isInstancedMesh===!0?k.id:0,U=O[V];U===void 0&&(U={},O[V]=U);let Z=U[D.id];Z===void 0&&(Z={},U[D.id]=Z);let Q=Z[I];return Q===void 0&&(Q=u(c()),Z[I]=Q),Q}function u(k){let B=[],D=[],q=[];for(let I=0;I<t;I++)B[I]=0,D[I]=0,q[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:q,object:k,attributes:{},index:null}}function p(k,B,D,q){let I=r.attributes,O=B.attributes,V=0,U=D.getAttributes();for(let Z in U)if(U[Z].location>=0){let he=I[Z],Me=O[Z];if(Me===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(Me=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(Me=k.instanceColor)),he===void 0||he.attribute!==Me||Me&&he.data!==Me.data)return!0;V++}return r.attributesNum!==V||r.index!==q}function m(k,B,D,q){let I={},O=B.attributes,V=0,U=D.getAttributes();for(let Z in U)if(U[Z].location>=0){let he=O[Z];he===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(he=k.instanceColor));let Me={};Me.attribute=he,he&&he.data&&(Me.data=he.data),I[Z]=Me,V++}r.attributes=I,r.attributesNum=V,r.index=q}function x(){let k=r.newAttributes;for(let B=0,D=k.length;B<D;B++)k[B]=0}function g(k){f(k,0)}function f(k,B){let D=r.newAttributes,q=r.enabledAttributes,I=r.attributeDivisors;D[k]=1,q[k]===0&&(i.enableVertexAttribArray(k),q[k]=1),I[k]!==B&&(i.vertexAttribDivisor(k,B),I[k]=B)}function M(){let k=r.newAttributes,B=r.enabledAttributes;for(let D=0,q=B.length;D<q;D++)B[D]!==k[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function _(k,B,D,q,I,O,V){V===!0?i.vertexAttribIPointer(k,B,D,I,O):i.vertexAttribPointer(k,B,D,q,I,O)}function E(k,B,D,q){x();let I=q.attributes,O=D.getAttributes(),V=B.defaultAttributeValues;for(let U in O){let Z=O[U];if(Z.location>=0){let Q=I[U];if(Q===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor)),Q!==void 0){let he=Q.normalized,Me=Q.itemSize,we=e.get(Q);if(we===void 0)continue;let ne=we.buffer,fe=we.type,Ie=we.bytesPerElement,Xe=fe===i.INT||fe===i.UNSIGNED_INT||Q.gpuType===sl;if(Q.isInterleavedBufferAttribute){let Ae=Q.data,Be=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,nt=Q.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Je=0;Je<Z.locationSize;Je++)f(Z.location+Je,Ae.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Je=0;Je<Z.locationSize;Je++)g(Z.location+Je);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Je=0;Je<Z.locationSize;Je++)_(Z.location+Je,Me/Z.locationSize,fe,he,Be*Ie,(nt+Me/Z.locationSize*Je)*Ie,Xe)}else{if(Q.isInstancedBufferAttribute){for(let Ae=0;Ae<Z.locationSize;Ae++)f(Z.location+Ae,Q.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)g(Z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ae=0;Ae<Z.locationSize;Ae++)_(Z.location+Ae,Me/Z.locationSize,fe,he,Me*Ie,Me/Z.locationSize*Ae*Ie,Xe)}}else if(V!==void 0){let he=V[U];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(Z.location,he);break;case 3:i.vertexAttrib3fv(Z.location,he);break;case 4:i.vertexAttrib4fv(Z.location,he);break;default:i.vertexAttrib1fv(Z.location,he)}}}}M()}function S(){L();for(let k in n){let B=n[k];for(let D in B){let q=B[D];for(let I in q){let O=q[I];for(let V in O)h(O[V].object),delete O[V];delete q[I]}}delete n[k]}}function b(k){if(n[k.id]===void 0)return;let B=n[k.id];for(let D in B){let q=B[D];for(let I in q){let O=q[I];for(let V in O)h(O[V].object),delete O[V];delete q[I]}}delete n[k.id]}function y(k){for(let B in n){let D=n[B];for(let q in D){let I=D[q];if(I[k.id]===void 0)continue;let O=I[k.id];for(let V in O)h(O[V].object),delete O[V];delete I[k.id]}}}function v(k){for(let B in n){let D=n[B],q=k.isInstancedMesh===!0?k.id:0,I=D[q];if(I!==void 0){for(let O in I){let V=I[O];for(let U in V)h(V[U].object),delete V[U];delete I[O]}delete D[q],Object.keys(D).length===0&&delete n[B]}}}function L(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function ux(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ai&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let v=y===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Bn&&y!==In&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:E,maxSamples:S,samples:b}}function fx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,_=M*4,E=f.clippingState||null;c.value=E,E=h(m,u,_,p);for(let S=0;S!==_;++S)E[S]=t[S];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let f=p+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,E=p;_!==x;++_,E+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var kd=256,px=3,mx=20,lf=256,cf=16,gx=3,xx=new G,yx=new ze,xr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=xx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(yx));let g=new ur(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kd,Vl(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===as?this._setSize(e.image.length===0?kd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ql(e,!1,!1),n=Math.log2(e)-px;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=Mx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ex(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function Mx(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function vx(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function bx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===xa||p===ya)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Ra(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===xa||p===ya,x=p===zi||p===as;if(m||x){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new xr(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return m&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new xr(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===xa?u.mapping=zi:p===ya&&(u.mapping=as),u}function c(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let M=x!==null?x.count:g.count-1,_=g.count>=65535?js:Qs,E=new _(Math.ceil(M/3)*6,1),S=E.array;if(x!==null){let y=x.array;f=x.version;for(let v=0,L=0;v<M;v+=3){let T=y[v+0],k=y[v+1],B=y[v+2];S[L++]=T,S[L++]=k,S[L++]=k,S[L++]=B,S[L++]=B,S[L++]=T}}else{f=g.version;for(let y=0,v=0;y<M;y+=3){let L=y+0,T=y+1,k=y+2;S[v++]=L,S[v++]=T,S[v++]=T,S[v++]=k,S[v++]=k,S[v++]=L}}E.version=f;let b=r.get(m);b&&e.remove(b),r.set(m,E)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function Tx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rx(i,e,t){let n=new WeakMap,s=new Wt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let E=o.attributes.position.count*_,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*S*4*d),y=new Vr(b,E,S,d);y.type=In,y.needsUpdate=!0;let v=_*4;for(let T=0;T<d;T++){let k=g[T],B=f[T],D=M[T],q=E*S*4*T;for(let I=0;I<k.count;I++){let O=I*v;p===!0&&(s.fromBufferAttribute(k,I),b[q+O+0]=s.x,b[q+O+1]=s.y,b[q+O+2]=s.z,b[q+O+3]=0),m===!0&&(s.fromBufferAttribute(B,I),b[q+O+4]=s.x,b[q+O+5]=s.y,b[q+O+6]=s.z,b[q+O+7]=0),x===!0&&(s.fromBufferAttribute(D,I),b[q+O+8]=s.x,b[q+O+9]=s.y,b[q+O+10]=s.z,b[q+O+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new He(E,S)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Cx={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function Px(i,e,t,n,s,r){let a=new zn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Xt;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));let d=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new P(h,d),p=new fa(-1,1,1,-1,0,1),m=null,x=null,g=!1,f,M=null,_=[],E=!1,S=performance.now();this.setSize=function(b,y){a.setSize(b,y),o!==null&&o.setSize(b,y),c!==null&&c.setSize(b,y);for(let v=0;v<_.length;v++){let L=_[v];L.setSize&&L.setSize(b,y)}},this.setEffects=function(b){_=b,E=_.length>0&&_[0].isRenderPass===!0;let y=a.width,v=a.height;_.length>0&&o===null&&(o=new zn(y,v,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new zn(y,v,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Gi(y,v),r===!0&&(l.format=bi,l.type=_s)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<_.length;T++){let k=_[T];k.setSize&&k.setSize(y,v),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(b,y){if(g||b.toneMapping===vi&&_.length===0)return!1;if(M=y,y!==null){let v=y.width,L=y.height;(a.width!==v||a.height!==L)&&this.setSize(v,L)}return E===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=f,g=!0;let y=performance.now(),v=(y-S)/1e3;S=y;let L=a,T=o;for(let k=0;k<_.length;k++){let B=_[k];B.enabled!==!1&&(B.render(b,T,L,v),B.needsSwap!==!1&&(L=T,T=T===o?c:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},Ct.getTransfer(m)===Ut&&(d.defines.SRGB_TRANSFER="");let k=Cx[x];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(u,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var hf=new wn,uf=new Gi(1,1),df=new Jr(1),ff=new Vr,pf=new Ho,mf=new $r,zd=[],Vd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),Yd=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=Vd[e];t===void 0&&(t=new Int32Array(e),Vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),pn(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Xd.set(n),i.uniformMatrix3fv(this.addr,!1,Xd),pn(t,n)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Wd.set(n),i.uniformMatrix4fv(this.addr,!1,Wd),pn(t,n)}}function Ux(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Jl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(uf):r=hf,t.setTexture2D(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pf,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(df):r=mf,t.setTextureCube(e||r,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Lx;case 35665:return Hx;case 35666:return Dx;case 35674:return Nx;case 35675:return Bx;case 35676:return Fx;case 5124:case 35670:return Ux;case 35667:case 35671:return Ox;case 35668:case 35672:return Gx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return $x}}function Kx(i,e){i.uniform1fv(this.addr,e)}function Qx(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function jx(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function ey(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function ty(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ny(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iy(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sy(i,e){i.uniform1iv(this.addr,e)}function ry(i,e){i.uniform2iv(this.addr,e)}function ay(i,e){i.uniform3iv(this.addr,e)}function oy(i,e){i.uniform4iv(this.addr,e)}function ly(i,e){i.uniform1uiv(this.addr,e)}function cy(i,e){i.uniform2uiv(this.addr,e)}function hy(i,e){i.uniform3uiv(this.addr,e)}function uy(i,e){i.uniform4uiv(this.addr,e)}function dy(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jl(uf):a=hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pf,r[a])}function py(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jl(df):a=mf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function my(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ff,r[a])}function gy(i){switch(i){case 5126:return Kx;case 35664:return Qx;case 35665:return jx;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function qd(i,e){i.seq.push(e),i.map[e.id]=e}function xy(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),a=Ih.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qd(t,l===void 0?new Dh(o,i,e):new Nh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Bh(o),qd(t,d)),t=d}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);xy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yy=37297,Ey=0;function My(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $d=new Mt;function vy(i){Ct._getMatrix($d,Ct.workingColorSpace,i);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+My(i.getShaderSource(e),o)}else return r}function by(i,e){let t=vy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ga]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function Sy(i,e){let t=_y[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new G;function Ty(){Ct.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function Ry(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ay(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wa(i){return i!==""}function Kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(Cy,Py)}function Py(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(Iy,Ly)}function Ly(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Hy={[ma]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Dy(i){return Hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ny={[as]:"ENVMAP_MODE_REFRACTION"};function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[rh]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Dy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(t),d=Uy(t),u=wy(t),p=Ry(r),m=s.createProgram(),x,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),g.length>0&&(g+=`
`)):(x=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),g=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?wt.tonemapping_pars_fragment:"",t.toneMapping!==vi?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,by("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),a=Fh(a),a=Kd(a,t),a=Qd(a,t),o=Fh(o),o=Kd(o,t),o=Qd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=f+x+a,_=f+g+o,E=Zd(s,s.VERTEX_SHADER,M),S=Zd(s,s.FRAGMENT_SHADER,_);s.attachShader(m,E),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(T){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(S)||"",q=k.trim(),I=B.trim(),O=D.trim(),V=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,S);else{let Z=Jd(s,E,"vertex"),Q=Jd(s,S,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+q+`
`+Z+`
`+Q)}else q!==""?ft("WebGLProgram: Program Info Log:",q):(I===""||O==="")&&(U=!1);U&&(T.diagnostics={runnable:V,programLog:q,vertexShader:{log:I,prefix:x},fragmentShader:{log:O,prefix:g}})}s.deleteShader(E),s.deleteShader(S),y=new gr(s,m),v=Ay(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,yy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ey++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=S,this}var Gy=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};function ky(i){return i===os||i===_a||i===Sa}function zy(i,e,t,n,s,r){let a=new Wr,o=new Uh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,L,T,k,B){let D=T.fog,q=k.geometry,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||I,O),U=u[y.type],Z=n.precision;y.precision!==null&&(Z=n.getMaxPrecision(y.precision),Z!==y.precision&&ft("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let Q=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=Q!==void 0?Q.length:0,Me=0;q.morphAttributes.position!==void 0&&(Me=1),q.morphAttributes.normal!==void 0&&(Me=2),q.morphAttributes.color!==void 0&&(Me=3);let we,ne,fe,Ie;if(U){let ee=Si[U];we=ee.vertexShader,ne=ee.fragmentShader}else{we=y.vertexShader,ne=y.fragmentShader;let ee=o.getVertexShaderStage(y),Pe=o.getFragmentShaderStage(y);o.update(y,ee,Pe),fe=ee.id,Ie=Pe.id}let Xe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,nt=k.isBatchedMesh===!0,Je=!!y.map,et=!!y.matcap,Fe=!!V,Y=Fe&&V.isPMREMTexture===!0,J=!!y.aoMap,ue=!!y.lightMap,de=!!y.bumpMap&&y.wireframe===!1,te=!!y.normalMap,me=!!y.displacementMap,W=!!y.emissiveMap,K=!!y.metalnessMap,pe=!!y.roughnessMap,be=y.anisotropy>0,F=y.clearcoat>0,St=y.diffuseRoughness>0,ut=y.dispersion>0,Lt=y.retroreflectivity>0,De=y.iridescence>0,Nt=y.sheen>0,ct=y.transmission>0,mt=be&&!!y.anisotropyMap,H=F&&!!y.clearcoatMap,w=F&&!!y.clearcoatNormalMap,se=F&&!!y.clearcoatRoughnessMap,Ce=St&&!!y.diffuseRoughnessMap,_e=De&&!!y.iridescenceMap,Oe=De&&!!y.iridescenceThicknessMap,Ve=Nt&&!!y.sheenColorMap,xe=Nt&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,ke=!!y.specularColorMap,je=!!y.specularIntensityMap,z=ct&&!!y.transmissionMap,ge=ct&&!!y.thicknessMap,Le=!!y.gradientMap,Ue=!!y.alphaMap,qe=y.alphaTest>0,$e=!!y.alphaHash,dt=!!y.extensions,A=vi;y.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(A=i.toneMapping);let C=Y?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,j={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:we,fragmentShader:ne,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:Ie,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:nt,batchingColor:nt&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Je,matcap:et,envMap:Fe,envMapMode:Fe&&V.mapping,envMapPMREM:Y,envMapMaxLod:Y?C.length-1:null,envMapSize:Y?C[0].width:null,aoMap:J,lightMap:ue,bumpMap:de,normalMap:te,displacementMap:me,emissiveMap:W,normalMapObjectSpace:te&&y.normalMapType===yd,normalMapTangentSpace:te&&y.normalMapType===kl,packedNormalMap:te&&y.normalMapType===kl&&ky(y.normalMap.format),metalnessMap:K,roughnessMap:pe,anisotropy:be,anisotropyMap:mt,clearcoat:F,clearcoatMap:H,clearcoatNormalMap:w,clearcoatRoughnessMap:se,diffuseRoughness:St,diffuseRoughnessMap:Ce,dispersion:ut,retroreflection:Lt,iridescence:De,iridescenceMap:_e,iridescenceThicknessMap:Oe,sheen:Nt,sheenColorMap:Ve,sheenRoughnessMap:xe,specularMap:Ee,specularColorMap:ke,specularIntensityMap:je,transmission:ct,transmissionMap:z,thicknessMap:ge,gradientMap:Le,opaque:y.transparent===!1&&y.blending===fr&&y.alphaToCoverage===!1,alphaMap:Ue,alphaTest:qe,alphaHash:$e,combine:y.combine,mapUv:Je&&p(y.map.channel),aoMapUv:J&&p(y.aoMap.channel),lightMapUv:ue&&p(y.lightMap.channel),bumpMapUv:de&&p(y.bumpMap.channel),normalMapUv:te&&p(y.normalMap.channel),displacementMapUv:me&&p(y.displacementMap.channel),emissiveMapUv:W&&p(y.emissiveMap.channel),metalnessMapUv:K&&p(y.metalnessMap.channel),roughnessMapUv:pe&&p(y.roughnessMap.channel),anisotropyMapUv:mt&&p(y.anisotropyMap.channel),clearcoatMapUv:H&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(y.sheenRoughnessMap.channel),specularMapUv:Ee&&p(y.specularMap.channel),specularColorMapUv:ke&&p(y.specularColorMap.channel),specularIntensityMapUv:je&&p(y.specularIntensityMap.channel),transmissionMapUv:z&&p(y.transmissionMap.channel),thicknessMapUv:ge&&p(y.thicknessMap.channel),alphaMapUv:Ue&&p(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(te||be),vertexNormals:!!q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Je||Ue),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||q.attributes.normal===void 0&&te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Me,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:A,decodeVideoTexture:Je&&y.map.isVideoTexture===!0&&Ct.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:W&&y.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dt,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)v.push(L),v.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(v,y),f(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function f(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let v=u[y.type],L;if(v){let T=Si[v];L=Nd.clone(T.uniforms)}else L=y.uniforms;return L}function _(y,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new Oy(i,v,y,s),l.push(L),h.set(v,L)),L}function E(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:_,releaseProgram:E,releaseShaderCache:S,programs:l,dispose:b}}function Vy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,x,g,f){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:f},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=m,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=g,M.group=f),e++,M}function c(u,p,m,x,g,f,M){M.reversedDepth===!0&&(g=-g);let _=o(u,p,m,x,g,f);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(u,p,m,x,g,f){let M=o(u,p,m,x,g,f);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||Wy),n.length>1&&n.sort(p||tf),s.length>1&&s.sort(p||tf)}function d(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Xy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ze};break;case"SpotLight":t={position:new G,direction:new G,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zy=0;function $y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jy(i){let e=new Yy,t=qy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Pt,a=new Pt;function o(l){let h=0,d=0,u=0,p=0,m=0,x=0,g=0,f=0,M=0,_=0,E=0,S=0,b=0,y=0,v=0,L=0;l.sort($y);for(let k=0,B=l.length;k<B;k++){let D=l[k],q=D.color,I=D.intensity,O=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===os?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=q.r*I,d+=q.g*I,u+=q.b*I;else if(D.isSunLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=V;let he=Z.getViewportCount();for(let Me=0;Me<he;Me++)n.sunShadowMatrix[x+Me]=Z.getMatrix(Me),n.sunShadowCascade[x+Me]=Z._cascadeData[Me];x+=he,m++}n.sun[p]=U,p++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=D.shadow.matrix,S++}n.directional[g]=U,g++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(q).multiplyScalar(I),U.distance=O,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[M]=U;let Z=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,Z.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[M]=Z.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=V,y++}M++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(q).multiplyScalar(I),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=U,_++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=D.shadow.matrix,b++}n.point[f]=U,f++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(I),U.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[E]=U,E++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qe.LTC_FLOAT_1,n.rectAreaLTC2=Qe.LTC_FLOAT_2):(n.rectAreaLTC1=Qe.LTC_HALF_1,n.rectAreaLTC2=Qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==f||T.spotLength!==M||T.rectAreaLength!==_||T.hemiLength!==E||T.numSunShadows!==m||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=f,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,T.sunLength=p,T.directionalLength=g,T.pointLength=f,T.spotLength=M,T.rectAreaLength=_,T.hemiLength=E,T.numSunShadows=m,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=v,n.version=Zy++)}function c(l,h){let d=0,u=0,p=0,m=0,x=0,g=0,f=h.matrixWorldInverse;for(let M=0,_=l.length;M<_;M++){let E=l[M];if(E.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(f),d++}else if(E.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),u++}else if(E.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),m++}else if(E.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),p++}else if(E.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function sf(i){let e=new Jy(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ky(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sf(i),e.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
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
}`,eE=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],tE=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],rf=new Pt,Ta=new G,Lh=new G;function nE(i,e,t){let n=new Qi,s=new He,r=new He,a=new Wt,o=new Wo,c=new Xo,l={},h=t.maxTextureSize,d={[rs]:Pn,[Pn]:rs,[Dt]:Dt},u=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Qy,fragmentShader:jy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new P(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let f=this.type;this.render=function(b,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===$u&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ms),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=f!==this.type;D&&y.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(I=>I.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,I=b.length;q<I;q++){let O=b[q],V=O.shadow;if(V===void 0){ft("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let U=V.getFrameExtents();s.multiply(U),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,V.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===dr){if(O.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zn(s.x,s.y,{format:os,type:ri,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new Gi(s.x,s.y,In),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt}else O.isPointLight?(V.map=new Ra(s.x),V.map.depthTexture=new Jr(s.x,si)):(V.map=new zn(s.x,s.y),V.map.depthTexture=new Gi(s.x,s.y,si)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=pi,this.type===ma?(V.map.depthTexture.compareFunction=Z?vh:Mh,V.map.depthTexture.minFilter=Cn,V.map.depthTexture.magFilter=Cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=jt,V.map.depthTexture.magFilter=jt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();O.isPointLight!==!0&&V.updateMatrices(O,v);let he=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let Me=0;Me<Q;Me++){let we=V.getCamera(Me);if(O.isPointLight){let ne=V.camera,fe=V.matrix,Ie=O.distance||ne.far;Ie!==ne.far&&(ne.far=Ie,ne.updateProjectionMatrix()),Ta.setFromMatrixPosition(O.matrixWorld),ne.position.copy(Ta),Lh.copy(ne.position),Lh.add(eE[Me]),ne.up.copy(tE[Me]),ne.lookAt(Lh),ne.updateMatrixWorld(),fe.makeTranslation(-Ta.x,-Ta.y,-Ta.z),rf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rf,ne.coordinateSystem,ne.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(V.map),i.clear());let ne=V.getViewport(Me);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),B.viewport(a)}n=V.getFrustum(Me),E(y,v,we,O,he,this.type)}V.isPointLightShadow!==!0&&this.type===dr&&M(V,v),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(L,T,k)};function M(b,y){let v=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new zn(s.x,s.y,{format:os,type:ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,v,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,v,p,x,null)}function _(b,y,v,L){let T=null,k=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)T=k;else if(T=v.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=T.uuid,D=y.uuid,q=l[B];q===void 0&&(q={},l[B]=q);let I=q[D];I===void 0&&(I=T.clone(),q[D]=I,y.addEventListener("dispose",S)),T=I}if(T.visible=y.visible,T.wireframe=y.wireframe,L===dr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:d[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=i.properties.get(T);B.light=v}return T}function E(b,y,v,L,T,k){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===dr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let q=e.update(b),I=b.material;if(Array.isArray(I)){let O=q.groups;for(let V=0,U=O.length;V<U;V++){let Z=O[V],Q=I[Z.materialIndex];if(Q&&Q.visible){let he=_(b,Q,L,k);b.onBeforeShadow(i,b,y,v,q,he,Z),i.renderBufferDirect(v,null,q,he,b,Z),b.onAfterShadow(i,b,y,v,q,he,Z)}}}else if(I.visible){let O=_(b,I,L,k);b.onBeforeShadow(i,b,y,v,q,O,null),i.renderBufferDirect(v,null,q,O,b,null),b.onAfterShadow(i,b,y,v,q,O,null)}}let D=b.children;for(let q=0,I=D.length;q<I;q++)E(D[q],y,v,L,T,k)}function S(b){b.target.removeEventListener("dispose",S);for(let v in l){let L=l[v],T=b.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function iE(i,e){function t(){let z=!1,ge=new Wt,Le=null,Ue=new Wt(0,0,0,0);return{setMask:function(qe){Le!==qe&&!z&&(i.colorMask(qe,qe,qe,qe),Le=qe)},setLocked:function(qe){z=qe},setClear:function(qe,$e,dt,A,C){C===!0&&(qe*=A,$e*=A,dt*=A),ge.set(qe,$e,dt,A),Ue.equals(ge)===!1&&(i.clearColor(qe,$e,dt,A),Ue.copy(ge))},reset:function(){z=!1,Le=null,Ue.set(-1,0,0,0)}}}function n(){let z=!1,ge=!1,Le=null,Ue=null,qe=null;return{setReversed:function($e){if(ge!==$e){let dt=e.get("EXT_clip_control");$e?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),ge=$e;let A=qe;qe=null,this.setClear(A)}},getReversed:function(){return ge},setTest:function($e){$e?Ae(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function($e){Le!==$e&&!z&&(i.depthMask($e),Le=$e)},setFunc:function($e){if(ge&&($e=Cd[$e]),Ue!==$e){switch($e){case vo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=$e}},setLocked:function($e){z=$e},setClear:function($e){qe!==$e&&(qe=$e,ge&&($e=1-$e),i.clearDepth($e))},reset:function(){z=!1,Le=null,Ue=null,qe=null,ge=!1}}}function s(){let z=!1,ge=null,Le=null,Ue=null,qe=null,$e=null,dt=null,A=null,C=null;return{setTest:function(j){z||(j?Ae(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(j){ge!==j&&!z&&(i.stencilMask(j),ge=j)},setFunc:function(j,ee,Pe){(Le!==j||Ue!==ee||qe!==Pe)&&(i.stencilFunc(j,ee,Pe),Le=j,Ue=ee,qe=Pe)},setOp:function(j,ee,Pe){($e!==j||dt!==ee||A!==Pe)&&(i.stencilOp(j,ee,Pe),$e=j,dt=ee,A=Pe)},setLocked:function(j){z=j},setClear:function(j){C!==j&&(i.clearStencil(j),C=j)},reset:function(){z=!1,ge=null,Le=null,Ue=null,qe=null,$e=null,dt=null,A=null,C=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],x=null,g=!1,f=null,M=null,_=null,E=null,S=null,b=null,y=null,v=new ze(0,0,0),L=0,T=!1,k=null,B=null,D=null,q=null,I=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=U>=1):Z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=U>=2);let Q=null,he={},Me=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),ne=new Wt().fromArray(Me),fe=new Wt().fromArray(we);function Ie(z,ge,Le,Ue){let qe=new Uint8Array(4),$e=i.createTexture();i.bindTexture(z,$e),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<Le;dt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(ge+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return $e}let Xe={};Xe[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(Xs),te(!1),me(eh),Ae(i.CULL_FACE),ue(Ms);function Ae(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Be(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function nt(z,ge){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ge&&u[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),u[i.DRAW_FRAMEBUFFER]=ge,u[i.READ_FRAMEBUFFER]=ge,!0):u[z]===ge?!1:(i.bindFramebuffer(z,ge),u[z]=ge,!0)}function Je(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function et(z,ge){let Le=m,Ue=!1;if(z){Le=p.get(ge),Le===void 0&&(Le=[],p.set(ge,Le));let qe=z.textures;if(Le.length!==qe.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let $e=0,dt=qe.length;$e<dt;$e++)Le[$e]=i.COLOR_ATTACHMENT0+$e;Le.length=qe.length,Ue=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Le)}function Fe(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let Y={[vs]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};Y[ju]=i.MIN,Y[ed]=i.MAX;let J={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(z,ge,Le,Ue,qe,$e,dt,A,C,j){if(z===Ms){g===!0&&(Be(i.BLEND),g=!1);return}if(g===!1&&(Ae(i.BLEND),g=!0),z!==Ju){if(z!==f||j!==T){if((M!==vs||S!==vs)&&(i.blendEquation(i.FUNC_ADD),M=vs,S=vs),j)switch(z){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case It:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",z);break}else switch(z){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case It:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",z);break}_=null,E=null,b=null,y=null,v.set(0,0,0),L=0,f=z,T=j}return}qe=qe||ge,$e=$e||Le,dt=dt||Ue,(ge!==M||qe!==S)&&(i.blendEquationSeparate(Y[ge],Y[qe]),M=ge,S=qe),(Le!==_||Ue!==E||$e!==b||dt!==y)&&(i.blendFuncSeparate(J[Le],J[Ue],J[$e],J[dt]),_=Le,E=Ue,b=$e,y=dt),(A.equals(v)===!1||C!==L)&&(i.blendColor(A.r,A.g,A.b,C),v.copy(A),L=C),f=z,T=!1}function de(z,ge){z.side===Dt?Be(i.CULL_FACE):Ae(i.CULL_FACE);let Le=z.side===Pn;ge&&(Le=!Le),te(Le),z.blending===fr&&z.transparent===!1?ue(Ms):ue(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ue=z.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),K(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(z){k!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),k=z)}function me(z){z!==qu?(Ae(i.CULL_FACE),z!==B&&(z===eh?i.cullFace(i.BACK):z===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),B=z}function W(z){z!==D&&(V&&i.lineWidth(z),D=z)}function K(z,ge,Le){z?(Ae(i.POLYGON_OFFSET_FILL),(q!==ge||I!==Le)&&(q=ge,I=Le,a.getReversed()&&(ge=-ge,Le=-Le),i.polygonOffset(ge,Le))):Be(i.POLYGON_OFFSET_FILL)}function pe(z){z?Ae(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function be(z){z===void 0&&(z=i.TEXTURE0+O-1),Q!==z&&(i.activeTexture(z),Q=z)}function F(z,ge,Le){Le===void 0&&(Q===null?Le=i.TEXTURE0+O-1:Le=Q);let Ue=he[Le];Ue===void 0&&(Ue={type:void 0,texture:void 0},he[Le]=Ue),(Ue.type!==z||Ue.texture!==ge)&&(Q!==Le&&(i.activeTexture(Le),Q=Le),i.bindTexture(z,ge||Xe[z]),Ue.type=z,Ue.texture=ge)}function St(){let z=he[Q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(z){pt("WebGLState:",z)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(z){pt("WebGLState:",z)}}function De(){try{i.texSubImage2D(...arguments)}catch(z){pt("WebGLState:",z)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(z){pt("WebGLState:",z)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(z){pt("WebGLState:",z)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){pt("WebGLState:",z)}}function H(){try{i.texStorage2D(...arguments)}catch(z){pt("WebGLState:",z)}}function w(){try{i.texStorage3D(...arguments)}catch(z){pt("WebGLState:",z)}}function se(){try{i.texImage2D(...arguments)}catch(z){pt("WebGLState:",z)}}function Ce(){try{i.texImage3D(...arguments)}catch(z){pt("WebGLState:",z)}}function _e(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function Oe(z,ge){d[z]!==ge&&(i.pixelStorei(z,ge),d[z]=ge)}function Ve(z){ne.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ne.copy(z))}function xe(z){fe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function Ee(z,ge){let Le=l.get(ge);Le===void 0&&(Le=new WeakMap,l.set(ge,Le));let Ue=Le.get(z);Ue===void 0&&(Ue=i.getUniformBlockIndex(ge,z.name),i.uniformBlockBinding(ge,Ue,Ue),Le.set(z,Ue))}function ke(z,ge,Le){let qe=l.get(ge).get(z);c[qe]!==Le&&(i.bindBufferBase(i.UNIFORM_BUFFER,qe,Le),c[qe]=Le)}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,he={},u={},c={},p=new WeakMap,m=[],x=null,g=!1,f=null,M=null,_=null,E=null,S=null,b=null,y=null,v=new ze(0,0,0),L=0,T=!1,k=null,B=null,D=null,q=null,I=null,ne.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Be,bindFramebuffer:nt,getBoundFramebuffer:Je,drawBuffers:et,useProgram:Fe,setBlending:ue,setMaterial:de,setFlipSided:te,setCullFace:me,setLineWidth:W,setPolygonOffset:K,setScissorTest:pe,activeTexture:be,bindTexture:F,unbindTexture:St,compressedTexImage2D:ut,compressedTexImage3D:Lt,texImage2D:se,texImage3D:Ce,pixelStorei:Oe,getParameter:_e,updateUBOMapping:Ee,uniformBlockBinding:ke,texStorage2D:H,texStorage3D:w,texSubImage2D:De,texSubImage3D:Nt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:Ve,viewport:xe,reset:je}}function sE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(H=>m.delete(H)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(H,w){return g?new OffscreenCanvas(H,w):qs("canvas")}function M(H,w,se){let Ce=1,_e=mt(H);if((_e.width>se||_e.height>se)&&(Ce=se/Math.max(_e.width,_e.height)),Ce<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Oe=Math.floor(Ce*_e.width),Ve=Math.floor(Ce*_e.height);u===void 0&&(u=f(Oe,Ve));let xe=w?f(Oe,Ve):u;return xe.width=Oe,xe.height=Ve,xe.getContext("2d").drawImage(H,0,0,Oe,Ve),ft("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Oe+"x"+Ve+")."),xe}else return"data"in H&&ft("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),H;return H}function _(H){return H.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function E(H){i.generateMipmap(H)}function S(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(H,w,se,Ce,_e,Oe=!1){if(H!==null){if(i[H]!==void 0)return i[H];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Ve;Ce&&(Ve=e.get("EXT_texture_norm16"),Ve||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=w;if(w===i.RED&&(se===i.FLOAT&&(xe=i.R32F),se===i.HALF_FLOAT&&(xe=i.R16F),se===i.UNSIGNED_BYTE&&(xe=i.R8),se===i.UNSIGNED_SHORT&&Ve&&(xe=Ve.R16_EXT),se===i.SHORT&&Ve&&(xe=Ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.R8UI),se===i.UNSIGNED_SHORT&&(xe=i.R16UI),se===i.UNSIGNED_INT&&(xe=i.R32UI),se===i.BYTE&&(xe=i.R8I),se===i.SHORT&&(xe=i.R16I),se===i.INT&&(xe=i.R32I)),w===i.RG&&(se===i.FLOAT&&(xe=i.RG32F),se===i.HALF_FLOAT&&(xe=i.RG16F),se===i.UNSIGNED_BYTE&&(xe=i.RG8),se===i.UNSIGNED_SHORT&&Ve&&(xe=Ve.RG16_EXT),se===i.SHORT&&Ve&&(xe=Ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.RG8UI),se===i.UNSIGNED_SHORT&&(xe=i.RG16UI),se===i.UNSIGNED_INT&&(xe=i.RG32UI),se===i.BYTE&&(xe=i.RG8I),se===i.SHORT&&(xe=i.RG16I),se===i.INT&&(xe=i.RG32I)),w===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),se===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),se===i.UNSIGNED_INT&&(xe=i.RGB32UI),se===i.BYTE&&(xe=i.RGB8I),se===i.SHORT&&(xe=i.RGB16I),se===i.INT&&(xe=i.RGB32I)),w===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),se===i.UNSIGNED_INT&&(xe=i.RGBA32UI),se===i.BYTE&&(xe=i.RGBA8I),se===i.SHORT&&(xe=i.RGBA16I),se===i.INT&&(xe=i.RGBA32I)),w===i.RGB&&(se===i.UNSIGNED_SHORT&&Ve&&(xe=Ve.RGB16_EXT),se===i.SHORT&&Ve&&(xe=Ve.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),w===i.RGBA){let Ee=Oe?zr:Ct.getTransfer(_e);se===i.FLOAT&&(xe=i.RGBA32F),se===i.HALF_FLOAT&&(xe=i.RGBA16F),se===i.UNSIGNED_BYTE&&(xe=Ee===Ut?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&Ve&&(xe=Ve.RGBA16_EXT),se===i.SHORT&&Ve&&(xe=Ve.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function y(H,w){let se;return H?w===null||w===si||w===_s?se=i.DEPTH24_STENCIL8:w===In?se=i.DEPTH32F_STENCIL8:w===pr&&(se=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===si||w===_s?se=i.DEPTH_COMPONENT24:w===In?se=i.DEPTH_COMPONENT32F:w===pr&&(se=i.DEPTH_COMPONENT16),se}function v(H,w){return _(H)===!0||H.isFramebufferTexture&&H.minFilter!==jt&&H.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?w.mipmaps.length:1}function L(H){let w=new WeakRef(H);n.get(H).__ref=w,m.add(w),x.register(H,w,w)}function T(H){let w=n.get(H).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function k(H){D(H.target)}function B(H){q(H.target)}function D(H){H.removeEventListener("dispose",k),T(H),O(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&d.delete(H)}function q(H){H.removeEventListener("dispose",B),T(H),U(H)}function I(){for(let H of m){let w=H.deref();w!==void 0&&(w.isRenderTarget===!0?q(w):D(w))}m.clear(),d.clear()}function O(H){let w=n.get(H);if(w.__webglInit===void 0)return;let se=H.source,Ce=p.get(se);if(Ce){let _e=Ce[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&V(H),Object.keys(Ce).length===0&&p.delete(se)}n.remove(H)}function V(H){let w=n.get(H);i.deleteTexture(w.__webglTexture);let se=H.source,Ce=p.get(se);delete Ce[w.__cacheKey],a.memory.textures--}function U(H){let w=n.get(H);w.__depthDisposeCallback&&w.__depthDisposeCallback();let se=H.depthTexture;if(se&&se.renderTarget===H&&D(se),H.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(w.__webglFramebuffer[_e]))for(let Oe=0;Oe<w.__webglFramebuffer[_e].length;Oe++)i.deleteFramebuffer(w.__webglFramebuffer[_e][Oe]);else i.deleteFramebuffer(w.__webglFramebuffer[_e]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[_e])}else{if(Array.isArray(w.__webglFramebuffer))for(let _e=0;_e<w.__webglFramebuffer.length;_e++)i.deleteFramebuffer(w.__webglFramebuffer[_e]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _e=0;_e<w.__webglColorRenderbuffer.length;_e++)w.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[_e]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Ce=H.textures;for(let _e=0,Oe=Ce.length;_e<Oe;_e++){let Ve=n.get(Ce[_e]);Ve.__webglTexture&&(i.deleteTexture(Ve.__webglTexture),a.memory.textures--),n.remove(Ce[_e])}n.remove(H)}let Z=0;function Q(){Z=0}function he(){return Z}function Me(H){Z=H}function we(){let H=Z;return H>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,H}function ne(H){let w=[];return w.push(H.wrapS),w.push(H.wrapT),w.push(H.wrapR||0),w.push(H.magFilter),w.push(H.minFilter),w.push(H.anisotropy),w.push(H.internalFormat),w.push(H.format),w.push(H.type),w.push(H.generateMipmaps),w.push(H.mipmapsAutoUpdate),w.push(H.premultiplyAlpha),w.push(H.flipY),w.push(H.unpackAlignment),w.push(H.colorSpace),w.join()}function fe(H,w){let se=n.get(H);if(H.isVideoTexture&&Nt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&se.__version!==H.version){let Ce=H.image;if(Ce===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(se,H,w);return}}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+w)}function Ie(H,w){let se=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){ue(se,H,w);return}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+w)}function Xe(H,w){let se=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){ue(se,H,w);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+w)}function Ae(H,w){let se=n.get(H);if(H.version>0&&se.__version!==H.version){de(se,H,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+w)}let Be={[kn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},nt={[jt]:i.NEAREST,[il]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[gd]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},Je={[Md]:i.NEVER,[bh]:i.ALWAYS,[vd]:i.LESS,[Mh]:i.LEQUAL,[bd]:i.EQUAL,[vh]:i.GEQUAL,[_d]:i.GREATER,[Sd]:i.NOTEQUAL};function et(H,w){let se=w.magFilter,Ce=w.minFilter;if(w.type===In&&w.format!==pi&&w.format!==bi&&e.has("OES_texture_float_linear")===!1&&((se!==jt||Ce!==jt&&Ce!==il)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=jt,Ce=Ce!==jt&&Ce!==Cn&&w.mipmaps.length>0?il:jt),i.texParameteri(H,i.TEXTURE_WRAP_S,Be[w.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,Be[w.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,Be[w.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,nt[se]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,nt[Ce]),w.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,Je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jt||w.minFilter!==fh&&w.minFilter!==bs||w.type===In&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Fe(H,w){let se=!1;H.__webglInit===void 0&&(H.__webglInit=!0,w.addEventListener("dispose",k),L(w));let Ce=w.source,_e=p.get(Ce);_e===void 0&&(_e={},p.set(Ce,_e));let Oe=ne(w);if(Oe!==H.__cacheKey){_e[Oe]===void 0&&(_e[Oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,se=!0),_e[Oe].usedTimes++;let Ve=_e[H.__cacheKey];Ve!==void 0&&(_e[H.__cacheKey].usedTimes--,Ve.usedTimes===0&&V(w)),H.__cacheKey=Oe,H.__webglTexture=_e[Oe].texture}return se}function Y(H,w,se){return Math.floor(Math.floor(H/se)/w)}function J(H,w,se,Ce){let Oe=H.updateRanges;if(Oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,se,Ce,w.data);else{Oe.sort((je,z)=>je.start-z.start);let Ve=0;for(let je=1;je<Oe.length;je++){let z=Oe[Ve],ge=Oe[je],Le=z.start+z.count,Ue=Y(ge.start,w.width,4),qe=Y(z.start,w.width,4);ge.start<=Le+1&&Ue===qe&&Y(ge.start+ge.count-1,w.width,4)===Ue?z.count=Math.max(z.count,ge.start+ge.count-z.start):(++Ve,Oe[Ve]=ge)}Oe.length=Ve+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),Ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let je=0,z=Oe.length;je<z;je++){let ge=Oe[je],Le=Math.floor(ge.start/4),Ue=Math.ceil(ge.count/4),qe=Le%w.width,$e=Math.floor(Le/w.width),dt=Ue,A=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,qe,$e,dt,A,se,Ce,w.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function ue(H,w,se){let Ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Ce=i.TEXTURE_3D);let _e=Fe(H,w),Oe=w.source;t.bindTexture(Ce,H.__webglTexture,i.TEXTURE0+se);let Ve=n.get(Oe);if(Oe.version!==Ve.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let A=Ct.getPrimaries(Ct.workingColorSpace),C=w.colorSpace===Vi?null:Ct.getPrimaries(w.colorSpace),j=w.colorSpace===Vi||A===C?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Ee=M(w.image,!1,s.maxTextureSize);Ee=ct(w,Ee);let ke=r.convert(w.format,w.colorSpace),je=r.convert(w.type),z=b(w.internalFormat,ke,je,w.normalized,w.colorSpace,w.isVideoTexture);et(Ce,w);let ge,Le=w.mipmaps,Ue=w.isVideoTexture!==!0,qe=Ve.__version===void 0||_e===!0,$e=Oe.dataReady,dt=v(w,Ee);if(w.isDepthTexture)z=y(w.format===bi,w.type),qe&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,z,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,z,Ee.width,Ee.height,0,ke,je,null));else if(w.isDataTexture)if(Le.length>0){Ue&&qe&&t.texStorage2D(i.TEXTURE_2D,dt,z,Le[0].width,Le[0].height);for(let A=0,C=Le.length;A<C;A++)ge=Le[A],Ue?$e&&t.texSubImage2D(i.TEXTURE_2D,A,0,0,ge.width,ge.height,ke,je,ge.data):t.texImage2D(i.TEXTURE_2D,A,z,ge.width,ge.height,0,ke,je,ge.data);w.generateMipmaps=!1}else Ue?(qe&&t.texStorage2D(i.TEXTURE_2D,dt,z,Ee.width,Ee.height),$e&&J(w,Ee,ke,je)):t.texImage2D(i.TEXTURE_2D,0,z,Ee.width,Ee.height,0,ke,je,Ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ue&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,z,Le[0].width,Le[0].height,Ee.depth);for(let A=0,C=Le.length;A<C;A++)if(ge=Le[A],w.format!==ai)if(ke!==null)if(Ue){if($e)if(w.layerUpdates.size>0){let j=Ph(ge.width,ge.height,w.format,w.type);for(let ee of w.layerUpdates){let Pe=ge.data.subarray(ee*j/ge.data.BYTES_PER_ELEMENT,(ee+1)*j/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,ee,ge.width,ge.height,1,ke,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,ge.width,ge.height,Ee.depth,ke,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,A,z,ge.width,ge.height,Ee.depth,0,ge.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,ge.width,ge.height,Ee.depth,ke,je,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,A,z,ge.width,ge.height,Ee.depth,0,ke,je,ge.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ue&&qe&&t.texStorage2D(i.TEXTURE_2D,dt,z,Le[0].width,Le[0].height);for(let A=0,C=Le.length;A<C;A++)ge=Le[A],w.format!==ai?ke!==null?Ue?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,A,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,A,z,ge.width,ge.height,0,ge.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?$e&&t.texSubImage2D(i.TEXTURE_2D,A,0,0,ge.width,ge.height,ke,je,ge.data):t.texImage2D(i.TEXTURE_2D,A,z,ge.width,ge.height,0,ke,je,ge.data)}else if(w.isDataArrayTexture)if(Ue){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,z,Ee.width,Ee.height,Ee.depth),$e)if(w.layerUpdates.size>0){let A=Ph(Ee.width,Ee.height,w.format,w.type);for(let C of w.layerUpdates){let j=Ee.data.subarray(C*A/Ee.data.BYTES_PER_ELEMENT,(C+1)*A/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,C,Ee.width,Ee.height,1,ke,je,j)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,ke,je,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,Ee.width,Ee.height,Ee.depth,0,ke,je,Ee.data);else if(w.isData3DTexture)Ue?(qe&&t.texStorage3D(i.TEXTURE_3D,dt,z,Ee.width,Ee.height,Ee.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,ke,je,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,z,Ee.width,Ee.height,Ee.depth,0,ke,je,Ee.data);else if(w.isFramebufferTexture){if(qe)if(Ue)t.texStorage2D(i.TEXTURE_2D,dt,z,Ee.width,Ee.height);else{let A=Ee.width,C=Ee.height;for(let j=0;j<dt;j++)t.texImage2D(i.TEXTURE_2D,j,z,A,C,0,ke,je,null),A>>=1,C>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let A=i.canvas;if(A.getAttribute("content")!=="drawable"&&A.setAttribute("content","drawable"),Ee.hasAttribute("drawable")||Ee.setAttribute("drawable",""),Ee.parentNode!==A){A.appendChild(Ee),d.add(w),A.onpaint=Pe=>{let ve=Pe.changedElements;for(let it of d)ve.includes(it.image)&&(it.needsUpdate=!0)},A.requestPaint();return}let C;try{C=A.getElementImageDefaultSize(Ee)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;A.requestPaint();return}let j=Math.ceil(C.width),ee=Math.ceil(C.height);if(j===0||ee===0)return;(qe||H.__width!==j||H.__height!==ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,j,ee,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=j,H.__height=ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ee,{width:j,height:ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ue&&qe){let A=mt(Le[0]);t.texStorage2D(i.TEXTURE_2D,dt,z,A.width,A.height)}for(let A=0,C=Le.length;A<C;A++)ge=Le[A],Ue?$e&&t.texSubImage2D(i.TEXTURE_2D,A,0,0,ke,je,ge):t.texImage2D(i.TEXTURE_2D,A,z,ke,je,ge);w.generateMipmaps=!1}else if(Ue){if(qe){let A=mt(Ee);t.texStorage2D(i.TEXTURE_2D,dt,z,A.width,A.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,je,Ee)}else t.texImage2D(i.TEXTURE_2D,0,z,ke,je,Ee);_(w)&&w.mipmapsAutoUpdate===!0&&E(Ce),Ve.__version=Oe.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function de(H,w,se){if(w.image.length!==6)return;let Ce=Fe(H,w),_e=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+se);let Oe=n.get(_e);if(_e.version!==Oe.__version||Ce===!0){t.activeTexture(i.TEXTURE0+se);let Ve=Ct.getPrimaries(Ct.workingColorSpace),xe=w.colorSpace===Vi?null:Ct.getPrimaries(w.colorSpace),Ee=w.colorSpace===Vi||Ve===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ke=w.isCompressedTexture||w.image[0].isCompressedTexture,je=w.image[0]&&w.image[0].isDataTexture,z=[];for(let ee=0;ee<6;ee++)!ke&&!je?z[ee]=M(w.image[ee],!0,s.maxCubemapSize):z[ee]=je?w.image[ee].image:w.image[ee],z[ee]=ct(w,z[ee]);let ge=z[0],Le=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),qe=b(w.internalFormat,Le,Ue,w.normalized,w.colorSpace),$e=w.isVideoTexture!==!0,dt=Oe.__version===void 0||Ce===!0,A=_e.dataReady,C=v(w,ge);et(i.TEXTURE_CUBE_MAP,w);let j;if(w.isDepthTexture){if(qe=y(w.format===bi,w.type),dt)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,qe,ge.width,ge.height);else for(let ee=0;ee<6;ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,ge.width,ge.height,0,Le,Ue,null)}else if(ke){$e&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,C,qe,ge.width,ge.height);for(let ee=0;ee<6;ee++){j=z[ee].mipmaps;for(let Pe=0;Pe<j.length;Pe++){let ve=j[Pe];w.format!==ai?Le!==null?$e?A&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,ve.width,ve.height,Le,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,qe,ve.width,ve.height,0,ve.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,0,0,ve.width,ve.height,Le,Ue,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe,qe,ve.width,ve.height,0,Le,Ue,ve.data)}}}else{if(j=w.mipmaps,$e&&dt){j.length>0&&C++;let ee=mt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,C,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(je){$e?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,z[ee].width,z[ee].height,Le,Ue,z[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,z[ee].width,z[ee].height,0,Le,Ue,z[ee].data);for(let Pe=0;Pe<j.length;Pe++){let it=j[Pe].image[ee].image;$e?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,it.width,it.height,Le,Ue,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,qe,it.width,it.height,0,Le,Ue,it.data)}}else{$e?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Le,Ue,z[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,Le,Ue,z[ee]);for(let Pe=0;Pe<j.length;Pe++){let ve=j[Pe];$e?A&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,0,0,Le,Ue,ve.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe+1,qe,Le,Ue,ve.image[ee])}}}_(w)&&w.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Oe.__version=_e.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function te(H,w,se,Ce,_e,Oe){let Ve=r.convert(se.format,se.colorSpace),xe=r.convert(se.type),Ee=b(se.internalFormat,Ve,xe,se.normalized,se.colorSpace),ke=n.get(w),je=n.get(se);if(je.__renderTarget=w,!ke.__hasExternalTextures){let z=Math.max(1,w.width>>Oe),ge=Math.max(1,w.height>>Oe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Oe,Ee,z,ge,w.depth,0,Ve,xe,null):t.texImage2D(_e,Oe,Ee,z,ge,0,Ve,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),De(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,_e,je.__webglTexture,0,Lt(w)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ce,_e,je.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(H,w,se){if(i.bindRenderbuffer(i.RENDERBUFFER,H),w.depthBuffer){let Ce=w.depthTexture,_e=Ce&&Ce.isDepthTexture?Ce.type:null,Oe=y(w.stencilBuffer,_e),Ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;De(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(w),Oe,w.width,w.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(w),Oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,H)}else{let Ce=w.textures;for(let _e=0;_e<Ce.length;_e++){let Oe=Ce[_e],Ve=r.convert(Oe.format,Oe.colorSpace),xe=r.convert(Oe.type),Ee=b(Oe.internalFormat,Ve,xe,Oe.normalized,Oe.colorSpace);De(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(w),Ee,w.width,w.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(w),Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(H,w,se){let Ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(w.depthTexture);_e.__renderTarget=w;let Oe=Ce?w.depthTexture.image[0]:w.depthTexture.image;(!_e.__webglTexture||Oe.width!==w.width||Oe.height!==w.height)&&(Oe.width=w.width,Oe.height=w.height,w.depthTexture.needsUpdate=!0),Ce?Ae(w.depthTexture,0):fe(w.depthTexture,0);let Ve=_e.__webglTexture,xe=Lt(w),Ee=Ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,ke=w.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===pi)De(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,Ee,Ve,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,ke,Ee,Ve,0);else if(w.depthTexture.format===bi)De(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,Ee,Ve,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,ke,Ee,Ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function K(H){let w=n.get(H),se=H.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==H.depthTexture){let Ce=H.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Ce){let _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Ce.removeEventListener("dispose",_e)};Ce.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=Ce}if(H.depthTexture&&!w.__autoAllocateDepthBuffer)if(se)for(let Ce=0;Ce<6;Ce++)W(w.__webglFramebuffer[Ce],H,Ce);else H.texture.mipmaps.length>0?W(w.__webglFramebuffer[0],H,0):W(w.__webglFramebuffer,H,0);else if(se){w.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Ce]),w.__webglDepthbuffer[Ce]===void 0)w.__webglDepthbuffer[Ce]=i.createRenderbuffer(),me(w.__webglDepthbuffer[Ce],H,!1);else{let _e=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=w.__webglDepthbuffer[Ce];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Oe)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),me(w.__webglDepthbuffer,H,!1);else{let _e=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(H,w,se){let Ce=n.get(H);w!==void 0&&te(Ce.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&K(H)}function be(H){let w=H.texture,se=n.get(H),Ce=n.get(w);H.addEventListener("dispose",B),L(H);let _e=H.textures,Oe=H.isWebGLCubeRenderTarget===!0,Ve=_e.length>1;if(Ve||(Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture()),Ce.__version=w.version,a.memory.textures++),Oe){se.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(w.mipmaps.length>0){se.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)se.__webglFramebuffer[xe][Ee]=i.createFramebuffer()}else se.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(w.mipmaps.length>0){se.__webglFramebuffer=[];for(let xe=0;xe<w.mipmaps.length;xe++)se.__webglFramebuffer[xe]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let xe=0,Ee=_e.length;xe<Ee;xe++){let ke=n.get(_e[xe]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&De(H)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let xe=0;xe<_e.length;xe++){let Ee=_e[xe];se.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);let ke=r.convert(Ee.format,Ee.colorSpace),je=r.convert(Ee.type),z=b(Ee.internalFormat,ke,je,Ee.normalized,Ee.colorSpace,H.isXRRenderTarget===!0),ge=Lt(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,z,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,se.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),me(se.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Ce.__webglTexture),et(i.TEXTURE_CUBE_MAP,w);for(let xe=0;xe<6;xe++)if(w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)te(se.__webglFramebuffer[xe][Ee],H,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else te(se.__webglFramebuffer[xe],H,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);_(w)?E(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ve){for(let xe=0,Ee=_e.length;xe<Ee;xe++){let ke=_e[xe],je=n.get(ke),z=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(z=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,je.__webglTexture),et(z,ke),te(se.__webglFramebuffer,H,ke,i.COLOR_ATTACHMENT0+xe,z,0),_(ke)&&E(z)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(xe=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ce.__webglTexture),et(xe,w),w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)te(se.__webglFramebuffer[Ee],H,w,i.COLOR_ATTACHMENT0,xe,Ee);else te(se.__webglFramebuffer,H,w,i.COLOR_ATTACHMENT0,xe,0);_(w)?E(xe):w.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&K(H)}function F(H){let w=H.textures;for(let se=0,Ce=w.length;se<Ce;se++){let _e=w[se];if(_(_e)&&_e.mipmapsAutoUpdate===!0){let Oe=S(H),Ve=n.get(_e).__webglTexture;t.bindTexture(Oe,Ve),E(Oe),t.unbindTexture()}}}let St=[];function ut(H){if(H.samples>0){if(De(H)===!1){let w=H.textures,se=H.width,Ce=H.height,_e=i.COLOR_BUFFER_BIT,Oe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(H),xe=w.length>1;if(xe)for(let ke=0;ke<w.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ke=0;ke<w.length;ke++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[ke]);let je=n.get(w[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,se,Ce,0,0,se,Ce,_e,i.NEAREST),c===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+ke),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&St.push(Oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let ke=0;ke<w.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[ke]);let je=n.get(w[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let w=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Lt(H){return Math.min(s.maxSamples,H.samples)}function De(H){let w=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(H){let w=a.render.frame;h.get(H)!==w&&(h.set(H,w),H.update())}function ct(H,w){let se=H.colorSpace,Ce=H.format,_e=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||se!==kr&&se!==Vi&&(Ct.getTransfer(se)===Ut?(Ce!==ai||_e!==Bn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",se)),w}function mt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=we,this.resetTextureUnits=Q,this.getTextureUnits=he,this.setTextureUnits=Me,this.setTexture2D=fe,this.setTexture2DArray=Ie,this.setTexture3D=Xe,this.setTextureCube=Ae,this.rebindTextures=pe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=te,this.useMultisampledRTT=De,this.dispose=I}function rE(i,e){function t(n,s=Vi){let r,a=Ct.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===ai)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===os)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Ea||n===Ma||n===va||n===ba)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl||n===yl||n===El||n===_a||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===bl||n===_l||n===Sl||n===Tl||n===wl||n===Rl||n===Al||n===Cl||n===Pl||n===Il||n===Ll||n===Hl||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Bl||n===Fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Ol||n===Sa||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oE=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:aE,fragmentShader:oE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Gh,f={},M=t.getContextAttributes(),_=null,E=null,S=[],b=[],y=new He,v=null,L=null,T=new Tn;T.viewport=new Wt;let k=new Tn;k.viewport=new Wt;let B=[T,k],D=new nl,q=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let fe=S[ne];return fe===void 0&&(fe=new Js,S[ne]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ne){let fe=S[ne];return fe===void 0&&(fe=new Js,S[ne]=fe),fe.getGripSpace()},this.getHand=function(ne){let fe=S[ne];return fe===void 0&&(fe=new Js,S[ne]=fe),fe.getHandSpace()};function O(ne){let fe=b.indexOf(ne.inputSource);if(fe===-1)return;let Ie=S[fe];Ie!==void 0&&(Ie.update(ne.inputSource,ne.frame,l||a),Ie.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",U);for(let ne=0;ne<S.length;ne++){let fe=b[ne];fe!==null&&(b[ne]=null,S[ne].disconnect(fe))}q=null,I=null,g.reset();for(let ne in f)delete f[ne];if(e.setRenderTarget(_),p=null,u=null,d=null,s=null,E=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),L!==null){let ne=L.camera;ne.fov=L.fov,ne.zoom=L.zoom,ne.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Xe=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=M.stencil?bi:pi,Xe=M.stencil?_s:si);let Be={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new zn(u.textureWidth,u.textureHeight,{format:ai,type:Bn,depthTexture:new Gi(u.textureWidth,u.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new zn(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(ne){for(let fe=0;fe<ne.removed.length;fe++){let Ie=ne.removed[fe],Xe=b.indexOf(Ie);Xe>=0&&(b[Xe]=null,S[Xe].disconnect(Ie))}for(let fe=0;fe<ne.added.length;fe++){let Ie=ne.added[fe],Xe=b.indexOf(Ie);if(Xe===-1){for(let Be=0;Be<S.length;Be++)if(Be>=b.length){b.push(Ie),Xe=Be;break}else if(b[Be]===null){b[Be]=Ie,Xe=Be;break}if(Xe===-1)break}let Ae=S[Xe];Ae&&Ae.connect(Ie)}}function Z(ne,fe){fe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(fe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let fe=ne.near,Ie=ne.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),D.near=k.near=T.near=fe,D.far=k.far=T.far=Ie,(q!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),q=D.near,I=D.far),D.layers.mask=ne.layers.mask|6,T.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;let Xe=ne.parent,Ae=D.cameras;Z(D,Xe);for(let Be=0;Be<Ae.length;Be++)Z(Ae[Be],Xe);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&ne.isPerspectiveCamera&&(L={camera:ne,fov:ne.fov,zoom:ne.zoom}),Q(ne,D,Xe)};function Q(ne,fe,Ie){Ie===null?ne.matrix.copy(fe.matrixWorld):(ne.matrix.copy(Ie.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(fe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(fe.projectionMatrix),ne.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Po*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(ne){return f[ne]};let he=null;function Me(ne,fe){if(h=fe.getViewerPose(l||a),m=fe,h!==null){let Ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let Xe=!1;Ie.length!==D.cameras.length&&(D.cameras.length=0,Xe=!0);for(let Je=0;Je<Ie.length;Je++){let et=Ie[Je],Fe=null;if(p!==null)Fe=p.getViewport(et);else{let J=d.getViewSubImage(u,et);Fe=J.viewport,Je===0&&(e.setRenderTargetTextures(E,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(E))}let Y=B[Je];Y===void 0&&(Y=new Tn,Y.layers.enable(Je),Y.viewport=new Wt,B[Je]=Y),Y.matrix.fromArray(et.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(et.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Je===0&&(D.matrix.copy(Y.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Xe===!0&&D.cameras.push(Y)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Je=d.getDepthInformation(Ie[0]);Je&&Je.isValid&&Je.texture&&g.init(Je,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Je=0;Je<Ie.length;Je++){let et=Ie[Je].camera;if(et){let Fe=f[et];Fe||(Fe=new Kr,f[et]=Fe);let Y=d.getCameraImage(et);Fe.sourceTexture=Y}}}}for(let Ie=0;Ie<S.length;Ie++){let Xe=b[Ie],Ae=S[Ie];Xe!==null&&Ae!==void 0&&Ae.update(Xe,fe,l||a)}he&&he(ne,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),m=null}let we=new af;we.setAnimationLoop(Me),this.setAnimationLoop=function(ne){he=ne},this.dispose=function(){}}},lE=new Pt,gf=new Mt;gf.set(-1,0,0,0,1,0,0,0,1);function cE(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Rh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,M,_,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,E)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,M,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=e.get(f),_=M.envMap,E=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(lE.makeRotationFromEuler(E)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gf),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let M=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hE(i,e,t,n){let s={},r={};function a(M,_){let E=_.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,_){let E=s[M.id];E===void 0&&(m(M),E=c(M),s[M.id]=E,M.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(M,S);let b=e.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){let _=i.createBuffer(),E=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(M){let _=s[M.id],E=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,y=E.length;b<y;b++){let v=E[b];if(Array.isArray(v))for(let L=0,T=v.length;L<T;L++)h(v[L],b,L,S);else h(v,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,_,E,S){if(u(M,_,E,S)===!0){let b=M.__offset,y=M.value;if(Array.isArray(y)){let v=0;for(let L=0;L<y.length;L++){let T=y[L],k=x(T,!0);d(T,M.__data,v),v+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,_,E){typeof M=="number"||typeof M=="boolean"?_[E]=M:M.isMatrix3?(_[E]=M.elements[0],_[E+1]=M.elements[1],_[E+2]=M.elements[2],_[E+3]=0,_[E+4]=M.elements[3],_[E+5]=M.elements[4],_[E+6]=M.elements[5],_[E+7]=0,_[E+8]=M.elements[6],_[E+9]=M.elements[7],_[E+10]=M.elements[8],_[E+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-E),E):M.toArray(_,E)}function u(M,_,E,S){let b=M.value,y=_+"_"+E;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let v=S[y],L=!1;for(let T=0;T<b.length;T++)p(b[T],v,T)===!0&&(L=!0);return L}return p(b,S,y)}function p(M,_,E){if(_[E]===void 0)return typeof M=="number"||typeof M=="boolean"?_[E]=M:ArrayBuffer.isView(M)?_[E]=M.slice():_[E]=M.clone(),!0;{let S=_[E];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return _[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function m(M){let _=M.uniforms,E=0,S=16;for(let y=0,v=_.length;y<v;y++){let L=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,k=L.length;T<k;T++){let B=L[T],D=Array.isArray(B.value)?B.value:[B.value],q=Array.isArray(_[y])||Array.isArray(B.value),I=E;for(let V=0,U=D.length;V<U;V++){let Z=D[V],Q=x(Z,q),he=E%S,Me=he%Q.boundary,we=he+Me;E+=Me,we!==0&&S-we<Q.storage&&(E+=S-we),V===0&&(I=E),E+=Q.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((E-I)/Float32Array.BYTES_PER_ELEMENT),B.__offset=I}}let b=E%S;return b>0&&(E+=S-b),M.__size=E,M.__cache={},this}function x(M,_){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let _=M.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var uE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function dE(){return _i===null&&(_i=new qr(uE,16,16,os,ri),_i.name="DFG_LUT",_i.minFilter=Cn,_i.magFilter=Cn,_i.wrapS=Gn,_i.wrapT=Gn,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Zl=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Bn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,g=new Set([hl,cl,ll]),f=new Set([Bn,si,pr,_s,rl,al]),M=new Uint32Array(4),_=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,y=[],v=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1,B=null,D=null,q=null,I=null;this._outputColorSpace=ln;let O=0,V=0,U=null,Z=-1,Q=null,he=new Wt,Me=new Wt,we=null,ne=new ze(0),fe=0,Ie=t.width,Xe=t.height,Ae=1,Be=null,nt=null,Je=new Wt(0,0,Ie,Xe),et=new Wt(0,0,Ie,Xe),Fe=!1,Y=new Qi,J=new Do,ue=!1,de=!1,te=new Pt,me=new G,W=new Wt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function be(){return U===null?Ae:1}let F=n;function St(R,$){return t.getContext(R,$)}let ut,Lt,De,Nt,ct,mt,H,w,se,Ce,_e,Oe,Ve,xe,Ee,ke,je,z,ge,Le,Ue,qe,$e;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",C,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",ee,!1),F===null){let $="webgl2";if(F=St($,R),F===null)throw St($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(R){throw t.removeEventListener("webglcontextlost",C,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),pt("WebGLRenderer: "+R.message),R}function dt(){ut=new _x(F),ut.init(),Ue=new rE(F,ut),Lt=new dx(F,ut,e,Ue),De=new iE(F,ut),Lt.reversedDepthBuffer&&u&&De.buffers.depth.setReversed(!0),D=F.createFramebuffer(),q=F.createFramebuffer(),I=F.createFramebuffer(),Nt=new wx(F),ct=new Vy,mt=new sE(F,ut,De,ct,Lt,Ue,Nt),H=new bx(T),w=new T0(F),qe=new hx(F,w),se=new Sx(F,w,Nt,qe),Ce=new Ax(F,se,w,qe,Nt),z=new Rx(F,Lt,mt),Ee=new fx(ct),_e=new zy(T,H,ut,Lt,qe,Ee),Oe=new cE(T,ct),Ve=new Xy,xe=new Ky(ut),je=new cx(T,H,De,Ce,m,c),ke=new nE(T,Ce,Lt),$e=new hE(F,Nt,Lt,De),ge=new ux(F,ut,Nt),Le=new Tx(F,ut,Nt),Nt.programs=_e.programs,T.capabilities=Lt,T.extensions=ut,T.properties=ct,T.renderLists=Ve,T.shadowMap=ke,T.state=De,T.info=Nt}x!==Bn&&(L=new Px(x,t.width,t.height,o,s,r));let A=new kh(T,F);this.xr=A,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(R){R===void 0||R===Ae||(Ae=R,this.setSize(Ie,Xe,!1))},this.getSize=function(R){return R.set(Ie,Xe)},this.setSize=function(R,$,le=!0){if(A.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=R,Xe=$,t.width=Math.floor(R*Ae),t.height=Math.floor($*Ae),le===!0&&(t.style.width=R+"px",t.style.height=$+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(Ie*Ae,Xe*Ae).floor()},this.setDrawingBufferSize=function(R,$,le){Ie=R,Xe=$,Ae=le,t.width=Math.floor(R*le),t.height=Math.floor($*le),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(x===Bn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(he)},this.getViewport=function(R){return R.copy(Je)},this.setViewport=function(R,$,le,ie){R.isVector4?Je.set(R.x,R.y,R.z,R.w):Je.set(R,$,le,ie),De.viewport(he.copy(Je).multiplyScalar(be()).round())},this.getScissor=function(R){return R.copy(et)},this.setScissor=function(R,$,le,ie){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,$,le,ie),De.scissor(Me.copy(et).multiplyScalar(be()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(R){De.setScissorTest(Fe=R)},this.setOpaqueSort=function(R){Be=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,le=!0){let ie=0;if(R){let re=!1;if(U!==null){let We=U.texture.format;re=g.has(We)}if(re){let We=U.texture.type,tt=f.has(We),Ge=je.getClearColor(),Ke=je.getClearAlpha(),ot=Ge.r,ht=Ge.g,Tt=Ge.b;tt?(M[0]=ot,M[1]=ht,M[2]=Tt,M[3]=Ke,F.clearBufferuiv(F.COLOR,0,M)):(_[0]=ot,_[1]=ht,_[2]=Tt,_[3]=Ke,F.clearBufferiv(F.COLOR,0,_))}else ie|=F.COLOR_BUFFER_BIT}$&&(ie|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ie|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&F.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",C,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),L!==null&&L.dispose(),je.dispose(),Ve.dispose(),xe.dispose(),mt.dispose(),ct.dispose(),H.dispose(),Ce.dispose(),se.dispose(),qe.dispose(),$e.dispose(),_e.dispose(),A.dispose(),A.removeEventListener("sessionstart",X),A.removeEventListener("sessionend",N),Se.stop()};function C(R){R.preventDefault(),Sh("WebGLRenderer: Context Lost."),k=!0}function j(){Sh("WebGLRenderer: Context Restored."),k=!1;let R=Nt.autoReset,$=ke.enabled,le=ke.autoUpdate,ie=ke.needsUpdate,re=ke.type;dt(),Nt.autoReset=R,ke.enabled=$,ke.autoUpdate=le,ke.needsUpdate=ie,ke.type=re}function ee(R){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Pe(R){let $=R.target;$.removeEventListener("dispose",Pe),ve($)}function ve(R){it(R),ct.remove(R)}function it(R){let $=ct.get(R).programs;$!==void 0&&($.forEach(function(le){_e.releaseProgram(le)}),(R.isShaderMaterial||R.isNodeMaterial)&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,le,ie,re,We){$===null&&($=K);let tt=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ge=Ci(R,$,le,ie,re);De.setMaterial(ie,tt);let Ke=le.index,ot=1;if(ie.wireframe===!0){if(Ke=se.getWireframeAttribute(le),Ke===void 0)return;ot=2}let ht=le.drawRange,Tt=le.attributes.position,lt=ht.start*ot,At=(ht.start+ht.count)*ot;We!==null&&(lt=Math.max(lt,We.start*ot),At=Math.min(At,(We.start+We.count)*ot)),Ke!==null?(lt=Math.max(lt,0),At=Math.min(At,Ke.count)):Tt!=null&&(lt=Math.max(lt,0),At=Math.min(At,Tt.count));let nn=At-lt;if(nn<0||nn===1/0)return;qe.setup(re,ie,Ge,le,Ke);let qt,Vt=ge;if(Ke!==null&&(qt=w.get(Ke),Vt=Le,Vt.setIndex(qt)),re.isMesh)ie.wireframe===!0?(De.setLineWidth(ie.wireframeLinewidth*be()),Vt.setMode(F.LINES)):Vt.setMode(F.TRIANGLES);else if(re.isLine){let Mn=ie.linewidth;Mn===void 0&&(Mn=1),De.setLineWidth(Mn*be()),re.isLineSegments?Vt.setMode(F.LINES):re.isLineLoop?Vt.setMode(F.LINE_LOOP):Vt.setMode(F.LINE_STRIP)}else re.isPoints?Vt.setMode(F.POINTS):re.isSprite&&Vt.setMode(F.TRIANGLES);if(re.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Vt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Mn=re._multiDrawStarts,st=re._multiDrawCounts,An=re._multiDrawCount,Bt=Ke?w.get(Ke).bytesPerElement:1,hs=ct.get(ie).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)hs.setValue(F,"_gl_DrawID",vn),Vt.render(Mn[vn]/Bt,st[vn])}else if(re.isInstancedMesh)Vt.renderInstances(lt,nn,re.count);else if(le.isInstancedBufferGeometry){let Mn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,st=Math.min(le.instanceCount,Mn);Vt.renderInstances(lt,nn,st)}else Vt.render(lt,nn)};function Ft(R,$,le,ie){B!==null&&R.isNodeMaterial&&B.setObject(ie,R),ue===!0&&Ee.setState(R,le,!1),R.transparent===!0&&R.side===Dt&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,$t(R,$,ie),R.side=rs,R.needsUpdate=!0,$t(R,$,ie),R.side=Dt):$t(R,$,ie)}this.compile=function(R,$,le=null){le===null&&(le=R),B!==null&&B.renderStart(R,$,le),b=xe.get(le),b.init($),v.push(b),le.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),R!==le&&R.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),de=this.localClippingEnabled,ue=Ee.init(this.clippingPlanes,de),ue===!0&&Ee.setGlobalState(this.clippingPlanes,$),B!==null&&ke.render(b.state.shadowsArray,le,$);let ie=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let We=re.material;if(We)if(Array.isArray(We))for(let tt=0;tt<We.length;tt++){let Ge=We[tt];Ft(Ge,le,$,re),ie.add(Ge)}else Ft(We,le,$,re),ie.add(We)}),b=v.pop(),B!==null&&B.renderEnd(),ie},this.compileAsync=function(R,$,le=null){let ie=this.compile(R,$,le);return new Promise(re=>{function We(){if(ie.forEach(function(tt){let Ke=ct.get(tt).currentProgram;(Ke===void 0||Ke.isReady())&&ie.delete(tt)}),ie.size===0){re(R);return}setTimeout(We,10)}ut.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let an=null;function hn(R){an&&an(R)}function X(){Se.stop()}function N(){Se.start()}let Se=new af;Se.setAnimationLoop(hn),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(R){an=R,A.setAnimationLoop(R),R===null?Se.stop():Se.start()},A.addEventListener("sessionstart",X),A.addEventListener("sessionend",N),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;B!==null&&B.renderStart(R,$);let le=A.enabled===!0&&A.isPresenting===!0,ie=L!==null&&(U===null||le)&&L.begin(T,U);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(A.cameraAutoUpdate===!0&&A.updateCamera($),$=A.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,$,U),b=xe.get(R,v.length),b.init($),b.state.textureUnits=mt.getTextureUnits(),v.push(b),te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?J.setFromArrayCamera($):Y.setFromProjectionMatrix(te,Zn,$.reversedDepth),de=this.localClippingEnabled,ue=Ee.init(this.clippingPlanes,de),S=Ve.get(R,y.length),S.init(),y.push(S),this.info.render.frame++,A.enabled===!0&&A.isPresenting===!0){let tt=T.xr.getDepthSensingMesh();tt!==null&&oe(tt,$,-1/0,T.sortObjects)}oe(R,$,0,T.sortObjects),S.finish(),B!==null&&B.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(Be,nt),pe=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,pe&&je.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Ee.beginShadows();let re=b.state.shadowsArray;if(ke.render(re,R,$),ue===!0&&Ee.endShadows(),(ie&&L.hasRenderPass())===!1){let tt=S.opaque,Ge=S.transmissive;if(b.setupLights(),$.isArrayCamera){let Ke=$.cameras;if(Ge.length>0)for(let ot=0,ht=Ke.length;ot<ht;ot++){let Tt=Ke[ot];rt(tt,Ge,R,Tt)}pe&&je.render(R);for(let ot=0,ht=Ke.length;ot<ht;ot++){let Tt=Ke[ot];ce(S,R,Tt,Tt.viewport)}}else Ge.length>0&&rt(tt,Ge,R,$),pe&&je.render(R),ce(S,R,$)}U!==null&&V===0&&(mt.updateMultisampleRenderTarget(U),mt.updateRenderTargetMipmap(U)),ie&&L.end(T),R.isScene===!0&&R.onAfterRender(T,R,$),qe.resetDefaultState(),Z=-1,Q=null,v.pop(),v.length>0?(b=v[v.length-1],mt.setTextureUnits(b.state.textureUnits),ue===!0&&Ee.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,B!==null&&B.renderEnd()};function oe(R,$,le,ie){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let tt=$.isArrayCamera?J:Y;if(!R.frustumCulled||R.intersectsFrustum(tt)){ie&&W.setFromMatrixPosition(R.matrixWorld).applyMatrix4(te);let Ge=Ce.update(R),Ke=R.material;Ke.visible&&S.push(R,Ge,Ke,le,W.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){let tt=$.isArrayCamera?J:Y;if(!R.frustumCulled||R.intersectsFrustum(tt)){let Ge=Ce.update(R),Ke=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),W.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),W.copy(Ge.boundingSphere.center)),W.applyMatrix4(R.matrixWorld).applyMatrix4(te)),Array.isArray(Ke)){let ot=Ge.groups;for(let ht=0,Tt=ot.length;ht<Tt;ht++){let lt=ot[ht],At=Ke[lt.materialIndex];At&&At.visible&&S.push(R,Ge,At,le,W.z,lt,$)}}else Ke.visible&&S.push(R,Ge,Ke,le,W.z,null,$)}}}let We=R.children;for(let tt=0,Ge=We.length;tt<Ge;tt++)oe(We[tt],$,le,ie)}function ce(R,$,le,ie){let{opaque:re,transmissive:We,transparent:tt}=R;b.setupLightsView(le),ue===!0&&Ee.setGlobalState(T.clippingPlanes,le),ie&&De.viewport(he.copy(ie)),re.length>0&&Yt(re,$,le),We.length>0&&Yt(We,$,le),tt.length>0&&Yt(tt,$,le),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function rt(R,$,le,ie){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ie.id]===void 0){let lt=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ie.id]=new zn(1,1,{generateMipmaps:!0,type:lt?ri:Bn,minFilter:bs,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let We=b.state.transmissionRenderTarget[ie.id],tt=ie.viewport||he;We.setSize(tt.z*T.transmissionResolutionScale,tt.w*T.transmissionResolutionScale);let Ge=T.getRenderTarget(),Ke=T.getActiveCubeFace(),ot=T.getActiveMipmapLevel();T.setRenderTarget(We),T.getClearColor(ne),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),pe&&je.render(le);let ht=T.toneMapping;T.toneMapping=vi;let Tt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),b.setupLightsView(ie),ue===!0&&Ee.setGlobalState(T.clippingPlanes,ie),Yt(R,le,ie),mt.updateMultisampleRenderTarget(We),mt.updateRenderTargetMipmap(We),ut.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let At=0,nn=$.length;At<nn;At++){let qt=$[At],{object:Vt,geometry:Mn,material:st,group:An}=qt;if(st.side===Dt&&Vt.layers.test(ie.layers)){let Bt=st.side;st.side=Pn,st.needsUpdate=!0,kt(Vt,le,ie,Mn,st,An),st.side=Bt,st.needsUpdate=!0,lt=!0}}lt===!0&&(mt.updateMultisampleRenderTarget(We),mt.updateRenderTargetMipmap(We))}T.setRenderTarget(Ge,Ke,ot),T.setClearColor(ne,fe),Tt!==void 0&&(ie.viewport=Tt),T.toneMapping=ht}function Yt(R,$,le){let ie=$.isScene===!0?$.overrideMaterial:null;for(let re=0,We=R.length;re<We;re++){let tt=R[re],{object:Ge,geometry:Ke,group:ot}=tt,ht=tt.material;ht.allowOverride===!0&&ie!==null&&(ht=ie),Ge.layers.test(le.layers)&&kt(Ge,$,le,Ke,ht,ot)}}function kt(R,$,le,ie,re,We){B!==null&&re.isNodeMaterial&&B.setObject(R,re),R.onBeforeRender(T,$,le,ie,re,We),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(T,$,le,ie,R,We),re.transparent===!0&&re.side===Dt&&re.forceSinglePass===!1?(re.side=Pn,re.needsUpdate=!0,T.renderBufferDirect(le,$,ie,re,R,We),re.side=rs,re.needsUpdate=!0,T.renderBufferDirect(le,$,ie,re,R,We),re.side=Dt):T.renderBufferDirect(le,$,ie,re,R,We),R.onAfterRender(T,$,le,ie,re,We)}function zt(R){let $=0;for(let le of R)le.texture!==null&&$++;return $}function $t(R,$,le){$.isScene!==!0&&($=K);let ie=ct.get(R),re=b.state.lights,We=b.state.shadowsArray,tt=re.state.version,Ge=_e.getParameters(R,re.state,We,$,le,b.state.lightProbeGridArray),Ke=_e.getProgramCacheKey(Ge),ot=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let ht=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=H.get(R.envMap||ie.environment,ht),ie.envMapRotation=ie.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,ot===void 0&&(R.addEventListener("dispose",Pe),ot=new Map,ie.programs=ot,ie.programVariants=new Map);let Tt=ot.get(Ke);if(Tt!==void 0){if(ie.currentProgram===Tt&&ie.lightsStateVersion===tt)return En(R,Ge),Tt}else Ge.uniforms=_e.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,le,Ge),R.onBeforeCompile(Ge,T),Tt=_e.acquireProgram(Ge,Ke),ot.set(Ke,Tt),ie.uniforms=Ge.uniforms;let lt=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(lt.clippingPlanes=Ee.uniform),En(R,Ge),ie.needsLights=Ii(R),ie.lightsStateVersion=tt,ie.needsLights&&(lt.ambientLightColor.value=re.state.ambient,lt.sunLights.value=re.state.sun,lt.sunLightShadows.value=re.state.sunShadow,lt.directionalLights.value=re.state.directional,lt.directionalLightShadows.value=re.state.directionalShadow,lt.spotLights.value=re.state.spot,lt.spotLightShadows.value=re.state.spotShadow,lt.rectAreaLights.value=re.state.rectArea,lt.ltc_1.value=re.state.rectAreaLTC1,lt.ltc_2.value=re.state.rectAreaLTC2,lt.pointLights.value=re.state.point,lt.pointLightShadows.value=re.state.pointShadow,lt.hemisphereLights.value=re.state.hemi,lt.sunShadowMatrix.value=re.state.sunShadowMatrix,lt.sunShadowCascade.value=re.state.sunShadowCascade,lt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,lt.spotLightMatrix.value=re.state.spotLightMatrix,lt.spotLightMap.value=re.state.spotLightMap,lt.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=zt(b.state.lightProbeGridArray),ie.currentProgram=Tt,ie.uniformsList=null,Tt}function tn(R,$,le,ie,re){let We=ct.get(R),tt=We.currentProgram.id+","+ie+","+re,Ge=We.programVariants.get(tt);return Ge===void 0?(Ge=$t(R,$,le),We.programVariants.set(tt,Ge)):(We.currentProgram=Ge,We.uniformsList=null,We.outputColorSpace=ie,We.toneMapping=re),Ge}function vt(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=gr.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function En(R,$){let le=ct.get(R);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function Ci(R,$,le,ie,re){$.isScene!==!0&&($=K),mt.resetTextureUnits();let We=$.fog,tt=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Ge=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ct.workingColorSpace,Ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,ot=H.get(ie.envMap||tt,Ke),ht=ie.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Tt=!!le.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),lt=!!le.morphAttributes.position,At=!!le.morphAttributes.normal,nn=!!le.morphAttributes.color,qt=vi;ie.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(qt=T.toneMapping);let Vt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Mn=Vt!==void 0?Vt.length:0,st=ct.get(ie),An=b.state.lights;if(ue===!0&&(de===!0||R!==Q)){let Jt=R===Q&&ie.id===Z;Ee.setState(ie,R,Jt)}let Bt=!1,hs=!1;ie.version===st.__version?st.needsLights&&st.lightsStateVersion!==An.state.version||re.isBatchedMesh&&st.batching===!1||!re.isBatchedMesh&&st.batching===!0||re.isBatchedMesh&&st.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&st.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&st.instancing===!1||!re.isInstancedMesh&&st.instancing===!0||re.isSkinnedMesh&&st.skinning===!1||!re.isSkinnedMesh&&st.skinning===!0||re.isInstancedMesh&&st.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&st.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&st.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&st.instancingMorph===!1&&re.morphTexture!==null||st.envMap!==ot||ie.fog===!0&&st.fog!==We||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Ee.numPlanes||st.numIntersection!==Ee.numIntersection)||st.vertexAlphas!==ht||st.vertexTangents!==Tt||st.morphTargets!==lt||st.morphNormals!==At||st.morphColors!==nn||st.morphTargetsCount!==Mn||st.numLightProbeGrids!==zt(b.state.lightProbeGridArray)?Bt=!0:(st.outputColorSpace!==Ge||st.toneMapping!==qt)&&(hs=!0):(Bt=!0,st.__version=ie.version);let vn=st.currentProgram;(Bt===!0||hs===!0)&&(vn=hs===!0?tn(ie,$,re,Ge,qt):$t(ie,$,re),B&&ie.isNodeMaterial&&B.onUpdateProgram(ie,vn,st));let Ha=!1,Xi=!1,us=!1,Ht=vn.getUniforms(),gn=st.uniforms;if(De.useProgram(vn.program)&&(Ha=!0,Xi=!0,us=!0),ie.id!==Z&&(Z=ie.id,Xi=!0),Ha||Q!==R){De.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ht.setValue(F,"projectionMatrix",R.projectionMatrix),Ht.setValue(F,"viewMatrix",R.matrixWorldInverse);let dn=Ht.map.cameraPosition;dn!==void 0&&dn.setValue(F,me.setFromMatrixPosition(R.matrixWorld)),Lt.logarithmicDepthBuffer&&Ht.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ht.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,Xi=!0,us=!0)}if(st.needsLights&&(An.state.sunShadowMap.length>0&&Ht.setValue(F,"sunShadowMap",An.state.sunShadowMap,mt),An.state.directionalShadowMap.length>0&&Ht.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,mt),An.state.spotShadowMap.length>0&&Ht.setValue(F,"spotShadowMap",An.state.spotShadowMap,mt),An.state.pointShadowMap.length>0&&Ht.setValue(F,"pointShadowMap",An.state.pointShadowMap,mt)),re.isSkinnedMesh){Ht.setOptional(F,re,"bindMatrix"),Ht.setOptional(F,re,"bindMatrixInverse");let Jt=re.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ht.setValue(F,"boneTexture",Jt.boneTexture,mt))}re.isBatchedMesh&&(Ht.setOptional(F,re,"batchingTexture"),Ht.setValue(F,"batchingTexture",re._matricesTexture,mt),Ht.setOptional(F,re,"batchingIdTexture"),Ht.setValue(F,"batchingIdTexture",re._indirectTexture,mt),Ht.setOptional(F,re,"batchingColorTexture"),re._colorsTexture!==null&&Ht.setValue(F,"batchingColorTexture",re._colorsTexture,mt));let Qn=le.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&z.update(re,le,vn),(Xi||st.receiveShadow!==re.receiveShadow)&&(st.receiveShadow=re.receiveShadow,Ht.setValue(F,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(gn.envMapIntensity.value=$.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=dE()),Xi){if(Ht.setValue(F,"toneMappingExposure",T.toneMappingExposure),st.needsLights&&Pi(gn,us),We&&ie.fog===!0&&Oe.refreshFogUniforms(gn,We),Oe.refreshMaterialUniforms(gn,ie,Ae,Xe,b.state.transmissionRenderTarget[R.id]),st.needsLights&&st.numLightProbeGrids>0){let Jt=E,dn=0;for(let li of b.state.lightProbeGridArray)li.texture!==null&&(Jt.textures[dn]=li.texture,Jt.min[dn]=li.boundingBox.min,Jt.max[dn]=li.boundingBox.max,Jt.resolution[dn]=li.resolution,Jt.intensity[dn]=li.intensity,dn++);for(let li in Jt)Jt[li].length=dn;gn.probesSH.value=Jt.textures,gn.probesMin.value=Jt.min,gn.probesMax.value=Jt.max,gn.probesResolution.value=Jt.resolution,gn.probesIntensity.value=Jt.intensity}gr.upload(F,vt(st),gn,mt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(gr.upload(F,vt(st),gn,mt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ht.setValue(F,"center",re.center),Ht.setValue(F,"modelViewMatrix",re.modelViewMatrix),Ht.setValue(F,"normalMatrix",re.normalMatrix),Ht.setValue(F,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let Jt=ie.uniformsGroups;for(let dn=0,li=Jt.length;dn<li;dn++){let jh=Jt[dn];$e.update(jh,vn),$e.bind(jh,vn)}}return vn}function Pi(R,$){R.ambientLightColor.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Ii(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,$,le){let ie=ct.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ct.get(R.texture).__webglTexture=$,ct.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:le,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let le=ct.get(R);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,le=0){U=R,O=$,V=le;let ie=null,re=!1,We=!1;if(R){let Ge=ct.get(R);if(Ge.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(F.FRAMEBUFFER,Ge.__webglFramebuffer),he.copy(R.viewport),Me.copy(R.scissor),we=R.scissorTest,De.viewport(he),De.scissor(Me),De.setScissorTest(we),Z=-1;return}else if(Ge.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Ge.__hasExternalTextures)mt.rebindTextures(R,ct.get(R.texture).__webglTexture,ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ht=R.depthTexture;if(Ge.__boundDepthTexture!==ht){if(ht!==null&&ct.has(ht)&&(R.width!==ht.image.width||R.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(We=!0);let ot=ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ot[$])?ie=ot[$][le]:ie=ot[$],re=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?ie=ct.get(R).__webglMultisampledFramebuffer:Array.isArray(ot)?ie=ot[le]:ie=ot,he.copy(R.viewport),Me.copy(R.scissor),we=R.scissorTest}else he.copy(Je).multiplyScalar(Ae).round(),Me.copy(et).multiplyScalar(Ae).round(),we=Fe;if(le!==0&&(ie=D),De.bindFramebuffer(F.FRAMEBUFFER,ie)&&De.drawBuffers(R,ie),De.viewport(he),De.scissor(Me),De.setScissorTest(we),re){let Ge=ct.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,le)}else if(We){let Ge=$;for(let Ke=0;Ke<R.textures.length;Ke++){let ot=ct.get(R.textures[Ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ke,ot.__webglTexture,le,Ge)}}else if(R!==null&&le!==0){let Ge=ct.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ge.__webglTexture,le)}Z=-1};function Hn(R){let $=ct.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=Lt.textureFormatReadable(R.format),$.__typeReadable=Lt.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,le,ie,re,We,tt,Ge=0){if(!(R&&R.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&tt!==void 0&&(Ke=Ke[tt]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke){let ot=De.getBoundFramebuffer(F.READ_FRAMEBUFFER);De.bindFramebuffer(F.READ_FRAMEBUFFER,Ke);try{let ht=R.textures[Ge],Tt=ht.format,lt=ht.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge);let At=Hn(ht);if(At.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ie&&le>=0&&le<=R.height-re&&F.readPixels($,le,ie,re,Ue.convert(Tt),Ue.convert(lt),We)}finally{De.bindFramebuffer(F.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(R,$,le,ie,re,We,tt,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&tt!==void 0&&(Ke=Ke[tt]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke)if($>=0&&$<=R.width-ie&&le>=0&&le<=R.height-re){let ot=De.getBoundFramebuffer(F.READ_FRAMEBUFFER);De.bindFramebuffer(F.READ_FRAMEBUFFER,Ke);let ht=R.textures[Ge],Tt=ht.format,lt=ht.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge);let At=Hn(ht);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,nn),F.bufferData(F.PIXEL_PACK_BUFFER,We.byteLength,F.STREAM_READ),F.readPixels($,le,ie,re,Ue.convert(Tt),Ue.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),De.bindFramebuffer(F.READ_FRAMEBUFFER,ot);let qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ad(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,nn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,We),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(nn),F.deleteSync(qt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,le=0){let ie=Math.pow(2,-le),re=Math.floor(R.image.width*ie),We=Math.floor(R.image.height*ie),tt=$!==null?$.x:0,Ge=$!==null?$.y:0;mt.setTexture2D(R,0),De.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,le,0,0,tt,Ge,re,We),De.unbindTexture()},this.copyTextureToTexture=function(R,$,le=null,ie=null,re=0,We=0){let tt,Ge,Ke,ot,ht,Tt,lt,At,nn,qt=R.isCompressedTexture?R.mipmaps[We]:R.image;if(le!==null)tt=le.max.x-le.min.x,Ge=le.max.y-le.min.y,Ke=le.isBox3?le.max.z-le.min.z:1,ot=le.min.x,ht=le.min.y,Tt=le.isBox3?le.min.z:0;else{let Ht=Math.pow(2,-re);tt=Math.floor(R.width*Ht),Ge=Math.floor(R.height*Ht),R.isDataArrayTexture?Ke=qt.depth:R.isData3DTexture?Ke=Math.floor(qt.depth*Ht):Ke=1,ot=0,ht=0,Tt=0}ie!==null?(lt=ie.x,At=ie.y,nn=ie.z):(lt=0,At=0,nn=0);let Vt=Ue.convert($.format),Mn=Ue.convert($.type),st;$.isData3DTexture?(mt.setTexture3D($,0),st=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(mt.setTexture2DArray($,0),st=F.TEXTURE_2D_ARRAY):(mt.setTexture2D($,0),st=F.TEXTURE_2D),De.activeTexture(F.TEXTURE0),De.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),De.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),De.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);let An=De.getParameter(F.UNPACK_ROW_LENGTH),Bt=De.getParameter(F.UNPACK_IMAGE_HEIGHT),hs=De.getParameter(F.UNPACK_SKIP_PIXELS),vn=De.getParameter(F.UNPACK_SKIP_ROWS),Ha=De.getParameter(F.UNPACK_SKIP_IMAGES);De.pixelStorei(F.UNPACK_ROW_LENGTH,qt.width),De.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt.height),De.pixelStorei(F.UNPACK_SKIP_PIXELS,ot),De.pixelStorei(F.UNPACK_SKIP_ROWS,ht),De.pixelStorei(F.UNPACK_SKIP_IMAGES,Tt);let Xi=R.isDataArrayTexture||R.isData3DTexture,us=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let Ht=ct.get(R),gn=ct.get($),Qn=ct.get(Ht.__renderTarget),Jt=ct.get(gn.__renderTarget);De.bindFramebuffer(F.READ_FRAMEBUFFER,Qn.__webglFramebuffer),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let dn=0;dn<Ke;dn++)Xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.get(R).__webglTexture,re,Tt+dn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.get($).__webglTexture,We,nn+dn)),F.blitFramebuffer(ot,ht,ot+tt,ht+Ge,lt,At,lt+tt,At+Ge,F.DEPTH_BUFFER_BIT,F.NEAREST);De.bindFramebuffer(F.READ_FRAMEBUFFER,null),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||ct.has(R)){let Ht=ct.get(R),gn=ct.get($);De.bindFramebuffer(F.READ_FRAMEBUFFER,q),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,I);for(let Qn=0;Qn<Ke;Qn++)Xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.__webglTexture,re,Tt+Qn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ht.__webglTexture,re),us?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,We,nn+Qn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,We),re!==0?F.blitFramebuffer(ot,ht,ot+tt,ht+Ge,lt,At,lt+tt,At+Ge,F.COLOR_BUFFER_BIT,F.NEAREST):us?F.copyTexSubImage3D(st,We,lt,At,nn+Qn,ot,ht,tt,Ge):F.copyTexSubImage2D(st,We,lt,At,ot,ht,tt,Ge);De.bindFramebuffer(F.READ_FRAMEBUFFER,null),De.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else us?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(st,We,lt,At,nn,tt,Ge,Ke,Vt,Mn,qt.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(st,We,lt,At,nn,qt.width,qt.height,Ke,Vt,qt.data):F.texSubImage3D(st,We,lt,At,nn,tt,Ge,Ke,Vt,Mn,qt):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,We,lt,At,tt,Ge,Vt,Mn,qt.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,We,lt,At,qt.width,qt.height,Vt,qt.data):F.texSubImage2D(F.TEXTURE_2D,We,lt,At,tt,Ge,Vt,Mn,qt);De.pixelStorei(F.UNPACK_ROW_LENGTH,An),De.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Bt),De.pixelStorei(F.UNPACK_SKIP_PIXELS,hs),De.pixelStorei(F.UNPACK_SKIP_ROWS,vn),De.pixelStorei(F.UNPACK_SKIP_IMAGES,Ha),We===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&F.generateMipmap(st),De.unbindTexture()},this.initRenderTarget=function(R){ct.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),De.unbindTexture()},this.resetState=function(){O=0,V=0,U=null,De.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};function Kn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Xt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=xf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let m=xf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function xf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?In:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new cn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var fE=new Float64Array(1),p_=new Int32Array(fE.buffer);var Rf=.05,Mr=i=>(i-420*.5)*Rf,vr=i=>(i-2500*.5)*Rf,Ln={x:197,y:2112},Af=30,zh=1.45,Cf=8,Ts=[{name:"HADES",x:197,y:2300},{name:"POSEIDON",x:197,y:2185},{name:"HOT GATES",x:197,y:1690},{name:"APOLLO",x:197,y:1372},{name:"ARTEMIS",x:197,y:1190},{name:"HERCULES",x:197,y:872},{name:"TROY",x:197,y:700},{name:"ITHACA",x:262,y:652},{name:"OLYMPUS",x:150,y:196}],Ql={x:80,y:716},jl={x:322,y:712},yf={x:300,y:500},Ef={x:62,y:1198};function br(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new Oi(s);return a.colorSpace=ln,n&&(a.wrapS=kn,a.wrapT=kn),a}function Pf(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}var Mf=new G,vf=new Dn,bf=new Vn,_f=new G,Sf=new Pt;function Te(i,e,t,n,s=0,r=0,a=0,o=1,c=1,l=1){let h=i.index?i.toNonIndexed():i;return Mf.set(e,t,n),bf.set(s,r,a),vf.setFromEuler(bf),_f.set(o,c,l),Sf.compose(Mf,vf,_f),h.applyMatrix4(Sf),h}function Tf(i,e,t=9){return br(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let a=Pf(7);for(let o=0;o<160;o++)n.fillStyle=`rgba(60,35,15,${.05+a()*.12})`,n.fillRect(a()*s,a()*r,6+a()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let o=1;o<t;o++){let c=r/t*o;n.beginPath(),n.moveTo(0,c),n.lineTo(s,c+(a()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let o=1;o<t;o++)for(let c=0;c<4;c++)n.beginPath(),n.arc(12+c*34,r/t*o+r/t/2,1.6,0,Math.PI*2),n.fill()})}function wf(){return br(128,128,(i,e,t)=>{i.fillStyle="#b9ad95",i.fillRect(0,0,e,t);let n=Pf(11),s=6,r=t/s;for(let a=0;a<s;a++){let o=a%2*16;for(let c=-1;c<5;c++){let l=c*32+o,h=.82+n()*.3;i.fillStyle=`rgb(${Math.floor(185*h)},${Math.floor(173*h)},${Math.floor(149*h)})`,i.fillRect(l+1.5,a*r+1.5,29,r-3)}}})}function pE(){return br(128,128,(i,e,t)=>{i.fillStyle="#f3ecdc",i.fillRect(0,0,e,t),i.fillStyle="#a8202a";for(let n=0;n<4;n++)i.fillRect(0,10+n*32,e,13);i.strokeStyle="rgba(90,70,40,0.35)",i.lineWidth=1;for(let n=0;n<8;n++)i.beginPath(),i.moveTo(n*16,0),i.lineTo(n*16,t),i.stroke()},!1)}function mE(){return br(64,64,(i,e,t)=>{i.fillStyle="#1f7a45",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=s*8+n%2*4,a=n*8;i.fillStyle=(s+n)%3===0?"#123d24":"#2f9a58",i.beginPath(),i.arc(r+4,a+4,3.4,0,Math.PI),i.fill()}})}function gE(){return br(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function xE(){return br(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}var ec=class{scene;mats={};glowTex;foamTex;horseRoot=new Ze;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new Ze;shipBob=new Ze;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=gE(),this.foamTex=xE();let t=Tf("#8a5a2e","rgba(45,25,10,0.7)"),n=Tf("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new ae({map:t,color:16777215,roughness:.78}),woodDark:new ae({map:n,roughness:.82}),woodLight:new ae({map:t,color:14268810,roughness:.72}),stone:new ae({map:wf(),roughness:.9}),stoneDark:new ae({map:wf(),color:10129534,roughness:.92}),marble:new ae({color:15657178,roughness:.42}),bronze:new ae({color:12158268,roughness:.32,metalness:.9}),gold:new ae({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new ae({color:13209962,roughness:.7}),skinDark:new ae({color:11565650,roughness:.7}),crimson:new ae({color:10688027,roughness:.8,side:Dt}),darkCloak:new ae({color:2301994,roughness:.85,side:Dt}),black:new ae({color:1315350,roughness:.6}),iron:new ae({color:7170662,roughness:.45,metalness:.7}),lion:new ae({color:14065738,roughness:.85}),lionDark:new ae({color:10119718,roughness:.9}),olive:new ae({color:8018482,roughness:.8}),leaf:new ae({color:6257978,roughness:.9,flatShading:!0}),cypress:new ae({color:3101235,roughness:.9,flatShading:!0}),terra:new ae({color:11883823,roughness:.8}),rock:new ae({color:11049080,roughness:.95,flatShading:!0}),sea:new ae({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new ae({map:pE(),roughness:.9,side:Dt}),hydra:new ae({map:mE(),color:16777215,roughness:.55}),hydraBelly:new ae({color:1711386,roughness:.6}),hydraEye:new ae({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new ae({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,s,r,a){let o=new P(e,t);return o.position.set(n,s,r),a.add(o),o}merged(e,t,n){let s=Kn(e,!1),r=new P(s,t);return n.add(r),r}warrior(e,t){let n=this.mats,s=new Ze,r=[];r.push(Te(new ye(.035,.03,.34,5),-.06,.17,0)),r.push(Te(new ye(.035,.03,.34,5),.06,.17,0)),r.push(Te(new ye(.1,.085,.3,7),0,.5,0)),r.push(Te(new Re(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(Te(new ye(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,s);let a=[];a.push(Te(new ye(.1,.13,.12,7),0,.33,0)),a.push(Te(new Ot(.24,.55),0,.42,-.1,.1,0,0)),this.merged(a,t.cloak,s);let o=[];o.push(Te(new Re(.07,7,5),0,.76,.005)),this.merged(o,n.skin,s);let c=[];c.push(Te(new Re(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),c.push(Te(new ye(.08,.076,.1,8,1,!0),0,.745,.004)),c.push(Te(new Ne(.018,.07,.02),0,.745,.075)),this.merged(c,t.armor,s);let l=[];l.push(Te(new Ne(.03,.09,.2),0,.9,-.01)),l.push(Te(new Ne(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(l,t.crest,s),t.crest2&&this.merged([Te(new Ne(.034,.025,.2),0,.95,-.01)],t.crest2,s);let h=new Ze;return h.position.set(.13,.63,0),this.merged([Te(new ye(.028,.026,.26,5),0,-.12,0),Te(new Re(.032,6,4),0,-.26,0)],n.skin,h),s.add(h),s.scale.setScalar(t.scale??1),e.add(s),{g:s,arm:h}}shield(e,t,n,s,r,a){let o=this.mesh(new ye(n,n,.025,14),t,s,r,a,e);o.rotation.x=Math.PI/2;let c=this.mesh(new Re(n*.22,6,4),this.mats.gold,s,r,a+.02,e);return c.scale.z=.6,o}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(Mr(Ql.x),0,vr(Ql.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],s=[];n.push(Te(new Ne(1.9,.1,.78),-.05,.3,0));for(let[d,u]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){s.push(Te(new ye(.2,.2,.06,12),d,.2,u,Math.PI/2,0,0)),s.push(Te(new ye(.045,.045,.09,6),d,.2,u,Math.PI/2,0,0));for(let p=0;p<3;p++)s.push(Te(new Ne(.36,.025,.065),d,.2,u,0,0,p*Math.PI/3))}s.push(Te(new ye(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(Te(new ye(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(Te(new Re(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(Te(new Re(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[d,u]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(Te(new Ne(.13,.62,.12),d,.64,u)),s.push(Te(new Ne(.16,.06,.15),d,.37,u));n.push(Te(new Ne(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(Te(new Ne(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(Te(new Ne(.2,.22,.24),1.2,1.8,0)),n.push(Te(new yt(.05,.18,4),.8,2.06,.08)),n.push(Te(new yt(.05,.18,4),.8,2.06,-.08)),s.push(Te(new Ne(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(s,e.woodDark,t);let r=[];for(let d=0;d<6;d++)r.push(Te(new Ne(.07,.16,.1),.5+d*.065,1.32+d*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let a=[];a.push(Te(new Re(.03,6,4),1.02,1.9,.135)),a.push(Te(new Re(.03,6,4),1.02,1.9,-.135)),a.push(Te(new xt(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),a.push(Te(new xt(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(a,e.bronze,t);let o=new Ze;o.position.set(-.1,.74,.12);for(let d=0;d<3;d++){let u=this.warrior(o,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});u.g.position.set(-.26+d*.26,0,0),this.merged([Te(new ye(.012,.012,1,4),.1,.45,.06,.25,0,0),Te(new yt(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,u.g)}let c=this.mesh(new Ne(.86,.5,.04),e.black,-.1,1,.2,t);t.add(o),o.visible=!1,this.horseSoldiers=o;let l=new Ze;l.position.set(-.1,1.24,.285);let h=this.mesh(new Ne(.86,.46,.035),e.woodLight,0,-.23,0,l);this.mesh(new Ne(.8,.03,.04),e.iron,0,-.23,.005,l),t.add(l),this.horseDoor=l}buildTroyDuel(){let e=this.mats,t=new Ze;t.name="v12-troy",t.position.set(Mr(jl.x),0,vr(jl.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],s=.42;n.push(Te(new Ne(.34,1.05,4.6),s,.52,0));for(let u=0;u<9;u++){let p=-2.1+u*.52;Math.abs(p)<.3||n.push(Te(new Ne(.36,.22,.26),s,1.15,p))}n.push(Te(new Ne(.5,1.55,.5),s-.02,.78,-.62)),n.push(Te(new Ne(.5,1.55,.5),s-.02,.78,.62));for(let u of[-.62,.62])for(let p of[-.16,.16])n.push(Te(new Ne(.52,.18,.14),s-.02,1.64,u+p));this.merged(n,e.stone,t),this.mesh(new Ne(.06,.95,.7),e.black,s-.18,.47,0,t);let r=[];r.push(Te(new Ne(.05,.72,.3),s-.2,.36,-.17)),r.push(Te(new Ne(.05,.72,.3),s-.2,.36,.17)),this.merged(r,e.woodDark,t);let a=[];for(let u of[.2,.52])a.push(Te(new Ne(.055,.04,.66),s-.2,u,0));this.merged(a,e.bronze,t);let o=this.mesh(new xt(.35,.06,5,10,Math.PI),e.stoneDark,s-.19,.72,0,t);o.rotation.y=Math.PI/2;let c=this.mesh(new Nn(1.25,16),e.stoneDark,-.55,.012,0,t);c.rotation.x=-Math.PI/2,c.scale.set(.8,1.2,1);let l=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});l.g.position.set(-.5,0,-.62),l.g.rotation.y=0,this.shield(l.g,e.gold,.24,-.17,.5,.12),this.merged([Te(new ye(.014,.014,1.5,4),0,-.1,0,.35,0,0),Te(new yt(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,l.arm),this.achilles=l.g,this.achArm=l.arm;let h=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});h.g.position.set(-.5,0,.62),h.g.rotation.y=Math.PI,this.shield(h.g,e.bronze,.24,-.17,.5,.12);let d=[];d.push(Te(new Ne(.035,.5,.012),0,-.5,.02,0,0,0)),d.push(Te(new Ne(.035,.22,.012),.03,-.82,.02,0,0,-.45)),d.push(Te(new Ne(.12,.025,.03),0,-.27,.02)),this.merged(d,e.iron,h.arm),this.hector=h.g,this.hecArm=h.arm;for(let u=0;u<7;u++){let p=new gt({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:It}),m=new P(new Ot(.16,.16),p);m.position.set(-.5,.75,0),m.visible=!1,t.add(m),this.duelSparks.push(m),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new Ze;t.name="v12-ithaca",t.position.set(Mr(yf.x),0,vr(yf.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new Nn(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let s=[];s.push(Te(new ye(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),s.push(Te(new Wn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),s.push(Te(new Wn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),s.push(Te(new ye(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(s,e.rock,t);let r=0,a=-.12,o=[];o.push(Te(new Ne(.86,.08,.6),r,.57,a)),o.push(Te(new Ne(.76,.06,.52),r,.64,a));for(let g=0;g<4;g++)o.push(Te(new ye(.04,.045,.5,7),r-.3+g*.2,.92,a+.2));for(let g=0;g<4;g++)o.push(Te(new ye(.04,.045,.5,7),r-.3+g*.2,.92,a-.2));o.push(Te(new Ne(.84,.08,.58),r,1.21,a)),o.push(Te(new Ne(.5,.46,.36),r,.9,a-.02)),this.merged(o,e.marble,t);let c=[];c.push(Te(new ye(0,.5,.26,4,1),r,1.38,a,0,Math.PI/4,0,1.25,1,.9)),this.merged(c,e.terra,t),this.mesh(new Ne(.12,.26,.02),e.woodDark,r,.8,a+.17,t);let l=[],h=[],d=[],u=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[g,f]of u)l.push(Te(new ye(.025,.035,.26,5),g,.62,f)),h.push(Te(new Es(.15,0),g,.82,f,0,0,0,1.1,.8,1));for(let[g,f]of[[.46,-.4],[.3,.55]])d.push(Te(new yt(.09,.62,6),g,.8,f));this.merged(l,e.olive,t),this.merged(h,e.leaf,t),this.merged(d,e.cypress,t);let p=-.12,m=.52;this.merged([Te(new ye(.05,.08,.36,6),p,.66,m),Te(new ye(.13,.07,.1,8),p,.88,m)],e.bronze,t),this.beaconMat=new ae({color:16757051,emissive:16742928,emissiveIntensity:2.4});let x=this.mesh(new yt(.09,.28,6),this.beaconMat,p,1.05,m,t);this.beaconGlowMat=new gt({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:It}),this.mesh(new Ot(.7,.7),this.beaconGlowMat,p,1.06,m+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(Mr(Ln.x),0,vr(Ln.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let s=[];s.push(Te(new Re(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),s.push(Te(new Ne(1.7,.16,.62),0,.3,0)),s.push(Te(new Ne(.12,.7,.1),-1.12,.55,0,0,0,.55)),s.push(Te(new Ne(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(s,e.wood,n);let r=[];r.push(Te(new Ne(1.62,.03,.56),0,.39,0)),r.push(Te(new Ne(1.9,.04,.05),-.02,.4,.34)),r.push(Te(new Ne(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let a=[];a.push(Te(new yt(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),a.push(Te(new Re(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(a,e.bronze,n),this.mesh(new Re(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new Re(.025,5,4),e.black,1.02,.33,.315,n),this.merged([Te(new ye(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([Te(new ye(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new Ot(1.15,.95,6,1),e.sail,0,1.22,.03,n);let c=new Ze;c.position.set(0,.4,-.1),n.add(c);let l=this.warrior(c,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});l.g.rotation.y=Math.PI,this.merged([Te(new xt(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),Te(new xt(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,c);let h=Kn([Te(new ye(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),Te(new Ne(.07,.012,.18),0,0,.66)],!1);for(let d of[1,-1])for(let u=0;u<4;u++){let p=new Ze;p.position.set(-.6+u*.38,.38,d*.33);let m=new P(h,e.woodLight);m.rotation.y=d>0?0:Math.PI,m.rotation.x=d>0?.55:-.55,p.add(m),n.add(p),this.oars.push(p)}for(let d=0;d<3;d++){let u=new gt({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new P(new Ot(.5+d*.2,.5+d*.2),u);p.rotation.x=-Math.PI/2,p.position.set(-1.35-d*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(u)}this.deckGlowMat=new gt({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:It}),this.deckGlow=this.mesh(new Ot(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new Ze;t.name="v12-hercules",t.position.set(Mr(Ef.x),0,vr(Ef.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new Nn(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let s=new Ze;s.position.set(-.05,0,-.55),s.scale.setScalar(1.15),t.add(s);let r=[];r.push(Te(new ye(.055,.045,.42,6),-.08,.21,0)),r.push(Te(new ye(.055,.045,.42,6),.08,.21,.02)),r.push(Te(new ye(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(Te(new Re(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(Te(new Re(.06,6,4),-.17,.78,0)),r.push(Te(new Re(.06,6,4),.17,.78,0)),r.push(Te(new ye(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,s),this.merged([Te(new ye(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,s),this.merged([Te(new Re(.085,7,5),0,.92,.01),Te(new Re(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,s);let a=[];a.push(Te(new Re(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),a.push(Te(new Re(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),a.push(Te(new Re(.025,5,4),-.07,1.06,.02)),a.push(Te(new Re(.025,5,4),.07,1.06,.02)),this.merged(a,e.lion,s);let o=[];for(let u=0;u<9;u++){let p=u/9*Math.PI*2;o.push(Te(new yt(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}o.push(Te(new Ot(.34,.62),0,.5,-.13,.08,0,0)),o.push(Te(new Re(.05,5,4),-.1,.2,-.15)),this.merged(o,e.lionDark,s),this.merged([Te(new ye(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),Te(new ye(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,s);let c=new Ze;c.position.set(.19,.78,0),this.merged([Te(new ye(.045,.038,.32,6),0,-.15,0),Te(new Re(.045,6,4),0,-.32,0)],e.skinDark,c);let l=[];l.push(Te(new ye(.03,.045,.4,6),0,-.5,.02)),l.push(Te(new ye(.085,.05,.42,7),0,-.88,.02));for(let u=0;u<4;u++)l.push(Te(new Re(.025,4,3),Math.cos(u*1.7)*.08,-.8-u*.06,Math.sin(u*1.7)*.08+.02));this.merged(l,e.olive,c),c.rotation.x=-2.2,s.add(c),this.hercArm=c;let h=new Ze;h.position.set(.08,0,.75),t.add(h);let d=[];d.push(Te(new xt(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),d.push(Te(new xt(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),d.push(Te(new Re(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(d,e.hydra,h);for(let u=0;u<5;u++){let p=new Ze,m=-.9+u/4*1.8;p.position.set(Math.sin(m)*.16,.42,-Math.cos(m)*.12),p.rotation.y=m;let x=[];x.push(Te(new ye(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),x.push(Te(new Re(.05,6,4),0,.6,-.14)),p.add(new P(Kn(x,!1),e.hydra));let g=new Ze;g.position.set(0,.62,-.16);let f=[];f.push(Te(new Re(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),f.push(Te(new yt(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),g.add(new P(Kn(f,!1),e.hydra));let M=new Ze;M.position.set(0,-.03,-.02),M.add(new P(Te(new yt(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),g.add(M);let _=[];_.push(Te(new Re(.018,5,4),-.045,.035,-.04)),_.push(Te(new Re(.018,5,4),.045,.035,-.04)),g.add(new P(Kn(_,!1),e.hydraEye)),p.add(g),h.add(p),this.hydraNecks.push(p),this.hydraJaws.push(M)}}update(e,t){let n=e.time,s=1e9,r=1e9;for(let a=0;a<e.balls.length;a++){let o=e.balls[a];if(!(o.dead||o.shooter)){s=o.x,r=o.y;break}}{let a=s-Ql.x,o=r-Ql.y,c=a*a+o*o<12100,l=n%7/7,h=l>.55&&l<.85?1:0,d=c?1:h;this.horseDoorOpen+=(d-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let a=s-jl.x,o=r-jl.y,c=a*a+o*o<14400,h=n*(c?1.7:1)*1.6,d=Math.sin(h),u=Math.max(0,Math.sin(h*2+.6));if(this.achilles.position.z=-.62+Math.max(0,d)*.22,this.hector.position.z=.62-Math.max(0,-d)*.22,this.achilles.rotation.x=Math.max(0,d)*.18,this.hector.rotation.x=Math.max(0,-d)*.18,this.achArm.rotation.x=-1.9+u*1.5,this.hecArm.rotation.x=-.6-u*1.2,this.achilles.rotation.z=Math.sin(h*2)*.05,this.hector.rotation.z=-Math.sin(h*2)*.05,u>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=u,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let m=0;m<this.duelSparks.length;m++){let x=this.duelSparks[m];if(p>=1){x.visible=!1;continue}let g=m/this.duelSparks.length*Math.PI*2;x.visible=!0,x.position.set(-.5+Math.cos(g)*p*.35,.78+Math.sin(g)*p*.3-p*p*.1,Math.sin(g*1.3)*p*.12),this.duelSparkMat[m].opacity=(1-p)*(c?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let a=e.odyssey,o=a?a.x:Ln.x+Math.sin(n*.5)*26,c=a?a.y:Ln.y+Math.cos(n*.37)*10,l=a?a.heading:Math.cos(n*.5)>=0?0:Math.PI,h=a?a.phase:0,d=a?a.rowRate:1,u=a?a.carry:!1;this.ship.position.x=Mr(o),this.ship.position.z=vr(c);let p=Math.cos(l),m=Math.sin(l);this.ship.rotation.y=p>=0?-m*.55:Math.PI+m*.55,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*d;for(let g=0;g<this.oars.length;g++){let f=this.oars[g];f.rotation.z=Math.sin(this.rowPhase+g*.15)*.28,f.rotation.y=Math.cos(this.rowPhase+g*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let x=h===1?1:h===2?.6:.25;for(let g=0;g<this.wake.length;g++)this.wakeMat[g].opacity=x*(.7-g*.18)*(.85+Math.sin(n*6+g)*.15),this.wake[g].rotation.y=-l;this.deckGlowMat.opacity=u?.75+Math.sin(n*10)*.2:0}{let a=Math.sin(n*2.4);this.hercArm.rotation.x=-2+a*.9,this.hercArm.rotation.z=-.3+Math.max(0,-a)*.3;for(let o=0;o<this.hydraNecks.length;o++){let c=this.hydraNecks[o],l=n*1.9+o*1.25;c.rotation.x=-.35+Math.sin(l)*.28-Math.max(0,a)*.12,c.rotation.z=Math.sin(l*.7+o)*.22,this.hydraJaws[o].rotation.x=.15+Math.max(0,Math.sin(l*1.6))*.5}}}};var Hf=.05,wi=i=>(i-420*.5)*Hf,Ri=i=>(i-2500*.5)*Hf;function Wi(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new Oi(s);return a.colorSpace=ln,n&&(a.wrapS=kn,a.wrapT=kn),a}function ws(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function If(){return Wi(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ws(7);for(let r=0;r<70;r++){let a=s()*e,o=s()*t,c=30+s()*90,l=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+l.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(a,o),i.lineTo(a+(s()-.5)*4,o+c),i.stroke(),o+c>t&&(i.beginPath(),i.moveTo(a,o-t),i.lineTo(a,o+c-t),i.stroke())}for(let r=0;r<26;r++){let a=s()*e,o=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(a,o,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function Lf(i,e,t){return Wi(128,128,(n,s,r)=>{let a=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);a.addColorStop(0,i),a.addColorStop(.6,e),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,s,r);let o=ws(11);n.lineWidth=1.4;for(let c=0;c<22;c++){let l=o()*s,h=o()*r,d=4+o()*14;n.strokeStyle="rgba(225,255,250,"+(.18+o()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(l,h,d,d*.45,o()*3,0,Math.PI*1.3),n.stroke()}},!1)}function yE(){return Wi(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ws(23);for(let r=0;r<40;r++){let a=s()*e,o=s()*t,c=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+c+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let l=14+s()*40;i.beginPath(),i.moveTo(a,o),i.quadraticCurveTo(a+l/2,o+(s()-.5)*6,a+l,o),i.stroke(),a+l>e&&(i.beginPath(),i.moveTo(a-e,o),i.lineTo(a+l-e,o),i.stroke())}})}function EE(){return Wi(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function ME(i){return Wi(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function vE(){return Wi(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=ws(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,a=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,a);for(let o=0;o<6;o++)r+=(n()-.5)*30,a+=8+n()*16,i.lineTo(r,a);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function bE(){return Wi(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ws(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let a=s()<.15?2:1;i.fillRect(s()*e,s()*t,a,a)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let a=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,a):i.lineTo(r,a)}i.stroke()})}function _E(){return Wi(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=ws(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var tc=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=EE(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,a){let o=new P(e,t);return o.position.set(n,s,r),a.add(o),o}addMist(e,t,n,s,r,a,o,c,l=.2){for(let h=0;h<s;h++){let d=new gt({map:this.foamTex,color:o,transparent:!0,opacity:c,depthWrite:!1,blending:It}),u=new P(new Ot(1,1),d);u.position.set(e,t,n),this.scene.add(u),this.mist.push({mesh:u,mat:d,base:new G(e+(h-(s-1)/2)*r*.45,t,n),phase:h/s,rise:a,size:r,drift:l})}}buildPoseidonFountain(){let e=new Ze,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(wi(t),0,Ri(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new ae({color:15328212,roughness:.42,metalness:.03}),r=new ae({color:13222576,roughness:.6,metalness:.03}),a=new ae({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),o=new ae({color:4147017,roughness:.95,flatShading:!0}),c=new ae({color:12159548,roughness:.32,metalness:.9}),l=new ae({color:15122261,roughness:.25,metalness:.95}),h=new ae({color:14674404,roughness:.4,metalness:.03}),d=-1.55,u=new P(new Ne(1.9,3.6,.7),a);u.position.set(.05,1.8,d),e.add(u);let p=ws(17);for(let Fe=0;Fe<9;Fe++){let Y=new P(new Wn(.28+p()*.22,0),Fe%2?o:a);Y.position.set(-.8+p()*1.7,.3+p()*3.1,d+.3+p()*.12),Y.rotation.set(p()*3,p()*3,p()*3),e.add(Y)}let m=new P(new Ne(2.05,.22,.85),r);m.position.set(.05,3.62,d),e.add(m);let x=If();x.repeat.set(1,1.6);let g=new gt({map:x,transparent:!0,opacity:.9,depthWrite:!1}),f=new P(new Ot(.95,2.75),g);f.position.set(.05,2.05,d+.37),e.add(f);let M=If();M.repeat.set(.6,1.4);for(let Fe of[-.62,.72]){let Y=new P(new Ot(.26,2.2),new gt({map:M,transparent:!0,opacity:.72,depthWrite:!1}));Y.position.set(Fe,1.8,d+.38),e.add(Y)}this.anim.push(Fe=>{x.offset.y=Fe*.85%1,M.offset.y=Fe*.7%1});let _=Lf("#d8fffa","#3fd6d0","#0f7f96"),E=new ae({map:_,emissive:2086607,emissiveMap:_,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),S=new P(new Nn(1,28),E);S.rotation.x=-Math.PI/2,S.scale.set(1,.62,1),S.position.set(.05,.035,d+.95),e.add(S);let b=new P(new xt(.98,.07,6,28),o);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(S.position),e.add(b),this.anim.push(Fe=>{_.offset.x=Math.sin(Fe*.6)*.04,_.offset.y=Fe*.08%1,E.emissiveIntensity=.5+Math.sin(Fe*2.3)*.12+this.splash*.8}),this.addMist(wi(t)+.05,.25,Ri(n)+d+.55,4,.55,.55,14679295,.55,.25),this.addMist(wi(t)+.05,.2,Ri(n)+d+.9,3,.7,.9,12580095,.28,.3);let y=0,v=.55,L=new P(new ye(.92,.8,.3,24),s);L.position.set(y,.15,v),e.add(L);let T=new P(new xt(.9,.06,8,28),r);T.rotation.x=Math.PI/2,T.position.set(y,.3,v),e.add(T);let k=Lf("#e6fffb","#49d8e6","#1689b5"),B=new ae({map:k,emissive:2279648,emissiveMap:k,emissiveIntensity:.6,roughness:.1,metalness:.1}),D=new P(new Nn(.84,24),B);D.rotation.x=-Math.PI/2,D.position.set(y,.305,v),e.add(D),this.anim.push(Fe=>{k.rotation=Fe*.25,B.emissiveIntensity=.55+Math.sin(Fe*3.1)*.12+this.splash*.9}),this.fountainGlow=B;let q=new P(new ye(.2,.28,.75,12),s);q.position.set(y,.66,v),e.add(q);let I=new P(new ye(.56,.34,.2,22),s);I.position.set(y,1.1,v),e.add(I);let O=new P(new xt(.55,.045,8,24),r);O.rotation.x=Math.PI/2,O.position.set(y,1.2,v),e.add(O);let V=new P(new Nn(.5,22),B);V.rotation.x=-Math.PI/2,V.position.set(y,1.205,v),e.add(V);let U=new P(new ye(.2,.24,.22,12),r);U.position.set(y,1.3,v),e.add(U);let Z=new gt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:It});for(let Fe=0;Fe<4;Fe++){let Y=Fe/4*Math.PI*2+Math.PI/4,J=y+Math.cos(Y)*.5,ue=v+Math.sin(Y)*.5,de=y+Math.cos(Y)*.78,te=v+Math.sin(Y)*.78,me=new ki(new G(J,1.18,ue),new G((J+de)/2+Math.cos(Y)*.12,1.05,(ue+te)/2+Math.sin(Y)*.12),new G(de,.33,te)),W=new P(new $n(me,10,.028,5,!1),Z);e.add(W)}this.anim.push(Fe=>{Z.opacity=.6+Math.sin(Fe*7)*.12+this.splash*.25});for(let Fe=0;Fe<3;Fe++){let Y=Math.PI*.5+(Fe-1)*.95,J=y+Math.cos(Y)*.9,ue=v+Math.sin(Y)*.9,de=new P(new Re(.1,8,6),c);de.scale.set(1,.85,1.25),de.position.set(J,.4,ue),e.add(de);let te=new P(new yt(.06,.14,6),c);te.position.set(J+Math.cos(Y)*.1,.37,ue+Math.sin(Y)*.1),te.rotation.z=-Math.cos(Y)*Math.PI/2,te.rotation.x=Math.sin(Y)*Math.PI/2,e.add(te);let me=new ki(new G(J+Math.cos(Y)*.15,.37,ue+Math.sin(Y)*.15),new G(J+Math.cos(Y)*.34,.42,ue+Math.sin(Y)*.34),new G(J+Math.cos(Y)*.42,.02,ue+Math.sin(Y)*.42));e.add(new P(new $n(me,8,.022,5,!1),Z))}let Q=new Ze;Q.position.set(y,1.41,v),Q.rotation.y=.35,e.add(Q);for(let Fe of[-1,1]){let Y=new P(new en(.065,.34,3,8),h);Y.position.set(Fe*.075,.24,Fe*.02),Q.add(Y)}let he=new P(new ye(.13,.2,.42,10),h);he.position.y=.5,Q.add(he);let Me=new P(new ye(.16,.13,.36,10),h);Me.position.y=.86,Q.add(Me);let we=new P(new xt(.15,.045,6,14,Math.PI*1.2),r);we.position.set(0,.98,0),we.rotation.set(Math.PI/2.3,0,.6),Q.add(we);let ne=new P(new xt(.135,.02,6,14),l);ne.rotation.x=Math.PI/2,ne.position.y=.7,Q.add(ne);let fe=new P(new en(.045,.3,3,6),h);fe.position.set(.2,1,.02),fe.rotation.z=-.35,Q.add(fe);let Ie=new P(new en(.045,.28,3,6),h);Ie.position.set(-.2,.86,.04),Ie.rotation.z=.5,Q.add(Ie);let Xe=new P(new Re(.105,10,8),h);Xe.position.y=1.15,Q.add(Xe);let Ae=new P(new yt(.085,.24,8),r);Ae.position.set(0,1.02,.06),Ae.rotation.x=Math.PI,Q.add(Ae);let Be=new P(new Re(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);Be.position.y=1.17,Q.add(Be);let nt=new P(new ye(.1,.1,.05,10),l);nt.position.y=1.26,Q.add(nt);for(let Fe=0;Fe<5;Fe++){let Y=Fe/5*Math.PI*2,J=new P(new yt(.018,.07,4),l);J.position.set(Math.cos(Y)*.09,1.31,Math.sin(Y)*.09),Q.add(J)}let Je=new P(new ye(.018,.018,1.75,6),c);Je.position.set(.28,.95,.05),Q.add(Je);let et=new P(new Ne(.22,.025,.025),l);et.position.set(.28,1.72,.05),Q.add(et);for(let Fe of[-.1,0,.1]){let Y=new P(new ye(.012,.012,Fe===0?.26:.2,5),l);Y.position.set(.28+Fe,1.72+(Fe===0?.13:.1),.05),Q.add(Y);let J=new P(new yt(.022,.07,5),l);J.position.set(.28+Fe,1.72+(Fe===0?.29:.23),.05),Q.add(J)}Q.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new Ze;e.position.set(wi(118),0,Ri(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=yE(),this.styxTex.repeat.set(1.5,1);let t=new ae({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new P(new Ot(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new gt({color:9071871,transparent:!0,opacity:.35,blending:It,depthWrite:!1});for(let D of[-1,1]){let q=new P(new Ot(3.3,.06),s);q.rotation.x=-Math.PI/2,q.position.set(0,.03,D*.53),e.add(q)}this.anim.push(D=>{this.styxTex.offset.x=-(D*.06)%1,t.emissiveIntensity=.7+Math.sin(D*1.7)*.15}),this.addMist(wi(74),.12,Ri(2464),4,.6,.7,10485728,.22,.35);let r=new Ze;e.add(r),this.charonBoat=r;let a=new ae({map:_E(),color:9074016,roughness:.85,metalness:.02}),o=new ae({color:2365971,roughness:.9}),c=new ae({color:3816e3,roughness:.5,metalness:.8}),l=new P(new Re(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);l.scale.set(2.3,.62,.78),l.position.y=.3,r.add(l);let h=new P(new Re(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);h.scale.set(2.2,.5,.66),h.position.y=.33,r.add(h);let d=new P(new xt(.5,.035,6,28),o);d.rotation.x=Math.PI/2,d.scale.set(2.3,.78,1),d.position.y=.3,r.add(d);let u=new P(new xt(.28,.035,6,12,Math.PI*.7),a);u.position.set(1.02,.3,0),u.rotation.z=-Math.PI*.25,r.add(u);let p=new P(new ye(.03,.04,.35,6),a);p.position.set(-1.08,.42,0),r.add(p);let m=ME("150,255,170"),x=new P(new Ot(.7,.7),new gt({map:m,transparent:!0,depthWrite:!1,blending:It}));x.position.set(1.2,.62,0),r.add(x),this.lanternMat=new ae({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let g=new P(new ye(.055,.07,.13,6),this.lanternMat);g.position.set(1.2,.5,0),r.add(g);let f=new P(new yt(.075,.06,6),c);f.position.set(1.2,.59,0),r.add(f);let M=new P(new ye(.008,.008,.12,4),c);M.position.set(1.2,.67,0),r.add(M);let _=new ae({color:1841186,roughness:.9}),E=new ae({color:14209728,roughness:.6}),S=new Ze;S.position.set(-.78,.3,0),r.add(S);let b=new P(new ye(.1,.2,.62,8),_);b.position.y=.31,S.add(b);let y=new P(new Re(.13,10,8,0,Math.PI*2,0,Math.PI*.7),_);y.position.y=.7,S.add(y);let v=new P(new Re(.075,8,6),E);v.position.set(.05,.66,0),S.add(v);let L=new gt({color:10354623});for(let D of[-1,1]){let q=new P(new Re(.016,5,4),L);q.position.set(.11,.68,D*.03),S.add(q)}let T=new P(new ye(.016,.02,1.7,6),a);T.position.set(.12,.55,.16),T.rotation.z=.28,T.rotation.x=-.12,S.add(T);let k=new gt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:It}),B=new gt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:It});for(let D=0;D<4;D++){let q=new Ze,I=-.42+D*.3;q.position.set(I,.26,D%2?.1:-.1);let O=new P(new yt(.12,.36,8),k);O.position.y=.18,q.add(O);let V=new P(new Re(.07,8,6),B);V.position.y=.38,q.add(V),r.add(q),this.souls.push(q)}this.anim.push(D=>{let q=Math.sin(D*.35);r.position.x=q*.75,r.position.y=.04+Math.sin(D*1.6)*.025,r.rotation.z=Math.cos(D*1.6)*.035,r.rotation.x=Math.sin(D*1.1)*.05,r.rotation.y=Math.cos(D*.35)*.08,x.quaternion.copy(this.camera.quaternion),x.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(D*9)*.25+Math.sin(D*23)*.12;for(let I=0;I<this.souls.length;I++){let O=this.souls[I];O.position.y=.26+Math.sin(D*2.2+I*1.3)*.035,O.rotation.z=Math.sin(D*1.4+I)*.08}S.rotation.z=Math.sin(D*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new ae({color:5919050,roughness:.95,flatShading:!0}),t=new ae({color:14998731,roughness:.45}),n=new ae({color:11039802,roughness:.38,metalness:.85}),s=new ae({color:14726734,roughness:.28,metalness:.95}),r=(a,o,c)=>{let l=new P(new Wn(c,0),o);l.scale.set(1,.55,.8),l.position.y=.25,a.add(l)};{let a=new Ze;a.position.set(wi(58),0,Ri(1110)),a.rotation.y=.9,a.scale.setScalar(1.15),this.scene.add(a),r(a,e,.75);let o=new Ze;o.position.y=.45,a.add(o);let c=new P(new en(.11,.45,3,8),n);c.rotation.x=Math.PI/2,c.position.set(-.16,.12,-.12),o.add(c);let l=new P(new en(.12,.36,3,8),n);l.position.set(.17,.3,.2),l.rotation.x=-.2,o.add(l);let h=new P(new en(.1,.34,3,8),n);h.position.set(.17,.25,.42),o.add(h);let d=new P(new ye(.24,.27,.26,10),t);d.position.y=.62,o.add(d);let u=new P(new ye(.34,.24,.7,10),n);u.position.set(0,1.08,.02),u.rotation.x=.18,o.add(u);let p=new P(new Re(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),o.add(p);for(let y of[-1,1]){let v=new P(new en(.1,.42,3,8),n);v.position.set(y*.4,1.5,.02),v.rotation.z=y*.35,o.add(v);let L=new P(new en(.085,.4,3,8),n);L.position.set(y*.36,1.95,.1),L.rotation.x=-.25,o.add(L)}let m=new P(new Re(.17,10,8),n);m.position.set(0,1.62,.12),m.rotation.x=-.35,o.add(m);let x=new P(new yt(.11,.26,7),t);x.position.set(0,1.46,.24),x.rotation.x=Math.PI,o.add(x);let g=new P(new Re(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);g.position.set(0,1.65,.1),o.add(g);let f=new Ze;f.position.set(0,2.55,.08),o.add(f),this.atlasGlobe=f;let M=bE(),_=new P(new Re(.52,20,14),new ae({map:M,emissive:7314687,emissiveMap:M,emissiveIntensity:.9,roughness:.3}));f.add(_);let E=new gt({color:16767352,transparent:!0,opacity:.85,blending:It,depthWrite:!1}),S=new P(new xt(.72,.018,6,40),E);S.rotation.x=Math.PI/2.4,f.add(S);let b=new P(new xt(.64,.012,6,40),new gt({color:10475775,transparent:!0,opacity:.7,blending:It,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,f.add(b),this.anim.push(y=>{_.rotation.y=y*.35,S.rotation.z=y*.5,b.rotation.z=-y*.4,o.position.y=.45+Math.sin(y*1.1)*.02})}{let a=new Ze;a.position.set(wi(322),0,Ri(2196)),a.scale.setScalar(1.45),a.rotation.y=-1,this.scene.add(a),this.kronos=a;let o=new ae({color:2038306,roughness:.35,metalness:.3}),c=new ae({color:5914404,roughness:.45,metalness:.8});r(a,new ae({color:2893356,roughness:.95,flatShading:!0}),.8);let l=new Ze;l.position.y=.45,a.add(l);for(let b of[-1,1]){let y=new P(new en(.13,.75,3,8),c);y.position.set(b*.17,.5,0),l.add(y)}let h=new P(new ye(.28,.42,.9,10),o);h.position.y=.75,l.add(h);let d=new P(new ye(.36,.27,.75,10),c);d.position.y=1.45,l.add(d);let u=new P(new Re(.34,10,8),c);u.scale.set(1.25,.6,.8),u.position.y=1.75,l.add(u);let p=new P(new Re(.18,10,8),c);p.position.set(0,2.05,.03),l.add(p);let m=new P(new yt(.13,.38,7),o);m.position.set(0,1.84,.14),m.rotation.x=Math.PI,l.add(m);let x=new P(new ye(.17,.18,.1,8),s);x.position.y=2.22,l.add(x);for(let b=0;b<6;b++){let y=b/6*Math.PI*2,v=new P(new yt(.035,.16,4),s);v.position.set(Math.cos(y)*.16,2.33,Math.sin(y)*.16),l.add(v)}let g=new P(new en(.1,.6,3,8),c);g.position.set(.46,1.45,.12),g.rotation.x=-.5,l.add(g);let f=new P(new en(.1,.6,3,8),c);f.position.set(-.44,1.4,.1),f.rotation.x=-.35,l.add(f);let M=new P(new ye(.035,.04,3,6),new ae({color:3811868,roughness:.8}));M.position.set(.5,1.55,.38),M.rotation.z=-.08,l.add(M);let _=new ki(new G(.5,3,.38),new G(-.2,3.35,.38),new G(-.95,2.75,.38)),E=new P(new $n(_,14,.055,5,!1),new ae({color:13225170,roughness:.22,metalness:.95}));E.scale.z=.35,l.add(E);let S=new gt({color:16734778});for(let b of[-1,1]){let y=new P(new Re(.025,5,4),S);y.position.set(b*.06,2.07,.19),l.add(y)}this.anim.push(b=>{l.rotation.z=Math.sin(b*.8)*.025,l.scale.y=1+Math.sin(b*1.3)*.012,M.rotation.x=Math.sin(b*.8)*.03})}{let a=new Ze;a.position.set(wi(320),0,Ri(880)),a.scale.setScalar(1.45),a.rotation.y=-1.1,this.scene.add(a),this.hyperion=a;let o=vE();this.lavaMat=new ae({map:o,color:11575448,emissive:16734740,emissiveMap:o,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let c=this.lavaMat;r(a,c,.85);let l=new Ze;l.position.y=.4,a.add(l);for(let m of[-1,1]){let x=new P(new ye(.16,.2,.9,7),c);x.position.set(m*.2,.45,0),l.add(x)}let h=new P(new ye(.42,.3,.95,7),c);h.position.y=1.35,l.add(h);for(let m of[-1,1]){let x=new P(new ye(.12,.15,.95,6),c);x.position.set(m*.55,1.35,.05),x.rotation.z=m*.55,l.add(x);let g=new P(new Wn(.16,0),c);g.position.set(m*.8,.95,.1),l.add(g)}let d=new P(new Wn(.22,0),c);d.position.y=2.05,l.add(d);let u=new gt({color:16757306});for(let m=0;m<7;m++){let x=-Math.PI*.1+m/6*Math.PI*1.2,g=new P(new yt(.035,.28,4),u);g.position.set(Math.cos(x)*.26,2.1+Math.sin(x)*.26,-.02),g.rotation.z=x-Math.PI/2,l.add(g)}let p=new gt({color:16769162});for(let m of[-1,1]){let x=new P(new Re(.03,5,4),p);x.position.set(m*.07,2.07,.2),l.add(x)}this.anim.push(m=>{l.position.y=.4+Math.sin(m*.7)*.05,l.rotation.x=Math.sin(m*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(m*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new sn;spartanPart=new Pt;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new ae({color:12158268,roughness:.34,metalness:.9}),t=new ae({color:10688027,roughness:.8,side:Dt}),n=new ae({color:9071173,roughness:.55,metalness:.35}),s=Wi(64,64,(f,M,_)=>{f.fillStyle="#b9853c",f.fillRect(0,0,M,_);let E=f.createRadialGradient(M/2,_/2,2,M/2,_/2,M/2);E.addColorStop(0,"#e2b25a"),E.addColorStop(1,"#8a5e24"),f.fillStyle=E,f.beginPath(),f.arc(M/2,_/2,M/2-2,0,Math.PI*2),f.fill(),f.strokeStyle="#7a1418",f.lineWidth=6,f.lineCap="round",f.beginPath(),f.moveTo(M*.5,_*.22),f.lineTo(M*.28,_*.78),f.stroke(),f.beginPath(),f.moveTo(M*.5,_*.22),f.lineTo(M*.72,_*.78),f.stroke()},!1);this.spartanShieldMat=new ae({map:s,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(f,M,_,E,S=0,b=0,y=0)=>{let v=f.index?f.toNonIndexed():f,L=new Pt().compose(new G(M,_,E),new Dn().setFromEuler(new Vn(S,b,y)),new G(1,1,1));return v.applyMatrix4(L),v},a=Kn([r(new ye(.045,.04,.36,5),-.06,.18,0),r(new ye(.045,.04,.36,5),.06,.18,0),r(new ye(.13,.1,.32,6),0,.62,0),r(new Re(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new ye(.084,.078,.1,7,1,!0),0,.8,0)],!1),o=Kn([r(new ye(.1,.14,.16,6),0,.4,0),r(new Ot(.26,.62),0,.46,-.12,.08,0,0),r(new Ne(.04,.07,.22),0,.98,-.01),r(new xt(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),c=Kn([r(new ye(.21,.21,.03,10),0,0,0)],!1),l=Kn([r(new ye(.012,.012,1.25,4),0,.35,0),r(new yt(.028,.12,4),0,1.03,0)],!1),h=[a,o,c,l],d=[e,t,this.spartanShieldMat,n],u=["bronze","crimson","shield","spear"];for(let f=0;f<4;f++){let M=new nr(h[f],d[f],300);M.name="spartan300-"+u[f],M.frustumCulled=!0,M.castShadow=!1,M.receiveShadow=!1,M.instanceMatrix.setUsage(zl),this.scene.add(M),this.spartanMeshes.push(M)}for(let f=0;f<4;f++)this.spartanLocal.push([]);for(let f of[-1,1])for(let M=0;M<4;M++){let _=new sn;M===2&&(_.position.set(0,.55,.2),_.rotation.set(Math.PI/2,0,0)),M===3&&(_.position.set(f<0?.14:-.14,.55,.02),_.rotation.set(-.12,0,f<0?-.42:.42)),_.updateMatrix(),this.spartanLocal[M].push(_.matrix.clone())}let p=5,m=30,x=1500,g=1904;for(let f of[-1,1])for(let M=0;M<p;M++)for(let _=0;_<m;_++){let E=f<0?27+M*11:367-M*11,S=x+(_+M%2*.5)*((g-x)/m);this.spartanRoot.push({x:E,y:S,side:f,rank:M,phase:_*.37+M*.9+(f>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let f of this.spartanMeshes)f.computeBoundingSphere(),f.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(f=>({name:f.name,count:f.count})),left:this.spartanRoot.filter(f=>f.side<0).length,right:this.spartanRoot.filter(f=>f.side>0).length}}arrowMesh;arrows=[];arrowDummy=new sn;arrowDir=new G;arrowUp=new G(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new sn;spearObj=new sn;buildArrows(){let t=new ye(.045,.045,1.15,5).toNonIndexed(),n=new yt(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let s=new Ot(.16,.28).toNonIndexed();s.translate(0,-.46,0);let r=s.clone();r.rotateY(Math.PI/2);let a=Kn([t,n,s,r],!1),o=a.getAttribute("position"),c=new Float32Array(o.count*3),l=new ze(3810838),h=new ze(16761434),d=new ze(12852772),u=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let x=0;x<o.count;x++){let g=x<u?l:x<u+p?h:d;c[x*3]=g.r,c[x*3+1]=g.g,c[x*3+2]=g.b}a.setAttribute("color",new cn(c,3));let m=new ae({vertexColors:!0,roughness:.6,side:Dt,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new nr(a,m,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(zl),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let x=0;x<32;x++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(x,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let s=this.arrows[n];if(s.active)continue;let r=t%2===0,a=t*37%11/10-.5,o=e-40+a*150+(r?0:25);s.active=!0,s.t=-t*.045,s.dur=.95+t%3*.08,s.x0=r?40:354,s.x1=r?350:44,s.y0=o,s.z0=1.3,s.z1=.35,s.h=3.4+t%4*.35,s.y1=o-70-a*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let s=0;s<this.arrows.length;s++){let r=this.arrows[s];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let a=r.t/r.dur;if(a>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let o=r.y1,c=u=>wi(r.x0+(r.x1-r.x0)*u),l=u=>Ri(r.y0+(o-r.y0)*u),h=u=>r.z0+(r.z1-r.z0)*u+r.h*4*u*(1-u),d=Math.min(1,a+.02);this.arrowDir.set(c(d)-c(a),h(d)-h(a),l(d)-l(a)).normalize(),t.position.set(c(a),h(a),l(a)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,s=1/60){let r=this.spartanDummy,a=1.55,o=0,c=1700;for(let x of t)x.dead||x.y>1500&&x.y<1930&&(x.x<110||x.x>284)&&(o=1,c=x.y);this.shellTimer+=s;let l=this.shellTimer%11<3.2?1:0,h=Math.max(o,l,n>.05?1:0),d=this.shellAmt;this.shellAmt+=(h-this.shellAmt)*Math.min(1,s*5),this.arrowVolleyCd-=s,h>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(o?c:1700),this.arrowVolleyCd=1.35);let u=this.shellAmt,p=this.shieldObj,m=this.spearObj;for(let x=0;x<this.spartanRoot.length;x++){let g=this.spartanRoot[x],f=0;for(let B of t){if(B.dead||!(g.side<0?B.x<120:B.x>274))continue;let q=g.y-B.y,I=Math.exp(-(q*q)/9800);I>f&&(f=I)}f*=.55+.45*o;let M=Math.sin(e*1.8+g.phase*.15),_=g.side<0?1:-1,E=f*(1-g.rank*.12),S=g.rank===4,b=S?u*.22:u*.05;r.position.set(wi(g.x+_*E*7),M*.012+E*.05,Ri(g.y-E*9)),r.rotation.set(-E*.32,g.side<0?Math.PI/2:-Math.PI/2,_*M*.02),r.scale.set(a,a*(1+M*.015)*(1-b),a),r.updateMatrix();let y=g.side<0?0:1;for(let B=0;B<2;B++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[B][y]),this.spartanMeshes[B].setMatrixAt(x,this.spartanPart);S?(p.position.set(0,.55-u*.04,.2+u*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+u*.12)):(p.position.set(0,.55+u*.62,.2-u*.18),p.rotation.set(Math.PI/2-u*(Math.PI/2),0,0),p.scale.setScalar(1+u*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(x,this.spartanPart);let v=e*11-g.y*.02+g.rank*.6,L=Math.max(u,f)*Math.max(0,Math.sin(v)),T=L*L,k=g.side<0?.14:-.14;m.position.set(k,.55+T*.02,.02+T*.42),m.rotation.set(-.12-(1-u)*0+u*1.25-T*.1,0,(B=>B<0?-.42*(1-u):.42*(1-u))(g.side)),m.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,m.matrix),this.spartanMeshes[3].setMatrixAt(x,this.spartanPart)}for(let x of this.spartanMeshes)x.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(o*.25,n,u*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(s)}update(e,t,n=0){let s=e.time;for(let a of this.anim)a(s,t);for(let a of this.mist){let o=(s*.35+a.phase)%1;a.mesh.position.set(a.base.x+Math.sin(s*.9+a.phase*6)*a.drift,a.base.y+o*a.rise,a.base.z);let c=a.size*(.6+o*.8);a.mesh.scale.set(c,c,1),a.mesh.quaternion.copy(this.camera.quaternion);let l=Math.sin(o*Math.PI);a.mat.opacity=l*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let a of e.balls)a.dead||Math.abs(a.y-this.fountainPos.y)<90&&a.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(s,e.balls,n,t)}};var Nf=.05,_r=i=>(i-420*.5)*Nf,Vh=i=>(i-2500*.5)*Nf;function SE(i){let e=i.toLowerCase();return e.includes("shade")?"shade":e.includes("cerberus")||e.includes("hound")?"hound":e.includes("serpent")||e.includes("hydra")?"serpent":e.includes("cyclops")?"cyclops":e.includes("harpy")?"harpy":e.includes("bull")||e.includes("minotaur")||e.includes("talos")?"bull":e.includes("gorgon")||e.includes("medusa")?"gorgon":e.includes("titan")?"brute":"guardian"}var TE=[8084735,3127039,16730666,16769658,16758579,13162751,16742938,10473727,14191871,16773536],Df=6,nc=class{scene;root=new Ze;slots=[];flashMat;gSphere=new Re(1,14,10);gSphereLo=new Re(1,10,8);gCone=new yt(1,1,8);gCyl=new ye(1,1,1,10);gBox=new Ne(1,1,1);gRing=new oa(.78,1,28);gate=new Ze;gateBarrier;gateBarrierMat;gateGoldMat;gateShards=[];gateWasOpen=!1;gateOpenAnim=0;heroAura;heroAuraMat;heroRing;heroRingMat;heroMat;tail=[];tailMats=[];hist=[];onEnemyDeath=null;onGateShatter=null;constructor(e){this.scene=e,this.scene.add(this.root),this.root.visible=!1,this.flashMat=new gt({color:16777215,toneMapped:!1});for(let t=0;t<Df;t++)this.slots.push(this.buildMonster());this.buildGate(),this.buildHero()}mkPart(e,t,n,s,r,a,o,c,l,h,d=0,u=0,p=0){let m=new P(t,n);return m.position.set(r,a,o),m.scale.set(c,l,h),m.rotation.set(d,u,p),m.castShadow=!1,m.receiveShadow=!1,e.add(m),s.push({mesh:m,base:n}),m}buildMonster(){let e=new Ze;e.visible=!1,this.root.add(e);let t=[],n=new ae({color:6975632,roughness:.5,metalness:.2,emissive:new ze(2236996),emissiveIntensity:.45}),s=new ae({color:14201434,roughness:.35,metalness:.7,emissive:new ze(5913096),emissiveIntensity:.5}),r=new gt({color:16726843,toneMapped:!1}),a=new ae({color:10475775,roughness:.4,metalness:0,emissive:new ze(5224703),emissiveIntensity:1.8,transparent:!0,opacity:.86,depthWrite:!1}),o=this.mkPart.bind(this),c=new gt({color:16731498,transparent:!0,opacity:.7,blending:It,depthWrite:!1,toneMapped:!1,side:Dt}),l=new P(this.gRing,c);l.rotation.x=-Math.PI/2,l.position.y=.06,e.add(l);let h=new Ze;o(h,this.gCone,a,t,0,.75,0,.62,1.5,.62),o(h,this.gSphere,a,t,0,1.45,0,.46,.5,.46),o(h,this.gSphereLo,r,t,-.16,1.5,.38,.08,.1,.06),o(h,this.gSphereLo,r,t,.16,1.5,.38,.08,.1,.06),o(h,this.gCone,a,t,-.5,.95,0,.16,.7,.16,0,0,.9),o(h,this.gCone,a,t,.5,.95,0,.16,.7,.16,0,0,-.9),e.add(h);let d=new Ze;o(d,this.gSphere,n,t,0,.72,-.1,.55,.46,.85);for(let[B,D]of[[-.32,.42],[.32,.42],[-.32,-.6],[.32,-.6]])o(d,this.gCyl,n,t,B,.3,D,.12,.6,.12);o(d,this.gCone,n,t,0,1,-.95,.1,.8,.1,-.9,0,0);let u=(B,D,q,I,O)=>{o(B,this.gSphere,n,t,D,q,I,.34*O,.32*O,.36*O),o(B,this.gBox,n,t,D,q-.08*O,I+.36*O,.34*O,.2*O,.42*O),o(B,this.gCone,s,t,D-.2*O,q+.32*O,I-.05*O,.1*O,.34*O,.08*O),o(B,this.gCone,s,t,D+.2*O,q+.32*O,I-.05*O,.1*O,.34*O,.08*O),o(B,this.gSphereLo,r,t,D-.14*O,q+.06*O,I+.3*O,.06*O,.06*O,.05*O),o(B,this.gSphereLo,r,t,D+.14*O,q+.06*O,I+.3*O,.06*O,.06*O,.05*O)},p=new Ze;u(p,0,1.05,.72,1),d.add(p);let m=new Ze;u(m,0,1.2,.72,1),u(m,-.52,1.02,.6,.85),u(m,.52,1.02,.6,.85),d.add(m),e.add(d);let x=new Ze,g=new P(new xt(.62,.2,8,20),n);g.rotation.x=Math.PI/2,g.position.y=.22,x.add(g),t.push({mesh:g,base:n});let f=new P(new xt(.4,.17,8,18),n);f.rotation.x=Math.PI/2,f.position.y=.52,x.add(f),t.push({mesh:f,base:n});let M=[],_=(B,D)=>{let q=new Ze;o(q,this.gCyl,n,t,B*.5,1.05,.05,.15,1.1,.15,.1,0,-D),o(q,this.gSphere,n,t,B,1.62,.18,.26,.22,.4),o(q,this.gCone,s,t,B,1.86,.02,.12,.3,.12,-.3,0,0),o(q,this.gSphereLo,r,t,B-.12,1.68,.46,.06,.06,.05),o(q,this.gSphereLo,r,t,B+.12,1.68,.46,.06,.06,.05),x.add(q),M.push(q)};_(0,0),_(-.62,.45),_(.62,-.45),_(-1.05,.8),_(1.05,-.8),e.add(x);let E=B=>{let D=new Ze;return o(D,this.gCyl,n,t,-.26*B,.38,0,.17*B,.76,.17*B),o(D,this.gCyl,n,t,.26*B,.38,0,.17*B,.76,.17*B),o(D,this.gCyl,n,t,0,1.12,0,.5*B,.85,.36*B),o(D,this.gSphere,n,t,-.62*B,1.42,0,.24*B,.24*B,.24*B),o(D,this.gSphere,n,t,.62*B,1.42,0,.24*B,.24*B,.24*B),o(D,this.gCyl,n,t,-.66*B,1,.12,.15*B,.7,.15*B,.3,0,.15),o(D,this.gCyl,n,t,.66*B,1,.12,.15*B,.7,.15*B,.3,0,-.15),e.add(D),D},S=E(1.15);o(S,this.gSphere,n,t,0,1.82,.02,.36,.36,.34),o(S,this.gSphereLo,r,t,0,1.86,.32,.13,.13,.06),o(S,this.gCyl,s,t,.95,1,.2,.12,1.7,.12,.2,0,0);let b=E(1.3);o(b,this.gSphere,n,t,0,1.95,.02,.36,.38,.34),o(b,this.gSphereLo,r,t,-.13,1.98,.32,.06,.06,.05),o(b,this.gSphereLo,r,t,.13,1.98,.32,.06,.06,.05),o(b,this.gBox,s,t,0,1.5,.42,.9,.18,.08);let y=E(1);o(y,this.gSphere,n,t,0,1.78,.02,.3,.32,.3),o(y,this.gSphere,s,t,0,1.86,0,.33,.3,.33),o(y,this.gBox,s,t,0,2.12,0,.08,.26,.5),o(y,this.gSphereLo,r,t,-.1,1.78,.29,.05,.05,.04),o(y,this.gSphereLo,r,t,.1,1.78,.29,.05,.05,.04);let v=new P(new ye(.42,.42,.08,16),s);v.rotation.x=Math.PI/2,v.position.set(-.78,1,.42),y.add(v),t.push({mesh:v,base:s}),o(y,this.gCyl,s,t,.8,1.25,.3,.05,1.9,.05,.1,0,0);let L=E(.85);o(L,this.gSphere,n,t,0,1.7,.02,.3,.32,.3),o(L,this.gSphereLo,r,t,-.1,1.72,.28,.06,.06,.05),o(L,this.gSphereLo,r,t,.1,1.72,.28,.06,.06,.05);for(let B=0;B<6;B++){let D=B/6*Math.PI*2;o(L,this.gCone,s,t,Math.cos(D)*.3,1.95,Math.sin(D)*.3-.05,.07,.42,.07,Math.sin(D)*.6,0,-Math.cos(D)*.6)}let T=new Ze;o(T,this.gSphere,n,t,0,.95,-.15,.6,.55,.95);for(let[B,D]of[[-.36,.45],[.36,.45],[-.36,-.7],[.36,-.7]])o(T,this.gCyl,n,t,B,.36,D,.15,.72,.15);o(T,this.gSphere,n,t,0,1.25,.78,.36,.36,.42),o(T,this.gBox,n,t,0,1.08,1.12,.36,.26,.36),o(T,this.gCone,s,t,-.42,1.5,.72,.09,.6,.09,0,0,1),o(T,this.gCone,s,t,.42,1.5,.72,.09,.6,.09,0,0,-1),o(T,this.gSphereLo,r,t,-.18,1.32,1.1,.06,.06,.05),o(T,this.gSphereLo,r,t,.18,1.32,1.1,.06,.06,.05),e.add(T);let k=new Ze;return o(k,this.gCone,n,t,0,.8,0,.36,1.3,.36),o(k,this.gSphere,n,t,0,1.55,.05,.26,.28,.26),o(k,this.gSphereLo,r,t,-.09,1.58,.27,.05,.05,.04),o(k,this.gSphereLo,r,t,.09,1.58,.27,.05,.05,.04),o(k,this.gCone,s,t,0,1.5,.32,.06,.26,.06,Math.PI/2,0,0),o(k,this.gBox,n,t,-.75,1.35,-.1,1.1,.06,.5,0,0,.45),o(k,this.gBox,n,t,.75,1.35,-.1,1.1,.06,.5,0,0,-.45),e.add(k),{group:e,parts:t,shade:h,hound:d,serpent:x,cyclops:S,harpy:k,bull:T,gorgon:L,brute:b,guardian:y,heads3:m,heads1:p,serpentHeads:M,ring:l,ringMat:c,bodyMat:n,accentMat:s,eyeMat:r,shadeMat:a,lastId:-1,wasAlive:!1}}buildGate(){this.root.add(this.gate),this.gateGoldMat=new ae({color:15777866,roughness:.25,metalness:.85,emissive:new ze(9067016),emissiveIntensity:.7});let e=new ae({color:9069600,roughness:.4,metalness:.7}),t=_r(24),n=_r(370);for(let l of[t,n]){let h=new P(this.gBox,e);h.scale.set(1.3,.5,1.3),h.position.set(l,.25,0),this.gate.add(h);let d=new P(this.gCyl,this.gateGoldMat);d.scale.set(.62,4.2,.62),d.position.set(l,2.4,0),this.gate.add(d);let u=new P(this.gBox,this.gateGoldMat);u.scale.set(1.2,.35,1.2),u.position.set(l,4.65,0),this.gate.add(u);let p=new P(this.gSphereLo,new gt({color:16773296,toneMapped:!1}));p.scale.setScalar(.36),p.position.set(l,5.1,0),this.gate.add(p)}let s=new P(this.gBox,this.gateGoldMat);s.scale.set(n-t+1.3,.55,.8),s.position.set((t+n)*.5,4.75,0),this.gate.add(s);let r=new P(this.gCone,this.gateGoldMat);r.scale.set(1.6,.9,.5),r.position.set((t+n)*.5,5.45,0),this.gate.add(r),this.gateBarrierMat=new gt({color:16764757,transparent:!0,opacity:.42,blending:It,depthWrite:!1,side:Dt,toneMapped:!1}),this.gateBarrier=new P(new Ot(n-t,4.2,1,1),this.gateBarrierMat),this.gateBarrier.position.set((t+n)*.5,2.3,0),this.gate.add(this.gateBarrier);let a=new gt({color:16774080,transparent:!0,opacity:.75,blending:It,depthWrite:!1,toneMapped:!1}),o=new Ze;for(let l=1;l<12;l++){let h=new P(this.gBox,a);h.scale.set(.07,4.2,.07),h.position.set(t+(n-t)*l/12,2.3,.02),o.add(h)}this.gateBarrier.add(o.children.length?new Ze:new Ze);for(let l of[...o.children])this.gateBarrier.add(l);this.gateBarrier.userData.bars=a;let c=new gt({color:16767082,transparent:!0,opacity:.9,toneMapped:!1});for(let l=0;l<14;l++){let h=new P(this.gBox,c.clone());h.scale.set(.5,.35,.12),h.visible=!1,this.gate.add(h),this.gateShards.push({mesh:h,vx:0,vy:0,vz:0,rx:0})}this.gate.visible=!1}buildHero(){this.heroMat=new ae({color:16765527,roughness:.25,metalness:.2,emissive:new ze(16756768),emissiveIntensity:1.35}),this.heroAuraMat=new gt({color:7333631,transparent:!0,opacity:.32,blending:It,depthWrite:!1,toneMapped:!1}),this.heroAura=new P(this.gSphereLo,this.heroAuraMat),this.heroAura.visible=!1,this.scene.add(this.heroAura),this.heroRingMat=new gt({color:16769162,transparent:!0,opacity:.85,blending:It,depthWrite:!1,toneMapped:!1,side:Dt}),this.heroRing=new P(new xt(.78,.07,6,28),this.heroRingMat),this.heroRing.rotation.x=Math.PI/2,this.heroRing.visible=!1,this.scene.add(this.heroRing);for(let e=0;e<7;e++){let t=new gt({color:e<3?16765802:7333631,transparent:!0,opacity:0,blending:It,depthWrite:!1,toneMapped:!1}),n=new P(this.gSphereLo,t);n.visible=!1,this.scene.add(n),this.tail.push(n),this.tailMats.push(t)}}heroMaterial(){return this.heroMat}hideHero(){this.heroAura.visible=!1,this.heroRing.visible=!1;for(let e of this.tail)e.visible=!1;this.hist.length=0}update(e,t,n,s){let r=!!e&&e.active;if(this.root.visible=r,!r||!e){this.hideHero();for(let o of this.slots)o.lastId=-1,o.wasAlive=!1;this.gateWasOpen=!1;return}for(let o=0;o<Df;o++){let c=this.slots[o],l=e.enemies[o];if(!l){c.group.visible=!1,c.lastId=-1,c.wasAlive=!1;continue}c.lastId!==l.id&&(c.lastId=l.id,c.wasAlive=l.alive),c.wasAlive&&!l.alive&&this.onEnemyDeath&&this.onEnemyDeath(l.x,l.y,l.boss),c.wasAlive=l.alive;let h=!l.alive&&l.deathT>0;if(!l.alive&&!h){c.group.visible=!1;continue}c.group.visible=!0;let d=SE(l.name);if(c.shade.visible=d==="shade",c.hound.visible=d==="hound",c.serpent.visible=d==="serpent",c.cyclops.visible=d==="cyclops",c.harpy.visible=d==="harpy",c.bull.visible=d==="bull",c.gorgon.visible=d==="gorgon",c.brute.visible=d==="brute",c.guardian.visible=d==="guardian",d==="hound"){let E=l.name.toLowerCase().includes("cerberus");c.heads3.visible=E,c.heads1.visible=!E}if(d==="serpent"){let E=l.name.toLowerCase().includes("hydra");c.serpentHeads.forEach((S,b)=>{S.visible=b===0||E||l.boss&&b<3})}let u=TE[Math.max(0,Math.min(9,e.floor-1))];d==="shade"?c.bodyMat.color.setHex(2766160):(c.bodyMat.color.setHex(l.boss?9067128:7107478),c.bodyMat.emissive.setHex(u).multiplyScalar(l.boss?.55:.38)),c.shadeMat.emissive.setHex(u).lerp(new ze(6737151),.5);let p=l.onBumper?.95:0,m=Math.sin(l.bob)*(d==="shade"||d==="harpy"?.22:.07),x=d==="shade"?.35:d==="harpy"?.45:0,g=l.boss?2:1.5,f=0,M=l.flash;if(h){let E=l.deathT/.7;g*=.35+.65*E,f=(1-E)*1.6,c.group.rotation.y=(1-E)*5,M=Math.max(M,E>.6?1:0)}else c.group.rotation.y=Math.sin(t*.8+l.id)*.18;c.group.position.set(_r(l.x),p+x+m+f,Vh(l.y)),c.group.scale.setScalar(g),c.group.scale.y=g*(1+Math.sin(l.bob*.9)*.035);let _=M>.05;for(let E of c.parts)E.mesh.material=_?this.flashMat:E.base;c.ringMat.color.setHex(l.boss?16726876:u),c.ringMat.opacity=h?.7*(l.deathT/.7):.55+.25*Math.sin(l.bob)+M*.4,c.ring.scale.setScalar(l.onBumper?1.25:1.05),c.ring.position.y=.06-p/Math.max(.01,g)+(l.onBumper?.02:0)}if(this.gate.visible=!0,this.gate.position.set(0,0,Vh(e.gateY)),!this.gateWasOpen&&e.gateOpen&&this.onGateShatter&&this.onGateShatter(e.gateY),this.gateWasOpen&&!e.gateOpen){this.gateOpenAnim=0;for(let o of this.gateShards)o.mesh.visible=!1}e.gateOpen||(this.gateOpenAnim=0),this.gateWasOpen=e.gateOpen;let a=.5+.5*Math.sin(t*5);if(this.gateGoldMat.emissiveIntensity=e.gateOpen?1.4+a*.4:.6+a*.3,!e.gateOpen)this.gateBarrier.visible=!0,this.gateBarrier.scale.set(1,1,1),this.gateBarrier.position.y=2.3,this.gateBarrierMat.opacity=.32+a*.18,this.gateBarrierMat.color.setHex(16764757);else{this.gateOpenAnim=Math.min(1,this.gateOpenAnim+n*1.6);let o=this.gateOpenAnim;if(this.gateBarrier.scale.set(1,Math.max(.001,1-o),1),this.gateBarrier.position.y=2.3*(1-o),this.gateBarrierMat.opacity=.5*(1-o),this.gateBarrier.visible=o<1,o<1){let c=_r(24),l=_r(370);this.gateShards.forEach((h,d)=>{!h.mesh.visible&&o<.08&&(h.mesh.visible=!0,h.mesh.position.set(c+(l-c)*(d+.5)/14,.6+d%4*1,0),h.vx=(Math.random()-.5)*5,h.vy=2+Math.random()*4,h.vz=(Math.random()-.5)*4,h.rx=(Math.random()-.5)*10),h.mesh.visible&&(h.vy-=14*n,h.mesh.position.x+=h.vx*n,h.mesh.position.y+=h.vy*n,h.mesh.position.z+=h.vz*n,h.mesh.rotation.x+=h.rx*n,h.mesh.rotation.z+=h.rx*.7*n,h.mesh.material.opacity=.9*(1-o),h.mesh.position.y<.05&&(h.mesh.visible=!1))})}else for(let c of this.gateShards)c.mesh.visible=!1}if(s&&s.visible){let o=_r(s.x),c=Vh(s.y),l=s.liftY,h=Math.hypot(s.vx,s.vy),d=e.dashReady,u=e.fury,m=.5+.5*Math.sin(t*(u?11:d?7:3));this.heroMat.emissive.setHex(u?16730650:16754726),this.heroMat.emissiveIntensity=.85+m*(u?1.1:d?.8:.3),this.heroAura.visible=!1,this.heroAura.position.set(o,l,c),this.heroAura.scale.setScalar(.78+m*(d||u?.22:.1)),this.heroAuraMat.color.setHex(u?16742970:d?9433343:7330047),this.heroAuraMat.opacity=.25+m*(d||u?.3:.12),this.heroRing.visible=!0,this.heroRing.position.set(o,l,c),this.heroRing.rotation.z=t*(d?3.2:1.4),this.heroRing.scale.setScalar(1+m*.08),this.heroRingMat.color.setHex(u?16738858:16769162),this.heroRingMat.opacity=.6+m*.35;let x=this.hist[0];(!x||Math.hypot(x.x-o,x.z-c)>.08)&&this.hist.unshift({x:o,y:l,z:c}),this.hist.length>40&&(this.hist.length=40);let g=h>60;for(let f=0;f<this.tail.length;f++){let M=this.hist[Math.min(this.hist.length-1,(f+1)*3)],_=this.tail[f];if(!M||!g||this.hist.length<3){_.visible=!1;continue}_.visible=!0,_.position.set(M.x,M.y,M.z);let E=1-f/this.tail.length;_.scale.setScalar(.42*E+.06),this.tailMats[f].opacity=.55*E*Math.min(1,h/400)}}else this.hideHero()}};var rn=.05,bt=i=>(i-420*.5)*rn,_t=i=>(i-2500*.5)*rn,ic=class i{renderer;scene;camera;envRT=null;morphPrimary=new ze(at[0].primary);morphAccent=new ze(at[0].accent);morphAmbient=new ze(at[0].ambient);targetPrimary=new ze(at[0].primary);targetAccent=new ze(at[0].accent);targetAmbient=new ze(at[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new ze(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new Zl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=ga,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=ln,this.renderer.shadowMap.enabled=!1,this.scene=new Ks,this.scene.background=new ze(395020),this.scene.fog=new Xr(461074,.0095),this.camera=new Tn(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new tc(this.scene,this.camera),this.v14=new nc(this.scene),this.v14.onEnemyDeath=(t,n,s)=>{this.spawnBurst(t,n,16765514,s?26:16,4.2),this.spawnBurst(t,n,16774344,s?12:7,5.5)},this.v14.onGateShatter=t=>{for(let n=0;n<7;n++)this.spawnBurst(42+310*n/6,t,16767082,5,5)},this.v12=new ec(this.scene)}v12;keyLight;v10;v14;camSX=0;camInit=!1;camPresetNow="high";camDebug={preset:"high",x:0,y:0,z:0,fov:45,pitchDeg:0,lookZ:0};ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");n(a,e,t);let o=new Oi(r);return s&&(o.colorSpace=ln),o.wrapS=kn,o.wrapT=kn,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),o}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(a,o,c)=>{let l=a.createImageData(o,c),h=12345,d=()=>(h=h*16807%2147483647,h/2147483647);for(let u=0;u<c;u++){let p=r?Math.sin(u*.35)*r+Math.sin(u*1.7)*r*.5:0;for(let m=0;m<o;m++){let x=(d()-.5)*n*s+p,g=(u*o+m)*4;l.data[g]=Math.max(0,Math.min(255,t[0]+x)),l.data[g+1]=Math.max(0,Math.min(255,t[1]+x)),l.data[g+2]=Math.max(0,Math.min(255,t[2]+x)),l.data[g+3]=255}}a.putImageData(l,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let a=0;a<160;a++){let o=r()*t,c=20+r()*50;e.strokeStyle="rgba("+Math.round(c+30)+","+Math.round(c*.62+12)+","+Math.round(c*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(o,0);for(let l=0;l<=n;l+=16)e.lineTo(o+Math.sin(l*.02+a)*3+Math.sin(l*.007+a*2)*5,l);e.stroke()}for(let a=0;a<4;a++){let o=r()*t,c=r()*n,l=e.createRadialGradient(o,c,1,o,c,14);l.addColorStop(0,"rgba(10,5,2,0.8)"),l.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=l,e.fillRect(o-16,c-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.3,"rgba(255,255,255,0)"),o.addColorStop(.4,"rgba(220,235,255,0.16)"),o.addColorStop(.46,"rgba(255,255,255,0.05)"),o.addColorStop(.52,"rgba(255,250,235,0.20)"),o.addColorStop(.6,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,r,a);let c=s.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(180,210,255,0.10)"),c.addColorStop(.12,"rgba(180,210,255,0)"),c.addColorStop(.88,"rgba(180,210,255,0)"),c.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=c,s.fillRect(0,0,r,a)});e.wrapS=Gn,e.wrapT=Gn;let t=new gt({map:e,transparent:!0,opacity:.85,blending:It,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new P(new Ot(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let a=r;(a.transparent||a.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new xr(this.renderer);e.compileEquirectangularShader();let t=new Ks;t.background=new ze(723986);let n=(s,r,a,o,c,l,h,d,u)=>{let p=new ze(s).multiplyScalar(r),m=new P(new Ot(a,o),new gt({color:p,side:Dt}));m.position.set(c,l,h),m.rotation.set(d,u,0),t.add(m)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new ha(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new pa(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new Mi(at[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new Mi(at[0].accent,16,44,1.6),this.rimLightR=new Mi(at[0].primary,16,44,1.6),this.summitLight=new Mi(16769696,30,38,1.5),this.summitLight.position.set(bt(197),11,_t(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*rn,t=2500*rn,s=new ca().load("./playfield.jpg?v=9");s.colorSpace=ln,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new ae({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),a=new P(new Ot(e,t),r);a.rotation.x=-Math.PI/2,this.scene.add(a);let o=this.woodTexture();o.repeat.set(1,6);let c=new ae({color:4862498,map:o,roughness:.48,metalness:.05}),l=new ae({color:14923865,roughness:.24,metalness:.88}),h=new Ne(1.1,2.3,t+2.2),d=new P(h,c);d.position.set(bt(22)-.65,.95,0),this.scene.add(d);let u=new P(h,c);u.position.set(bt(404)+.65,.95,0),this.scene.add(u);let p=new Ne(.45,.22,t+2.2),m=new P(p,l);m.position.set(bt(22)-.55,2.15,0),this.scene.add(m);let x=new P(p,l);x.position.set(bt(404)+.55,2.15,0),this.scene.add(x),this.neonStripMat=new ae({color:at[0].primary,emissive:new ze(at[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let g=new Ne(.18,.3,t),f=new P(g,this.neonStripMat);f.position.set(bt(22)-.04,.82,0),this.scene.add(f);let M=new P(g,this.neonStripMat);M.position.set(bt(404)+.04,.82,0),this.scene.add(M);for(let E=0;E<at.length;E++){let S=at[E],b=new ae({color:S.primary,emissive:new ze(S.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),S.level>1&&S.level<10){let y=new P(new Ne(338*rn,.05,.16),b);y.position.set(bt(394*.5),.03,_t(S.yBot)),this.scene.add(y);let v=new ye(.24,.34,1.2,8),L=new P(v,b);L.position.set(bt(28),.62,_t(S.yBot)),this.scene.add(L);let T=new P(v,b);T.position.set(bt(366),.62,_t(S.yBot)),this.scene.add(T)}}let _=new P(new Ne(e+1.2,.5,4),new ae({color:3811356,map:o,roughness:.45,metalness:.05}));_.position.set(0,.2,_t(2528)),this.scene.add(_)}buildWallsAndRails(){let e=new ae({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new ae({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new ae({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new ae({color:15262418,roughness:.7,metalness:0}),r=new ae({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),a=new Set,o=(l,h)=>{let d=Math.round(l)+","+Math.round(h);if(a.has(d))return;a.add(d);let u=bt(l),p=_t(h),m=new P(new ye(.07,.07,1,10),e);m.position.set(u,.5,p);let x=new P(new xt(.15,.075,8,16),s);x.rotation.x=Math.PI/2,x.position.set(u,.42,p);let g=new P(new Re(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);g.position.set(u,1,p),this.scene.add(m,x,g)};for(let l=0;l<4;l++){let h=l<2?at[0].primary:at[8].primary;this.slingMats.push(new ae({color:h,emissive:new ze(h),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let l of Ba){let h=(l.x2-l.x1)*rn,d=(l.y2-l.y1)*rn,u=Math.hypot(h,d);if(u<.01)continue;let p=bt((l.x1+l.x2)*.5),m=_t((l.y1+l.y2)*.5),x=Math.atan2(d,h),g=e,f=.85,M=.22;l.kind==="guide"?(g=t,f=.72,M=.24):l.kind==="lane"?(g=n,f=.95,M=.24):l.kind==="sling"?(g=l.sling&&l.slingId!==void 0?this.slingMats[l.slingId]:t,f=.82,M=l.sling?.28:.22):l.kind==="outer"&&(g=e,f=1.05,M=.26);let _=l.kind==="outer"?.12:M*.5,E=new P(new ye(_,_,u,10),g);E.rotation.z=Math.PI/2,E.rotation.y=-x,E.position.set(p,Math.max(f*.55,_+.28),m),this.scene.add(E),l.kind!=="sling"&&u>.35&&(o(l.x1,l.y1),o(l.x2,l.y2))}let c=(l,h)=>{let d=new es;d.moveTo(bt(l[0][0]),-_t(l[0][1]));for(let m=1;m<l.length;m++)d.lineTo(bt(l[m][0]),-_t(l[m][1]));d.closePath();let u=new ts(d,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});u.rotateX(-Math.PI/2);let p=new P(u,new ae({color:1972520,emissive:new ze(h),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};c([[66,2208],[66,2266],[108,2292]],at[0].primary),c([[328,2208],[328,2266],[286,2292]],at[0].primary),c([[68,258],[68,310],[108,334]],at[8].primary),c([[326,258],[326,310],[286,334]],at[8].primary)}buildFlippers(){this.flipperCoreMat=new ae({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new ae({color:11739164,roughness:.72,metalness:0}),n=new ae({color:14212580,roughness:.22,metalness:.95}),s=new ae({color:3816772,roughness:.4,metalness:.8});for(let r of Li){let a=new Ze;a.position.set(bt(r.px),.45,_t(r.py));let o=r.len*rn,c=r.rBase*rn,l=r.rTip*rn,h=_=>{let E=c+_,S=l+_,b=new es;return b.absarc(0,0,E,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(o,-S),b.absarc(o,0,S,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},d=new ts(h(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});d.rotateX(Math.PI/2);let u=new P(d,t);u.position.y=.31,a.add(u);let p=new ts(h(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let m=new P(p,e);m.position.y=.4,a.add(m);let x=new P(new Ne(o*.7,.035,l*.55),new ae({color:14273972,roughness:.45}));x.position.set(o*.46,.455,0),a.add(x);let g=new P(new ye(c*.4,c*.4,.14,18),n);g.position.set(0,.47,0),a.add(g);let f=new P(new Ne(c*.62,.03,.045),s);f.position.set(0,.545,0),a.add(f);let M=new P(new ye(c*.56,c*.56,.03,18),n);M.position.set(0,.41,0),a.add(M),a.rotation.y=-r.restAngle,this.scene.add(a),this.flipperGroups.push(a)}}buildBumpers(){let e=new ae({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new ae({color:13226202,roughness:.25,metalness:.9}),n=new ae({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of ci){let r=at[s.realm-1],a=new ze(r.primary),o=new ze(r.primary).lerp(new ze(r.accent),.35),c=s.r*rn,l=new Ze;l.position.set(bt(s.x),0,_t(s.y));let h=new P(new ye(c*1.12,c*1.16,.08,28),t);h.position.y=.04,l.add(h);let d=new ae({color:a,emissive:a,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(d);let u=new P(new xt(c*.98,.07,8,30),d);u.rotation.x=Math.PI/2,u.position.y=.11,l.add(u);let p=new P(new ye(c*.8,c*1.02,.34,28,1,!0),e);p.material.side=Dt,p.position.y=.27,l.add(p);let m=new ae({color:o,emissive:a,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),x=new P(new ye(c*.84,c*.8,.4,28),m);x.position.y=.62,l.add(x);let g=new P(new ye(c*.92,c*.92,.05,28),n);g.position.y=.845,l.add(g);let f=new ae({color:new ze(r.accent).lerp(o,.4),emissive:a,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),M=new P(new Re(c*.8,28,14,0,Math.PI*2,0,Math.PI*.42),f);M.scale.y=.55,M.position.y=.86,l.add(M);let _=new P(new ye(c*.3,c*.34,.07,20),e);_.position.y=.93,l.add(_);let E=new P(new Re(c*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);E.scale.y=.35,E.position.y=.965,l.add(E),this.scene.add(l),this.bumperMeshes.push({group:l,ringMat:m,capMat:f,baseColor:a})}}buildTargets(){for(let e of hi){let t=at[e.realm-1],n=new Ze,s=.5;n.position.set(bt(e.x),s,_t(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let a=new ae({color:r,emissive:new ze(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),o=new P(new Ne(e.w*rn,.92,e.h*rn),a);if(n.add(o),e.kind==="pegasus"){let c=new ae({color:16777215,emissive:new ze(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),l=new P(new Ne(.18,.7,1.3),c);l.position.set(0,.65,0),l.rotation.z=.25,n.add(l)}this.scene.add(n),this.targetMeshes.push({group:n,mat:a,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of Fa){let t=at[e.realm-1],n=new ae({color:t.primary,emissive:new ze(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let a=e.y+e.h*.36-r*(e.h*.24),o=new P(new Ne(e.w*rn*.55,.08,.2),n);o.position.set(bt(e.x)-e.w*rn*.18,.06,_t(a)),o.rotation.y=.5,this.scene.add(o),s.push(o);let c=new P(new Ne(e.w*rn*.55,.08,.2),n);c.position.set(bt(e.x)+e.w*rn*.18,.06,_t(a)),c.rotation.y=-.5,this.scene.add(c),s.push(c)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Ar){let t=at[e.realm-1],n=new ae({color:t.accent,emissive:new ze(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new P(new Ne((e.x2-e.x1)*rn,.34,.24),n);s.position.set(bt((e.x1+e.x2)*.5),.22,_t(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new ae({color:14279148,roughness:.18,metalness:.92}),t=new ae({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new P(new ye(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(bt(776*.5),.45,_t(2462));let n=new P(new ye(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new ae({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new ae({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new ae({color:12897494,roughness:.34,metalness:.9}),s=new ae({color:7041669,roughness:.3,metalness:.85});for(let r of qi){let a=r.points3d.map(U=>new G(bt(U.x),U.z,_t(U.y))),o=new Ei(a,!1,"catmullrom",.35),c=new ae({color:r.color,emissive:new ze(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(c);let l=r.kind==="express"?72:44,h=o.getPoints(l),d=[],u=[],p=[],m=new G(0,1,0);for(let U=0;U<h.length;U++){let Z=h[U],Q=o.getTangent(U/l).normalize(),he=new G().crossVectors(Q,m).normalize();d.push(Z.clone().addScaledVector(he,-.46)),u.push(Z.clone().addScaledVector(he,.46)),p.push(Z.clone().add(new G(0,-.34,0)))}let x=r.kind==="express"?t:e,g=new P(new $n(new Ei(d),l,.06,8,!1),x),f=new P(new $n(new Ei(u),l,.06,8,!1),x);this.scene.add(g,f);let M=new ze(r.color).lerp(new ze(16757850),.45),_=new ae({color:M,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Dt,depthWrite:!1}),E=[],S=[];for(let U=0;U<h.length;U++){let Z=d[U],Q=u[U];if(E.push(Z.x,Z.y-.4,Z.z,Q.x,Q.y-.4,Q.z),U<h.length-1){let he=U*2;S.push(he,he+1,he+2,he+1,he+3,he+2)}}let b=new Xt;b.setAttribute("position",new Et(E,3)),b.setIndex(S),b.computeVertexNormals();let y=new P(b,_);y.renderOrder=5,this.scene.add(y);let v=new P(new $n(new Ei(p),l,.035,6,!1),c);this.scene.add(v);let L=r.kind==="express"?6:5;for(let U=2;U<h.length-2;U+=L){let Z=h[U],Q=o.getTangent(U/l).normalize(),he=Math.atan2(Q.z,Q.x),Me=new P(new Ne(.1,.08,.98),x);if(Me.position.set(Z.x,Z.y-.34,Z.z),Me.rotation.y=-he,this.scene.add(Me),U%(L*2)===0&&Z.y>.8){let we=new P(new ye(.05,.06,Z.y-.3,8),n);we.position.set(Z.x,(Z.y-.3)*.5,Z.z),this.scene.add(we);let ne=new P(new Ne(.34,.04,.22),n);ne.position.set(Z.x,.02,Z.z),this.scene.add(ne)}}let T=new Ze;T.position.set(bt(r.mouthX),0,_t(r.mouthY));let k=a[0],B=a[1],D=Math.atan2(B.z-k.z,B.x-k.x);T.rotation.y=-D+Math.PI*.5;let q=new ye(.12,.16,1.85,8),I=new P(q,e);I.position.set(-.78,.92,0);let O=new P(q,e);O.position.set(.78,.92,0);let V=new P(new xt(.78,.12,8,16,Math.PI),c);V.position.set(0,1.75,0),T.add(I,O,V),this.scene.add(T)}}buildZeusGateway(){let e=new ae({color:16052456,roughness:.25,metalness:.18}),t=new ae({color:16766822,roughness:.18,metalness:.92}),n=new ae({color:7533311,emissive:new ze(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let a=new Ze;a.position.set(bt(r),0,_t(252));let o=new P(new Ne(.72,.35,.72),t);o.position.y=.18;let c=new P(new ye(.24,.28,2.2,12),e);c.position.y=1.4;let l=new P(new Ne(.68,.24,.68),t);l.position.y=2.55;let h=new P(new lr(.32,0),n);h.position.y=3,a.add(o,c,l,h),this.scene.add(a)}let s=new ae({color:16771453,emissive:new ze(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let a=new P(new Ne(1.15,.08,.22),s);a.position.set(bt(197)-.42,.06,_t(r)),a.rotation.y=.48;let o=new P(new Ne(1.15,.08,.22),s);o.position.set(bt(197)+.42,.06,_t(r)),o.rotation.y=-.48,this.scene.add(a,o)}}buildGodStatues(){let e=new ae({color:15657180,roughness:.38,metalness:.02}),t=new ae({color:15127472,roughness:.42,metalness:.02}),n=new ae({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new ae({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new ae({color:6177574,roughness:.48,metalness:.8}),a=new ae({color:5214080,roughness:.62,metalness:.45}),o=new ae({color:9274746,roughness:.85,metalness:.02}),c=new ae({color:1709336,roughness:.22,metalness:.15}),l=new ae({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),h=new ae({color:3882308,roughness:.38,metalness:.9}),d=new ae({color:3811868,roughness:.7,metalness:.1}),u=new ae({color:13616822,roughness:.7,metalness:.03}),p=new ae({color:8017196,roughness:.42,metalness:.85}),m=(x,g,f,M)=>new P(new en(Math.max(x,g),f,4,10),M);for(let x of Ua){let g=at[x.level-1],f=new Ze,M=x.level===10,_=M?1.55:2.35;f.position.set(bt(x.x),_,_t(x.y)),f.rotation.y=x.facing;let E=new ae({color:g.accent,emissive:new ze(g.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),S=s,b=r,y=r,v=n;x.level===1?(S=c,b=new ae({color:2365986,roughness:.75,metalness:.05}),y=c,v=r):x.level===2?(S=a,b=a,y=a,v=s):x.level===3?(S=s,b=r,y=r,v=s):x.level===4?(S=s,b=n,y=r,v=n):x.level===5?(S=t,b=e,y=n,v=n):x.level===6?(S=e,b=e,y=t,v=l):x.level===7?(S=r,b=s,y=r,v=h):x.level===8?(S=e,b=t,y=t,v=n):x.level===9?(S=e,b=new ae({color:14208998,roughness:.45,metalness:.02}),y=t,v=n):x.level===10&&(S=e,b=e,y=e,v=n);let L=M?1.7:.95,T=new P(new Ne(L*2.1,.22,L*2.1),u);T.position.y=-.62,f.add(T);let k=new P(new Ne(L*1.8,.16,L*1.8),u);k.position.y=-.43,f.add(k);let B=new P(new ye(L*.78,L*.86,.42,24),x.level===1||x.level===7?p:u);B.position.y=-.14,f.add(B);let D=new P(new xt(L*.84,.045,8,28),v);D.rotation.x=Math.PI/2,D.position.y=-.14,f.add(D);let q=new P(new xt(L*.8,.05,8,28),E);q.rotation.x=Math.PI/2,q.position.y=.08,f.add(q);let I=new Ze;I.scale.setScalar(M?1.38:1.08);for(let Y of[-1,1]){let J=m(.15,.13,.55,S);J.position.set(Y*.17,.72,Y===1?.04:-.02),I.add(J);let ue=m(.12,.08,.55,S);ue.position.set(Y*.18,.3,Y===1?.06:-.03),I.add(ue);let de=new P(new Ne(.16,.08,.34),S);de.position.set(Y*.18,.05,.06),I.add(de);let te=new P(new xt(.08,.015,6,10),v);te.rotation.x=Math.PI/2,te.position.set(Y*.18,.12,0),I.add(te)}let O=new P(new Re(.3,16,12),S);O.scale.set(1.05,.7,.8),O.position.y=1.08,I.add(O);let V=[new He(.24,0),new He(.27,.12),new He(.25,.28),new He(.31,.46),new He(.36,.62),new He(.34,.74),new He(.22,.82),new He(.12,.86)],U=new P(new aa(V,20),S);U.scale.z=.72,U.position.y=1.12,I.add(U);for(let Y of[-1,1]){let J=new P(new Re(.15,12,10),S);J.scale.set(1.1,.75,.55),J.position.set(Y*.15,1.66,.17),I.add(J)}let Z=new P(new Re(.16,10,8),S);Z.scale.set(.9,1.2,.45),Z.position.set(0,1.36,.15),I.add(Z);let Q=new P(new ye(.1,.12,.18,10),S);Q.position.y=2.02,I.add(Q);let he=new P(new Re(.25,18,14),S);he.scale.set(.92,1.12,1),he.position.y=2.28,I.add(he);let Me=new P(new Re(.17,12,10),S);Me.scale.set(.95,.8,.9),Me.position.set(0,2.14,.06),I.add(Me);let we=new P(new yt(.045,.13,6),S);we.rotation.x=Math.PI/2+.3,we.position.set(0,2.27,.25),I.add(we);let ne=new P(new Ne(.3,.05,.08),S);ne.position.set(0,2.36,.2),I.add(ne);let fe=new P(new Re(.265,14,10,0,Math.PI*2,0,Math.PI*.62),y);fe.position.set(0,2.31,-.03),fe.rotation.x=-.25,I.add(fe);for(let Y of[-1,1]){let J=new P(new Re(.16,12,10),S);J.position.set(Y*.4,1.86,0),I.add(J)}let Ie=m(.1,.085,.42,S);Ie.position.set(-.47,1.58,.02),Ie.rotation.z=.18,I.add(Ie);let Xe=m(.08,.065,.4,S);Xe.position.set(-.56,1.2,.16),Xe.rotation.x=-.55,I.add(Xe);let Ae=new P(new Re(.085,10,8),S);Ae.scale.set(.8,1.1,.6),Ae.position.set(-.58,.98,.32),I.add(Ae);let Be=m(.1,.085,.4,S);Be.position.set(.5,1.72,.05),Be.rotation.z=-.9,I.add(Be);let nt=m(.08,.065,.42,S);nt.position.set(.72,1.98,.16),nt.rotation.z=-.15,I.add(nt);let Je=new P(new Re(.085,10,8),S);if(Je.position.set(.76,2.22,.2),I.add(Je),x.level===6||x.level===8||x.level===9){let Y=new P(new ye(.3,.5,1.75,22,1,!0),b);Y.material.side=Dt,Y.position.y=.95,I.add(Y);let J=new P(new ye(.37,.31,.62,20,1,!0),b);J.scale.z=.8,J.position.y=1.55,I.add(J);for(let de=0;de<10;de++){let te=de/10*Math.PI*2,me=new P(new ye(.025,.04,1.7,6),b);me.position.set(Math.cos(te)*.41,.95,Math.sin(te)*.41),me.rotation.z=-Math.cos(te)*.11,me.rotation.x=Math.sin(te)*.11,I.add(me)}let ue=new P(new xt(.33,.035,6,20),v);ue.rotation.x=Math.PI/2,ue.scale.z=.82,ue.position.y=1.3,I.add(ue)}else{let Y=new P(new ye(.32,.46,.62,18,1,!0),b);Y.material.side=Dt,Y.position.y=.86,I.add(Y);for(let de=0;de<8;de++){let te=de/8*Math.PI*2,me=new P(new Ne(.05,.58,.06),b);me.position.set(Math.cos(te)*.4,.86,Math.sin(te)*.4),I.add(me)}let J=new P(new xt(.3,.09,8,18,Math.PI*1.1),b);J.rotation.x=Math.PI/2,J.rotation.z=.6,J.position.set(-.08,1.78,.02),J.scale.z=.8,I.add(J);let ue=new P(new xt(.31,.035,6,18),v);ue.rotation.x=Math.PI/2,ue.position.y=1.16,I.add(ue)}let Fe=(Y,J,ue,de,te,me)=>{let W=new P(new ye(te,te,de,10),me);return W.position.set(Y,J,ue),I.add(W),W};if(x.level===1){let Y=new P(new Re(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);Y.position.set(0,2.36,-.05),Y.scale.set(1,1.15,1.05),I.add(Y);let J=new P(new ye(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);J.material.side=Dt,J.position.set(0,1.05,-.05),I.add(J);let ue=new ae({color:16726554,emissive:16722440,emissiveIntensity:3});for(let te of[-.09,.09]){let me=new P(new Re(.04,8,6),ue);me.position.set(te,2.3,.22),I.add(me)}Fe(.78,1.55,.22,2.9,.035,r);let de=new P(new Ne(.34,.05,.05),r);de.position.set(.78,2.95,.22),I.add(de);for(let te of[-.15,.15]){let me=new P(new ye(.022,.022,.42,6),r);me.position.set(.78+te,3.16,.22),I.add(me);let W=new P(new yt(.04,.16,6),E);W.position.set(.78+te,3.44,.22),I.add(W)}}else if(x.level===2){let Y=new P(new yt(.2,.5,10),y);Y.rotation.x=Math.PI,Y.position.set(0,2,.17),I.add(Y);let J=new P(new xt(.24,.04,8,18),v);J.rotation.x=Math.PI/2,J.position.y=2.5,I.add(J);for(let de=0;de<5;de++){let te=-.9+de*.45,me=new P(new yt(.035,.2,5),v);me.position.set(Math.sin(te)*.24,2.6,Math.cos(te)*.24),I.add(me)}Fe(.78,1.6,.22,3.1,.035,v);let ue=new P(new Ne(.5,.05,.05),v);ue.position.set(.78,3.05,.22),I.add(ue);for(let de of[-.22,0,.22]){let te=new P(new ye(.02,.02,.36,6),v);te.position.set(.78+de,3.24,.22),I.add(te);let me=new P(new yt(.04,.18,6),v);me.position.set(.78+de,3.5,.22),I.add(me)}}else if(x.level===3){let Y=new P(new ye(.38,.3,.7,18),s);Y.scale.z=.78,Y.position.y=1.55,I.add(Y);let J=new P(new Re(.29,16,12),s);J.scale.set(1,1.15,1.05),J.position.y=2.32,I.add(J);let ue=new P(new Ne(.06,.26,.06),s);ue.position.set(0,2.24,.28),I.add(ue);for(let pe of[-.13,.13]){let be=new P(new Ne(.08,.24,.18),s);be.position.set(pe,2.2,.18),I.add(be)}let de=new P(new Ne(.08,.12,.5),s);de.position.set(0,2.64,-.02),I.add(de);let te=new P(new Re(.2,12,8),new ae({color:9313302,roughness:.85}));te.scale.set(.35,.9,1.9),te.position.set(0,2.78,-.06),I.add(te);let me=new P(new Re(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);me.rotation.x=Math.PI/2,me.scale.z=.35,me.position.set(-.66,1.25,.34),I.add(me);let W=new P(new Re(.1,10,8),n);W.position.set(-.66,1.25,.55),I.add(W),Fe(.8,1.7,.22,3.2,.028,r);let K=new P(new yt(.07,.36,8),s);K.position.set(.8,3.45,.22),I.add(K)}else if(x.level===4){let Y=new P(new ye(.42,.42,.04,20),v);Y.position.y=2.5,I.add(Y);let J=new P(new Re(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);J.position.y=2.5,I.add(J);for(let de of[-1,1]){let te=new P(new Re(.16,10,6),e);te.scale.set(1.6,.25,.6),te.position.set(de*.36,2.6,-.02),te.rotation.z=de*-.5,I.add(te);let me=new P(new Re(.08,8,6),e);me.scale.set(1.6,.25,.6),me.position.set(de*.26,.16,-.08),I.add(me)}Fe(.78,1.55,.22,2.4,.028,v);let ue=new P(new Re(.08,10,8),v);ue.position.set(.78,2.78,.22),I.add(ue);for(let de of[-1,1]){let te=new P(new xt(.09,.022,6,12,Math.PI*1.5),v);te.position.set(.78+de*.05,2.55,.22),te.rotation.y=de*.6,I.add(te)}}else if(x.level===5){for(let de=0;de<9;de++){let te=-.2+de/8*(Math.PI+.4),me=new P(new yt(.035,.34,5),E);me.position.set(Math.cos(te)*.36,2.34+Math.sin(te)*.36,-.08),me.rotation.z=te-Math.PI*.5,I.add(me)}let Y=new P(new xt(.25,.03,6,18),n);Y.rotation.x=Math.PI/2,Y.position.y=2.46,I.add(Y);let J=new Ze;for(let de of[-1,1]){let te=new P(new xt(.2,.025,6,12,Math.PI),v);te.rotation.z=de>0?-Math.PI/2:Math.PI/2,te.position.x=de*.02,J.add(te)}let ue=new P(new Ne(.42,.03,.03),v);ue.position.y=.2,J.add(ue);for(let de=-2;de<=2;de++){let te=new P(new ye(.005,.005,.36,4),l);te.position.set(de*.06,.02,0),J.add(te)}J.position.set(-.6,1.1,.34),I.add(J)}else if(x.level===6){let Y=new P(new xt(.18,.035,8,16,Math.PI*1.3),l);Y.position.set(0,2.62,.02),Y.rotation.z=-Math.PI*.65,I.add(Y);let J=new P(new xt(.62,.028,8,20,Math.PI*1.2),v);J.position.set(.72,1.55,.3),J.rotation.z=-Math.PI*.6,I.add(J);let ue=new P(new ye(.006,.006,1.15,4),l);ue.position.set(.5,1.55,.3),I.add(ue);let de=new P(new ye(.08,.07,.6,10),r);de.position.set(-.2,1.6,-.28),de.rotation.z=.4,I.add(de)}else if(x.level===7){let Y=new P(new yt(.2,.46,10),y);Y.rotation.x=Math.PI,Y.position.set(0,2.02,.17),I.add(Y);let J=new P(new ye(.22,.27,.16,12),r);J.position.y=2.52,I.add(J),Fe(.78,2,.22,1.2,.03,new ae({color:5913118,roughness:.7}));let ue=new P(new Ne(.5,.22,.22),h);ue.position.set(.78,2.64,.22),I.add(ue);let de=new P(new Ne(.4,.3,.3),h);de.position.set(-.72,.2,.3),I.add(de);let te=new P(new Ne(.8,.14,.28),h);te.position.set(-.72,.42,.3),I.add(te);let me=new P(new yt(.1,.3,8),h);me.rotation.z=Math.PI/2,me.position.set(-1.22,.42,.3),I.add(me)}else if(x.level===8){let Y=new P(new Re(.28,16,12),n);Y.scale.set(1,1.05,1.1),Y.position.set(0,2.4,-.08),I.add(Y);let J=new P(new Re(.2,12,8),new ae({color:2838428,roughness:.8}));J.scale.set(.3,.8,1.8),J.position.set(0,2.72,-.12),I.add(J);let ue=new P(new ye(.5,.5,.06,24),n);ue.rotation.x=Math.PI/2,ue.position.set(-.66,1.2,.34),I.add(ue);let de=new P(new Re(.14,10,8),r);de.scale.z=.5,de.position.set(-.66,1.2,.39),I.add(de);let te=new Ze,me=new P(new Re(.15,12,10),t);me.scale.set(.85,1.3,.85),te.add(me);let W=new P(new Re(.11,10,8),t);W.position.y=.2,te.add(W);for(let K of[-.05,.05]){let pe=new P(new yt(.03,.08,5),t);pe.position.set(K,.31,0),te.add(pe);let be=new P(new Re(.03,6,6),E);be.position.set(K,.21,.09),te.add(be)}te.position.set(.74,2.36,.2),I.add(te)}else if(x.level===9){let Y=new P(new ye(.27,.22,.3,16),n);Y.position.y=2.62,I.add(Y);let J=new P(new Re(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);J.position.set(0,2.34,-.08),J.scale.set(1.05,1.1,1.1),I.add(J);for(let te=-4;te<=4;te++){let me=te*.24,W=new P(new Re(.1,8,6),te%2===0?a:n);W.scale.set(.55,2.6,.18),W.position.set(Math.sin(me)*.62,1.95+Math.cos(me)*.36,-.34),W.rotation.z=-me,I.add(W);let K=new P(new Re(.045,6,6),new ae({color:1912698,roughness:.3,metalness:.3}));K.position.set(Math.sin(me)*.84,1.95+Math.cos(me)*.5,-.33),I.add(K)}let ue=Fe(.78,1.5,.22,2.5,.028,n),de=new P(new Re(.09,8,6),n);de.scale.y=1.4,de.position.set(.78,2.8,.22),I.add(de)}else if(x.level===10){let Y=new P(new Ne(1.7,2.6,.22),e);Y.position.set(0,1.4,-.62),I.add(Y);let J=new P(new Ne(1.86,.18,.3),n);J.position.set(0,2.76,-.62),I.add(J);for(let W of[-1,1]){let K=new P(new ye(.09,.11,1.2,10),e);K.position.set(W*.85,.7,-.1),I.add(K);let pe=new P(new Re(.12,10,8),n);pe.position.set(W*.85,1.36,-.1),I.add(pe);let be=new P(new Ne(.16,.1,.9),e);be.position.set(W*.85,1.25,-.2),I.add(be)}let ue=new P(new yt(.22,.62,12),e);ue.rotation.x=Math.PI,ue.position.set(0,1.98,.17),I.add(ue);for(let W=0;W<3;W++){let K=new P(new Re(.07,8,6),e);K.position.set((W-1)*.1,1.78-(W===1?.08:0),.2),I.add(K)}let de=new P(new xt(.25,.035,6,18),n);de.rotation.x=Math.PI/2,de.position.y=2.48,I.add(de);let te=new es;te.moveTo(0,.55),te.lineTo(-.16,.05),te.lineTo(-.04,.05),te.lineTo(-.14,-.55),te.lineTo(.18,.02),te.lineTo(.05,.02),te.lineTo(.16,.55),te.closePath();let me=new P(new ts(te,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),E);me.position.set(.8,2.55,.22),me.rotation.z=-.2,I.add(me)}f.add(I),this.scene.add(f),this.godStatueGroups.push({group:f,baseY:_,glowMat:E,level:x.level,fig:I})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new Ze,this.zeusCrownGroup.position.set(bt(197),1.35,_t(66));let e=new ae({color:16771189,emissive:new ze(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new P(new xt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new P(new yt(.22,.95,6),e);a.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(a)}this.scene.add(this.zeusCrownGroup);let n=new ji({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let o=0;o<=10;o++)r.push(new G((s-1)*4+(Math.random()-.5)*2.2,4.5-o*.25,_t(40+o*32)));let a=new ir(new Xt().setFromPoints(r),n.clone());this.scene.add(a),this.lightningBolts.push(a)}}buildPegasus(){this.pegasusGroup=new Ze;let e=new ae({color:16183782,roughness:.32,metalness:.02}),t=new ae({color:16769658,emissive:new ze(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new ae({color:16512746,roughness:.45,metalness:0,side:Dt}),s=new P(new en(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new P(new Re(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let a=new P(new ye(.24,.38,1.05,10),e);a.position.set(0,.62,-1.05),a.rotation.x=.52,this.pegasusGroup.add(a);let o=new P(new Re(.26,16,12),e);o.scale.set(.8,.8,1.5),o.position.set(0,1.02,-1.48),o.rotation.x=.32,this.pegasusGroup.add(o);let c=new P(new Re(.16,12,8),e);c.scale.set(.85,.75,1.2),c.position.set(0,.9,-1.82),this.pegasusGroup.add(c);for(let g of[-1,1]){let f=new P(new yt(.06,.24,6),e);f.position.set(g*.12,1.3,-1.36),f.rotation.x=-.2,this.pegasusGroup.add(f);let M=new P(new Re(.035,8,6),new ae({color:2760984,roughness:.2}));M.position.set(g*.19,1.08,-1.55),this.pegasusGroup.add(M)}for(let g=0;g<5;g++){let f=new P(new Re(.12,8,6),g%2?t:e);f.scale.set(.45,1.6,.9),f.position.set(0,.95-g*.1,-.72-g*.12),f.rotation.x=.7,this.pegasusGroup.add(f)}let l=new ye(.1,.08,.85,8),h=new ye(.09,.11,.16,8),d=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[g,f,M,_]of d){let E=new P(l,e);E.position.set(g,f,M),E.rotation.x=_;let S=new P(h,t);S.position.y=-.44,E.add(S),this.pegasusGroup.add(E)}this.pegasusTail=new Ze,this.pegasusTail.position.set(0,.1,.92);let u=new P(new Re(.22,10,8),e);u.scale.set(.8,.7,3.2),u.rotation.x=Math.PI*.62,u.position.set(0,-.18,.62),this.pegasusTail.add(u),this.pegasusGroup.add(this.pegasusTail);let p=g=>{let f=new Ze;f.position.set(g*.36,.36,-.25);for(let E=0;E<4;E++){let S=1.65-E*.14,b=new P(new Re(.5,10,6),n);b.scale.set(S,.07,.36),b.position.set(g*(S*.5),0,E*.28-.25),b.rotation.y=g*(-.12-E*.08),f.add(b)}let M=new P(new Ne(1.75,.13,.16),t);M.position.set(g*.85,.04,-.36),f.add(M);let _=new Ze;_.position.set(g*1.62,0,-.2);for(let E=0;E<5;E++){let S=1.85-E*.22,b=new P(new Re(.5,10,6),E===0?t:n);b.scale.set(S,.055,.3),b.position.set(g*(S*.5),0,E*.24-.15),b.rotation.y=g*(-.2-E*.12),_.add(b)}return f.add(_),this.pegasusGroup.add(f),{inner:f,outer:_}},m=p(-1),x=p(1);this.pegasusWingLInner=m.inner,this.pegasusWingLOuter=m.outer,this.pegasusWingRInner=x.inner,this.pegasusWingROuter=x.outer,this.pegasusAuraLight=new Mi(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(bt(260),3.4,_t(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new ae({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new ae({color:16769126,emissive:new ze(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Re(9.5*rn,40,28),t=new Nn(9.5*rn*1.15,16);t.rotateX(-Math.PI/2);let n=new gt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new P(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let a=new P(t,n);a.position.y=.03,a.visible=!1,this.scene.add(a),this.ballShadowPool.push(a)}}placeBeam(e,t,n,s,r,a,o,c,l){let h=r-t,d=a-n,u=o-s,p=Math.max(.2,Math.hypot(h,d,u));e.visible=!0,e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.scale.set(c,p,l),e.quaternion.setFromUnitVectors(new G(0,1,0),new G(h/p,d/p,u/p))}buildGodPowerFX(){let e=(r,a)=>new gt({color:r,transparent:!0,opacity:a,blending:It,depthWrite:!1,side:Dt});this.attackBeamMat=e(6221567,.9),this.attackBeam=new P(new ye(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new P(new ye(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new P(new Re(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new Ze;let t=new gt({color:14221298,transparent:!0,opacity:.95,blending:It,depthWrite:!1}),n=new P(new ye(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new P(new yt(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new gt({color:14089215,transparent:!0,opacity:.95,blending:It,depthWrite:!1}),this.attackBolt=new P(new ye(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new Mi(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new Xt;t.setAttribute("position",new cn(this.powerPos,3)),t.setAttribute("pcolor",new cn(this.powerCol,3)),t.setAttribute("psize",new cn(this.powerSize,1)),t.setAttribute("palpha",new cn(this.powerAlpha,1));let n=new Jn({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:It});this.powerPts=new Zr(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(c,l)=>new gt({color:c,transparent:!0,opacity:l,blending:It,depthWrite:!1,side:Dt});this.powerJetMat=new gt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Dt}),this.powerJet=new P(new ye(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new gt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:It}),this.powerJetCore=new P(new ye(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let c=0;c<4;c++){let l=s(r[c],.55-c*.06);this.powerFlameMats.push(l)}for(let c=0;c<28;c++){let l=c%4,h=new P(new yt(1,1,9,1,!0),this.powerFlameMats[l]);h.visible=!1,h.renderOrder=21+l,this.scene.add(h),this.powerFlames.push(h)}for(let c=0;c<4;c++){let l=new gt({color:c%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Dt,blending:It}),h=new P(new Ot(1,.22,24,1),l);h.visible=!1,h.renderOrder=22,this.scene.add(h),this.powerRibbons.push(h),this.powerRibbonMats.push(l)}this.powerShieldMat=s(16765286,.8),this.powerShield=new P(new xt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let a=48;this.powerBoltPos=new Float32Array(a*3);let o=new Xt;o.setAttribute("position",new cn(this.powerBoltPos,3)),this.powerBoltGlowMat=new ji({color:5032191,transparent:!0,opacity:.55,blending:It,depthWrite:!1}),this.powerBoltGlow=new sr(o,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new ji({color:15924991,transparent:!0,opacity:1,blending:It,depthWrite:!1}),this.powerBoltLine=new sr(o,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new P(new ye(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,a,o){let c=r-t,l=a-n,h=o-s;e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.quaternion.setFromUnitVectors(new G(0,1,0),new G(c,l,h).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=bt(t.originX),a=_t(t.originY),o=n===10?5:4.4,c=bt(t.targetX),l=_t(t.targetY),h=1,d=t.phase==="charge",u=t.progress;!d&&(n===2||n===4||n===6)&&(c=bt(t.projX),n===6&&(l=_t(t.projY)));let p=d?.12:Math.min(1,.25+u*3),m=r+(c-r)*p,x=o+(h-o)*p,g=a+(l-a)*p,f=d?.8:Math.max(.2,1-Math.max(0,u-.6)*2),M=m-r,_=g-a,E=Math.max(.001,Math.hypot(M,_)),S=-_/E,b=M/E,y=i.POWER_N,v=0,L=(I,O,V,U,Z,Q,he,Me)=>{v>=y||(this.powerPos[v*3]=I,this.powerPos[v*3+1]=O,this.powerPos[v*3+2]=V,this.powerCol[v*3]=U,this.powerCol[v*3+1]=Z,this.powerCol[v*3+2]=Q,this.powerSize[v]=he,this.powerAlpha[v]=Me,v++)},T=(I,O)=>{let V=Math.sin(I*12.9898+O*78.233)*43758.5453;return V-Math.floor(V)},k=n===1||n===3||n===5||n===7;if(k){let O=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let U=0;U<7;U++){let Z=U/7,Q=Math.min(1,(U+1.6)/7);for(let he=0;he<4;he++){let Me=this.powerFlames[U*4+he],we=.8+.2*Math.sin(s*23+U*1.7+he)+.08*Math.sin(s*41+U*3.1),ne=Math.sin(s*13+U*2.2+he)*.18*(Z+.3),fe=r+(m-r)*Z,Ie=o+(x-o)*Z+Math.sin(s*9+U)*.12,Xe=a+(g-a)*Z,Ae=r+(m-r)*Q,Be=o+(x-o)*Q,nt=a+(g-a)*Q;this.orientAlong(Me,fe+S*ne,Ie,Xe+b*ne,Ae+S*ne,Be,nt+b*ne);let Je=Math.max(.3,Math.hypot(Ae-fe,Be-Ie,nt-Xe)),et=(.55+Q*1.25)*(1-he*.22)*we;Me.scale.set(et,Je,et),Me.visible=p>.05}}for(let U=0;U<4;U++){this.powerFlameMats[U].opacity=(.5-U*.05)*f;let Z=new ze(this.powerFlameMats[U].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let V=d?30:150;for(let U=0;U<V;U++){let Z=.55+T(U,1)*.6,Q=(s*Z+T(U,2))%1,he=.25+Q*1.3,Me=(T(U,3)-.5)*2*he,we=(T(U,4)-.5)*2*he,ne=Q*Q*(1.2+T(U,5)*2.2),fe=r+(m-r)*Q+S*Me*.7+we*.3,Ie=a+(g-a)*Q+b*Me*.7,Xe=o+(x-o)*Q+ne+(T(U,6)-.5)*.6,Ae=1-Q,Be=n===7&&T(U,7)>.6;L(fe,Xe,Ie,1,Be?.95:.45+Ae*.5,Be?.6:.08+Ae*.25,(Be?.35:.55)+T(U,8)*.5,(.9-Q*.6)*f)}if(!d&&u>.2)for(let U=0;U<40;U++){let Z=T(U,9)*Math.PI*2,Q=(s*2.2+T(U,10))%1*2.6;L(c+Math.cos(Z)*Q,h+Q*.6+T(U,11)*1.2,l+Math.sin(Z)*Q,1,.55+T(U,12)*.4,.15,.7+T(U,13)*.6,.8*f)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,o,a,m,x,g,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,o+.05,a,m,x+.05,g,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*f,this.powerJetCoreMat.opacity=.8*f);let I=d?30:170;for(let O=0;O<I;O++){let V=.8+T(O,1)*.7,U=(s*V+T(O,2))%1,Z=T(O,3)>.45,Q=.3+U*1.1,he=(T(O,4)-.5)*2*Q,Me=Math.sin(U*Math.PI)*(.4+T(O,5)*1),we=r+(m-r)*U+S*he,ne=a+(g-a)*U+b*he,fe=o+(x-o)*U+Me+(T(O,6)-.5)*.5;Z?L(we,fe,ne,.92,.98,1,.5+T(O,7)*.6,(.85-U*.3)*f):L(we,fe,ne,.25,.65+T(O,8)*.25,1,.6+T(O,7)*.7,(.8-U*.3)*f)}if(!d)for(let O=0;O<50;O++){let V=T(O,9)*Math.PI*2,U=(s*1.8+T(O,10))%1,Z=U*3,Q=h+Math.sin(U*Math.PI)*(1.5+T(O,11)*1.5);L(c+Math.cos(V)*Z,Q,l+Math.sin(V)*Z*.8,.85,.95,1,.55+T(O,12)*.6,(1-U)*f)}}else if(n===4){let I=Math.max(.3,Math.hypot(m-r,g-a));for(let O=0;O<this.powerRibbons.length;O++){let V=this.powerRibbons[O];this.orientAlong(V,r,o-.6+O*.4,a,m,x+.2+O*.25,g),V.rotateY(Math.PI/2+O*.8+s*(3+O)),V.scale.set(I,1+O*.3,1);let U=V.geometry.getAttribute("position");for(let Z=0;Z<U.count;Z++){let Q=U.getX(Z);U.setZ(Z,Math.sin(Q*9+s*14+O*1.6)*.45)}U.needsUpdate=!0,V.visible=p>.05,this.powerRibbonMats[O].opacity=.5*f}for(let O=0;O<(d?20:90);O++){let V=(s*1.3+T(O,2))%1,U=V*14+O,Z=.4+V*1;L(r+(m-r)*V+Math.cos(U)*Z*S,o+(x-o)*V+Math.sin(U)*Z,a+(g-a)*V+Math.cos(U)*Z*b,.9,1,.96,.35+T(O,3)*.3,.6*f)}}else if(n===6){if(!d){this.attackArrow.visible=!0,this.attackArrow.position.set(c,1.7,l),this.attackArrow.scale.setScalar(1.6);let I=c-r,O=l-a;this.attackArrow.rotation.y=Math.atan2(-O,I)+Math.PI,this.placeBeam(this.powerArrowTrail,r,o,a,c,1.7,l,1,1),this.powerArrowTrailMat.opacity=.45*f}for(let I=0;I<(d?16:70);I++){let O=d?T(I,1)*.15:T(I,1),V=.4+.6*Math.abs(Math.sin(s*9+I));L(r+(c-r)*O+(T(I,2)-.5)*.6,o+(1.7-o)*O+(T(I,3)-.5)*.6,a+(l-a)*O+(T(I,4)-.5)*.6,.85,1,.95,.25+T(I,5)*.35,V*.8*f)}}else if(n===8){let I=bt(197),O=_t(525);this.powerShield.visible=!0,this.powerShield.position.set(I,.6,O+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let V=d?.5+u*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(V*1.25,V,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*f;for(let U=0;U<80;U++){let Z=Math.PI*.025+T(U,1)*Math.PI*.95,Q=2.4*V+(T(U,2)-.5)*.5;L(I+Math.cos(Z)*Q*1.25,.6+Math.sin(Z)*Q,O+.4+(T(U,3)-.5)*.4,1,.85,.4,.3+T(U,4)*.4,(.5+.5*Math.sin(s*8+U))*f)}}else if(n===9){let I=d?r:c,O=d?a:l,V=d?o:1.8;for(let U=0;U<200;U++){let Z=T(U,1),Q=Z*Math.PI*7+s*(5+T(U,2)*3)+U*.3,he=(.3+Z*3)*(d?.5:1),Me=T(U,3)>.6,we=I+Math.cos(Q)*he,ne=O+Math.sin(Q)*he,fe=V+(Z-.3)*3.2+Math.sin(s*6+U)*.15;Me?L(we,fe,ne,1,.82,.35,.35+T(U,4)*.4,.85*f):L(we,fe,ne,.72,.35,1,.5+T(U,4)*.6,.8*f)}}else if(n===10){let O=Math.sin(s*47)>-.6?1:.35,V=r,U=o+2,Z=a,Q=d?r+(c-r)*.2:c,he=d?a+(l-a)*.2:l,Me=d?o:h,we=0,ne=[];for(let fe=0;fe<14;fe++){let Ie=(fe+1)/14,Xe=fe===13?0:1.1,Ae=Math.floor(s*24),Be=r+(Q-r)*Ie+(T(fe,Ae)-.5)*2*Xe,nt=a+(he-a)*Ie+(T(fe+50,Ae)-.5)*2*Xe,Je=q(o,Me,Ie)+(fe===13?0:(T(fe+90,Ae)-.5)*.8);this.powerBoltPos[we++]=V,this.powerBoltPos[we++]=U,this.powerBoltPos[we++]=Z,this.powerBoltPos[we++]=Be,this.powerBoltPos[we++]=Je,this.powerBoltPos[we++]=nt,fe>2&&fe<12&&fe%3===0&&ne.push(Be,Je,nt,fe),V=Be,U=Je,Z=nt}for(let fe=0;fe<ne.length&&we<this.powerBoltPos.length-12;fe+=4){let Ie=ne[fe],Xe=ne[fe+1],Ae=ne[fe+2],Be=ne[fe+3];for(let nt=0;nt<3;nt++){let Je=Ie+(T(Be+nt,fe)-.3)*2.2,et=Xe-.8-T(nt,Be)*.6,Fe=Ae+(T(Be+nt+7,fe)-.5)*2.2;this.powerBoltPos[we++]=Ie,this.powerBoltPos[we++]=Xe,this.powerBoltPos[we++]=Ae,this.powerBoltPos[we++]=Je,this.powerBoltPos[we++]=et,this.powerBoltPos[we++]=Fe,Ie=Je,Xe=et,Ae=Fe}}for(;we<this.powerBoltPos.length;)this.powerBoltPos[we]=V,we++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=O*f,this.powerBoltGlowMat.opacity=.55*O*f;for(let fe=0;fe<60;fe++){let Ie=T(fe,1);L(r+(Q-r)*Ie+(T(fe,2)-.5)*2.4,q(o,Me,Ie)+(T(fe,3)-.5)*2,a+(he-a)*Ie+(T(fe,4)-.5)*2.4,.75,.92,1,.3+T(fe,5)*.4,O*f*T(fe,6))}}for(let I=v;I<y;I++)this.powerAlpha[I]=0;let B=this.powerPts.geometry;B.getAttribute("position").needsUpdate=!0,B.getAttribute("pcolor").needsUpdate=!0,B.getAttribute("psize").needsUpdate=!0,B.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let D=this.powerPts.material;D.uniforms.uScale.value=700,this.attackLight.position.set(d?r:c,d?o:3,d?a:l),this.attackLight.intensity=(d?40:80)*f,this.attackLight.color.setHex(k?16742954:n===2?4245759:n===9?12611839:14678271);function q(I,O,V){return I+(O-I)*V}}buildSisyphus(){let e=new ae({color:14471096,roughness:.5,metalness:.02}),t=new ae({color:11116687,roughness:.78,metalness:.02}),n=new ae({color:10129535,roughness:.85}),s=new ae({color:11569733,roughness:.38,metalness:.85}),r=new Ze,a=776*.5;r.position.set(bt(a),0,_t(2470));let o=new Ze;r.add(o);let c=new P(new ye(.42,.5,.5,10),t);c.position.y=1.25,o.add(c);let l=new P(new ye(.62,.42,1.15,12),e);l.position.y=2,o.add(l);let h=new P(new ye(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);h.position.y=2.05,h.rotation.y=.6,o.add(h);let d=new P(new ye(.5,.66,.8,12,1,!0),t);d.position.y=.95,o.add(d);let u=new P(new xt(.47,.07,6,16),s);u.rotation.x=Math.PI/2,u.position.y=1.45,o.add(u);let p=new P(new Re(.36,14,12),e);p.position.y=2.85,o.add(p);let m=new P(new Re(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);m.position.y=2.9,o.add(m);let x=new P(new yt(.22,.42,8),n);x.position.set(0,2.58,-.22),x.rotation.x=Math.PI,o.add(x);let g=y=>{let v=new Ze;v.position.set(y*.66,2.45,0);let L=new P(new en(.19,.62,4,8),e);L.position.y=-.42,v.add(L);let T=new P(new en(.16,.6,4,8),e);T.position.set(0,-.78,-.38),T.rotation.x=-.9,v.add(T);let k=new P(new Re(.17,8,8),e);return k.position.set(0,-.95,-.72),v.add(k),o.add(v),v};this.sisyphusArmL=g(-1),this.sisyphusArmR=g(1);let f=y=>{let v=new Ze;v.position.set(y*.24,1.1,0);let L=new P(new en(.2,.8,4,8),e);L.position.y=-.55,v.add(L);let T=new P(new Ne(.3,.14,.5),n);return T.position.set(0,-1.02,-.1),v.add(T),r.add(v),v};this.sisyphusLegL=f(-1),this.sisyphusLegR=f(1);let M=new ae({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),_=new Es(.95,2),E=_.getAttribute("position");for(let y=0;y<E.count;y++){let v=E.getX(y),L=E.getY(y),T=E.getZ(y),k=1+.09*Math.sin(v*7.1+L*3.3)*Math.cos(T*5.7-L*2.1)+.05*Math.sin(T*11+v*4);E.setXYZ(y,v*k,L*k*.92,T*k)}_.computeVertexNormals();let S=new P(_,M);S.position.set(0,1.05,-1.75),r.add(S);let b=new P(new ye(.8,.95,.18,14),new ae({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=o}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,a=776*.5,o=n*.9,c=.12+n*.25;if(s>0){let d=1-s;o=-Math.sin(d*Math.PI)*2.4,c=.45-d*.15}else r>0&&(o=0,c=.1);this.sisyphusGroup.position.set(bt(312),0,_t(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-c,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let l=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=l,this.sisyphusLegR.rotation.x=-l;let h=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(h-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(h-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=ci[Cr],t=new ae({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new ae({color:11565637,roughness:.38,metalness:.85}),s=new ae({color:7168600,roughness:.42,metalness:.9}),r=new ae({color:13616301,roughness:.8}),a=new Ze;a.position.set(bt(e.x),0,_t(e.y));let o=new P(new Wn(1,1),t);o.scale.set(.75,1.7,.6),o.position.set(0,1.6,-.55),a.add(o);let c=new Ze;c.position.set(0,0,.25);let l=new P(new ye(.3,.24,.95,10),n);l.position.y=1.75,c.add(l);let h=new P(new ye(.27,.34,.45,10),r);h.position.y=1.15,c.add(h);let d=new P(new Re(.24,12,10),n);d.position.y=2.45,c.add(d);let u=new P(new Re(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new ae({color:2825234,roughness:.8}));u.position.y=2.48,c.add(u);for(let L of[-1,1]){let T=new P(new en(.09,.7,3,6),n);T.position.set(L*.62,2.12,-.1),T.rotation.z=L*1.25,c.add(T);let k=new P(new en(.11,.8,3,6),n);k.position.set(L*.14,.55,0),c.add(k)}for(let L=0;L<3;L++){let T=new P(new xt(.33,.045,6,14),s);T.rotation.x=Math.PI/2,T.rotation.y=.25*L,T.position.y=1.5+L*.26,c.add(T)}for(let L of[-1,1]){let T=new P(new ye(.035,.035,.7,6),s);T.position.set(L*.75,2.35,-.35),T.rotation.x=1.1,T.rotation.z=L*.5,c.add(T)}a.add(c),this.scene.add(a),this.prometheusGroup=a;let p=new ae({color:4861462,roughness:.75,metalness:0}),m=new ae({color:9068076,roughness:.7}),x=new ae({color:14206884,roughness:.7}),g=new ae({color:15909424,roughness:.4}),f=new Ze,M=new P(new Re(.28,10,8),p);M.scale.set(.8,.7,1.5),f.add(M);let _=new P(new Re(.17,12,10),x);_.position.set(0,.12,.42),f.add(_);let E=new P(new Re(.2,10,8),m);E.scale.set(.8,.7,1),E.position.set(0,-.08,.18),f.add(E);for(let L of[-1,1]){let T=new P(new Re(.035,6,6),new ae({color:15909424,roughness:.3}));T.position.set(L*.1,.16,.52),f.add(T)}let S=new P(new Re(.2,8,6),x);S.scale.set(.9,.15,1.4),S.position.set(0,0,-.62),f.add(S);let b=new P(new yt(.07,.24,6),g);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,f.add(b);let y=new P(new Ne(.3,.04,.4),m);y.position.set(0,.02,-.55),f.add(y);let v=L=>{let T=new Ze;T.position.set(L*.18,.08,0);let k=new P(new Re(.36,10,6),p);k.scale.set(1.05,.1,.62),k.position.x=L*.38,T.add(k);for(let B=0;B<5;B++){let D=new P(new Re(.2,8,5),B%2?m:p);D.scale.set(1.9-B*.12,.07,.28),D.position.set(L*(.95+B*.02),-.01,.16-B*.09),D.rotation.y=L*(.1+B*.12),T.add(D)}return f.add(T),T};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(f),this.eagleGroup=f}updatePrometheus(e,t){let n=ci[Cr],s=e.prometheusFlash||0,r=e.prometheusPeck||0,a=e.time,o=(Math.sin(a*1.3)+1)*.5,c=a*1.6,l=2.6-o*1.55-r*.4,h=bt(n.x),d=_t(n.y),u=h+Math.cos(c)*l,p=d+Math.sin(c)*l*.8,m=3.4-o*1.3+Math.sin(a*5)*.12+s*.8;this.eagleGroup.position.set(u,m,p),this.eagleGroup.rotation.y=-c+Math.PI;let x=Math.sin(a*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-x,this.eagleWingR.rotation.z=x,this.eagleGroup.rotation.x=o>.7?Math.sin(a*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(a*40)*.05*s:0}buildLabyrinthSink(){let e=new Ze;e.position.set(bt(bn.x),0,_t(bn.y));let t=bn.r*rn,n=new P(new Nn(t,28),new gt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new gt({color:14725184,transparent:!0,opacity:.95,blending:It,depthWrite:!1});let s=new P(new xt(t+.06,.07,8,32),new ae({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let a=0;a<=60;a++){let o=a/60,c=o*Math.PI*5,l=t*(1-o*.9);r.push(new G(Math.cos(c)*l,.04,Math.sin(c)*l))}this.labyrinthSpiral=new P(new $n(new Ei(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new lr(.16,0);for(let t=0;t<56;t++){let n=new gt({color:16771200,transparent:!0,opacity:0}),s=new P(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}projVec=new G;projectPlayfield(e,t,n=0){let s=this.projVec.set(bt(e),n,_t(t));return s.project(this.camera),{x:(s.x*.5+.5)*this.lastW,y:(-s.y*.5+.5)*this.lastH,visible:s.z>-1&&s.z<1}}spawnBurst(e,t,n,s=8,r=3.5){for(let a=0;a<s;a++){let o=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,o.mesh.position.set(bt(e),.7+Math.random()*.6,_t(t));let c=Math.random()*Math.PI*2,l=2.2+Math.random()*5.2;o.vx=Math.cos(c)*l,o.vy=r+Math.random()*4.5,o.vz=Math.sin(c)*l,o.maxLife=.35+Math.random()*.32,o.life=o.maxLife;let h=o.mesh.material;h.color.setHex(n),h.opacity=1,o.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=at[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=_t(e.camY),a=e.camPreset||"high";if(a!==this.camPresetNow&&(this.camPresetNow=a,this.camInit=!1),a==="high")this.camera.fov!==45&&(this.camera.fov=45,this.camera.updateProjectionMatrix()),this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.camSX=0;else{let u=a==="low",p=74;this.camera.fov!==p&&(this.camera.fov=p,this.camera.updateProjectionMatrix());let m=null;for(let v of e.balls)(!m||v.y<m.y)&&(m=v);let x=m?bt(m.x):0,g=m?_t(m.y):r+5,f=m?g*.9+r*.1:r,M=u?12.5:12,_=u?3.8:4.8,E=this.camInit?Math.min(1,t*(u?5.5:4.6)):1;this.camInit=!0;let S=x*(u?.42:.32);this.camSX+=(S-this.camSX)*E;let b=Math.min(f+M,_t(2500)+12);this.camera.position.set(this.camSX+e.shakeX*.14,_,b+e.shakeY*.14);let y=f-(u?8:6);this.camera.lookAt(this.camSX*.7+e.shakeX*.06,u?1.2:.8,y)}{let u=new G;this.camera.getWorldDirection(u),this.camDebug.preset=a,this.camDebug.x=this.camera.position.x,this.camDebug.y=this.camera.position.y,this.camDebug.z=this.camera.position.z,this.camDebug.fov=this.camera.fov,this.camDebug.pitchDeg=Math.asin(Math.max(-1,Math.min(1,u.y)))*180/Math.PI}this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let u=0;u<this.realmGateMats.length;u++){let p=u===e.activeRealm-1;this.realmGateMats[u].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let u=0;u<e.flippers.length&&u<this.flipperGroups.length;u++)this.flipperGroups[u].rotation.y=-e.flippers[u].angle;for(let u=0;u<this.bumperMeshes.length;u++){let p=this.bumperMeshes[u],m=e.bumperFlash[u]||0,x=1+m*.16;p.group.scale.set(x,1+m*.12,x),p.ringMat.emissiveIntensity=1.25+m*3.8,p.capMat.emissiveIntensity=.8+m*3.2}for(let u=0;u<this.targetMeshes.length;u++){let p=this.targetMeshes[u],m=e.targetDown[u],x=e.targetFlash[u]||0,g=m?-.32:p.baseY;p.group.position.y+=(g-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+x*3.5}for(let u=0;u<this.slingMats.length;u++)this.slingMats[u].emissiveIntensity=1+(e.slingFlash[u]||0)*4;for(let u of this.boostMeshes)u.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let u=0;u<this.rampMats.length;u++){let p=e.rampFlash[u]||0;this.rampMats[u].emissiveIntensity=1.35+Math.sin(e.time*5.5+u)*.35+p*3.5}for(let u of this.zeusGateMats)u.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let u=0;u<this.godStatueGroups.length;u++){let p=this.godStatueGroups[u],m=e.godFlash[u]||0,x=e.activeRealm===p.level,g=e.godAttack,f=!!g&&g.level===p.level&&g.phase!=="idle",M=f&&g.phase==="charge",_=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+u)*.14+m*.25+(f?.55+(M?_*.35:.2):0),p.fig){let E=f?.32:0;p.fig.rotation.x+=(E-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(f?1.12+(M?_*.08:0):1)}p.glowMat.emissiveIntensity=(x?2.1:1.1)+m*3.2+(f?4.5+_*4:0),p.glowMat.emissive.setHex(M?16765514:at[p.level-1].primary)}for(let u=0;u<this.checkpointMeshes.length;u++){let p=this.checkpointMeshes[u],m=e.checkpointArmed[u],x=e.checkpointFlash[u]||0;p.bar.visible=m||x>.02,p.mat.opacity=m?.58+Math.sin(e.time*5+u)*.16:x*.9,p.mat.emissiveIntensity=(m?1.5:.4)+x*4}this.plungerRod.position.z=_t(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let o=e.lightningFlash;this.summitLight.intensity=30+o*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,o));for(let u=0;u<this.lightningBolts.length;u++){let p=this.lightningBolts[u].material;p.opacity=o>.05?Math.min(1,o*(.7+.3*Math.sin(e.time*50+u*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(bt(c.x),c.z,_t(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let l=Math.sin(c.wingPhase)*(c.active?.72:.46),h=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-l,this.pegasusWingLOuter.rotation.z=-h,this.pegasusWingRInner.rotation.z=l,this.pegasusWingROuter.rotation.z=h,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);let d=null;for(let u=0;u<this.ballPool.length;u++){let p=this.ballPool[u],m=this.ballShadowPool[u];if(u<e.balls.length){let x=e.balls[u],g=x.z!==void 0&&x.z>.5?x.z:x.pegasusCarry?1.85:x.odysseyCarry?.92:9.5*rn;p.visible=!0;let f=!!e.quest&&e.quest.active;p.material=f?this.v14.heroMaterial():x.gold||x.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(bt(x.x),g,_t(x.y)),u===0&&(d={x:x.x,y:x.y,vx:x.vx,vy:x.vy,liftY:g,visible:!0}),m.visible=!0,m.position.set(bt(x.x)+g*.18,.03,_t(x.y)+g*.22)}else p.visible=!1,m.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v14.update(e.quest,e.time,t,d),this.v12.update(e,t);for(let u of this.sparks){if(u.life<=0)continue;if(u.life-=t,u.life<=0){u.mesh.visible=!1;continue}u.vy-=12*t,u.mesh.position.x+=u.vx*t,u.mesh.position.y=Math.max(.1,u.mesh.position.y+u.vy*t),u.mesh.position.z+=u.vz*t,u.mesh.rotation.x+=8*t,u.mesh.rotation.y+=6*t;let p=u.life/u.maxLife;u.mesh.material.opacity=p,u.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var Bf="wrath_quest_save_v13",Ff="wrath_quest_mode_v13",sc=[{id:"might",name:"Olympian Might",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+base hit damage (${25+i*6} dmg)`},{id:"dash",name:"Hero Dash",icon:"\u2604",max:5,costs:[25,50,90,150,240],desc:i=>`+dash force & shorter cooldown (${(2.2*Math.pow(.94,i)).toFixed(2)}s)`},{id:"hearts",name:"Aegis Hearts",icon:"\u2665",max:3,costs:[40,90,170],desc:i=>`+${i} starting heart${i===1?"":"s"} / drain shield`},{id:"midas",name:"Midas Touch",icon:"\u25C9",max:5,costs:[30,60,110,180,280],desc:i=>`+Drachma multiplier (x${(1+i*.25).toFixed(2)})`}];function wE(){return{drachmas:0,upgrades:{might:0,dash:0,hearts:0,midas:0},bestFloor:1,wins:0}}function As(){let i=wE();try{let e=window.localStorage.getItem(Bf);if(!e)return i;let t=JSON.parse(e);if(t&&typeof t=="object"){Number.isFinite(t.drachmas)&&(i.drachmas=Math.max(0,Math.floor(t.drachmas))),Number.isFinite(t.bestFloor)&&(i.bestFloor=Math.max(1,Math.min(10,Math.floor(t.bestFloor)))),Number.isFinite(t.wins)&&(i.wins=Math.max(0,Math.floor(t.wins)));let n=t.upgrades||{};for(let s of sc){let r=n[s.id];Number.isFinite(r)&&(i.upgrades[s.id]=Math.max(0,Math.min(s.max,Math.floor(r))))}}}catch{}return i}function Aa(i){try{window.localStorage.setItem(Bf,JSON.stringify(i))}catch{}}function Wh(){try{return window.localStorage.getItem(Ff)==="classic"?"classic":"quest"}catch{return"quest"}}function Uf(i){try{window.localStorage.setItem(Ff,i)}catch{}}function Xh(i,e){let t=sc.find(n=>n.id===i);return e>=t.max?null:t.costs[e]}var rc=[{id:"zeus",god:"ZEUS",name:"Chain Lightning",icon:"\u26A1",color:"#7fd8ff",short:"ZEUS",desc:"Hits arc to 2 nearby enemies for bonus damage"},{id:"poseidon",god:"POSEIDON",name:"Tidal Wave",icon:"\u{1F30A}",color:"#3fb8ff",short:"POSEIDON",desc:"Flipper hits release a shockwave damaging nearby foes"},{id:"ares",god:"ARES",name:"Fury",icon:"\u{1F525}",color:"#ff6a2a",short:"ARES",desc:"+40% ball damage and a fiery trail"},{id:"athena",god:"ATHENA",name:"Aegis",icon:"\u{1F6E1}",color:"#ffd166",short:"ATHENA",desc:"Bottom-drain Shield \u2014 saves the ball once per floor"},{id:"hermes",god:"HERMES",name:"Wings",icon:"\u{1FABD}",color:"#ffe27a",short:"HERMES",desc:"-30% Dash cooldown & stronger Dash strike"},{id:"apollo",god:"APOLLO",name:"Sunburst",icon:"\u2600",color:"#ffb733",short:"APOLLO",desc:"+50% Drachma drops & restores +1 Heart"}],Ca=[{floor:1,realm:"HADES",title:"UNDERWORLD",foes:["Shade","Shade","Shade"],boss:"Cerberus",bossIcon:"\u{1F415}",foeIcon:"\u{1F47B}"},{floor:2,realm:"POSEIDON",title:"ABYSSAL SEA",foes:["Sea Serpent","Sea Serpent","Sea Serpent"],boss:"Sea Serpent King",bossIcon:"\u{1F40D}",foeIcon:"\u{1F40D}"},{floor:3,realm:"ARES",title:"WAR FORGE",foes:["Warhound","Warhound","Warhound"],boss:"Cyclops",bossIcon:"\u{1F441}",foeIcon:"\u{1F43A}"},{floor:4,realm:"HERMES",title:"WIND LANES",foes:["Harpy","Harpy","Harpy"],boss:"Minotaur",bossIcon:"\u{1F402}",foeIcon:"\u{1F985}"},{floor:5,realm:"APOLLO",title:"SUN CHARIOT",foes:["Hydra Spawn","Hydra Spawn","Hydra Spawn"],boss:"Lernaean Hydra",bossIcon:"\u{1F409}",foeIcon:"\u{1F432}"},{floor:6,realm:"ARTEMIS",title:"MOON HUNT",foes:["Gorgon Sister","Gorgon Sister","Gorgon Sister"],boss:"Medusa",bossIcon:"\u{1F40D}",foeIcon:"\u{1F5FF}"},{floor:7,realm:"HEPHAESTUS",title:"VOLCANO ANVIL",foes:["Warhound","Warhound","Bronze Bull"],boss:"Bronze Talos",bossIcon:"\u{1F916}",foeIcon:"\u{1F43A}"},{floor:8,realm:"ATHENA",title:"OWL SANCTUARY",foes:["Titan Spawn","Titan Spawn","Titan Spawn"],boss:"Titan",bossIcon:"\u{1F5FF}",foeIcon:"\u{1F5FF}"},{floor:9,realm:"HERA",title:"STORM THRONE",foes:["Olympian Guardian","Olympian Guardian","Olympian Guardian"],boss:"Guardian Captain",bossIcon:"\u{1F6E1}",foeIcon:"\u{1F6E1}"},{floor:10,realm:"ZEUS",title:"OLYMPUS SUMMIT",foes:["Storm Guardian","Storm Guardian","Storm Guardian"],boss:"Zeus's Avatar",bossIcon:"\u26A1",foeIcon:"\u26A1"}];function Pa(){return{active:!1,floor:1,phase:"combat",phaseT:0,enemies:[],nextEnemyId:1,gateOpen:!1,gateShatter:0,dashCd:0,dashFlash:0,dashBallId:null,dashTargetId:-1,dashToGate:!1,dashTx:0,dashTy:0,dashT:0,blessings:{zeus:0,poseidon:0,ares:0,athena:0,hermes:0,apollo:0},picker:[],hearts:0,maxHearts:0,shieldReady:!1,runDrachmas:0,floats:[],fx:[],kills:0,trailT:0,flipperLatch:[],flipperWaveCd:0,callout:"",calloutSub:"",calloutT:0,paused:!1}}function RE(i){return at[Math.max(0,Math.min(9,i-1))].yTop}function Of(i){return at[Math.max(0,Math.min(9,i-1))].yBot}var Gf=2e3;function Sr(i){return Gf}function AE(i,e){if(i>=10)return 36;let t=1/0;for(let n of e)t=Math.min(t,n.y);return Number.isFinite(t)||(t=RE(i)),Math.max(44,t-95)}function CE(i){let e=[];return ci.forEach((t,n)=>{t.realm===i&&e.push({x:t.x,y:t.y,bumper:n,target:-1,r:t.r})}),hi.forEach((t,n)=>{t.realm===i&&t.kind!=="crown"&&e.push({x:t.x,y:t.y,bumper:-1,target:n,r:16})}),e}var PE={1:[{x:197,y:2110},{x:80,y:2240},{x:314,y:2240}],4:[{x:197,y:1560},{x:88,y:1645},{x:306,y:1645},{x:197,y:1690}],7:[{x:197,y:840},{x:80,y:900},{x:314,y:900}],9:[{x:197,y:330},{x:80,y:420},{x:314,y:420}],10:[{x:197,y:66},{x:197,y:200},{x:150,y:110},{x:244,y:110}]};function Yh(i,e){let t=Ca[e-1];i.floor=e,i.phase="combat",i.phaseT=0,i.gateOpen=!1,i.gateShatter=0,i.enemies=[];let n=CE(e),s=(PE[e]||[]).map(m=>({x:m.x,y:m.y,bumper:-1,target:-1,r:16})),r=[...n];for(let m of s)r.length<4&&r.push(m);let a=0,o=1/0;r.forEach((m,x)=>{let g=Math.abs(m.x-197)+(e===10?m.y:0);g<o&&(o=g,a=x)});let c=r[a],l=r.filter((m,x)=>x!==a),h=45+e*14,d=110+e*30,u=(m,x,g,f,M)=>({id:i.nextEnemyId++,name:x,icon:g,x:m.x,y:m.y,hp:f,maxHp:f,boss:M,alive:!0,r:M?m.r+8:m.r+3,hitCd:0,flash:0,deathT:0,bumper:m.bumper,target:m.target,bob:Math.random()*Math.PI*2});c&&i.enemies.push(u(c,t.boss,t.bossIcon,d,!0));let p=Math.min(t.foes.length,Math.max(1,l.length));for(let m=0;m<p;m++){let x=l[m%l.length];i.enemies.push(u(x,t.foes[m],t.foeIcon,h,!1))}i.shieldReady=i.blessings.athena>0,Gf=AE(e,i.enemies)}function kf(i,e){let t=Pa();Object.assign(i,t),i.active=!0,i.maxHearts=3+e.upgrades.hearts,i.hearts=i.maxHearts,Yh(i,1),ls(i,"FLOOR 1 \xB7 HADES","DEFEAT THE SHADES & CERBERUS!",2.2)}function ls(i,e,t,n=1.8){i.callout=e,i.calloutSub=t,i.calloutT=n}function qh(i){return 25+i.upgrades.might*6}function Zh(i,e){let t=2.2*Math.pow(.94,e.upgrades.dash);return i.blessings.hermes>0&&(t*=Math.pow(.7,i.blessings.hermes)),Math.max(.6,t)}function IE(i,e){return(1+e.upgrades.midas*.25)*(1+.5*i.blessings.apollo)}function $h(i){return 1+.4*i.blessings.ares}function Tr(i,e,t,n,s,r=15){i.floats.length>28&&i.floats.shift(),i.floats.push({x:e,y:t,text:n,color:s,life:.95,maxLife:.95,size:r,vy:-46})}function Ia(i,e){i.fx.length>40&&i.fx.shift(),i.fx.push(e)}function ac(i,e,t,n,s){let r=Math.max(1,Math.round(t*IE(i,e)));return e.drachmas+=r,i.runDrachmas+=r,Tr(i,n,s+16,`+${r} \u25C9`,"#ffd75e",13),Ia(i,{kind:"coin",x:n,y:s,x2:n,y2:s,life:.6,maxLife:.6,color:"#ffd75e",r:18}),Aa(e),r}function oc(i,e,t,n,s={}){if(!t.alive)return{killed:!1,dmg:0,crit:!1};let r=s.crit??Math.random()<.14,a=Math.max(1,Math.round(n*(r?1.8:1)));t.hp=Math.max(0,t.hp-a),t.flash=1,Tr(i,t.x+(Math.random()-.5)*14,t.y-t.r-14,r?`CRIT! -${a}`:`-${a}`,r?"#ffef7a":"#ffffff",r?18:15);let o=!1;if(t.hp<=0&&(o=!0,t.alive=!1,t.deathT=.7,i.kills+=1,ac(i,e,t.boss?14+i.floor*3:4+i.floor,t.x,t.y)),i.blessings.zeus>0&&!s.chain){let c=i.enemies.filter(l=>l.alive&&l.id!==t.id).sort((l,h)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(h.x-t.x,h.y-t.y)).slice(0,2);for(let l of c)Ia(i,{kind:"bolt",x:t.x,y:t.y,x2:l.x,y2:l.y,life:.28,maxLife:.28,color:"#9fe4ff",r:0}),oc(i,e,l,n*.5*i.blessings.zeus,{chain:!0,crit:!1})}return{killed:o,dmg:a,crit:r}}function lc(i){return i.enemies.filter(e=>e.alive)}function LE(i){let e=0,t=0,n=0;for(let s of i.enemies)e+=s.hp,t+=s.maxHp,s.alive&&n++;return{hp:e,max:t,alive:n,total:i.enemies.length}}function zf(i){let e=rc.map(t=>t.id);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.sort((t,n)=>i.blessings[t]-i.blessings[n]),e.slice(0,3)}function Vf(i,e){i.blessings[e]+=1,e==="athena"&&(i.shieldReady=!0),e==="apollo"&&(i.hearts=Math.min(i.maxHearts,i.hearts+1))}function Wf(i,e){for(let t of i.floats)t.life-=e,t.y+=t.vy*e;i.floats=i.floats.filter(t=>t.life>0);for(let t of i.fx)t.life-=e;i.fx=i.fx.filter(t=>t.life>0);for(let t of i.enemies)t.flash>0&&(t.flash=Math.max(0,t.flash-e*4)),!t.alive&&t.deathT>0&&(t.deathT=Math.max(0,t.deathT-e)),t.hitCd>0&&(t.hitCd=Math.max(0,t.hitCd-e)),t.bob+=e*3;i.dashCd>0&&(i.dashCd=Math.max(0,i.dashCd-e)),i.dashFlash>0&&(i.dashFlash=Math.max(0,i.dashFlash-e*2.5)),i.gateShatter>0&&(i.gateShatter=Math.max(0,i.gateShatter-e*.7)),i.calloutT>0&&(i.calloutT=Math.max(0,i.calloutT-e)),i.flipperWaveCd>0&&(i.flipperWaveCd=Math.max(0,i.flipperWaveCd-e))}function Rs(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function Xf(i,e,t,n,s,r,a){let o=Ca[e.floor-1],c=at[e.floor-1];{let l=Sr(e.floor),h=t(26,l),d=t(368,l);if(h.visible&&d.visible){let u=Math.min(h.x,d.x)*n,p=Math.max(h.x,d.x)*n,m=(h.y+d.y)*.5*n,x=13*n;if(i.save(),e.gateOpen){let g=e.gateShatter;if(g>0){i.globalAlpha=Math.min(1,g*1.4),i.fillStyle="#ffd24a";let f=(1-g)*40*n;i.fillRect(u-f,m-x*.4,(p-u)*.28,x*.8),i.fillRect(p-(p-u)*.28+f,m-x*.4,(p-u)*.28,x*.8)}i.globalAlpha=.9,i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#b6ff9a",i.shadowColor="#3cff7a",i.shadowBlur=8*n,i.fillText("\u25B2 GATE OPEN \u2014 CLIMB! \u25B2",(u+p)*.5,m-10*n)}else{let g=.7+.3*Math.sin(a*5);i.shadowColor="#ffd24a",i.shadowBlur=16*n*g;let f=i.createLinearGradient(0,m-x,0,m+x);f.addColorStop(0,"#fff1b0"),f.addColorStop(.5,"#f2b930"),f.addColorStop(1,"#9c6a10"),i.shadowBlur=0;let M=LE(e),_=e.floor>=10?`FINAL GATE \xB7 ${o.boss.toUpperCase()} `:"GOLDEN GATE \xB7 ",E=`${M.alive} FOE${M.alive===1?"":"S"} LEFT \xB7 ${Math.ceil(M.hp)} HP`;i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`;let S=i.measureText(_+E).width+16*n,b=(u+p)*.5,y=m-x*.5-11*n;i.fillStyle="rgba(12,9,4,0.82)",Rs(i,b-S*.5,y-8*n,S,16*n,8*n),i.fill(),i.strokeStyle="rgba(255,210,90,0.8)",i.lineWidth=1*n,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText(_+E,b,y+.5*n)}i.restore()}}for(let l of e.enemies){let h=t(l.x,l.y);if(!h.visible)continue;let d=h.x*n,u=h.y*n;if(!(u<-40*n||u>r+40*n)){if(i.save(),l.alive){let p=t(l.x+l.r,l.y),m=Math.max(10*n,Math.abs(p.x-h.x)*n);i.strokeStyle=l.boss?"#ff4d6a":c.cssPrimary,i.globalAlpha=.55+.35*Math.sin(l.bob)+l.flash*.4,i.lineWidth=(l.boss?3:2)*n,i.shadowColor=l.flash>0?"#ffffff":l.boss?"#ff3050":c.cssPrimary,i.shadowBlur=(8+l.flash*14)*n,i.beginPath(),i.arc(d,u,m,0,Math.PI*2),i.stroke(),i.shadowBlur=0,i.globalAlpha=1;let x=(l.boss?62:46)*n,g=(l.boss?8:6.5)*n,f=d-x*.5;f=Math.max(4*n,Math.min(s-x-26*n,f));let M=u-m-(l.boss?24:19)*n;i.font=`800 ${(l.boss?10.5:9.5)*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="bottom",i.lineWidth=3*n,i.strokeStyle="rgba(0,0,0,0.85)";let _=`${l.icon} ${l.name.toUpperCase()}`;i.strokeText(_,f+x*.5,M-1.5*n),i.fillStyle=l.boss?"#ffd1d8":"#ffffff",i.fillText(_,f+x*.5,M-1.5*n),i.fillStyle="rgba(5,5,10,0.85)",Rs(i,f-1.5*n,M-1.5*n,x+3*n,g+3*n,(g+3*n)*.5),i.fill();let E=Math.max(0,l.hp/l.maxHp),S=i.createLinearGradient(f,0,f+x,0);l.boss?(S.addColorStop(0,"#ff2d55"),S.addColorStop(1,"#ff8a3d")):(S.addColorStop(0,"#3ddc6a"),S.addColorStop(1,"#b6ff6a")),i.fillStyle=S,E>0&&(Rs(i,f,M,Math.max(g,x*E),g,g*.5),i.fill()),i.strokeStyle=l.boss?"#ffd27a":"rgba(255,255,255,0.75)",i.lineWidth=1*n,Rs(i,f,M,x,g,g*.5),i.stroke(),i.font=`900 ${8*n}px "Helvetica Neue", Arial, sans-serif`,i.textBaseline="middle",i.fillStyle="#ffffff",i.fillText(`${Math.ceil(l.hp)}`,f+x*.5,M+g*.5+.5*n)}else l.deathT>0&&(i.globalAlpha=l.deathT/.7,i.font=`900 ${13*n}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText("\u2726",d,u));i.restore()}}for(let l of e.fx){let h=l.life/l.maxLife;if(i.save(),i.globalAlpha=Math.max(0,h),l.kind==="ring"||l.kind==="coin"){let d=t(l.x,l.y),u=t(l.x+l.r,l.y),p=Math.abs(u.x-d.x)*n*(1.6-h*.6);i.strokeStyle=l.color,i.lineWidth=3*n*h+1,i.beginPath(),i.arc(d.x*n,d.y*n,p,0,Math.PI*2),i.stroke()}else if(l.kind==="bolt"){let d=t(l.x,l.y),u=t(l.x2,l.y2);i.strokeStyle=l.color,i.lineWidth=2.4*n,i.shadowColor=l.color,i.shadowBlur=8*n,i.beginPath();let p=6;for(let m=0;m<=p;m++){let x=m/p,g=m===0||m===p?0:(Math.random()-.5)*10,f=m===0||m===p?0:(Math.random()-.5)*10,M=(d.x+(u.x-d.x)*x+g)*n,_=(d.y+(u.y-d.y)*x+f)*n;m===0?i.moveTo(M,_):i.lineTo(M,_)}i.stroke()}else if(l.kind==="dash"){let d=t(l.x,l.y),u=t(l.x2,l.y2),p=i.createLinearGradient(d.x*n,d.y*n,u.x*n,u.y*n);p.addColorStop(0,"rgba(255,210,80,0)"),p.addColorStop(1,"rgba(255,240,170,0.95)"),i.strokeStyle=p,i.lineWidth=7*n*h+1,i.lineCap="round",i.beginPath(),i.moveTo(d.x*n,d.y*n),i.lineTo(u.x*n,u.y*n),i.stroke()}i.restore()}for(let l of e.floats){let h=t(l.x,l.y);if(!h.visible)continue;let d=l.life/l.maxLife;i.save(),i.globalAlpha=Math.min(1,d*1.6),i.font=`900 ${l.size*n*(1+(1-d)*.15)}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=3.5*n,i.strokeStyle="rgba(0,0,0,0.9)";let u=i.measureText(l.text).width*.5+4*n,p=Math.max(u,Math.min(s-u-22*n,h.x*n));i.strokeText(l.text,p,h.y*n),i.fillStyle=l.color,i.fillText(l.text,p,h.y*n),i.restore()}}function Yf(i,e,t,n,s,r){let a=Ca[e.floor-1],o=at[e.floor-1];i.save();let c=150*t,l=50*t,h=6*t,d=36*t;i.fillStyle="rgba(8,9,16,0.8)",Rs(i,h,d,c,l,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.lineWidth=1.2*t,i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font=`900 ${12*t}px Georgia, serif`,i.fillStyle="#ffe28a",i.fillText(`FLOOR ${e.floor}/10`,h+8*t,d+12*t),i.font=`800 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=o.cssPrimary,i.fillText(`${a.realm} \xB7 ${a.title}`,h+8*t,d+25*t),i.font=`900 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let u=h+8*t;for(let m=0;m<e.maxHearts;m++)i.fillStyle=m<e.hearts?"#ff4d6a":"rgba(255,255,255,0.22)",i.fillText("\u2665",u,d+39*t),u+=11*t;e.blessings.athena>0&&(i.fillStyle=e.shieldReady?"#ffd166":"rgba(255,255,255,0.25)",i.fillText("\u{1F6E1}",u+2*t,d+39*t)),i.textAlign="right";let p=rc.filter(m=>e.blessings[m.id]>0);if(p.length){let m=h,x=d+l+5*t;i.textAlign="left";for(let g of p){let f=`${g.icon}${e.blessings[g.id]>1?"x"+e.blessings[g.id]:""}`;i.font=`800 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let M=i.measureText(f).width+10*t;i.fillStyle="rgba(8,9,16,0.78)",Rs(i,m,x,M,18*t,9*t),i.fill(),i.strokeStyle=g.color,i.lineWidth=1*t,i.stroke(),i.fillStyle="#ffffff",i.textBaseline="middle",i.fillText(f,m+5*t,x+9.5*t),m+=M+4*t}}if(e.calloutT>0&&e.callout&&e.phase!=="blessing"){let m=Math.min(1,e.calloutT*1.8);i.globalAlpha=m;let x=s*.33,g=Math.min(n-44*t,310*t),f=50*t;i.fillStyle="rgba(8, 9, 16, 0.84)",i.strokeStyle="#ffd24a",i.lineWidth=1.8*t,Rs(i,(n-g)*.5,x-f*.5,g,f,10*t),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.font=`900 ${15*t}px Georgia, serif`,i.fillText(e.callout,n*.5,x-9*t),i.fillStyle="#f4ebd0",i.font=`700 ${10.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillText(e.calloutSub,n*.5,x+11*t),i.globalAlpha=1}i.restore()}var Ai=Da(La()),Rr=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],cs=Rr[0].length,wr=Rr.length;function Jf({onExit:i}){let e=Zt(null),t=Zt({x:0,y:0,active:!1}),n=Zt({x:0,y:0,active:!1,ox:0,oy:0}),s=Zt({x:0,y:0}),r=Zt(!1),a=Zt(i);a.current=i;let[o,c]=Fn("unknown"),[l,h]=Fn(25);Yi(()=>{let g=_=>{if(_.beta==null&&_.gamma==null)return;let E=_.gamma??0,S=_.beta??0;t.current.x=Math.max(-1,Math.min(1,E/22)),t.current.y=Math.max(-1,Math.min(1,(S-45)/22)),t.current.active=!0,c(b=>b==="on"?b:"on")},f=window.DeviceOrientationEvent;return!!f&&typeof f.requestPermission=="function"?c("needs"):f&&window.addEventListener("deviceorientation",g),window.__labOrient=g,()=>window.removeEventListener("deviceorientation",g)},[]);let d=()=>{let g=window.DeviceOrientationEvent;g&&typeof g.requestPermission=="function"?g.requestPermission().then(f=>{if(f==="granted"){let M=window.__labOrient;window.addEventListener("deviceorientation",M),c("on")}else c("denied")}).catch(()=>c("denied")):c("on")};Yi(()=>{let g={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},f=new Set,M=()=>{let S=0,b=0;f.forEach(y=>{let v=g[y];v&&(S+=v[0],b+=v[1])}),s.current={x:Math.max(-1,Math.min(1,S)),y:Math.max(-1,Math.min(1,b))}},_=S=>{g[S.code]&&(f.add(S.code),M(),S.preventDefault())},E=S=>{g[S.code]&&(f.delete(S.code),M())};return window.addEventListener("keydown",_),window.addEventListener("keyup",E),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",E)}},[]),Yi(()=>{let g=e.current;if(!g)return;let f=g.getContext("2d");if(!f)return;let M={c:1,r:1},_={c:cs-2,r:wr-2};for(let V=0;V<wr;V++)for(let U=0;U<cs;U++)Rr[V][U]==="S"&&(M={c:U,r:V}),Rr[V][U]==="E"&&(_={c:U,r:V});let E={x:M.c+.5,y:M.r+.5,vx:0,vy:0},S=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],y=0,v={x:b[0].x,y:b[0].y,stun:0},L=0,T=performance.now(),k=T,B=25,D=(V,U)=>V<0||U<0||V>=cs||U>=wr||Rr[U][V]==="#",q=()=>{let V=Math.floor(E.x-S),U=Math.floor(E.x+S),Z=Math.floor(E.y-S),Q=Math.floor(E.y+S);for(let he=Z;he<=Q;he++)for(let Me=V;Me<=U;Me++){if(!D(Me,he))continue;let we=Math.max(Me,Math.min(E.x,Me+1)),ne=Math.max(he,Math.min(E.y,he+1)),fe=E.x-we,Ie=E.y-ne,Xe=Math.hypot(fe,Ie);if(Xe<S)if(Xe>1e-6){let Ae=fe/Xe,Be=Ie/Xe;E.x=we+Ae*S,E.y=ne+Be*S;let nt=E.vx*Ae+E.vy*Be;nt<0&&(E.vx-=1.4*nt*Ae,E.vy-=1.4*nt*Be)}else{let Ae=E.x-Me,Be=Me+1-E.x,nt=E.y-he,Je=he+1-E.y,et=Math.min(Ae,Be,nt,Je);et===Ae?(E.x=Me-S,E.vx=-Math.abs(E.vx)*.4):et===Be?(E.x=Me+1+S,E.vx=Math.abs(E.vx)*.4):et===nt?(E.y=he-S,E.vy=-Math.abs(E.vy)*.4):(E.y=he+1+S,E.vy=Math.abs(E.vy)*.4)}}},I=V=>{r.current||(r.current=!0,a.current(V))},O=V=>{let U=Math.min(.033,Math.max(.001,(V-T)/1e3));T=V;let Z=(V-k)/1e3,Q=Math.max(0,25-Z);Math.ceil(Q)!==B&&(B=Math.ceil(Q),h(B)),Q<=0&&I(!0);let he=0,Me=0;t.current.active&&(he+=t.current.x,Me+=t.current.y),n.current.active&&(he+=n.current.x,Me+=n.current.y),he+=s.current.x,Me+=s.current.y,he=Math.max(-1.4,Math.min(1.4,he)),Me=Math.max(-1.4,Math.min(1.4,Me));let we=9.5;E.vx+=he*we*U,E.vy+=Me*we*U;let ne=Math.exp(-2.2*U);E.vx*=ne,E.vy*=ne;let fe=Math.hypot(E.vx,E.vy);fe>5.5&&(E.vx*=5.5/fe,E.vy*=5.5/fe);let Ie=3;for(let me=0;me<Ie;me++)E.x+=E.vx*U/Ie,E.y+=E.vy*U/Ie,q();v.stun>0&&(v.stun-=U);let Xe=b[(y+1)%b.length],Ae=Xe.x-v.x,Be=Xe.y-v.y,nt=Math.hypot(Ae,Be);nt<.08?y=(y+1)%b.length:(v.x+=Ae/nt*1.15*U,v.y+=Be/nt*1.15*U);let Je=Math.hypot(E.x-v.x,E.y-v.y);if(Je<.62&&v.stun<=0){let me=Je>1e-4?(E.x-v.x)/Je:0,W=Je>1e-4?(E.y-v.y)/Je:-1;E.vx=me*4.2,E.vy=W*4.2,v.stun=.8}Math.hypot(E.x-(_.c+.5),E.y-(_.r+.5))<.42&&I(!0);let et=Math.min(window.devicePixelRatio||1,2),Fe=g.clientWidth,Y=g.clientHeight;(g.width!==Math.floor(Fe*et)||g.height!==Math.floor(Y*et))&&(g.width=Math.floor(Fe*et),g.height=Math.floor(Y*et)),f.setTransform(et,0,0,et,0,0),f.fillStyle="#050407",f.fillRect(0,0,Fe,Y);let J=Math.min((Fe-24)/cs,(Y-150)/wr),ue=(Fe-J*cs)/2,de=92+Math.max(0,(Y-150-J*wr)/2),te=Z;for(let me=0;me<wr;me++)for(let W=0;W<cs;W++){let K=ue+W*J,pe=de+me*J;if(Rr[me][W]==="#"){let be=f.createLinearGradient(K,pe,K,pe+J);be.addColorStop(0,"#4a4036"),be.addColorStop(1,"#241d17"),f.fillStyle=be,f.fillRect(K,pe,J+.5,J+.5),f.strokeStyle="rgba(0,0,0,0.55)",f.lineWidth=1,f.strokeRect(K+.5,pe+.5,J-1,J-1),f.fillStyle="rgba(255,220,160,0.06)",f.fillRect(K+2,pe+2,J-4,J*.18)}else f.fillStyle=(me+W)%2===0?"#1a1512":"#171310",f.fillRect(K,pe,J+.5,J+.5)}for(let[me,W]of[[0,2],[cs-1,4],[0,8],[cs-1,10],[5,0]]){let K=ue+(me+.5)*J,pe=de+(W+.5)*J,be=.75+.25*Math.sin(te*13+me*2+W),F=f.createRadialGradient(K,pe,1,K,pe,J*2.2*be);F.addColorStop(0,"rgba(255,170,60,0.55)"),F.addColorStop(1,"rgba(255,120,20,0)"),f.fillStyle=F,f.beginPath(),f.arc(K,pe,J*2.2*be,0,Math.PI*2),f.fill(),f.fillStyle=`rgba(255,${Math.floor(190+40*be)},90,0.95)`,f.beginPath(),f.ellipse(K,pe-2,J*.12,J*.22*be,0,0,Math.PI*2),f.fill()}{let me=ue+(_.c+.5)*J,W=de+(_.r+.5)*J,K=.8+.2*Math.sin(te*5),pe=f.createRadialGradient(me,W,1,me,W,J*1.1);pe.addColorStop(0,`rgba(255,236,150,${.95*K})`),pe.addColorStop(.6,"rgba(255,190,60,0.55)"),pe.addColorStop(1,"rgba(255,170,40,0)"),f.fillStyle=pe,f.beginPath(),f.arc(me,W,J*1.1,0,Math.PI*2),f.fill(),f.strokeStyle="#ffe27a",f.lineWidth=3,f.beginPath(),f.arc(me,W,J*.38,0,Math.PI*2),f.stroke(),f.save(),f.translate(me,W),f.rotate(te*1.8),f.strokeStyle="rgba(255,245,200,0.8)",f.lineWidth=2,f.beginPath(),f.arc(0,0,J*.26,0,Math.PI*1.3),f.stroke(),f.restore()}{let me=ue+v.x*J,W=de+v.y*J,K=f.createRadialGradient(me,W,1,me,W,J*.7);K.addColorStop(0,"rgba(10,0,0,0.95)"),K.addColorStop(.7,"rgba(60,10,10,0.55)"),K.addColorStop(1,"rgba(80,0,0,0)"),f.fillStyle=K,f.beginPath(),f.arc(me,W,J*.7,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(210,180,140,0.75)",f.lineWidth=2.5,f.beginPath(),f.arc(me-J*.2,W-J*.18,J*.16,Math.PI*.9,Math.PI*1.9),f.stroke(),f.beginPath(),f.arc(me+J*.2,W-J*.18,J*.16,Math.PI*1.1,Math.PI*2.1),f.stroke(),f.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",f.beginPath(),f.arc(me-J*.1,W-J*.05,J*.045,0,Math.PI*2),f.fill(),f.beginPath(),f.arc(me+J*.1,W-J*.05,J*.045,0,Math.PI*2),f.fill()}{let me=ue+E.x*J,W=de+E.y*J,K=S*J;f.fillStyle="rgba(0,0,0,0.45)",f.beginPath(),f.ellipse(me+2,W+3,K,K*.8,0,0,Math.PI*2),f.fill();let pe=f.createRadialGradient(me-K*.35,W-K*.4,K*.1,me,W,K);pe.addColorStop(0,"#ffffff"),pe.addColorStop(.35,"#f1d59a"),pe.addColorStop(.75,"#b8862f"),pe.addColorStop(1,"#5a3d12"),f.fillStyle=pe,f.beginPath(),f.arc(me,W,K,0,Math.PI*2),f.fill()}n.current.active&&(f.strokeStyle="rgba(255,220,140,0.5)",f.lineWidth=2,f.beginPath(),f.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),f.stroke()),L=requestAnimationFrame(O)};return L=requestAnimationFrame(O),()=>cancelAnimationFrame(L)},[]);let u=g=>{g.preventDefault(),g.stopPropagation();try{g.currentTarget.setPointerCapture(g.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:g.clientX,oy:g.clientY}},p=g=>{if(!n.current.active)return;g.stopPropagation();let f=(g.clientX-n.current.ox)/60,M=(g.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,f)),n.current.y=Math.max(-1,Math.min(1,M))},m=g=>{g.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},x={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Ai.jsxs)("div",{onPointerDown:u,onPointerMove:p,onPointerUp:m,onPointerCancel:m,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Ai.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Ai.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Ai.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Ai.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",l,"s"]})]}),(0,Ai.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[o!=="on"&&(0,Ai.jsx)("button",{style:x,onPointerDown:g=>{g.stopPropagation(),d()},children:o==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Ai.jsx)("button",{style:{...x,opacity:.8},onPointerDown:g=>{g.stopPropagation(),r.current||(r.current=!0,a.current(!0))},children:"Escape"})]})]})}var Ye=Da(La()),Qf="wrath_cam_preset_v14",Jh=["ball","low","high"];function Kf(){try{let i=window.localStorage.getItem(Qf);if(i==="ball"||i==="low"||i==="high")return i}catch{}return"ball"}function NE(i){try{window.localStorage.setItem(Qf,i)}catch{}}var BE=qi.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function FE(i,e){let t=qi[i],n=BE[i],s=Math.max(0,Math.min(n.total,e));for(let a=1;a<n.cum.length;a++)if(s<=n.cum[a]||a===n.cum.length-1){let o=Math.max(1e-4,n.cum[a]-n.cum[a-1]),c=Math.max(0,Math.min(1,(s-n.cum[a-1])/o)),l=t.points3d[a-1],h=t.points3d[a];return{x:l.x+(h.x-l.x)*c,y:l.y+(h.y-l.y)*c,z:l.z+(h.z-l.z)*c,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var Qh=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.065,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.13,a),c.gain.exponentialRampToValueAtTime(.001,a+.24),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,r),o.gain.setValueAtTime(.14,r),o.gain.exponentialRampToValueAtTime(.001,r+.36),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=(Math.random()*2-1)*Math.exp(-o/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.06,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.14,a),c.gain.exponentialRampToValueAtTime(.001,a+.25),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let a=at[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?a*2:a*.75,n),s.frequency.exponentialRampToValueAtTime(t?a*.55:a*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let a=t+r*.12,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.14,a),c.gain.exponentialRampToValueAtTime(.001,a+.3),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++){let c=o/this.ctx.sampleRate;n[o]=(Math.random()*2-1)*Math.exp(-c*26)*.6+Math.sin(2*Math.PI*1860*c)*Math.exp(-c*14)*.25+Math.sin(2*Math.PI*2740*c)*Math.exp(-c*18)*.18}let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let a=this.ctx.createGain();a.gain.setValueAtTime(.5,e),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),[98,98,130.8].forEach((o,c)=>{if(!this.ctx)return;let l=e+.05+c*.13,h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(o,l),h.frequency.linearRampToValueAtTime(o*.94,l+.11),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(.16,l+.02),d.gain.exponentialRampToValueAtTime(.001,l+.12);let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=700,h.connect(u),u.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,a)=>{if(!this.ctx)return;let o=e+a*.11,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(r,o),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(.2,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+.45),c.connect(l),l.connect(this.ctx.destination),c.start(o),c.stop(o+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=600,t.connect(s),s.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},jf="wrath_pinball_best_v1";function dc(){try{let i=window.localStorage.getItem(jf),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function hc(i){try{window.localStorage.setItem(jf,String(Math.floor(i)))}catch{}}function Kh(){return{mode:"attract",time:0,score:0,best:dc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:Li.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:ci.map(()=>0),targetDown:hi.map(()=>!1),targetFlash:hi.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:qi.map(()=>0),godFlash:at.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:Ln.x,y:Ln.y,heading:0,phase:0,t:0,dur:zh,fromX:Ln.x,fromY:Ln.y,toX:Ln.x,toY:Ln.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1},labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function uc(i,e,t,n,s,r){let a=s-t,o=r-n,c=a*a+o*o,l=0;return c>1e-6&&(l=Math.max(0,Math.min(1,((i-t)*a+(e-n)*o)/c))),{cx:t+l*a,cy:n+l*o,t:l}}function UE({hud:i,onStart:e,onSound:t,questMode:n,onMode:s,onUpgrades:r,onPause:a,paused:o,drachmas:c,camPreset:l,onCam:h}){let d=at[Math.max(0,Math.min(9,i.realm-1))],u="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",p={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,Ye.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,Ye.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}}),(0,Ye.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${d.cssPrimary}44`},children:[(0,Ye.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,Ye.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,Ye.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${d.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,Ye.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}})]}),(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,Ye.jsx)("div",{style:{flex:1}}),(0,Ye.jsxs)("div",{style:{display:"flex",gap:3,flexShrink:0,alignItems:"center"},children:[(0,Ye.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":l,onClick:h,title:"Camera: BALL / LOW / HIGH",style:{...p,padding:"0 5px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif'},children:["CAM\xB7",l.toUpperCase()]}),(0,Ye.jsx)("div",{"data-v13":"mode-toggle",style:{display:"flex",height:22,borderRadius:999,border:"1px solid #c9a24a",overflow:"hidden",background:"#111217"},children:["quest","classic"].map(m=>(0,Ye.jsx)("button",{type:"button","data-v13-mode":m,onClick:()=>s(m),style:{border:"none",padding:"0 6px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.3,cursor:"pointer",color:n===m?"#1a1206":"#d9c28a",background:n===m?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:m==="quest"?"QUEST":"CLASSIC"},m))}),n==="quest"&&(0,Ye.jsxs)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:r,"data-v13":"upgrades-btn",children:["\u25C9",c]}),i.mode==="playing"&&(0,Ye.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:a,"data-v13":"pause-btn",children:o?"\u25B6":"\u275A\u275A"}),(0,Ye.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:e,children:"New"}),(0,Ye.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:t,children:i.sound?"On":"Off"})]})]}),(0,Ye.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${d.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${d.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,Ye.jsxs)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:[Math.round(i.score).toLocaleString("en-US"),(0,Ye.jsxs)("span",{"data-v14":"best",style:{marginLeft:8,fontSize:10,fontWeight:700,letterSpacing:.4,color:"#d9c28a",textShadow:"none",verticalAlign:"middle",whiteSpace:"nowrap"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?" \xB7 \u2605"+i.summits:""]})]}),(0,Ye.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":d.cssPrimary,textShadow:`0 0 7px ${d.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${d.level}/10 ${d.name}`})]}),(0,Ye.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,Ye.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,Ye.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${d.cssPrimary}, ${d.cssAccent})`,boxShadow:`0 0 8px ${d.cssPrimary}`,transition:"width 120ms linear"}})}),(0,Ye.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,Ye.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,Ye.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function OE(){let i=Zt(null),e=Zt(null),t=Zt(null),n=Zt(Kh()),s=Zt(null),r=Zt(!1),a=Zt(new Qh),o=Zt(new Map),c=Zt({L:!1,R:!1}),l=Zt(Pa()),h=Zt(As()),d=Zt(Wh()),u=Zt(!1),p=Zt(!1),m=Zt(!1),[x,g]=Fn(()=>Wh()),f=Zt(Kf()),[M,_]=Fn(()=>Kf()),E=on(()=>{let W=Jh[(Jh.indexOf(f.current)+1)%Jh.length];f.current=W,NE(W),_(W)},[]),S=Zt(0),b=Zt(0);Yi(()=>(document.body.classList.toggle("wrath-quest-fs",x==="quest"),()=>document.body.classList.remove("wrath-quest-fs")),[x]);let[y,v]=Fn(!1),[L,T]=Fn(!1),[k,B]=Fn([]),[D,q]=Fn(!1),[I,O]=Fn(()=>({drachmas:As().drachmas,floor:1,phase:"combat",mode:"attract",dashFrac:1,dashReady:!0,upgrades:As().upgrades,bestFloor:As().bestFloor})),[V,U]=Fn(!1),[Z,Q]=Fn({score:0,best:dc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),he=on(()=>{let W=n.current,K=c.current.L,pe=c.current.R;o.current.forEach(St=>{St==="L"&&(K=!0),St==="R"&&(pe=!0)}),W.tilted&&(K=!1,pe=!1);let be=!1,F=!1;for(let St of W.flippers){let ut=St.side==="L"?K:pe;ut&&!St.pressed&&(be=!0),!ut&&St.pressed&&(F=!0),St.pressed=ut}be?a.current.flipper(!0):F&&a.current.flipper(!1)},[]),Me=on(()=>{o.current.clear(),c.current.L=!1,c.current.R=!1;let W=n.current;for(let K of W.flippers)K.pressed=!1},[]),we=on((W,K,pe,be=1.8)=>{let F=n.current;F.bannerText=W,F.bannerSub=K,F.bannerColor=pe,F.bannerT=be},[]),ne=on((W=!0)=>{let K=n.current,pe={id:K.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};K.balls.push(pe),W&&(K.autoLaunchTimer=.42)},[]),fe=on((W=1)=>{let K=n.current,pe=!1;for(let be of K.balls)be.shooter&&(be.shooter=!1,be.vy=-(1020+W*240+Math.random()*80),be.vx=-15,pe=!0);pe&&(K.sisyphusPush=1,K.sisyphusReturn=0,K.plungerPull=0,K.plungerCharging=!1,a.current.launch())},[]),Ie=on(()=>{a.current.unlock();let W=Math.max(n.current.best,dc()),K=Kh();K.mode="playing",K.best=W,K.camY=2225,n.current=K,globalThis.__wrathGame=K,ne(!0);let pe=l.current;d.current==="quest"?(h.current=As(),kf(pe,h.current),globalThis.__wrathQuest=pe):Object.assign(pe,Pa()),p.current=!1,v(!1),T(!1),d.current!=="quest"&&we("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",at[0].cssPrimary,2)},[ne,we]),Xe=on(W=>{let K=n.current;if(!K.labyrinthActive)return;K.labyrinthActive=!1,K.labyrinthCooldown=12;let pe=K.balls.find(be=>be.id===K.labyrinthBallId)??K.balls.find(be=>!be.dead);W&&(K.score+=15e3*K.mult,K.score>K.best&&(K.best=K.score,hc(K.best)),K.labyrinthShield=3,we("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),a.current.labyrinthTone(!0)),pe&&(pe.x=bn.x,pe.y=bn.y-6,pe.vx=(Math.random()-.5)*60,pe.vy=-980,pe.stuckT=0,pe.stuckX=pe.x,pe.stuckY=pe.y,pe.rampCooldown=Math.max(pe.rampCooldown,.6)),s.current?.spawnBurst(bn.x,bn.y,16769658,22,4.5),K.lightningFlash=.6,U(!1),r.current=!1},[we]),Ae=on(()=>{a.current.enabled=!a.current.enabled,a.current.enabled&&a.current.unlock(),Q(W=>({...W,sound:a.current.enabled}))},[]),Be=on(W=>{let K=n.current;if(!(K.mode!=="playing"||K.tilted)){K.tiltCount+=1,K.tiltDecay=3.5,K.shakeX=W*10,K.shakeY=-6,K.shakeT=.16;for(let pe of K.balls)!pe.shooter&&!pe.pegasusCarry&&(pe.vx+=W*115,pe.vy-=75);K.tiltCount>=3?(K.tilted=!0,Me(),we("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):we("NUDGE!",K.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[Me,we]),nt=on(()=>{a.current.unlock(),d.current==="quest"&&(u.current=!0)},[]),Je=on(W=>{if(d.current===W)return;d.current=W,Uf(W),g(W);let K=Kh();K.best=Math.max(n.current.best,dc()),n.current=K,globalThis.__wrathGame=K,Object.assign(l.current,Pa()),p.current=!1,v(!1),T(!1),Me()},[Me]),et=on(()=>{h.current=As(),O(W=>({...W,drachmas:h.current.drachmas,upgrades:{...h.current.upgrades},bestFloor:h.current.bestFloor})),m.current=!0,q(!0)},[]),Fe=on(()=>{m.current=!1,q(!1)},[]),Y=on(W=>{let K=h.current,pe=K.upgrades[W],be=Xh(W,pe);be===null||K.drachmas<be||(K.drachmas-=be,K.upgrades[W]=pe+1,Aa(K),a.current.bumper(660),O(F=>({...F,drachmas:K.drachmas,upgrades:{...K.upgrades}})))},[]),J=on(()=>{if(n.current.mode!=="playing")return;let K=!p.current;p.current=K,v(K),K&&Me()},[Me]),ue=on(W=>{let K=l.current;if(K.phase!=="blessing")return;Vf(K,W);let pe=Math.min(10,K.floor+1);Yh(K,pe);let be=Ca[pe-1];ls(K,`FLOOR ${pe} \xB7 ${be.realm}`,`DEFEAT THE ${be.foes[0].toUpperCase()}S & ${be.boss.toUpperCase()}!`,2),a.current.realmUp(at[pe-1].noteHz),T(!1)},[]),de=on(W=>{let K=n.current,pe=K.pegasus;pe.cooldown>0||W.pegasusCarry||(pe.cooldown=4.5,pe.charge+=1,pe.active=!0,pe.carryBallId=W.id,pe.x=W.x,pe.y=W.y,pe.z=2.6,W.pegasusCarry=!0,W.pegasusTargetY=Math.max(135,W.y-500),W.vx=0,W.vy=-440,a.current.pegasusSwoop(),s.current?.spawnBurst(W.x,W.y,16771189,18,4.5),pe.charge>=2?(pe.charge=0,K.mult=Math.min(8,K.mult+1),K.score+=5e4*K.mult,K.score>K.best&&(K.best=K.score,hc(K.best)),we("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${K.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(K.score+=2e4*K.mult,K.score>K.best&&(K.best=K.score,hc(K.best)),we("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[we]),te=on(W=>{W.preventDefault(),a.current.unlock();let K=n.current;if(K.mode==="attract"||K.mode==="gameover"){Ie();return}let pe=i.current;if(!pe)return;try{pe.setPointerCapture(W.pointerId)}catch{}let be=pe.getBoundingClientRect(),F=(W.clientX-be.left)/Math.max(1,be.width),St=(W.clientY-be.top)/Math.max(1,be.height);if(K.balls.some(Lt=>Lt.shooter)&&fe(1),St<.22){Be(F<.5?-1:1);return}let ut=F<.5?"L":"R";o.current.set(W.pointerId,ut),he()},[Ie,fe,Be,he]),me=on(W=>{o.current.has(W.pointerId)&&(o.current.delete(W.pointerId),he())},[he]);return Yi(()=>{let W=F=>{a.current.unlock();let St=n.current;F.code==="ShiftLeft"||F.code==="ArrowLeft"||F.code==="KeyZ"?(c.current.L=!0,he(),F.code==="ShiftLeft"&&d.current==="quest"&&St.mode==="playing"&&!St.balls.some(ut=>ut.shooter)&&nt()):F.code==="ShiftRight"||F.code==="ArrowRight"||F.code==="Slash"?(c.current.R=!0,he(),F.code==="ShiftRight"&&d.current==="quest"&&St.mode==="playing"&&!St.balls.some(ut=>ut.shooter)&&nt()):F.code==="Space"||F.code==="Enter"?St.mode!=="playing"?Ie():d.current==="quest"&&F.code==="Space"&&!St.balls.some(ut=>ut.shooter)?nt():fe(1):F.code==="KeyD"&&d.current==="quest"?nt():F.code==="KeyP"?J():F.code==="KeyX"?Be(-1):F.code==="Period"&&Be(1)},K=F=>{F.code==="ShiftLeft"||F.code==="ArrowLeft"||F.code==="KeyZ"?(c.current.L=!1,he()):(F.code==="ShiftRight"||F.code==="ArrowRight"||F.code==="Slash")&&(c.current.R=!1,he())},pe=F=>{F.touches.length===0&&(o.current.clear(),he())},be=()=>{document.hidden&&Me()};return window.addEventListener("keydown",W),window.addEventListener("keyup",K),window.addEventListener("blur",Me),window.addEventListener("touchend",pe,{passive:!0}),window.addEventListener("touchcancel",Me,{passive:!0}),document.addEventListener("visibilitychange",be),()=>{window.removeEventListener("keydown",W),window.removeEventListener("keyup",K),window.removeEventListener("blur",Me),window.removeEventListener("touchend",pe),window.removeEventListener("touchcancel",Me),document.removeEventListener("visibilitychange",be)}},[he,Me,Ie,fe,Be,nt,J]),Yi(()=>{let W=e.current,K=t.current,pe=i.current;if(!W||!K||!pe)return;let be=null;try{be=new ic(W),s.current=be,globalThis.__wrathWebGL=!0}catch(A){console.error("WebGL init failed:",A),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let F=new ResizeObserver(()=>{let A=pe.getBoundingClientRect(),C=Math.max(1,Math.floor(A.width)),j=Math.max(1,Math.floor(A.height));be?.resize(C,j);let ee=Math.min(window.devicePixelRatio||1,2);K.width=Math.floor(C*ee),K.height=Math.floor(j*ee)});F.observe(pe);let St=0,ut=performance.now(),Lt=0,De=A=>{let C=n.current;C.score+=A*C.mult,C.score>C.best&&(C.best=C.score,hc(C.best))},Nt=()=>d.current==="quest"&&l.current.active,ct=()=>{let A=l.current;return Nt()&&(p.current||m.current||A.phase==="blessing")},mt=()=>{let A=n.current,C=null;for(let j of A.balls)j.dead||(!C||j.y<C.y)&&(C=j);return C},H=()=>n.current,w=A=>{let C=H();C.shakeX=(Math.random()<.5?-1:1)*A,C.shakeY=(Math.random()<.5?-1:1)*A*.6,C.shakeT=Math.max(C.shakeT,.2)},se=(A,C,j,ee)=>{(A||C)&&(S.current=Math.max(S.current,.035),b.current=Math.max(b.current,A?.09:.06)),A&&w(5),j&&ee&&w(9)},Ce=(A,C,j)=>{let ee=l.current,Pe=h.current;if(!A.alive||ee.phase!=="combat")return;let ve=qh(Pe)*$h(ee)*C,it=j!==null&&ee.dashBallId===j.id&&ee.dashT>0;it&&(ve*=1.6+Pe.upgrades.dash*.12+ee.blessings.hermes*.35,ee.dashBallId=null,ee.dashT=0),A.hitCd=.22;let Ft=oc(ee,Pe,A,ve);se(Ft.crit,it,Ft.killed,A.boss),it&&Tr(ee,A.x,A.y-A.r-34,"DASH STRIKE!","#ffd75e",12),be?.spawnBurst(A.x,A.y,it?16766814:16773568,it?14:6,3),De(Math.round(ve)*10)},_e=()=>{let A=l.current,C=h.current;if(A.phase!=="combat"||lc(A).length>0)return;A.gateOpen=!0,A.gateShatter=1,w(8),S.current=Math.max(S.current,.035),b.current=Math.max(b.current,.08),A.phase="cleared",A.phaseT=0;let j=ac(A,C,12+A.floor*4,197,Sr(A.floor)+60);C.bestFloor<A.floor&&(C.bestFloor=A.floor),Aa(C),De(1e4*A.floor),Oe(),A.floor>=10?ls(A,"FLOOR CLEARED! GATE UNLOCKED!","ZEUS'S AVATAR HAS FALLEN!",2.2):ls(A,"FLOOR CLEARED! GATE UNLOCKED!","+"+j+" DRACHMAS \xB7 CLIMB TO FLOOR "+(A.floor+1)+"!",2.2),a.current.realmUp(at[A.floor-1].noteHz)},Oe=()=>{let A=n.current;A.lightningFlash=Math.max(A.lightningFlash,.7),A.realmFlash=1},Ve=(A,C)=>{if(!Nt())return;let ee=l.current.enemies.find(Pe=>Pe.alive&&Pe.bumper===A);ee&&ee.hitCd<=0&&Ce(ee,1,C),_e()},xe=(A,C)=>{if(!Nt())return;let ee=l.current.enemies.find(Pe=>Pe.alive&&Pe.target===A);ee&&ee.hitCd<=0&&Ce(ee,1.25,C),_e()},Ee=(A,C)=>{if(!Nt())return;let j=l.current,ee=h.current;if(j.blessings.poseidon<=0||j.phase!=="combat"||j.flipperWaveCd>0)return;j.flipperWaveCd=.45;let Pe=170;Ia(j,{kind:"ring",x:A.x,y:A.y,x2:A.x,y2:A.y,life:.5,maxLife:.5,color:"#3fb8ff",r:Pe*.6});let ve=!1;for(let it of j.enemies)it.alive&&Math.hypot(it.x-A.x,it.y-A.y)<Pe&&(oc(j,ee,it,qh(ee)*$h(j)*.6*j.blessings.poseidon,{crit:!1}),ve=!0);ve&&_e()},ke=A=>{let C=l.current;if(!(C.phase!=="combat"||A.shooter||A.rampId!==null)){for(let j of C.enemies){if(!j.alive||j.bumper>=0||j.target>=0||j.hitCd>0)continue;let ee=A.x-j.x,Pe=A.y-j.y,ve=j.r+9.5,it=Math.hypot(ee,Pe);if(it<ve&&it>1e-4){let Ft=ee/it,an=Pe/it;A.x=j.x+Ft*(ve+.5),A.y=j.y+an*(ve+.5);let hn=A.vx*Ft+A.vy*an;hn<0&&(A.vx-=1.6*hn*Ft,A.vy-=1.6*hn*an),A.vx+=Ft*120,A.vy+=an*120,Ce(j,1,A)}}_e()}},je=A=>{let C=l.current;if(A.shooter||A.rampId!==null||A.pegasusCarry||A.odysseyCarry)return;let j=Sr(C.floor);C.gateOpen?C.phase==="cleared"&&C.floor<10&&A.y<j-9.5&&z():C.phase==="combat"&&A.vy<0&&A.y-9.5<j&&A.y>j-80&&(A.y=j+9.5,A.vy=Math.max(160,Math.abs(A.vy)*.55),C.calloutT<=.2&&ls(C,"GOLDEN GATE SEALED",lc(C).length+" FOES REMAIN ON FLOOR "+C.floor,.9))},z=()=>{let A=l.current;A.phase!=="cleared"||A.floor>=10||(A.phase="blessing",A.picker=zf(A),B([...A.picker]),T(!0),Me())},ge=()=>{let A=l.current,C=h.current,j=n.current;if(!u.current||(u.current=!1,!Nt()||j.mode!=="playing"||A.dashCd>0||ct()))return;let ee=j.balls.find(Se=>!Se.dead&&!Se.shooter&&!Se.pegasusCarry&&!Se.odysseyCarry&&Se.rampId===null);if(!ee)return;let Pe=lc(A),ve=197,it=Sr(A.floor)+30,Ft=null;if(Pe.length>0){let Se=1/0;for(let oe of Pe){let ce=Math.hypot(oe.x-ee.x,oe.y-ee.y);ce<Se&&(Se=ce,Ft=oe)}ve=Ft.x,it=Ft.y}else if(!A.gateOpen)return;let an=ve-ee.x,hn=it-ee.y,X=Math.hypot(an,hn)||1;an/=X,hn/=X;let N=1180+C.upgrades.dash*50;ee.vx=an*N,ee.vy=hn*N,ee.stuckT=0,ee.stuckX=ee.x,ee.stuckY=ee.y,A.dashCd=Zh(A,C),A.dashFlash=1,A.dashBallId=ee.id,A.dashT=1.1,A.dashTargetId=Ft?Ft.id:-1,Ia(A,{kind:"dash",x:ee.x,y:ee.y,x2:ee.x+an*120,y2:ee.y+hn*120,life:.4,maxLife:.4,color:"#ffd75e",r:0}),be?.spawnBurst(ee.x,ee.y,16766814,16,2),a.current.pegasusSwoop()},Le=A=>{let C=l.current,j=h.current,ee=n.current;if(!(!Nt()||ee.mode!=="playing")&&!(p.current||m.current)&&(Wf(C,A),C.dashT>0&&(C.dashT-=A,C.dashT<=0&&(C.dashBallId=null)),C.phase!=="blessing")){if(ge(),C.blessings.ares>0&&(C.trailT-=A,C.trailT<=0)){C.trailT=.06;for(let Pe of ee.balls)!Pe.dead&&!Pe.shooter&&be?.spawnBurst(Pe.x,Pe.y+6,16738858,1,1.2)}if(C.phase==="cleared")if(C.phaseT+=A,C.floor>=10){if(C.phaseT>1.4){C.phase="victory",j.wins+=1,j.bestFloor=10;let Pe=ac(C,j,120,197,120);Aa(j),ls(C,"OLYMPUS CONQUERED!","ODYSSEY COMPLETE \xB7 +"+Pe+" DRACHMAS",6),ee.mode="gameover"}}else{let Pe=mt();(C.phaseT>6||Pe&&Pe.y<Of(C.floor)-250)&&z()}}},Ue=A=>{let C=l.current;if(C.shieldReady)C.shieldReady=!1,Tr(C,A.x,A.y-60,"AEGIS SAVED YOU!","#ffd166",14);else if(C.hearts>0)C.hearts-=1,Tr(C,A.x,A.y-60,"-1 \u2665","#ff4d6a",16);else return!1;return A.dead=!1,A.shooter=!1,A.x=197,A.y=2330,A.vx=(Math.random()-.5)*80,A.vy=-760,A.z=0,A.rampId=null,A.stuckT=0,A.stuckX=A.x,A.stuckY=A.y,be?.spawnBurst(A.x,A.y,16765286,18,4),ls(C,"THE FATES SPARE YOU!",C.hearts+" HEART"+(C.hearts===1?"":"S")+" LEFT",1.4),a.current.realmUp(330),!0},qe=A=>{let C=n.current;C.time+=A;for(let X=0;X<C.bumperFlash.length;X++)C.bumperFlash[X]=Math.max(0,C.bumperFlash[X]-A*4.5);for(let X=0;X<C.targetFlash.length;X++)C.targetFlash[X]=Math.max(0,C.targetFlash[X]-A*4);for(let X=0;X<C.slingFlash.length;X++)C.slingFlash[X]=Math.max(0,C.slingFlash[X]-A*5);for(let X=0;X<C.checkpointFlash.length;X++)C.checkpointFlash[X]=Math.max(0,C.checkpointFlash[X]-A*3);for(let X=0;X<C.checkpointCooldown.length;X++)C.checkpointCooldown[X]=Math.max(0,C.checkpointCooldown[X]-A);for(let X=0;X<C.rampFlash.length;X++)C.rampFlash[X]=Math.max(0,C.rampFlash[X]-A*2.2);for(let X=0;X<C.godFlash.length;X++)C.godFlash[X]=Math.max(0,C.godFlash[X]-A*2.8);C.lightningFlash=Math.max(0,C.lightningFlash-A*1.4),C.realmFlash=Math.max(0,C.realmFlash-A*1.8),C.bannerT>0&&(C.bannerT=Math.max(0,C.bannerT-A)),C.pegasus.cooldown>0&&(C.pegasus.cooldown=Math.max(0,C.pegasus.cooldown-A)),C.odyssey.cooldown>0&&(C.odyssey.cooldown=Math.max(0,C.odyssey.cooldown-A));{let X=C.odyssey;if(X.phase===0){let N=Ln.x+Math.sin(C.time*.5)*26,Se=Ln.y+Math.cos(C.time*.37)*10,oe=N-X.x;X.x+=(N-X.x)*Math.min(1,A*3),X.y+=(Se-X.y)*Math.min(1,A*3);let rt=(oe>=0?0:Math.PI)-X.heading;for(;rt>Math.PI;)rt-=Math.PI*2;for(;rt<-Math.PI;)rt+=Math.PI*2;X.heading+=rt*Math.min(1,A*2.5),X.rowRate=1,X.carry=!1}else if(X.phase===1){X.t+=A;let N=Math.min(1,X.t/X.dur),Se=N*N*(3-2*N),oe=X.toX-X.fromX,ce=X.toY-X.fromY,rt=Math.hypot(oe,ce)||1,Yt=Math.sin(N*Math.PI)*Math.min(70,rt*.18)*(X.toX>=X.fromX?-1:1),kt=X.fromX+oe*Se+-ce/rt*Yt,zt=X.fromY+ce*Se+oe/rt*Yt,$t=kt-X.x,tn=zt-X.y;$t*$t+tn*tn>.01&&(X.heading=Math.atan2(tn,$t)),X.x=kt,X.y=zt,X.rowRate=2.6,X.carry=!0;let vt=C.balls.find(En=>En.id===X.ballId);vt&&!vt.dead&&(vt.x=X.x+7,vt.y=X.y,vt.vx=0,vt.vy=0,vt.z=.92,vt.odysseyCarry=!0),N>=1&&(vt&&!vt.dead&&(vt.odysseyCarry=!1,vt.x=X.destX,vt.y=X.destY,vt.z=0,vt.vx=(Math.random()-.5)*120,vt.vy=X.destName==="OLYMPUS"?-150:190,vt.stuckT=0,vt.stuckX=vt.x,vt.stuckY=vt.y,vt.boxT=0,vt.boxMinX=vt.boxMaxX=vt.x,vt.boxMinY=vt.boxMaxY=vt.y,vt.rampCooldown=Math.max(vt.rampCooldown,.8),be?.spawnBurst(vt.x,vt.y,8382719,18,4)),X.ballId=null,X.carry=!1,X.cooldown=Cf,X.phase=2,X.t=0,X.dur=1.3,X.fromX=X.x,X.fromY=X.y,we(`LANDED AT ${X.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{X.t+=A;let N=Math.min(1,X.t/X.dur),Se=N*N*(3-2*N),oe=Ln.x+Math.sin(C.time*.5)*26,ce=Ln.y+Math.cos(C.time*.37)*10,rt=X.fromX+(oe-X.fromX)*Se,Yt=X.fromY+(ce-X.fromY)*Se,kt=rt-X.x,zt=Yt-X.y;kt*kt+zt*zt>.01&&(X.heading=Math.atan2(zt,kt)),X.x=rt,X.y=Yt,X.rowRate=1.6,N>=1&&(X.phase=0,X.t=0)}}if(C.shakeT>0&&(C.shakeT=Math.max(0,C.shakeT-A),C.shakeT<=0&&(C.shakeX=0,C.shakeY=0)),C.tiltDecay>0&&(C.tiltDecay-=A,C.tiltDecay<=0&&(C.tiltCount=Math.max(0,C.tiltCount-1))),C.mode==="attract"){let X=(Math.sin(C.time*.28-Math.PI*.5)+1)*.5;C.camY=2160-X*1780,C.activeRealm=Na(C.camY).level,C.pegasus.wingPhase+=A*7.2,C.pegasus.x=197+Math.sin(C.time*.9)*115,C.pegasus.y=C.camY-120+Math.cos(C.time*1.1)*45,C.pegasus.z=3.6+Math.sin(C.time*2.2)*.45,C.pegasus.heading=Math.cos(C.time*.9)*.42;return}if(C.autoLaunchTimer>0&&(C.autoLaunchTimer-=A,C.plungerPull=Math.min(1,(.42-C.autoLaunchTimer)*2.4),C.autoLaunchTimer<=0&&fe(1)),C.labyrinthActive){C.labyrinthTime+=A;return}if(Le(A),ct())return;if(S.current>0){S.current-=A;return}let j=8,ee=A/j,Pe=570;for(let X=0;X<j;X++){for(let N=0;N<C.flippers.length;N++){let Se=C.flippers[N],oe=Li[N];Se.prevAngle=Se.angle;let ce=Se.pressed?oe.upAngle:oe.restAngle,rt=Se.pressed?25:14,Yt=ce-Se.angle,kt=rt*ee;Math.abs(Yt)<=kt?Se.angle=ce:Se.angle+=Math.sign(Yt)*kt,Se.omega=(Se.angle-Se.prevAngle)/ee}for(let N of C.balls){if(N.dead)continue;if(N.odysseyCarry){N.vx=0,N.vy=0,N.z=.92;continue}if(N.pegasusCarry){N.x+=(197-N.x)*Math.min(1,ee*6),N.y-=520*ee,N.vx=0,N.vy=-520,C.pegasus.x=N.x,C.pegasus.y=N.y-10,C.pegasus.z=3.2,C.pegasus.heading=0,N.y<=N.pegasusTargetY&&(N.pegasusCarry=!1,N.vy=-260,N.vx=(Math.random()-.5)*90,C.pegasus.active=!1,C.pegasus.carryBallId=null,be?.spawnBurst(N.x,N.y,16771189,16,4));continue}if(N.rampId!==null){let oe=qi[N.rampId];N.rampDist+=oe.speed*ee;let ce=FE(N.rampId,N.rampDist);N.x=ce.x,N.y=ce.y,N.z=ce.z,N.vx=0,N.vy=oe.kind==="climb"?-oe.speed:oe.speed,C.rampFlash[N.rampId]=Math.max(C.rampFlash[N.rampId],.85),X===0&&Math.random()<.4&&be?.spawnBurst(N.x,N.y,oe.color,1,2),ce.done&&(N.rampId=null,N.rampDist=0,N.z=0,N.vx=oe.exitVx,N.vy=oe.exitVy,N.rampCooldown=1.2,be?.spawnBurst(N.x,N.y,oe.color,10,3));continue}if(N.rampCooldown>0&&(N.rampCooldown=Math.max(0,N.rampCooldown-ee)),N.z=0,N.shooter){N.x=776*.5,N.y=2436,N.vx=0,N.vy=0;continue}N.vy+=Pe*ee;let Se=Math.hypot(N.vx,N.vy);if(Se>1380){let oe=1380/Se;N.vx*=oe,N.vy*=oe}if(N.x+=N.vx*ee,N.y+=N.vy*ee,N.rampCooldown<=0){for(let oe of qi){let ce=N.x-oe.mouthX,rt=N.y-oe.mouthY;if(ce*ce+rt*rt<=oe.mouthR*oe.mouthR&&(oe.minVy===0?Math.hypot(N.vx,N.vy)>=90:N.vy<=oe.minVy)){N.rampId=oe.id,N.rampDist=0,C.rampFlash[oe.id]=1,De(oe.points),a.current.rampRide(oe.kind),be?.spawnBurst(oe.mouthX,oe.mouthY,oe.color,12,3.5),we(oe.name,oe.subtitle,oe.cssColor,2);break}}if(N.rampId!==null)continue}if(C.labyrinthCooldown<=0&&!C.labyrinthActive&&Math.hypot(N.x-bn.x,N.y-bn.y)<bn.r+9.5*.4){C.labyrinthActive=!0,C.labyrinthBallId=N.id,C.labyrinthTime=0,N.vx=0,N.vy=0,N.x=bn.x,N.y=bn.y,a.current.labyrinthTone(!1),be?.spawnBurst(bn.x,bn.y,13935671,18,3.5),we("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2);continue}{let oe=C.odyssey;if(oe.phase===0&&oe.cooldown<=0&&C.mode==="playing"&&!N.dead&&!N.shooter&&!N.pegasusCarry&&N.rampId===null&&Math.hypot(N.x-oe.x,N.y-oe.y)<Af){let ce=Math.floor(Math.random()*Ts.length);ce===oe.lastDrop&&(ce=(ce+1+Math.floor(Math.random()*(Ts.length-1)))%Ts.length),Math.abs(Ts[ce].y-N.y)<160&&(ce=(ce+3)%Ts.length),oe.lastDrop=ce;let rt=Ts[ce];oe.phase=1,oe.t=0,oe.dur=zh,oe.fromX=oe.x,oe.fromY=oe.y,oe.destName=rt.name,oe.destX=rt.x,oe.destY=rt.y,oe.toX=rt.x-7,oe.toY=rt.y,oe.ballId=N.id,oe.carry=!0,N.odysseyCarry=!0,N.vx=0,N.vy=0,N.x=oe.x+7,N.y=oe.y,N.z=.92,N.stuckT=0,De(500),a.current.odysseyVoyage(),be?.spawnBurst(oe.x,oe.y,8382719,16,3.5),we("ODYSSEY VOYAGE! +500",`SAILING TO ${rt.name}!`,"#7fe8ff",1.6);continue}}for(let oe of Fa)Math.abs(N.x-oe.x)<oe.w*.5+9.5*.5&&Math.abs(N.y-oe.y)<oe.h*.5&&(N.vy=Math.min(N.vy-1800*ee,oe.vy),N.vx+=oe.vx*ee*4,X===0&&Math.random()<.35&&be?.spawnBurst(N.x,N.y,at[oe.realm-1].primary,2,2.2));if(!N.shooter&&!N.pegasusCarry&&N.rampId===null){for(let oe of iu)if(N.x>=oe.x1&&N.x<=oe.x2&&N.y>=oe.y1&&N.y<=oe.y2){N.vy>fc&&(N.vy=Math.max(fc,N.vy-su*ee)),N.vx+=(oe.side<0?1:-1)*60*ee,C.phalanxCooldown<=0&&(C.phalanxCooldown=ru,C.phalanxFlash=1,De(300),a.current.phalanx(),we("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),be?.spawnBurst(N.x,N.y,14726734,12,3.2));break}}for(let oe=0;oe<Ar.length;oe++){let ce=Ar[oe];N.y<ce.y-165&&N.vy<-80&&!C.checkpointArmed[oe]&&C.checkpointCooldown[oe]<=0&&(C.checkpointArmed[oe]=!0,C.checkpointFlash[oe]=.8),C.checkpointArmed[oe]&&N.vy>0&&N.x>=ce.x1-9.5&&N.x<=ce.x2+9.5&&N.y+9.5>=ce.y-6&&N.y-9.5<=ce.y+10&&(N.y=ce.y-9.5-6,N.vy=-Math.max(460,Math.abs(N.vy)*.85),N.vx+=(Math.random()-.5)*110,C.checkpointArmed[oe]=!1,C.checkpointCooldown[oe]=4,C.checkpointFlash[oe]=1,De(2500),a.current.bumper(420),be?.spawnBurst(N.x,ce.y,at[ce.realm-1].primary,10,3))}for(let oe of Ba){let{cx:ce,cy:rt}=uc(N.x,N.y,oe.x1,oe.y1,oe.x2,oe.y2),Yt=N.x-ce,kt=N.y-rt,zt=Math.hypot(Yt,kt);if(zt<9.5&&zt>1e-5){let $t=Yt/zt,tn=kt/zt;N.x=ce+$t*9.5,N.y=rt+tn*9.5;let vt=N.vx*$t+N.vy*tn;if(vt<0){let En=oe.rest??.55;N.vx-=(1+En)*vt*$t,N.vy-=(1+En)*vt*tn,oe.sling&&oe.slingId!==void 0&&Math.abs(vt)>65&&(N.vx+=$t*380,N.vy+=tn*380-110,C.slingFlash[oe.slingId]=1,De(1200),a.current.bumper(310),be?.spawnBurst(ce,rt,at[C.activeRealm-1].primary,6,2.5))}}}for(let oe=0;oe<C.flippers.length;oe++){let ce=Li[oe],rt=C.flippers[oe],Yt=ce.px+Math.cos(rt.angle)*ce.len,kt=ce.py+Math.sin(rt.angle)*ce.len,{cx:zt,cy:$t,t:tn}=uc(N.x,N.y,ce.px,ce.py,Yt,kt),vt=ce.rBase+(ce.rTip-ce.rBase)*tn,En=9.5+vt,Ci=N.x-zt,Pi=N.y-$t,Ii=Math.hypot(Ci,Pi);if(Ii<En&&Ii>1e-5){let Hn=Ci/Ii,R=Pi/Ii;N.x=zt+Hn*(En+.3),N.y=$t+R*(En+.3);let $=zt-ce.px,le=$t-ce.py,ie=-rt.omega*le,re=rt.omega*$,We=N.vx-ie,tt=N.vy-re,Ge=We*Hn+tt*R,Ke=rt.pressed&&Math.abs(rt.omega)<1.5&&Math.abs(rt.angle-ce.upAngle)<.06&&R<-.2;if(Ge<0){let ot=Math.abs(rt.omega)>2?.85:.42;if(Ke&&(ot=.1),N.vx-=(1+ot)*Ge*Hn,N.vy-=(1+ot)*Ge*R,ce.side==="L"&&rt.omega<-4||ce.side==="R"&&rt.omega>4){let ht=230+tn*290;N.vx+=Hn*ht*.55,N.vy=Math.min(N.vy-ht*.88,-680-tn*340)}else tn<.25&&Math.hypot(N.vx,N.vy)<95&&!rt.pressed&&(N.vx+=(ce.side==="L"?1:-1)*55)}if(Nt()&&Ge<0&&Ee(N,oe),Ke){let ot=Math.cos(rt.angle),ht=Math.sin(rt.angle),Tt=N.vx*ot+N.vy*ht;Math.abs(Tt)<260&&(N.vx-=ot*Tt*.16,N.vy-=ht*Tt*.16)}}}for(let oe=0;oe<ci.length;oe++){let ce=ci[oe],rt=N.x-ce.x,Yt=N.y-ce.y,kt=Math.hypot(rt,Yt),zt=9.5+ce.r;if(kt<zt&&kt>1e-5){let $t=rt/kt,tn=Yt/kt;N.x=ce.x+$t*(zt+.5),N.y=ce.y+tn*(zt+.5),N.vx=$t*ce.kick,N.vy=tn*ce.kick-(ce.kind==="anvil"?210:75),C.bumperFlash[oe]=1,C.godFlash[ce.realm-1]=1,De(ce.points),a.current.bumper(at[ce.realm-1].noteHz*1.4),be?.spawnBurst(ce.x+$t*ce.r,ce.y+tn*ce.r,at[ce.realm-1].primary,8,3.2),Ve(oe,N),oe===Cr&&(De(2500),C.prometheusFlash=1,C.prometheusPeck=1,a.current.eagleSquawk(),be?.spawnBurst(ce.x,ce.y-10,16761418,14,3.6),we("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let oe=0;oe<hi.length;oe++){let ce=hi[oe];if(ce.kind==="drop"&&C.targetDown[oe])continue;let rt=Math.max(ce.w,ce.h)*.48,Yt=Math.min(ce.w,ce.h)*.5,kt=ce.w>ce.h,zt=kt?Math.cos(ce.angle):-Math.sin(ce.angle),$t=kt?Math.sin(ce.angle):Math.cos(ce.angle),{cx:tn,cy:vt}=uc(N.x,N.y,ce.x-zt*rt,ce.y-$t*rt,ce.x+zt*rt,ce.y+$t*rt),En=N.x-tn,Ci=N.y-vt,Pi=Yt+9.5;if(En*En+Ci*Ci<Pi*Pi){let Ii=Math.max(1e-4,Math.hypot(En,Ci)),Hn=En/Ii,R=Ci/Ii;if(ce.x<90&&Hn<.25?(Hn=.92,R=R*.35):ce.x>300&&Hn>-.25&&(Hn=-.92,R=R*.35),N.x=tn+Hn*(Pi+.8),N.y=vt+R*(Pi+.8),N.vx=Hn*420,N.vy=R*420,C.targetFlash[oe]=1,De(ce.points),xe(oe,N),ce.kind==="pegasus")de(N);else if(ce.kind==="crown")C.summits+=1,C.mult=Math.min(8,C.mult+1),C.lightningFlash=1,C.realmFlash=1,a.current.zeusThunder(),be?.spawnBurst(ce.x,ce.y,16771189,24,5.5),we("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*C.mult).toLocaleString()} \xB7 ${C.mult}X`,"#ffe97d",3),C.godFlash[9]=1,N.gold=!0,N.vx=220,N.vy=180;else if(ce.kind==="shield")C.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(at[7].noteHz),be?.spawnBurst(ce.x,ce.y,at[7].primary,12,3.5),we("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",at[7].cssPrimary,1.8);else if(ce.kind==="drop"){C.targetDown[oe]=!0,a.current.bumper(at[ce.realm-1].noteHz*1.8),be?.spawnBurst(ce.x,ce.y,at[ce.realm-1].primary,10,3);let $=hi.map((le,ie)=>({d:le,idx:ie})).filter(le=>le.d.kind==="drop"&&le.d.realm===ce.realm);$.every(le=>C.targetDown[le.idx])&&(De(25e3),we(`${at[ce.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",at[ce.realm-1].cssPrimary,1.6),$.forEach(le=>C.targetDown[le.idx]=!1))}}}Nt()&&(ke(N),je(N)),N.x<22+9.5&&(N.x=22+9.5,N.vx=Math.abs(N.vx)*.6),N.x>404-9.5&&(N.x=404-9.5,N.vx=-Math.abs(N.vx)*.6),N.y<24&&(N.y=24,N.vy=Math.abs(N.vy)*.6),N.y>2535&&(N.dead=!0,Nt()&&C.mode==="playing"&&l.current.phase!=="victory"&&Ue(N))}}for(let X of C.balls){let N=!1;for(let Se=0;Se<C.flippers.length&&!N;Se++){let oe=C.flippers[Se];if(!oe.pressed)continue;let ce=Li[Se],rt=ce.px+Math.cos(oe.angle)*ce.len,Yt=ce.py+Math.sin(oe.angle)*ce.len,{cx:kt,cy:zt}=uc(X.x,X.y,ce.px,ce.py,rt,Yt);(Math.hypot(X.x-kt,X.y-zt)<55||Math.hypot(X.x-ce.px,X.y-ce.py)<55)&&(N=!0)}if(N||X.dead||X.shooter||X.pegasusCarry||X.odysseyCarry||X.rampId!==null||C.labyrinthActive){X.stuckT=0,X.stuckX=X.x,X.stuckY=X.y,X.boxT=0,X.boxMinX=X.boxMaxX=X.x,X.boxMinY=X.boxMaxY=X.y;continue}if(Math.hypot(X.x-X.stuckX,X.y-X.stuckY)>32?(X.stuckX=X.x,X.stuckY=X.y,X.stuckT=0):X.stuckT+=A,X.stuckT>=.9){let Se=X.x<197?1:-1,oe=!1;for(let ce of Li)Math.abs(X.y-(ce.py-8))<26&&Math.abs(X.x-ce.px)<92&&Math.abs(X.x-ce.px)>8&&(ce.side==="L"?X.x<ce.px:X.x>ce.px)&&(oe=!0);if(oe){let ce=Li.find(rt=>Math.abs(X.y-(rt.py-8))<26&&Math.abs(X.x-rt.px)<92&&(rt.side==="L"?X.x<rt.px:X.x>rt.px));ce&&(X.x=ce.side==="L"?ce.px+44:ce.px-44,X.y=ce.py+34),X.vx=Se*200,X.vy=220}else X.x=Math.max(22+9.5+10,Math.min(372-9.5-10,X.x+Se*14)),X.y=Math.max(55,X.y-8),X.vx=Se*280,X.vy=-260;X.stuckT=0,X.stuckX=X.x,X.stuckY=X.y,X.boxT=0,X.boxMinX=X.boxMaxX=X.x,X.boxMinY=X.boxMaxY=X.y,be?.spawnBurst(X.x,X.y,at[C.activeRealm-1].primary,6,2.2)}}C.sisyphusPush>0?(C.sisyphusPush=Math.max(0,C.sisyphusPush-A*2.6),C.sisyphusPush===0&&(C.sisyphusReturn=1)):C.sisyphusReturn>0&&(C.sisyphusReturn=Math.max(0,C.sisyphusReturn-A*.55)),C.prometheusFlash=Math.max(0,C.prometheusFlash-A*1.6),C.prometheusPeck=Math.max(0,C.prometheusPeck-A*1.2),C.labyrinthCooldown>0&&(C.labyrinthCooldown=Math.max(0,C.labyrinthCooldown-A)),C.phalanxCooldown>0&&(C.phalanxCooldown=Math.max(0,C.phalanxCooldown-A)),C.phalanxFlash>0&&(C.phalanxFlash=Math.max(0,C.phalanxFlash-A*1.4)),C.labyrinthShield>0&&(C.labyrinthShield=Math.max(0,C.labyrinthShield-A));let ve=C.godAttack,it=C.balls.find(X=>!X.dead&&!X.shooter),Ft=C.balls.find(X=>!X.dead&&!X.shooter&&!X.pegasusCarry&&X.rampId===null);if(!C.labyrinthActive){if(ve.phase==="idle"){if(it&&(ve.cooldown-=A,ve.cooldown<=0)){let X=Ft??it,N=Na(X.y).level,Se=Ua[N-1],oe=at[N-1];ve.level=N,ve.phase="charge",ve.dur=.75,ve.timer=ve.dur,ve.originX=Se.x,ve.originY=Se.y,ve.targetX=Math.max(58,Math.min(336,X.x)),ve.targetY=Math.max(oe.yTop+45,Math.min(oe.yBot-45,X.y)),ve.projX=Se.x,ve.projY=ve.targetY,ve.hitApplied=!1,C.godFlash[N-1]=1,a.current.godPower(N,!1),we(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][N-1],`${oe.name} CHARGES POWER\u2026`,oe.cssPrimary,1.1)}}else if(ve.phase==="charge")ve.timer-=A,C.godFlash[ve.level-1]=1,ve.timer<=0&&(ve.phase="fire",ve.dur=ve.level===8?1.8:1.2,ve.timer=ve.dur,ve.hitApplied=!1,a.current.godPower(ve.level,!0),be?.spawnBurst(ve.originX,ve.originY,at[ve.level-1].primary,14,3.5),ve.level===7&&(C.shakeX=8,C.shakeY=6,C.shakeT=.24),ve.level===10&&(C.lightningFlash=.95),we(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][ve.level-1],`${at[ve.level-1].name} ATTACKS \u2014 DODGE!`,at[ve.level-1].cssAccent,1.4));else if(ve.phase==="fire"){ve.timer-=A;let X=Math.max(0,Math.min(1,1-ve.timer/ve.dur));C.godFlash[ve.level-1]=Math.max(C.godFlash[ve.level-1],.85);let Se=C.labyrinthShield>0?void 0:Ft;if(ve.level===2||ve.level===4||ve.level===6)ve.projX=390-X*380,ve.projY=ve.targetY,Se&&!ve.hitApplied&&Math.abs(Se.x-ve.projX)<34&&Math.abs(Se.y-ve.projY)<(ve.level===6?32:85)&&(ve.hitApplied=!0,Se.vx-=250,Se.vy+=ve.level===6?140:40,be?.spawnBurst(Se.x,Se.y,at[ve.level-1].primary,12,2.8));else if(ve.level===5)ve.projX=ve.targetX,ve.projY=ve.targetY,Se&&!ve.hitApplied&&X<.55&&Math.abs(Se.y-ve.targetY)<34&&(ve.hitApplied=!0,Se.vx+=230,Se.vy-=90,be?.spawnBurst(Se.x,Se.y,at[4].primary,12,2.8));else if(ve.level===1)Se&&Se.y>2200&&(Se.vy+=240*A);else if(ve.level===3||ve.level===7){let oe=30+X*180;if(Se&&!ve.hitApplied&&Math.hypot(Se.x-ve.targetX,Se.y-ve.targetY)<oe){ve.hitApplied=!0;let ce=Se.x<197?1:-1;Se.vx+=ce*200,Se.vy+=ve.level===3?120:-130}}else if(ve.level===8)Se&&Se.vy<0&&Se.x>=136&&Se.x<=258&&Math.abs(Se.y-525)<16&&(Se.y=542,Se.vy=Math.abs(Se.vy)*.75+140,Se.vx+=(Se.x<197?-1:1)*140,be?.spawnBurst(Se.x,525,at[7].primary,8,2.5));else if(ve.level===9){if(Se&&Math.hypot(Se.x-ve.targetX,Se.y-ve.targetY)<130){let oe=Math.atan2(Se.y-ve.targetY,Se.x-ve.targetX)+Math.PI*.5;Se.vx+=Math.cos(oe)*300*A,Se.vy+=Math.sin(oe)*220*A}}else ve.level===10&&Se&&!ve.hitApplied&&X<.35&&Math.hypot(Se.x-ve.targetX,Se.y-ve.targetY)<62&&(ve.hitApplied=!0,Se.vy=Math.max(Se.vy+320,300),Se.vx+=(Math.random()-.5)*180,be?.spawnBurst(Se.x,Se.y,16771189,18,4.2));ve.timer<=0&&(ve.phase="idle",ve.level=0,ve.cooldown=1.55+Math.random()*1)}}let an=C.balls.filter(X=>!X.dead);an.length<C.balls.length&&(C.balls=an,C.balls.length===0&&(a.current.drain(),C.tilted=!1,C.tiltCount=0,C.ballNum<C.maxBalls?(C.ballNum+=1,ne(!0),we(`BALL ${C.ballNum} OF ${C.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(C.mode="gameover",we("GAME OVER",`FINAL SCORE ${Math.round(C.score).toLocaleString("en-US")}`,"#ff7b54",6))));let hn=C.camY;if(C.balls.length>0){let X=2500;for(let Se of C.balls)Se.y<X&&(X=Se.y);hn=Math.max(320,Math.min(2235,X-100));let N=Na(X);if(N.level!==C.activeRealm){let Se=N.level>C.activeRealm;C.activeRealm=N.level,Se&&(C.realmFlash=1,N.level===10?(C.lightningFlash=.9,a.current.zeusThunder()):a.current.realmUp(N.noteHz),N.level>C.highestRealm&&(C.highestRealm=N.level,De(N.level*5e3)),C.odyssey.phase===1&&C.odyssey.carry||we(`LVL ${N.level} \xB7 ${N.name}`,N.title,N.cssPrimary,1.7))}}if(C.camY+=(hn-C.camY)*Math.min(1,A*6.8),C.pegasus.wingPhase+=A*(C.pegasus.active?15:6.5),!C.pegasus.active){let X=197+Math.sin(C.time*.85)*125,N=Math.max(150,C.camY-210+Math.cos(C.time*1.05)*40);C.pegasus.x+=(X-C.pegasus.x)*Math.min(1,A*3),C.pegasus.y+=(N-C.pegasus.y)*Math.min(1,A*3),C.pegasus.z=3.8+Math.sin(C.time*2.4)*.45,C.pegasus.heading=Math.cos(C.time*.85)*.45}},$e=()=>{let A=K.getContext("2d");if(!A)return;let C=K.width,j=K.height,ee=Math.min(window.devicePixelRatio||1,2);A.clearRect(0,0,C,j);let Pe=n.current,ve=at[Math.max(0,Math.min(9,Pe.activeRealm-1))],it=C-16*ee,Ft=26*ee,an=j-30*ee,hn=Math.max(60,an-Ft);A.save(),A.fillStyle="rgba(8, 10, 18, 0.62)",A.strokeStyle="rgba(218, 180, 92, 0.45)",A.lineWidth=1*ee,A.beginPath(),A.roundRect(it-8*ee,Ft-8*ee,16*ee,hn+16*ee,8*ee),A.fill(),A.stroke();for(let N=0;N<10;N++){let Se=1-N/9,oe=Ft+Se*hn,ce=Pe.activeRealm===N+1;A.fillStyle=ce?at[N].cssPrimary:"rgba(255,255,255,0.28)",A.beginPath(),A.arc(it,oe,(ce?4.2:2.3)*ee,0,Math.PI*2),A.fill()}if(Pe.balls.length>0){let N=2500;for(let ce of Pe.balls)ce.y<N&&(N=ce.y);let Se=Math.max(0,Math.min(1,N/2500)),oe=Ft+Se*hn;A.fillStyle="#ffffff",A.shadowColor=ve.cssPrimary,A.shadowBlur=8*ee,A.beginPath(),A.arc(it,oe,3.6*ee,0,Math.PI*2),A.fill(),A.shadowBlur=0}if(A.restore(),Pe.bannerT>0&&Pe.bannerText){let N=Math.min(1,Pe.bannerT*1.8);A.save(),A.globalAlpha=N;let Se=j*.19;A.fillStyle="rgba(8, 9, 16, 0.78)",A.strokeStyle=Pe.bannerColor,A.lineWidth=1.6*ee;let oe=Math.min(C-44*ee,300*ee),ce=48*ee;A.beginPath(),A.roundRect((C-oe)*.5,Se-ce*.5,oe,ce,10*ee),A.fill(),A.stroke(),A.textAlign="center",A.textBaseline="middle",A.fillStyle=Pe.bannerColor,A.font=`900 ${15*ee}px Georgia, serif`,A.fillText(Pe.bannerText,C*.5,Se-8*ee),A.fillStyle="#f4ebd0",A.font=`700 ${10.5*ee}px "Helvetica Neue", Arial, sans-serif`,A.fillText(Pe.bannerSub,C*.5,Se+11*ee),A.restore()}let X=l.current;if(d.current==="quest"&&X.active&&be&&Pe.mode!=="attract"){let N=(Se,oe)=>be.projectPlayfield(Se,oe,.6);Pe.mode==="playing"&&Xf(A,X,N,ee,C,j,Pe.time),Yf(A,X,ee,C,j,{dashCdMax:2.2,drachmas:h.current.drachmas}),p.current&&Pe.mode==="playing"&&(A.save(),A.fillStyle="rgba(4,5,10,0.45)",A.fillRect(0,0,C,j),A.textAlign="center",A.textBaseline="middle",A.font="900 "+26*ee+"px Georgia, serif",A.fillStyle="#ffe28a",A.fillText("PAUSED",C*.5,j*.42),A.restore())}if(b.current>0&&(b.current-=1/60,A.save(),A.fillStyle=`rgba(255,244,210,${Math.min(.28,b.current*3.2)})`,A.fillRect(0,0,C,j),A.restore()),Pe.mode==="attract"||Pe.mode==="gameover"){A.save();let N=j*.78,Se=.78+.22*Math.sin(Pe.time*5.2);A.globalAlpha=Se,A.fillStyle="rgba(10, 10, 18, 0.82)",A.strokeStyle="#f0c869",A.lineWidth=1.8*ee;let oe=Math.min(C-48*ee,286*ee),ce=58*ee;A.beginPath(),A.roundRect((C-oe)*.5,N-ce*.5,oe,ce,12*ee),A.fill(),A.stroke(),A.textAlign="center",A.textBaseline="middle",A.fillStyle="#ffe89e",A.font=`900 ${15*ee}px Georgia, serif`,A.fillText(Pe.mode==="gameover"?"TAP TO CLIMB AGAIN":d.current==="quest"?"TAP TO BEGIN THE ODYSSEY":"TAP TO CLIMB OLYMPUS",C*.5,N-10*ee),A.fillStyle="#cbd6e8",A.font=`600 ${10.5*ee}px "Helvetica Neue", Arial, sans-serif`,A.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",C*.5,N+12*ee),A.restore()}},dt=A=>{let C=Math.min(.033,Math.max(.001,(A-ut)/1e3));ut=A,qe(C);let j=n.current,ee={time:j.time,activeRealm:j.activeRealm,camY:j.camY,balls:j.balls,flippers:j.flippers,bumperFlash:j.bumperFlash,targetDown:j.targetDown,targetFlash:j.targetFlash,slingFlash:j.slingFlash,checkpointArmed:j.checkpointArmed,checkpointFlash:j.checkpointFlash,rampFlash:j.rampFlash,godFlash:j.godFlash,godAttack:{level:j.godAttack.level,phase:j.godAttack.phase,progress:j.godAttack.dur>0?Math.max(0,Math.min(1,1-j.godAttack.timer/j.godAttack.dur)):0,originX:j.godAttack.originX,originY:j.godAttack.originY,targetX:j.godAttack.targetX,targetY:j.godAttack.targetY,projX:j.godAttack.projX,projY:j.godAttack.projY},pegasus:j.pegasus,plungerPull:j.plungerPull,sisyphusPush:j.sisyphusPush,sisyphusReturn:j.sisyphusReturn,prometheusFlash:j.prometheusFlash,prometheusPeck:j.prometheusPeck,labyrinthActive:j.labyrinthActive,labyrinthCooldown:j.labyrinthCooldown,phalanxFlash:j.phalanxFlash,labyrinthShield:j.labyrinthShield,shooterWaiting:j.balls.some(Pe=>Pe.shooter),odyssey:j.odyssey,camPreset:f.current,quest:(()=>{let Pe=l.current,ve=d.current==="quest"&&Pe.active&&j.mode!=="attract";return{active:ve,floor:Pe.floor,gateY:Sr(Pe.floor),gateOpen:Pe.gateOpen,gateShatter:Pe.gateShatter,dashReady:Pe.dashCd<=0,fury:Pe.blessings.ares>0,enemies:ve?Pe.enemies.map(it=>({id:it.id,name:it.name,x:it.x,y:it.y,boss:it.boss,alive:it.alive,flash:it.flash,deathT:it.deathT,bob:it.bob,onBumper:it.bumper>=0})):[]}})(),lightningFlash:j.lightningFlash,realmFlash:j.realmFlash,shakeX:j.shakeX,shakeY:j.shakeY};if(be?.render(ee,C),be&&(globalThis.__wrathCam={...be.camDebug}),$e(),j.labyrinthActive!==r.current&&(r.current=j.labyrinthActive,U(j.labyrinthActive)),Lt+=C,Lt>=.08){Lt=0;let Pe=j.camY;j.balls.length>0&&(Pe=Math.min(...j.balls.map(it=>it.y)));let ve=Math.round((2500-Pe)/2500*100);if(d.current==="quest"){let it=l.current,Ft=h.current,an=Zh(it,Ft),hn=an>0?Math.max(0,Math.min(1,1-it.dashCd/an)):1;O(X=>{let N=p.current;return X.drachmas===Ft.drachmas&&X.floor===it.floor&&X.phase===it.phase&&X.mode===j.mode&&Math.abs(X.dashFrac-hn)<.02&&X.bestFloor===Ft.bestFloor?X:{...X,drachmas:Ft.drachmas,floor:it.floor,phase:it.phase,mode:j.mode,dashFrac:hn,dashReady:it.dashCd<=0,bestFloor:Ft.bestFloor}}),it.phase==="blessing"&&T(X=>X||!0)}else O(it=>it.mode===j.mode?it:{...it,mode:j.mode});Q({score:j.score,best:j.best,ballNum:j.ballNum,maxBalls:j.maxBalls,realm:j.activeRealm,altitude:ve,pegasusCharge:j.pegasus.charge,pegasusActive:j.pegasus.active,summits:j.summits,mult:j.mult,mode:j.mode,tilted:j.tilted,sound:a.current.enabled})}St=requestAnimationFrame(dt)};return St=requestAnimationFrame(dt),()=>{cancelAnimationFrame(St),F.disconnect(),be?.dispose(),s.current=null}},[fe,ne,de,we]),(0,Ye.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[x!=="quest"&&(0,Ye.jsx)(UE,{hud:Z,onStart:Ie,onSound:Ae,questMode:x,onMode:Je,onUpgrades:et,onPause:J,paused:y,drachmas:I.drachmas,camPreset:M,onCam:E}),(0,Ye.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:te,onPointerUp:me,onPointerCancel:me,onLostPointerCapture:me,onContextMenu:W=>W.preventDefault(),children:[(0,Ye.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,Ye.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}}),x==="quest"&&(0,Ye.jsxs)("div",{"data-v14":"quest-hud",style:{position:"absolute",top:6,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:4,zIndex:26,pointerEvents:"none"},children:[(0,Ye.jsx)("div",{"data-v13":"mode-toggle",onPointerDown:W=>W.stopPropagation(),style:{pointerEvents:"auto",display:"flex",height:24,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",overflow:"hidden",background:"rgba(10,11,18,0.72)",backdropFilter:"blur(3px)"},children:["quest","classic"].map(W=>(0,Ye.jsx)("button",{type:"button","data-v13-mode":W,onClick:()=>Je(W),style:{border:"none",padding:"0 7px",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",color:x===W?"#1a1206":"#d9c28a",background:x===W?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:W==="quest"?"QUEST":"CLASSIC"},W))}),(0,Ye.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":M,onPointerDown:W=>W.stopPropagation(),onClick:E,style:{pointerEvents:"auto",height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"},children:["CAM ",M.toUpperCase()]})]}),x==="quest"&&(0,Ye.jsxs)("div",{"data-v14":"quest-right",onPointerDown:W=>W.stopPropagation(),style:{position:"absolute",top:6,right:6,display:"flex",alignItems:"center",gap:4,zIndex:26},children:[(0,Ye.jsxs)("button",{type:"button","data-v13":"upgrades-btn",onClick:et,style:{height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#ffd75e",font:'800 10.5px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer",whiteSpace:"nowrap"},children:["\u25C9",I.drachmas]}),Z.mode==="playing"&&(0,Ye.jsx)("button",{type:"button","data-v13":"pause-btn",onClick:J,style:{height:24,width:26,padding:0,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:y?"\u25B6":"\u275A\u275A"})]}),x==="quest"&&Z.mode==="playing"&&(0,Ye.jsxs)("button",{type:"button","data-v13":"dash","aria-label":"Hero Dash",onPointerDown:W=>{W.preventDefault(),W.stopPropagation(),nt()},style:{position:"absolute",left:"50%",bottom:"calc(10px + env(safe-area-inset-bottom))",transform:"translateX(-50%)",width:74,height:74,borderRadius:"50%",border:"2.5px solid #ffe28a",background:I.dashReady?"radial-gradient(circle at 50% 35%, #fff3b8 0%, #f2b930 45%, #9c5f08 100%)":"radial-gradient(circle at 50% 35%, #4a4436 0%, #2a2720 60%, #15140f 100%)",color:I.dashReady?"#2a1600":"#a89a72",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,boxShadow:I.dashReady?"0 0 18px rgba(255,205,80,0.75), inset 0 0 0 2px rgba(255,255,255,0.25)":"0 2px 8px rgba(0,0,0,0.6)",zIndex:20,touchAction:"none",cursor:"pointer",padding:0},children:[(0,Ye.jsxs)("svg",{viewBox:"0 0 74 74",style:{position:"absolute",inset:-2,width:78,height:78,pointerEvents:"none",transform:"rotate(-90deg)"},children:[(0,Ye.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"4"}),(0,Ye.jsx)("circle",{cx:"37",cy:"37",r:"34",fill:"none",stroke:I.dashReady?"#fffbe0":"#ffd75e",strokeWidth:"4",strokeLinecap:"round",strokeDasharray:2*Math.PI*34,strokeDashoffset:2*Math.PI*34*(1-I.dashFrac)})]}),(0,Ye.jsx)("span",{style:{position:"relative",display:"block",fontSize:20,lineHeight:1},children:"\u2604"}),(0,Ye.jsx)("span",{style:{position:"relative",display:"block",marginTop:2},children:"DASH"})]}),x==="quest"&&(Z.mode==="attract"||Z.mode==="gameover")&&!D&&(0,Ye.jsxs)("div",{"data-v13":"start-menu",onPointerDown:W=>W.stopPropagation(),style:{position:"absolute",left:"50%",top:"calc(50% - 118px)",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:22,width:280},children:[(0,Ye.jsx)("div",{style:{font:"900 20px/1.1 Georgia, serif",letterSpacing:1.5,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"ODYSSEY QUEST"}),(0,Ye.jsxs)("div",{style:{font:'700 11px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e8dcc0",textAlign:"center",textShadow:"0 1px 3px #000"},children:["10 floors \xB7 Hades \u2192 Zeus \xB7 Best floor ",I.bestFloor,"/10"]}),(0,Ye.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,Ye.jsx)("button",{type:"button","data-v13":"start-quest",onClick:()=>Ie(),style:{height:36,padding:"0 18px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:Z.mode==="gameover"?"NEW RUN":"START QUEST"}),(0,Ye.jsxs)("button",{type:"button","data-v13":"start-upgrades",onClick:()=>et(),style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.6,cursor:"pointer"},children:["UPGRADES \u25C9",I.drachmas]})]})]}),y&&Z.mode==="playing"&&!D&&(0,Ye.jsxs)("div",{"data-v13":"pause-menu",onPointerDown:W=>W.stopPropagation(),style:{position:"absolute",left:"50%",top:"52%",transform:"translate(-50%,-50%)",display:"flex",gap:8,zIndex:24},children:[(0,Ye.jsx)("button",{type:"button",onClick:J,style:{height:36,padding:"0 16px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"RESUME"}),x==="quest"&&(0,Ye.jsx)("button",{type:"button",onClick:et,style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"UPGRADES"})]}),L&&x==="quest"&&(0,Ye.jsxs)("div",{"data-v13":"blessings","data-grok-keep-colors":"",onPointerDown:W=>W.stopPropagation(),style:{position:"absolute",inset:0,zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,background:"rgba(4,5,12,0.72)",padding:"0 10px"},children:[(0,Ye.jsx)("div",{style:{font:"900 19px/1.1 Georgia, serif",letterSpacing:1.2,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"CHOOSE A GOD BLESSING"}),(0,Ye.jsxs)("div",{style:{font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',color:"#d8ccb0"},children:["Floor ",l.current.floor," cleared \xB7 tap a card to climb on"]}),(0,Ye.jsx)("div",{style:{display:"flex",gap:8,width:"100%",justifyContent:"center"},children:k.map(W=>{let K=rc.find(be=>be.id===W),pe=l.current.blessings[W];return(0,Ye.jsxs)("button",{type:"button","data-v13-blessing":W,onClick:()=>ue(W),style:{flex:"1 1 0",maxWidth:118,minHeight:190,borderRadius:14,border:"2px solid "+K.color,background:"linear-gradient(180deg, #23263a 0%, #12131f 60%, #0a0a12 100%)",boxShadow:"0 0 16px "+K.color+"66, inset 0 0 0 1px rgba(255,255,255,0.06)",color:"#f4ebd0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:6,padding:"12px 6px 10px",cursor:"pointer",touchAction:"manipulation"},children:[(0,Ye.jsx)("span",{style:{fontSize:34,lineHeight:1},children:K.icon}),(0,Ye.jsx)("span",{style:{font:'900 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,color:K.color},children:K.god}),(0,Ye.jsx)("span",{style:{font:"900 13px/1.15 Georgia, serif",color:"#fff3c4",textAlign:"center"},children:K.name}),(0,Ye.jsx)("span",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e4dcc8",textAlign:"center"},children:K.desc}),pe>0&&(0,Ye.jsxs)("span",{style:{font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["OWNED x",pe]})]},W)})})]}),D&&(0,Ye.jsx)("div",{"data-v13":"upgrades","data-grok-keep-colors":"",onPointerDown:W=>W.stopPropagation(),style:{position:"absolute",inset:0,zIndex:40,background:"rgba(4,5,12,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:(0,Ye.jsxs)("div",{style:{width:"100%",maxWidth:350,borderRadius:16,border:"2px solid #d4aa4f",background:"linear-gradient(180deg, #1c1a26, #0c0c14)",padding:"14px 12px 12px",boxShadow:"0 0 24px rgba(255,200,80,0.25)"},children:[(0,Ye.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[(0,Ye.jsx)("span",{style:{font:"900 18px/1 Georgia, serif",color:"#ffe9a8",letterSpacing:1},children:"OLYMPIAN UPGRADES"}),(0,Ye.jsxs)("span",{"data-v13":"upgrade-balance",style:{font:'900 14px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["\u25C9 ",I.drachmas]})]}),sc.map(W=>{let K=I.upgrades[W.id],pe=Xh(W.id,K),be=pe!==null&&I.drachmas>=pe;return(0,Ye.jsxs)("div",{"data-v13-upgrade":W.id,style:{display:"flex",alignItems:"center",gap:8,padding:"8px 6px",borderTop:"1px solid rgba(212,170,79,0.25)"},children:[(0,Ye.jsx)("span",{style:{fontSize:22,width:28,textAlign:"center"},children:W.icon}),(0,Ye.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Ye.jsxs)("div",{style:{font:'900 13px/1.2 "Helvetica Neue", Arial, sans-serif',color:"#fff3c4"},children:[W.name," ",(0,Ye.jsxs)("span",{style:{color:"#d9c28a",fontWeight:700},children:["Lv ",K,"/",W.max]})]}),(0,Ye.jsx)("div",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#cfc6b0"},children:W.desc(K)})]}),(0,Ye.jsx)("button",{type:"button","data-v13-buy":W.id,onClick:()=>Y(W.id),disabled:!be,style:{minWidth:70,height:32,borderRadius:999,border:"1.5px solid "+(be?"#ffe28a":"#5a5340"),background:be?"linear-gradient(180deg, #ffe28a, #d99a2b)":"#1a1a20",color:be?"#2a1600":"#8a8068",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:be?"pointer":"default"},children:pe===null?"MAX":"\u25C9 "+pe})]},W.id)}),(0,Ye.jsx)("button",{type:"button","data-v13":"upgrades-close",onClick:Fe,style:{marginTop:10,width:"100%",height:36,borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#f6db8d",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:"CLOSE"})]})})]}),V&&(0,Ye.jsx)(Jf,{onExit:Xe})]})}export{OE as default};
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
