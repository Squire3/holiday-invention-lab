var vd=Object.create;var Kc=Object.defineProperty;var Md=Object.getOwnPropertyDescriptor;var Ed=Object.getOwnPropertyNames;var Sd=Object.getPrototypeOf,bd=Object.prototype.hasOwnProperty;var Qc=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Td=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ed(e))!bd.call(i,s)&&s!==t&&Kc(i,s,{get:()=>e[s],enumerable:!(n=Md(e,s))||n.enumerable});return i};var zr=(i,e,t)=>(t=i!=null?vd(Sd(i)):{},Td(e||!i||!i.__esModule?Kc(t,"default",{value:i,enumerable:!0}):t,i));var hd=Qc(sl=>{"use strict";var Rx=Symbol.for("react.transitional.element"),Cx=Symbol.for("react.fragment");function cd(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:Rx,type:i,key:n,ref:e!==void 0?e:null,props:t}}sl.Fragment=Cx;sl.jsx=cd;sl.jsxs=cd});var Hr=Qc((vE,ud)=>{"use strict";ud.exports=hd()});var Fx=globalThis.Audio,Ux=globalThis.Avatar,Ox=globalThis.AvatarStack,Bx=globalThis.Await,Hx=globalThis.BackToTop,kx=globalThis.Bars,Gx=globalThis.BulletList,zx=globalThis.Button,Vx=globalThis.CalendarHeatmap,Wx=globalThis.Callout,Xx=globalThis.CardCarousel,Yx=globalThis.CardGrid,qx=globalThis.Checkbox,Zx=globalThis.Checklist,Jx=globalThis.CodeBlock,$x=globalThis.ColumnSeries,Kx=globalThis.Columns,Qx=globalThis.Confirm,jx=globalThis.ConfirmButton,ey=globalThis.DayView,ty=globalThis.Diagram,ny=globalThis.Divider,iy=globalThis.Equation,sy=globalThis.Floating,ry=globalThis.Footnote,ay=globalThis.Frac,oy=globalThis.Fragment,ly=globalThis.Gallery,cy=globalThis.Grid,hy=globalThis.Heatmap,uy=globalThis.Image,dy=globalThis.Input,fy=globalThis.Legend,py=globalThis.LineChart,my=globalThis.LinkButton,gy=globalThis.LinkCards,xy=globalThis.MapView,yy=globalThis.Matrix2x2,_y=globalThis.Metrics,vy=globalThis.MonthView,My=globalThis.NumberedList,Ey=globalThis.Page,Sy=globalThis.PageHero,by=globalThis.PageMeta,Ty=globalThis.Paren,wy=globalThis.PhotoStrip,Ay=globalThis.Pie,Ry=globalThis.Pow,Cy=globalThis.ProductCard,Py=globalThis.ProductRows,Iy=globalThis.Properties,Ly=globalThis.ProsCons,Dy=globalThis.Quote,Ny=globalThis.RatingSummary,Fy=globalThis.ReplyButton,Uy=globalThis.Rows,Oy=globalThis.Scatter,By=globalThis.Section,Hy=globalThis.Segmented,ky=globalThis.Select,Gy=globalThis.Sequence,zy=globalThis.SourceStamp,Vy=globalThis.Sqrt,Wy=globalThis.StackedBars,Xy=globalThis.Stamp,Yy=globalThis.Status,qy=globalThis.Stepper,Zy=globalThis.Steps,Jy=globalThis.Suggestions,$y=globalThis.Sum,Ky=globalThis.SvgArrow,Qy=globalThis.Table,jy=globalThis.TableOfContents,e_=globalThis.Text,t_=globalThis.TextLink,n_=globalThis.Toggle,i_=globalThis.Venn,s_=globalThis.Video,r_=globalThis.WatchCard,a_=globalThis.WeekView,o_=globalThis.YearInReview,l_=globalThis.computeDAGLayout,c_=globalThis.definePage,h_=globalThis.refreshSources,ln=globalThis.useCallback,Li=globalThis.useEffect,u_=globalThis.useGrokTheme,d_=globalThis.useMemo,f_=globalThis.useReducer,Wt=globalThis.useRef,p_=globalThis.useSource,Yi=globalThis.useState;var Ze=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function Vr(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return Ze[e]}var $n=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Os=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function jc(i,e,t,n,s,r,a="outer"){let o=[];for(let l=0;l<r;l++){let c=n+(s-n)*(l/r),d=n+(s-n)*((l+1)/r);o.push({x1:i+Math.cos(c)*t,y1:e+Math.sin(c)*t,x2:i+Math.cos(d)*t,y2:e+Math.sin(d)*t,rest:.5,kind:a})}return o}var Wr=[...jc(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...jc(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],li=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],ci=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],Xr=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],hi=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],Yr=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],Zt={x:197,y:322,r:15},Bs=8;var Hh=0,Jl=1,kh=2;var wr=1,Gh=2,ws=3,Ti=0,rn=1,Nt=2,Gi=0,As=1,an=2,$l=3,Kl=4,zh=5;var zi=100,Vh=101,Wh=102,Xh=103,Yh=104,qh=200,Zh=201,Jh=202,$h=203,Ql=204,jl=205,Kh=206,Qh=207,jh=208,eu=209,tu=210,nu=211,iu=212,su=213,ru=214,Aa=0,Ra=1,Ca=2,ls=3,Pa=4,Ia=5,La=6,Da=7,ec=0,au=1,ou=2,Wn=0,tc=1,nc=2,ic=3,Ar=4,sc=5,rc=6,ac=7;var oc=300,ri=301,wi=302,Rr=303,Cr=304,Hi=1e3,un=1001,Na=1002,It=1003,ho=1004;var lc=1005;var sn=1006,lu=1007;var Vi=1008;var on=1009,cc=1010,hc=1011,Rs=1012,uo=1013,An=1014,yn=1015,Rn=1016,fo=1017,po=1018,Wi=1020,uc=35902,dc=35899,fc=1021,pc=1022,Cn=1023,On=1026,Xn=1027,mc=1028,mo=1029,Ai=1030,go=1031;var xo=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,yo=35840,_o=35841,vo=35842,Mo=35843,Eo=36196,So=37492,bo=37496,To=37488,wo=37489,Nr=37490,Ao=37491,Ro=37808,Co=37809,Po=37810,Io=37811,Lo=37812,Do=37813,No=37814,Fo=37815,Uo=37816,Oo=37817,Bo=37818,Ho=37819,ko=37820,Go=37821,zo=36492,Vo=36494,Wo=36495,Xo=36283,Yo=36284,Fr=36285,qo=36286;var qs=2300,Fa=2301,ba=2302,Ol=2303,Bl=2400,Hl=2401,kl=2402;var cu=3200;var Zo=0,hu=1,ai="",Xt="srgb",Zs="srgb-linear",Js="linear",_t="srgb";var Ta=7680;var uu=519,du=512,fu=513,pu=514,gc=515,mu=516,gu=517,xc=518,yc=519,xu=35044;var _c="300 es",gn=2e3,cs=2001;function wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ad.Float16Array=Float16Array);function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yu(){let i=hs("canvas");return i.style.display="block",i}var eh={},us=null;function vc(...i){let e="THREE."+i.shift();us?us("log",e,...i):console.log(e,...i)}function _u(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=_u(i);let e="THREE."+i.shift();if(us)us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=_u(i);let e="THREE."+i.shift();if(us)us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Un(...i){let e=i.join(" ");e in eh||(eh[e]=!0,Ke(...i))}function vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mu={[Aa]:Aa,[Ca]:La,[Pa]:Pa,[ls]:Ia,[Ra]:Ra,[La]:Ca,[Da]:Da,[Ia]:ls},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,Ua=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Cd(i,e){return(i%e+e)%e}function hl(i,e,t){return(1-t)*i+t*e}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Id(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(m!==y||l!==h||c!==f||d!==g){let p=l*h+c*f+d*g+m*y;p<0&&(h=-h,f=-f,g=-g,y=-y,p=-p);let u=1-o;if(p<.9995){let E=Math.acos(p),T=Math.sin(E);u=Math.sin(u*E)/T,o=Math.sin(o*E)/T,l=l*u+h*o,c=c*u+f*o,d=d*u+g*o,m=m*u+y*o}else{l=l*u+h*o,c=c*u+f*o,d=d*u+g*o,m=m*u+y*o;let E=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=E,c*=E,d*=E,m*=E}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],m=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*m+l*f-c*h,e[t+1]=l*g+d*h+c*m-o*f,e[t+2]=c*g+d*f+o*h-l*m,e[t+3]=d*g-o*m-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),m=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*m+c*f*g,this._y=c*f*m-h*d*g,this._z=c*d*g+h*f*m,this._w=c*d*m-h*f*g;break;case"YXZ":this._x=h*d*m+c*f*g,this._y=c*f*m-h*d*g,this._z=c*d*g-h*f*m,this._w=c*d*m+h*f*g;break;case"ZXY":this._x=h*d*m-c*f*g,this._y=c*f*m+h*d*g,this._z=c*d*g+h*f*m,this._w=c*d*m-h*f*g;break;case"ZYX":this._x=h*d*m-c*f*g,this._y=c*f*m+h*d*g,this._z=c*d*g-h*f*m,this._w=c*d*m+h*f*g;break;case"YZX":this._x=h*d*m+c*f*g,this._y=c*f*m+h*d*g,this._z=c*d*g-h*f*m,this._w=c*d*m-h*f*g;break;case"XZY":this._x=h*d*m-c*f*g,this._y=c*f*m-h*d*g,this._z=c*d*g+h*f*m,this._w=c*d*m+h*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],m=t[10],h=n+o+m;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*d,this.y=n+l*d+o*c-r*m,this.z=s+l*m+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new W,th=new Hn,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],m=n[7],h=n[2],f=n[5],g=n[8],y=s[0],p=s[3],u=s[6],E=s[1],T=s[4],_=s[7],w=s[2],S=s[5],x=s[8];return r[0]=a*y+o*E+l*w,r[3]=a*p+o*T+l*S,r[6]=a*u+o*_+l*x,r[1]=c*y+d*E+m*w,r[4]=c*p+d*T+m*S,r[7]=c*u+d*_+m*x,r[2]=h*y+f*E+g*w,r[5]=h*p+f*T+g*S,r[8]=h*u+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=d*a-o*c,h=o*l-d*r,f=c*r-a*l,g=t*m+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=m*y,e[1]=(s*c-d*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(d*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dl=new nt,nh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var pt=Ld();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=hs("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dd=0,ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Nd=0,pl=new W,jt=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=un,s=un,r=sn,a=Vi,o=Cn,l=on,c=i.DEFAULT_ANISOTROPY,d=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Cs(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=oc;jt.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],m=l[8],h=l[1],f=l[5],g=l[9],y=l[2],p=l[6],u=l[10];if(Math.abs(d-h)<.01&&Math.abs(m-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(m+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(f+1)/2,w=(u+1)/2,S=(d+h)/4,x=(m+y)/4,M=(g+p)/4;return T>_&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,t),this}let E=Math.sqrt((p-g)*(p-g)+(m-y)*(m-y)+(h-d)*(h-d));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(m-y)/E,this.z=(h-d)/E,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$s=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var St=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,m,h,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,m,h,f,g,y,p)}set(e,t,n,s,r,a,o,l,c,d,m,h,f,g,y,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=m,u[14]=h,u[3]=f,u[7]=g,u[11]=y,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=a*d,f=a*m,g=o*d,y=o*m;t[0]=l*d,t[4]=-l*m,t[8]=c,t[1]=f+g*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,f=l*m,g=c*d,y=c*m;t[0]=h+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,f=l*m,g=c*d,y=c*m;t[0]=h-y*o,t[4]=-a*m,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,f=a*m,g=o*d,y=o*m;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+y,t[1]=l*m,t[5]=y*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*d,t[4]=y-h*m,t[8]=g*m+f,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*m+g,t[10]=h-y*m}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*d,t[4]=-m,t[8]=c*d,t[1]=h*m+y,t[5]=a*d,t[9]=f*m-g,t[2]=g*m-f,t[6]=o*d,t[10]=y*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fd,e,Ud)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ui.crossVectors(n,cn),ui.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ui.crossVectors(n,cn)),ui.normalize(),qr.crossVectors(cn,ui),s[0]=ui.x,s[4]=qr.x,s[8]=cn.x,s[1]=ui.y,s[5]=qr.y,s[9]=cn.y,s[2]=ui.z,s[6]=qr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],m=n[5],h=n[9],f=n[13],g=n[2],y=n[6],p=n[10],u=n[14],E=n[3],T=n[7],_=n[11],w=n[15],S=s[0],x=s[4],M=s[8],R=s[12],v=s[1],N=s[5],O=s[9],U=s[13],$=s[2],I=s[6],J=s[10],z=s[14],B=s[3],Z=s[7],ee=s[11],H=s[15];return r[0]=a*S+o*v+l*$+c*B,r[4]=a*x+o*N+l*I+c*Z,r[8]=a*M+o*O+l*J+c*ee,r[12]=a*R+o*U+l*z+c*H,r[1]=d*S+m*v+h*$+f*B,r[5]=d*x+m*N+h*I+f*Z,r[9]=d*M+m*O+h*J+f*ee,r[13]=d*R+m*U+h*z+f*H,r[2]=g*S+y*v+p*$+u*B,r[6]=g*x+y*N+p*I+u*Z,r[10]=g*M+y*O+p*J+u*ee,r[14]=g*R+y*U+p*z+u*H,r[3]=E*S+T*v+_*$+w*B,r[7]=E*x+T*N+_*I+w*Z,r[11]=E*M+T*O+_*J+w*ee,r[15]=E*R+T*U+_*z+w*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],m=e[6],h=e[10],f=e[14],g=e[3],y=e[7],p=e[11],u=e[15],E=l*f-c*h,T=o*f-c*m,_=o*h-l*m,w=a*f-c*d,S=a*h-l*d,x=a*m-o*d;return t*(y*E-p*T+u*_)-n*(g*E-p*w+u*S)+s*(g*T-y*w+u*x)-r*(g*_-y*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=e[9],h=e[10],f=e[11],g=e[12],y=e[13],p=e[14],u=e[15],E=t*o-n*a,T=t*l-s*a,_=t*c-r*a,w=n*l-s*o,S=n*c-r*o,x=s*c-r*l,M=d*y-m*g,R=d*p-h*g,v=d*u-f*g,N=m*p-h*y,O=m*u-f*y,U=h*u-f*p,$=E*U-T*O+_*N+w*v-S*R+x*M;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/$;return e[0]=(o*U-l*O+c*N)*I,e[1]=(s*O-n*U-r*N)*I,e[2]=(y*x-p*S+u*w)*I,e[3]=(h*S-m*x-f*w)*I,e[4]=(l*v-a*U-c*R)*I,e[5]=(t*U-s*v+r*R)*I,e[6]=(p*_-g*x-u*T)*I,e[7]=(d*x-h*_+f*T)*I,e[8]=(a*O-o*v+c*M)*I,e[9]=(n*v-t*O-r*M)*I,e[10]=(g*S-y*_+u*E)*I,e[11]=(m*_-d*S-f*E)*I,e[12]=(o*R-a*N-l*M)*I,e[13]=(t*N-n*R+s*M)*I,e[14]=(y*T-g*w-p*E)*I,e[15]=(d*w-m*T+h*E)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,m=o+o,h=r*c,f=r*d,g=r*m,y=a*d,p=a*m,u=o*m,E=l*c,T=l*d,_=l*m,w=n.x,S=n.y,x=n.z;return s[0]=(1-(y+u))*w,s[1]=(f+_)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(h+u))*S,s[6]=(p+E)*S,s[7]=0,s[8]=(g+T)*x,s[9]=(p-E)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,d=1/o,m=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=d,Mn.elements[5]*=d,Mn.elements[6]*=d,Mn.elements[8]*=m,Mn.elements[9]*=m,Mn.elements[10]*=m,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=gn,l=!1){let c=this.elements,d=2*r/(t-e),m=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===gn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===cs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,l=!1){let c=this.elements,d=2/(t-e),m=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===gn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===cs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new W,Mn=new St,Fd=new W(0,0,0),Ud=new W(1,1,1),ui=new W,qr=new W,cn=new W,sh=new St,rh=new Hn,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],m=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Od=0,ah=new W,Ji=new Hn,Kn=new St,Zr=new W,Hs=new W,Bd=new W,Hd=new Hn,oh=new W(1,0,0),lh=new W(0,1,0),ch=new W(0,0,1),hh={type:"added"},kd={type:"removed"},$i={type:"childadded",child:null},ml={type:"childremoved",child:null},gl=!0,xl=!0,en=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new ii,n=new Hn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new nt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=gl,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Hs,Zr,this.up):Kn.lookAt(Zr,Hs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),$i.child=e,this.dispatchEvent($i),$i.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),m=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=e}};en.DEFAULT_UP=new W(0,1,0);var gt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),u=this._getHandJoint(c,y);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=d.position.distanceTo(m.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Di={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Cd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return pt.workingToColorSpace($t.copy(this),e),Math.round(ut($t.r*255,0,255))*65536+Math.round(ut($t.g*255,0,255))*256+Math.round(ut($t.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Xt){pt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Di),En.s===0&&(En.h=Di.h),Di.s===0&&(Di.h=En.h);let n=hl(En.h,Di.h,t),s=hl(En.s,Di.s,t),r=hl(En.l,Di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Oe;Oe.NAMES=Eu;var Qs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ps=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new W,Qn=new W,_l=new W,jn=new W,Ki=new W,Qi=new W,uh=new W,vl=new W,Ml=new W,El=new W,Sl=new Tt,bl=new Tt,Tl=new Tt,js=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),Qn.subVectors(n,t),_l.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Qn),l=Sn.dot(_l),c=Qn.dot(Qn),d=Qn.dot(_l),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let h=1/m,f=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Sl.setScalar(0),bl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Qn.subVectors(e,t),Sn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Sn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),Qi.subVectors(r,n),vl.subVectors(e,n);let l=Ki.dot(vl),c=Qi.dot(vl);if(l<=0&&c<=0)return t.copy(n);Ml.subVectors(e,s);let d=Ki.dot(Ml),m=Qi.dot(Ml);if(d>=0&&m<=d)return t.copy(s);let h=l*m-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Ki,a);El.subVectors(e,r);let f=Ki.dot(El),g=Qi.dot(El);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qi,o);let p=d*g-f*m;if(p<=0&&m-d>=0&&f-g>=0)return uh.subVectors(r,s),o=(m-d)/(m-d+(f-g)),t.copy(s).addScaledVector(uh,o);let u=1/(p+y+h);return a=y*u,o=h*u,t.copy(n).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ks),$r.subVectors(this.max,ks),ji.subVectors(e.a,ks),es.subVectors(e.b,ks),ts.subVectors(e.c,ks),!wl(zd,ji,es,ts,$r)))return!1;di.subVectors(es,ji),fi.subVectors(ts,es),Ni.subVectors(ji,ts);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ni.z,Ni.y,di.z,0,-di.x,fi.z,0,-fi.x,Ni.z,0,-Ni.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ni.y,Ni.x,0];return wl(t,ji,es,ts,$r)?(Kr.crossVectors(di,fi),t=[Kr.x,Kr.y,Kr.z],wl(t,ji,es,ts,$r)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new W,new W,new W,new W,new W,new W,new W,new W],bn=new W,Jr=new mi,ji=new W,es=new W,ts=new W,di=new W,fi=new W,Ni=new W,ks=new W,$r=new W,Kr=new W,Fi=new W,zd=[1,0,0,0,1,0,0,0,1];function wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),d=n.dot(Fi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Bt=new W,Qr=new _e,Vd=0,Qt=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Id(e,this.array)}};var er=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wd=new mi,Gs=new W,Al=new W,gi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Al)),this.expandByPoint(Gs.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xd=0,mn=new St,Rl=new en,ns=new W,hn=new mi,zs=new mi,Nn=new W,jr=new W,ea=new W,Ct=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?tr:er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,hn.min),ea.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(hn.min,zs.min),ea.addVectors(hn.max,zs.max),hn.expandByPoint(jr),hn.expandByPoint(ea)):(hn.expandByPoint(zs.min),hn.expandByPoint(zs.max))}hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Nn.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Nn.add(ns)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new W,l[R]=new W;let d=new W,m=new W,h=new W,f=new _e,g=new _e,y=new _e,p=new W,u=new W;function E(R,v,N){c[R]=c[v]=c[N]=1,d.fromBufferAttribute(n,R),m.fromBufferAttribute(n,v),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,v),y.fromBufferAttribute(r,N),m.sub(d),h.sub(d),g.sub(f),y.sub(f);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(p.copy(m).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(O),u.copy(h).multiplyScalar(g.x).addScaledVector(m,-y.x).multiplyScalar(O),o[R].add(p),o[v].add(p),o[N].add(p),l[R].add(u),l[v].add(u),l[N].add(u))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,v=T.length;R<v;++R){let N=T[R],O=N.start,U=N.count;for(let $=O,I=Math.min(e.count,O+U);$<I;$+=3)E(e.getX($+0),e.getX($+1),e.getX($+2))}let _=new W,w=new W,S=new W,x=new W;function M(R){S.fromBufferAttribute(s,R),x.copy(S);let v=o[R];_.copy(v),_.sub(S.multiplyScalar(S.dot(v))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),w.crossVectors(x,v);let O=w.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,v=n.count;R<v;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,d=new W,m=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,m=o.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*d;for(let u=0;u<d;u++)h[g++]=c[f++]}return new Qt(h,d,m)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,m=c.length;d<m;d++){let h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let m=0,h=c.length;m<h;m++){let f=c[m];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],m=r[c];for(let h=0,f=m.length;h<f;h++)d.push(m[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cl=new W,Yd=new W,qd=new nt,Tn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cl.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Cl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zd=0,kn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=As,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=jl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ti=new W,Pl=new W,ta=new W,na=new W,ms=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ta),o=na.dot(this.direction),l=-na.dot(ta),c=na.lengthSq(),d=Math.abs(1-a*a),m,h,f,g;if(d>0)if(m=a*l-o,h=a*o-l,g=r*d,m>=0)if(h>=-g)if(h<=g){let y=1/d;m*=y,h*=y,f=m*(m+a*h+2*o)+h*(a*m+h+2*l)+c}else h=r,m=Math.max(0,-(a*h+o)),f=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(a*h+o)),f=-m*m+h*(h+2*l)+c;else h<=-g?(m=Math.max(0,-(-a*r+o)),h=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+h*(h+2*l)+c):h<=g?(m=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(m=Math.max(0,-(a*r+o)),h=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+h*(h+2*l)+c);else h=a>0?-r:r,m=Math.max(0,-(a*h+o)),f=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Pl).addScaledVector(ta,h),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-h.z)*m,l=(e.max.z-h.z)*m):(o=(e.max.z-h.z)*m,l=(e.min.z-h.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,m=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,u=n.x-a.x,E=n.y-a.y,T=n.z-a.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(d),x,M,R,v,N,O,U,$,I,J,z,B;if(_>=w&&_>=S?(R=l,O=m,I=g,B=u,l>=0?(x=c,M=d,v=h,N=f,U=y,$=p,J=E,z=T):(x=d,M=c,v=f,N=h,U=p,$=y,J=T,z=E)):w>=S?(R=c,O=h,I=y,B=E,c>=0?(x=d,M=l,v=f,N=m,U=p,$=g,J=T,z=u):(x=l,M=d,v=m,N=f,U=g,$=p,J=u,z=T)):(R=d,O=f,I=p,B=T,d>=0?(x=l,M=c,v=m,N=h,U=g,$=y,J=u,z=E):(x=c,M=l,v=h,N=m,U=y,$=g,J=E,z=u)),R===0)return null;let Z=x/R,ee=M/R,H=1/R,C=v-Z*O,re=N-ee*O,Y=U-Z*I,se=$-ee*I,K=J-Z*B,Ae=z-ee*B,me=K*se-Ae*Y,Te=C*Ae-re*K,Ve=Y*re-se*C;if(s){if(me<0||Te<0||Ve<0)return null}else if((me<0||Te<0||Ve<0)&&(me>0||Te>0||Ve>0))return null;let V=me+Te+Ve;if(V===0)return null;let F=H*(me*O+Te*I+Ve*B);return(V>0?F<0:F>0)?null:this.at(F/V,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dh=new St,Ui=new ms,ia=new gi,fh=new W,sa=new W,ra=new W,aa=new W,ph=new W,mh=new W,gh=new W,oa=new _e,la=new _e,ca=new _e,Il=new Tt,ha=new Tt,xh=new W,ua=new W,G=class extends en{constructor(e=new Ct,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ha.setScalar(0);for(let c=0,d=a.length;c<d;c++){let m=l[c];m!==0&&(Il.fromBufferAttribute(a[c],t),o?ha.addScaledVector(Il,m):ha.addScaledVector(Il.sub(n),m))}n.add(ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(ia.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(ia,fh)===null||Ui.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(dh.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let p=h[g],u=a[p.materialIndex],E=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,w=T;_<w;_+=3){let S=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=da(this,u,e,n,c,d,m,S,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,u=y;p<u;p+=3){let E=o.getX(p),T=o.getX(p+1),_=o.getX(p+2);s=da(this,a,e,n,c,d,m,E,T,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let p=h[g],u=a[p.materialIndex],E=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,w=T;_<w;_+=3){let S=_,x=_+1,M=_+2;s=da(this,u,e,n,c,d,m,S,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,u=y;p<u;p+=3){let E=p,T=p+1,_=p+2;s=da(this,a,e,n,c,d,m,E,T,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Jd(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,sa),i.getVertexAttribute("position",l,ra),i.getVertexAttribute("position",c,aa);let d=Jd(i,e,t,n,sa,ra,aa,xh);if(d){let m=new W;js.getBarycoord(xh,sa,ra,aa,m),s&&(i.getVertexAttribute("uv",o,oa),i.getVertexAttribute("uv",l,la),i.getVertexAttribute("uv",c,ca),d.uv=new _e().addScaledVector(oa,m.x).addScaledVector(la,m.y).addScaledVector(ca,m.z)),r&&(i.getVertexAttribute("uv1",o,oa),i.getVertexAttribute("uv1",l,la),i.getVertexAttribute("uv1",c,ca),d.uv1=new _e().addScaledVector(oa,m.x).addScaledVector(la,m.y).addScaledVector(ca,m.z)),a&&(i.getVertexAttribute("normal",o,ph),i.getVertexAttribute("normal",l,mh),i.getVertexAttribute("normal",c,gh),d.normal=new W().addScaledVector(ph,m.x).addScaledVector(mh,m.y).addScaledVector(gh,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};js.getNormal(sa,ra,aa,h.normal),d.face=h,d.barycoord=m}return d}var ka=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=It,d=It,m,h){super(null,a,o,l,c,d,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=new gi,$d=new _e(.5,.5),fa=new W,xi=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],m=r[5],h=r[6],f=r[7],g=r[8],y=r[9],p=r[10],u=r[11],E=r[12],T=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-d,u-g,w-E).normalize(),s[1].setComponents(c+a,f+d,u+g,w+E).normalize(),s[2].setComponents(c+o,f+m,u+y,w+T).normalize(),s[3].setComponents(c-o,f-m,u-y,w-T).normalize(),n)s[4].setComponents(l,h,p,_).normalize(),s[5].setComponents(c-l,f-h,u-p,w-_).normalize();else if(s[4].setComponents(c-l,f-h,u-p,w-_).normalize(),t===gn)s[5].setComponents(c+l,f+h,u+p,w+_).normalize();else if(t===cs)s[5].setComponents(l,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=$d.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yh=new St,Ga=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(yh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yi=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new W,Va=new W,_h=new St,Vs=new ms,pa=new gi,Ll=new W,vh=new W,gs=class extends en{constructor(e=new Ct,t=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)za.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=za.distanceTo(Va);e.setAttribute("lineDistance",new st(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;_h.copy(s).invert(),Vs.copy(e.ray).applyMatrix4(_h);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let u=d.getX(y),E=d.getX(y+1),T=ma(this,e,Vs,l,u,E,y);T&&t.push(T)}if(this.isLineLoop){let y=d.getX(g-1),p=d.getX(f),u=ma(this,e,Vs,l,y,p,g-1);u&&t.push(u)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let u=ma(this,e,Vs,l,y,y+1,y);u&&t.push(u)}if(this.isLineLoop){let y=ma(this,e,Vs,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ma(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(za,Va,Ll,vh)>n)return;Ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ll);if(!(c<e.near||c>e.far))return{distance:c,point:vh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mh=new W,Eh=new W,xs=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mh.fromBufferAttribute(t,s),Eh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mh.distanceTo(Eh);e.setAttribute("lineDistance",new st(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wa=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sh=new St,Gl=new ms,ga=new gi,xa=new W,nr=class extends en{constructor(e=new Ct,t=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Sh.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(Sh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,y=f;g<y;g++){let p=c.getX(g);xa.fromBufferAttribute(m,p),bh(xa,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let g=h,y=f;g<y;g++)xa.fromBufferAttribute(m,g),bh(xa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bh(i,e,t,n,s,r,a){let o=Gl.distanceSqToPoint(i);if(o<t){let l=new W;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ir=class extends jt{constructor(e=[],t=ri,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sr=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends jt{constructor(e,t,n=An,s,r,a,o=It,l=It,c,d=On,m=1){if(d!==On&&d!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rr=class extends si{constructor(e,t=An,n=ri,s,r,a=It,o=It,l,c=On){let d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ar=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},it=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],m=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(m,2));function g(y,p,u,E,T,_,w,S,x,M,R){let v=_/x,N=w/M,O=_/2,U=w/2,$=S/2,I=x+1,J=M+1,z=0,B=0,Z=new W;for(let ee=0;ee<J;ee++){let H=ee*N-U;for(let C=0;C<I;C++){let re=C*v-O;Z[y]=re*E,Z[p]=H*T,Z[u]=$,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[p]=0,Z[u]=S>0?1:-1,d.push(Z.x,Z.y,Z.z),m.push(C/x),m.push(1-ee/M),z+=1}}for(let ee=0;ee<M;ee++)for(let H=0;H<x;H++){let C=h+H+I*ee,re=h+H+I*(ee+1),Y=h+(H+1)+I*(ee+1),se=h+(H+1)+I*ee;l.push(C,re,se),l.push(re,Y,se),B+=6}o.addGroup(f,B,R),f+=B,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},wn=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=t/2,m=Math.PI/2*e,h=t,f=2*m+h,g=n*2+r,y=s+1,p=new W,u=new W;for(let E=0;E<=g;E++){let T=0,_=0,w=0,S=0;if(E<=n){let R=E/n,v=R*Math.PI/2;_=-d-e*Math.cos(v),w=e*Math.sin(v),S=-e*Math.cos(v),T=R*m}else if(E<=n+r){let R=(E-n)/r;_=-d+R*t,w=e,S=0,T=m+R*h}else{let R=(E-n-r)/n,v=R*Math.PI/2;_=d+e*Math.sin(v),w=e*Math.cos(v),S=e*Math.sin(v),T=m+h+R*m}let x=Math.max(0,Math.min(1,T/f)),M=0;E===0?M=-.5/s:E===g&&(M=.5/s);for(let R=0;R<=s;R++){let v=R/s,N=v*Math.PI*2,O=Math.sin(N),U=Math.cos(N);u.x=-w*U,u.y=_,u.z=w*O,o.push(u.x,u.y,u.z),p.set(-w*U,S,w*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(v+M,x)}if(E>0){let R=(E-1)*y;for(let v=0;v<s;v++){let N=R+v,O=R+v+1,U=E*y+v,$=E*y+v+1;a.push(N,O,U),a.push(O,$,U)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ys=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new W,d=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,h=3;m<=t;m++,h+=3){let f=n+m/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],m=[],h=[],f=[],g=0,y=[],p=n/2,u=0;E(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function E(){let _=new W,w=new W,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let R=[],v=M/r,N=v*(t-e)+e;for(let O=0;O<=s;O++){let U=O/s,$=U*l+o,I=Math.sin($),J=Math.cos($);w.x=N*I,w.y=-v*n+p,w.z=N*J,m.push(w.x,w.y,w.z),_.set(I,x,J).normalize(),h.push(_.x,_.y,_.z),f.push(U,1-v),R.push(g++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let v=y[R][M],N=y[R+1][M],O=y[R+1][M+1],U=y[R][M+1];(e>0||R!==0)&&(d.push(v,N,U),S+=3),(t>0||R!==r-1)&&(d.push(N,O,U),S+=3)}c.addGroup(u,S,0),u+=S}function T(_){let w=g,S=new _e,x=new W,M=0,R=_===!0?e:t,v=_===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,p*v,0),h.push(0,v,0),f.push(.5,.5),g++;let N=g;for(let O=0;O<=s;O++){let $=O/s*l+o,I=Math.cos($),J=Math.sin($);x.x=R*J,x.y=p*v,x.z=R*I,m.push(x.x,x.y,x.z),h.push(0,v,0),S.x=I*.5+.5,S.y=J*.5*v+.5,f.push(S.x,S.y),g++}for(let O=0;O<s;O++){let U=w+O,$=N+O;_===!0?d.push($,$+1,U):d.push($+1,$,U),M+=3}c.addGroup(u,M,_===!0?1:2),u+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ut=class i extends qe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let T=new W,_=new W,w=new W;for(let S=0;S<t.length;S+=3)f(t[S+0],T),f(t[S+1],_),f(t[S+2],w),l(T,_,w,E)}function l(E,T,_,w){let S=w+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let R=E.clone().lerp(_,M/S),v=T.clone().lerp(_,M/S),N=S-M;for(let O=0;O<=N;O++)O===0&&M===S?x[M][O]=R:x[M][O]=R.clone().lerp(v,O/N)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){let v=Math.floor(R/2);R%2===0?(h(x[M][v+1]),h(x[M+1][v]),h(x[M][v])):(h(x[M][v+1]),h(x[M+1][v+1]),h(x[M+1][v]))}}function c(E){let T=new W;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(E),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function d(){let E=new W;for(let T=0;T<r.length;T+=3){E.x=r[T+0],E.y=r[T+1],E.z=r[T+2];let _=p(E)/2/Math.PI+.5,w=u(E)/Math.PI+.5;a.push(_,1-w)}g(),m()}function m(){for(let E=0;E<a.length;E+=6){let T=a[E+0],_=a[E+2],w=a[E+4],S=Math.max(T,_,w),x=Math.min(T,_,w);S>.9&&x<.1&&(T<.2&&(a[E+0]+=1),_<.2&&(a[E+2]+=1),w<.2&&(a[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function f(E,T){let _=E*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function g(){let E=new W,T=new W,_=new W,w=new W,S=new _e,x=new _e,M=new _e;for(let R=0,v=0;R<r.length;R+=9,v+=6){E.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(a[v+0],a[v+1]),x.set(a[v+2],a[v+3]),M.set(a[v+4],a[v+5]),w.copy(E).add(T).add(_).divideScalar(3);let N=p(w);y(S,v+0,E,N),y(x,v+2,T,N),y(M,v+4,_,N)}}function y(E,T,_,w){w<0&&E.x===1&&(a[T]=E.x-1),_.x===0&&_.z===0&&(a[T]=w/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function u(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},or=class i extends _s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],h=n[s+1]-d,f=(a-d)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new St;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*m+this.aX,c=h*m+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends vs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,m){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+m)+(l-o)/m;h*=d,f*=d,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Th=new W,wh=new W,Dl=new Ec,Nl=new Ec,Fl=new Ec,Gn=class extends fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(wh.subVectors(s[0],s[1]).add(s[0]),c=wh);let m=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Th.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Th),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),f),y=Math.pow(m.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Dl.initNonuniformCatmullRom(c.x,m.x,h.x,d.x,g,y,p),Nl.initNonuniformCatmullRom(c.y,m.y,h.y,d.y,g,y,p),Fl.initNonuniformCatmullRom(c.z,m.z,h.z,d.z,g,y,p)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,m.x,h.x,d.x,this.tension),Nl.initCatmullRom(c.y,m.y,h.y,d.y,this.tension),Fl.initCatmullRom(c.z,m.z,h.z,d.z,this.tension));return n.set(Dl.calc(l),Nl.calc(l),Fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ah(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Kd(i,e){let t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function jd(i,e){return i*i*e}function Xs(i,e,t,n){return Kd(i,e)+Qd(i,t)+jd(i,n)}function ef(i,e){let t=1-i;return t*t*t*e}function tf(i,e){let t=1-i;return 3*t*t*i*e}function nf(i,e){return 3*(1-i)*i*i*e}function sf(i,e){return i*i*i*e}function Ys(i,e,t,n,s){return ef(i,e)+tf(i,t)+nf(i,n)+sf(i,s)}var lr=class extends fn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,s.x,r.x,a.x,o.x),Ys(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends fn{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,s.x,r.x,a.x,o.x),Ys(e,s.y,r.y,a.y,o.y),Ys(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cr=class extends fn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends fn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends fn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends fn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Ah(o,l.x,c.x,d.x,m.x),Ah(o,l.y,c.y,d.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:Gn,CubicBezierCurve:lr,CubicBezierCurve3:Ya,EllipseCurve:vs,LineCurve:cr,LineCurve3:qa,QuadraticBezierCurve:hr,QuadraticBezierCurve3:ur,SplineCurve:dr}),Ja=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fr=class extends Ja{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cr(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new hr(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lr(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new dr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new vs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_i=class extends fr{constructor(e){super(e),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fr().fromJSON(s))}return this}};function rf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Su(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,m=l;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>d&&(d=f),g>m&&(m=g)}c=Math.max(d-o,m-l),c=c!==0?32767/c:0}return pr(r,a,t,o,l,c,0),a}function Su(i,e,t,n,s){let r;if(s===Mf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rh(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(gr(r),r=r.next),r}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||Pt(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&mf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?of(i,n,s,r):af(i)){e.push(l.i,i.i,c.i),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=lf(ki(i),e),pr(i,e,t,n,s,r,2)):a===2&&cf(i,e,t,n,s,r):pr(ki(i),e,t,n,s,r,1);break}}}function af(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),m=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=m&&g.y<=f&&Ws(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function of(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,m=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(d,m,h),y=Math.max(o,l,c),p=Math.max(d,m,h),u=zl(f,g,e,t,n),E=zl(y,p,e,t,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=u&&_&&_.z<=E;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Ws(o,d,l,m,c,h,T.x,T.y)&&Pt(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ws(o,d,l,m,c,h,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=u;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Ws(o,d,l,m,c,h,T.x,T.y)&&Pt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ws(o,d,l,m,c,h,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function lf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ms(n,s)&&Tu(n,t,t.next,s)&&mr(n,s)&&mr(s,n)&&(e.push(n.i,t.i,s.i),gr(t),gr(t.next),t=i=s),t=t.next}while(t!==i);return ki(t)}function cf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yf(a,o)){let l=wu(a,o);a=ki(a,a.next),l=ki(l,l.next),pr(a,e,t,n,s,r,0),pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Su(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xf(c))}s.sort(uf);for(let r=0;r<s.length;r++)t=df(s[r],t);return t}function uf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function df(i,e){let t=ff(i,e);if(!t)return e;let n=wu(t,i);return ki(n,n.next),ki(t,t.next)}function ff(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);mr(t,i)&&(m<d||m===d&&(t.x>a.x||t.x===a.x&&pf(a,t)))&&(a=t,d=m)}t=t.next}while(t!==o);return a}function pf(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function mf(i,e,t,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gf(s)}function gf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&bu(i,e,t,n,s,r,a,o)}function yf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_f(i,e)&&(mr(i,e)&&mr(e,i)&&vf(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Ms(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function Tu(i,e,t,n){let s=_a(Pt(i,e,t)),r=_a(Pt(i,e,n)),a=_a(Pt(t,n,i)),o=_a(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||a===0&&ya(t,i,n)||o===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function _f(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function vf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wu(i,e){let t=Vl(i.i,i.x,i.y),n=Vl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rh(i,e,t,n){let s=Vl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wl=class{static triangulate(e,t,n=2){return rf(e,t,n)}},Bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ch(e),Ph(n,e);let a=e.length;t.forEach(Ch);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ph(n,t[l]);let o=Wl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ch(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ph(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vi=class i extends Ct{constructor(e=new _i([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Ef,T,_=!1,w,S,x,M;if(u){T=u.getSpacedPoints(d),_=!0,h=!1;let D=u.isCatmullRomCurve3?u.closed:!1;w=u.computeFrenetFrames(d,D),S=new W,x=new W,M=new W}h||(p=0,f=0,g=0,y=0);let R=o.extractPoints(c),v=R.shape,N=R.holes;!Bi.isClockWise(v)&&(v=v.reverse());for(let D=0,P=N.length;D<P;D++){let Q=N[D];Bi.isClockWise(Q)&&(N[D]=Q.reverse())}function U(D){let Q=10000000000000001e-36,ae=D[0];for(let j=1;j<=D.length;j++){let oe=j%D.length,de=D[oe],ve=de.x-ae.x,Le=de.y-ae.y,Ge=ve*ve+Le*Le,X=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(ae.x),Math.abs(ae.y)),vt=Q*X*X;if(Ge<=vt){D.splice(oe,1),j--;continue}ae=de}}U(v),N.forEach(U);let $=N.length,I=v;for(let D=0;D<$;D++){let P=N[D];v=v.concat(P)}function J(D,P,Q){return P||Qe("ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(P,Q)}let z=v.length;function B(D,P,Q){let ae,j,oe,de=D.x-P.x,ve=D.y-P.y,Le=Q.x-D.x,Ge=Q.y-D.y,X=de*de+ve*ve,vt=de*Ge-ve*Le;if(Math.abs(vt)>Number.EPSILON){let tt=Math.sqrt(X),ht=Math.sqrt(Le*Le+Ge*Ge),Me=P.x-ve/tt,Mt=P.y+de/tt,ze=Q.x-Ge/ht,$e=Q.y+Le/ht,L=((ze-Me)*Ge-($e-Mt)*Le)/(de*Ge-ve*Le);ae=Me+de*L-D.x,j=Mt+ve*L-D.y;let b=ae*ae+j*j;if(b<=2)return new _e(ae,j);oe=Math.sqrt(b/2)}else{let tt=!1;de>Number.EPSILON?Le>Number.EPSILON&&(tt=!0):de<-Number.EPSILON?Le<-Number.EPSILON&&(tt=!0):Math.sign(ve)===Math.sign(Ge)&&(tt=!0),tt?(ae=-ve,j=de,oe=Math.sqrt(X)):(ae=de,j=ve,oe=Math.sqrt(X/2))}return new _e(ae/oe,j/oe)}let Z=[];for(let D=0,P=I.length,Q=P-1,ae=D+1;D<P;D++,Q++,ae++)Q===P&&(Q=0),ae===P&&(ae=0),Z[D]=B(I[D],I[Q],I[ae]);let ee=[],H,C=Z.concat();for(let D=0,P=$;D<P;D++){let Q=N[D];H=[];for(let ae=0,j=Q.length,oe=j-1,de=ae+1;ae<j;ae++,oe++,de++)oe===j&&(oe=0),de===j&&(de=0),H[ae]=B(Q[ae],Q[oe],Q[de]);ee.push(H),C=C.concat(H)}let re;if(p===0)re=Bi.triangulateShape(I,N);else{let D=[],P=[];for(let Q=0;Q<p;Q++){let ae=Q/p,j=f*Math.cos(ae*Math.PI/2),oe=g*Math.sin(ae*Math.PI/2)+y;for(let de=0,ve=I.length;de<ve;de++){let Le=J(I[de],Z[de],oe);Te(Le.x,Le.y,-j),ae===0&&D.push(Le)}for(let de=0,ve=$;de<ve;de++){let Le=N[de];H=ee[de];let Ge=[];for(let X=0,vt=Le.length;X<vt;X++){let tt=J(Le[X],H[X],oe);Te(tt.x,tt.y,-j),ae===0&&Ge.push(tt)}ae===0&&P.push(Ge)}}re=Bi.triangulateShape(D,P)}let Y=re.length,se=g+y;for(let D=0;D<z;D++){let P=h?J(v[D],C[D],se):v[D];_?(x.copy(w.normals[0]).multiplyScalar(P.x),S.copy(w.binormals[0]).multiplyScalar(P.y),M.copy(T[0]).add(x).add(S),Te(M.x,M.y,M.z)):Te(P.x,P.y,0)}for(let D=1;D<=d;D++)for(let P=0;P<z;P++){let Q=h?J(v[P],C[P],se):v[P];_?(x.copy(w.normals[D]).multiplyScalar(Q.x),S.copy(w.binormals[D]).multiplyScalar(Q.y),M.copy(T[D]).add(x).add(S),Te(M.x,M.y,M.z)):Te(Q.x,Q.y,m/d*D)}for(let D=p-1;D>=0;D--){let P=D/p,Q=f*Math.cos(P*Math.PI/2),ae=g*Math.sin(P*Math.PI/2)+y;for(let j=0,oe=I.length;j<oe;j++){let de=J(I[j],Z[j],ae);Te(de.x,de.y,m+Q)}for(let j=0,oe=N.length;j<oe;j++){let de=N[j];H=ee[j];for(let ve=0,Le=de.length;ve<Le;ve++){let Ge=J(de[ve],H[ve],ae);_?Te(Ge.x,Ge.y+T[d-1].y,T[d-1].x+Q):Te(Ge.x,Ge.y,m+Q)}}}K(),Ae();function K(){let D=s.length/3;if(h){let P=0,Q=z*P;for(let ae=0;ae<Y;ae++){let j=re[ae];Ve(j[2]+Q,j[1]+Q,j[0]+Q)}P=d+p*2,Q=z*P;for(let ae=0;ae<Y;ae++){let j=re[ae];Ve(j[0]+Q,j[1]+Q,j[2]+Q)}}else{for(let P=0;P<Y;P++){let Q=re[P];Ve(Q[2],Q[1],Q[0])}for(let P=0;P<Y;P++){let Q=re[P];Ve(Q[0]+z*d,Q[1]+z*d,Q[2]+z*d)}}n.addGroup(D,s.length/3-D,0)}function Ae(){let D=s.length/3,P=0;me(I,P),P+=I.length;for(let Q=0,ae=N.length;Q<ae;Q++){let j=N[Q];me(j,P),P+=j.length}n.addGroup(D,s.length/3-D,1)}function me(D,P){let Q=D.length;for(;--Q>=0;){let ae=Q,j=Q-1;j<0&&(j=D.length-1);for(let oe=0,de=d+p*2;oe<de;oe++){let ve=z*oe,Le=z*(oe+1),Ge=P+ae+ve,X=P+j+ve,vt=P+j+Le,tt=P+ae+Le;V(Ge,X,vt,tt)}}}function Te(D,P,Q){l.push(D),l.push(P),l.push(Q)}function Ve(D,P,Q){F(D),F(P),F(Q);let ae=s.length/3,j=E.generateTopUV(n,s,ae-3,ae-2,ae-1);ce(j[0]),ce(j[1]),ce(j[2])}function V(D,P,Q,ae){F(D),F(P),F(ae),F(P),F(Q),F(ae);let j=s.length/3,oe=E.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);ce(oe[0]),ce(oe[1]),ce(oe[3]),ce(oe[1]),ce(oe[2]),ce(oe[3])}function F(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function ce(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new i(n,e.options)}},Ef={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],m=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],u=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-m),new _e(h,1-g),new _e(y,1-u)]:[new _e(o,1-l),new _e(d,1-m),new _e(f,1-g),new _e(p,1-u)]}};function Sf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xr=class i extends _s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yr=class i extends Ct{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/t,m=new W,h=new _e,f=new W,g=new W,y=new W,p=0,u=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:p=e[E+1].x-e[E].x,u=e[E+1].y-e[E].y,f.x=u*1,f.y=-p,f.z=u*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=e[E+1].x-e[E].x,u=e[E+1].y-e[E].y,f.x=u*1,f.y=-p,f.z=u*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let E=0;E<=t;E++){let T=n+E*d*s,_=Math.sin(T),w=Math.cos(T);for(let S=0;S<=e.length-1;S++){m.x=e[S].x*_,m.y=e[S].y,m.z=e[S].x*w,a.push(m.x,m.y,m.z),h.x=E/t,h.y=S/(e.length-1),o.push(h.x,h.y);let x=l[3*S+0]*_,M=l[3*S+1],R=l[3*S+0]*w;c.push(x,M,R)}}for(let E=0;E<t;E++)for(let T=0;T<e.length-1;T++){let _=T+E*e.length,w=_,S=_+e.length,x=_+e.length+1,M=_+1;r.push(w,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Es=class i extends _s{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,m=e/o,h=t/l,f=[],g=[],y=[],p=[];for(let u=0;u<d;u++){let E=u*h-a;for(let T=0;T<c;T++){let _=T*m-r;g.push(_,-E,0),y.push(0,0,1),p.push(T/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){let T=E+c*u,_=E+c*(u+1),w=E+1+c*(u+1),S=E+1+c*u;f.push(T,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xe=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],m=new W,h=new W,f=[],g=[],y=[],p=[];for(let u=0;u<=n;u++){let E=[],T=u/n,_=a+T*o,w=e*Math.cos(_),S=Math.sqrt(e*e-w*w),x=0;u===0&&a===0?x=.5/t:u===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let R=M/t,v=s+R*r;m.x=-S*Math.cos(v),m.y=w,m.z=S*Math.sin(v),g.push(m.x,m.y,m.z),h.copy(m).normalize(),y.push(h.x,h.y,h.z),p.push(R+x,1-T),E.push(c++)}d.push(E)}for(let u=0;u<n;u++)for(let E=0;E<t;E++){let T=d[u][E+1],_=d[u][E],w=d[u+1][E],S=d[u+1][E+1];(u!==0||a>0)&&f.push(T,_,S),(u!==n-1||l<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rt=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],m=[],h=new W,f=new W,g=new W;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let u=0;u<=s;u++){let E=u/s*r;f.x=(e+t*Math.cos(p))*Math.cos(E),f.y=(e+t*Math.cos(p))*Math.sin(E),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(f,h).normalize(),d.push(g.x,g.y,g.z),m.push(u/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let u=(s+1)*y+p-1,E=(s+1)*(y-1)+p-1,T=(s+1)*(y-1)+p,_=(s+1)*y+p;l.push(u,E,_),l.push(E,T,_)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Mi=class i extends Ct{constructor(e=new ur(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new _e,d=new W,m=[],h=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function y(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),E(),u()}function p(T){d=e.getPointAt(T/t,d);let _=a.normals[T],w=a.binormals[T];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,M=Math.sin(x),R=-Math.cos(x);l.x=R*_.x+M*w.x,l.y=R*_.y+M*w.y,l.z=R*_.z+M*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,m.push(o.x,o.y,o.z)}}function u(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let w=(s+1)*(T-1)+(_-1),S=(s+1)*T+(_-1),x=(s+1)*T+_,M=(s+1)*(T-1)+_;g.push(w,S,M),g.push(S,x,M)}}function E(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)c.x=T/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ih(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let s in n)e[s]=n[s]}return e}function Ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Au={clone:Xi,merge:tn},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new St().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$a=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,o=2*t-n;break;case kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=e,l=2*n-t;break;case kl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,u=-h*p+2*h*y-h*g,E=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*g+1,T=(-1-f)*p+(1.5+f)*y+.5*g,_=f*p-f*y;for(let w=0;w!==o;++w)r[w]=u*a[d+w]+E*a[c+w]+T*a[l+w]+_*a[m+w];return r}},eo=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),m=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*m+a[l+h]*d;return r}},to=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},no=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],u=f*h+g*2,E=m[u],T=m[u+1],_=e*h+g*2,w=d[_],S=d[_+1],x=Rf(n,t,E,w,s);r[g]=Ru(x,y,T,S,p)}return r}};function Ru(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Af(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ru(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Af(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),va(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new no(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case Ol:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;va(this.settings)&&(Lh(this.settings.inTangents,e),Lh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;va(this.settings)&&(Dh(this.settings.inTangents,e),Dh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Rd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,h=m-n,f=m+n;for(let g=0;g!==n;++g){let y=t[m+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Fa;var Si=class extends pn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=qs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="color";var so=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="number";var ro=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends pn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=qs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Nh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Nh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,h=c.length;m<h;m+=2){let f=c[m],g=c[m+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cu=new oo,Ss=class{constructor(e){this.manager=e!==void 0?e:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=new WeakMap,lo=class extends Ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let m=ss.get(a);m===void 0&&(m=[],ss.set(a,m)),m.push({onLoad:t,onError:s})}return a}let o=hs("img");function l(){d(),t&&t(this);let m=ss.get(this)||[];for(let h=0;h<m.length;h++){let f=m[h];f.onLoad&&f.onLoad(this)}ss.delete(this),r.manager.itemEnd(e)}function c(m){d(),s&&s(m),wa.remove(`image:${e}`);let h=ss.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(m)}ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vr=class extends Ss{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new lo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},bs=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ul=new St,Fh=new W,Uh=new W,Er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),Uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ul,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===cs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ma=new W,Ea=new Hn,Fn=new W,Sr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,Ea,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Ea,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ma,Ea,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Ea,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new W,Oh=new _e,Bh=new _e,Kt=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xl=class extends Er{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},Vn=class extends bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},br=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends Er{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Yl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rs=-90,as=1,Ts=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(rs,as,e,t);s.layers=this.layers,this.add(s);let r=new Kt(rs,as,e,t);r.layers=this.layers,this.add(r);let a=new Kt(rs,as,e,t);a.layers=this.layers,this.add(a);let o=new Kt(rs,as,e,t);o.layers=this.layers,this.add(o);let l=new Kt(rs,as,e,t);l.layers=this.layers,this.add(l);let c=new Kt(rs,as,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},co=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",Cf=new RegExp("["+bc+"]","g"),Tc="[^"+bc+"]",Pf="[^"+bc.replace("\\.","")+"]",If=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Lf=/(WCOD+)?/.source.replace("WCOD",Pf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Ff=new RegExp("^"+If+Lf+Df+Nf+"$"),Uf=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],ql=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(e){let t=Ff.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(t.objectIndex)||Sa.includes(s)||Sa.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=ql;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var Zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function wc(i,e,t,n){let s=Of(n);switch(t){case fc:return i*e;case mc:return i*e/s.components*s.byteLength;case mo:return i*e/s.components*s.byteLength;case Ai:return i*e*2/s.components*s.byteLength;case go:return i*e*2/s.components*s.byteLength;case pc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case xo:return i*e*4/s.components*s.byteLength;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case yo:case vo:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case So:case To:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case Nr:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fr:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Of(i){switch(i){case on:case cc:return{byteLength:1,components:1};case Rs:case hc:case Rn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case An:case uo:case yn:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ku(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hf(i){let e=new WeakMap;function t(l,c){let d=l.array,m=l.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,m),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){let m=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,m);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let y=h[f],p=h[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,y=h.length;g<y;g++){let p=h[g];i.bufferSubData(d,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ip=`#ifdef USE_ANISOTROPY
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Op=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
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
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:kf,alphahash_pars_fragment:Gf,alphamap_fragment:zf,alphamap_pars_fragment:Vf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:Yf,aomap_pars_fragment:qf,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:$f,beginnormal_vertex:Kf,bsdfs:Qf,iridescence_fragment:jf,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:_p,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Ip,envmap_vertex:Mp,fog_vertex:Ep,fog_pars_vertex:Sp,fog_fragment:bp,fog_pars_fragment:Tp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Up,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:Hp,lights_fragment_end:kp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:Yp,map_pars_fragment:qp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Qp,morphcolor_vertex:jp,morphnormal_vertex:em,morphtarget_pars_vertex:tm,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Em,shadowmap_vertex:Sm,shadowmask_pars_fragment:bm,skinbase_vertex:Tm,skinning_pars_vertex:wm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Im,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Um,uv_vertex:Om,worldpos_vertex:Bm,background_vert:Hm,background_frag:km,backgroundCube_vert:Gm,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Wm,depth_vert:Xm,depth_frag:Ym,distance_vert:qm,distance_frag:Zm,equirect_vert:Jm,equirect_frag:$m,linedashed_vert:Km,linedashed_frag:Qm,meshbasic_vert:jm,meshbasic_frag:e0,meshlambert_vert:t0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:y0},Br=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new it(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Gi});r.uniforms.tEquirect.value=t;let a=new G(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=sn),new Ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new G(new it(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ri||e.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(i,e,t){return new Br(i,{minFilter:Vi,generateMipmaps:e,type:Rn,colorSpace:Zs,depthBuffer:t})}function Ls(i,e,t){return new xn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:rn,blending:Gi,depthTest:!1,depthWrite:!1})}function Pu(i){return Ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iu(i){return Ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,Lu=256,v0=512,Cc=class{constructor(e){this._cubeMapGenerator=new Qo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),_0),o=Math.min(2*a,Lu),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jo(a,!1,!1),n.texture.minFilter=sn);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M0());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(m.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ri||e.mapping===wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jo(s),Lu),v0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M0(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},qn={basic:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:tn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:tn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:tn([Fe.points,Fe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:tn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:tn([Fe.common,Fe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:tn([Fe.sprite,Fe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:tn([Fe.common,Fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:tn([Fe.lights,Fe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};qn.physical={uniforms:tn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var $o={r:0,b:0,g:0},E0=new St,Qu=new nt;Qu.set(-1,0,0,0,1,0,0,0,1);function S0(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,d=null,m=0,h=null,f=new WeakMap,g=null;function y(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ri||x===wi||x===Rr||x===Cr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(w):S=e.get(S)}return S}function p(w){let S=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Cc(i)),x.renderTarget=g.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function u(w){let S=!1,x=y(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(w,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new G(new it(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Xi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qu),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==_t,(d!==x||m!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,m=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new G(new zn(2,2),new xn({name:"BackgroundMaterial",uniforms:Xi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||m!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,m=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,S){w.getRGB($o,Sc(i)),t.buffers.color.setClear($o.r,$o.g,$o.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:u,addToRenderList:E,dispose:_}}function b0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,O,U,$,I){let J=!1,z=m(N,$,U,O);r!==z&&(r=z,c(r.object)),J=f(N,$,U,I),J&&g(N,$,U,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(N,O,U,$),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function m(N,O,U,$){let I=$.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let z=N.isInstancedMesh===!0?N.id:0,B=J[z];B===void 0&&(B={},J[z]=B);let Z=B[U.id];Z===void 0&&(Z={},B[U.id]=Z);let ee=Z[I];return ee===void 0&&(ee=h(l()),Z[I]=ee),ee}function h(N){let O=[],U=[],$=[];for(let I=0;I<t;I++)O[I]=0,U[I]=0,$[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:$,object:N,attributes:{},index:null}}function f(N,O,U,$){let I=r.attributes,J=O.attributes,z=0,B=U.getAttributes();for(let Z in B)if(B[Z].location>=0){let H=I[Z],C=J[Z];if(C===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(C=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(C=N.instanceColor)),H===void 0||H.attribute!==C||C&&H.data!==C.data)return!0;z++}return r.attributesNum!==z||r.index!==$}function g(N,O,U,$){let I={},J=O.attributes,z=0,B=U.getAttributes();for(let Z in B)if(B[Z].location>=0){let H=J[Z];H===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let C={};C.attribute=H,H&&H.data&&(C.data=H.data),I[Z]=C,z++}r.attributes=I,r.attributesNum=z,r.index=$}function y(){let N=r.newAttributes;for(let O=0,U=N.length;O<U;O++)N[O]=0}function p(N){u(N,0)}function u(N,O){let U=r.newAttributes,$=r.enabledAttributes,I=r.attributeDivisors;U[N]=1,$[N]===0&&(i.enableVertexAttribArray(N),$[N]=1),I[N]!==O&&(i.vertexAttribDivisor(N,O),I[N]=O)}function E(){let N=r.newAttributes,O=r.enabledAttributes;for(let U=0,$=O.length;U<$;U++)O[U]!==N[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function T(N,O,U,$,I,J,z){z===!0?i.vertexAttribIPointer(N,O,U,I,J):i.vertexAttribPointer(N,O,U,$,I,J)}function _(N,O,U,$){y();let I=$.attributes,J=U.getAttributes(),z=O.defaultAttributeValues;for(let B in J){let Z=J[B];if(Z.location>=0){let ee=I[B];if(ee===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let H=ee.normalized,C=ee.itemSize,re=e.get(ee);if(re===void 0)continue;let Y=re.buffer,se=re.type,K=re.bytesPerElement,Ae=se===i.INT||se===i.UNSIGNED_INT||ee.gpuType===uo;if(ee.isInterleavedBufferAttribute){let me=ee.data,Te=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Ve=ee.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let V=0;V<Z.locationSize;V++)u(Z.location+V,me.meshPerAttribute);N.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let V=0;V<Z.locationSize;V++)p(Z.location+V);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let V=0;V<Z.locationSize;V++)T(Z.location+V,C/Z.locationSize,se,H,Te*K,(Ve+C/Z.locationSize*V)*K,Ae)}else{if(ee.isInstancedBufferAttribute){for(let me=0;me<Z.locationSize;me++)u(Z.location+me,ee.meshPerAttribute);N.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let me=0;me<Z.locationSize;me++)p(Z.location+me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let me=0;me<Z.locationSize;me++)T(Z.location+me,C/Z.locationSize,se,H,C*K,C/Z.locationSize*me*K,Ae)}}else if(z!==void 0){let H=z[B];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(Z.location,H);break;case 3:i.vertexAttrib3fv(Z.location,H);break;case 4:i.vertexAttrib4fv(Z.location,H);break;default:i.vertexAttrib1fv(Z.location,H)}}}}E()}function w(){R();for(let N in n){let O=n[N];for(let U in O){let $=O[U];for(let I in $){let J=$[I];for(let z in J)d(J[z].object),delete J[z];delete $[I]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let U in O){let $=O[U];for(let I in $){let J=$[I];for(let z in J)d(J[z].object),delete J[z];delete $[I]}}delete n[N.id]}function x(N){for(let O in n){let U=n[O];for(let $ in U){let I=U[$];if(I[N.id]===void 0)continue;let J=I[N.id];for(let z in J)d(J[z].object),delete J[z];delete I[N.id]}}}function M(N){for(let O in n){let U=n[O],$=N.isInstancedMesh===!0?N.id:0,I=U[$];if(I!==void 0){for(let J in I){let z=I[J];for(let B in z)d(z[B].object),delete z[B];delete I[J]}delete U[$],Object.keys(U).length===0&&delete n[O]}}}function R(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:E}}function T0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==on&&x!==yn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ke("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:_,maxSamples:w,samples:S}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let f=m.length!==0||h||n!==0||s;return s=h,n=m.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=d(m,h,0)},this.setState=function(m,h,f){let g=m.clippingPlanes,y=m.clipIntersection,p=m.clipShadows,u=i.get(m);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{let E=r?0:n,T=E*4,_=u.clippingState||null;l.value=_,_=d(g,h,T,f);for(let w=0;w!==T;++w)_[w]=t[w];u.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,h,f,g){let y=m!==null?m.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let u=f+y*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<u)&&(p=new Float32Array(u));for(let T=0,_=f;T!==y;++T,_+=4)a.copy(m[T]).applyMatrix4(E,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Du=256,R0=3,C0=20,ju=256,ed=16,P0=3,I0=new W,L0=new Oe,Is=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=I0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(L0));let p=new Ts(n,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Du,Jo(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===wi?this._setSize(e.image.length===0?Du:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jo(e,!1,!1),n=Math.log2(e)-R0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D0(),this._integrationMaterial=N0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-P0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function D0(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function N0(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function F0(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C0}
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
	`)}function U0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Rr||f===Cr)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Br(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Rr||f===Cr,y=f===ri||f===wi;if(g||y){let p=t.get(h),u=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new Is(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let E=h.image;return g&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Is(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,f){return f===Rr?h.mapping=ri:f===Cr&&(h.mapping=wi),h}function l(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function O0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function B0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function m(g){let y=g.index,p=g.attributes.position,u=0;if(p===void 0)return;let E=y!==null?y.count:p.count-1,T=p.count>=65535?tr:er,_=new T(Math.ceil(E/3)*6,1),w=_.array;if(y!==null){let x=y.array;u=y.version;for(let M=0,R=0;M<E;M+=3){let v=x[M+0],N=x[M+1],O=x[M+2];w[R++]=v,w[R++]=N,w[R++]=N,w[R++]=O,w[R++]=O,w[R++]=v}}else{u=p.version;for(let x=0,M=0;x<E;x+=3){let R=x+0,v=x+1,N=x+2;w[M++]=R,w[M++]=v,w[M++]=v,w[M++]=N,w[M++]=N,w[M++]=R}}_.version=u;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function h(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&m(g)}else m(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function H0(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,h){i.drawElements(n,h,r,m*a),t.update(h,n,1)}function c(m,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,m*a,f),t.update(h,n,f))}function d(m,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,f);let y=0;for(let p=0;p<f;p++)y+=h[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function k0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,e,t){let n=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==m){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let _=o.attributes.position.count*T,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*w*4*m),x=new $s(S,_,w,m);x.type=yn,x.needsUpdate=!0;let M=T*4;for(let v=0;v<m;v++){let N=p[v],O=u[v],U=E[v],$=_*w*4*v;for(let I=0;I<N.count;I++){let J=I*M;f===!0&&(s.fromBufferAttribute(N,I),S[$+J+0]=s.x,S[$+J+1]=s.y,S[$+J+2]=s.z,S[$+J+3]=0),g===!0&&(s.fromBufferAttribute(O,I),S[$+J+4]=s.x,S[$+J+5]=s.y,S[$+J+6]=s.z,S[$+J+7]=0),y===!0&&(s.fromBufferAttribute(U,I),S[$+J+8]=s.x,S[$+J+9]=s.y,S[$+J+10]=s.z,S[$+J+11]=U.itemSize===4?s.w:1)}}h={count:m,texture:x,size:new _e(_,w)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function z0(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,m=c.geometry,h=e.get(c,m);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var V0={[tc]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[Ar]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function W0(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Ct;d.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new st([0,2,0,0,2,0],2));let m=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new G(d,m),f=new br(-1,1,1,-1,0,1),g=null,y=null,p=!1,u,E=null,T=[],_=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<T.length;M++){let R=T[M];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){T=S,_=T.length>0&&T[0].isRenderPass===!0;let x=a.width,M=a.height;T.length>0&&o===null&&(o=new dn(x,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(x,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(v=>v.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new si(x,M),r===!0&&(c.format=Xn,c.type=Wi)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let v=0;v<T.length;v++){let N=T[v];N.setSize&&N.setSize(x,M),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===Wn&&T.length===0)return!1;if(E=x,x!==null){let M=x.width,R=x.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return _===!1&&S.setRenderTarget(a),u=S.toneMapping,S.toneMapping=Wn,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=u,p=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let R=a,v=o;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(S,v,R,M),O.needsSwap!==!1&&(R=v,v=v===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,m.defines={},pt.getTransfer(g)===_t&&(m.defines.SRGB_TRANSFER="");let N=V0[y];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(E),S.render(h,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),m.dispose()}}var td=new jt,nd=new si(1,1),id=new rr(1),sd=new $s,rd=new Ha,ad=new ir,Nu=[],Fu=[],Uu=new Float32Array(16),Ou=new Float32Array(9),Bu=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tl(i,e){let t=Fu[e];t===void 0&&(t=new Int32Array(e),Fu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function J0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),Gt(t,n)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Ou.set(n),i.uniformMatrix3fv(this.addr,!1,Ou),Gt(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),Gt(t,n)}}function Q0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function nl(i){return i.version===0&&(i.compareFunction=yc,i.needsUpdate=!0),i}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nl(nd):r=td,t.setTexture2D(e||r,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rd,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nl(id):r=ad,t.setTextureCube(e||r,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sd,s)}function hg(i){switch(i){case 5126:return X0;case 35664:return Y0;case 35665:return q0;case 35666:return Z0;case 35674:return J0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,e){i.uniform1fv(this.addr,e)}function dg(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function pg(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function mg(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gg(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yg(i,e){i.uniform1iv(this.addr,e)}function _g(i,e){i.uniform2iv(this.addr,e)}function vg(i,e){i.uniform3iv(this.addr,e)}function Mg(i,e){i.uniform4iv(this.addr,e)}function Eg(i,e){i.uniform1uiv(this.addr,e)}function Sg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function Tg(i,e){i.uniform4uiv(this.addr,e)}function wg(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nl(nd):a=td;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ag(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rd,r[a])}function Rg(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nl(id):a=ad;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=tl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sd,r[a])}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return Eg;case 36294:return Sg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hg(t.type)}},Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function Hu(i,e){i.seq.push(e),i.map[e.id]=e}function Ig(i,e,t){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),a=Ac.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hu(t,c===void 0?new Pc(o,i,e):new Ic(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Lc(o),Hu(t,m)),t=m}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ig(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lg=37297,Dg=0;function Ng(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gu=new nt;function Fg(i){pt._getMatrix(Gu,pt.workingColorSpace,i);let e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(e),o)}else return r}function Ug(i,e){let t=Fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Og={[tc]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[Ar]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function Bg(i,e){let t=Og[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new W;function Hg(){pt.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Gg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Or(i){return i!==""}function Vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(Vg,Wg)}function Wg(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dc(t)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(i){return i.replace(Xg,Yg)}function Yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qg={[wr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[wi]:"ENVMAP_MODE_REFRACTION"};function $g(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[ec]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function Qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Zg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=$g(t),m=Qg(t),h=kg(t),f=Gg(r),g=s.createProgram(),y,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(y=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Ug("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),a=Dc(a),a=Vu(a,t),a=Wu(a,t),o=Dc(o),o=Vu(o,t),o=Wu(o,t),a=Xu(a),o=Xu(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=u+y+a,T=u+p+o,_=ku(s,s.VERTEX_SHADER,E),w=ku(s,s.FRAGMENT_SHADER,T);s.attachShader(g,_),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(v){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(w)||"",$=N.trim(),I=O.trim(),J=U.trim(),z=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,w);else{let Z=zu(s,_,"vertex"),ee=zu(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+$+`
`+Z+`
`+ee)}else $!==""?Ke("WebGLProgram: Program Info Log:",$):(I===""||J==="")&&(B=!1);B&&(v.diagnostics={runnable:z,programLog:$,vertexShader:{log:I,prefix:y},fragmentShader:{log:J,prefix:p}})}s.deleteShader(_),s.deleteShader(w),x=new Ps(s,g),M=zg(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Lg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}var ex=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fc(e),t.set(e,n)),n}},Fc=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(i){return i===Ai||i===Nr||i===Fr}function nx(i,e,t,n,s,r){let a=new Ks,o=new Nc,l=new Set,c=[],d=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,R,v,N,O){let U=v.fog,$=N.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?v.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||I,J),B=h[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,H=ee!==void 0?ee.length:0,C=0;$.morphAttributes.position!==void 0&&(C=1),$.morphAttributes.normal!==void 0&&(C=2),$.morphAttributes.color!==void 0&&(C=3);let re,Y,se,K;if(B){let Ne=qn[B];re=Ne.vertexShader,Y=Ne.fragmentShader}else{re=x.vertexShader,Y=x.fragmentShader;let Ne=o.getVertexShaderStage(x),ot=o.getFragmentShaderStage(x);o.update(x,Ne,ot),se=Ne.id,K=ot.id}let Ae=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,Ve=N.isBatchedMesh===!0,V=!!x.map,F=!!x.matcap,ce=!!z,D=ce&&z.isPMREMTexture===!0,P=!!x.aoMap,Q=!!x.lightMap,ae=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,oe=!!x.displacementMap,de=!!x.emissiveMap,ve=!!x.metalnessMap,Le=!!x.roughnessMap,Ge=x.anisotropy>0,X=x.clearcoat>0,vt=x.diffuseRoughness>0,tt=x.dispersion>0,ht=x.retroreflectivity>0,Me=x.iridescence>0,Mt=x.sheen>0,ze=x.transmission>0,$e=Ge&&!!x.anisotropyMap,L=X&&!!x.clearcoatMap,b=X&&!!x.clearcoatNormalMap,te=X&&!!x.clearcoatRoughnessMap,ge=vt&&!!x.diffuseRoughnessMap,pe=Me&&!!x.iridescenceMap,Ee=Me&&!!x.iridescenceThicknessMap,we=Mt&&!!x.sheenColorMap,he=Mt&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Re=!!x.specularColorMap,Be=!!x.specularIntensityMap,k=ze&&!!x.transmissionMap,ue=ze&&!!x.thicknessMap,xe=!!x.gradientMap,Se=!!x.alphaMap,Ie=x.alphaTest>0,De=!!x.alphaHash,je=!!x.extensions,ye=Wn;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ye=i.toneMapping);let at=D?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ye={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:Y,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Ve,batchingColor:Ve&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:V,matcap:F,envMap:ce,envMapMode:ce&&z.mapping,envMapPMREM:D,envMapMaxLod:D?at.length-1:null,envMapSize:D?at[0].width:null,aoMap:P,lightMap:Q,bumpMap:ae,normalMap:j,displacementMap:oe,emissiveMap:de,normalMapObjectSpace:j&&x.normalMapType===hu,normalMapTangentSpace:j&&x.normalMapType===Zo,packedNormalMap:j&&x.normalMapType===Zo&&tx(x.normalMap.format),metalnessMap:ve,roughnessMap:Le,anisotropy:Ge,anisotropyMap:$e,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:te,diffuseRoughness:vt,diffuseRoughnessMap:ge,dispersion:tt,retroreflection:ht,iridescence:Me,iridescenceMap:pe,iridescenceThicknessMap:Ee,sheen:Mt,sheenColorMap:we,sheenRoughnessMap:he,specularMap:fe,specularColorMap:Re,specularIntensityMap:Be,transmission:ze,transmissionMap:k,thicknessMap:ue,gradientMap:xe,opaque:x.transparent===!1&&x.blending===As&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ie,alphaHash:De,combine:x.combine,mapUv:V&&f(x.map.channel),aoMapUv:P&&f(x.aoMap.channel),lightMapUv:Q&&f(x.lightMap.channel),bumpMapUv:ae&&f(x.bumpMap.channel),normalMapUv:j&&f(x.normalMap.channel),displacementMapUv:oe&&f(x.displacementMap.channel),emissiveMapUv:de&&f(x.emissiveMap.channel),metalnessMapUv:ve&&f(x.metalnessMap.channel),roughnessMapUv:Le&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:he&&f(x.sheenRoughnessMap.channel),specularMapUv:fe&&f(x.specularMap.channel),specularColorMapUv:Re&&f(x.specularColorMap.channel),specularIntensityMapUv:Be&&f(x.specularIntensityMap.channel),transmissionMapUv:k&&f(x.transmissionMap.channel),thicknessMapUv:ue&&f(x.thicknessMap.channel),alphaMapUv:Se&&f(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(j||Ge),vertexNormals:!!$.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(V||Se),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||$.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:C,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:V&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:de&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(M,x),u(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function u(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){let M=h[x.type],R;if(M){let v=qn[M];R=Au.clone(v.uniforms)}else R=x.uniforms;return R}function T(x,M){let R=d.get(M);return R!==void 0?++R.usedTimes:(R=new jg(i,M,x,s),c.push(R),d.set(M,R)),R}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:E,acquireProgram:T,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function ix(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,y,p,u){let E=i[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:u},i[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=g,E.materialVariant=a(h),E.groupOrder=y,E.renderOrder=h.renderOrder,E.z=p,E.group=u),e++,E}function l(h,f,g,y,p,u,E){E.reversedDepth===!0&&(p=-p);let T=o(h,f,g,y,p,u);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(h,f,g,y,p,u){let E=o(h,f,g,y,p,u);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function d(h,f){t.length>1&&t.sort(h||sx),n.length>1&&n.sort(f||qu),s.length>1&&s.sort(f||qu)}function m(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:d}}function rx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zu,i.set(n,[a])):s>=r.length?(a=new Zu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Oe};break;case"SpotLight":t={position:new W,direction:new W,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lx=0;function cx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hx(i){let e=new ax,t=ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new St,a=new St;function o(c){let d=0,m=0,h=0,f=0,g=0,y=0,p=0,u=0,E=0,T=0,_=0,w=0,S=0,x=0,M=0,R=0;c.sort(cx);for(let N=0,O=c.length;N<O;N++){let U=c[N],$=U.color,I=U.intensity,J=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ai?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=$.r*I,m+=$.g*I,h+=$.b*I;else if(U.isSunLight){let B=e.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,ee=t.get(U);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=z;let H=Z.getViewportCount();for(let C=0;C<H;C++)n.sunShadowMatrix[y+C]=Z.getMatrix(C),n.sunShadowCascade[y+C]=Z._cascadeData[C];y+=H,g++}n.sun[f]=B,f++}else if(U.isDirectionalLight){let B=e.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,ee=t.get(U);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=U.shadow.matrix,w++}n.directional[p]=B,p++}else if(U.isSpotLight){let B=e.get(U);B.position.setFromMatrixPosition(U.matrixWorld),B.color.copy($).multiplyScalar(I),B.distance=J,B.coneCos=Math.cos(U.angle),B.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),B.decay=U.decay,n.spot[E]=B;let Z=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,Z.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[E]=Z.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.spotShadow[E]=ee,n.spotShadowMap[E]=z,x++}E++}else if(U.isRectAreaLight){let B=e.get(U);B.color.copy($).multiplyScalar(I),B.halfWidth.set(U.width*.5,0,0),B.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=B,T++}else if(U.isPointLight){let B=e.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),B.distance=U.distance,B.decay=U.decay,U.castShadow){let Z=U.shadow,ee=t.get(U);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,n.pointShadow[u]=ee,n.pointShadowMap[u]=z,n.pointShadowMatrix[u]=U.shadow.matrix,S++}n.point[u]=B,u++}else if(U.isHemisphereLight){let B=e.get(U);B.skyColor.copy(U.color).multiplyScalar(I),B.groundColor.copy(U.groundColor).multiplyScalar(I),n.hemi[_]=B,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=h;let v=n.hash;(v.sunLength!==f||v.directionalLength!==p||v.pointLength!==u||v.spotLength!==E||v.rectAreaLength!==T||v.hemiLength!==_||v.numSunShadows!==g||v.numDirectionalShadows!==w||v.numPointShadows!==S||v.numSpotShadows!==x||v.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=T,n.point.length=u,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,v.sunLength=f,v.directionalLength=p,v.pointLength=u,v.spotLength=E,v.rectAreaLength=T,v.hemiLength=_,v.numSunShadows=g,v.numDirectionalShadows=w,v.numPointShadows=S,v.numSpotShadows=x,v.numSpotMaps=M,n.version=lx++)}function l(c,d){let m=0,h=0,f=0,g=0,y=0,p=0,u=d.matrixWorldInverse;for(let E=0,T=c.length;E<T;E++){let _=c[E];if(_.isSunLight){let w=n.sun[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(u),m++}else if(_.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),h++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),g++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(u),a.identity(),r.copy(_.matrixWorld),r.premultiply(u),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(u),f++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(u),p++}}}return{setup:o,setupView:l,state:n}}function Ju(i){let e=new hx(i),t=[],n=[],s=[];function r(m){d.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ux(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ju(i),e.set(s,[o])):r>=a.length?(o=new Ju(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,px=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],mx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],$u=new St,Ur=new W,Rc=new W;function gx(i,e,t){let n=new xi,s=new _e,r=new _e,a=new Tt,o=new Ka,l=new Qa,c={},d=t.maxTextureSize,m={[Ti]:rn,[rn]:Ti,[Nt]:Nt},h=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:dx,fragmentShader:fx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new G(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let u=this.type;this.render=function(S,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Gh&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let R=i.getRenderTarget(),v=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Gi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=u!==this.type;U&&x.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(I=>I.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,I=S.length;$<I;$++){let J=S[$],z=J.shadow;if(z===void 0){Ke("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();s.multiply(B),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/B.y),s.y=r.y*B.y,z.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ws){if(J.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new dn(s.x,s.y,{format:Ai,type:Rn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new si(s.x,s.y,yn),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=On,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It}else J.isPointLight?(z.map=new Br(s.x),z.map.depthTexture=new rr(s.x,An)):(z.map=new dn(s.x,s.y),z.map.depthTexture=new si(s.x,s.y,An)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=On,this.type===wr?(z.map.depthTexture.compareFunction=Z?xc:gc,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ee=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,M);let H=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let C=0;C<ee;C++){let re=z.getCamera(C);if(J.isPointLight){let Y=z.camera,se=z.matrix,K=J.distance||Y.far;K!==Y.far&&(Y.far=K,Y.updateProjectionMatrix()),Ur.setFromMatrixPosition(J.matrixWorld),Y.position.copy(Ur),Rc.copy(Y.position),Rc.add(px[C]),Y.up.copy(mx[C]),Y.lookAt(Rc),Y.updateMatrixWorld(),se.makeTranslation(-Ur.x,-Ur.y,-Ur.z),$u.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix($u,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,C),i.clear();else{C===0&&(i.setRenderTarget(z.map),i.clear());let Y=z.getViewport(C);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=z.getFrustum(C),_(x,M,re,J,H,this.type)}z.isPointLightShadow!==!0&&this.type===ws&&E(z,M),z.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(R,v,N)};function E(S,x){let M=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:Ai,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,f,y,null)}function T(S,x,M,R){let v=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)v=N;else if(v=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=v.uuid,U=x.uuid,$=c[O];$===void 0&&($={},c[O]=$);let I=$[U];I===void 0&&(I=v.clone(),$[U]=I,x.addEventListener("dispose",w)),v=I}if(v.visible=x.visible,v.wireframe=x.wireframe,R===ws?v.side=x.shadowSide!==null?x.shadowSide:x.side:v.side=x.shadowSide!==null?x.shadowSide:m[x.side],v.alphaMap=x.alphaMap,v.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,v.map=x.map,v.clipShadows=x.clipShadows,v.clippingPlanes=x.clippingPlanes,v.clipIntersection=x.clipIntersection,v.displacementMap=x.displacementMap,v.displacementScale=x.displacementScale,v.displacementBias=x.displacementBias,v.wireframeLinewidth=x.wireframeLinewidth,v.linewidth=x.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=M}return v}function _(S,x,M,R,v,N){if(S.visible===!1)return;if(S.layers.test(v)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ws)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let $=e.update(S),I=S.material;if(Array.isArray(I)){let J=$.groups;for(let z=0,B=J.length;z<B;z++){let Z=J[z],ee=I[Z.materialIndex];if(ee&&ee.visible){let H=T(S,ee,R,N);S.onBeforeShadow(i,S,x,M,$,H,Z),i.renderBufferDirect(M,null,$,H,S,Z),S.onAfterShadow(i,S,x,M,$,H,Z)}}}else if(I.visible){let J=T(S,I,R,N);S.onBeforeShadow(i,S,x,M,$,J,null),i.renderBufferDirect(M,null,$,J,S,null),S.onAfterShadow(i,S,x,M,$,J,null)}}let U=S.children;for(let $=0,I=U.length;$<I;$++)_(U[$],x,M,R,v,N)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],v=S.target.uuid;v in R&&(R[v].dispose(),delete R[v])}}}function xx(i,e){function t(){let k=!1,ue=new Tt,xe=null,Se=new Tt(0,0,0,0);return{setMask:function(Ie){xe!==Ie&&!k&&(i.colorMask(Ie,Ie,Ie,Ie),xe=Ie)},setLocked:function(Ie){k=Ie},setClear:function(Ie,De,je,ye,at){at===!0&&(Ie*=ye,De*=ye,je*=ye),ue.set(Ie,De,je,ye),Se.equals(ue)===!1&&(i.clearColor(Ie,De,je,ye),Se.copy(ue))},reset:function(){k=!1,xe=null,Se.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,xe=null,Se=null,Ie=null;return{setReversed:function(De){if(ue!==De){let je=e.get("EXT_clip_control");De?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ue=De;let ye=Ie;Ie=null,this.setClear(ye)}},getReversed:function(){return ue},setTest:function(De){De?me(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(De){xe!==De&&!k&&(i.depthMask(De),xe=De)},setFunc:function(De){if(ue&&(De=Mu[De]),Se!==De){switch(De){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=De}},setLocked:function(De){k=De},setClear:function(De){Ie!==De&&(Ie=De,ue&&(De=1-De),i.clearDepth(De))},reset:function(){k=!1,xe=null,Se=null,Ie=null,ue=!1}}}function s(){let k=!1,ue=null,xe=null,Se=null,Ie=null,De=null,je=null,ye=null,at=null;return{setTest:function(Ye){k||(Ye?me(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Ye){ue!==Ye&&!k&&(i.stencilMask(Ye),ue=Ye)},setFunc:function(Ye,Ne,ot){(xe!==Ye||Se!==Ne||Ie!==ot)&&(i.stencilFunc(Ye,Ne,ot),xe=Ye,Se=Ne,Ie=ot)},setOp:function(Ye,Ne,ot){(De!==Ye||je!==Ne||ye!==ot)&&(i.stencilOp(Ye,Ne,ot),De=Ye,je=Ne,ye=ot)},setLocked:function(Ye){k=Ye},setClear:function(Ye){at!==Ye&&(i.clearStencil(Ye),at=Ye)},reset:function(){k=!1,ue=null,xe=null,Se=null,Ie=null,De=null,je=null,ye=null,at=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},m={},h={},f=new WeakMap,g=[],y=null,p=!1,u=null,E=null,T=null,_=null,w=null,S=null,x=null,M=new Oe(0,0,0),R=0,v=!1,N=null,O=null,U=null,$=null,I=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=B>=1):Z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=B>=2);let ee=null,H={},C=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Y=new Tt().fromArray(C),se=new Tt().fromArray(re);function K(k,ue,xe,Se){let Ie=new Uint8Array(4),De=i.createTexture();i.bindTexture(k,De),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<xe;je++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ue+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return De}let Ae={};Ae[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(ls),j(!1),oe(Jl),me(i.CULL_FACE),Q(Gi);function me(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function Te(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function Ve(k,ue){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ue&&h[i.READ_FRAMEBUFFER]===ue?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ue),h[i.DRAW_FRAMEBUFFER]=ue,h[i.READ_FRAMEBUFFER]=ue,!0):h[k]===ue?!1:(i.bindFramebuffer(k,ue),h[k]=ue,!0)}function V(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function F(k,ue){let xe=g,Se=!1;if(k){xe=f.get(ue),xe===void 0&&(xe=[],f.set(ue,xe));let Ie=k.textures;if(xe.length!==Ie.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let De=0,je=Ie.length;De<je;De++)xe[De]=i.COLOR_ATTACHMENT0+De;xe.length=Ie.length,Se=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(xe)}function ce(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let D={[zi]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};D[Xh]=i.MIN,D[Yh]=i.MAX;let P={[qh]:i.ZERO,[Zh]:i.ONE,[Jh]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(k,ue,xe,Se,Ie,De,je,ye,at,Ye){if(k===Gi){p===!0&&(Te(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),k!==zh){if(k!==u||Ye!==v){if((E!==zi||w!==zi)&&(i.blendEquation(i.FUNC_ADD),E=zi,w=zi),Ye)switch(k){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",k);break}else switch(k){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",k);break}T=null,_=null,S=null,x=null,M.set(0,0,0),R=0,u=k,v=Ye}return}Ie=Ie||ue,De=De||xe,je=je||Se,(ue!==E||Ie!==w)&&(i.blendEquationSeparate(D[ue],D[Ie]),E=ue,w=Ie),(xe!==T||Se!==_||De!==S||je!==x)&&(i.blendFuncSeparate(P[xe],P[Se],P[De],P[je]),T=xe,_=Se,S=De,x=je),(ye.equals(M)===!1||at!==R)&&(i.blendColor(ye.r,ye.g,ye.b,at),M.copy(ye),R=at),u=k,v=!1}function ae(k,ue){k.side===Nt?Te(i.CULL_FACE):me(i.CULL_FACE);let xe=k.side===rn;ue&&(xe=!xe),j(xe),k.blending===As&&k.transparent===!1?Q(Gi):Q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Se=k.stencilWrite;o.setTest(Se),Se&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function oe(k){k!==Hh?(me(i.CULL_FACE),k!==O&&(k===Jl?i.cullFace(i.BACK):k===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),O=k}function de(k){k!==U&&(z&&i.lineWidth(k),U=k)}function ve(k,ue,xe){k?(me(i.POLYGON_OFFSET_FILL),($!==ue||I!==xe)&&($=ue,I=xe,a.getReversed()&&(ue=-ue,xe=-xe),i.polygonOffset(ue,xe))):Te(i.POLYGON_OFFSET_FILL)}function Le(k){k?me(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Ge(k){k===void 0&&(k=i.TEXTURE0+J-1),ee!==k&&(i.activeTexture(k),ee=k)}function X(k,ue,xe){xe===void 0&&(ee===null?xe=i.TEXTURE0+J-1:xe=ee);let Se=H[xe];Se===void 0&&(Se={type:void 0,texture:void 0},H[xe]=Se),(Se.type!==k||Se.texture!==ue)&&(ee!==xe&&(i.activeTexture(xe),ee=xe),i.bindTexture(k,ue||Ae[k]),Se.type=k,Se.texture=ue)}function vt(){let k=H[ee];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Me(){try{i.texSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function L(){try{i.texStorage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function b(){try{i.texStorage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function te(){try{i.texImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function ge(){try{i.texImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function pe(k){return m[k]!==void 0?m[k]:i.getParameter(k)}function Ee(k,ue){m[k]!==ue&&(i.pixelStorei(k,ue),m[k]=ue)}function we(k){Y.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function he(k){se.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),se.copy(k))}function fe(k,ue){let xe=c.get(ue);xe===void 0&&(xe=new WeakMap,c.set(ue,xe));let Se=xe.get(k);Se===void 0&&(Se=i.getUniformBlockIndex(ue,k.name),i.uniformBlockBinding(ue,Se,Se),xe.set(k,Se))}function Re(k,ue,xe){let Ie=c.get(ue).get(k);l[Ie]!==xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,xe),l[Ie]=xe)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},ee=null,H={},h={},l={},f=new WeakMap,g=[],y=null,p=!1,u=null,E=null,T=null,_=null,w=null,S=null,x=null,M=new Oe(0,0,0),R=0,v=!1,N=null,O=null,U=null,$=null,I=null,Y.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Te,bindFramebuffer:Ve,getBoundFramebuffer:V,drawBuffers:F,useProgram:ce,setBlending:Q,setMaterial:ae,setFlipSided:j,setCullFace:oe,setLineWidth:de,setPolygonOffset:ve,setScissorTest:Le,activeTexture:Ge,bindTexture:X,unbindTexture:vt,compressedTexImage2D:tt,compressedTexImage3D:ht,texImage2D:te,texImage3D:ge,pixelStorei:Ee,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:Re,texStorage2D:L,texStorage3D:b,texSubImage2D:Me,texSubImage3D:Mt,compressedTexSubImage2D:ze,compressedTexSubImage3D:$e,scissor:we,viewport:he,reset:Be}}function yx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,d=new WeakMap,m=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(L,b){return p?new OffscreenCanvas(L,b):hs("canvas")}function E(L,b,te){let ge=1,pe=$e(L);if((pe.width>te||pe.height>te)&&(ge=te/Math.max(pe.width,pe.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ee=Math.floor(ge*pe.width),we=Math.floor(ge*pe.height);h===void 0&&(h=u(Ee,we));let he=b?u(Ee,we):h;return he.width=Ee,he.height=we,he.getContext("2d").drawImage(L,0,0,Ee,we),Ke("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ee+"x"+we+")."),he}else return"data"in L&&Ke("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function T(L){return L.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,b,te,ge,pe,Ee=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let we;ge&&(we=e.get("EXT_texture_norm16"),we||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=b;if(b===i.RED&&(te===i.FLOAT&&(he=i.R32F),te===i.HALF_FLOAT&&(he=i.R16F),te===i.UNSIGNED_BYTE&&(he=i.R8),te===i.UNSIGNED_SHORT&&we&&(he=we.R16_EXT),te===i.SHORT&&we&&(he=we.R16_SNORM_EXT)),b===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.R8UI),te===i.UNSIGNED_SHORT&&(he=i.R16UI),te===i.UNSIGNED_INT&&(he=i.R32UI),te===i.BYTE&&(he=i.R8I),te===i.SHORT&&(he=i.R16I),te===i.INT&&(he=i.R32I)),b===i.RG&&(te===i.FLOAT&&(he=i.RG32F),te===i.HALF_FLOAT&&(he=i.RG16F),te===i.UNSIGNED_BYTE&&(he=i.RG8),te===i.UNSIGNED_SHORT&&we&&(he=we.RG16_EXT),te===i.SHORT&&we&&(he=we.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RG8UI),te===i.UNSIGNED_SHORT&&(he=i.RG16UI),te===i.UNSIGNED_INT&&(he=i.RG32UI),te===i.BYTE&&(he=i.RG8I),te===i.SHORT&&(he=i.RG16I),te===i.INT&&(he=i.RG32I)),b===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGB8UI),te===i.UNSIGNED_SHORT&&(he=i.RGB16UI),te===i.UNSIGNED_INT&&(he=i.RGB32UI),te===i.BYTE&&(he=i.RGB8I),te===i.SHORT&&(he=i.RGB16I),te===i.INT&&(he=i.RGB32I)),b===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),te===i.UNSIGNED_INT&&(he=i.RGBA32UI),te===i.BYTE&&(he=i.RGBA8I),te===i.SHORT&&(he=i.RGBA16I),te===i.INT&&(he=i.RGBA32I)),b===i.RGB&&(te===i.UNSIGNED_SHORT&&we&&(he=we.RGB16_EXT),te===i.SHORT&&we&&(he=we.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),b===i.RGBA){let fe=Ee?Js:pt.getTransfer(pe);te===i.FLOAT&&(he=i.RGBA32F),te===i.HALF_FLOAT&&(he=i.RGBA16F),te===i.UNSIGNED_BYTE&&(he=fe===_t?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&we&&(he=we.RGBA16_EXT),te===i.SHORT&&we&&(he=we.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function x(L,b){let te;return L?b===null||b===An||b===Wi?te=i.DEPTH24_STENCIL8:b===yn?te=i.DEPTH32F_STENCIL8:b===Rs&&(te=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===An||b===Wi?te=i.DEPTH_COMPONENT24:b===yn?te=i.DEPTH_COMPONENT32F:b===Rs&&(te=i.DEPTH_COMPONENT16),te}function M(L,b){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==It&&L.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function R(L){let b=new WeakRef(L);n.get(L).__ref=b,g.add(b),y.register(L,b,b)}function v(L){let b=n.get(L).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function N(L){U(L.target)}function O(L){$(L.target)}function U(L){L.removeEventListener("dispose",N),v(L),J(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&m.delete(L)}function $(L){L.removeEventListener("dispose",O),v(L),B(L)}function I(){for(let L of g){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?$(b):U(b))}g.clear(),m.clear()}function J(L){let b=n.get(L);if(b.__webglInit===void 0)return;let te=L.source,ge=f.get(te);if(ge){let pe=ge[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&z(L),Object.keys(ge).length===0&&f.delete(te)}n.remove(L)}function z(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let te=L.source,ge=f.get(te);delete ge[b.__cacheKey],a.memory.textures--}function B(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let te=L.depthTexture;if(te&&te.renderTarget===L&&U(te),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let Ee=0;Ee<b.__webglFramebuffer[pe].length;Ee++)i.deleteFramebuffer(b.__webglFramebuffer[pe][Ee]);else i.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[pe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ge=L.textures;for(let pe=0,Ee=ge.length;pe<Ee;pe++){let we=n.get(ge[pe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(ge[pe])}n.remove(L)}let Z=0;function ee(){Z=0}function H(){return Z}function C(L){Z=L}function re(){let L=Z;return L>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,L}function Y(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function se(L,b){let te=n.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){let ge=L.image;if(ge===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(te,L,b);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+b)}function K(L,b){let te=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){Q(te,L,b);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+b)}function Ae(L,b){let te=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){Q(te,L,b);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+b)}function me(L,b){let te=n.get(L);if(L.version>0&&te.__version!==L.version){ae(te,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+b)}let Te={[Hi]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},Ve={[It]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[lu]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},V={[du]:i.NEVER,[yc]:i.ALWAYS,[fu]:i.LESS,[gc]:i.LEQUAL,[pu]:i.EQUAL,[xc]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function F(L,b){let te=b.magFilter,ge=b.minFilter;if(b.type===yn&&b.format!==On&&b.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((te!==It||ge!==It&&ge!==ho)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=It,ge=ge!==It&&ge!==sn&&b.mipmaps.length>0?ho:It),i.texParameteri(L,i.TEXTURE_WRAP_S,Te[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Te[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Te[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ve[te]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ve[ge]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,V[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===It||b.minFilter!==lc&&b.minFilter!==Vi||b.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(L,b){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",N),R(b));let ge=b.source,pe=f.get(ge);pe===void 0&&(pe={},f.set(ge,pe));let Ee=Y(b);if(Ee!==L.__cacheKey){pe[Ee]===void 0&&(pe[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),pe[Ee].usedTimes++;let we=pe[L.__cacheKey];we!==void 0&&(pe[L.__cacheKey].usedTimes--,we.usedTimes===0&&z(b)),L.__cacheKey=Ee,L.__webglTexture=pe[Ee].texture}return te}function D(L,b,te){return Math.floor(Math.floor(L/te)/b)}function P(L,b,te,ge){let Ee=L.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,te,ge,b.data);else{Ee.sort((Be,k)=>Be.start-k.start);let we=0;for(let Be=1;Be<Ee.length;Be++){let k=Ee[we],ue=Ee[Be],xe=k.start+k.count,Se=D(ue.start,b.width,4),Ie=D(k.start,b.width,4);ue.start<=xe+1&&Se===Ie&&D(ue.start+ue.count-1,b.width,4)===Se?k.count=Math.max(k.count,ue.start+ue.count-k.start):(++we,Ee[we]=ue)}Ee.length=we+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Be=0,k=Ee.length;Be<k;Be++){let ue=Ee[Be],xe=Math.floor(ue.start/4),Se=Math.ceil(ue.count/4),Ie=xe%b.width,De=Math.floor(xe/b.width),je=Se,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Ie,De,je,ye,te,ge,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Q(L,b,te){let ge=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=i.TEXTURE_3D);let pe=ce(L,b),Ee=b.source;t.bindTexture(ge,L.__webglTexture,i.TEXTURE0+te);let we=n.get(Ee);if(Ee.version!==we.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ye=pt.getPrimaries(pt.workingColorSpace),at=b.colorSpace===ai?null:pt.getPrimaries(b.colorSpace),Ye=b.colorSpace===ai||ye===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=E(b.image,!1,s.maxTextureSize);fe=ze(b,fe);let Re=r.convert(b.format,b.colorSpace),Be=r.convert(b.type),k=S(b.internalFormat,Re,Be,b.normalized,b.colorSpace,b.isVideoTexture);F(ge,b);let ue,xe=b.mipmaps,Se=b.isVideoTexture!==!0,Ie=we.__version===void 0||pe===!0,De=Ee.dataReady,je=M(b,fe);if(b.isDepthTexture)k=x(b.format===Xn,b.type),Ie&&(Se?t.texStorage2D(i.TEXTURE_2D,1,k,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,k,fe.width,fe.height,0,Re,Be,null));else if(b.isDataTexture)if(xe.length>0){Se&&Ie&&t.texStorage2D(i.TEXTURE_2D,je,k,xe[0].width,xe[0].height);for(let ye=0,at=xe.length;ye<at;ye++)ue=xe[ye],Se?De&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ue.width,ue.height,Re,Be,ue.data):t.texImage2D(i.TEXTURE_2D,ye,k,ue.width,ue.height,0,Re,Be,ue.data);b.generateMipmaps=!1}else Se?(Ie&&t.texStorage2D(i.TEXTURE_2D,je,k,fe.width,fe.height),De&&P(b,fe,Re,Be)):t.texImage2D(i.TEXTURE_2D,0,k,fe.width,fe.height,0,Re,Be,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,k,xe[0].width,xe[0].height,fe.depth);for(let ye=0,at=xe.length;ye<at;ye++)if(ue=xe[ye],b.format!==Cn)if(Re!==null)if(Se){if(De)if(b.layerUpdates.size>0){let Ye=wc(ue.width,ue.height,b.format,b.type);for(let Ne of b.layerUpdates){let ot=ue.data.subarray(Ne*Ye/ue.data.BYTES_PER_ELEMENT,(Ne+1)*Ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ne,ue.width,ue.height,1,Re,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ue.width,ue.height,fe.depth,Re,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,k,ue.width,ue.height,fe.depth,0,ue.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ue.width,ue.height,fe.depth,Re,Be,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,k,ue.width,ue.height,fe.depth,0,Re,Be,ue.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Se&&Ie&&t.texStorage2D(i.TEXTURE_2D,je,k,xe[0].width,xe[0].height);for(let ye=0,at=xe.length;ye<at;ye++)ue=xe[ye],b.format!==Cn?Re!==null?Se?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ue.width,ue.height,Re,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,k,ue.width,ue.height,0,ue.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?De&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ue.width,ue.height,Re,Be,ue.data):t.texImage2D(i.TEXTURE_2D,ye,k,ue.width,ue.height,0,Re,Be,ue.data)}else if(b.isDataArrayTexture)if(Se){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,k,fe.width,fe.height,fe.depth),De)if(b.layerUpdates.size>0){let ye=wc(fe.width,fe.height,b.format,b.type);for(let at of b.layerUpdates){let Ye=fe.data.subarray(at*ye/fe.data.BYTES_PER_ELEMENT,(at+1)*ye/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,fe.width,fe.height,1,Re,Be,Ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,Be,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,fe.width,fe.height,fe.depth,0,Re,Be,fe.data);else if(b.isData3DTexture)Se?(Ie&&t.texStorage3D(i.TEXTURE_3D,je,k,fe.width,fe.height,fe.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,Be,fe.data)):t.texImage3D(i.TEXTURE_3D,0,k,fe.width,fe.height,fe.depth,0,Re,Be,fe.data);else if(b.isFramebufferTexture){if(Ie)if(Se)t.texStorage2D(i.TEXTURE_2D,je,k,fe.width,fe.height);else{let ye=fe.width,at=fe.height;for(let Ye=0;Ye<je;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,k,ye,at,0,Re,Be,null),ye>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==ye){ye.appendChild(fe),m.add(b),ye.onpaint=ot=>{let Ot=ot.changedElements;for(let _n of m)Ot.includes(_n.image)&&(_n.needsUpdate=!0)},ye.requestPaint();return}let at;try{at=ye.getElementImageDefaultSize(fe)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ye.requestPaint();return}let Ye=Math.ceil(at.width),Ne=Math.ceil(at.height);if(Ye===0||Ne===0)return;(Ie||L.__width!==Ye||L.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ye,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ye,L.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:Ye,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Se&&Ie){let ye=$e(xe[0]);t.texStorage2D(i.TEXTURE_2D,je,k,ye.width,ye.height)}for(let ye=0,at=xe.length;ye<at;ye++)ue=xe[ye],Se?De&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Re,Be,ue):t.texImage2D(i.TEXTURE_2D,ye,k,Re,Be,ue);b.generateMipmaps=!1}else if(Se){if(Ie){let ye=$e(fe);t.texStorage2D(i.TEXTURE_2D,je,k,ye.width,ye.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Be,fe)}else t.texImage2D(i.TEXTURE_2D,0,k,Re,Be,fe);T(b)&&b.mipmapsAutoUpdate===!0&&_(ge),we.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ae(L,b,te){if(b.image.length!==6)return;let ge=ce(L,b),pe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+te);let Ee=n.get(pe);if(pe.version!==Ee.__version||ge===!0){t.activeTexture(i.TEXTURE0+te);let we=pt.getPrimaries(pt.workingColorSpace),he=b.colorSpace===ai?null:pt.getPrimaries(b.colorSpace),fe=b.colorSpace===ai||we===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,k=[];for(let Ne=0;Ne<6;Ne++)!Re&&!Be?k[Ne]=E(b.image[Ne],!0,s.maxCubemapSize):k[Ne]=Be?b.image[Ne].image:b.image[Ne],k[Ne]=ze(b,k[Ne]);let ue=k[0],xe=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Ie=S(b.internalFormat,xe,Se,b.normalized,b.colorSpace),De=b.isVideoTexture!==!0,je=Ee.__version===void 0||ge===!0,ye=pe.dataReady,at=M(b,ue);F(i.TEXTURE_CUBE_MAP,b);let Ye;if(b.isDepthTexture){if(Ie=x(b.format===Xn,b.type),je)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,ue.width,ue.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,ue.width,ue.height,0,xe,Se,null)}else if(Re){De&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ie,ue.width,ue.height);for(let Ne=0;Ne<6;Ne++){Ye=k[Ne].mipmaps;for(let ot=0;ot<Ye.length;ot++){let Ot=Ye[ot];b.format!==Cn?xe!==null?De?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot,0,0,Ot.width,Ot.height,xe,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot,Ie,Ot.width,Ot.height,0,Ot.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot,0,0,Ot.width,Ot.height,xe,Se,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot,Ie,Ot.width,Ot.height,0,xe,Se,Ot.data)}}}else{if(Ye=b.mipmaps,De&&je){Ye.length>0&&at++;let Ne=$e(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ie,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Be){De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,k[Ne].width,k[Ne].height,xe,Se,k[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,k[Ne].width,k[Ne].height,0,xe,Se,k[Ne].data);for(let ot=0;ot<Ye.length;ot++){let _n=Ye[ot].image[Ne].image;De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot+1,0,0,_n.width,_n.height,xe,Se,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot+1,Ie,_n.width,_n.height,0,xe,Se,_n.data)}}else{De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,xe,Se,k[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,xe,Se,k[Ne]);for(let ot=0;ot<Ye.length;ot++){let Ot=Ye[ot];De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot+1,0,0,xe,Se,Ot.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ot+1,Ie,xe,Se,Ot.image[Ne])}}}T(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ee.__version=pe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function j(L,b,te,ge,pe,Ee){let we=r.convert(te.format,te.colorSpace),he=r.convert(te.type),fe=S(te.internalFormat,we,he,te.normalized,te.colorSpace),Re=n.get(b),Be=n.get(te);if(Be.__renderTarget=b,!Re.__hasExternalTextures){let k=Math.max(1,b.width>>Ee),ue=Math.max(1,b.height>>Ee);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ee,fe,k,ue,b.depth,0,we,he,null):t.texImage2D(pe,Ee,fe,k,ue,0,we,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,pe,Be.__webglTexture,0,ht(b)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,pe,Be.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,b,te){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let ge=b.depthTexture,pe=ge&&ge.isDepthTexture?ge.type:null,Ee=x(b.stencilBuffer,pe),we=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(b),Ee,b.width,b.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(b),Ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,L)}else{let ge=b.textures;for(let pe=0;pe<ge.length;pe++){let Ee=ge[pe],we=r.convert(Ee.format,Ee.colorSpace),he=r.convert(Ee.type),fe=S(Ee.internalFormat,we,he,Ee.normalized,Ee.colorSpace);Me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(b),fe,b.width,b.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(b),fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(L,b,te){let ge=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(b.depthTexture);pe.__renderTarget=b;let Ee=ge?b.depthTexture.image[0]:b.depthTexture.image;(!pe.__webglTexture||Ee.width!==b.width||Ee.height!==b.height)&&(Ee.width=b.width,Ee.height=b.height,b.depthTexture.needsUpdate=!0),ge?me(b.depthTexture,0):se(b.depthTexture,0);let we=pe.__webglTexture,he=ht(b),fe=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Re=b.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===On)Me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,fe,we,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Re,fe,we,0);else if(b.depthTexture.format===Xn)Me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,fe,we,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Re,fe,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(L){let b=n.get(L),te=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){let pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",pe)};ge.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=ge}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(te)for(let ge=0;ge<6;ge++)de(b.__webglFramebuffer[ge],L,ge);else L.texture.mipmaps.length>0?de(b.__webglFramebuffer[0],L,0):de(b.__webglFramebuffer,L,0);else if(te){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=i.createRenderbuffer(),oe(b.__webglDepthbuffer[ge],L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ee)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),oe(b.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(L,b,te){let ge=n.get(L);b!==void 0&&j(ge.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&ve(L)}function Ge(L){let b=L.texture,te=n.get(L),ge=n.get(b);L.addEventListener("dispose",O),R(L);let pe=L.textures,Ee=L.isWebGLCubeRenderTarget===!0,we=pe.length>1;if(we||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=b.version,a.memory.textures++),Ee){te.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps.length>0){te.__webglFramebuffer[he]=[];for(let fe=0;fe<b.mipmaps.length;fe++)te.__webglFramebuffer[he][fe]=i.createFramebuffer()}else te.__webglFramebuffer[he]=i.createFramebuffer()}else{if(b.mipmaps.length>0){te.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)te.__webglFramebuffer[he]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(we)for(let he=0,fe=pe.length;he<fe;he++){let Re=n.get(pe[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let fe=pe[he];te.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[he]);let Re=r.convert(fe.format,fe.colorSpace),Be=r.convert(fe.type),k=S(fe.internalFormat,Re,Be,fe.normalized,fe.colorSpace,L.isXRRenderTarget===!0),ue=ht(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,k,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,te.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(te.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),F(i.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)j(te.__webglFramebuffer[he][fe],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else j(te.__webglFramebuffer[he],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);T(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(we){for(let he=0,fe=pe.length;he<fe;he++){let Re=pe[he],Be=n.get(Re),k=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Be.__webglTexture),F(k,Re),j(te.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+he,k,0),T(Re)&&_(k)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ge.__webglTexture),F(he,b),b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)j(te.__webglFramebuffer[fe],L,b,i.COLOR_ATTACHMENT0,he,fe);else j(te.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,he,0);T(b)?_(he):b.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ve(L)}function X(L){let b=L.textures;for(let te=0,ge=b.length;te<ge;te++){let pe=b[te];if(T(pe)&&pe.mipmapsAutoUpdate===!0){let Ee=w(L),we=n.get(pe).__webglTexture;t.bindTexture(Ee,we),_(Ee),t.unbindTexture()}}}let vt=[];function tt(L){if(L.samples>0){if(Me(L)===!1){let b=L.textures,te=L.width,ge=L.height,pe=i.COLOR_BUFFER_BIT,Ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(L),he=b.length>1;if(he)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let Be=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,te,ge,0,0,te,ge,pe,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&vt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let Be=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ht(L){return Math.min(s.maxSamples,L.samples)}function Me(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Mt(L){let b=a.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function ze(L,b){let te=L.colorSpace,ge=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==Zs&&te!==ai&&(pt.getTransfer(te)===_t?(ge!==Cn||pe!==on)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",te)),b}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=ee,this.getTextureUnits=H,this.setTextureUnits=C,this.setTexture2D=se,this.setTexture2DArray=K,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=Le,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Me,this.dispose=I}function _x(i,e){function t(n,s=ai){let r,a=pt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===Cn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===go)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Pr||n===Ir||n===Lr||n===Dr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===_o||n===vo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===So||n===bo||n===To||n===wo||n===Nr||n===Ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===So)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Fo||n===Uo||n===Oo||n===Bo||n===Ho||n===ko||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Vo||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===Yo||n===Fr||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:vx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new Uc,u={},E=t.getContextAttributes(),T=null,_=null,w=[],S=[],x=new _e,M=null,R=null,v=new Kt;v.viewport=new Tt;let N=new Kt;N.viewport=new Tt;let O=[v,N],U=new co,$=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=w[Y];return se===void 0&&(se=new fs,w[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=w[Y];return se===void 0&&(se=new fs,w[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=w[Y];return se===void 0&&(se=new fs,w[Y]=se),se.getHandSpace()};function J(Y){let se=S.indexOf(Y.inputSource);if(se===-1)return;let K=w[se];K!==void 0&&(K.update(Y.inputSource,Y.frame,c||a),K.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<w.length;Y++){let se=S[Y];se!==null&&(S[Y]=null,w[Y].disconnect(se))}$=null,I=null,p.reset();for(let Y in u)delete u[Y];if(e.setRenderTarget(T),f=null,h=null,m=null,s=null,_=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Ae=null,me=null;E.depth&&(me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=E.stencil?Xn:On,Ae=E.stencil?Wi:An);let Te={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new dn(h.textureWidth,h.textureHeight,{format:Cn,type:on,depthTexture:new si(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let K={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new dn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(Y){for(let se=0;se<Y.removed.length;se++){let K=Y.removed[se],Ae=S.indexOf(K);Ae>=0&&(S[Ae]=null,w[Ae].disconnect(K))}for(let se=0;se<Y.added.length;se++){let K=Y.added[se],Ae=S.indexOf(K);if(Ae===-1){for(let Te=0;Te<w.length;Te++)if(Te>=S.length){S.push(K),Ae=Te;break}else if(S[Te]===null){S[Te]=K,Ae=Te;break}if(Ae===-1)break}let me=w[Ae];me&&me.connect(K)}}function Z(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,K=Y.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(K=p.depthFar)),U.near=N.near=v.near=se,U.far=N.far=v.far=K,($!==U.near||I!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),$=U.near,I=U.far),U.layers.mask=Y.layers.mask|6,v.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ae=Y.parent,me=U.cameras;Z(U,Ae);for(let Te=0;Te<me.length;Te++)Z(me[Te],Ae);U.projectionMatrix.copy(v.projectionMatrix),U.projectionMatrixInverse.copy(v.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,U,Ae)};function ee(Y,se,K){K===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(K.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ua*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Y){return u[Y]};let H=null;function C(Y,se){if(d=se.getViewerPose(c||a),g=se,d!==null){let K=d.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ae=!1;K.length!==U.cameras.length&&(U.cameras.length=0,Ae=!0);for(let V=0;V<K.length;V++){let F=K[V],ce=null;if(f!==null)ce=f.getViewport(F);else{let P=m.getViewSubImage(h,F);ce=P.viewport,V===0&&(e.setRenderTargetTextures(_,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(_))}let D=O[V];D===void 0&&(D=new Kt,D.layers.enable(V),D.viewport=new Tt,O[V]=D),D.matrix.fromArray(F.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(F.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(ce.x,ce.y,ce.width,ce.height),V===0&&(U.matrix.copy(D.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ae===!0&&U.cameras.push(D)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let V=m.getDepthInformation(K[0]);V&&V.isValid&&V.texture&&p.init(V,s.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let V=0;V<K.length;V++){let F=K[V].camera;if(F){let ce=u[F];ce||(ce=new ar,u[F]=ce);let D=m.getCameraImage(F);ce.sourceTexture=D}}}}for(let K=0;K<w.length;K++){let Ae=S[K],me=w[K];Ae!==null&&me!==void 0&&me.update(Ae,se,c||a)}H&&H(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let re=new Ku;re.setAnimationLoop(C),this.setAnimationLoop=function(Y){H=Y},this.dispose=function(){}}},Ex=new St,od=new nt;od.set(-1,0,0,0,1,0,0,0,1);function Sx(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Sc(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,E,T,_){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),m(p,u)):u.isMeshPhongMaterial?(r(p,u),d(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),h(p,u),u.isMeshPhysicalMaterial&&f(p,u,_)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),y(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,E,T):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===rn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===rn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let E=e.get(u),T=E.envMap,_=E.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(od),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,E,T){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*E,p.scale.value=T*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function d(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function m(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function h(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function f(p,u,E){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===rn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function y(p,u){let E=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,e,t,n){let s={},r={};function a(E,T){let _=T.program;n.uniformBlockBinding(E,_,s[E.id])}function o(E,T){let _=s[E.id];_===void 0&&(g(E),_=l(E),s[E.id]=_,E.addEventListener("dispose",p));let w=T.program;n.updateUBOMapping(E,w);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let T=i.createBuffer(),_=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(E){let T=s[E.id],_=E.uniforms,w=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let R=0,v=M.length;R<v;R++)d(M[R],S,R,w);else d(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,T,_,w){if(h(E,T,_,w)===!0){let S=E.__offset,x=E.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let v=x[R],N=y(v,!0);m(v,E.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,E.__data)}}function m(E,T,_){typeof E=="number"||typeof E=="boolean"?T[_]=E:E.isMatrix3?(T[_]=E.elements[0],T[_+1]=E.elements[1],T[_+2]=E.elements[2],T[_+3]=0,T[_+4]=E.elements[3],T[_+5]=E.elements[4],T[_+6]=E.elements[5],T[_+7]=0,T[_+8]=E.elements[6],T[_+9]=E.elements[7],T[_+10]=E.elements[8],T[_+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-_),_):E.toArray(T,_)}function h(E,T,_,w){let S=E.value,x=T+"_"+_;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],R=!1;for(let v=0;v<S.length;v++)f(S[v],M,v)===!0&&(R=!0);return R}return f(S,w,x)}function f(E,T,_){if(T[_]===void 0)return typeof E=="number"||typeof E=="boolean"?T[_]=E:ArrayBuffer.isView(E)?T[_]=E.slice():T[_]=E.clone(),!0;{let w=T[_];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return T[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(w.equals(E)===!1)return w.copy(E),!0}}return!1}function g(E){let T=E.uniforms,_=0,w=16;for(let x=0,M=T.length;x<M;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let v=0,N=R.length;v<N;v++){let O=R[v],U=Array.isArray(O.value)?O.value:[O.value],$=Array.isArray(T[x])||Array.isArray(O.value),I=_;for(let z=0,B=U.length;z<B;z++){let Z=U[z],ee=y(Z,$),H=_%w,C=H%ee.boundary,re=H+C;_+=C,re!==0&&w-re<ee.storage&&(_+=w-re),z===0&&(I=_),_+=ee.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((_-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}let S=_%w;return S>0&&(_+=w-S),E.__size=_,E.__cache={},this}function y(E,T){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(E){let T=E.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:u}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function wx(){return Yn===null&&(Yn=new ka(Tx,16,16,Ai,Rn),Yn.name="DFG_LUT",Yn.minFilter=sn,Yn.magFilter=sn,Yn.wrapS=un,Yn.wrapT=un,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var el=class{constructor(e={}){let{canvas:t=yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([xo,go,mo]),u=new Set([on,An,Rs,Wi,fo,po]),E=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,N=!1,O=null,U=null,$=null,I=null;this._outputColorSpace=Xt;let J=0,z=0,B=null,Z=-1,ee=null,H=new Tt,C=new Tt,re=null,Y=new Oe(0),se=0,K=t.width,Ae=t.height,me=1,Te=null,Ve=null,V=new Tt(0,0,K,Ae),F=new Tt(0,0,K,Ae),ce=!1,D=new xi,P=new Ga,Q=!1,ae=!1,j=new St,oe=new W,de=new Tt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ge(){return B===null?me:1}let X=n;function vt(A,q){return t.getContext(A,q)}let tt,ht,Me,Mt,ze,$e,L,b,te,ge,pe,Ee,we,he,fe,Re,Be,k,ue,xe,Se,Ie,De;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),X===null){let q="webgl2";if(X=vt(q,A),X===null)throw vt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Qe("WebGLRenderer: "+A.message),A}function je(){tt=new O0(X),tt.init(),Se=new _x(X,tt),ht=new w0(X,tt,e,Se),Me=new xx(X,tt),ht.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),U=X.createFramebuffer(),$=X.createFramebuffer(),I=X.createFramebuffer(),Mt=new k0(X),ze=new ix,$e=new yx(X,tt,Me,ze,ht,Se,Mt),L=new U0(v),b=new Hf(X),Ie=new b0(X,b),te=new B0(X,b,Mt,Ie),ge=new z0(X,te,b,Ie,Mt),k=new G0(X,ht,$e),fe=new A0(ze),pe=new nx(v,L,tt,ht,Ie,fe),Ee=new Sx(v,ze),we=new rx,he=new ux(tt),Be=new S0(v,L,Me,ge,g,l),Re=new gx(v,ge,ht),De=new bx(X,Mt,ht,Me),ue=new T0(X,tt,Mt),xe=new H0(X,tt,Mt),Mt.programs=pe.programs,v.capabilities=ht,v.extensions=tt,v.properties=ze,v.renderLists=we,v.shadowMap=Re,v.state=Me,v.info=Mt}y!==on&&(R=new W0(y,t.width,t.height,o,s,r));let ye=new Oc(v,X);this.xr=ye,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A===void 0||A===me||(me=A,this.setSize(K,Ae,!1))},this.getSize=function(A){return A.set(K,Ae)},this.setSize=function(A,q,le=!0){if(ye.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,Ae=q,t.width=Math.floor(A*me),t.height=Math.floor(q*me),le===!0&&(t.style.width=A+"px",t.style.height=q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(K*me,Ae*me).floor()},this.setDrawingBufferSize=function(A,q,le){K=A,Ae=q,me=le,t.width=Math.floor(A*le),t.height=Math.floor(q*le),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(y===on){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(V)},this.setViewport=function(A,q,le,ne){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,q,le,ne),Me.viewport(H.copy(V).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(F)},this.setScissor=function(A,q,le,ne){A.isVector4?F.set(A.x,A.y,A.z,A.w):F.set(A,q,le,ne),Me.scissor(C.copy(F).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){Me.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){Ve=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,le=!0){let ne=0;if(A){let ie=!1;if(B!==null){let Ce=B.texture.format;ie=p.has(Ce)}if(ie){let Ce=B.texture.type,He=u.has(Ce),Pe=Be.getClearColor(),Ue=Be.getClearAlpha(),Je=Pe.r,et=Pe.g,ft=Pe.b;He?(E[0]=Je,E[1]=et,E[2]=ft,E[3]=Ue,X.clearBufferuiv(X.COLOR,0,E)):(T[0]=Je,T[1]=et,T[2]=ft,T[3]=Ue,X.clearBufferiv(X.COLOR,0,T))}else ne|=X.COLOR_BUFFER_BIT}q&&(ne|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&X.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),R!==null&&R.dispose(),Be.dispose(),we.dispose(),he.dispose(),$e.dispose(),ze.dispose(),L.dispose(),ge.dispose(),te.dispose(),Ie.dispose(),De.dispose(),pe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Gc),ye.removeEventListener("sessionend",zc),Ci.stop()};function at(A){A.preventDefault(),vc("WebGLRenderer: Context Lost."),N=!0}function Ye(){vc("WebGLRenderer: Context Restored."),N=!1;let A=Mt.autoReset,q=Re.enabled,le=Re.autoUpdate,ne=Re.needsUpdate,ie=Re.type;je(),Mt.autoReset=A,Re.enabled=q,Re.autoUpdate=le,Re.needsUpdate=ne,Re.type=ie}function Ne(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){let q=A.target;q.removeEventListener("dispose",ot),Ot(q)}function Ot(A){_n(A),ze.remove(A)}function _n(A){let q=ze.get(A).programs;q!==void 0&&(q.forEach(function(le){pe.releaseProgram(le)}),(A.isShaderMaterial||A.isNodeMaterial)&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,le,ne,ie,Ce){q===null&&(q=ve);let He=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Pe=xd(A,q,le,ne,ie);Me.setMaterial(ne,He);let Ue=le.index,Je=1;if(ne.wireframe===!0){if(Ue=te.getWireframeAttribute(le),Ue===void 0)return;Je=2}let et=le.drawRange,ft=le.attributes.position,We=et.start*Je,dt=(et.start+et.count)*Je;Ce!==null&&(We=Math.max(We,Ce.start*Je),dt=Math.min(dt,(Ce.start+Ce.count)*Je)),Ue!==null?(We=Math.max(We,0),dt=Math.min(dt,Ue.count)):ft!=null&&(We=Math.max(We,0),dt=Math.min(dt,ft.count));let Dt=dt-We;if(Dt<0||Dt===1/0)return;Ie.setup(ie,ne,Pe,le,Ue);let bt,Et=ue;if(Ue!==null&&(bt=b.get(Ue),Et=xe,Et.setIndex(bt)),ie.isMesh)ne.wireframe===!0?(Me.setLineWidth(ne.wireframeLinewidth*Ge()),Et.setMode(X.LINES)):Et.setMode(X.TRIANGLES);else if(ie.isLine){let Yt=ne.linewidth;Yt===void 0&&(Yt=1),Me.setLineWidth(Yt*Ge()),ie.isLineSegments?Et.setMode(X.LINES):ie.isLineLoop?Et.setMode(X.LINE_LOOP):Et.setMode(X.LINE_STRIP)}else ie.isPoints?Et.setMode(X.POINTS):ie.isSprite&&Et.setMode(X.TRIANGLES);if(ie.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Yt=ie._multiDrawStarts,ke=ie._multiDrawCounts,nn=ie._multiDrawCount,xt=Ue?b.get(Ue).bytesPerElement:1,Pi=ze.get(ne).currentProgram.getUniforms();for(let qt=0;qt<nn;qt++)Pi.setValue(X,"_gl_DrawID",qt),Et.render(Yt[qt]/xt,ke[qt])}else if(ie.isInstancedMesh)Et.renderInstances(We,Dt,ie.count);else if(le.isInstancedBufferGeometry){let Yt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ke=Math.min(le.instanceCount,Yt);Et.renderInstances(We,Dt,ke)}else Et.render(We,Dt)};function kc(A,q,le,ne){O!==null&&A.isNodeMaterial&&O.setObject(ne,A),Q===!0&&fe.setState(A,le,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Us(A,q,ne),A.side=Ti,A.needsUpdate=!0,Us(A,q,ne),A.side=Nt):Us(A,q,ne)}this.compile=function(A,q,le=null){le===null&&(le=A),O!==null&&O.renderStart(A,q,le),S=he.get(le),S.init(q),M.push(S),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(q.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),A!==le&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(q.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),ae=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,ae),Q===!0&&fe.setGlobalState(this.clippingPlanes,q),O!==null&&Re.render(S.state.shadowsArray,le,q);let ne=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ce=ie.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){let Pe=Ce[He];kc(Pe,le,q,ie),ne.add(Pe)}else kc(Ce,le,q,ie),ne.add(Ce)}),S=M.pop(),O!==null&&O.renderEnd(),ne},this.compileAsync=function(A,q,le=null){let ne=this.compile(A,q,le);return new Promise(ie=>{function Ce(){if(ne.forEach(function(He){let Ue=ze.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&ne.delete(He)}),ne.size===0){ie(A);return}setTimeout(Ce,10)}tt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ol=null;function md(A){ol&&ol(A)}function Gc(){Ci.stop()}function zc(){Ci.start()}let Ci=new Ku;Ci.setAnimationLoop(md),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(A){ol=A,ye.setAnimationLoop(A),A===null?Ci.stop():Ci.start()},ye.addEventListener("sessionstart",Gc),ye.addEventListener("sessionend",zc),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(A,q);let le=ye.enabled===!0&&ye.isPresenting===!0,ne=R!==null&&(B===null||le)&&R.begin(v,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(q),q=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,q,B),S=he.get(A,M.length),S.init(q),S.state.textureUnits=$e.getTextureUnits(),M.push(S),j.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?P.setFromArrayCamera(q):D.setFromProjectionMatrix(j,gn,q.reversedDepth),ae=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,ae),w=we.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let He=v.xr.getDepthSensingMesh();He!==null&&ll(He,q,-1/0,v.sortObjects)}ll(A,q,0,v.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),v.sortObjects===!0&&w.sort(Te,Ve),Le=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Le&&Be.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Q===!0&&fe.beginShadows();let ie=S.state.shadowsArray;if(Re.render(ie,A,q),Q===!0&&fe.endShadows(),(ne&&R.hasRenderPass())===!1){let He=w.opaque,Pe=w.transmissive;if(S.setupLights(),q.isArrayCamera){let Ue=q.cameras;if(Pe.length>0)for(let Je=0,et=Ue.length;Je<et;Je++){let ft=Ue[Je];Wc(He,Pe,A,ft)}Le&&Be.render(A);for(let Je=0,et=Ue.length;Je<et;Je++){let ft=Ue[Je];Vc(w,A,ft,ft.viewport)}}else Pe.length>0&&Wc(He,Pe,A,q),Le&&Be.render(A),Vc(w,A,q)}B!==null&&z===0&&($e.updateMultisampleRenderTarget(B),$e.updateRenderTargetMipmap(B)),ne&&R.end(v),A.isScene===!0&&A.onAfterRender(v,A,q),Ie.resetDefaultState(),Z=-1,ee=null,M.pop(),M.length>0?(S=M[M.length-1],$e.setTextureUnits(S.state.textureUnits),Q===!0&&fe.setGlobalState(v.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function ll(A,q,le,ne){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let He=q.isArrayCamera?P:D;if(!A.frustumCulled||A.intersectsFrustum(He)){ne&&de.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Pe=ge.update(A),Ue=A.material;Ue.visible&&w.push(A,Pe,Ue,le,de.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let He=q.isArrayCamera?P:D;if(!A.frustumCulled||A.intersectsFrustum(He)){let Pe=ge.update(A),Ue=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),de.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),de.copy(Pe.boundingSphere.center)),de.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Ue)){let Je=Pe.groups;for(let et=0,ft=Je.length;et<ft;et++){let We=Je[et],dt=Ue[We.materialIndex];dt&&dt.visible&&w.push(A,Pe,dt,le,de.z,We,q)}}else Ue.visible&&w.push(A,Pe,Ue,le,de.z,null,q)}}}let Ce=A.children;for(let He=0,Pe=Ce.length;He<Pe;He++)ll(Ce[He],q,le,ne)}function Vc(A,q,le,ne){let{opaque:ie,transmissive:Ce,transparent:He}=A;S.setupLightsView(le),Q===!0&&fe.setGlobalState(v.clippingPlanes,le),ne&&Me.viewport(H.copy(ne)),ie.length>0&&kr(ie,q,le),Ce.length>0&&kr(Ce,q,le),He.length>0&&kr(He,q,le),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Wc(A,q,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ne.id]===void 0){let We=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ne.id]=new dn(1,1,{generateMipmaps:!0,type:We?Rn:on,minFilter:Vi,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[ne.id],He=ne.viewport||H;Ce.setSize(He.z*v.transmissionResolutionScale,He.w*v.transmissionResolutionScale);let Pe=v.getRenderTarget(),Ue=v.getActiveCubeFace(),Je=v.getActiveMipmapLevel();v.setRenderTarget(Ce),v.getClearColor(Y),se=v.getClearAlpha(),se<1&&v.setClearColor(16777215,.5),v.clear(),Le&&Be.render(le);let et=v.toneMapping;v.toneMapping=Wn;let ft=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),S.setupLightsView(ne),Q===!0&&fe.setGlobalState(v.clippingPlanes,ne),kr(A,le,ne),$e.updateMultisampleRenderTarget(Ce),$e.updateRenderTargetMipmap(Ce),tt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let dt=0,Dt=q.length;dt<Dt;dt++){let bt=q[dt],{object:Et,geometry:Yt,material:ke,group:nn}=bt;if(ke.side===Nt&&Et.layers.test(ne.layers)){let xt=ke.side;ke.side=rn,ke.needsUpdate=!0,Xc(Et,le,ne,Yt,ke,nn),ke.side=xt,ke.needsUpdate=!0,We=!0}}We===!0&&($e.updateMultisampleRenderTarget(Ce),$e.updateRenderTargetMipmap(Ce))}v.setRenderTarget(Pe,Ue,Je),v.setClearColor(Y,se),ft!==void 0&&(ne.viewport=ft),v.toneMapping=et}function kr(A,q,le){let ne=q.isScene===!0?q.overrideMaterial:null;for(let ie=0,Ce=A.length;ie<Ce;ie++){let He=A[ie],{object:Pe,geometry:Ue,group:Je}=He,et=He.material;et.allowOverride===!0&&ne!==null&&(et=ne),Pe.layers.test(le.layers)&&Xc(Pe,q,le,Ue,et,Je)}}function Xc(A,q,le,ne,ie,Ce){O!==null&&ie.isNodeMaterial&&O.setObject(A,ie),A.onBeforeRender(v,q,le,ne,ie,Ce),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(v,q,le,ne,A,Ce),ie.transparent===!0&&ie.side===Nt&&ie.forceSinglePass===!1?(ie.side=rn,ie.needsUpdate=!0,v.renderBufferDirect(le,q,ne,ie,A,Ce),ie.side=Ti,ie.needsUpdate=!0,v.renderBufferDirect(le,q,ne,ie,A,Ce),ie.side=Nt):v.renderBufferDirect(le,q,ne,ie,A,Ce),A.onAfterRender(v,q,le,ne,ie,Ce)}function Yc(A){let q=0;for(let le of A)le.texture!==null&&q++;return q}function Us(A,q,le){q.isScene!==!0&&(q=ve);let ne=ze.get(A),ie=S.state.lights,Ce=S.state.shadowsArray,He=ie.state.version,Pe=pe.getParameters(A,ie.state,Ce,q,le,S.state.lightProbeGridArray),Ue=pe.getProgramCacheKey(Pe),Je=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,ne.fog=q.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ne.envMap=L.get(A.envMap||ne.environment,et),ne.envMapRotation=ne.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",ot),Je=new Map,ne.programs=Je,ne.programVariants=new Map);let ft=Je.get(Ue);if(ft!==void 0){if(ne.currentProgram===ft&&ne.lightsStateVersion===He)return Zc(A,Pe),ft}else Pe.uniforms=pe.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,le,Pe),A.onBeforeCompile(Pe,v),ft=pe.acquireProgram(Pe,Ue),Je.set(Ue,ft),ne.uniforms=Pe.uniforms;let We=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=fe.uniform),Zc(A,Pe),ne.needsLights=_d(A),ne.lightsStateVersion=He,ne.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.sunLights.value=ie.state.sun,We.sunLightShadows.value=ie.state.sunShadow,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.sunShadowMatrix.value=ie.state.sunShadowMatrix,We.sunShadowCascade.value=ie.state.sunShadowCascade,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=Yc(S.state.lightProbeGridArray),ne.currentProgram=ft,ne.uniformsList=null,ft}function gd(A,q,le,ne,ie){let Ce=ze.get(A),He=Ce.currentProgram.id+","+ne+","+ie,Pe=Ce.programVariants.get(He);return Pe===void 0?(Pe=Us(A,q,le),Ce.programVariants.set(He,Pe)):(Ce.currentProgram=Pe,Ce.uniformsList=null,Ce.outputColorSpace=ne,Ce.toneMapping=ie),Pe}function qc(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Zc(A,q){let le=ze.get(A);le.outputColorSpace=q.outputColorSpace,le.batching=q.batching,le.batchingColor=q.batchingColor,le.instancing=q.instancing,le.instancingColor=q.instancingColor,le.instancingMorph=q.instancingMorph,le.skinning=q.skinning,le.morphTargets=q.morphTargets,le.morphNormals=q.morphNormals,le.morphColors=q.morphColors,le.morphTargetsCount=q.morphTargetsCount,le.numClippingPlanes=q.numClippingPlanes,le.numIntersection=q.numClipIntersection,le.vertexAlphas=q.vertexAlphas,le.vertexTangents=q.vertexTangents,le.toneMapping=q.toneMapping}function xd(A,q,le,ne,ie){q.isScene!==!0&&(q=ve),$e.resetTextureUnits();let Ce=q.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?q.environment:null,Pe=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:pt.workingColorSpace,Ue=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Je=L.get(ne.envMap||He,Ue),et=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ft=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!le.morphAttributes.position,dt=!!le.morphAttributes.normal,Dt=!!le.morphAttributes.color,bt=Wn;ne.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(bt=v.toneMapping);let Et=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Yt=Et!==void 0?Et.length:0,ke=ze.get(ne),nn=S.state.lights;if(Q===!0&&(ae===!0||A!==ee)){let wt=A===ee&&ne.id===Z;fe.setState(ne,A,wt)}let xt=!1,Pi=!1;ne.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==nn.state.version||ie.isBatchedMesh&&ke.batching===!1||!ie.isBatchedMesh&&ke.batching===!0||ie.isBatchedMesh&&ke.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ke.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ke.instancing===!1||!ie.isInstancedMesh&&ke.instancing===!0||ie.isSkinnedMesh&&ke.skinning===!1||!ie.isSkinnedMesh&&ke.skinning===!0||ie.isInstancedMesh&&ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ke.instancingMorph===!1&&ie.morphTexture!==null||ke.envMap!==Je||ne.fog===!0&&ke.fog!==Ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==fe.numPlanes||ke.numIntersection!==fe.numIntersection)||ke.vertexAlphas!==et||ke.vertexTangents!==ft||ke.morphTargets!==We||ke.morphNormals!==dt||ke.morphColors!==Dt||ke.morphTargetsCount!==Yt||ke.numLightProbeGrids!==Yc(S.state.lightProbeGridArray)?xt=!0:(ke.outputColorSpace!==Pe||ke.toneMapping!==bt)&&(Pi=!0):(xt=!0,ke.__version=ne.version);let qt=ke.currentProgram;(xt===!0||Pi===!0)&&(qt=Pi===!0?gd(ne,q,ie,Pe,bt):Us(ne,q,ie),O&&ne.isNodeMaterial&&O.onUpdateProgram(ne,qt,ke));let Gr=!1,oi=!1,Ii=!1,mt=qt.getUniforms(),zt=ke.uniforms;if(Me.useProgram(qt.program)&&(Gr=!0,oi=!0,Ii=!0),ne.id!==Z&&(Z=ne.id,oi=!0),Gr||ee!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),mt.setValue(X,"projectionMatrix",A.projectionMatrix),mt.setValue(X,"viewMatrix",A.matrixWorldInverse);let Ht=mt.map.cameraPosition;Ht!==void 0&&Ht.setValue(X,oe.setFromMatrixPosition(A.matrixWorld)),ht.logarithmicDepthBuffer&&mt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&mt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,oi=!0,Ii=!0)}if(ke.needsLights&&(nn.state.sunShadowMap.length>0&&mt.setValue(X,"sunShadowMap",nn.state.sunShadowMap,$e),nn.state.directionalShadowMap.length>0&&mt.setValue(X,"directionalShadowMap",nn.state.directionalShadowMap,$e),nn.state.spotShadowMap.length>0&&mt.setValue(X,"spotShadowMap",nn.state.spotShadowMap,$e),nn.state.pointShadowMap.length>0&&mt.setValue(X,"pointShadowMap",nn.state.pointShadowMap,$e)),ie.isSkinnedMesh){mt.setOptional(X,ie,"bindMatrix"),mt.setOptional(X,ie,"bindMatrixInverse");let wt=ie.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),mt.setValue(X,"boneTexture",wt.boneTexture,$e))}ie.isBatchedMesh&&(mt.setOptional(X,ie,"batchingTexture"),mt.setValue(X,"batchingTexture",ie._matricesTexture,$e),mt.setOptional(X,ie,"batchingIdTexture"),mt.setValue(X,"batchingIdTexture",ie._indirectTexture,$e),mt.setOptional(X,ie,"batchingColorTexture"),ie._colorsTexture!==null&&mt.setValue(X,"batchingColorTexture",ie._colorsTexture,$e));let vn=le.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&k.update(ie,le,qt),(oi||ke.receiveShadow!==ie.receiveShadow)&&(ke.receiveShadow=ie.receiveShadow,mt.setValue(X,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&q.environment!==null&&(zt.envMapIntensity.value=q.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=wx()),oi){if(mt.setValue(X,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&yd(zt,Ii),Ce&&ne.fog===!0&&Ee.refreshFogUniforms(zt,Ce),Ee.refreshMaterialUniforms(zt,ne,me,Ae,S.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let wt=_,Ht=0;for(let Dn of S.state.lightProbeGridArray)Dn.texture!==null&&(wt.textures[Ht]=Dn.texture,wt.min[Ht]=Dn.boundingBox.min,wt.max[Ht]=Dn.boundingBox.max,wt.resolution[Ht]=Dn.resolution,wt.intensity[Ht]=Dn.intensity,Ht++);for(let Dn in wt)wt[Dn].length=Ht;zt.probesSH.value=wt.textures,zt.probesMin.value=wt.min,zt.probesMax.value=wt.max,zt.probesResolution.value=wt.resolution,zt.probesIntensity.value=wt.intensity}Ps.upload(X,qc(ke),zt,$e)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ps.upload(X,qc(ke),zt,$e),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&mt.setValue(X,"center",ie.center),mt.setValue(X,"modelViewMatrix",ie.modelViewMatrix),mt.setValue(X,"normalMatrix",ie.normalMatrix),mt.setValue(X,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let wt=ne.uniformsGroups;for(let Ht=0,Dn=wt.length;Ht<Dn;Ht++){let $c=wt[Ht];De.update($c,qt),De.bind($c,qt)}}return qt}function yd(A,q){A.ambientLightColor.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function _d(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,q,le){let ne=ze.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=q,ze.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let le=ze.get(A);le.__webglFramebuffer=q,le.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,le=0){B=A,J=q,z=le;let ne=null,ie=!1,Ce=!1;if(A){let Pe=ze.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(X.FRAMEBUFFER,Pe.__webglFramebuffer),H.copy(A.viewport),C.copy(A.scissor),re=A.scissorTest,Me.viewport(H),Me.scissor(C),Me.setScissorTest(re),Z=-1;return}else if(Pe.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(Pe.__hasExternalTextures)$e.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(Pe.__boundDepthTexture!==et){if(et!==null&&ze.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let Je=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[q])?ne=Je[q][le]:ne=Je[q],ie=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?ne=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?ne=Je[le]:ne=Je,H.copy(A.viewport),C.copy(A.scissor),re=A.scissorTest}else H.copy(V).multiplyScalar(me).round(),C.copy(F).multiplyScalar(me).round(),re=ce;if(le!==0&&(ne=U),Me.bindFramebuffer(X.FRAMEBUFFER,ne)&&Me.drawBuffers(A,ne),Me.viewport(H),Me.scissor(C),Me.setScissorTest(re),ie){let Pe=ze.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pe.__webglTexture,le)}else if(Ce){let Pe=q;for(let Ue=0;Ue<A.textures.length;Ue++){let Je=ze.get(A.textures[Ue]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ue,Je.__webglTexture,le,Pe)}}else if(A!==null&&le!==0){let Pe=ze.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pe.__webglTexture,le)}Z=-1};function Jc(A){let q=ze.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=ht.textureFormatReadable(A.format),q.__typeReadable=ht.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,le,ne,ie,Ce,He,Pe=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Je=Me.getBoundFramebuffer(X.READ_FRAMEBUFFER);Me.bindFramebuffer(X.READ_FRAMEBUFFER,Ue);try{let et=A.textures[Pe],ft=et.format,We=et.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pe);let dt=Jc(et);if(dt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ne&&le>=0&&le<=A.height-ie&&X.readPixels(q,le,ne,ie,Se.convert(ft),Se.convert(We),Ce)}finally{Me.bindFramebuffer(X.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,q,le,ne,ie,Ce,He,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(q>=0&&q<=A.width-ne&&le>=0&&le<=A.height-ie){let Je=Me.getBoundFramebuffer(X.READ_FRAMEBUFFER);Me.bindFramebuffer(X.READ_FRAMEBUFFER,Ue);let et=A.textures[Pe],ft=et.format,We=et.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pe);let dt=Jc(et);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Dt),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(q,le,ne,ie,Se.convert(ft),Se.convert(We),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(X.READ_FRAMEBUFFER,Je);let bt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await vu(X,bt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Dt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Dt),X.deleteSync(bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,le=0){let ne=Math.pow(2,-le),ie=Math.floor(A.image.width*ne),Ce=Math.floor(A.image.height*ne),He=q!==null?q.x:0,Pe=q!==null?q.y:0;$e.setTexture2D(A,0),Me.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,le,0,0,He,Pe,ie,Ce),Me.unbindTexture()},this.copyTextureToTexture=function(A,q,le=null,ne=null,ie=0,Ce=0){let He,Pe,Ue,Je,et,ft,We,dt,Dt,bt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(le!==null)He=le.max.x-le.min.x,Pe=le.max.y-le.min.y,Ue=le.isBox3?le.max.z-le.min.z:1,Je=le.min.x,et=le.min.y,ft=le.isBox3?le.min.z:0;else{let mt=Math.pow(2,-ie);He=Math.floor(A.width*mt),Pe=Math.floor(A.height*mt),A.isDataArrayTexture?Ue=bt.depth:A.isData3DTexture?Ue=Math.floor(bt.depth*mt):Ue=1,Je=0,et=0,ft=0}ne!==null?(We=ne.x,dt=ne.y,Dt=ne.z):(We=0,dt=0,Dt=0);let Et=Se.convert(q.format),Yt=Se.convert(q.type),ke;q.isData3DTexture?($e.setTexture3D(q,0),ke=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?($e.setTexture2DArray(q,0),ke=X.TEXTURE_2D_ARRAY):($e.setTexture2D(q,0),ke=X.TEXTURE_2D),Me.activeTexture(X.TEXTURE0),Me.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Me.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Me.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let nn=Me.getParameter(X.UNPACK_ROW_LENGTH),xt=Me.getParameter(X.UNPACK_IMAGE_HEIGHT),Pi=Me.getParameter(X.UNPACK_SKIP_PIXELS),qt=Me.getParameter(X.UNPACK_SKIP_ROWS),Gr=Me.getParameter(X.UNPACK_SKIP_IMAGES);Me.pixelStorei(X.UNPACK_ROW_LENGTH,bt.width),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,bt.height),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),Me.pixelStorei(X.UNPACK_SKIP_ROWS,et),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,ft);let oi=A.isDataArrayTexture||A.isData3DTexture,Ii=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let mt=ze.get(A),zt=ze.get(q),vn=ze.get(mt.__renderTarget),wt=ze.get(zt.__renderTarget);Me.bindFramebuffer(X.READ_FRAMEBUFFER,vn.__webglFramebuffer),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ht=0;Ht<Ue;Ht++)oi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,ie,ft+Ht),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ze.get(q).__webglTexture,Ce,Dt+Ht)),X.blitFramebuffer(Je,et,Je+He,et+Pe,We,dt,We+He,dt+Pe,X.DEPTH_BUFFER_BIT,X.NEAREST);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||ze.has(A)){let mt=ze.get(A),zt=ze.get(q);Me.bindFramebuffer(X.READ_FRAMEBUFFER,$),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let vn=0;vn<Ue;vn++)oi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mt.__webglTexture,ie,ft+vn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mt.__webglTexture,ie),Ii?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zt.__webglTexture,Ce,Dt+vn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,zt.__webglTexture,Ce),ie!==0?X.blitFramebuffer(Je,et,Je+He,et+Pe,We,dt,We+He,dt+Pe,X.COLOR_BUFFER_BIT,X.NEAREST):Ii?X.copyTexSubImage3D(ke,Ce,We,dt,Dt+vn,Je,et,He,Pe):X.copyTexSubImage2D(ke,Ce,We,dt,Je,et,He,Pe);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ii?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(ke,Ce,We,dt,Dt,He,Pe,Ue,Et,Yt,bt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(ke,Ce,We,dt,Dt,bt.width,bt.height,Ue,Et,bt.data):X.texSubImage3D(ke,Ce,We,dt,Dt,He,Pe,Ue,Et,Yt,bt):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,We,dt,He,Pe,Et,Yt,bt.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,We,dt,bt.width,bt.height,Et,bt.data):X.texSubImage2D(X.TEXTURE_2D,Ce,We,dt,He,Pe,Et,Yt,bt);Me.pixelStorei(X.UNPACK_ROW_LENGTH,nn),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,xt),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,Pi),Me.pixelStorei(X.UNPACK_SKIP_ROWS,qt),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,Gr),Ce===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(ke),Me.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){J=0,z=0,B=null,Me.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Ft=.05,rt=i=>(i-420*.5)*Ft,ct=i=>(i-2500*.5)*Ft,il=class i{renderer;scene;camera;envRT=null;morphPrimary=new Oe(Ze[0].primary);morphAccent=new Oe(Ze[0].accent);morphAmbient=new Oe(Ze[0].ambient);targetPrimary=new Oe(Ze[0].primary);targetAccent=new Oe(Ze[0].accent);targetAmbient=new Oe(Ze[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Oe(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new el({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=Ar,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Xt,this.renderer.shadowMap.enabled=!1,this.scene=new ps,this.scene.background=new Oe(395020),this.scene.fog=new Qs(461074,.0095),this.camera=new Kt(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink()}keyLight;ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");n(a,e,t);let o=new sr(r);return s&&(o.colorSpace=Xt),o.wrapS=Hi,o.wrapT=Hi,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),o}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(a,o,l)=>{let c=a.createImageData(o,l),d=12345,m=()=>(d=d*16807%2147483647,d/2147483647);for(let h=0;h<l;h++){let f=r?Math.sin(h*.35)*r+Math.sin(h*1.7)*r*.5:0;for(let g=0;g<o;g++){let y=(m()-.5)*n*s+f,p=(h*o+g)*4;c.data[p]=Math.max(0,Math.min(255,t[0]+y)),c.data[p+1]=Math.max(0,Math.min(255,t[1]+y)),c.data[p+2]=Math.max(0,Math.min(255,t[2]+y)),c.data[p+3]=255}}a.putImageData(c,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let a=0;a<160;a++){let o=r()*t,l=20+r()*50;e.strokeStyle="rgba("+Math.round(l+30)+","+Math.round(l*.62+12)+","+Math.round(l*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(o,0);for(let c=0;c<=n;c+=16)e.lineTo(o+Math.sin(c*.02+a)*3+Math.sin(c*.007+a*2)*5,c);e.stroke()}for(let a=0;a<4;a++){let o=r()*t,l=r()*n,c=e.createRadialGradient(o,l,1,o,l,14);c.addColorStop(0,"rgba(10,5,2,0.8)"),c.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=c,e.fillRect(o-16,l-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.3,"rgba(255,255,255,0)"),o.addColorStop(.4,"rgba(220,235,255,0.16)"),o.addColorStop(.46,"rgba(255,255,255,0.05)"),o.addColorStop(.52,"rgba(255,250,235,0.20)"),o.addColorStop(.6,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,r,a);let l=s.createLinearGradient(0,0,r,0);l.addColorStop(0,"rgba(180,210,255,0.10)"),l.addColorStop(.12,"rgba(180,210,255,0)"),l.addColorStop(.88,"rgba(180,210,255,0)"),l.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=l,s.fillRect(0,0,r,a)});e.wrapS=un,e.wrapT=un;let t=new Vt({map:e,transparent:!0,opacity:.85,blending:an,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new G(new zn(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let a=r;(a.transparent||a.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new Is(this.renderer);e.compileEquirectangularShader();let t=new ps;t.background=new Oe(723986);let n=(s,r,a,o,l,c,d,m,h)=>{let f=new Oe(s).multiplyScalar(r),g=new G(new zn(a,o),new Vt({color:f,side:Nt}));g.position.set(l,c,d),g.rotation.set(m,h,0),t.add(g)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new Mr(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new Tr(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new Vn(Ze[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new Vn(Ze[0].accent,16,44,1.6),this.rimLightR=new Vn(Ze[0].primary,16,44,1.6),this.summitLight=new Vn(16769696,30,38,1.5),this.summitLight.position.set(rt(197),11,ct(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*Ft,t=2500*Ft,s=new vr().load("./playfield.jpg?v=9");s.colorSpace=Xt,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new be({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),a=new G(new zn(e,t),r);a.rotation.x=-Math.PI/2,this.scene.add(a);let o=this.woodTexture();o.repeat.set(1,6);let l=new be({color:4862498,map:o,roughness:.48,metalness:.05}),c=new be({color:14923865,roughness:.24,metalness:.88}),d=new it(1.1,2.3,t+2.2),m=new G(d,l);m.position.set(rt(22)-.65,.95,0),this.scene.add(m);let h=new G(d,l);h.position.set(rt(404)+.65,.95,0),this.scene.add(h);let f=new it(.45,.22,t+2.2),g=new G(f,c);g.position.set(rt(22)-.55,2.15,0),this.scene.add(g);let y=new G(f,c);y.position.set(rt(404)+.55,2.15,0),this.scene.add(y),this.neonStripMat=new be({color:Ze[0].primary,emissive:new Oe(Ze[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let p=new it(.18,.3,t),u=new G(p,this.neonStripMat);u.position.set(rt(22)-.04,.82,0),this.scene.add(u);let E=new G(p,this.neonStripMat);E.position.set(rt(404)+.04,.82,0),this.scene.add(E);for(let _=0;_<Ze.length;_++){let w=Ze[_],S=new be({color:w.primary,emissive:new Oe(w.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(S),w.level>1&&w.level<10){let x=new G(new it(338*Ft,.05,.16),S);x.position.set(rt(394*.5),.03,ct(w.yBot)),this.scene.add(x);let M=new qe(.24,.34,1.2,8),R=new G(M,S);R.position.set(rt(28),.62,ct(w.yBot)),this.scene.add(R);let v=new G(M,S);v.position.set(rt(366),.62,ct(w.yBot)),this.scene.add(v)}}let T=new G(new it(e+1.2,.5,4),new be({color:3811356,map:o,roughness:.45,metalness:.05}));T.position.set(0,.2,ct(2528)),this.scene.add(T)}buildWallsAndRails(){let e=new be({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new be({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new be({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new be({color:15262418,roughness:.7,metalness:0}),r=new be({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),a=new Set,o=(c,d)=>{let m=Math.round(c)+","+Math.round(d);if(a.has(m))return;a.add(m);let h=rt(c),f=ct(d),g=new G(new qe(.07,.07,1,10),e);g.position.set(h,.5,f);let y=new G(new Rt(.15,.075,8,16),s);y.rotation.x=Math.PI/2,y.position.set(h,.42,f);let p=new G(new Xe(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);p.position.set(h,1,f),this.scene.add(g,y,p)};for(let c=0;c<4;c++){let d=c<2?Ze[0].primary:Ze[8].primary;this.slingMats.push(new be({color:d,emissive:new Oe(d),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let c of Wr){let d=(c.x2-c.x1)*Ft,m=(c.y2-c.y1)*Ft,h=Math.hypot(d,m);if(h<.01)continue;let f=rt((c.x1+c.x2)*.5),g=ct((c.y1+c.y2)*.5),y=Math.atan2(m,d),p=e,u=.85,E=.22;c.kind==="guide"?(p=t,u=.72,E=.24):c.kind==="lane"?(p=n,u=.95,E=.24):c.kind==="sling"?(p=c.sling&&c.slingId!==void 0?this.slingMats[c.slingId]:t,u=.82,E=c.sling?.28:.22):c.kind==="outer"&&(p=e,u=1.05,E=.26);let T=c.kind==="outer"?.12:E*.5,_=new G(new qe(T,T,h,10),p);_.rotation.z=Math.PI/2,_.rotation.y=-y,_.position.set(f,Math.max(u*.55,T+.28),g),this.scene.add(_),c.kind!=="sling"&&h>.35&&(o(c.x1,c.y1),o(c.x2,c.y2))}let l=(c,d)=>{let m=new _i;m.moveTo(rt(c[0][0]),-ct(c[0][1]));for(let g=1;g<c.length;g++)m.lineTo(rt(c[g][0]),-ct(c[g][1]));m.closePath();let h=new vi(m,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});h.rotateX(-Math.PI/2);let f=new G(h,new be({color:1972520,emissive:new Oe(d),emissiveIntensity:.35,roughness:.3,metalness:.7}));f.position.y=.82,this.scene.add(f)};l([[66,2208],[66,2266],[108,2292]],Ze[0].primary),l([[328,2208],[328,2266],[286,2292]],Ze[0].primary),l([[68,258],[68,310],[108,334]],Ze[8].primary),l([[326,258],[326,310],[286,334]],Ze[8].primary)}buildFlippers(){this.flipperCoreMat=new be({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new be({color:11739164,roughness:.72,metalness:0}),n=new be({color:14212580,roughness:.22,metalness:.95}),s=new be({color:3816772,roughness:.4,metalness:.8});for(let r of $n){let a=new gt;a.position.set(rt(r.px),.45,ct(r.py));let o=r.len*Ft,l=r.rBase*Ft,c=r.rTip*Ft,d=T=>{let _=l+T,w=c+T,S=new _i;return S.absarc(0,0,_,Math.PI*.5,Math.PI*1.5,!1),S.lineTo(o,-w),S.absarc(o,0,w,-Math.PI*.5,Math.PI*.5,!1),S.closePath(),S},m=new vi(d(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});m.rotateX(Math.PI/2);let h=new G(m,t);h.position.y=.31,a.add(h);let f=new vi(d(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});f.rotateX(Math.PI/2);let g=new G(f,e);g.position.y=.4,a.add(g);let y=new G(new it(o*.7,.035,c*.55),new be({color:14273972,roughness:.45}));y.position.set(o*.46,.455,0),a.add(y);let p=new G(new qe(l*.4,l*.4,.14,18),n);p.position.set(0,.47,0),a.add(p);let u=new G(new it(l*.62,.03,.045),s);u.position.set(0,.545,0),a.add(u);let E=new G(new qe(l*.56,l*.56,.03,18),n);E.position.set(0,.41,0),a.add(E),a.rotation.y=-r.restAngle,this.scene.add(a),this.flipperGroups.push(a)}}buildBumpers(){let e=new be({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new be({color:13226202,roughness:.25,metalness:.9}),n=new be({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of li){let r=Ze[s.realm-1],a=new Oe(r.primary),o=new Oe(r.primary).lerp(new Oe(r.accent),.35),l=s.r*Ft,c=new gt;c.position.set(rt(s.x),0,ct(s.y));let d=new G(new qe(l*1.12,l*1.16,.08,28),t);d.position.y=.04,c.add(d);let m=new be({color:a,emissive:a,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(m);let h=new G(new Rt(l*.98,.07,8,30),m);h.rotation.x=Math.PI/2,h.position.y=.11,c.add(h);let f=new G(new qe(l*.8,l*1.02,.34,28,1,!0),e);f.material.side=Nt,f.position.y=.27,c.add(f);let g=new be({color:o,emissive:a,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),y=new G(new qe(l*.84,l*.8,.4,28),g);y.position.y=.62,c.add(y);let p=new G(new qe(l*.92,l*.92,.05,28),n);p.position.y=.845,c.add(p);let u=new be({color:new Oe(r.accent).lerp(o,.4),emissive:a,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),E=new G(new Xe(l*.8,28,14,0,Math.PI*2,0,Math.PI*.42),u);E.scale.y=.55,E.position.y=.86,c.add(E);let T=new G(new qe(l*.3,l*.34,.07,20),e);T.position.y=.93,c.add(T);let _=new G(new Xe(l*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);_.scale.y=.35,_.position.y=.965,c.add(_),this.scene.add(c),this.bumperMeshes.push({group:c,ringMat:g,capMat:u,baseColor:a})}}buildTargets(){for(let e of ci){let t=Ze[e.realm-1],n=new gt,s=.5;n.position.set(rt(e.x),s,ct(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let a=new be({color:r,emissive:new Oe(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),o=new G(new it(e.w*Ft,.92,e.h*Ft),a);if(n.add(o),e.kind==="pegasus"){let l=new be({color:16777215,emissive:new Oe(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),c=new G(new it(.18,.7,1.3),l);c.position.set(0,.65,0),c.rotation.z=.25,n.add(c)}this.scene.add(n),this.targetMeshes.push({group:n,mat:a,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of Xr){let t=Ze[e.realm-1],n=new be({color:t.primary,emissive:new Oe(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let a=e.y+e.h*.36-r*(e.h*.24),o=new G(new it(e.w*Ft*.55,.08,.2),n);o.position.set(rt(e.x)-e.w*Ft*.18,.06,ct(a)),o.rotation.y=.5,this.scene.add(o),s.push(o);let l=new G(new it(e.w*Ft*.55,.08,.2),n);l.position.set(rt(e.x)+e.w*Ft*.18,.06,ct(a)),l.rotation.y=-.5,this.scene.add(l),s.push(l)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Os){let t=Ze[e.realm-1],n=new be({color:t.accent,emissive:new Oe(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new G(new it((e.x2-e.x1)*Ft,.34,.24),n);s.position.set(rt((e.x1+e.x2)*.5),.22,ct(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new be({color:14279148,roughness:.18,metalness:.92}),t=new be({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new G(new qe(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(rt(776*.5),.45,ct(2462));let n=new G(new qe(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new be({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new be({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new be({color:12897494,roughness:.34,metalness:.9}),s=new be({color:7041669,roughness:.3,metalness:.85});for(let r of hi){let a=r.points3d.map(B=>new W(rt(B.x),B.z,ct(B.y))),o=new Gn(a,!1,"catmullrom",.35),l=new be({color:r.color,emissive:new Oe(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(l);let c=r.kind==="express"?72:44,d=o.getPoints(c),m=[],h=[],f=[],g=new W(0,1,0);for(let B=0;B<d.length;B++){let Z=d[B],ee=o.getTangent(B/c).normalize(),H=new W().crossVectors(ee,g).normalize();m.push(Z.clone().addScaledVector(H,-.46)),h.push(Z.clone().addScaledVector(H,.46)),f.push(Z.clone().add(new W(0,-.34,0)))}let y=r.kind==="express"?t:e,p=new G(new Mi(new Gn(m),c,.06,8,!1),y),u=new G(new Mi(new Gn(h),c,.06,8,!1),y);this.scene.add(p,u);let E=new Oe(r.color).lerp(new Oe(16757850),.45),T=new be({color:E,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Nt,depthWrite:!1}),_=[],w=[];for(let B=0;B<d.length;B++){let Z=m[B],ee=h[B];if(_.push(Z.x,Z.y-.4,Z.z,ee.x,ee.y-.4,ee.z),B<d.length-1){let H=B*2;w.push(H,H+1,H+2,H+1,H+3,H+2)}}let S=new Ct;S.setAttribute("position",new st(_,3)),S.setIndex(w),S.computeVertexNormals();let x=new G(S,T);x.renderOrder=5,this.scene.add(x);let M=new G(new Mi(new Gn(f),c,.035,6,!1),l);this.scene.add(M);let R=r.kind==="express"?6:5;for(let B=2;B<d.length-2;B+=R){let Z=d[B],ee=o.getTangent(B/c).normalize(),H=Math.atan2(ee.z,ee.x),C=new G(new it(.1,.08,.98),y);if(C.position.set(Z.x,Z.y-.34,Z.z),C.rotation.y=-H,this.scene.add(C),B%(R*2)===0&&Z.y>.8){let re=new G(new qe(.05,.06,Z.y-.3,8),n);re.position.set(Z.x,(Z.y-.3)*.5,Z.z),this.scene.add(re);let Y=new G(new it(.34,.04,.22),n);Y.position.set(Z.x,.02,Z.z),this.scene.add(Y)}}let v=new gt;v.position.set(rt(r.mouthX),0,ct(r.mouthY));let N=a[0],O=a[1],U=Math.atan2(O.z-N.z,O.x-N.x);v.rotation.y=-U+Math.PI*.5;let $=new qe(.12,.16,1.85,8),I=new G($,e);I.position.set(-.78,.92,0);let J=new G($,e);J.position.set(.78,.92,0);let z=new G(new Rt(.78,.12,8,16,Math.PI),l);z.position.set(0,1.75,0),v.add(I,J,z),this.scene.add(v)}}buildZeusGateway(){let e=new be({color:16052456,roughness:.25,metalness:.18}),t=new be({color:16766822,roughness:.18,metalness:.92}),n=new be({color:7533311,emissive:new Oe(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let a=new gt;a.position.set(rt(r),0,ct(252));let o=new G(new it(.72,.35,.72),t);o.position.y=.18;let l=new G(new qe(.24,.28,2.2,12),e);l.position.y=1.4;let c=new G(new it(.68,.24,.68),t);c.position.y=2.55;let d=new G(new Es(.32,0),n);d.position.y=3,a.add(o,l,c,d),this.scene.add(a)}let s=new be({color:16771453,emissive:new Oe(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let a=new G(new it(1.15,.08,.22),s);a.position.set(rt(197)-.42,.06,ct(r)),a.rotation.y=.48;let o=new G(new it(1.15,.08,.22),s);o.position.set(rt(197)+.42,.06,ct(r)),o.rotation.y=-.48,this.scene.add(a,o)}}buildGodStatues(){let e=new be({color:15657180,roughness:.38,metalness:.02}),t=new be({color:15127472,roughness:.42,metalness:.02}),n=new be({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new be({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new be({color:6177574,roughness:.48,metalness:.8}),a=new be({color:5214080,roughness:.62,metalness:.45}),o=new be({color:9274746,roughness:.85,metalness:.02}),l=new be({color:1709336,roughness:.22,metalness:.15}),c=new be({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),d=new be({color:3882308,roughness:.38,metalness:.9}),m=new be({color:3811868,roughness:.7,metalness:.1}),h=new be({color:13616822,roughness:.7,metalness:.03}),f=new be({color:8017196,roughness:.42,metalness:.85}),g=(y,p,u,E)=>new G(new wn(Math.max(y,p),u,4,10),E);for(let y of Yr){let p=Ze[y.level-1],u=new gt,E=y.level===10,T=E?1.55:2.35;u.position.set(rt(y.x),T,ct(y.y)),u.rotation.y=y.facing;let _=new be({color:p.accent,emissive:new Oe(p.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),w=s,S=r,x=r,M=n;y.level===1?(w=l,S=new be({color:2365986,roughness:.75,metalness:.05}),x=l,M=r):y.level===2?(w=a,S=a,x=a,M=s):y.level===3?(w=s,S=r,x=r,M=s):y.level===4?(w=s,S=n,x=r,M=n):y.level===5?(w=t,S=e,x=n,M=n):y.level===6?(w=e,S=e,x=t,M=c):y.level===7?(w=r,S=s,x=r,M=d):y.level===8?(w=e,S=t,x=t,M=n):y.level===9?(w=e,S=new be({color:14208998,roughness:.45,metalness:.02}),x=t,M=n):y.level===10&&(w=e,S=e,x=e,M=n);let R=E?1.7:.95,v=new G(new it(R*2.1,.22,R*2.1),h);v.position.y=-.62,u.add(v);let N=new G(new it(R*1.8,.16,R*1.8),h);N.position.y=-.43,u.add(N);let O=new G(new qe(R*.78,R*.86,.42,24),y.level===1||y.level===7?f:h);O.position.y=-.14,u.add(O);let U=new G(new Rt(R*.84,.045,8,28),M);U.rotation.x=Math.PI/2,U.position.y=-.14,u.add(U);let $=new G(new Rt(R*.8,.05,8,28),_);$.rotation.x=Math.PI/2,$.position.y=.08,u.add($);let I=new gt;I.scale.setScalar(E?1.38:1.08);for(let D of[-1,1]){let P=g(.15,.13,.55,w);P.position.set(D*.17,.72,D===1?.04:-.02),I.add(P);let Q=g(.12,.08,.55,w);Q.position.set(D*.18,.3,D===1?.06:-.03),I.add(Q);let ae=new G(new it(.16,.08,.34),w);ae.position.set(D*.18,.05,.06),I.add(ae);let j=new G(new Rt(.08,.015,6,10),M);j.rotation.x=Math.PI/2,j.position.set(D*.18,.12,0),I.add(j)}let J=new G(new Xe(.3,16,12),w);J.scale.set(1.05,.7,.8),J.position.y=1.08,I.add(J);let z=[new _e(.24,0),new _e(.27,.12),new _e(.25,.28),new _e(.31,.46),new _e(.36,.62),new _e(.34,.74),new _e(.22,.82),new _e(.12,.86)],B=new G(new yr(z,20),w);B.scale.z=.72,B.position.y=1.12,I.add(B);for(let D of[-1,1]){let P=new G(new Xe(.15,12,10),w);P.scale.set(1.1,.75,.55),P.position.set(D*.15,1.66,.17),I.add(P)}let Z=new G(new Xe(.16,10,8),w);Z.scale.set(.9,1.2,.45),Z.position.set(0,1.36,.15),I.add(Z);let ee=new G(new qe(.1,.12,.18,10),w);ee.position.y=2.02,I.add(ee);let H=new G(new Xe(.25,18,14),w);H.scale.set(.92,1.12,1),H.position.y=2.28,I.add(H);let C=new G(new Xe(.17,12,10),w);C.scale.set(.95,.8,.9),C.position.set(0,2.14,.06),I.add(C);let re=new G(new Ut(.045,.13,6),w);re.rotation.x=Math.PI/2+.3,re.position.set(0,2.27,.25),I.add(re);let Y=new G(new it(.3,.05,.08),w);Y.position.set(0,2.36,.2),I.add(Y);let se=new G(new Xe(.265,14,10,0,Math.PI*2,0,Math.PI*.62),x);se.position.set(0,2.31,-.03),se.rotation.x=-.25,I.add(se);for(let D of[-1,1]){let P=new G(new Xe(.16,12,10),w);P.position.set(D*.4,1.86,0),I.add(P)}let K=g(.1,.085,.42,w);K.position.set(-.47,1.58,.02),K.rotation.z=.18,I.add(K);let Ae=g(.08,.065,.4,w);Ae.position.set(-.56,1.2,.16),Ae.rotation.x=-.55,I.add(Ae);let me=new G(new Xe(.085,10,8),w);me.scale.set(.8,1.1,.6),me.position.set(-.58,.98,.32),I.add(me);let Te=g(.1,.085,.4,w);Te.position.set(.5,1.72,.05),Te.rotation.z=-.9,I.add(Te);let Ve=g(.08,.065,.42,w);Ve.position.set(.72,1.98,.16),Ve.rotation.z=-.15,I.add(Ve);let V=new G(new Xe(.085,10,8),w);if(V.position.set(.76,2.22,.2),I.add(V),y.level===6||y.level===8||y.level===9){let D=new G(new qe(.3,.5,1.75,22,1,!0),S);D.material.side=Nt,D.position.y=.95,I.add(D);let P=new G(new qe(.37,.31,.62,20,1,!0),S);P.scale.z=.8,P.position.y=1.55,I.add(P);for(let ae=0;ae<10;ae++){let j=ae/10*Math.PI*2,oe=new G(new qe(.025,.04,1.7,6),S);oe.position.set(Math.cos(j)*.41,.95,Math.sin(j)*.41),oe.rotation.z=-Math.cos(j)*.11,oe.rotation.x=Math.sin(j)*.11,I.add(oe)}let Q=new G(new Rt(.33,.035,6,20),M);Q.rotation.x=Math.PI/2,Q.scale.z=.82,Q.position.y=1.3,I.add(Q)}else{let D=new G(new qe(.32,.46,.62,18,1,!0),S);D.material.side=Nt,D.position.y=.86,I.add(D);for(let ae=0;ae<8;ae++){let j=ae/8*Math.PI*2,oe=new G(new it(.05,.58,.06),S);oe.position.set(Math.cos(j)*.4,.86,Math.sin(j)*.4),I.add(oe)}let P=new G(new Rt(.3,.09,8,18,Math.PI*1.1),S);P.rotation.x=Math.PI/2,P.rotation.z=.6,P.position.set(-.08,1.78,.02),P.scale.z=.8,I.add(P);let Q=new G(new Rt(.31,.035,6,18),M);Q.rotation.x=Math.PI/2,Q.position.y=1.16,I.add(Q)}let ce=(D,P,Q,ae,j,oe)=>{let de=new G(new qe(j,j,ae,10),oe);return de.position.set(D,P,Q),I.add(de),de};if(y.level===1){let D=new G(new Xe(.36,16,12,0,Math.PI*2,0,Math.PI*.62),S);D.position.set(0,2.36,-.05),D.scale.set(1,1.15,1.05),I.add(D);let P=new G(new qe(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),S);P.material.side=Nt,P.position.set(0,1.05,-.05),I.add(P);let Q=new be({color:16726554,emissive:16722440,emissiveIntensity:3});for(let j of[-.09,.09]){let oe=new G(new Xe(.04,8,6),Q);oe.position.set(j,2.3,.22),I.add(oe)}ce(.78,1.55,.22,2.9,.035,r);let ae=new G(new it(.34,.05,.05),r);ae.position.set(.78,2.95,.22),I.add(ae);for(let j of[-.15,.15]){let oe=new G(new qe(.022,.022,.42,6),r);oe.position.set(.78+j,3.16,.22),I.add(oe);let de=new G(new Ut(.04,.16,6),_);de.position.set(.78+j,3.44,.22),I.add(de)}}else if(y.level===2){let D=new G(new Ut(.2,.5,10),x);D.rotation.x=Math.PI,D.position.set(0,2,.17),I.add(D);let P=new G(new Rt(.24,.04,8,18),M);P.rotation.x=Math.PI/2,P.position.y=2.5,I.add(P);for(let ae=0;ae<5;ae++){let j=-.9+ae*.45,oe=new G(new Ut(.035,.2,5),M);oe.position.set(Math.sin(j)*.24,2.6,Math.cos(j)*.24),I.add(oe)}ce(.78,1.6,.22,3.1,.035,M);let Q=new G(new it(.5,.05,.05),M);Q.position.set(.78,3.05,.22),I.add(Q);for(let ae of[-.22,0,.22]){let j=new G(new qe(.02,.02,.36,6),M);j.position.set(.78+ae,3.24,.22),I.add(j);let oe=new G(new Ut(.04,.18,6),M);oe.position.set(.78+ae,3.5,.22),I.add(oe)}}else if(y.level===3){let D=new G(new qe(.38,.3,.7,18),s);D.scale.z=.78,D.position.y=1.55,I.add(D);let P=new G(new Xe(.29,16,12),s);P.scale.set(1,1.15,1.05),P.position.y=2.32,I.add(P);let Q=new G(new it(.06,.26,.06),s);Q.position.set(0,2.24,.28),I.add(Q);for(let Le of[-.13,.13]){let Ge=new G(new it(.08,.24,.18),s);Ge.position.set(Le,2.2,.18),I.add(Ge)}let ae=new G(new it(.08,.12,.5),s);ae.position.set(0,2.64,-.02),I.add(ae);let j=new G(new Xe(.2,12,8),new be({color:9313302,roughness:.85}));j.scale.set(.35,.9,1.9),j.position.set(0,2.78,-.06),I.add(j);let oe=new G(new Xe(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);oe.rotation.x=Math.PI/2,oe.scale.z=.35,oe.position.set(-.66,1.25,.34),I.add(oe);let de=new G(new Xe(.1,10,8),n);de.position.set(-.66,1.25,.55),I.add(de),ce(.8,1.7,.22,3.2,.028,r);let ve=new G(new Ut(.07,.36,8),s);ve.position.set(.8,3.45,.22),I.add(ve)}else if(y.level===4){let D=new G(new qe(.42,.42,.04,20),M);D.position.y=2.5,I.add(D);let P=new G(new Xe(.24,14,8,0,Math.PI*2,0,Math.PI*.5),M);P.position.y=2.5,I.add(P);for(let ae of[-1,1]){let j=new G(new Xe(.16,10,6),e);j.scale.set(1.6,.25,.6),j.position.set(ae*.36,2.6,-.02),j.rotation.z=ae*-.5,I.add(j);let oe=new G(new Xe(.08,8,6),e);oe.scale.set(1.6,.25,.6),oe.position.set(ae*.26,.16,-.08),I.add(oe)}ce(.78,1.55,.22,2.4,.028,M);let Q=new G(new Xe(.08,10,8),M);Q.position.set(.78,2.78,.22),I.add(Q);for(let ae of[-1,1]){let j=new G(new Rt(.09,.022,6,12,Math.PI*1.5),M);j.position.set(.78+ae*.05,2.55,.22),j.rotation.y=ae*.6,I.add(j)}}else if(y.level===5){for(let ae=0;ae<9;ae++){let j=-.2+ae/8*(Math.PI+.4),oe=new G(new Ut(.035,.34,5),_);oe.position.set(Math.cos(j)*.36,2.34+Math.sin(j)*.36,-.08),oe.rotation.z=j-Math.PI*.5,I.add(oe)}let D=new G(new Rt(.25,.03,6,18),n);D.rotation.x=Math.PI/2,D.position.y=2.46,I.add(D);let P=new gt;for(let ae of[-1,1]){let j=new G(new Rt(.2,.025,6,12,Math.PI),M);j.rotation.z=ae>0?-Math.PI/2:Math.PI/2,j.position.x=ae*.02,P.add(j)}let Q=new G(new it(.42,.03,.03),M);Q.position.y=.2,P.add(Q);for(let ae=-2;ae<=2;ae++){let j=new G(new qe(.005,.005,.36,4),c);j.position.set(ae*.06,.02,0),P.add(j)}P.position.set(-.6,1.1,.34),I.add(P)}else if(y.level===6){let D=new G(new Rt(.18,.035,8,16,Math.PI*1.3),c);D.position.set(0,2.62,.02),D.rotation.z=-Math.PI*.65,I.add(D);let P=new G(new Rt(.62,.028,8,20,Math.PI*1.2),M);P.position.set(.72,1.55,.3),P.rotation.z=-Math.PI*.6,I.add(P);let Q=new G(new qe(.006,.006,1.15,4),c);Q.position.set(.5,1.55,.3),I.add(Q);let ae=new G(new qe(.08,.07,.6,10),r);ae.position.set(-.2,1.6,-.28),ae.rotation.z=.4,I.add(ae)}else if(y.level===7){let D=new G(new Ut(.2,.46,10),x);D.rotation.x=Math.PI,D.position.set(0,2.02,.17),I.add(D);let P=new G(new qe(.22,.27,.16,12),r);P.position.y=2.52,I.add(P),ce(.78,2,.22,1.2,.03,new be({color:5913118,roughness:.7}));let Q=new G(new it(.5,.22,.22),d);Q.position.set(.78,2.64,.22),I.add(Q);let ae=new G(new it(.4,.3,.3),d);ae.position.set(-.72,.2,.3),I.add(ae);let j=new G(new it(.8,.14,.28),d);j.position.set(-.72,.42,.3),I.add(j);let oe=new G(new Ut(.1,.3,8),d);oe.rotation.z=Math.PI/2,oe.position.set(-1.22,.42,.3),I.add(oe)}else if(y.level===8){let D=new G(new Xe(.28,16,12),n);D.scale.set(1,1.05,1.1),D.position.set(0,2.4,-.08),I.add(D);let P=new G(new Xe(.2,12,8),new be({color:2838428,roughness:.8}));P.scale.set(.3,.8,1.8),P.position.set(0,2.72,-.12),I.add(P);let Q=new G(new qe(.5,.5,.06,24),n);Q.rotation.x=Math.PI/2,Q.position.set(-.66,1.2,.34),I.add(Q);let ae=new G(new Xe(.14,10,8),r);ae.scale.z=.5,ae.position.set(-.66,1.2,.39),I.add(ae);let j=new gt,oe=new G(new Xe(.15,12,10),t);oe.scale.set(.85,1.3,.85),j.add(oe);let de=new G(new Xe(.11,10,8),t);de.position.y=.2,j.add(de);for(let ve of[-.05,.05]){let Le=new G(new Ut(.03,.08,5),t);Le.position.set(ve,.31,0),j.add(Le);let Ge=new G(new Xe(.03,6,6),_);Ge.position.set(ve,.21,.09),j.add(Ge)}j.position.set(.74,2.36,.2),I.add(j)}else if(y.level===9){let D=new G(new qe(.27,.22,.3,16),n);D.position.y=2.62,I.add(D);let P=new G(new Xe(.34,14,10,0,Math.PI*2,0,Math.PI*.55),S);P.position.set(0,2.34,-.08),P.scale.set(1.05,1.1,1.1),I.add(P);for(let j=-4;j<=4;j++){let oe=j*.24,de=new G(new Xe(.1,8,6),j%2===0?a:n);de.scale.set(.55,2.6,.18),de.position.set(Math.sin(oe)*.62,1.95+Math.cos(oe)*.36,-.34),de.rotation.z=-oe,I.add(de);let ve=new G(new Xe(.045,6,6),new be({color:1912698,roughness:.3,metalness:.3}));ve.position.set(Math.sin(oe)*.84,1.95+Math.cos(oe)*.5,-.33),I.add(ve)}let Q=ce(.78,1.5,.22,2.5,.028,n),ae=new G(new Xe(.09,8,6),n);ae.scale.y=1.4,ae.position.set(.78,2.8,.22),I.add(ae)}else if(y.level===10){let D=new G(new it(1.7,2.6,.22),e);D.position.set(0,1.4,-.62),I.add(D);let P=new G(new it(1.86,.18,.3),n);P.position.set(0,2.76,-.62),I.add(P);for(let de of[-1,1]){let ve=new G(new qe(.09,.11,1.2,10),e);ve.position.set(de*.85,.7,-.1),I.add(ve);let Le=new G(new Xe(.12,10,8),n);Le.position.set(de*.85,1.36,-.1),I.add(Le);let Ge=new G(new it(.16,.1,.9),e);Ge.position.set(de*.85,1.25,-.2),I.add(Ge)}let Q=new G(new Ut(.22,.62,12),e);Q.rotation.x=Math.PI,Q.position.set(0,1.98,.17),I.add(Q);for(let de=0;de<3;de++){let ve=new G(new Xe(.07,8,6),e);ve.position.set((de-1)*.1,1.78-(de===1?.08:0),.2),I.add(ve)}let ae=new G(new Rt(.25,.035,6,18),n);ae.rotation.x=Math.PI/2,ae.position.y=2.48,I.add(ae);let j=new _i;j.moveTo(0,.55),j.lineTo(-.16,.05),j.lineTo(-.04,.05),j.lineTo(-.14,-.55),j.lineTo(.18,.02),j.lineTo(.05,.02),j.lineTo(.16,.55),j.closePath();let oe=new G(new vi(j,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),_);oe.position.set(.8,2.55,.22),oe.rotation.z=-.2,I.add(oe)}u.add(I),this.scene.add(u),this.godStatueGroups.push({group:u,baseY:T,glowMat:_,level:y.level,fig:I})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new gt,this.zeusCrownGroup.position.set(rt(197),1.35,ct(66));let e=new be({color:16771189,emissive:new Oe(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new G(new Rt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new G(new Ut(.22,.95,6),e);a.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(a)}this.scene.add(this.zeusCrownGroup);let n=new yi({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let o=0;o<=10;o++)r.push(new W((s-1)*4+(Math.random()-.5)*2.2,4.5-o*.25,ct(40+o*32)));let a=new gs(new Ct().setFromPoints(r),n.clone());this.scene.add(a),this.lightningBolts.push(a)}}buildPegasus(){this.pegasusGroup=new gt;let e=new be({color:16183782,roughness:.32,metalness:.02}),t=new be({color:16769658,emissive:new Oe(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new be({color:16512746,roughness:.45,metalness:0,side:Nt}),s=new G(new wn(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new G(new Xe(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let a=new G(new qe(.24,.38,1.05,10),e);a.position.set(0,.62,-1.05),a.rotation.x=.52,this.pegasusGroup.add(a);let o=new G(new Xe(.26,16,12),e);o.scale.set(.8,.8,1.5),o.position.set(0,1.02,-1.48),o.rotation.x=.32,this.pegasusGroup.add(o);let l=new G(new Xe(.16,12,8),e);l.scale.set(.85,.75,1.2),l.position.set(0,.9,-1.82),this.pegasusGroup.add(l);for(let p of[-1,1]){let u=new G(new Ut(.06,.24,6),e);u.position.set(p*.12,1.3,-1.36),u.rotation.x=-.2,this.pegasusGroup.add(u);let E=new G(new Xe(.035,8,6),new be({color:2760984,roughness:.2}));E.position.set(p*.19,1.08,-1.55),this.pegasusGroup.add(E)}for(let p=0;p<5;p++){let u=new G(new Xe(.12,8,6),p%2?t:e);u.scale.set(.45,1.6,.9),u.position.set(0,.95-p*.1,-.72-p*.12),u.rotation.x=.7,this.pegasusGroup.add(u)}let c=new qe(.1,.08,.85,8),d=new qe(.09,.11,.16,8),m=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[p,u,E,T]of m){let _=new G(c,e);_.position.set(p,u,E),_.rotation.x=T;let w=new G(d,t);w.position.y=-.44,_.add(w),this.pegasusGroup.add(_)}this.pegasusTail=new gt,this.pegasusTail.position.set(0,.1,.92);let h=new G(new Xe(.22,10,8),e);h.scale.set(.8,.7,3.2),h.rotation.x=Math.PI*.62,h.position.set(0,-.18,.62),this.pegasusTail.add(h),this.pegasusGroup.add(this.pegasusTail);let f=p=>{let u=new gt;u.position.set(p*.36,.36,-.25);for(let _=0;_<4;_++){let w=1.65-_*.14,S=new G(new Xe(.5,10,6),n);S.scale.set(w,.07,.36),S.position.set(p*(w*.5),0,_*.28-.25),S.rotation.y=p*(-.12-_*.08),u.add(S)}let E=new G(new it(1.75,.13,.16),t);E.position.set(p*.85,.04,-.36),u.add(E);let T=new gt;T.position.set(p*1.62,0,-.2);for(let _=0;_<5;_++){let w=1.85-_*.22,S=new G(new Xe(.5,10,6),_===0?t:n);S.scale.set(w,.055,.3),S.position.set(p*(w*.5),0,_*.24-.15),S.rotation.y=p*(-.2-_*.12),T.add(S)}return u.add(T),this.pegasusGroup.add(u),{inner:u,outer:T}},g=f(-1),y=f(1);this.pegasusWingLInner=g.inner,this.pegasusWingLOuter=g.outer,this.pegasusWingRInner=y.inner,this.pegasusWingROuter=y.outer,this.pegasusAuraLight=new Vn(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(rt(260),3.4,ct(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new be({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new be({color:16769126,emissive:new Oe(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Xe(9.5*Ft,40,28),t=new ys(9.5*Ft*1.15,16);t.rotateX(-Math.PI/2);let n=new Vt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new G(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let a=new G(t,n);a.position.y=.03,a.visible=!1,this.scene.add(a),this.ballShadowPool.push(a)}}placeBeam(e,t,n,s,r,a,o,l,c){let d=r-t,m=a-n,h=o-s,f=Math.max(.2,Math.hypot(d,m,h));e.visible=!0,e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.scale.set(l,f,c),e.quaternion.setFromUnitVectors(new W(0,1,0),new W(d/f,m/f,h/f))}buildGodPowerFX(){let e=(r,a)=>new Vt({color:r,transparent:!0,opacity:a,blending:an,depthWrite:!1,side:Nt});this.attackBeamMat=e(6221567,.9),this.attackBeam=new G(new qe(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new G(new qe(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new G(new Xe(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new gt;let t=new Vt({color:14221298,transparent:!0,opacity:.95,blending:an,depthWrite:!1}),n=new G(new qe(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new G(new Ut(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new Vt({color:14089215,transparent:!0,opacity:.95,blending:an,depthWrite:!1}),this.attackBolt=new G(new qe(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new Vn(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new Ct;t.setAttribute("position",new Qt(this.powerPos,3)),t.setAttribute("pcolor",new Qt(this.powerCol,3)),t.setAttribute("psize",new Qt(this.powerSize,1)),t.setAttribute("palpha",new Qt(this.powerAlpha,1));let n=new xn({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:an});this.powerPts=new nr(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(l,c)=>new Vt({color:l,transparent:!0,opacity:c,blending:an,depthWrite:!1,side:Nt});this.powerJetMat=new Vt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Nt}),this.powerJet=new G(new qe(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new Vt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:an}),this.powerJetCore=new G(new qe(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let l=0;l<4;l++){let c=s(r[l],.55-l*.06);this.powerFlameMats.push(c)}for(let l=0;l<28;l++){let c=l%4,d=new G(new Ut(1,1,9,1,!0),this.powerFlameMats[c]);d.visible=!1,d.renderOrder=21+c,this.scene.add(d),this.powerFlames.push(d)}for(let l=0;l<4;l++){let c=new Vt({color:l%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Nt,blending:an}),d=new G(new zn(1,.22,24,1),c);d.visible=!1,d.renderOrder=22,this.scene.add(d),this.powerRibbons.push(d),this.powerRibbonMats.push(c)}this.powerShieldMat=s(16765286,.8),this.powerShield=new G(new Rt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let a=48;this.powerBoltPos=new Float32Array(a*3);let o=new Ct;o.setAttribute("position",new Qt(this.powerBoltPos,3)),this.powerBoltGlowMat=new yi({color:5032191,transparent:!0,opacity:.55,blending:an,depthWrite:!1}),this.powerBoltGlow=new xs(o,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new yi({color:15924991,transparent:!0,opacity:1,blending:an,depthWrite:!1}),this.powerBoltLine=new xs(o,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new G(new qe(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,a,o){let l=r-t,c=a-n,d=o-s;e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.quaternion.setFromUnitVectors(new W(0,1,0),new W(l,c,d).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=rt(t.originX),a=ct(t.originY),o=n===10?5:4.4,l=rt(t.targetX),c=ct(t.targetY),d=1,m=t.phase==="charge",h=t.progress;!m&&(n===2||n===4||n===6)&&(l=rt(t.projX),n===6&&(c=ct(t.projY)));let f=m?.12:Math.min(1,.25+h*3),g=r+(l-r)*f,y=o+(d-o)*f,p=a+(c-a)*f,u=m?.8:Math.max(.2,1-Math.max(0,h-.6)*2),E=g-r,T=p-a,_=Math.max(.001,Math.hypot(E,T)),w=-T/_,S=E/_,x=i.POWER_N,M=0,R=(I,J,z,B,Z,ee,H,C)=>{M>=x||(this.powerPos[M*3]=I,this.powerPos[M*3+1]=J,this.powerPos[M*3+2]=z,this.powerCol[M*3]=B,this.powerCol[M*3+1]=Z,this.powerCol[M*3+2]=ee,this.powerSize[M]=H,this.powerAlpha[M]=C,M++)},v=(I,J)=>{let z=Math.sin(I*12.9898+J*78.233)*43758.5453;return z-Math.floor(z)},N=n===1||n===3||n===5||n===7;if(N){let J=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let B=0;B<7;B++){let Z=B/7,ee=Math.min(1,(B+1.6)/7);for(let H=0;H<4;H++){let C=this.powerFlames[B*4+H],re=.8+.2*Math.sin(s*23+B*1.7+H)+.08*Math.sin(s*41+B*3.1),Y=Math.sin(s*13+B*2.2+H)*.18*(Z+.3),se=r+(g-r)*Z,K=o+(y-o)*Z+Math.sin(s*9+B)*.12,Ae=a+(p-a)*Z,me=r+(g-r)*ee,Te=o+(y-o)*ee,Ve=a+(p-a)*ee;this.orientAlong(C,se+w*Y,K,Ae+S*Y,me+w*Y,Te,Ve+S*Y);let V=Math.max(.3,Math.hypot(me-se,Te-K,Ve-Ae)),F=(.55+ee*1.25)*(1-H*.22)*re;C.scale.set(F,V,F),C.visible=f>.05}}for(let B=0;B<4;B++){this.powerFlameMats[B].opacity=(.5-B*.05)*u;let Z=new Oe(this.powerFlameMats[B].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let z=m?30:150;for(let B=0;B<z;B++){let Z=.55+v(B,1)*.6,ee=(s*Z+v(B,2))%1,H=.25+ee*1.3,C=(v(B,3)-.5)*2*H,re=(v(B,4)-.5)*2*H,Y=ee*ee*(1.2+v(B,5)*2.2),se=r+(g-r)*ee+w*C*.7+re*.3,K=a+(p-a)*ee+S*C*.7,Ae=o+(y-o)*ee+Y+(v(B,6)-.5)*.6,me=1-ee,Te=n===7&&v(B,7)>.6;R(se,Ae,K,1,Te?.95:.45+me*.5,Te?.6:.08+me*.25,(Te?.35:.55)+v(B,8)*.5,(.9-ee*.6)*u)}if(!m&&h>.2)for(let B=0;B<40;B++){let Z=v(B,9)*Math.PI*2,ee=(s*2.2+v(B,10))%1*2.6;R(l+Math.cos(Z)*ee,d+ee*.6+v(B,11)*1.2,c+Math.sin(Z)*ee,1,.55+v(B,12)*.4,.15,.7+v(B,13)*.6,.8*u)}}else if(n===2){f>.05&&(this.placeBeam(this.powerJet,r,o,a,g,y,p,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,o+.05,a,g,y+.05,p,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*u,this.powerJetCoreMat.opacity=.8*u);let I=m?30:170;for(let J=0;J<I;J++){let z=.8+v(J,1)*.7,B=(s*z+v(J,2))%1,Z=v(J,3)>.45,ee=.3+B*1.1,H=(v(J,4)-.5)*2*ee,C=Math.sin(B*Math.PI)*(.4+v(J,5)*1),re=r+(g-r)*B+w*H,Y=a+(p-a)*B+S*H,se=o+(y-o)*B+C+(v(J,6)-.5)*.5;Z?R(re,se,Y,.92,.98,1,.5+v(J,7)*.6,(.85-B*.3)*u):R(re,se,Y,.25,.65+v(J,8)*.25,1,.6+v(J,7)*.7,(.8-B*.3)*u)}if(!m)for(let J=0;J<50;J++){let z=v(J,9)*Math.PI*2,B=(s*1.8+v(J,10))%1,Z=B*3,ee=d+Math.sin(B*Math.PI)*(1.5+v(J,11)*1.5);R(l+Math.cos(z)*Z,ee,c+Math.sin(z)*Z*.8,.85,.95,1,.55+v(J,12)*.6,(1-B)*u)}}else if(n===4){let I=Math.max(.3,Math.hypot(g-r,p-a));for(let J=0;J<this.powerRibbons.length;J++){let z=this.powerRibbons[J];this.orientAlong(z,r,o-.6+J*.4,a,g,y+.2+J*.25,p),z.rotateY(Math.PI/2+J*.8+s*(3+J)),z.scale.set(I,1+J*.3,1);let B=z.geometry.getAttribute("position");for(let Z=0;Z<B.count;Z++){let ee=B.getX(Z);B.setZ(Z,Math.sin(ee*9+s*14+J*1.6)*.45)}B.needsUpdate=!0,z.visible=f>.05,this.powerRibbonMats[J].opacity=.5*u}for(let J=0;J<(m?20:90);J++){let z=(s*1.3+v(J,2))%1,B=z*14+J,Z=.4+z*1;R(r+(g-r)*z+Math.cos(B)*Z*w,o+(y-o)*z+Math.sin(B)*Z,a+(p-a)*z+Math.cos(B)*Z*S,.9,1,.96,.35+v(J,3)*.3,.6*u)}}else if(n===6){if(!m){this.attackArrow.visible=!0,this.attackArrow.position.set(l,1.7,c),this.attackArrow.scale.setScalar(1.6);let I=l-r,J=c-a;this.attackArrow.rotation.y=Math.atan2(-J,I)+Math.PI,this.placeBeam(this.powerArrowTrail,r,o,a,l,1.7,c,1,1),this.powerArrowTrailMat.opacity=.45*u}for(let I=0;I<(m?16:70);I++){let J=m?v(I,1)*.15:v(I,1),z=.4+.6*Math.abs(Math.sin(s*9+I));R(r+(l-r)*J+(v(I,2)-.5)*.6,o+(1.7-o)*J+(v(I,3)-.5)*.6,a+(c-a)*J+(v(I,4)-.5)*.6,.85,1,.95,.25+v(I,5)*.35,z*.8*u)}}else if(n===8){let I=rt(197),J=ct(525);this.powerShield.visible=!0,this.powerShield.position.set(I,.6,J+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let z=m?.5+h*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(z*1.25,z,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*u;for(let B=0;B<80;B++){let Z=Math.PI*.025+v(B,1)*Math.PI*.95,ee=2.4*z+(v(B,2)-.5)*.5;R(I+Math.cos(Z)*ee*1.25,.6+Math.sin(Z)*ee,J+.4+(v(B,3)-.5)*.4,1,.85,.4,.3+v(B,4)*.4,(.5+.5*Math.sin(s*8+B))*u)}}else if(n===9){let I=m?r:l,J=m?a:c,z=m?o:1.8;for(let B=0;B<200;B++){let Z=v(B,1),ee=Z*Math.PI*7+s*(5+v(B,2)*3)+B*.3,H=(.3+Z*3)*(m?.5:1),C=v(B,3)>.6,re=I+Math.cos(ee)*H,Y=J+Math.sin(ee)*H,se=z+(Z-.3)*3.2+Math.sin(s*6+B)*.15;C?R(re,se,Y,1,.82,.35,.35+v(B,4)*.4,.85*u):R(re,se,Y,.72,.35,1,.5+v(B,4)*.6,.8*u)}}else if(n===10){let J=Math.sin(s*47)>-.6?1:.35,z=r,B=o+2,Z=a,ee=m?r+(l-r)*.2:l,H=m?a+(c-a)*.2:c,C=m?o:d,re=0,Y=[];for(let se=0;se<14;se++){let K=(se+1)/14,Ae=se===13?0:1.1,me=Math.floor(s*24),Te=r+(ee-r)*K+(v(se,me)-.5)*2*Ae,Ve=a+(H-a)*K+(v(se+50,me)-.5)*2*Ae,V=$(o,C,K)+(se===13?0:(v(se+90,me)-.5)*.8);this.powerBoltPos[re++]=z,this.powerBoltPos[re++]=B,this.powerBoltPos[re++]=Z,this.powerBoltPos[re++]=Te,this.powerBoltPos[re++]=V,this.powerBoltPos[re++]=Ve,se>2&&se<12&&se%3===0&&Y.push(Te,V,Ve,se),z=Te,B=V,Z=Ve}for(let se=0;se<Y.length&&re<this.powerBoltPos.length-12;se+=4){let K=Y[se],Ae=Y[se+1],me=Y[se+2],Te=Y[se+3];for(let Ve=0;Ve<3;Ve++){let V=K+(v(Te+Ve,se)-.3)*2.2,F=Ae-.8-v(Ve,Te)*.6,ce=me+(v(Te+Ve+7,se)-.5)*2.2;this.powerBoltPos[re++]=K,this.powerBoltPos[re++]=Ae,this.powerBoltPos[re++]=me,this.powerBoltPos[re++]=V,this.powerBoltPos[re++]=F,this.powerBoltPos[re++]=ce,K=V,Ae=F,me=ce}}for(;re<this.powerBoltPos.length;)this.powerBoltPos[re]=z,re++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=J*u,this.powerBoltGlowMat.opacity=.55*J*u;for(let se=0;se<60;se++){let K=v(se,1);R(r+(ee-r)*K+(v(se,2)-.5)*2.4,$(o,C,K)+(v(se,3)-.5)*2,a+(H-a)*K+(v(se,4)-.5)*2.4,.75,.92,1,.3+v(se,5)*.4,J*u*v(se,6))}}for(let I=M;I<x;I++)this.powerAlpha[I]=0;let O=this.powerPts.geometry;O.getAttribute("position").needsUpdate=!0,O.getAttribute("pcolor").needsUpdate=!0,O.getAttribute("psize").needsUpdate=!0,O.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=M>0;let U=this.powerPts.material;U.uniforms.uScale.value=700,this.attackLight.position.set(m?r:l,m?o:3,m?a:c),this.attackLight.intensity=(m?40:80)*u,this.attackLight.color.setHex(N?16742954:n===2?4245759:n===9?12611839:14678271);function $(I,J,z){return I+(J-I)*z}}buildSisyphus(){let e=new be({color:14471096,roughness:.5,metalness:.02}),t=new be({color:11116687,roughness:.78,metalness:.02}),n=new be({color:10129535,roughness:.85}),s=new be({color:11569733,roughness:.38,metalness:.85}),r=new gt,a=776*.5;r.position.set(rt(a),0,ct(2470));let o=new gt;r.add(o);let l=new G(new qe(.42,.5,.5,10),t);l.position.y=1.25,o.add(l);let c=new G(new qe(.62,.42,1.15,12),e);c.position.y=2,o.add(c);let d=new G(new qe(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);d.position.y=2.05,d.rotation.y=.6,o.add(d);let m=new G(new qe(.5,.66,.8,12,1,!0),t);m.position.y=.95,o.add(m);let h=new G(new Rt(.47,.07,6,16),s);h.rotation.x=Math.PI/2,h.position.y=1.45,o.add(h);let f=new G(new Xe(.36,14,12),e);f.position.y=2.85,o.add(f);let g=new G(new Xe(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);g.position.y=2.9,o.add(g);let y=new G(new Ut(.22,.42,8),n);y.position.set(0,2.58,-.22),y.rotation.x=Math.PI,o.add(y);let p=x=>{let M=new gt;M.position.set(x*.66,2.45,0);let R=new G(new wn(.19,.62,4,8),e);R.position.y=-.42,M.add(R);let v=new G(new wn(.16,.6,4,8),e);v.position.set(0,-.78,-.38),v.rotation.x=-.9,M.add(v);let N=new G(new Xe(.17,8,8),e);return N.position.set(0,-.95,-.72),M.add(N),o.add(M),M};this.sisyphusArmL=p(-1),this.sisyphusArmR=p(1);let u=x=>{let M=new gt;M.position.set(x*.24,1.1,0);let R=new G(new wn(.2,.8,4,8),e);R.position.y=-.55,M.add(R);let v=new G(new it(.3,.14,.5),n);return v.position.set(0,-1.02,-.1),M.add(v),r.add(M),M};this.sisyphusLegL=u(-1),this.sisyphusLegR=u(1);let E=new be({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),T=new xr(.95,2),_=T.getAttribute("position");for(let x=0;x<_.count;x++){let M=_.getX(x),R=_.getY(x),v=_.getZ(x),N=1+.09*Math.sin(M*7.1+R*3.3)*Math.cos(v*5.7-R*2.1)+.05*Math.sin(v*11+M*4);_.setXYZ(x,M*N,R*N*.92,v*N)}T.computeVertexNormals();let w=new G(T,E);w.position.set(0,1.05,-1.75),r.add(w);let S=new G(new qe(.8,.95,.18,14),new be({color:6116940,roughness:.9}));S.position.set(0,.09,-1.75),r.add(S),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=o}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,a=776*.5,o=n*.9,l=.12+n*.25;if(s>0){let m=1-s;o=-Math.sin(m*Math.PI)*2.4,l=.45-m*.15}else r>0&&(o=0,l=.1);this.sisyphusGroup.position.set(rt(312),0,ct(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-l,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let c=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=c,this.sisyphusLegR.rotation.x=-c;let d=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(d-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(d-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=li[Bs],t=new be({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new be({color:11565637,roughness:.38,metalness:.85}),s=new be({color:7168600,roughness:.42,metalness:.9}),r=new be({color:13616301,roughness:.8}),a=new gt;a.position.set(rt(e.x),0,ct(e.y));let o=new G(new or(1,1),t);o.scale.set(.75,1.7,.6),o.position.set(0,1.6,-.55),a.add(o);let l=new gt;l.position.set(0,0,.25);let c=new G(new qe(.3,.24,.95,10),n);c.position.y=1.75,l.add(c);let d=new G(new qe(.27,.34,.45,10),r);d.position.y=1.15,l.add(d);let m=new G(new Xe(.24,12,10),n);m.position.y=2.45,l.add(m);let h=new G(new Xe(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new be({color:2825234,roughness:.8}));h.position.y=2.48,l.add(h);for(let R of[-1,1]){let v=new G(new wn(.09,.7,3,6),n);v.position.set(R*.62,2.12,-.1),v.rotation.z=R*1.25,l.add(v);let N=new G(new wn(.11,.8,3,6),n);N.position.set(R*.14,.55,0),l.add(N)}for(let R=0;R<3;R++){let v=new G(new Rt(.33,.045,6,14),s);v.rotation.x=Math.PI/2,v.rotation.y=.25*R,v.position.y=1.5+R*.26,l.add(v)}for(let R of[-1,1]){let v=new G(new qe(.035,.035,.7,6),s);v.position.set(R*.75,2.35,-.35),v.rotation.x=1.1,v.rotation.z=R*.5,l.add(v)}a.add(l),this.scene.add(a),this.prometheusGroup=a;let f=new be({color:4861462,roughness:.75,metalness:0}),g=new be({color:9068076,roughness:.7}),y=new be({color:14206884,roughness:.7}),p=new be({color:15909424,roughness:.4}),u=new gt,E=new G(new Xe(.28,10,8),f);E.scale.set(.8,.7,1.5),u.add(E);let T=new G(new Xe(.17,12,10),y);T.position.set(0,.12,.42),u.add(T);let _=new G(new Xe(.2,10,8),g);_.scale.set(.8,.7,1),_.position.set(0,-.08,.18),u.add(_);for(let R of[-1,1]){let v=new G(new Xe(.035,6,6),new be({color:15909424,roughness:.3}));v.position.set(R*.1,.16,.52),u.add(v)}let w=new G(new Xe(.2,8,6),y);w.scale.set(.9,.15,1.4),w.position.set(0,0,-.62),u.add(w);let S=new G(new Ut(.07,.24,6),p);S.position.set(0,.08,.62),S.rotation.x=Math.PI/2,u.add(S);let x=new G(new it(.3,.04,.4),g);x.position.set(0,.02,-.55),u.add(x);let M=R=>{let v=new gt;v.position.set(R*.18,.08,0);let N=new G(new Xe(.36,10,6),f);N.scale.set(1.05,.1,.62),N.position.x=R*.38,v.add(N);for(let O=0;O<5;O++){let U=new G(new Xe(.2,8,5),O%2?g:f);U.scale.set(1.9-O*.12,.07,.28),U.position.set(R*(.95+O*.02),-.01,.16-O*.09),U.rotation.y=R*(.1+O*.12),v.add(U)}return u.add(v),v};this.eagleWingL=M(-1),this.eagleWingR=M(1),this.scene.add(u),this.eagleGroup=u}updatePrometheus(e,t){let n=li[Bs],s=e.prometheusFlash||0,r=e.prometheusPeck||0,a=e.time,o=(Math.sin(a*1.3)+1)*.5,l=a*1.6,c=2.6-o*1.55-r*.4,d=rt(n.x),m=ct(n.y),h=d+Math.cos(l)*c,f=m+Math.sin(l)*c*.8,g=3.4-o*1.3+Math.sin(a*5)*.12+s*.8;this.eagleGroup.position.set(h,g,f),this.eagleGroup.rotation.y=-l+Math.PI;let y=Math.sin(a*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-y,this.eagleWingR.rotation.z=y,this.eagleGroup.rotation.x=o>.7?Math.sin(a*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(a*40)*.05*s:0}buildLabyrinthSink(){let e=new gt;e.position.set(rt(Zt.x),0,ct(Zt.y));let t=Zt.r*Ft,n=new G(new ys(t,28),new Vt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new Vt({color:14725184,transparent:!0,opacity:.95,blending:an,depthWrite:!1});let s=new G(new Rt(t+.06,.07,8,32),new be({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let a=0;a<=60;a++){let o=a/60,l=o*Math.PI*5,c=t*(1-o*.9);r.push(new W(Math.cos(l)*c,.04,Math.sin(l)*c))}this.labyrinthSpiral=new G(new Mi(new Gn(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new Es(.16,0);for(let t=0;t<56;t++){let n=new Vt({color:16771200,transparent:!0,opacity:0}),s=new G(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}spawnBurst(e,t,n,s=8,r=3.5){for(let a=0;a<s;a++){let o=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,o.mesh.position.set(rt(e),.7+Math.random()*.6,ct(t));let l=Math.random()*Math.PI*2,c=2.2+Math.random()*5.2;o.vx=Math.cos(l)*c,o.vy=r+Math.random()*4.5,o.vz=Math.sin(l)*c,o.maxLife=.35+Math.random()*.32,o.life=o.maxLife;let d=o.mesh.material;d.color.setHex(n),d.opacity=1,o.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=Ze[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=ct(e.camY);this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let h=0;h<this.realmGateMats.length;h++){let f=h===e.activeRealm-1;this.realmGateMats[h].emissiveIntensity=f?2.6+Math.sin(e.time*8)*.6:1}for(let h=0;h<e.flippers.length&&h<this.flipperGroups.length;h++)this.flipperGroups[h].rotation.y=-e.flippers[h].angle;for(let h=0;h<this.bumperMeshes.length;h++){let f=this.bumperMeshes[h],g=e.bumperFlash[h]||0,y=1+g*.16;f.group.scale.set(y,1+g*.12,y),f.ringMat.emissiveIntensity=1.25+g*3.8,f.capMat.emissiveIntensity=.8+g*3.2}for(let h=0;h<this.targetMeshes.length;h++){let f=this.targetMeshes[h],g=e.targetDown[h],y=e.targetFlash[h]||0,p=g?-.32:f.baseY;f.group.position.y+=(p-f.group.position.y)*Math.min(1,t*16),f.mat.emissiveIntensity=(f.kind==="pegasus"||f.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+y*3.5}for(let h=0;h<this.slingMats.length;h++)this.slingMats[h].emissiveIntensity=1+(e.slingFlash[h]||0)*4;for(let h of this.boostMeshes)h.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let h=0;h<this.rampMats.length;h++){let f=e.rampFlash[h]||0;this.rampMats[h].emissiveIntensity=1.35+Math.sin(e.time*5.5+h)*.35+f*3.5}for(let h of this.zeusGateMats)h.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let h=0;h<this.godStatueGroups.length;h++){let f=this.godStatueGroups[h],g=e.godFlash[h]||0,y=e.activeRealm===f.level,p=e.godAttack,u=!!p&&p.level===f.level&&p.phase!=="idle",E=u&&p.phase==="charge",T=.5+.5*Math.sin(e.time*22);if(f.group.position.y=f.baseY+Math.sin(e.time*2.4+h)*.14+g*.25+(u?.55+(E?T*.35:.2):0),f.fig){let _=u?.32:0;f.fig.rotation.x+=(_-f.fig.rotation.x)*Math.min(1,t*8),f.fig.scale.setScalar(u?1.12+(E?T*.08:0):1)}f.glowMat.emissiveIntensity=(y?2.1:1.1)+g*3.2+(u?4.5+T*4:0),f.glowMat.emissive.setHex(E?16765514:Ze[f.level-1].primary)}for(let h=0;h<this.checkpointMeshes.length;h++){let f=this.checkpointMeshes[h],g=e.checkpointArmed[h],y=e.checkpointFlash[h]||0;f.bar.visible=g||y>.02,f.mat.opacity=g?.58+Math.sin(e.time*5+h)*.16:y*.9,f.mat.emissiveIntensity=(g?1.5:.4)+y*4}this.plungerRod.position.z=ct(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let l=e.lightningFlash;this.summitLight.intensity=30+l*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,l));for(let h=0;h<this.lightningBolts.length;h++){let f=this.lightningBolts[h].material;f.opacity=l>.05?Math.min(1,l*(.7+.3*Math.sin(e.time*50+h*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(rt(c.x),c.z,ct(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let d=Math.sin(c.wingPhase)*(c.active?.72:.46),m=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-d,this.pegasusWingLOuter.rotation.z=-m,this.pegasusWingRInner.rotation.z=d,this.pegasusWingROuter.rotation.z=m,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);for(let h=0;h<this.ballPool.length;h++){let f=this.ballPool[h],g=this.ballShadowPool[h];if(h<e.balls.length){let y=e.balls[h],p=y.z!==void 0&&y.z>.5?y.z:y.pegasusCarry?1.85:9.5*Ft;f.visible=!0,f.material=y.gold||y.pegasusCarry?this.goldBallMat:this.chromeBallMat,f.position.set(rt(y.x),p,ct(y.y)),g.visible=!0,g.position.set(rt(y.x)+p*.18,.03,ct(y.y)+p*.22)}else f.visible=!1,g.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e);for(let h of this.sparks){if(h.life<=0)continue;if(h.life-=t,h.life<=0){h.mesh.visible=!1;continue}h.vy-=12*t,h.mesh.position.x+=h.vx*t,h.mesh.position.y=Math.max(.1,h.mesh.position.y+h.vy*t),h.mesh.position.z+=h.vz*t,h.mesh.rotation.x+=8*t,h.mesh.rotation.y+=6*t;let f=h.life/h.maxLife;h.mesh.material.opacity=f,h.mesh.scale.setScalar(.5+f*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var Jn=zr(Hr()),Fs=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],Ri=Fs[0].length,Ns=Fs.length;function dd({onExit:i}){let e=Wt(null),t=Wt({x:0,y:0,active:!1}),n=Wt({x:0,y:0,active:!1,ox:0,oy:0}),s=Wt({x:0,y:0}),r=Wt(!1),a=Wt(i);a.current=i;let[o,l]=Yi("unknown"),[c,d]=Yi(25);Li(()=>{let p=T=>{if(T.beta==null&&T.gamma==null)return;let _=T.gamma??0,w=T.beta??0;t.current.x=Math.max(-1,Math.min(1,_/22)),t.current.y=Math.max(-1,Math.min(1,(w-45)/22)),t.current.active=!0,l(S=>S==="on"?S:"on")},u=window.DeviceOrientationEvent;return!!u&&typeof u.requestPermission=="function"?l("needs"):u&&window.addEventListener("deviceorientation",p),window.__labOrient=p,()=>window.removeEventListener("deviceorientation",p)},[]);let m=()=>{let p=window.DeviceOrientationEvent;p&&typeof p.requestPermission=="function"?p.requestPermission().then(u=>{if(u==="granted"){let E=window.__labOrient;window.addEventListener("deviceorientation",E),l("on")}else l("denied")}).catch(()=>l("denied")):l("on")};Li(()=>{let p={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},u=new Set,E=()=>{let w=0,S=0;u.forEach(x=>{let M=p[x];M&&(w+=M[0],S+=M[1])}),s.current={x:Math.max(-1,Math.min(1,w)),y:Math.max(-1,Math.min(1,S))}},T=w=>{p[w.code]&&(u.add(w.code),E(),w.preventDefault())},_=w=>{p[w.code]&&(u.delete(w.code),E())};return window.addEventListener("keydown",T),window.addEventListener("keyup",_),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",_)}},[]),Li(()=>{let p=e.current;if(!p)return;let u=p.getContext("2d");if(!u)return;let E={c:1,r:1},T={c:Ri-2,r:Ns-2};for(let z=0;z<Ns;z++)for(let B=0;B<Ri;B++)Fs[z][B]==="S"&&(E={c:B,r:z}),Fs[z][B]==="E"&&(T={c:B,r:z});let _={x:E.c+.5,y:E.r+.5,vx:0,vy:0},w=.27,S=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],x=0,M={x:S[0].x,y:S[0].y,stun:0},R=0,v=performance.now(),N=v,O=25,U=(z,B)=>z<0||B<0||z>=Ri||B>=Ns||Fs[B][z]==="#",$=()=>{let z=Math.floor(_.x-w),B=Math.floor(_.x+w),Z=Math.floor(_.y-w),ee=Math.floor(_.y+w);for(let H=Z;H<=ee;H++)for(let C=z;C<=B;C++){if(!U(C,H))continue;let re=Math.max(C,Math.min(_.x,C+1)),Y=Math.max(H,Math.min(_.y,H+1)),se=_.x-re,K=_.y-Y,Ae=Math.hypot(se,K);if(Ae<w)if(Ae>1e-6){let me=se/Ae,Te=K/Ae;_.x=re+me*w,_.y=Y+Te*w;let Ve=_.vx*me+_.vy*Te;Ve<0&&(_.vx-=1.4*Ve*me,_.vy-=1.4*Ve*Te)}else{let me=_.x-C,Te=C+1-_.x,Ve=_.y-H,V=H+1-_.y,F=Math.min(me,Te,Ve,V);F===me?(_.x=C-w,_.vx=-Math.abs(_.vx)*.4):F===Te?(_.x=C+1+w,_.vx=Math.abs(_.vx)*.4):F===Ve?(_.y=H-w,_.vy=-Math.abs(_.vy)*.4):(_.y=H+1+w,_.vy=Math.abs(_.vy)*.4)}}},I=z=>{r.current||(r.current=!0,a.current(z))},J=z=>{let B=Math.min(.033,Math.max(.001,(z-v)/1e3));v=z;let Z=(z-N)/1e3,ee=Math.max(0,25-Z);Math.ceil(ee)!==O&&(O=Math.ceil(ee),d(O)),ee<=0&&I(!0);let H=0,C=0;t.current.active&&(H+=t.current.x,C+=t.current.y),n.current.active&&(H+=n.current.x,C+=n.current.y),H+=s.current.x,C+=s.current.y,H=Math.max(-1.4,Math.min(1.4,H)),C=Math.max(-1.4,Math.min(1.4,C));let re=9.5;_.vx+=H*re*B,_.vy+=C*re*B;let Y=Math.exp(-2.2*B);_.vx*=Y,_.vy*=Y;let se=Math.hypot(_.vx,_.vy);se>5.5&&(_.vx*=5.5/se,_.vy*=5.5/se);let K=3;for(let oe=0;oe<K;oe++)_.x+=_.vx*B/K,_.y+=_.vy*B/K,$();M.stun>0&&(M.stun-=B);let Ae=S[(x+1)%S.length],me=Ae.x-M.x,Te=Ae.y-M.y,Ve=Math.hypot(me,Te);Ve<.08?x=(x+1)%S.length:(M.x+=me/Ve*1.15*B,M.y+=Te/Ve*1.15*B);let V=Math.hypot(_.x-M.x,_.y-M.y);if(V<.62&&M.stun<=0){let oe=V>1e-4?(_.x-M.x)/V:0,de=V>1e-4?(_.y-M.y)/V:-1;_.vx=oe*4.2,_.vy=de*4.2,M.stun=.8}Math.hypot(_.x-(T.c+.5),_.y-(T.r+.5))<.42&&I(!0);let F=Math.min(window.devicePixelRatio||1,2),ce=p.clientWidth,D=p.clientHeight;(p.width!==Math.floor(ce*F)||p.height!==Math.floor(D*F))&&(p.width=Math.floor(ce*F),p.height=Math.floor(D*F)),u.setTransform(F,0,0,F,0,0),u.fillStyle="#050407",u.fillRect(0,0,ce,D);let P=Math.min((ce-24)/Ri,(D-150)/Ns),Q=(ce-P*Ri)/2,ae=92+Math.max(0,(D-150-P*Ns)/2),j=Z;for(let oe=0;oe<Ns;oe++)for(let de=0;de<Ri;de++){let ve=Q+de*P,Le=ae+oe*P;if(Fs[oe][de]==="#"){let Ge=u.createLinearGradient(ve,Le,ve,Le+P);Ge.addColorStop(0,"#4a4036"),Ge.addColorStop(1,"#241d17"),u.fillStyle=Ge,u.fillRect(ve,Le,P+.5,P+.5),u.strokeStyle="rgba(0,0,0,0.55)",u.lineWidth=1,u.strokeRect(ve+.5,Le+.5,P-1,P-1),u.fillStyle="rgba(255,220,160,0.06)",u.fillRect(ve+2,Le+2,P-4,P*.18)}else u.fillStyle=(oe+de)%2===0?"#1a1512":"#171310",u.fillRect(ve,Le,P+.5,P+.5)}for(let[oe,de]of[[0,2],[Ri-1,4],[0,8],[Ri-1,10],[5,0]]){let ve=Q+(oe+.5)*P,Le=ae+(de+.5)*P,Ge=.75+.25*Math.sin(j*13+oe*2+de),X=u.createRadialGradient(ve,Le,1,ve,Le,P*2.2*Ge);X.addColorStop(0,"rgba(255,170,60,0.55)"),X.addColorStop(1,"rgba(255,120,20,0)"),u.fillStyle=X,u.beginPath(),u.arc(ve,Le,P*2.2*Ge,0,Math.PI*2),u.fill(),u.fillStyle=`rgba(255,${Math.floor(190+40*Ge)},90,0.95)`,u.beginPath(),u.ellipse(ve,Le-2,P*.12,P*.22*Ge,0,0,Math.PI*2),u.fill()}{let oe=Q+(T.c+.5)*P,de=ae+(T.r+.5)*P,ve=.8+.2*Math.sin(j*5),Le=u.createRadialGradient(oe,de,1,oe,de,P*1.1);Le.addColorStop(0,`rgba(255,236,150,${.95*ve})`),Le.addColorStop(.6,"rgba(255,190,60,0.55)"),Le.addColorStop(1,"rgba(255,170,40,0)"),u.fillStyle=Le,u.beginPath(),u.arc(oe,de,P*1.1,0,Math.PI*2),u.fill(),u.strokeStyle="#ffe27a",u.lineWidth=3,u.beginPath(),u.arc(oe,de,P*.38,0,Math.PI*2),u.stroke(),u.save(),u.translate(oe,de),u.rotate(j*1.8),u.strokeStyle="rgba(255,245,200,0.8)",u.lineWidth=2,u.beginPath(),u.arc(0,0,P*.26,0,Math.PI*1.3),u.stroke(),u.restore()}{let oe=Q+M.x*P,de=ae+M.y*P,ve=u.createRadialGradient(oe,de,1,oe,de,P*.7);ve.addColorStop(0,"rgba(10,0,0,0.95)"),ve.addColorStop(.7,"rgba(60,10,10,0.55)"),ve.addColorStop(1,"rgba(80,0,0,0)"),u.fillStyle=ve,u.beginPath(),u.arc(oe,de,P*.7,0,Math.PI*2),u.fill(),u.strokeStyle="rgba(210,180,140,0.75)",u.lineWidth=2.5,u.beginPath(),u.arc(oe-P*.2,de-P*.18,P*.16,Math.PI*.9,Math.PI*1.9),u.stroke(),u.beginPath(),u.arc(oe+P*.2,de-P*.18,P*.16,Math.PI*1.1,Math.PI*2.1),u.stroke(),u.fillStyle=M.stun>0?"#ffaa33":"#ff2a1a",u.beginPath(),u.arc(oe-P*.1,de-P*.05,P*.045,0,Math.PI*2),u.fill(),u.beginPath(),u.arc(oe+P*.1,de-P*.05,P*.045,0,Math.PI*2),u.fill()}{let oe=Q+_.x*P,de=ae+_.y*P,ve=w*P;u.fillStyle="rgba(0,0,0,0.45)",u.beginPath(),u.ellipse(oe+2,de+3,ve,ve*.8,0,0,Math.PI*2),u.fill();let Le=u.createRadialGradient(oe-ve*.35,de-ve*.4,ve*.1,oe,de,ve);Le.addColorStop(0,"#ffffff"),Le.addColorStop(.35,"#f1d59a"),Le.addColorStop(.75,"#b8862f"),Le.addColorStop(1,"#5a3d12"),u.fillStyle=Le,u.beginPath(),u.arc(oe,de,ve,0,Math.PI*2),u.fill()}n.current.active&&(u.strokeStyle="rgba(255,220,140,0.5)",u.lineWidth=2,u.beginPath(),u.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),u.stroke()),R=requestAnimationFrame(J)};return R=requestAnimationFrame(J),()=>cancelAnimationFrame(R)},[]);let h=p=>{p.preventDefault(),p.stopPropagation();try{p.currentTarget.setPointerCapture(p.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:p.clientX,oy:p.clientY}},f=p=>{if(!n.current.active)return;p.stopPropagation();let u=(p.clientX-n.current.ox)/60,E=(p.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,u)),n.current.y=Math.max(-1,Math.min(1,E))},g=p=>{p.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},y={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Jn.jsxs)("div",{onPointerDown:h,onPointerMove:f,onPointerUp:g,onPointerCancel:g,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Jn.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Jn.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Jn.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Jn.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",c,"s"]})]}),(0,Jn.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[o!=="on"&&(0,Jn.jsx)("button",{style:y,onPointerDown:p=>{p.stopPropagation(),m()},children:o==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Jn.jsx)("button",{style:{...y,opacity:.8},onPointerDown:p=>{p.stopPropagation(),r.current||(r.current=!0,a.current(!0))},children:"Escape"})]})]})}var yt=zr(Hr()),Px=hi.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function Ix(i,e){let t=hi[i],n=Px[i],s=Math.max(0,Math.min(n.total,e));for(let a=1;a<n.cum.length;a++)if(s<=n.cum[a]||a===n.cum.length-1){let o=Math.max(1e-4,n.cum[a]-n.cum[a-1]),l=Math.max(0,Math.min(1,(s-n.cum[a-1])/o)),c=t.points3d[a-1],d=t.points3d[a];return{x:c.x+(d.x-c.x)*l,y:c.y+(d.y-c.y)*l,z:c.z+(d.z-c.z)*l,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var Bc=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.065,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(.13,a),l.gain.exponentialRampToValueAtTime(.001,a+.24),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,r),o.gain.setValueAtTime(.14,r),o.gain.exponentialRampToValueAtTime(.001,r+.36),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=(Math.random()*2-1)*Math.exp(-o/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.06,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(.14,a),l.gain.exponentialRampToValueAtTime(.001,a+.25),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let a=Ze[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?a*2:a*.75,n),s.frequency.exponentialRampToValueAtTime(t?a*.55:a*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let a=t+r*.12,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(.14,a),l.gain.exponentialRampToValueAtTime(.001,a+.3),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.32)})}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},pd="wrath_pinball_best_v1";function Hc(){try{let i=window.localStorage.getItem(pd),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function rl(i){try{window.localStorage.setItem(pd,String(Math.floor(i)))}catch{}}function fd(){return{mode:"attract",time:0,score:0,best:Hc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:$n.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:li.map(()=>0),targetDown:ci.map(()=>!1),targetFlash:ci.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:hi.map(()=>0),godFlash:Ze.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function al(i,e,t,n,s,r){let a=s-t,o=r-n,l=a*a+o*o,c=0;return l>1e-6&&(c=Math.max(0,Math.min(1,((i-t)*a+(e-n)*o)/l))),{cx:t+c*a,cy:n+c*o,t:c}}function Lx({hud:i,onStart:e,onSound:t}){let n=Ze[Math.max(0,Math.min(9,i.realm-1))],s="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",r={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,yt.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,yt.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,yt.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:s,flexShrink:0}}),(0,yt.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${n.cssPrimary}44`},children:[(0,yt.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,yt.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,yt.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${n.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,yt.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:s,flexShrink:0}})]}),(0,yt.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,yt.jsxs)("div",{style:{fontFamily:'"Courier New", ui-monospace, monospace',fontSize:11,fontWeight:700,color:"#d9c28a",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?` \xB7 \u2605${i.summits}`:""]}),(0,yt.jsxs)("div",{style:{display:"flex",gap:5,flexShrink:0},children:[(0,yt.jsx)("button",{type:"button",style:r,onClick:e,children:"New"}),(0,yt.jsx)("button",{type:"button",style:r,onClick:t,children:i.sound?"Sound On":"Muted"})]})]}),(0,yt.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${n.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${n.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,yt.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,yt.jsx)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:Math.round(i.score).toLocaleString("en-US")}),(0,yt.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":n.cssPrimary,textShadow:`0 0 7px ${n.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${n.level}/10 ${n.name}`})]}),(0,yt.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,yt.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,yt.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${n.cssPrimary}, ${n.cssAccent})`,boxShadow:`0 0 8px ${n.cssPrimary}`,transition:"width 120ms linear"}})}),(0,yt.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,yt.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,yt.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function Dx(){let i=Wt(null),e=Wt(null),t=Wt(null),n=Wt(fd()),s=Wt(null),r=Wt(!1),a=Wt(new Bc),o=Wt(new Map),l=Wt({L:!1,R:!1}),[c,d]=Yi(!1),[m,h]=Yi({score:0,best:Hc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),f=ln(()=>{let R=n.current,v=l.current.L,N=l.current.R;o.current.forEach($=>{$==="L"&&(v=!0),$==="R"&&(N=!0)}),R.tilted&&(v=!1,N=!1);let O=!1,U=!1;for(let $ of R.flippers){let I=$.side==="L"?v:N;I&&!$.pressed&&(O=!0),!I&&$.pressed&&(U=!0),$.pressed=I}O?a.current.flipper(!0):U&&a.current.flipper(!1)},[]),g=ln(()=>{o.current.clear(),l.current.L=!1,l.current.R=!1;let R=n.current;for(let v of R.flippers)v.pressed=!1},[]),y=ln((R,v,N,O=1.8)=>{let U=n.current;U.bannerText=R,U.bannerSub=v,U.bannerColor=N,U.bannerT=O},[]),p=ln((R=!0)=>{let v=n.current,N={id:v.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};v.balls.push(N),R&&(v.autoLaunchTimer=.42)},[]),u=ln((R=1)=>{let v=n.current,N=!1;for(let O of v.balls)O.shooter&&(O.shooter=!1,O.vy=-(1020+R*240+Math.random()*80),O.vx=-15,N=!0);N&&(v.sisyphusPush=1,v.sisyphusReturn=0,v.plungerPull=0,v.plungerCharging=!1,a.current.launch())},[]),E=ln(()=>{a.current.unlock();let R=Math.max(n.current.best,Hc()),v=fd();v.mode="playing",v.best=R,v.camY=2225,n.current=v,globalThis.__wrathGame=v,p(!0),y("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",Ze[0].cssPrimary,2)},[p,y]),T=ln(R=>{let v=n.current;if(!v.labyrinthActive)return;v.labyrinthActive=!1,v.labyrinthCooldown=12;let N=v.balls.find(O=>O.id===v.labyrinthBallId)??v.balls.find(O=>!O.dead);R&&(v.score+=15e3*v.mult,v.score>v.best&&(v.best=v.score,rl(v.best)),v.labyrinthShield=3,y("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),a.current.labyrinthTone(!0)),N&&(N.x=Zt.x,N.y=Zt.y-6,N.vx=(Math.random()-.5)*60,N.vy=-980,N.stuckT=0,N.stuckX=N.x,N.stuckY=N.y,N.rampCooldown=Math.max(N.rampCooldown,.6)),s.current?.spawnBurst(Zt.x,Zt.y,16769658,22,4.5),v.lightningFlash=.6,d(!1),r.current=!1},[y]),_=ln(()=>{a.current.enabled=!a.current.enabled,a.current.enabled&&a.current.unlock(),h(R=>({...R,sound:a.current.enabled}))},[]),w=ln(R=>{let v=n.current;if(!(v.mode!=="playing"||v.tilted)){v.tiltCount+=1,v.tiltDecay=3.5,v.shakeX=R*10,v.shakeY=-6,v.shakeT=.16;for(let N of v.balls)!N.shooter&&!N.pegasusCarry&&(N.vx+=R*115,N.vy-=75);v.tiltCount>=3?(v.tilted=!0,g(),y("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):y("NUDGE!",v.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[g,y]),S=ln(R=>{let v=n.current,N=v.pegasus;N.cooldown>0||R.pegasusCarry||(N.cooldown=4.5,N.charge+=1,N.active=!0,N.carryBallId=R.id,N.x=R.x,N.y=R.y,N.z=2.6,R.pegasusCarry=!0,R.pegasusTargetY=Math.max(135,R.y-500),R.vx=0,R.vy=-440,a.current.pegasusSwoop(),s.current?.spawnBurst(R.x,R.y,16771189,18,4.5),N.charge>=2?(N.charge=0,v.mult=Math.min(8,v.mult+1),v.score+=5e4*v.mult,v.score>v.best&&(v.best=v.score,rl(v.best)),y("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${v.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(v.score+=2e4*v.mult,v.score>v.best&&(v.best=v.score,rl(v.best)),y("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[y]),x=ln(R=>{R.preventDefault(),a.current.unlock();let v=n.current;if(v.mode==="attract"||v.mode==="gameover"){E();return}let N=i.current;if(!N)return;try{N.setPointerCapture(R.pointerId)}catch{}let O=N.getBoundingClientRect(),U=(R.clientX-O.left)/Math.max(1,O.width),$=(R.clientY-O.top)/Math.max(1,O.height);if(v.balls.some(J=>J.shooter)&&u(1),$<.22){w(U<.5?-1:1);return}let I=U<.5?"L":"R";o.current.set(R.pointerId,I),f()},[E,u,w,f]),M=ln(R=>{o.current.has(R.pointerId)&&(o.current.delete(R.pointerId),f())},[f]);return Li(()=>{let R=U=>{a.current.unlock();let $=n.current;U.code==="ShiftLeft"||U.code==="ArrowLeft"||U.code==="KeyZ"?(l.current.L=!0,f()):U.code==="ShiftRight"||U.code==="ArrowRight"||U.code==="Slash"?(l.current.R=!0,f()):U.code==="Space"||U.code==="Enter"?$.mode!=="playing"?E():u(1):U.code==="KeyX"?w(-1):U.code==="Period"&&w(1)},v=U=>{U.code==="ShiftLeft"||U.code==="ArrowLeft"||U.code==="KeyZ"?(l.current.L=!1,f()):(U.code==="ShiftRight"||U.code==="ArrowRight"||U.code==="Slash")&&(l.current.R=!1,f())},N=U=>{U.touches.length===0&&(o.current.clear(),f())},O=()=>{document.hidden&&g()};return window.addEventListener("keydown",R),window.addEventListener("keyup",v),window.addEventListener("blur",g),window.addEventListener("touchend",N,{passive:!0}),window.addEventListener("touchcancel",g,{passive:!0}),document.addEventListener("visibilitychange",O),()=>{window.removeEventListener("keydown",R),window.removeEventListener("keyup",v),window.removeEventListener("blur",g),window.removeEventListener("touchend",N),window.removeEventListener("touchcancel",g),document.removeEventListener("visibilitychange",O)}},[f,g,E,u,w]),Li(()=>{let R=e.current,v=t.current,N=i.current;if(!R||!v||!N)return;let O=null;try{O=new il(R),s.current=O,globalThis.__wrathWebGL=!0}catch(H){console.error("WebGL init failed:",H),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let U=new ResizeObserver(()=>{let H=N.getBoundingClientRect(),C=Math.max(1,Math.floor(H.width)),re=Math.max(1,Math.floor(H.height));O?.resize(C,re);let Y=Math.min(window.devicePixelRatio||1,2);v.width=Math.floor(C*Y),v.height=Math.floor(re*Y)});U.observe(N);let $=0,I=performance.now(),J=0,z=H=>{let C=n.current;C.score+=H*C.mult,C.score>C.best&&(C.best=C.score,rl(C.best))},B=H=>{let C=n.current;C.time+=H;for(let V=0;V<C.bumperFlash.length;V++)C.bumperFlash[V]=Math.max(0,C.bumperFlash[V]-H*4.5);for(let V=0;V<C.targetFlash.length;V++)C.targetFlash[V]=Math.max(0,C.targetFlash[V]-H*4);for(let V=0;V<C.slingFlash.length;V++)C.slingFlash[V]=Math.max(0,C.slingFlash[V]-H*5);for(let V=0;V<C.checkpointFlash.length;V++)C.checkpointFlash[V]=Math.max(0,C.checkpointFlash[V]-H*3);for(let V=0;V<C.checkpointCooldown.length;V++)C.checkpointCooldown[V]=Math.max(0,C.checkpointCooldown[V]-H);for(let V=0;V<C.rampFlash.length;V++)C.rampFlash[V]=Math.max(0,C.rampFlash[V]-H*2.2);for(let V=0;V<C.godFlash.length;V++)C.godFlash[V]=Math.max(0,C.godFlash[V]-H*2.8);if(C.lightningFlash=Math.max(0,C.lightningFlash-H*1.4),C.realmFlash=Math.max(0,C.realmFlash-H*1.8),C.bannerT>0&&(C.bannerT=Math.max(0,C.bannerT-H)),C.pegasus.cooldown>0&&(C.pegasus.cooldown=Math.max(0,C.pegasus.cooldown-H)),C.shakeT>0&&(C.shakeT=Math.max(0,C.shakeT-H),C.shakeT<=0&&(C.shakeX=0,C.shakeY=0)),C.tiltDecay>0&&(C.tiltDecay-=H,C.tiltDecay<=0&&(C.tiltCount=Math.max(0,C.tiltCount-1))),C.mode==="attract"){let V=(Math.sin(C.time*.28-Math.PI*.5)+1)*.5;C.camY=2160-V*1780,C.activeRealm=Vr(C.camY).level,C.pegasus.wingPhase+=H*7.2,C.pegasus.x=197+Math.sin(C.time*.9)*115,C.pegasus.y=C.camY-120+Math.cos(C.time*1.1)*45,C.pegasus.z=3.6+Math.sin(C.time*2.2)*.45,C.pegasus.heading=Math.cos(C.time*.9)*.42;return}if(C.autoLaunchTimer>0&&(C.autoLaunchTimer-=H,C.plungerPull=Math.min(1,(.42-C.autoLaunchTimer)*2.4),C.autoLaunchTimer<=0&&u(1)),C.labyrinthActive){C.labyrinthTime+=H;return}let re=8,Y=H/re,se=570;for(let V=0;V<re;V++){for(let F=0;F<C.flippers.length;F++){let ce=C.flippers[F],D=$n[F];ce.prevAngle=ce.angle;let P=ce.pressed?D.upAngle:D.restAngle,Q=ce.pressed?25:14,ae=P-ce.angle,j=Q*Y;Math.abs(ae)<=j?ce.angle=P:ce.angle+=Math.sign(ae)*j,ce.omega=(ce.angle-ce.prevAngle)/Y}for(let F of C.balls){if(F.dead)continue;if(F.pegasusCarry){F.x+=(197-F.x)*Math.min(1,Y*6),F.y-=520*Y,F.vx=0,F.vy=-520,C.pegasus.x=F.x,C.pegasus.y=F.y-10,C.pegasus.z=3.2,C.pegasus.heading=0,F.y<=F.pegasusTargetY&&(F.pegasusCarry=!1,F.vy=-260,F.vx=(Math.random()-.5)*90,C.pegasus.active=!1,C.pegasus.carryBallId=null,O?.spawnBurst(F.x,F.y,16771189,16,4));continue}if(F.rampId!==null){let D=hi[F.rampId];F.rampDist+=D.speed*Y;let P=Ix(F.rampId,F.rampDist);F.x=P.x,F.y=P.y,F.z=P.z,F.vx=0,F.vy=D.kind==="climb"?-D.speed:D.speed,C.rampFlash[F.rampId]=Math.max(C.rampFlash[F.rampId],.85),V===0&&Math.random()<.4&&O?.spawnBurst(F.x,F.y,D.color,1,2),P.done&&(F.rampId=null,F.rampDist=0,F.z=0,F.vx=D.exitVx,F.vy=D.exitVy,F.rampCooldown=1.2,O?.spawnBurst(F.x,F.y,D.color,10,3));continue}if(F.rampCooldown>0&&(F.rampCooldown=Math.max(0,F.rampCooldown-Y)),F.z=0,F.shooter){F.x=776*.5,F.y=2436,F.vx=0,F.vy=0;continue}F.vy+=se*Y;let ce=Math.hypot(F.vx,F.vy);if(ce>1380){let D=1380/ce;F.vx*=D,F.vy*=D}if(F.x+=F.vx*Y,F.y+=F.vy*Y,F.rampCooldown<=0){for(let D of hi){let P=F.x-D.mouthX,Q=F.y-D.mouthY;if(P*P+Q*Q<=D.mouthR*D.mouthR&&(D.minVy===0?Math.hypot(F.vx,F.vy)>=90:F.vy<=D.minVy)){F.rampId=D.id,F.rampDist=0,C.rampFlash[D.id]=1,z(D.points),a.current.rampRide(D.kind),O?.spawnBurst(D.mouthX,D.mouthY,D.color,12,3.5),y(D.name,D.subtitle,D.cssColor,2);break}}if(F.rampId!==null)continue}if(C.labyrinthCooldown<=0&&!C.labyrinthActive&&Math.hypot(F.x-Zt.x,F.y-Zt.y)<Zt.r+9.5*.4){C.labyrinthActive=!0,C.labyrinthBallId=F.id,C.labyrinthTime=0,F.vx=0,F.vy=0,F.x=Zt.x,F.y=Zt.y,a.current.labyrinthTone(!1),O?.spawnBurst(Zt.x,Zt.y,13935671,18,3.5),y("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2);continue}for(let D of Xr)Math.abs(F.x-D.x)<D.w*.5+9.5*.5&&Math.abs(F.y-D.y)<D.h*.5&&(F.vy=Math.min(F.vy-1800*Y,D.vy),F.vx+=D.vx*Y*4,V===0&&Math.random()<.35&&O?.spawnBurst(F.x,F.y,Ze[D.realm-1].primary,2,2.2));for(let D=0;D<Os.length;D++){let P=Os[D];F.y<P.y-165&&F.vy<-80&&!C.checkpointArmed[D]&&C.checkpointCooldown[D]<=0&&(C.checkpointArmed[D]=!0,C.checkpointFlash[D]=.8),C.checkpointArmed[D]&&F.vy>0&&F.x>=P.x1-9.5&&F.x<=P.x2+9.5&&F.y+9.5>=P.y-6&&F.y-9.5<=P.y+10&&(F.y=P.y-9.5-6,F.vy=-Math.max(460,Math.abs(F.vy)*.85),F.vx+=(Math.random()-.5)*110,C.checkpointArmed[D]=!1,C.checkpointCooldown[D]=4,C.checkpointFlash[D]=1,z(2500),a.current.bumper(420),O?.spawnBurst(F.x,P.y,Ze[P.realm-1].primary,10,3))}for(let D of Wr){let{cx:P,cy:Q}=al(F.x,F.y,D.x1,D.y1,D.x2,D.y2),ae=F.x-P,j=F.y-Q,oe=Math.hypot(ae,j);if(oe<9.5&&oe>1e-5){let de=ae/oe,ve=j/oe;F.x=P+de*9.5,F.y=Q+ve*9.5;let Le=F.vx*de+F.vy*ve;if(Le<0){let Ge=D.rest??.55;F.vx-=(1+Ge)*Le*de,F.vy-=(1+Ge)*Le*ve,D.sling&&D.slingId!==void 0&&Math.abs(Le)>65&&(F.vx+=de*380,F.vy+=ve*380-110,C.slingFlash[D.slingId]=1,z(1200),a.current.bumper(310),O?.spawnBurst(P,Q,Ze[C.activeRealm-1].primary,6,2.5))}}}for(let D=0;D<C.flippers.length;D++){let P=$n[D],Q=C.flippers[D],ae=P.px+Math.cos(Q.angle)*P.len,j=P.py+Math.sin(Q.angle)*P.len,{cx:oe,cy:de,t:ve}=al(F.x,F.y,P.px,P.py,ae,j),Le=P.rBase+(P.rTip-P.rBase)*ve,Ge=9.5+Le,X=F.x-oe,vt=F.y-de,tt=Math.hypot(X,vt);if(tt<Ge&&tt>1e-5){let ht=X/tt,Me=vt/tt;F.x=oe+ht*(Ge+.3),F.y=de+Me*(Ge+.3);let Mt=oe-P.px,ze=de-P.py,$e=-Q.omega*ze,L=Q.omega*Mt,b=F.vx-$e,te=F.vy-L,ge=b*ht+te*Me,pe=Q.pressed&&Math.abs(Q.omega)<1.5&&Math.abs(Q.angle-P.upAngle)<.06&&Me<-.2;if(ge<0){let Ee=Math.abs(Q.omega)>2?.85:.42;if(pe&&(Ee=.1),F.vx-=(1+Ee)*ge*ht,F.vy-=(1+Ee)*ge*Me,P.side==="L"&&Q.omega<-4||P.side==="R"&&Q.omega>4){let we=230+ve*290;F.vx+=ht*we*.55,F.vy=Math.min(F.vy-we*.88,-680-ve*340)}else ve<.25&&Math.hypot(F.vx,F.vy)<95&&!Q.pressed&&(F.vx+=(P.side==="L"?1:-1)*55)}if(pe){let Ee=Math.cos(Q.angle),we=Math.sin(Q.angle),he=F.vx*Ee+F.vy*we;Math.abs(he)<260&&(F.vx-=Ee*he*.16,F.vy-=we*he*.16)}}}for(let D=0;D<li.length;D++){let P=li[D],Q=F.x-P.x,ae=F.y-P.y,j=Math.hypot(Q,ae),oe=9.5+P.r;if(j<oe&&j>1e-5){let de=Q/j,ve=ae/j;F.x=P.x+de*(oe+.5),F.y=P.y+ve*(oe+.5),F.vx=de*P.kick,F.vy=ve*P.kick-(P.kind==="anvil"?210:75),C.bumperFlash[D]=1,C.godFlash[P.realm-1]=1,z(P.points),a.current.bumper(Ze[P.realm-1].noteHz*1.4),O?.spawnBurst(P.x+de*P.r,P.y+ve*P.r,Ze[P.realm-1].primary,8,3.2),D===Bs&&(z(2500),C.prometheusFlash=1,C.prometheusPeck=1,a.current.eagleSquawk(),O?.spawnBurst(P.x,P.y-10,16761418,14,3.6),y("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let D=0;D<ci.length;D++){let P=ci[D];if(P.kind==="drop"&&C.targetDown[D])continue;let Q=Math.max(P.w,P.h)*.48,ae=Math.min(P.w,P.h)*.5,j=P.w>P.h,oe=j?Math.cos(P.angle):-Math.sin(P.angle),de=j?Math.sin(P.angle):Math.cos(P.angle),{cx:ve,cy:Le}=al(F.x,F.y,P.x-oe*Q,P.y-de*Q,P.x+oe*Q,P.y+de*Q),Ge=F.x-ve,X=F.y-Le,vt=ae+9.5;if(Ge*Ge+X*X<vt*vt){let tt=Math.max(1e-4,Math.hypot(Ge,X)),ht=Ge/tt,Me=X/tt;if(P.x<90&&ht<.25?(ht=.92,Me=Me*.35):P.x>300&&ht>-.25&&(ht=-.92,Me=Me*.35),F.x=ve+ht*(vt+.8),F.y=Le+Me*(vt+.8),F.vx=ht*420,F.vy=Me*420,C.targetFlash[D]=1,z(P.points),P.kind==="pegasus")S(F);else if(P.kind==="crown")C.summits+=1,C.mult=Math.min(8,C.mult+1),C.lightningFlash=1,C.realmFlash=1,a.current.zeusThunder(),O?.spawnBurst(P.x,P.y,16771189,24,5.5),y("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*C.mult).toLocaleString()} \xB7 ${C.mult}X`,"#ffe97d",3),C.godFlash[9]=1,F.gold=!0,F.vx=220,F.vy=180;else if(P.kind==="shield")C.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(Ze[7].noteHz),O?.spawnBurst(P.x,P.y,Ze[7].primary,12,3.5),y("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",Ze[7].cssPrimary,1.8);else if(P.kind==="drop"){C.targetDown[D]=!0,a.current.bumper(Ze[P.realm-1].noteHz*1.8),O?.spawnBurst(P.x,P.y,Ze[P.realm-1].primary,10,3);let Mt=ci.map((ze,$e)=>({d:ze,idx:$e})).filter(ze=>ze.d.kind==="drop"&&ze.d.realm===P.realm);Mt.every(ze=>C.targetDown[ze.idx])&&(z(25e3),y(`${Ze[P.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",Ze[P.realm-1].cssPrimary,1.6),Mt.forEach(ze=>C.targetDown[ze.idx]=!1))}}}F.x<22+9.5&&(F.x=22+9.5,F.vx=Math.abs(F.vx)*.6),F.x>404-9.5&&(F.x=404-9.5,F.vx=-Math.abs(F.vx)*.6),F.y<24&&(F.y=24,F.vy=Math.abs(F.vy)*.6),F.y>2535&&(F.dead=!0)}}for(let V of C.balls){let F=!1;for(let ce=0;ce<C.flippers.length&&!F;ce++){let D=C.flippers[ce];if(!D.pressed)continue;let P=$n[ce],Q=P.px+Math.cos(D.angle)*P.len,ae=P.py+Math.sin(D.angle)*P.len,{cx:j,cy:oe}=al(V.x,V.y,P.px,P.py,Q,ae);(Math.hypot(V.x-j,V.y-oe)<55||Math.hypot(V.x-P.px,V.y-P.py)<55)&&(F=!0)}if(F||V.dead||V.shooter||V.pegasusCarry||V.rampId!==null||C.labyrinthActive){V.stuckT=0,V.stuckX=V.x,V.stuckY=V.y,V.boxT=0,V.boxMinX=V.boxMaxX=V.x,V.boxMinY=V.boxMaxY=V.y;continue}if(Math.hypot(V.x-V.stuckX,V.y-V.stuckY)>32?(V.stuckX=V.x,V.stuckY=V.y,V.stuckT=0):V.stuckT+=H,V.stuckT>=.9){let ce=V.x<197?1:-1,D=!1;for(let P of $n)Math.abs(V.y-(P.py-8))<26&&Math.abs(V.x-P.px)<92&&Math.abs(V.x-P.px)>8&&(P.side==="L"?V.x<P.px:V.x>P.px)&&(D=!0);if(D){let P=$n.find(Q=>Math.abs(V.y-(Q.py-8))<26&&Math.abs(V.x-Q.px)<92&&(Q.side==="L"?V.x<Q.px:V.x>Q.px));P&&(V.x=P.side==="L"?P.px+44:P.px-44,V.y=P.py+34),V.vx=ce*200,V.vy=220}else V.x=Math.max(22+9.5+10,Math.min(372-9.5-10,V.x+ce*14)),V.y=Math.max(55,V.y-8),V.vx=ce*280,V.vy=-260;V.stuckT=0,V.stuckX=V.x,V.stuckY=V.y,V.boxT=0,V.boxMinX=V.boxMaxX=V.x,V.boxMinY=V.boxMaxY=V.y,O?.spawnBurst(V.x,V.y,Ze[C.activeRealm-1].primary,6,2.2)}}C.sisyphusPush>0?(C.sisyphusPush=Math.max(0,C.sisyphusPush-H*2.6),C.sisyphusPush===0&&(C.sisyphusReturn=1)):C.sisyphusReturn>0&&(C.sisyphusReturn=Math.max(0,C.sisyphusReturn-H*.55)),C.prometheusFlash=Math.max(0,C.prometheusFlash-H*1.6),C.prometheusPeck=Math.max(0,C.prometheusPeck-H*1.2),C.labyrinthCooldown>0&&(C.labyrinthCooldown=Math.max(0,C.labyrinthCooldown-H)),C.labyrinthShield>0&&(C.labyrinthShield=Math.max(0,C.labyrinthShield-H));let K=C.godAttack,Ae=C.balls.find(V=>!V.dead&&!V.shooter),me=C.balls.find(V=>!V.dead&&!V.shooter&&!V.pegasusCarry&&V.rampId===null);if(!C.labyrinthActive){if(K.phase==="idle"){if(Ae&&(K.cooldown-=H,K.cooldown<=0)){let V=me??Ae,F=Vr(V.y).level,ce=Yr[F-1],D=Ze[F-1];K.level=F,K.phase="charge",K.dur=.75,K.timer=K.dur,K.originX=ce.x,K.originY=ce.y,K.targetX=Math.max(58,Math.min(336,V.x)),K.targetY=Math.max(D.yTop+45,Math.min(D.yBot-45,V.y)),K.projX=ce.x,K.projY=K.targetY,K.hitApplied=!1,C.godFlash[F-1]=1,a.current.godPower(F,!1),y(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][F-1],`${D.name} CHARGES POWER\u2026`,D.cssPrimary,1.1)}}else if(K.phase==="charge")K.timer-=H,C.godFlash[K.level-1]=1,K.timer<=0&&(K.phase="fire",K.dur=K.level===8?1.8:1.2,K.timer=K.dur,K.hitApplied=!1,a.current.godPower(K.level,!0),O?.spawnBurst(K.originX,K.originY,Ze[K.level-1].primary,14,3.5),K.level===7&&(C.shakeX=8,C.shakeY=6,C.shakeT=.24),K.level===10&&(C.lightningFlash=.95),y(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][K.level-1],`${Ze[K.level-1].name} ATTACKS \u2014 DODGE!`,Ze[K.level-1].cssAccent,1.4));else if(K.phase==="fire"){K.timer-=H;let V=Math.max(0,Math.min(1,1-K.timer/K.dur));C.godFlash[K.level-1]=Math.max(C.godFlash[K.level-1],.85);let ce=C.labyrinthShield>0?void 0:me;if(K.level===2||K.level===4||K.level===6)K.projX=390-V*380,K.projY=K.targetY,ce&&!K.hitApplied&&Math.abs(ce.x-K.projX)<34&&Math.abs(ce.y-K.projY)<(K.level===6?32:85)&&(K.hitApplied=!0,ce.vx-=250,ce.vy+=K.level===6?140:40,O?.spawnBurst(ce.x,ce.y,Ze[K.level-1].primary,12,2.8));else if(K.level===5)K.projX=K.targetX,K.projY=K.targetY,ce&&!K.hitApplied&&V<.55&&Math.abs(ce.y-K.targetY)<34&&(K.hitApplied=!0,ce.vx+=230,ce.vy-=90,O?.spawnBurst(ce.x,ce.y,Ze[4].primary,12,2.8));else if(K.level===1)ce&&ce.y>2200&&(ce.vy+=240*H);else if(K.level===3||K.level===7){let D=30+V*180;if(ce&&!K.hitApplied&&Math.hypot(ce.x-K.targetX,ce.y-K.targetY)<D){K.hitApplied=!0;let P=ce.x<197?1:-1;ce.vx+=P*200,ce.vy+=K.level===3?120:-130}}else if(K.level===8)ce&&ce.vy<0&&ce.x>=136&&ce.x<=258&&Math.abs(ce.y-525)<16&&(ce.y=542,ce.vy=Math.abs(ce.vy)*.75+140,ce.vx+=(ce.x<197?-1:1)*140,O?.spawnBurst(ce.x,525,Ze[7].primary,8,2.5));else if(K.level===9){if(ce&&Math.hypot(ce.x-K.targetX,ce.y-K.targetY)<130){let D=Math.atan2(ce.y-K.targetY,ce.x-K.targetX)+Math.PI*.5;ce.vx+=Math.cos(D)*300*H,ce.vy+=Math.sin(D)*220*H}}else K.level===10&&ce&&!K.hitApplied&&V<.35&&Math.hypot(ce.x-K.targetX,ce.y-K.targetY)<62&&(K.hitApplied=!0,ce.vy=Math.max(ce.vy+320,300),ce.vx+=(Math.random()-.5)*180,O?.spawnBurst(ce.x,ce.y,16771189,18,4.2));K.timer<=0&&(K.phase="idle",K.level=0,K.cooldown=1.55+Math.random()*1)}}let Te=C.balls.filter(V=>!V.dead);Te.length<C.balls.length&&(C.balls=Te,C.balls.length===0&&(a.current.drain(),C.tilted=!1,C.tiltCount=0,C.ballNum<C.maxBalls?(C.ballNum+=1,p(!0),y(`BALL ${C.ballNum} OF ${C.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(C.mode="gameover",y("GAME OVER",`FINAL SCORE ${Math.round(C.score).toLocaleString("en-US")}`,"#ff7b54",6))));let Ve=C.camY;if(C.balls.length>0){let V=2500;for(let ce of C.balls)ce.y<V&&(V=ce.y);Ve=Math.max(320,Math.min(2235,V-100));let F=Vr(V);if(F.level!==C.activeRealm){let ce=F.level>C.activeRealm;C.activeRealm=F.level,ce&&(C.realmFlash=1,F.level===10?(C.lightningFlash=.9,a.current.zeusThunder()):a.current.realmUp(F.noteHz),F.level>C.highestRealm&&(C.highestRealm=F.level,z(F.level*5e3)),y(`LVL ${F.level} \xB7 ${F.name}`,F.title,F.cssPrimary,1.7))}}if(C.camY+=(Ve-C.camY)*Math.min(1,H*6.8),C.pegasus.wingPhase+=H*(C.pegasus.active?15:6.5),!C.pegasus.active){let V=197+Math.sin(C.time*.85)*125,F=Math.max(150,C.camY-210+Math.cos(C.time*1.05)*40);C.pegasus.x+=(V-C.pegasus.x)*Math.min(1,H*3),C.pegasus.y+=(F-C.pegasus.y)*Math.min(1,H*3),C.pegasus.z=3.8+Math.sin(C.time*2.4)*.45,C.pegasus.heading=Math.cos(C.time*.85)*.45}},Z=()=>{let H=v.getContext("2d");if(!H)return;let C=v.width,re=v.height,Y=Math.min(window.devicePixelRatio||1,2);H.clearRect(0,0,C,re);let se=n.current,K=Ze[Math.max(0,Math.min(9,se.activeRealm-1))],Ae=C-16*Y,me=26*Y,Te=re-30*Y,Ve=Math.max(60,Te-me);H.save(),H.fillStyle="rgba(8, 10, 18, 0.62)",H.strokeStyle="rgba(218, 180, 92, 0.45)",H.lineWidth=1*Y,H.beginPath(),H.roundRect(Ae-8*Y,me-8*Y,16*Y,Ve+16*Y,8*Y),H.fill(),H.stroke();for(let V=0;V<10;V++){let F=1-V/9,ce=me+F*Ve,D=se.activeRealm===V+1;H.fillStyle=D?Ze[V].cssPrimary:"rgba(255,255,255,0.28)",H.beginPath(),H.arc(Ae,ce,(D?4.2:2.3)*Y,0,Math.PI*2),H.fill()}if(se.balls.length>0){let V=2500;for(let D of se.balls)D.y<V&&(V=D.y);let F=Math.max(0,Math.min(1,V/2500)),ce=me+F*Ve;H.fillStyle="#ffffff",H.shadowColor=K.cssPrimary,H.shadowBlur=8*Y,H.beginPath(),H.arc(Ae,ce,3.6*Y,0,Math.PI*2),H.fill(),H.shadowBlur=0}if(H.restore(),se.bannerT>0&&se.bannerText){let V=Math.min(1,se.bannerT*1.8);H.save(),H.globalAlpha=V;let F=re*.19;H.fillStyle="rgba(8, 9, 16, 0.78)",H.strokeStyle=se.bannerColor,H.lineWidth=1.6*Y;let ce=Math.min(C-44*Y,300*Y),D=48*Y;H.beginPath(),H.roundRect((C-ce)*.5,F-D*.5,ce,D,10*Y),H.fill(),H.stroke(),H.textAlign="center",H.textBaseline="middle",H.fillStyle=se.bannerColor,H.font=`900 ${15*Y}px Georgia, serif`,H.fillText(se.bannerText,C*.5,F-8*Y),H.fillStyle="#f4ebd0",H.font=`700 ${10.5*Y}px "Helvetica Neue", Arial, sans-serif`,H.fillText(se.bannerSub,C*.5,F+11*Y),H.restore()}if(se.mode==="attract"||se.mode==="gameover"){H.save();let V=re*.78,F=.78+.22*Math.sin(se.time*5.2);H.globalAlpha=F,H.fillStyle="rgba(10, 10, 18, 0.82)",H.strokeStyle="#f0c869",H.lineWidth=1.8*Y;let ce=Math.min(C-48*Y,286*Y),D=58*Y;H.beginPath(),H.roundRect((C-ce)*.5,V-D*.5,ce,D,12*Y),H.fill(),H.stroke(),H.textAlign="center",H.textBaseline="middle",H.fillStyle="#ffe89e",H.font=`900 ${15*Y}px Georgia, serif`,H.fillText(se.mode==="gameover"?"TAP TO CLIMB AGAIN":"TAP TO CLIMB OLYMPUS",C*.5,V-10*Y),H.fillStyle="#cbd6e8",H.font=`600 ${10.5*Y}px "Helvetica Neue", Arial, sans-serif`,H.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",C*.5,V+12*Y),H.restore()}},ee=H=>{let C=Math.min(.033,Math.max(.001,(H-I)/1e3));I=H,B(C);let re=n.current,Y={time:re.time,activeRealm:re.activeRealm,camY:re.camY,balls:re.balls,flippers:re.flippers,bumperFlash:re.bumperFlash,targetDown:re.targetDown,targetFlash:re.targetFlash,slingFlash:re.slingFlash,checkpointArmed:re.checkpointArmed,checkpointFlash:re.checkpointFlash,rampFlash:re.rampFlash,godFlash:re.godFlash,godAttack:{level:re.godAttack.level,phase:re.godAttack.phase,progress:re.godAttack.dur>0?Math.max(0,Math.min(1,1-re.godAttack.timer/re.godAttack.dur)):0,originX:re.godAttack.originX,originY:re.godAttack.originY,targetX:re.godAttack.targetX,targetY:re.godAttack.targetY,projX:re.godAttack.projX,projY:re.godAttack.projY},pegasus:re.pegasus,plungerPull:re.plungerPull,sisyphusPush:re.sisyphusPush,sisyphusReturn:re.sisyphusReturn,prometheusFlash:re.prometheusFlash,prometheusPeck:re.prometheusPeck,labyrinthActive:re.labyrinthActive,labyrinthCooldown:re.labyrinthCooldown,labyrinthShield:re.labyrinthShield,shooterWaiting:re.balls.some(se=>se.shooter),lightningFlash:re.lightningFlash,realmFlash:re.realmFlash,shakeX:re.shakeX,shakeY:re.shakeY};if(O?.render(Y,C),Z(),re.labyrinthActive!==r.current&&(r.current=re.labyrinthActive,d(re.labyrinthActive)),J+=C,J>=.08){J=0;let se=re.camY;re.balls.length>0&&(se=Math.min(...re.balls.map(Ae=>Ae.y)));let K=Math.round((2500-se)/2500*100);h({score:re.score,best:re.best,ballNum:re.ballNum,maxBalls:re.maxBalls,realm:re.activeRealm,altitude:K,pegasusCharge:re.pegasus.charge,pegasusActive:re.pegasus.active,summits:re.summits,mult:re.mult,mode:re.mode,tilted:re.tilted,sound:a.current.enabled})}$=requestAnimationFrame(ee)};return $=requestAnimationFrame(ee),()=>{cancelAnimationFrame($),U.disconnect(),O?.dispose(),s.current=null}},[u,p,S,y]),(0,yt.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[(0,yt.jsx)(Lx,{hud:m,onStart:E,onSound:_}),(0,yt.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:x,onPointerUp:M,onPointerCancel:M,onLostPointerCapture:M,onContextMenu:R=>R.preventDefault(),children:[(0,yt.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,yt.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}})]}),c&&(0,yt.jsx)(dd,{onExit:T})]})}export{Dx as default};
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
