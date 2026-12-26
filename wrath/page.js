var Cd=Object.create;var ih=Object.defineProperty;var Pd=Object.getOwnPropertyDescriptor;var Id=Object.getOwnPropertyNames;var Ld=Object.getPrototypeOf,Dd=Object.prototype.hasOwnProperty;var sh=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Nd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Id(e))!Dd.call(i,s)&&s!==t&&ih(i,s,{get:()=>e[s],enumerable:!(n=Pd(e,s))||n.enumerable});return i};var Yr=(i,e,t)=>(t=i!=null?Cd(Ld(i)):{},Nd(e||!i||!i.__esModule?ih(t,"default",{value:i,enumerable:!0}):t,i));var _d=sh(hl=>{"use strict";var zx=Symbol.for("react.transitional.element"),Vx=Symbol.for("react.fragment");function yd(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:zx,type:i,key:n,ref:e!==void 0?e:null,props:t}}hl.Fragment=Vx;hl.jsx=yd;hl.jsxs=yd});var Vr=sh((kE,Md)=>{"use strict";Md.exports=_d()});var Jx=globalThis.Audio,$x=globalThis.Avatar,Kx=globalThis.AvatarStack,Qx=globalThis.Await,jx=globalThis.BackToTop,ey=globalThis.Bars,ty=globalThis.BulletList,ny=globalThis.Button,iy=globalThis.CalendarHeatmap,sy=globalThis.Callout,ry=globalThis.CardCarousel,ay=globalThis.CardGrid,oy=globalThis.Checkbox,ly=globalThis.Checklist,cy=globalThis.CodeBlock,hy=globalThis.ColumnSeries,uy=globalThis.Columns,dy=globalThis.Confirm,fy=globalThis.ConfirmButton,py=globalThis.DayView,my=globalThis.Diagram,gy=globalThis.Divider,xy=globalThis.Equation,yy=globalThis.Floating,_y=globalThis.Footnote,My=globalThis.Frac,vy=globalThis.Fragment,Ey=globalThis.Gallery,by=globalThis.Grid,Sy=globalThis.Heatmap,Ty=globalThis.Image,wy=globalThis.Input,Ry=globalThis.Legend,Ay=globalThis.LineChart,Cy=globalThis.LinkButton,Py=globalThis.LinkCards,Iy=globalThis.MapView,Ly=globalThis.Matrix2x2,Dy=globalThis.Metrics,Ny=globalThis.MonthView,Fy=globalThis.NumberedList,Uy=globalThis.Page,Hy=globalThis.PageHero,By=globalThis.PageMeta,Oy=globalThis.Paren,Gy=globalThis.PhotoStrip,ky=globalThis.Pie,zy=globalThis.Pow,Vy=globalThis.ProductCard,Wy=globalThis.ProductRows,Xy=globalThis.Properties,Yy=globalThis.ProsCons,qy=globalThis.Quote,Zy=globalThis.RatingSummary,Jy=globalThis.ReplyButton,$y=globalThis.Rows,Ky=globalThis.Scatter,Qy=globalThis.Section,jy=globalThis.Segmented,e_=globalThis.Select,t_=globalThis.Sequence,n_=globalThis.SourceStamp,i_=globalThis.Sqrt,s_=globalThis.StackedBars,r_=globalThis.Stamp,a_=globalThis.Status,o_=globalThis.Stepper,l_=globalThis.Steps,c_=globalThis.Suggestions,h_=globalThis.Sum,u_=globalThis.SvgArrow,d_=globalThis.Table,f_=globalThis.TableOfContents,p_=globalThis.Text,m_=globalThis.TextLink,g_=globalThis.Toggle,x_=globalThis.Venn,y_=globalThis.Video,__=globalThis.WatchCard,M_=globalThis.WeekView,v_=globalThis.YearInReview,E_=globalThis.computeDAGLayout,b_=globalThis.definePage,S_=globalThis.refreshSources,hn=globalThis.useCallback,Oi=globalThis.useEffect,T_=globalThis.useGrokTheme,w_=globalThis.useMemo,R_=globalThis.useReducer,Zt=globalThis.useRef,A_=globalThis.useSource,es=globalThis.useState;var Ze=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2250,yBot:2500,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2e3,yBot:2250,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:1750,yBot:2e3,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1500,yBot:1750,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1250,yBot:1500,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1e3,yBot:1250,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:750,yBot:1e3,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:500,yBot:750,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:250,yBot:500,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:250,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function qr(i){let e=Math.max(0,Math.min(9,Math.floor((2500-Math.max(1,Math.min(2499,i)))/250)));return Ze[e]}var ei=[{id:0,tier:1,side:"L",px:122,py:2390,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:2390,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:1930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:1930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1430,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1430,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:930,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:930,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:440,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:440,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Ws=[{id:0,tier:2,x1:164,x2:230,y:1986,realm:3},{id:1,tier:3,x1:164,x2:230,y:1486,realm:5},{id:2,tier:4,x1:164,x2:230,y:986,realm:7},{id:3,tier:5,x1:164,x2:230,y:496,realm:9}];function rh(i,e,t,n,s,r,a="outer"){let o=[];for(let l=0;l<r;l++){let c=n+(s-n)*(l/r),u=n+(s-n)*((l+1)/r);o.push({x1:i+Math.cos(c)*t,y1:e+Math.sin(c)*t,x2:i+Math.cos(u)*t,y2:e+Math.sin(u)*t,rest:.5,kind:a})}return o}var Zr=[...rh(197,185,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:185,x2:22,y2:2306,rest:.5,kind:"outer"},{x1:22,y1:2306,x2:118,y2:2380,rest:.42,kind:"guide"},{x1:372,y1:185,x2:372,y2:2048,rest:.5,kind:"outer"},...rh(372,2092,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2092,x2:404,y2:2476,rest:.4,kind:"lane"},{x1:372,y1:2476,x2:404,y2:2476,rest:.3,kind:"lane"},{x1:372,y1:2135,x2:372,y2:2476,rest:.45,kind:"lane"},{x1:372,y1:2306,x2:276,y2:2380,rest:.42,kind:"guide"},{x1:66,y1:2208,x2:66,y2:2266,rest:.55,kind:"sling"},{x1:66,y1:2266,x2:108,y2:2292,rest:.55,kind:"sling"},{x1:66,y1:2208,x2:108,y2:2292,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2208,x2:328,y2:2266,rest:.55,kind:"sling"},{x1:328,y1:2266,x2:286,y2:2292,rest:.55,kind:"sling"},{x1:328,y1:2208,x2:286,y2:2292,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:1854,x2:99,y2:1920.5,rest:.42,kind:"guide"},{x1:372,y1:1854,x2:295,y2:1920.5,rest:.42,kind:"guide"},{x1:22,y1:1354,x2:99,y2:1420.5,rest:.42,kind:"guide"},{x1:372,y1:1354,x2:295,y2:1420.5,rest:.42,kind:"guide"},{x1:22,y1:854,x2:99,y2:920.5,rest:.42,kind:"guide"},{x1:372,y1:854,x2:295,y2:920.5,rest:.42,kind:"guide"},{x1:22,y1:364,x2:99,y2:430.5,rest:.42,kind:"guide"},{x1:372,y1:364,x2:295,y2:430.5,rest:.42,kind:"guide"},{x1:68,y1:258,x2:68,y2:310,rest:.55,kind:"sling"},{x1:68,y1:310,x2:108,y2:334,rest:.55,kind:"sling"},{x1:68,y1:258,x2:108,y2:334,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:258,x2:326,y2:310,rest:.55,kind:"sling"},{x1:326,y1:310,x2:286,y2:334,rest:.55,kind:"sling"},{x1:326,y1:258,x2:286,y2:334,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1550,x2:54,y2:1595,rest:.7,kind:"rail"},{x1:54,y1:1595,x2:22,y2:1640,rest:.7,kind:"rail"},{x1:372,y1:1550,x2:340,y2:1595,rest:.7,kind:"rail"},{x1:340,y1:1595,x2:372,y2:1640,rest:.7,kind:"rail"},{x1:22,y1:2416,x2:122,y2:2401,rest:.5,kind:"rail"},{x1:372,y1:2416,x2:272,y2:2401,rest:.5,kind:"rail"},{x1:22,y1:1958,x2:104,y2:1941,rest:.5,kind:"rail"},{x1:372,y1:1958,x2:290,y2:1941,rest:.5,kind:"rail"},{x1:22,y1:1458,x2:104,y2:1441,rest:.5,kind:"rail"},{x1:372,y1:1458,x2:290,y2:1441,rest:.5,kind:"rail"},{x1:22,y1:958,x2:104,y2:941,rest:.5,kind:"rail"},{x1:372,y1:958,x2:290,y2:941,rest:.5,kind:"rail"},{x1:22,y1:468,x2:104,y2:451,rest:.5,kind:"rail"},{x1:372,y1:468,x2:290,y2:451,rest:.5,kind:"rail"},{x1:22,y1:1050,x2:54,y2:1095,rest:.7,kind:"rail"},{x1:54,y1:1095,x2:22,y2:1140,rest:.7,kind:"rail"},{x1:372,y1:1050,x2:340,y2:1095,rest:.7,kind:"rail"},{x1:340,y1:1095,x2:372,y2:1140,rest:.7,kind:"rail"}],gi=[{id:0,x:116,y:2158,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2158,r:20,realm:1,points:1500,kick:540},{id:2,x:197,y:2060,r:22,realm:2,points:2500,kick:600},{id:3,x:96,y:2030,r:17,realm:2,points:2e3,kick:560},{id:4,x:298,y:2030,r:17,realm:2,points:2e3,kick:560},{id:5,x:132,y:1805,r:19,realm:3,points:3500,kick:620},{id:6,x:262,y:1805,r:19,realm:3,points:3500,kick:620},{id:7,x:197,y:1620,r:20,realm:4,points:4500,kick:680},{id:8,x:132,y:1300,r:20,realm:5,points:5500,kick:640},{id:9,x:262,y:1300,r:20,realm:5,points:5500,kick:640},{id:10,x:112,y:1135,r:19,realm:6,points:6500,kick:640},{id:11,x:282,y:1135,r:19,realm:6,points:6500,kick:640},{id:12,x:197,y:1055,r:20,realm:6,points:7e3,kick:660},{id:13,x:128,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:266,y:805,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:15,x:114,y:635,r:19,realm:8,points:1e4,kick:680},{id:16,x:280,y:635,r:19,realm:8,points:1e4,kick:680},{id:17,x:197,y:558,r:21,realm:8,points:12e3,kick:700},{id:18,x:106,y:236,r:18,realm:9,points:15e3,kick:700},{id:19,x:288,y:236,r:18,realm:9,points:15e3,kick:700},{id:20,x:106,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:21,x:288,y:146,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],xi=[{id:0,x:42,y:1800,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:1756,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:1785,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1288,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1185,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1140,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:590,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:590,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:66,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],Jr=[{id:0,x:88,y:1645,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:1645,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:840,w:38,h:90,vx:0,vy:-820,realm:7}],yi=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:1790,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:1790,z:.55},{x:54,y:1720,z:2},{x:46,y:1620,z:2.65},{x:48,y:1510,z:2.75},{x:96,y:1415,z:2.3},{x:192,y:1362,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1285,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1285,z:.55},{x:342,y:1185,z:2.1},{x:346,y:980,z:2.85},{x:346,y:740,z:2.95},{x:332,y:500,z:2.65},{x:268,y:395,z:1.7},{x:218,y:358,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:825,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:825,z:.55},{x:42,y:780,z:2.2},{x:36,y:920,z:3},{x:36,y:1240,z:3.05},{x:36,y:1620,z:2.95},{x:36,y:1980,z:2.7},{x:40,y:2210,z:1.6},{x:52,y:2285,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:185,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:185,z:.55},{x:356,y:165,z:2.3},{x:358,y:360,z:3.15},{x:358,y:780,z:3.15},{x:358,y:1240,z:3.1},{x:358,y:1720,z:2.95},{x:354,y:2140,z:1.9},{x:342,y:2285,z:.55}]}],$r=[{level:1,name:"HADES",x:2,y:2310,facing:.85},{level:2,name:"POSEIDON",x:396,y:2070,facing:-.85},{level:3,name:"ARES",x:2,y:1840,facing:.85},{level:4,name:"HERMES",x:396,y:1610,facing:-.85},{level:5,name:"APOLLO",x:2,y:1350,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1110,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:850,facing:.85},{level:8,name:"ATHENA",x:396,y:610,facing:-.85},{level:9,name:"HERA",x:2,y:345,facing:.85},{level:10,name:"ZEUS",x:197,y:14,facing:0}],Kt={x:197,y:322,r:15},Xs=8;var Xh=0,tc=1,Yh=2;var Pr=1,qh=2,Ds=3,Li=0,ln=1,Dt=2,Zi=0,Ns=1,Nt=2,nc=3,ic=4,Zh=5;var Ji=100,Jh=101,$h=102,Kh=103,Qh=104,jh=200,eu=201,tu=202,nu=203,sc=204,rc=205,iu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,Ia=0,La=1,Da=2,gs=3,Na=4,Fa=5,Ua=6,Ha=7,ac=0,du=1,fu=2,Jn=0,oc=1,lc=2,cc=3,Ir=4,hc=5,uc=6,dc=7;var fc=300,hi=301,Di=302,Lr=303,Dr=304,Gn=1e3,fn=1001,Ba=1002,Ut=1003,mo=1004;var pc=1005;var on=1006,pu=1007;var $i=1008;var cn=1009,mc=1010,gc=1011,Fs=1012,go=1013,Pn=1014,vn=1015,In=1016,xo=1017,yo=1018,Ki=1020,xc=35902,yc=35899,_c=1021,Mc=1022,Ln=1023,kn=1026,$n=1027,vc=1028,_o=1029,Ni=1030,Mo=1031;var vo=1033,Nr=33776,Fr=33777,Ur=33778,Hr=33779,Eo=35840,bo=35841,So=35842,To=35843,wo=36196,Ro=37492,Ao=37496,Co=37488,Po=37489,Br=37490,Io=37491,Lo=37808,Do=37809,No=37810,Fo=37811,Uo=37812,Ho=37813,Bo=37814,Oo=37815,Go=37816,ko=37817,zo=37818,Vo=37819,Wo=37820,Xo=37821,Yo=36492,qo=36494,Zo=36495,Jo=36283,$o=36284,Or=36285,Ko=36286;var er=2300,Oa=2301,Aa=2302,Vl=2303,Wl=2400,Xl=2401,Yl=2402;var mu=3200;var Qo=0,gu=1,ui="",Vt="srgb",tr="srgb-linear",nr="linear",Et="srgb";var Ca=7680;var xu=519,yu=512,_u=513,Mu=514,Ec=515,vu=516,Eu=517,bc=518,Sc=519,bu=35044;var Tc="300 es",yn=2e3,xs=2001;function Fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ud={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ud.Float16Array=Float16Array);function Hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=ys("canvas");return i.style.display="block",i}var ah={},_s=null;function wc(...i){let e="THREE."+i.shift();_s?_s("log",e,...i):console.log(e,...i)}function Tu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Tu(i);let e="THREE."+i.shift();if(_s)_s("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Tu(i);let e="THREE."+i.shift();if(_s)_s("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){let e=i.join(" ");e in ah||(ah[e]=!0,Ke(...i))}function wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru={[Ia]:Ia,[Da]:Ua,[Na]:Na,[gs]:Fa,[La]:La,[Ua]:Da,[Ha]:Ha,[Fa]:gs},zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Ga=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Bd(i,e){return(i%e+e)%e}function gl(i,e,t){return(1-t)*i+t*e}function jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(p!==y||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+p*y;m<0&&(h=-h,f=-f,g=-g,y=-y,m=-m);let d=1-o;if(m<.9995){let E=Math.acos(m),T=Math.sin(E);d=Math.sin(d*E)/T,o=Math.sin(o*E)/T,l=l*d+h*o,c=c*d+f*o,u=u*d+g*o,p=p*d+y*o}else{l=l*d+h*o,c=c*d+f*o,u=u*d+g*o,p=p*d+y*o;let E=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=E,c*=E,u*=E,p*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*p+l*f-c*h,e[t+1]=l*g+u*h+c*p-o*f,e[t+2]=c*g+u*f+o*h-l*p,e[t+3]=u*g-o*p-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"YXZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"ZXY":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"ZYX":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"YZX":this._x=h*u*p+c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p-h*f*g;break;case"XZY":this._x=h*u*p-c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p+h*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=n+o+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new V,oh=new Vn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],f=n[5],g=n[8],y=s[0],m=s[3],d=s[6],E=s[1],T=s[4],_=s[7],S=s[2],b=s[5],x=s[8];return r[0]=a*y+o*E+l*S,r[3]=a*m+o*T+l*b,r[6]=a*d+o*_+l*x,r[1]=c*y+u*E+p*S,r[4]=c*m+u*T+p*b,r[7]=c*d+u*_+p*x,r[2]=h*y+f*E+g*S,r[5]=h*m+f*T+g*b,r[8]=h*d+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*p+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=p*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new st,lh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var mt=kd();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=ys("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Vd=0,Ml=new V,nn=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fn,s=fn,r=on,a=$i,o=Ln,l=cn,c=i.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Us(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=fc;nn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(f+1)/2,S=(d+1)/2,b=(u+h)/4,x=(p+y)/4,v=(g+m)/4;return T>_&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(p-y)*(p-y)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(p-y)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,p,h,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,h,f,g,y,m)}set(e,t,n,s,r,a,o,l,c,u,p,h,f,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=f,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*p,g=o*u,y=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*p,g=c*u,y=c*p;t[0]=h+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*p,g=c*u,y=c*p;t[0]=h-y*o,t[4]=-a*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*p,g=o*u,y=o*p;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+y,t[1]=l*p,t[5]=y*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-h*p,t[8]=g*p+f,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*p+g,t[10]=h-y*p}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+y,t[5]=a*u,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*u,t[10]=y*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(n,un),_i.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(n,un)),_i.normalize(),Kr.crossVectors(un,_i),s[0]=_i.x,s[4]=Kr.x,s[8]=un.x,s[1]=_i.y,s[5]=Kr.y,s[9]=un.y,s[2]=_i.z,s[6]=Kr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],f=n[13],g=n[2],y=n[6],m=n[10],d=n[14],E=n[3],T=n[7],_=n[11],S=n[15],b=s[0],x=s[4],v=s[8],A=s[12],M=s[1],F=s[5],B=s[9],U=s[13],Y=s[2],D=s[6],q=s[10],z=s[14],O=s[3],J=s[7],K=s[11],G=s[15];return r[0]=a*b+o*M+l*Y+c*O,r[4]=a*x+o*F+l*D+c*J,r[8]=a*v+o*B+l*q+c*K,r[12]=a*A+o*U+l*z+c*G,r[1]=u*b+p*M+h*Y+f*O,r[5]=u*x+p*F+h*D+f*J,r[9]=u*v+p*B+h*q+f*K,r[13]=u*A+p*U+h*z+f*G,r[2]=g*b+y*M+m*Y+d*O,r[6]=g*x+y*F+m*D+d*J,r[10]=g*v+y*B+m*q+d*K,r[14]=g*A+y*U+m*z+d*G,r[3]=E*b+T*M+_*Y+S*O,r[7]=E*x+T*F+_*D+S*J,r[11]=E*v+T*B+_*q+S*K,r[15]=E*A+T*U+_*z+S*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],d=e[15],E=l*f-c*h,T=o*f-c*p,_=o*h-l*p,S=a*f-c*u,b=a*h-l*u,x=a*p-o*u;return t*(y*E-m*T+d*_)-n*(g*E-m*S+d*b)+s*(g*T-y*S+d*x)-r*(g*_-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],d=e[15],E=t*o-n*a,T=t*l-s*a,_=t*c-r*a,S=n*l-s*o,b=n*c-r*o,x=s*c-r*l,v=u*y-p*g,A=u*m-h*g,M=u*d-f*g,F=p*m-h*y,B=p*d-f*y,U=h*d-f*m,Y=E*U-T*B+_*F+S*M-b*A+x*v;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/Y;return e[0]=(o*U-l*B+c*F)*D,e[1]=(s*B-n*U-r*F)*D,e[2]=(y*x-m*b+d*S)*D,e[3]=(h*b-p*x-f*S)*D,e[4]=(l*M-a*U-c*A)*D,e[5]=(t*U-s*M+r*A)*D,e[6]=(m*_-g*x-d*T)*D,e[7]=(u*x-h*_+f*T)*D,e[8]=(a*B-o*M+c*v)*D,e[9]=(n*M-t*B-r*v)*D,e[10]=(g*b-y*_+d*E)*D,e[11]=(p*_-u*b-f*E)*D,e[12]=(o*A-a*F-l*v)*D,e[13]=(t*F-n*A+s*v)*D,e[14]=(y*T-g*S-m*E)*D,e[15]=(u*S-p*T+h*E)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,h=r*c,f=r*u,g=r*p,y=a*u,m=a*p,d=o*p,E=l*c,T=l*u,_=l*p,S=n.x,b=n.y,x=n.z;return s[0]=(1-(y+d))*S,s[1]=(f+_)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(h+d))*b,s[6]=(m+E)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(m-E)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);let c=1/a,u=1/o,p=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=p,Tn.elements[9]*=p,Tn.elements[10]*=p,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===yn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===xs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===yn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===xs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new V,Tn=new wt,Wd=new V(0,0,0),Xd=new V(1,1,1),_i=new V,Kr=new V,un=new V,hh=new wt,uh=new Vn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yd=0,dh=new V,is=new Vn,ti=new wt,Qr=new V,Ys=new V,qd=new V,Zd=new Vn,fh=new V(1,0,0),ph=new V(0,1,0),mh=new V(0,0,1),gh={type:"added"},Jd={type:"removed"},ss={type:"childadded",child:null},vl={type:"childremoved",child:null},El=!0,bl=!0,sn=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new oi,n=new Vn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new st}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ys,Qr,this.up):ti.lookAt(Qr,Ys,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),is.setFromRotationMatrix(ti),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),ss.child=e,this.dispatchEvent(ss),ss.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=e}};sn.DEFAULT_UP=new V(0,1,0);var nt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function Sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Bd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sl(a,r,e+1/3),this.g=Sl(a,r,e),this.b=Sl(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Au[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return mt.workingToColorSpace(jt.copy(this),e),Math.round(dt(jt.r*255,0,255))*65536+Math.round(dt(jt.g*255,0,255))*256+Math.round(dt(jt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Vt){mt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Gi),wn.s===0&&(wn.h=Gi.h),Gi.s===0&&(Gi.h=wn.h);let n=gl(wn.h,Gi.h,t),s=gl(wn.s,Gi.s,t),r=gl(wn.l,Gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Oe;Oe.NAMES=Au;var rr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Es=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new V,ni=new V,Tl=new V,ii=new V,rs=new V,as=new V,xh=new V,wl=new V,Rl=new V,Al=new V,Cl=new At,Pl=new At,Il=new At,ar=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ni.subVectors(n,t),Tl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(ni),l=Rn.dot(Tl),c=ni.dot(ni),u=ni.dot(Tl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ni.subVectors(e,t),Rn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Rn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),wl.subVectors(e,n);let l=rs.dot(wl),c=as.dot(wl);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,s);let u=rs.dot(Rl),p=as.dot(Rl);if(u>=0&&p<=u)return t.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(rs,a);Al.subVectors(e,r);let f=rs.dot(Al),g=as.dot(Al);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(as,o);let m=u*g-f*p;if(m<=0&&p-u>=0&&f-g>=0)return xh.subVectors(r,s),o=(p-u)/(p-u+(f-g)),t.copy(s).addScaledVector(xh,o);let d=1/(m+y+h);return a=y*d,o=h*d,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qs),ea.subVectors(this.max,qs),os.subVectors(e.a,qs),ls.subVectors(e.b,qs),cs.subVectors(e.c,qs),!Ll(Kd,os,ls,cs,ea)))return!1;Mi.subVectors(ls,os),vi.subVectors(cs,ls),ki.subVectors(os,cs);let t=[0,-Mi.z,Mi.y,0,-vi.z,vi.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return Ll(t,os,ls,cs,ea)?(ta.crossVectors(Mi,vi),t=[ta.x,ta.y,ta.z],Ll(t,os,ls,cs,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new V,new V,new V,new V,new V,new V,new V,new V],An=new V,jr=new bi,os=new V,ls=new V,cs=new V,Mi=new V,vi=new V,ki=new V,qs=new V,ea=new V,ta=new V,zi=new V,Kd=[1,0,0,0,1,0,0,0,1];function Ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var kt=new V,na=new Me,Qd=0,tn=class extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var or=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},jd=new bi,Zs=new V,Dl=new V,Si=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Dl)),this.expandByPoint(Zs.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ef=0,xn=new wt,Nl=new sn,hs=new V,dn=new bi,Js=new bi,Hn=new V,ia=new V,sa=new V,It=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,dn.min),sa.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(ia.addVectors(dn.min,Js.min),sa.addVectors(dn.max,Js.max),dn.expandByPoint(ia),dn.expandByPoint(sa)):(dn.expandByPoint(Js.min),dn.expandByPoint(Js.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Hn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),Hn.add(hs)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new V,l[A]=new V;let u=new V,p=new V,h=new V,f=new Me,g=new Me,y=new Me,m=new V,d=new V;function E(A,M,F){c[A]=c[M]=c[F]=1,u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,M),h.fromBufferAttribute(n,F),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,M),y.fromBufferAttribute(r,F),p.sub(u),h.sub(u),g.sub(f),y.sub(f);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(B),d.copy(h).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(B),o[A].add(m),o[M].add(m),o[F].add(m),l[A].add(d),l[M].add(d),l[F].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let A=0,M=T.length;A<M;++A){let F=T[A],B=F.start,U=F.count;for(let Y=B,D=Math.min(e.count,B+U);Y<D;Y+=3)E(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let _=new V,S=new V,b=new V,x=new V;function v(A){b.fromBufferAttribute(s,A),x.copy(b);let M=o[A];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,M);let B=S.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,B)}for(let A=0,M=n.count;A<M;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,p=new V;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let d=0;d<u;d++)h[g++]=c[f++]}return new tn(h,u,p)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new V,tf=new V,nf=new st,Cn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nf.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sf=0,Wn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ns,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new V,Ul=new V,ra=new V,aa=new V,bs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ul.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),aa.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),l=-aa.dot(ra),c=aa.lengthSq(),u=Math.abs(1-a*a),p,h,f,g;if(u>0)if(p=a*l-o,h=a*o-l,g=r*u,p>=0)if(h>=-g)if(h<=g){let y=1/u;p*=y,h*=y,f=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;else h<=-g?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+h*(h+2*l)+c):h<=g?(p=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ul).addScaledVector(ra,h),f}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,d=n.x-a.x,E=n.y-a.y,T=n.z-a.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(u),x,v,A,M,F,B,U,Y,D,q,z,O;if(_>=S&&_>=b?(A=l,B=p,D=g,O=d,l>=0?(x=c,v=u,M=h,F=f,U=y,Y=m,q=E,z=T):(x=u,v=c,M=f,F=h,U=m,Y=y,q=T,z=E)):S>=b?(A=c,B=h,D=y,O=E,c>=0?(x=u,v=l,M=f,F=p,U=m,Y=g,q=T,z=d):(x=l,v=u,M=p,F=f,U=g,Y=m,q=d,z=T)):(A=u,B=f,D=m,O=T,u>=0?(x=l,v=c,M=p,F=h,U=g,Y=y,q=d,z=E):(x=c,v=l,M=h,F=p,U=y,Y=g,q=E,z=d)),A===0)return null;let J=x/A,K=v/A,G=1/A,P=M-J*B,oe=F-K*B,Z=U-J*D,ae=Y-K*D,Q=q-J*O,Te=z-K*O,ge=Q*ae-Te*Z,Se=P*Te-oe*Q,ke=Z*oe-ae*P;if(s){if(ge<0||Se<0||ke<0)return null}else if((ge<0||Se<0||ke<0)&&(ge>0||Se>0||ke>0))return null;let W=ge+Se+ke;if(W===0)return null;let H=G*(ge*B+Se*D+ke*O);return(W>0?H<0:H>0)?null:this.at(H/W,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yh=new wt,Vi=new bs,oa=new Si,_h=new V,la=new V,ca=new V,ha=new V,Mh=new V,vh=new V,Eh=new V,ua=new Me,da=new Me,fa=new Me,Hl=new At,pa=new At,bh=new V,ma=new V,C=class extends sn{constructor(e=new It,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){pa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(Hl.fromBufferAttribute(a[c],t),o?pa.addScaledVector(Hl,p):pa.addScaledVector(Hl.sub(n),p))}n.add(pa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(oa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(oa,_h)===null||Vi.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(yh.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],d=a[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=E,S=T;_<S;_+=3){let b=o.getX(_),x=o.getX(_+1),v=o.getX(_+2);s=ga(this,d,e,n,c,u,p,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,d=y;m<d;m+=3){let E=o.getX(m),T=o.getX(m+1),_=o.getX(m+2);s=ga(this,a,e,n,c,u,p,E,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],d=a[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=E,S=T;_<S;_+=3){let b=_,x=_+1,v=_+2;s=ga(this,d,e,n,c,u,p,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,d=y;m<d;m+=3){let E=m,T=m+1,_=m+2;s=ga(this,a,e,n,c,u,p,E,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rf(i,e,t,n,s,r,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,la),i.getVertexAttribute("position",l,ca),i.getVertexAttribute("position",c,ha);let u=rf(i,e,t,n,la,ca,ha,bh);if(u){let p=new V;ar.getBarycoord(bh,la,ca,ha,p),s&&(i.getVertexAttribute("uv",o,ua),i.getVertexAttribute("uv",l,da),i.getVertexAttribute("uv",c,fa),u.uv=new Me().addScaledVector(ua,p.x).addScaledVector(da,p.y).addScaledVector(fa,p.z)),r&&(i.getVertexAttribute("uv1",o,ua),i.getVertexAttribute("uv1",l,da),i.getVertexAttribute("uv1",c,fa),u.uv1=new Me().addScaledVector(ua,p.x).addScaledVector(da,p.y).addScaledVector(fa,p.z)),a&&(i.getVertexAttribute("normal",o,Mh),i.getVertexAttribute("normal",l,vh),i.getVertexAttribute("normal",c,Eh),u.normal=new V().addScaledVector(Mh,p.x).addScaledVector(vh,p.y).addScaledVector(Eh,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};ar.getNormal(la,ca,ha,h.normal),u.face=h,u.barycoord=p}return u}var Wa=class extends nn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,u=Ut,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=new Si,af=new Me(.5,.5),xa=new V,Ti=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],f=r[7],g=r[8],y=r[9],m=r[10],d=r[11],E=r[12],T=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,f-u,d-g,S-E).normalize(),s[1].setComponents(c+a,f+u,d+g,S+E).normalize(),s[2].setComponents(c+o,f+p,d+y,S+T).normalize(),s[3].setComponents(c-o,f-p,d-y,S-T).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,d-m,S-_).normalize();else if(s[4].setComponents(c-l,f-h,d-m,S-_).normalize(),t===yn)s[5].setComponents(c+l,f+h,d+m,S+_).normalize();else if(t===xs)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=af.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new wt,Xa=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(Sh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ti),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wi=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new V,qa=new V,Th=new wt,$s=new bs,ya=new Si,Bl=new V,wh=new V,Ss=class extends sn{constructor(e=new It,t=new wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(qa);e.setAttribute("lineDistance",new rt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Th.copy(s).invert(),$s.copy(e.ray).applyMatrix4(Th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let d=u.getX(y),E=u.getX(y+1),T=_a(this,e,$s,l,d,E,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),d=_a(this,e,$s,l,y,m,g-1);d&&t.push(d)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let d=_a(this,e,$s,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){let y=_a(this,e,$s,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _a(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,qa,Bl,wh)>n)return;Bl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bl);if(!(c<e.near||c>e.far))return{distance:c,point:wh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rh=new V,Ah=new V,Ts=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rh.fromBufferAttribute(t,s),Ah.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rh.distanceTo(Ah);e.setAttribute("lineDistance",new rt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Za=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new wt,ql=new bs,Ma=new Si,va=new V,cr=class extends sn{constructor(e=new It,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Ch.copy(s).invert(),ql.copy(e.ray).applyMatrix4(Ch);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,y=f;g<y;g++){let m=c.getX(g);va.fromBufferAttribute(p,m),Ph(va,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let g=h,y=f;g<y;g++)va.fromBufferAttribute(p,g),Ph(va,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ph(i,e,t,n,s,r,a){let o=ql.distanceSqToPoint(i);if(o<t){let l=new V;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var hr=class extends nn{constructor(e=[],t=hi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends nn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends nn{constructor(e,t,n=Pn,s,r,a,o=Ut,l=Ut,c,u=kn,p=1){if(u!==kn&&u!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends li{constructor(e,t=Pn,n=hi,s,r,a=Ut,o=Ut,l,c=kn){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qe=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function g(y,m,d,E,T,_,S,b,x,v,A){let M=_/x,F=S/v,B=_/2,U=S/2,Y=b/2,D=x+1,q=v+1,z=0,O=0,J=new V;for(let K=0;K<q;K++){let G=K*F-U;for(let P=0;P<D;P++){let oe=P*M-B;J[y]=oe*E,J[m]=G*T,J[d]=Y,c.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[d]=b>0?1:-1,u.push(J.x,J.y,J.z),p.push(P/x),p.push(1-K/v),z+=1}}for(let K=0;K<v;K++)for(let G=0;G<x;G++){let P=h+G+D*K,oe=h+G+D*(K+1),Z=h+(G+1)+D*(K+1),ae=h+(G+1)+D*K;l.push(P,oe,ae),l.push(oe,Z,ae),O+=6}o.addGroup(f,O,A),f+=O,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lt=class i extends It{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,p=Math.PI/2*e,h=t,f=2*p+h,g=n*2+r,y=s+1,m=new V,d=new V;for(let E=0;E<=g;E++){let T=0,_=0,S=0,b=0;if(E<=n){let A=E/n,M=A*Math.PI/2;_=-u-e*Math.cos(M),S=e*Math.sin(M),b=-e*Math.cos(M),T=A*p}else if(E<=n+r){let A=(E-n)/r;_=-u+A*t,S=e,b=0,T=p+A*h}else{let A=(E-n-r)/n,M=A*Math.PI/2;_=u+e*Math.sin(M),S=e*Math.cos(M),b=e*Math.sin(M),T=p+h+A*p}let x=Math.max(0,Math.min(1,T/f)),v=0;E===0?v=-.5/s:E===g&&(v=.5/s);for(let A=0;A<=s;A++){let M=A/s,F=M*Math.PI*2,B=Math.sin(F),U=Math.cos(F);d.x=-S*U,d.y=_,d.z=S*B,o.push(d.x,d.y,d.z),m.set(-S*U,b,S*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+v,x)}if(E>0){let A=(E-1)*y;for(let M=0;M<s;M++){let F=A+M,B=A+M+1,U=E*y+M,Y=E*y+M+1;a.push(F,B,U),a.push(B,Y,U)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Xn=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,u=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){let f=n+p/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ae=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],f=[],g=0,y=[],m=n/2,d=0;E(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2));function E(){let _=new V,S=new V,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let A=[],M=v/r,F=M*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,Y=U*l+o,D=Math.sin(Y),q=Math.cos(Y);S.x=F*D,S.y=-M*n+m,S.z=F*q,p.push(S.x,S.y,S.z),_.set(D,x,q).normalize(),h.push(_.x,_.y,_.z),f.push(U,1-M),A.push(g++)}y.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let M=y[A][v],F=y[A+1][v],B=y[A+1][v+1],U=y[A][v+1];(e>0||A!==0)&&(u.push(M,F,U),b+=3),(t>0||A!==r-1)&&(u.push(F,B,U),b+=3)}c.addGroup(d,b,0),d+=b}function T(_){let S=g,b=new Me,x=new V,v=0,A=_===!0?e:t,M=_===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*M,0),h.push(0,M,0),f.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let Y=B/s*l+o,D=Math.cos(Y),q=Math.sin(Y);x.x=A*q,x.y=m*M,x.z=A*D,p.push(x.x,x.y,x.z),h.push(0,M,0),b.x=D*.5+.5,b.y=q*.5*M+.5,f.push(b.x,b.y),g++}for(let B=0;B<s;B++){let U=S+B,Y=F+B;_===!0?u.push(Y,Y+1,U):u.push(Y+1,Y,U),v+=3}c.addGroup(d,v,_===!0?1:2),d+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_t=class i extends Ae{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let T=new V,_=new V,S=new V;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],_),f(t[b+2],S),l(T,_,S,E)}function l(E,T,_,S){let b=S+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let A=E.clone().lerp(_,v/b),M=T.clone().lerp(_,v/b),F=b-v;for(let B=0;B<=F;B++)B===0&&v===b?x[v][B]=A:x[v][B]=A.clone().lerp(M,B/F)}for(let v=0;v<b;v++)for(let A=0;A<2*(b-v)-1;A++){let M=Math.floor(A/2);A%2===0?(h(x[v][M+1]),h(x[v+1][M]),h(x[v][M])):(h(x[v][M+1]),h(x[v+1][M+1]),h(x[v+1][M]))}}function c(E){let T=new V;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(E),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function u(){let E=new V;for(let T=0;T<r.length;T+=3){E.x=r[T+0],E.y=r[T+1],E.z=r[T+2];let _=m(E)/2/Math.PI+.5,S=d(E)/Math.PI+.5;a.push(_,1-S)}g(),p()}function p(){for(let E=0;E<a.length;E+=6){let T=a[E+0],_=a[E+2],S=a[E+4],b=Math.max(T,_,S),x=Math.min(T,_,S);b>.9&&x<.1&&(T<.2&&(a[E+0]+=1),_<.2&&(a[E+2]+=1),S<.2&&(a[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function f(E,T){let _=E*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function g(){let E=new V,T=new V,_=new V,S=new V,b=new Me,x=new Me,v=new Me;for(let A=0,M=0;A<r.length;A+=9,M+=6){E.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),b.set(a[M+0],a[M+1]),x.set(a[M+2],a[M+3]),v.set(a[M+4],a[M+5]),S.copy(E).add(T).add(_).divideScalar(3);let F=m(S);y(b,M+0,E,F),y(x,M+2,T,F),y(v,M+4,_,F)}}function y(E,T,_,S){S<0&&E.x===1&&(a[T]=E.x-1),_.x===0&&_.z===0&&(a[T]=S/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Yn=class i extends ws{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new wt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*p+this.aX,c=h*p+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends Rs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ac(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+p)+(l-o)/p;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ih=new V,Lh=new V,Ol=new Ac,Gl=new Ac,kl=new Ac,qn=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Lh.subVectors(s[0],s[1]).add(s[0]),c=Lh);let p=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ih.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ol.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,g,y,m),Gl.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,g,y,m),kl.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),Gl.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),kl.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return n.set(Ol.calc(l),Gl.calc(l),kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function of(i,e){let t=1-i;return t*t*e}function lf(i,e){return 2*(1-i)*i*e}function cf(i,e){return i*i*e}function Qs(i,e,t,n){return of(i,e)+lf(i,t)+cf(i,n)}function hf(i,e){let t=1-i;return t*t*t*e}function uf(i,e){let t=1-i;return 3*t*t*i*e}function df(i,e){return 3*(1-i)*i*i*e}function ff(i,e){return i*i*i*e}function js(i,e,t,n,s){return hf(i,e)+uf(i,t)+df(i,n)+ff(i,s)}var fr=class extends mn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends mn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y),js(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pr=class extends mn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends mn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends mn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ci=class extends mn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y),Qs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Dh(o,l.x,c.x,u.x,p.x),Dh(o,l.y,c.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:qn,CubicBezierCurve:fr,CubicBezierCurve3:$a,EllipseCurve:Rs,LineCurve:pr,LineCurve3:Ka,QuadraticBezierCurve:mr,QuadraticBezierCurve3:ci,SplineCurve:gr}),ja=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xr=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new mr(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fr(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Rs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ri=class extends xr{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xr().fromJSON(s))}return this}};function pf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_f(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,p=l;for(let h=t;h<s;h+=t){let f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>p&&(p=g)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return yr(r,a,t,o,l,c,0),a}function Cu(i,e,t,n,s){let r;if(s===Pf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nh(a/n|0,i[a],i[a+1],r);return r&&As(r,r.next)&&(Mr(r),r=r.next),r}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Sf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gf(i,n,s,r):mf(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xf(qi(i),e),yr(i,e,t,n,s,r,2)):a===2&&yf(i,e,t,n,s,r):yr(qi(i),e,t,n,s,r,1);break}}}function mf(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=p&&g.y<=f&&Ks(s,o,r,l,a,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,p,h),y=Math.max(o,l,c),m=Math.max(u,p,h),d=Zl(f,g,e,t,n),E=Zl(y,m,e,t,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=d&&_&&_.z<=E;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Ks(o,u,l,p,c,h,T.x,T.y)&&Ft(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ks(o,u,l,p,c,h,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=d;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Ks(o,u,l,p,c,h,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ks(o,u,l,p,c,h,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!As(n,s)&&Iu(n,t,t.next,s)&&_r(n,s)&&_r(s,n)&&(e.push(n.i,t.i,s.i),Mr(t),Mr(t.next),t=i=s),t=t.next}while(t!==i);return qi(t)}function yf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rf(a,o)){let l=Lu(a,o);a=qi(a,a.next),l=qi(l,l.next),yr(a,e,t,n,s,r,0),yr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _f(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Cu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wf(c))}s.sort(Mf);for(let r=0;r<s.length;r++)t=vf(s[r],t);return t}function Mf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vf(i,e){let t=Ef(i,e);if(!t)return e;let n=Lu(t,i);return qi(n,n.next),qi(t,t.next)}function Ef(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);_r(t,i)&&(p<u||p===u&&(t.x>a.x||t.x===a.x&&bf(a,t)))&&(a=t,u=p)}t=t.next}while(t!==o);return a}function bf(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Sf(i,e,t,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tf(s)}function Tf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pu(i,e,t,n,s,r,a,o)}function Rf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Af(i,e)&&(_r(i,e)&&_r(e,i)&&Cf(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||As(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function Iu(i,e,t,n){let s=ba(Ft(i,e,t)),r=ba(Ft(i,e,n)),a=ba(Ft(t,n,i)),o=ba(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&Ea(i,t,e)||r===0&&Ea(i,n,e)||a===0&&Ea(t,i,n)||o===0&&Ea(t,e,n))}function Ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ba(i){return i>0?1:i<0?-1:0}function Af(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Iu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _r(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Cf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lu(i,e){let t=Jl(i.i,i.x,i.y),n=Jl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(i,e,t,n){let s=Jl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $l=class{static triangulate(e,t,n=2){return pf(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fh(e),Uh(n,e);let a=e.length;t.forEach(Fh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Uh(n,t[l]);let o=$l.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ai=class i extends It{constructor(e=new Ri([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:If,T,_=!1,S,b,x,v;if(d){T=d.getSpacedPoints(u),_=!0,h=!1;let I=d.isCatmullRomCurve3?d.closed:!1;S=d.computeFrenetFrames(u,I),b=new V,x=new V,v=new V}h||(m=0,f=0,g=0,y=0);let A=o.extractPoints(c),M=A.shape,F=A.holes;!Xi.isClockWise(M)&&(M=M.reverse());for(let I=0,L=F.length;I<L;I++){let j=F[I];Xi.isClockWise(j)&&(F[I]=j.reverse())}function U(I){let j=10000000000000001e-36,se=I[0];for(let ee=1;ee<=I.length;ee++){let le=ee%I.length,he=I[le],ve=he.x-se.x,Ne=he.y-se.y,We=ve*ve+Ne*Ne,X=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(se.x),Math.abs(se.y)),bt=j*X*X;if(We<=bt){I.splice(le,1),ee--;continue}se=he}}U(M),F.forEach(U);let Y=F.length,D=M;for(let I=0;I<Y;I++){let L=F[I];M=M.concat(L)}function q(I,L,j){return L||je("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(L,j)}let z=M.length;function O(I,L,j){let se,ee,le,he=I.x-L.x,ve=I.y-L.y,Ne=j.x-I.x,We=j.y-I.y,X=he*he+ve*ve,bt=he*We-ve*Ne;if(Math.abs(bt)>Number.EPSILON){let it=Math.sqrt(X),ut=Math.sqrt(Ne*Ne+We*We),Ee=L.x-ve/it,St=L.y+he/it,Xe=j.x-We/ut,$e=j.y+Ne/ut,N=((Xe-Ee)*We-($e-St)*Ne)/(he*We-ve*Ne);se=Ee+he*N-I.x,ee=St+ve*N-I.y;let w=se*se+ee*ee;if(w<=2)return new Me(se,ee);le=Math.sqrt(w/2)}else{let it=!1;he>Number.EPSILON?Ne>Number.EPSILON&&(it=!0):he<-Number.EPSILON?Ne<-Number.EPSILON&&(it=!0):Math.sign(ve)===Math.sign(We)&&(it=!0),it?(se=-ve,ee=he,le=Math.sqrt(X)):(se=he,ee=ve,le=Math.sqrt(X/2))}return new Me(se/le,ee/le)}let J=[];for(let I=0,L=D.length,j=L-1,se=I+1;I<L;I++,j++,se++)j===L&&(j=0),se===L&&(se=0),J[I]=O(D[I],D[j],D[se]);let K=[],G,P=J.concat();for(let I=0,L=Y;I<L;I++){let j=F[I];G=[];for(let se=0,ee=j.length,le=ee-1,he=se+1;se<ee;se++,le++,he++)le===ee&&(le=0),he===ee&&(he=0),G[se]=O(j[se],j[le],j[he]);K.push(G),P=P.concat(G)}let oe;if(m===0)oe=Xi.triangulateShape(D,F);else{let I=[],L=[];for(let j=0;j<m;j++){let se=j/m,ee=f*Math.cos(se*Math.PI/2),le=g*Math.sin(se*Math.PI/2)+y;for(let he=0,ve=D.length;he<ve;he++){let Ne=q(D[he],J[he],le);Se(Ne.x,Ne.y,-ee),se===0&&I.push(Ne)}for(let he=0,ve=Y;he<ve;he++){let Ne=F[he];G=K[he];let We=[];for(let X=0,bt=Ne.length;X<bt;X++){let it=q(Ne[X],G[X],le);Se(it.x,it.y,-ee),se===0&&We.push(it)}se===0&&L.push(We)}}oe=Xi.triangulateShape(I,L)}let Z=oe.length,ae=g+y;for(let I=0;I<z;I++){let L=h?q(M[I],P[I],ae):M[I];_?(x.copy(S.normals[0]).multiplyScalar(L.x),b.copy(S.binormals[0]).multiplyScalar(L.y),v.copy(T[0]).add(x).add(b),Se(v.x,v.y,v.z)):Se(L.x,L.y,0)}for(let I=1;I<=u;I++)for(let L=0;L<z;L++){let j=h?q(M[L],P[L],ae):M[L];_?(x.copy(S.normals[I]).multiplyScalar(j.x),b.copy(S.binormals[I]).multiplyScalar(j.y),v.copy(T[I]).add(x).add(b),Se(v.x,v.y,v.z)):Se(j.x,j.y,p/u*I)}for(let I=m-1;I>=0;I--){let L=I/m,j=f*Math.cos(L*Math.PI/2),se=g*Math.sin(L*Math.PI/2)+y;for(let ee=0,le=D.length;ee<le;ee++){let he=q(D[ee],J[ee],se);Se(he.x,he.y,p+j)}for(let ee=0,le=F.length;ee<le;ee++){let he=F[ee];G=K[ee];for(let ve=0,Ne=he.length;ve<Ne;ve++){let We=q(he[ve],G[ve],se);_?Se(We.x,We.y+T[u-1].y,T[u-1].x+j):Se(We.x,We.y,p+j)}}}Q(),Te();function Q(){let I=s.length/3;if(h){let L=0,j=z*L;for(let se=0;se<Z;se++){let ee=oe[se];ke(ee[2]+j,ee[1]+j,ee[0]+j)}L=u+m*2,j=z*L;for(let se=0;se<Z;se++){let ee=oe[se];ke(ee[0]+j,ee[1]+j,ee[2]+j)}}else{for(let L=0;L<Z;L++){let j=oe[L];ke(j[2],j[1],j[0])}for(let L=0;L<Z;L++){let j=oe[L];ke(j[0]+z*u,j[1]+z*u,j[2]+z*u)}}n.addGroup(I,s.length/3-I,0)}function Te(){let I=s.length/3,L=0;ge(D,L),L+=D.length;for(let j=0,se=F.length;j<se;j++){let ee=F[j];ge(ee,L),L+=ee.length}n.addGroup(I,s.length/3-I,1)}function ge(I,L){let j=I.length;for(;--j>=0;){let se=j,ee=j-1;ee<0&&(ee=I.length-1);for(let le=0,he=u+m*2;le<he;le++){let ve=z*le,Ne=z*(le+1),We=L+se+ve,X=L+ee+ve,bt=L+ee+Ne,it=L+se+Ne;W(We,X,bt,it)}}}function Se(I,L,j){l.push(I),l.push(L),l.push(j)}function ke(I,L,j){H(I),H(L),H(j);let se=s.length/3,ee=E.generateTopUV(n,s,se-3,se-2,se-1);te(ee[0]),te(ee[1]),te(ee[2])}function W(I,L,j,se){H(I),H(L),H(se),H(L),H(j),H(se);let ee=s.length/3,le=E.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);te(le[0]),te(le[1]),te(le[3]),te(le[1]),te(le[2]),te(le[3])}function H(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function te(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qa[s.type]().fromJSON(s)),new i(n,e.options)}},If={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],p=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-p),new Me(h,1-g),new Me(y,1-d)]:[new Me(o,1-l),new Me(u,1-p),new Me(f,1-g),new Me(m,1-d)]}};function Lf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vr=class i extends ws{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Er=class i extends It{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,p=new V,h=new Me,f=new V,g=new V,y=new V,m=0,d=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,f.x=d*1,f.y=-m,f.z=d*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[E+1].x-e[E].x,d=e[E+1].y-e[E].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let E=0;E<=t;E++){let T=n+E*u*s,_=Math.sin(T),S=Math.cos(T);for(let b=0;b<=e.length-1;b++){p.x=e[b].x*_,p.y=e[b].y,p.z=e[b].x*S,a.push(p.x,p.y,p.z),h.x=E/t,h.y=b/(e.length-1),o.push(h.x,h.y);let x=l[3*b+0]*_,v=l[3*b+1],A=l[3*b+0]*S;c.push(x,v,A)}}for(let E=0;E<t;E++)for(let T=0;T<e.length-1;T++){let _=T+E*e.length,S=_,b=_+e.length,x=_+e.length+1,v=_+1;r.push(S,b,v),r.push(x,v,b)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Cs=class i extends ws{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qt=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,h=t/l,f=[],g=[],y=[],m=[];for(let d=0;d<u;d++){let E=d*h-a;for(let T=0;T<c;T++){let _=T*p-r;g.push(_,-E,0),y.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let T=E+c*d,_=E+c*(d+1),S=E+1+c*(d+1),b=E+1+c*d;f.push(T,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Le=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new V,h=new V,f=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let E=[],T=d/n,_=a+T*o,S=e*Math.cos(_),b=Math.sqrt(e*e-S*S),x=0;d===0&&a===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let A=v/t,M=s+A*r;p.x=-b*Math.cos(M),p.y=S,p.z=b*Math.sin(M),g.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),m.push(A+x,1-T),E.push(c++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){let T=u[d][E+1],_=u[d][E],S=u[d+1][E],b=u[d+1][E+1];(d!==0||a>0)&&f.push(T,_,b),(d!==n-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gt=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],p=[],h=new V,f=new V,g=new V;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let d=0;d<=s;d++){let E=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(E),f.y=(e+t*Math.cos(m))*Math.sin(E),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),p.push(d/s),p.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let d=(s+1)*y+m-1,E=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(d,E,_),l.push(E,T,_)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _n=class i extends It{constructor(e=new ci(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,l=new V,c=new Me,u=new V,p=[],h=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2));function y(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),E(),d()}function m(T){u=e.getPointAt(T/t,u);let _=a.normals[T],S=a.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,v=Math.sin(x),A=-Math.cos(x);l.x=A*_.x+v*S.x,l.y=A*_.y+v*S.y,l.z=A*_.z+v*S.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let S=(s+1)*(T-1)+(_-1),b=(s+1)*T+(_-1),x=(s+1)*T+_,v=(s+1)*(T-1)+_;g.push(S,b,v),g.push(b,x,v)}}function E(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)c.x=T/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hh(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let s in n)e[s]=n[s]}return e}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Df(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Du={clone:Qi,merge:rn},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eo=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var to=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,o=2*t-n;break;case Yl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xl:a=e,l=2*n-t;break;case Yl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,d=-h*m+2*h*y-h*g,E=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let S=0;S!==o;++S)r[S]=d*a[u+S]+E*a[c+S]+T*a[l+S]+_*a[p+S];return r}},so=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},ro=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ao=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],d=f*h+g*2,E=p[d],T=p[d+1],_=e*h+g*2,S=u[_],b=u[_+1],x=Hf(n,t,E,S,s);r[g]=Nu(x,y,T,b,m)}return r}};function Nu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Uf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Hf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Nu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Uf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break;case Vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Hd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,h=p-n,f=p+n;for(let g=0;g!==n;++g){let y=t[p+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Oa;var Pi=class extends gn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=er;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var lo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="number";var co=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},br=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends gn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=er;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var uo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new uo,Ps=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,fo=class extends Ps{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=ds.get(a);p===void 0&&(p=[],ds.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=ys("img");function l(){u(),t&&t(this);let p=ds.get(this)||[];for(let h=0;h<p.length;h++){let f=p[h];f.onLoad&&f.onLoad(this)}ds.delete(this),r.manager.itemEnd(e)}function c(p){u(),s&&s(p),Pa.remove(`image:${e}`);let h=ds.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(p)}ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Sr=class extends Ps{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Is=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tr=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zl=new wt,kh=new V,zh=new V,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ta=new V,wa=new Vn,Bn=new V,Rr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,wa,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ta,wa,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new V,Vh=new Me,Wh=new Me,en=class extends Rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Wh),t.subVectors(Wh,Vh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ml*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kl=class extends wr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends Is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ar=class extends Rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ql=class extends wr{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=-90,ps=1,Ls=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(fs,ps,e,t);s.layers=this.layers,this.add(s);let r=new en(fs,ps,e,t);r.layers=this.layers,this.add(r);let a=new en(fs,ps,e,t);a.layers=this.layers,this.add(a);let o=new en(fs,ps,e,t);o.layers=this.layers,this.add(o);let l=new en(fs,ps,e,t);l.layers=this.layers,this.add(l);let c=new en(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},po=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pc="\\[\\]\\.:\\/",Bf=new RegExp("["+Pc+"]","g"),Ic="[^"+Pc+"]",Of="[^"+Pc.replace("\\.","")+"]",Gf=/((?:WC+[\/:])*)/.source.replace("WC",Ic),kf=/(WCOD+)?/.source.replace("WCOD",Of),zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),Vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Wf=new RegExp("^"+Gf+kf+zf+Vf+"$"),Xf=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],jl=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bf,"")}static parseTrackName(e){let t=Wf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(t.objectIndex)||Ra.includes(s)||Ra.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=jl;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var ec=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Lc(i,e,t,n){let s=Yf(n);switch(t){case _c:return i*e;case vc:return i*e/s.components*s.byteLength;case _o:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:case To:return Math.max(i,16)*Math.max(e,8)/4;case Eo:case So:return Math.max(i,8)*Math.max(e,8)/2;case wo:case Ro:case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Br:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case qo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yf(i){switch(i){case cn:case mc:return{byteLength:1,components:1};case Fs:case gc:case In:return{byteLength:2,components:1};case xo:case yo:return{byteLength:2,components:4};case Pn:case go:case vn:return{byteLength:4,components:1};case xc:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function id(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zf(i){let e=new WeakMap;function t(l,c){let u=l.array,p=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,p),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let p=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,p);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let y=h[f],m=h[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let g=0,y=h.length;g<y;g++){let m=h[g];i.bufferSubData(u,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gp=`#ifdef USE_ANISOTROPY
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,Yp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sm=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,y0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,v0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Jf,alphahash_pars_fragment:$f,alphamap_fragment:Kf,alphamap_pars_fragment:Qf,alphatest_fragment:jf,alphatest_pars_fragment:ep,aomap_fragment:tp,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:yp,defaultnormal_vertex:_p,displacementmap_pars_vertex:Mp,displacementmap_vertex:vp,emissivemap_fragment:Ep,emissivemap_pars_fragment:bp,colorspace_fragment:Sp,colorspace_pars_fragment:Tp,envmap_fragment:wp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Ap,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:Gp,envmap_vertex:Pp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Up,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Bp,lights_pars_begin:Op,lights_toon_fragment:kp,lights_toon_pars_fragment:zp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:Yp,lights_fragment_begin:qp,lights_fragment_maps:Zp,lights_fragment_end:Jp,lightprobes_pars_fragment:$p,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:em,map_fragment:tm,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:am,morphinstance_vertex:om,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:dm,normal_fragment_maps:fm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:vm,opaque_fragment:Em,packing:bm,premultiplied_alpha_fragment:Sm,project_vertex:Tm,dithering_fragment:wm,dithering_pars_fragment:Rm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Nm,skinning_pars_vertex:Fm,skinning_vertex:Um,skinnormal_vertex:Hm,specularmap_fragment:Bm,specularmap_pars_fragment:Om,tonemapping_fragment:Gm,tonemapping_pars_fragment:km,transmission_fragment:zm,transmission_pars_fragment:Vm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:Ym,worldpos_vertex:qm,background_vert:Zm,background_frag:Jm,backgroundCube_vert:$m,backgroundCube_frag:Km,cube_vert:Qm,cube_frag:jm,depth_vert:e0,depth_frag:t0,distance_vert:n0,distance_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:d0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:x0,meshphysical_vert:y0,meshphysical_frag:_0,meshtoon_vert:M0,meshtoon_frag:v0,points_vert:E0,points_frag:b0,shadow_vert:S0,shadow_frag:T0,sprite_vert:w0,sprite_frag:R0},zr=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Zi});r.uniforms.tEquirect.value=t;let a=new C(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=on),new Ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},nl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new C(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hi||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(i,e,t){return new zr(i,{minFilter:$i,generateMipmaps:e,type:In,colorSpace:tr,depthBuffer:t})}function Os(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:ln,blending:Zi,depthTest:!1,depthWrite:!1})}function Uu(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hu(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var A0=256,Bu=256,C0=512,Fc=class{constructor(e){this._cubeMapGenerator=new nl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jo(6/r),16),A0),o=Math.min(2*a,Bu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=il(a,!1,!1),n.texture.minFilter=on);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P0());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hi||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jo(s),Bu),C0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P0(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Qn={basic:{uniforms:rn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:rn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:rn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:rn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:rn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:rn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:rn([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:rn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:rn([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:rn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:rn([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:rn([He.common,He.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:rn([He.lights,He.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Qn.physical={uniforms:rn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var el={r:0,b:0,g:0},I0=new wt,sd=new st;sd.set(-1,0,0,0,1,0,0,0,1);function L0(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,u=null,p=0,h=null,f=new WeakMap,g=null;function y(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===hi||x===Di||x===Lr||x===Dr)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=e.get(b)}return b}function m(S){let b=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let v=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==v){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new Fc(i)),x.renderTarget=g.fromTexture(b,v,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function d(S){let b=!1,x=y(S);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(S,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new C(new Qe(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Qi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sd),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,(u!==x||p!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new C(new qt(2,2),new Mn({name:"BackgroundMaterial",uniforms:Qi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,b){S.getRGB(el,Cc(i)),t.buffers.color.setClear(el.r,el.g,el.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(a,o)},render:d,addToRenderList:E,dispose:_}}function D0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(F,B,U,Y,D){let q=!1,z=p(F,Y,U,B);r!==z&&(r=z,c(r.object)),q=f(F,Y,U,D),q&&g(F,Y,U,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(F,B,U,Y),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function p(F,B,U,Y){let D=Y.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let z=F.isInstancedMesh===!0?F.id:0,O=q[z];O===void 0&&(O={},q[z]=O);let J=O[U.id];J===void 0&&(J={},O[U.id]=J);let K=J[D];return K===void 0&&(K=h(l()),J[D]=K),K}function h(F){let B=[],U=[],Y=[];for(let D=0;D<t;D++)B[D]=0,U[D]=0,Y[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:Y,object:F,attributes:{},index:null}}function f(F,B,U,Y){let D=r.attributes,q=B.attributes,z=0,O=U.getAttributes();for(let J in O)if(O[J].location>=0){let G=D[J],P=q[J];if(P===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(P=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(P=F.instanceColor)),G===void 0||G.attribute!==P||P&&G.data!==P.data)return!0;z++}return r.attributesNum!==z||r.index!==Y}function g(F,B,U,Y){let D={},q=B.attributes,z=0,O=U.getAttributes();for(let J in O)if(O[J].location>=0){let G=q[J];G===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(G=F.instanceColor));let P={};P.attribute=G,G&&G.data&&(P.data=G.data),D[J]=P,z++}r.attributes=D,r.attributesNum=z,r.index=Y}function y(){let F=r.newAttributes;for(let B=0,U=F.length;B<U;B++)F[B]=0}function m(F){d(F,0)}function d(F,B){let U=r.newAttributes,Y=r.enabledAttributes,D=r.attributeDivisors;U[F]=1,Y[F]===0&&(i.enableVertexAttribArray(F),Y[F]=1),D[F]!==B&&(i.vertexAttribDivisor(F,B),D[F]=B)}function E(){let F=r.newAttributes,B=r.enabledAttributes;for(let U=0,Y=B.length;U<Y;U++)B[U]!==F[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function T(F,B,U,Y,D,q,z){z===!0?i.vertexAttribIPointer(F,B,U,D,q):i.vertexAttribPointer(F,B,U,Y,D,q)}function _(F,B,U,Y){y();let D=Y.attributes,q=U.getAttributes(),z=B.defaultAttributeValues;for(let O in q){let J=q[O];if(J.location>=0){let K=D[O];if(K===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let G=K.normalized,P=K.itemSize,oe=e.get(K);if(oe===void 0)continue;let Z=oe.buffer,ae=oe.type,Q=oe.bytesPerElement,Te=ae===i.INT||ae===i.UNSIGNED_INT||K.gpuType===go;if(K.isInterleavedBufferAttribute){let ge=K.data,Se=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ke=K.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let W=0;W<J.locationSize;W++)d(J.location+W,ge.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let W=0;W<J.locationSize;W++)m(J.location+W);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let W=0;W<J.locationSize;W++)T(J.location+W,P/J.locationSize,ae,G,Se*Q,(ke+P/J.locationSize*W)*Q,Te)}else{if(K.isInstancedBufferAttribute){for(let ge=0;ge<J.locationSize;ge++)d(J.location+ge,K.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<J.locationSize;ge++)m(J.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ge=0;ge<J.locationSize;ge++)T(J.location+ge,P/J.locationSize,ae,G,P*Q,P/J.locationSize*ge*Q,Te)}}else if(z!==void 0){let G=z[O];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(J.location,G);break;case 3:i.vertexAttrib3fv(J.location,G);break;case 4:i.vertexAttrib4fv(J.location,G);break;default:i.vertexAttrib1fv(J.location,G)}}}}E()}function S(){A();for(let F in n){let B=n[F];for(let U in B){let Y=B[U];for(let D in Y){let q=Y[D];for(let z in q)u(q[z].object),delete q[z];delete Y[D]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let U in B){let Y=B[U];for(let D in Y){let q=Y[D];for(let z in q)u(q[z].object),delete q[z];delete Y[D]}}delete n[F.id]}function x(F){for(let B in n){let U=n[B];for(let Y in U){let D=U[Y];if(D[F.id]===void 0)continue;let q=D[F.id];for(let z in q)u(q[z].object),delete q[z];delete D[F.id]}}}function v(F){for(let B in n){let U=n[B],Y=F.isInstancedMesh===!0?F.id:0,D=U[Y];if(D!==void 0){for(let q in D){let z=D[q];for(let O in z)u(z[O].object),delete z[O];delete D[q]}delete U[Y],Object.keys(U).length===0&&delete n[B]}}}function A(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function N0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==cn&&x!==vn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:_,maxSamples:S,samples:b}}function U0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Cn,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||n!==0||s;return s=h,n=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,f){let g=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,T=E*4,_=d.clippingState||null;l.value=_,_=u(g,h,T,f);for(let S=0;S!==T;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,h,f,g){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=f+y*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,_=f;T!==y;++T,_+=4)a.copy(p[T]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Ou=256,H0=3,B0=20,rd=256,ad=16,O0=3,G0=new V,k0=new Oe,Bs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=G0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(k0));let m=new Ls(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ou,jo(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Di?this._setSize(e.image.length===0?Ou:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=il(e,!1,!1),n=Math.log2(e)-H0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=V0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function z0(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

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
	`)}function V0(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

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
	`)}function W0(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B0}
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
	`)}function X0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Lr||f===Dr)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new zr(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Lr||f===Dr,y=f===hi||f===Di;if(g||y){let m=t.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Bs(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let E=h.image;return g&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Bs(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Lr?h.mapping=hi:f===Dr&&(h.mapping=Di),h}function l(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Y0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function q0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function p(g){let y=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let E=y!==null?y.count:m.count-1,T=m.count>=65535?lr:or,_=new T(Math.ceil(E/3)*6,1),S=_.array;if(y!==null){let x=y.array;d=y.version;for(let v=0,A=0;v<E;v+=3){let M=x[v+0],F=x[v+1],B=x[v+2];S[A++]=M,S[A++]=F,S[A++]=F,S[A++]=B,S[A++]=B,S[A++]=M}}else{d=m.version;for(let x=0,v=0;x<E;x+=3){let A=x+0,M=x+1,F=x+2;S[v++]=A,S[v++]=M,S[v++]=M,S[v++]=F,S[v++]=F,S[v++]=A}}_.version=d;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Z0(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),t.update(h,n,1)}function c(p,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,p*a,f),t.update(h,n,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function J0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $0(i,e,t){let n=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==p){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let _=o.attributes.position.count*T,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*S*4*p),x=new ir(b,_,S,p);x.type=vn,x.needsUpdate=!0;let v=T*4;for(let M=0;M<p;M++){let F=m[M],B=d[M],U=E[M],Y=_*S*4*M;for(let D=0;D<F.count;D++){let q=D*v;f===!0&&(s.fromBufferAttribute(F,D),b[Y+q+0]=s.x,b[Y+q+1]=s.y,b[Y+q+2]=s.z,b[Y+q+3]=0),g===!0&&(s.fromBufferAttribute(B,D),b[Y+q+4]=s.x,b[Y+q+5]=s.y,b[Y+q+6]=s.z,b[Y+q+7]=0),y===!0&&(s.fromBufferAttribute(U,D),b[Y+q+8]=s.x,b[Y+q+9]=s.y,b[Y+q+10]=s.z,b[Y+q+11]=U.itemSize===4?s.w:1)}}h={count:p,texture:x,size:new Me(_,S)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function K0(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Q0={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function j0(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new It;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));let p=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new C(u,p),f=new Ar(-1,1,1,-1,0,1),g=null,y=null,m=!1,d,E=null,T=[],_=!1,S=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let v=0;v<T.length;v++){let A=T[v];A.setSize&&A.setSize(b,x)}},this.setEffects=function(b){T=b,_=T.length>0&&T[0].isRenderPass===!0;let x=a.width,v=a.height;T.length>0&&o===null&&(o=new pn(x,v,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,v,{type:In,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&T.some(M=>M.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new li(x,v),r===!0&&(c.format=$n,c.type=Ki)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let M=0;M<T.length;M++){let F=T[M];F.setSize&&F.setSize(x,v),A&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Jn&&T.length===0)return!1;if(E=x,x!==null){let v=x.width,A=x.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return _===!1&&b.setRenderTarget(a),d=b.toneMapping,b.toneMapping=Jn,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=d,m=!0;let x=performance.now(),v=(x-S)/1e3;S=x;let A=a,M=o;for(let F=0;F<T.length;F++){let B=T[F];B.enabled!==!1&&(B.render(b,M,A,v),B.needsSwap!==!1&&(A=M,M=M===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,p.defines={},mt.getTransfer(g)===Et&&(p.defines.SRGB_TRANSFER="");let F=Q0[y];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(E),b.render(h,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var od=new nn,ld=new li(1,1),cd=new ur(1),hd=new ir,ud=new Va,dd=new hr,Gu=[],ku=[],zu=new Float32Array(16),Vu=new Float32Array(9),Wu=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Xt(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),Xt(t,n)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),Xt(t,n)}}function og(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function al(i){return i.version===0&&(i.compareFunction=Sc,i.needsUpdate=!0),i}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(ld):r=od,t.setTexture2D(e||r,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(cd):r=dd,t.setTextureCube(e||r,s)}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function _g(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return yg}}function Mg(i,e){i.uniform1fv(this.addr,e)}function vg(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Eg(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function bg(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Sg(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wg(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rg(i,e){i.uniform1iv(this.addr,e)}function Ag(i,e){i.uniform2iv(this.addr,e)}function Cg(i,e){i.uniform3iv(this.addr,e)}function Pg(i,e){i.uniform4iv(this.addr,e)}function Ig(i,e){i.uniform1uiv(this.addr,e)}function Lg(i,e){i.uniform2uiv(this.addr,e)}function Dg(i,e){i.uniform3uiv(this.addr,e)}function Ng(i,e){i.uniform4uiv(this.addr,e)}function Fg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(ld):a=od;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ug(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ud,r[a])}function Hg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(cd):a=dd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Bg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hd,r[a])}function Og(i){switch(i){case 5126:return Mg;case 35664:return vg;case 35665:return Eg;case 35666:return bg;case 35674:return Sg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Bg}}var Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_g(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xu(t,c===void 0?new Uc(o,i,e):new Hc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Bc(o),Xu(t,p)),t=p}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Gg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kg=37297,zg=0;function Vg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qu=new st;function Wg(i){mt._getMatrix(qu,mt.workingColorSpace,i);let e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case nr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Vg(i.getShaderSource(e),o)}else return r}function Xg(i,e){let t=Wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yg={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[Ir]:"ACESFilmic",[uc]:"AgX",[dc]:"Neutral",[hc]:"Custom"};function qg(i,e){let t=Yg[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new V;function Zg(){mt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function $g(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kr(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(Qg,jg)}function jg(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oc(t)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(ex,tx)}function tx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var nx={[Pr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function ix(i){return nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[Di]:"ENVMAP_MODE_REFRACTION"};function rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[ac]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};function ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ax[i.combine]||"ENVMAP_BLENDING_NONE"}function lx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ix(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rx(t),p=ox(t),h=Jg(t),f=$g(r),g=s.createProgram(),y,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(y=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ct.tonemapping_pars_fragment:"",t.toneMapping!==Jn?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Xg("linearToOutputTexel",t.outputColorSpace),Zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Oc(a),a=Ju(a,t),a=$u(a,t),o=Oc(o),o=Ju(o,t),o=$u(o,t),a=Ku(a),o=Ku(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=d+y+a,T=d+m+o,_=Yu(s,s.VERTEX_SHADER,E),S=Yu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,_),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(M){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",Y=F.trim(),D=B.trim(),q=U.trim(),z=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,S);else{let J=Zu(s,_,"vertex"),K=Zu(s,S,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+Y+`
`+J+`
`+K)}else Y!==""?Ke("WebGLProgram: Program Info Log:",Y):(D===""||q==="")&&(O=!1);O&&(M.diagnostics={runnable:z,programLog:Y,vertexShader:{log:D,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(_),s.deleteShader(S),x=new Hs(s,g),v=Kg(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,kg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var cx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=cx++,this.code=e,this.usedTimes=0}};function hx(i){return i===Ni||i===Br||i===Or}function ux(i,e,t,n,s,r){let a=new sr,o=new Gc,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,A,M,F,B){let U=M.fog,Y=F.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||D,q),O=h[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let K=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,G=K!==void 0?K.length:0,P=0;Y.morphAttributes.position!==void 0&&(P=1),Y.morphAttributes.normal!==void 0&&(P=2),Y.morphAttributes.color!==void 0&&(P=3);let oe,Z,ae,Q;if(O){let Ue=Qn[O];oe=Ue.vertexShader,Z=Ue.fragmentShader}else{oe=x.vertexShader,Z=x.fragmentShader;let Ue=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Ue,lt),ae=Ue.id,Q=lt.id}let Te=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Se=F.isInstancedMesh===!0,ke=F.isBatchedMesh===!0,W=!!x.map,H=!!x.matcap,te=!!z,I=te&&z.isPMREMTexture===!0,L=!!x.aoMap,j=!!x.lightMap,se=!!x.bumpMap&&x.wireframe===!1,ee=!!x.normalMap,le=!!x.displacementMap,he=!!x.emissiveMap,ve=!!x.metalnessMap,Ne=!!x.roughnessMap,We=x.anisotropy>0,X=x.clearcoat>0,bt=x.diffuseRoughness>0,it=x.dispersion>0,ut=x.retroreflectivity>0,Ee=x.iridescence>0,St=x.sheen>0,Xe=x.transmission>0,$e=We&&!!x.anisotropyMap,N=X&&!!x.clearcoatMap,w=X&&!!x.clearcoatNormalMap,ne=X&&!!x.clearcoatRoughnessMap,xe=bt&&!!x.diffuseRoughnessMap,me=Ee&&!!x.iridescenceMap,be=Ee&&!!x.iridescenceThicknessMap,Re=St&&!!x.sheenColorMap,ue=St&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Ce=!!x.specularColorMap,Ge=!!x.specularIntensityMap,k=Xe&&!!x.transmissionMap,de=Xe&&!!x.thicknessMap,ye=!!x.gradientMap,we=!!x.alphaMap,De=x.alphaTest>0,Fe=!!x.alphaHash,et=!!x.extensions,_e=Jn;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(_e=i.toneMapping);let ot=I?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qe={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:Z,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:ke,batchingColor:ke&&F._colorsTexture!==null,instancing:Se,instancingColor:Se&&F.instanceColor!==null,instancingMorph:Se&&F.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:W,matcap:H,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:I,envMapMaxLod:I?ot.length-1:null,envMapSize:I?ot[0].width:null,aoMap:L,lightMap:j,bumpMap:se,normalMap:ee,displacementMap:le,emissiveMap:he,normalMapObjectSpace:ee&&x.normalMapType===gu,normalMapTangentSpace:ee&&x.normalMapType===Qo,packedNormalMap:ee&&x.normalMapType===Qo&&hx(x.normalMap.format),metalnessMap:ve,roughnessMap:Ne,anisotropy:We,anisotropyMap:$e,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:ne,diffuseRoughness:bt,diffuseRoughnessMap:xe,dispersion:it,retroreflection:ut,iridescence:Ee,iridescenceMap:me,iridescenceThicknessMap:be,sheen:St,sheenColorMap:Re,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Ce,specularIntensityMap:Ge,transmission:Xe,transmissionMap:k,thicknessMap:de,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:De,alphaHash:Fe,combine:x.combine,mapUv:W&&f(x.map.channel),aoMapUv:L&&f(x.aoMap.channel),lightMapUv:j&&f(x.lightMap.channel),bumpMapUv:se&&f(x.bumpMap.channel),normalMapUv:ee&&f(x.normalMap.channel),displacementMapUv:le&&f(x.displacementMap.channel),emissiveMapUv:he&&f(x.emissiveMap.channel),metalnessMapUv:ve&&f(x.metalnessMap.channel),roughnessMapUv:Ne&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&f(x.sheenRoughnessMap.channel),specularMapUv:fe&&f(x.specularMap.channel),specularColorMapUv:Ce&&f(x.specularColorMap.channel),specularIntensityMapUv:Ge&&f(x.specularIntensityMap.channel),transmissionMapUv:k&&f(x.transmissionMap.channel),thicknessMapUv:de&&f(x.thicknessMap.channel),alphaMapUv:we&&f(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ee||We),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(W||we),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ge,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:P,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:W&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:he&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dt,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)v.push(A),v.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(v,x),d(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function d(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){let v=h[x.type],A;if(v){let M=Qn[v];A=Du.clone(M.uniforms)}else A=x.uniforms;return A}function T(x,v){let A=u.get(v);return A!==void 0?++A.usedTimes:(A=new lx(i,v,x,s),c.push(A),u.set(v,A)),A}function _(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:E,acquireProgram:T,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function dx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ju(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,y,m,d){let E=i[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:d},i[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=g,E.materialVariant=a(h),E.groupOrder=y,E.renderOrder=h.renderOrder,E.z=m,E.group=d),e++,E}function l(h,f,g,y,m,d,E){E.reversedDepth===!0&&(m=-m);let T=o(h,f,g,y,m,d);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(h,f,g,y,m,d){let E=o(h,f,g,y,m,d);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function u(h,f){t.length>1&&t.sort(h||fx),n.length>1&&n.sort(f||ju),s.length>1&&s.sort(f||ju)}function p(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function px(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ed,i.set(n,[a])):s>=r.length?(a=new ed,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Oe};break;case"SpotLight":t={position:new V,direction:new V,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xx=0;function yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _x(i){let e=new mx,t=gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new wt,a=new wt;function o(c){let u=0,p=0,h=0,f=0,g=0,y=0,m=0,d=0,E=0,T=0,_=0,S=0,b=0,x=0,v=0,A=0;c.sort(yx);for(let F=0,B=c.length;F<B;F++){let U=c[F],Y=U.color,D=U.intensity,q=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ni?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=Y.r*D,p+=Y.g*D,h+=Y.b*D;else if(U.isSunLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,K=t.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=z;let G=J.getViewportCount();for(let P=0;P<G;P++)n.sunShadowMatrix[y+P]=J.getMatrix(P),n.sunShadowCascade[y+P]=J._cascadeData[P];y+=G,g++}n.sun[f]=O,f++}else if(U.isDirectionalLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,K=t.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=U.shadow.matrix,S++}n.directional[m]=O,m++}else if(U.isSpotLight){let O=e.get(U);O.position.setFromMatrixPosition(U.matrixWorld),O.color.copy(Y).multiplyScalar(D),O.distance=q,O.coneCos=Math.cos(U.angle),O.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),O.decay=U.decay,n.spot[E]=O;let J=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,J.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[E]=J.matrix,U.castShadow){let K=t.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.spotShadow[E]=K,n.spotShadowMap[E]=z,x++}E++}else if(U.isRectAreaLight){let O=e.get(U);O.color.copy(Y).multiplyScalar(D),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=O,T++}else if(U.isPointLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),O.distance=U.distance,O.decay=U.decay,U.castShadow){let J=U.shadow,K=t.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,n.pointShadow[d]=K,n.pointShadowMap[d]=z,n.pointShadowMatrix[d]=U.shadow.matrix,b++}n.point[d]=O,d++}else if(U.isHemisphereLight){let O=e.get(U);O.skyColor.copy(U.color).multiplyScalar(D),O.groundColor.copy(U.groundColor).multiplyScalar(D),n.hemi[_]=O,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let M=n.hash;(M.sunLength!==f||M.directionalLength!==m||M.pointLength!==d||M.spotLength!==E||M.rectAreaLength!==T||M.hemiLength!==_||M.numSunShadows!==g||M.numDirectionalShadows!==S||M.numPointShadows!==b||M.numSpotShadows!==x||M.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=E,n.rectArea.length=T,n.point.length=d,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,M.sunLength=f,M.directionalLength=m,M.pointLength=d,M.spotLength=E,M.rectAreaLength=T,M.hemiLength=_,M.numSunShadows=g,M.numDirectionalShadows=S,M.numPointShadows=b,M.numSpotShadows=x,M.numSpotMaps=v,n.version=xx++)}function l(c,u){let p=0,h=0,f=0,g=0,y=0,m=0,d=u.matrixWorldInverse;for(let E=0,T=c.length;E<T;E++){let _=c[E];if(_.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),p++}else if(_.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),h++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(_.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),f++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function td(i){let e=new _x(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new td(i),e.set(s,[o])):r>=a.length?(o=new td(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`,bx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Sx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],nd=new wt,Gr=new V,Nc=new V;function Tx(i,e,t){let n=new Ti,s=new Me,r=new Me,a=new At,o=new to,l=new no,c={},u=t.maxTextureSize,p={[Li]:ln,[ln]:Li,[Dt]:Dt},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:vx,fragmentShader:Ex}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new C(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let d=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===qh&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let A=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Zi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=d!==this.type;U&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(D=>D.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,D=b.length;Y<D;Y++){let q=b[Y],z=q.shadow;if(z===void 0){Ke("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let O=z.getFrameExtents();s.multiply(O),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,z.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=J,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ds){if(q.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pn(s.x,s.y,{format:Ni,type:In,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new li(s.x,s.y,vn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=kn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut}else q.isPointLight?(z.map=new zr(s.x),z.map.depthTexture=new ur(s.x,Pn)):(z.map=new pn(s.x,s.y),z.map.depthTexture=new li(s.x,s.y,Pn)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=kn,this.type===Pr?(z.map.depthTexture.compareFunction=J?bc:Ec,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,v);let G=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let P=0;P<K;P++){let oe=z.getCamera(P);if(q.isPointLight){let Z=z.camera,ae=z.matrix,Q=q.distance||Z.far;Q!==Z.far&&(Z.far=Q,Z.updateProjectionMatrix()),Gr.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Gr),Nc.copy(Z.position),Nc.add(bx[P]),Z.up.copy(Sx[P]),Z.lookAt(Nc),Z.updateMatrixWorld(),ae.makeTranslation(-Gr.x,-Gr.y,-Gr.z),nd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,P),i.clear();else{P===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(P);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}n=z.getFrustum(P),_(x,v,oe,q,G,this.type)}z.isPointLightShadow!==!0&&this.type===Ds&&E(z,v),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(A,M,F)};function E(b,x){let v=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:Ni,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,h,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function T(b,x,v,A){let M=null,F=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)M=F;else if(M=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=M.uuid,U=x.uuid,Y=c[B];Y===void 0&&(Y={},c[B]=Y);let D=Y[U];D===void 0&&(D=M.clone(),Y[U]=D,x.addEventListener("dispose",S)),M=D}if(M.visible=x.visible,M.wireframe=x.wireframe,A===Ds?M.side=x.shadowSide!==null?x.shadowSide:x.side:M.side=x.shadowSide!==null?x.shadowSide:p[x.side],M.alphaMap=x.alphaMap,M.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,M.map=x.map,M.clipShadows=x.clipShadows,M.clippingPlanes=x.clippingPlanes,M.clipIntersection=x.clipIntersection,M.displacementMap=x.displacementMap,M.displacementScale=x.displacementScale,M.displacementBias=x.displacementBias,M.wireframeLinewidth=x.wireframeLinewidth,M.linewidth=x.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=i.properties.get(M);B.light=v}return M}function _(b,x,v,A,M,F){if(b.visible===!1)return;if(b.layers.test(M)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Ds)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let Y=e.update(b),D=b.material;if(Array.isArray(D)){let q=Y.groups;for(let z=0,O=q.length;z<O;z++){let J=q[z],K=D[J.materialIndex];if(K&&K.visible){let G=T(b,K,A,F);b.onBeforeShadow(i,b,x,v,Y,G,J),i.renderBufferDirect(v,null,Y,G,b,J),b.onAfterShadow(i,b,x,v,Y,G,J)}}}else if(D.visible){let q=T(b,D,A,F);b.onBeforeShadow(i,b,x,v,Y,q,null),i.renderBufferDirect(v,null,Y,q,b,null),b.onAfterShadow(i,b,x,v,Y,q,null)}}let U=b.children;for(let Y=0,D=U.length;Y<D;Y++)_(U[Y],x,v,A,M,F)}function S(b){b.target.removeEventListener("dispose",S);for(let v in c){let A=c[v],M=b.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}function wx(i,e){function t(){let k=!1,de=new At,ye=null,we=new At(0,0,0,0);return{setMask:function(De){ye!==De&&!k&&(i.colorMask(De,De,De,De),ye=De)},setLocked:function(De){k=De},setClear:function(De,Fe,et,_e,ot){ot===!0&&(De*=_e,Fe*=_e,et*=_e),de.set(De,Fe,et,_e),we.equals(de)===!1&&(i.clearColor(De,Fe,et,_e),we.copy(de))},reset:function(){k=!1,ye=null,we.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,ye=null,we=null,De=null;return{setReversed:function(Fe){if(de!==Fe){let et=e.get("EXT_clip_control");Fe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),de=Fe;let _e=De;De=null,this.setClear(_e)}},getReversed:function(){return de},setTest:function(Fe){Fe?ge(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Fe){ye!==Fe&&!k&&(i.depthMask(Fe),ye=Fe)},setFunc:function(Fe){if(de&&(Fe=Ru[Fe]),we!==Fe){switch(Fe){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Fe}},setLocked:function(Fe){k=Fe},setClear:function(Fe){De!==Fe&&(De=Fe,de&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){k=!1,ye=null,we=null,De=null,de=!1}}}function s(){let k=!1,de=null,ye=null,we=null,De=null,Fe=null,et=null,_e=null,ot=null;return{setTest:function(qe){k||(qe?ge(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(qe){de!==qe&&!k&&(i.stencilMask(qe),de=qe)},setFunc:function(qe,Ue,lt){(ye!==qe||we!==Ue||De!==lt)&&(i.stencilFunc(qe,Ue,lt),ye=qe,we=Ue,De=lt)},setOp:function(qe,Ue,lt){(Fe!==qe||et!==Ue||_e!==lt)&&(i.stencilOp(qe,Ue,lt),Fe=qe,et=Ue,_e=lt)},setLocked:function(qe){k=qe},setClear:function(qe){ot!==qe&&(i.clearStencil(qe),ot=qe)},reset:function(){k=!1,de=null,ye=null,we=null,De=null,Fe=null,et=null,_e=null,ot=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},p={},h={},f=new WeakMap,g=[],y=null,m=!1,d=null,E=null,T=null,_=null,S=null,b=null,x=null,v=new Oe(0,0,0),A=0,M=!1,F=null,B=null,U=null,Y=null,D=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,O=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=O>=1):J.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=O>=2);let K=null,G={},P=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Z=new At().fromArray(P),ae=new At().fromArray(oe);function Q(k,de,ye,we){let De=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(k,Fe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ye;et++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(de+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Fe}let Te={};Te[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(gs),ee(!1),le(tc),ge(i.CULL_FACE),j(Zi);function ge(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Se(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function ke(k,de){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===de&&h[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),h[i.DRAW_FRAMEBUFFER]=de,h[i.READ_FRAMEBUFFER]=de,!0):h[k]===de?!1:(i.bindFramebuffer(k,de),h[k]=de,!0)}function W(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function H(k,de){let ye=g,we=!1;if(k){ye=f.get(de),ye===void 0&&(ye=[],f.set(de,ye));let De=k.textures;if(ye.length!==De.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,et=De.length;Fe<et;Fe++)ye[Fe]=i.COLOR_ATTACHMENT0+Fe;ye.length=De.length,we=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,we=!0);we&&i.drawBuffers(ye)}function te(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let I={[Ji]:i.FUNC_ADD,[Jh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};I[Kh]=i.MIN,I[Qh]=i.MAX;let L={[jh]:i.ZERO,[eu]:i.ONE,[tu]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function j(k,de,ye,we,De,Fe,et,_e,ot,qe){if(k===Zi){m===!0&&(Se(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),k!==Zh){if(k!==d||qe!==M){if((E!==Ji||S!==Ji)&&(i.blendEquation(i.FUNC_ADD),E=Ji,S=Ji),qe)switch(k){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nt:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",k);break}else switch(k){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",k);break}T=null,_=null,b=null,x=null,v.set(0,0,0),A=0,d=k,M=qe}return}De=De||de,Fe=Fe||ye,et=et||we,(de!==E||De!==S)&&(i.blendEquationSeparate(I[de],I[De]),E=de,S=De),(ye!==T||we!==_||Fe!==b||et!==x)&&(i.blendFuncSeparate(L[ye],L[we],L[Fe],L[et]),T=ye,_=we,b=Fe,x=et),(_e.equals(v)===!1||ot!==A)&&(i.blendColor(_e.r,_e.g,_e.b,ot),v.copy(_e),A=ot),d=k,M=!1}function se(k,de){k.side===Dt?Se(i.CULL_FACE):ge(i.CULL_FACE);let ye=k.side===ln;de&&(ye=!ye),ee(ye),k.blending===Ns&&k.transparent===!1?j(Zi):j(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let we=k.stencilWrite;o.setTest(we),we&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(k){F!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),F=k)}function le(k){k!==Xh?(ge(i.CULL_FACE),k!==B&&(k===tc?i.cullFace(i.BACK):k===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),B=k}function he(k){k!==U&&(z&&i.lineWidth(k),U=k)}function ve(k,de,ye){k?(ge(i.POLYGON_OFFSET_FILL),(Y!==de||D!==ye)&&(Y=de,D=ye,a.getReversed()&&(de=-de,ye=-ye),i.polygonOffset(de,ye))):Se(i.POLYGON_OFFSET_FILL)}function Ne(k){k?ge(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function We(k){k===void 0&&(k=i.TEXTURE0+q-1),K!==k&&(i.activeTexture(k),K=k)}function X(k,de,ye){ye===void 0&&(K===null?ye=i.TEXTURE0+q-1:ye=K);let we=G[ye];we===void 0&&(we={type:void 0,texture:void 0},G[ye]=we),(we.type!==k||we.texture!==de)&&(K!==ye&&(i.activeTexture(ye),K=ye),i.bindTexture(k,de||Te[k]),we.type=k,we.texture=de)}function bt(){let k=G[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function St(){try{i.texSubImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function N(){try{i.texStorage2D(...arguments)}catch(k){je("WebGLState:",k)}}function w(){try{i.texStorage3D(...arguments)}catch(k){je("WebGLState:",k)}}function ne(){try{i.texImage2D(...arguments)}catch(k){je("WebGLState:",k)}}function xe(){try{i.texImage3D(...arguments)}catch(k){je("WebGLState:",k)}}function me(k){return p[k]!==void 0?p[k]:i.getParameter(k)}function be(k,de){p[k]!==de&&(i.pixelStorei(k,de),p[k]=de)}function Re(k){Z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function ue(k){ae.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ae.copy(k))}function fe(k,de){let ye=c.get(de);ye===void 0&&(ye=new WeakMap,c.set(de,ye));let we=ye.get(k);we===void 0&&(we=i.getUniformBlockIndex(de,k.name),i.uniformBlockBinding(de,we,we),ye.set(k,we))}function Ce(k,de,ye){let De=c.get(de).get(k);l[De]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ye),l[De]=ye)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},K=null,G={},h={},l={},f=new WeakMap,g=[],y=null,m=!1,d=null,E=null,T=null,_=null,S=null,b=null,x=null,v=new Oe(0,0,0),A=0,M=!1,F=null,B=null,U=null,Y=null,D=null,Z.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Se,bindFramebuffer:ke,getBoundFramebuffer:W,drawBuffers:H,useProgram:te,setBlending:j,setMaterial:se,setFlipSided:ee,setCullFace:le,setLineWidth:he,setPolygonOffset:ve,setScissorTest:Ne,activeTexture:We,bindTexture:X,unbindTexture:bt,compressedTexImage2D:it,compressedTexImage3D:ut,texImage2D:ne,texImage3D:xe,pixelStorei:be,getParameter:me,updateUBOMapping:fe,uniformBlockBinding:Ce,texStorage2D:N,texStorage3D:w,texSubImage2D:Ee,texSubImage3D:St,compressedTexSubImage2D:Xe,compressedTexSubImage3D:$e,scissor:Re,viewport:ue,reset:Ge}}function Rx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,p=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(N=>g.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,w){return m?new OffscreenCanvas(N,w):ys("canvas")}function E(N,w,ne){let xe=1,me=$e(N);if((me.width>ne||me.height>ne)&&(xe=ne/Math.max(me.width,me.height)),xe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let be=Math.floor(xe*me.width),Re=Math.floor(xe*me.height);h===void 0&&(h=d(be,Re));let ue=w?d(be,Re):h;return ue.width=be,ue.height=Re,ue.getContext("2d").drawImage(N,0,0,be,Re),Ke("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+be+"x"+Re+")."),ue}else return"data"in N&&Ke("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function T(N){return N.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function _(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,w,ne,xe,me,be=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Re;xe&&(Re=e.get("EXT_texture_norm16"),Re||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=w;if(w===i.RED&&(ne===i.FLOAT&&(ue=i.R32F),ne===i.HALF_FLOAT&&(ue=i.R16F),ne===i.UNSIGNED_BYTE&&(ue=i.R8),ne===i.UNSIGNED_SHORT&&Re&&(ue=Re.R16_EXT),ne===i.SHORT&&Re&&(ue=Re.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.R8UI),ne===i.UNSIGNED_SHORT&&(ue=i.R16UI),ne===i.UNSIGNED_INT&&(ue=i.R32UI),ne===i.BYTE&&(ue=i.R8I),ne===i.SHORT&&(ue=i.R16I),ne===i.INT&&(ue=i.R32I)),w===i.RG&&(ne===i.FLOAT&&(ue=i.RG32F),ne===i.HALF_FLOAT&&(ue=i.RG16F),ne===i.UNSIGNED_BYTE&&(ue=i.RG8),ne===i.UNSIGNED_SHORT&&Re&&(ue=Re.RG16_EXT),ne===i.SHORT&&Re&&(ue=Re.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RG16UI),ne===i.UNSIGNED_INT&&(ue=i.RG32UI),ne===i.BYTE&&(ue=i.RG8I),ne===i.SHORT&&(ue=i.RG16I),ne===i.INT&&(ue=i.RG32I)),w===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),ne===i.UNSIGNED_INT&&(ue=i.RGB32UI),ne===i.BYTE&&(ue=i.RGB8I),ne===i.SHORT&&(ue=i.RGB16I),ne===i.INT&&(ue=i.RGB32I)),w===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ue=i.RGBA32UI),ne===i.BYTE&&(ue=i.RGBA8I),ne===i.SHORT&&(ue=i.RGBA16I),ne===i.INT&&(ue=i.RGBA32I)),w===i.RGB&&(ne===i.UNSIGNED_SHORT&&Re&&(ue=Re.RGB16_EXT),ne===i.SHORT&&Re&&(ue=Re.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),w===i.RGBA){let fe=be?nr:mt.getTransfer(me);ne===i.FLOAT&&(ue=i.RGBA32F),ne===i.HALF_FLOAT&&(ue=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ue=fe===Et?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Re&&(ue=Re.RGBA16_EXT),ne===i.SHORT&&Re&&(ue=Re.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(N,w){let ne;return N?w===null||w===Pn||w===Ki?ne=i.DEPTH24_STENCIL8:w===vn?ne=i.DEPTH32F_STENCIL8:w===Fs&&(ne=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pn||w===Ki?ne=i.DEPTH_COMPONENT24:w===vn?ne=i.DEPTH_COMPONENT32F:w===Fs&&(ne=i.DEPTH_COMPONENT16),ne}function v(N,w){return T(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ut&&N.minFilter!==on?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function A(N){let w=new WeakRef(N);n.get(N).__ref=w,g.add(w),y.register(N,w,w)}function M(N){let w=n.get(N).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function F(N){U(N.target)}function B(N){Y(N.target)}function U(N){N.removeEventListener("dispose",F),M(N),q(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&p.delete(N)}function Y(N){N.removeEventListener("dispose",B),M(N),O(N)}function D(){for(let N of g){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?Y(w):U(w))}g.clear(),p.clear()}function q(N){let w=n.get(N);if(w.__webglInit===void 0)return;let ne=N.source,xe=f.get(ne);if(xe){let me=xe[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&z(N),Object.keys(xe).length===0&&f.delete(ne)}n.remove(N)}function z(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let ne=N.source,xe=f.get(ne);delete xe[w.__cacheKey],a.memory.textures--}function O(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ne=N.depthTexture;if(ne&&ne.renderTarget===N&&U(ne),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let be=0;be<w.__webglFramebuffer[me].length;be++)i.deleteFramebuffer(w.__webglFramebuffer[me][be]);else i.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)i.deleteFramebuffer(w.__webglFramebuffer[me]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let xe=N.textures;for(let me=0,be=xe.length;me<be;me++){let Re=n.get(xe[me]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(xe[me])}n.remove(N)}let J=0;function K(){J=0}function G(){return J}function P(N){J=N}function oe(){let N=J;return N>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,N}function Z(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ae(N,w){let ne=n.get(N);if(N.isVideoTexture&&St(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ne.__version!==N.version){let xe=N.image;if(xe===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{j(ne,N,w);return}}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+w)}function Q(N,w){let ne=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){j(ne,N,w);return}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+w)}function Te(N,w){let ne=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){j(ne,N,w);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+w)}function ge(N,w){let ne=n.get(N);if(N.version>0&&ne.__version!==N.version){se(ne,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+w)}let Se={[Gn]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},ke={[Ut]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[pu]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},W={[yu]:i.NEVER,[Sc]:i.ALWAYS,[_u]:i.LESS,[Ec]:i.LEQUAL,[Mu]:i.EQUAL,[bc]:i.GEQUAL,[vu]:i.GREATER,[Eu]:i.NOTEQUAL};function H(N,w){let ne=w.magFilter,xe=w.minFilter;if(w.type===vn&&w.format!==kn&&w.format!==$n&&e.has("OES_texture_float_linear")===!1&&((ne!==Ut||xe!==Ut&&xe!==mo)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Ut,xe=xe!==Ut&&xe!==on&&w.mipmaps.length>0?mo:Ut),i.texParameteri(N,i.TEXTURE_WRAP_S,Se[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Se[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Se[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ke[ne]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ke[xe]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==pc&&w.minFilter!==$i||w.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function te(N,w){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",F),A(w));let xe=w.source,me=f.get(xe);me===void 0&&(me={},f.set(xe,me));let be=Z(w);if(be!==N.__cacheKey){me[be]===void 0&&(me[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),me[be].usedTimes++;let Re=me[N.__cacheKey];Re!==void 0&&(me[N.__cacheKey].usedTimes--,Re.usedTimes===0&&z(w)),N.__cacheKey=be,N.__webglTexture=me[be].texture}return ne}function I(N,w,ne){return Math.floor(Math.floor(N/ne)/w)}function L(N,w,ne,xe){let be=N.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ne,xe,w.data);else{be.sort((Ge,k)=>Ge.start-k.start);let Re=0;for(let Ge=1;Ge<be.length;Ge++){let k=be[Re],de=be[Ge],ye=k.start+k.count,we=I(de.start,w.width,4),De=I(k.start,w.width,4);de.start<=ye+1&&we===De&&I(de.start+de.count-1,w.width,4)===we?k.count=Math.max(k.count,de.start+de.count-k.start):(++Re,be[Re]=de)}be.length=Re+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ge=0,k=be.length;Ge<k;Ge++){let de=be[Ge],ye=Math.floor(de.start/4),we=Math.ceil(de.count/4),De=ye%w.width,Fe=Math.floor(ye/w.width),et=we,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,De,Fe,et,_e,ne,xe,w.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function j(N,w,ne){let xe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xe=i.TEXTURE_3D);let me=te(N,w),be=w.source;t.bindTexture(xe,N.__webglTexture,i.TEXTURE0+ne);let Re=n.get(be);if(be.version!==Re.__version||me===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _e=mt.getPrimaries(mt.workingColorSpace),ot=w.colorSpace===ui?null:mt.getPrimaries(w.colorSpace),qe=w.colorSpace===ui||_e===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let fe=E(w.image,!1,s.maxTextureSize);fe=Xe(w,fe);let Ce=r.convert(w.format,w.colorSpace),Ge=r.convert(w.type),k=b(w.internalFormat,Ce,Ge,w.normalized,w.colorSpace,w.isVideoTexture);H(xe,w);let de,ye=w.mipmaps,we=w.isVideoTexture!==!0,De=Re.__version===void 0||me===!0,Fe=be.dataReady,et=v(w,fe);if(w.isDepthTexture)k=x(w.format===$n,w.type),De&&(we?t.texStorage2D(i.TEXTURE_2D,1,k,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,k,fe.width,fe.height,0,Ce,Ge,null));else if(w.isDataTexture)if(ye.length>0){we&&De&&t.texStorage2D(i.TEXTURE_2D,et,k,ye[0].width,ye[0].height);for(let _e=0,ot=ye.length;_e<ot;_e++)de=ye[_e],we?Fe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,de.width,de.height,Ce,Ge,de.data):t.texImage2D(i.TEXTURE_2D,_e,k,de.width,de.height,0,Ce,Ge,de.data);w.generateMipmaps=!1}else we?(De&&t.texStorage2D(i.TEXTURE_2D,et,k,fe.width,fe.height),Fe&&L(w,fe,Ce,Ge)):t.texImage2D(i.TEXTURE_2D,0,k,fe.width,fe.height,0,Ce,Ge,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,k,ye[0].width,ye[0].height,fe.depth);for(let _e=0,ot=ye.length;_e<ot;_e++)if(de=ye[_e],w.format!==Ln)if(Ce!==null)if(we){if(Fe)if(w.layerUpdates.size>0){let qe=Lc(de.width,de.height,w.format,w.type);for(let Ue of w.layerUpdates){let lt=de.data.subarray(Ue*qe/de.data.BYTES_PER_ELEMENT,(Ue+1)*qe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Ue,de.width,de.height,1,Ce,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,de.width,de.height,fe.depth,Ce,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,k,de.width,de.height,fe.depth,0,de.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,de.width,de.height,fe.depth,Ce,Ge,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,k,de.width,de.height,fe.depth,0,Ce,Ge,de.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{we&&De&&t.texStorage2D(i.TEXTURE_2D,et,k,ye[0].width,ye[0].height);for(let _e=0,ot=ye.length;_e<ot;_e++)de=ye[_e],w.format!==Ln?Ce!==null?we?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,de.width,de.height,Ce,de.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,k,de.width,de.height,0,de.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Fe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,de.width,de.height,Ce,Ge,de.data):t.texImage2D(i.TEXTURE_2D,_e,k,de.width,de.height,0,Ce,Ge,de.data)}else if(w.isDataArrayTexture)if(we){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,k,fe.width,fe.height,fe.depth),Fe)if(w.layerUpdates.size>0){let _e=Lc(fe.width,fe.height,w.format,w.type);for(let ot of w.layerUpdates){let qe=fe.data.subarray(ot*_e/fe.data.BYTES_PER_ELEMENT,(ot+1)*_e/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,fe.width,fe.height,1,Ce,Ge,qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ge,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,fe.width,fe.height,fe.depth,0,Ce,Ge,fe.data);else if(w.isData3DTexture)we?(De&&t.texStorage3D(i.TEXTURE_3D,et,k,fe.width,fe.height,fe.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Ge,fe.data)):t.texImage3D(i.TEXTURE_3D,0,k,fe.width,fe.height,fe.depth,0,Ce,Ge,fe.data);else if(w.isFramebufferTexture){if(De)if(we)t.texStorage2D(i.TEXTURE_2D,et,k,fe.width,fe.height);else{let _e=fe.width,ot=fe.height;for(let qe=0;qe<et;qe++)t.texImage2D(i.TEXTURE_2D,qe,k,_e,ot,0,Ce,Ge,null),_e>>=1,ot>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==_e){_e.appendChild(fe),p.add(w),_e.onpaint=lt=>{let Gt=lt.changedElements;for(let bn of p)Gt.includes(bn.image)&&(bn.needsUpdate=!0)},_e.requestPaint();return}let ot;try{ot=_e.getElementImageDefaultSize(fe)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;_e.requestPaint();return}let qe=Math.ceil(ot.width),Ue=Math.ceil(ot.height);if(qe===0||Ue===0)return;(De||N.__width!==qe||N.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=qe,N.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:qe,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(we&&De){let _e=$e(ye[0]);t.texStorage2D(i.TEXTURE_2D,et,k,_e.width,_e.height)}for(let _e=0,ot=ye.length;_e<ot;_e++)de=ye[_e],we?Fe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ce,Ge,de):t.texImage2D(i.TEXTURE_2D,_e,k,Ce,Ge,de);w.generateMipmaps=!1}else if(we){if(De){let _e=$e(fe);t.texStorage2D(i.TEXTURE_2D,et,k,_e.width,_e.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ge,fe)}else t.texImage2D(i.TEXTURE_2D,0,k,Ce,Ge,fe);T(w)&&w.mipmapsAutoUpdate===!0&&_(xe),Re.__version=be.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function se(N,w,ne){if(w.image.length!==6)return;let xe=te(N,w),me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ne);let be=n.get(me);if(me.version!==be.__version||xe===!0){t.activeTexture(i.TEXTURE0+ne);let Re=mt.getPrimaries(mt.workingColorSpace),ue=w.colorSpace===ui?null:mt.getPrimaries(w.colorSpace),fe=w.colorSpace===ui||Re===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Ge=w.image[0]&&w.image[0].isDataTexture,k=[];for(let Ue=0;Ue<6;Ue++)!Ce&&!Ge?k[Ue]=E(w.image[Ue],!0,s.maxCubemapSize):k[Ue]=Ge?w.image[Ue].image:w.image[Ue],k[Ue]=Xe(w,k[Ue]);let de=k[0],ye=r.convert(w.format,w.colorSpace),we=r.convert(w.type),De=b(w.internalFormat,ye,we,w.normalized,w.colorSpace),Fe=w.isVideoTexture!==!0,et=be.__version===void 0||xe===!0,_e=me.dataReady,ot=v(w,de);H(i.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(De=x(w.format===$n,w.type),et)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,de.width,de.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,de.width,de.height,0,ye,we,null)}else if(Ce){Fe&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,De,de.width,de.height);for(let Ue=0;Ue<6;Ue++){qe=k[Ue].mipmaps;for(let lt=0;lt<qe.length;lt++){let Gt=qe[lt];w.format!==Ln?ye!==null?Fe?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,0,0,Gt.width,Gt.height,ye,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,De,Gt.width,Gt.height,0,Gt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,0,0,Gt.width,Gt.height,ye,we,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,De,Gt.width,Gt.height,0,ye,we,Gt.data)}}}else{if(qe=w.mipmaps,Fe&&et){qe.length>0&&ot++;let Ue=$e(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,De,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(Ge){Fe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,k[Ue].width,k[Ue].height,ye,we,k[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,k[Ue].width,k[Ue].height,0,ye,we,k[Ue].data);for(let lt=0;lt<qe.length;lt++){let bn=qe[lt].image[Ue].image;Fe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,0,0,bn.width,bn.height,ye,we,bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,De,bn.width,bn.height,0,ye,we,bn.data)}}else{Fe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ye,we,k[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,ye,we,k[Ue]);for(let lt=0;lt<qe.length;lt++){let Gt=qe[lt];Fe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,0,0,ye,we,Gt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,De,ye,we,Gt.image[Ue])}}}T(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),be.__version=me.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ee(N,w,ne,xe,me,be){let Re=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),fe=b(ne.internalFormat,Re,ue,ne.normalized,ne.colorSpace),Ce=n.get(w),Ge=n.get(ne);if(Ge.__renderTarget=w,!Ce.__hasExternalTextures){let k=Math.max(1,w.width>>be),de=Math.max(1,w.height>>be);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,be,fe,k,de,w.depth,0,Re,ue,null):t.texImage2D(me,be,fe,k,de,0,Re,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,me,Ge.__webglTexture,0,ut(w)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,me,Ge.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(N,w,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let xe=w.depthTexture,me=xe&&xe.isDepthTexture?xe.type:null,be=x(w.stencilBuffer,me),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(w),be,w.width,w.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(w),be,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,be,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,N)}else{let xe=w.textures;for(let me=0;me<xe.length;me++){let be=xe[me],Re=r.convert(be.format,be.colorSpace),ue=r.convert(be.type),fe=b(be.internalFormat,Re,ue,be.normalized,be.colorSpace);Ee(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(w),fe,w.width,w.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(N,w,ne){let xe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(w.depthTexture);me.__renderTarget=w;let be=xe?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),xe?ge(w.depthTexture,0):ae(w.depthTexture,0);let Re=me.__webglTexture,ue=ut(w),fe=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ce=w.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===kn)Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Re,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Re,0);else if(w.depthTexture.format===$n)Ee(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,fe,Re,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,fe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(N){let w=n.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let xe=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xe){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xe.removeEventListener("dispose",me)};xe.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=xe}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let xe=0;xe<6;xe++)he(w.__webglFramebuffer[xe],N,xe);else N.texture.mipmaps.length>0?he(w.__webglFramebuffer[0],N,0):he(w.__webglFramebuffer,N,0);else if(ne){w.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[xe]),w.__webglDepthbuffer[xe]===void 0)w.__webglDepthbuffer[xe]=i.createRenderbuffer(),le(w.__webglDepthbuffer[xe],N,!1);else{let me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,be)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),le(w.__webglDepthbuffer,N,!1);else{let me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(N,w,ne){let xe=n.get(N);w!==void 0&&ee(xe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&ve(N)}function We(N){let w=N.texture,ne=n.get(N),xe=n.get(w);N.addEventListener("dispose",B),A(N);let me=N.textures,be=N.isWebGLCubeRenderTarget===!0,Re=me.length>1;if(Re||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=w.version,a.memory.textures++),be){ne.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps.length>0){ne.__webglFramebuffer[ue]=[];for(let fe=0;fe<w.mipmaps.length;fe++)ne.__webglFramebuffer[ue][fe]=i.createFramebuffer()}else ne.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)ne.__webglFramebuffer[ue]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ue=0,fe=me.length;ue<fe;ue++){let Ce=n.get(me[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ee(N)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ue=0;ue<me.length;ue++){let fe=me[ue];ne.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);let Ce=r.convert(fe.format,fe.colorSpace),Ge=r.convert(fe.type),k=b(fe.internalFormat,Ce,Ge,fe.normalized,fe.colorSpace,N.isXRRenderTarget===!0),de=ut(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,k,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),le(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),H(i.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)ee(ne.__webglFramebuffer[ue][fe],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else ee(ne.__webglFramebuffer[ue],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);T(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ue=0,fe=me.length;ue<fe;ue++){let Ce=me[ue],Ge=n.get(Ce),k=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Ge.__webglTexture),H(k,Ce),ee(ne.__webglFramebuffer,N,Ce,i.COLOR_ATTACHMENT0+ue,k,0),T(Ce)&&_(k)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,xe.__webglTexture),H(ue,w),w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)ee(ne.__webglFramebuffer[fe],N,w,i.COLOR_ATTACHMENT0,ue,fe);else ee(ne.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,ue,0);T(w)?_(ue):w.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&ve(N)}function X(N){let w=N.textures;for(let ne=0,xe=w.length;ne<xe;ne++){let me=w[ne];if(T(me)&&me.mipmapsAutoUpdate===!0){let be=S(N),Re=n.get(me).__webglTexture;t.bindTexture(be,Re),_(be),t.unbindTexture()}}}let bt=[];function it(N){if(N.samples>0){if(Ee(N)===!1){let w=N.textures,ne=N.width,xe=N.height,me=i.COLOR_BUFFER_BIT,be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(N),ue=w.length>1;if(ue)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let Ge=n.get(w[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,me,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+Ce),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&bt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ce]);let Ge=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(N){return Math.min(s.maxSamples,N.samples)}function Ee(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function St(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Xe(N,w){let ne=N.colorSpace,xe=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==tr&&ne!==ui&&(mt.getTransfer(ne)===Et?(xe!==Ln||me!==cn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",ne)),w}function $e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=K,this.getTextureUnits=G,this.setTextureUnits=P,this.setTexture2D=ae,this.setTexture2DArray=Q,this.setTexture3D=Te,this.setTextureCube=ge,this.rebindTextures=Ne,this.setupRenderTarget=We,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ee,this.dispose=D}function Ax(i,e){function t(n,s=ui){let r,a=mt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===Mc)return i.RGB;if(n===Ln)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Ur||n===Hr)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===bo||n===So||n===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Ro||n===Ao||n===Co||n===Po||n===Br||n===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Ro)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return r.COMPRESSED_RG11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lo||n===Do||n===No||n===Fo||n===Uo||n===Ho||n===Bo||n===Oo||n===Go||n===ko||n===zo||n===Vo||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===qo||n===Zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===$o||n===Or||n===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Cx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new zc,d={},E=t.getContextAttributes(),T=null,_=null,S=[],b=[],x=new Me,v=null,A=null,M=new en;M.viewport=new At;let F=new en;F.viewport=new At;let B=[M,F],U=new po,Y=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ae=S[Z];return ae===void 0&&(ae=new vs,S[Z]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let ae=S[Z];return ae===void 0&&(ae=new vs,S[Z]=ae),ae.getGripSpace()},this.getHand=function(Z){let ae=S[Z];return ae===void 0&&(ae=new vs,S[Z]=ae),ae.getHandSpace()};function q(Z){let ae=b.indexOf(Z.inputSource);if(ae===-1)return;let Q=S[ae];Q!==void 0&&(Q.update(Z.inputSource,Z.frame,c||a),Q.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let Z=0;Z<S.length;Z++){let ae=b[Z];ae!==null&&(b[Z]=null,S[Z].disconnect(ae))}Y=null,D=null,m.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(T),f=null,h=null,p=null,s=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Te=null,ge=null;E.depth&&(ge=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=E.stencil?$n:kn,Te=E.stencil?Ki:Pn);let Se={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new pn(h.textureWidth,h.textureHeight,{format:Ln,type:cn,depthTexture:new li(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Q={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new pn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(Z){for(let ae=0;ae<Z.removed.length;ae++){let Q=Z.removed[ae],Te=b.indexOf(Q);Te>=0&&(b[Te]=null,S[Te].disconnect(Q))}for(let ae=0;ae<Z.added.length;ae++){let Q=Z.added[ae],Te=b.indexOf(Q);if(Te===-1){for(let Se=0;Se<S.length;Se++)if(Se>=b.length){b.push(Q),Te=Se;break}else if(b[Se]===null){b[Se]=Q,Te=Se;break}if(Te===-1)break}let ge=S[Te];ge&&ge.connect(Q)}}function J(Z,ae){ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ae=Z.near,Q=Z.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),U.near=F.near=M.near=ae,U.far=F.far=M.far=Q,(Y!==U.near||D!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),Y=U.near,D=U.far),U.layers.mask=Z.layers.mask|6,M.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Te=Z.parent,ge=U.cameras;J(U,Te);for(let Se=0;Se<ge.length;Se++)J(ge[Se],Te);U.projectionMatrix.copy(M.projectionMatrix),U.projectionMatrixInverse.copy(M.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,U,Te)};function K(Z,ae,Q){Q===null?Z.matrix.copy(ae.matrixWorld):(Z.matrix.copy(Q.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ae.projectionMatrix),Z.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ga*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return d[Z]};let G=null;function P(Z,ae){if(u=ae.getViewerPose(c||a),g=ae,u!==null){let Q=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Te=!1;Q.length!==U.cameras.length&&(U.cameras.length=0,Te=!0);for(let W=0;W<Q.length;W++){let H=Q[W],te=null;if(f!==null)te=f.getViewport(H);else{let L=p.getViewSubImage(h,H);te=L.viewport,W===0&&(e.setRenderTargetTextures(_,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(_))}let I=B[W];I===void 0&&(I=new en,I.layers.enable(W),I.viewport=new At,B[W]=I),I.matrix.fromArray(H.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(H.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(te.x,te.y,te.width,te.height),W===0&&(U.matrix.copy(I.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Te===!0&&U.cameras.push(I)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let W=p.getDepthInformation(Q[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let W=0;W<Q.length;W++){let H=Q[W].camera;if(H){let te=d[H];te||(te=new dr,d[H]=te);let I=p.getCameraImage(H);te.sourceTexture=I}}}}for(let Q=0;Q<S.length;Q++){let Te=b[Q],ge=S[Q];Te!==null&&ge!==void 0&&ge.update(Te,ae,c||a)}G&&G(Z,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let oe=new id;oe.setAnimationLoop(P),this.setAnimationLoop=function(Z){G=Z},this.dispose=function(){}}},Ix=new wt,fd=new st;fd.set(-1,0,0,0,1,0,0,0,1);function Lx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Cc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,T,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),T=E.envMap,_=E.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,E){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,e,t,n){let s={},r={};function a(E,T){let _=T.program;n.uniformBlockBinding(E,_,s[E.id])}function o(E,T){let _=s[E.id];_===void 0&&(g(E),_=l(E),s[E.id]=_,E.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(E,S);let b=e.render.frame;r[E.id]!==b&&(c(E),r[E.id]=b)}function l(E){let T=i.createBuffer(),_=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(E){let T=s[E.id],_=E.uniforms,S=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=_.length;b<x;b++){let v=_[b];if(Array.isArray(v))for(let A=0,M=v.length;A<M;A++)u(v[A],b,A,S);else u(v,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,T,_,S){if(h(E,T,_,S)===!0){let b=E.__offset,x=E.value;if(Array.isArray(x)){let v=0;for(let A=0;A<x.length;A++){let M=x[A],F=y(M,!0);p(M,E.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function p(E,T,_){typeof E=="number"||typeof E=="boolean"?T[_]=E:E.isMatrix3?(T[_]=E.elements[0],T[_+1]=E.elements[1],T[_+2]=E.elements[2],T[_+3]=0,T[_+4]=E.elements[3],T[_+5]=E.elements[4],T[_+6]=E.elements[5],T[_+7]=0,T[_+8]=E.elements[6],T[_+9]=E.elements[7],T[_+10]=E.elements[8],T[_+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-_),_):E.toArray(T,_)}function h(E,T,_,S){let b=E.value,x=T+"_"+_;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let v=S[x],A=!1;for(let M=0;M<b.length;M++)f(b[M],v,M)===!0&&(A=!0);return A}return f(b,S,x)}function f(E,T,_){if(T[_]===void 0)return typeof E=="number"||typeof E=="boolean"?T[_]=E:ArrayBuffer.isView(E)?T[_]=E.slice():T[_]=E.clone(),!0;{let S=T[_];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return T[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function g(E){let T=E.uniforms,_=0,S=16;for(let x=0,v=T.length;x<v;x++){let A=Array.isArray(T[x])?T[x]:[T[x]];for(let M=0,F=A.length;M<F;M++){let B=A[M],U=Array.isArray(B.value)?B.value:[B.value],Y=Array.isArray(T[x])||Array.isArray(B.value),D=_;for(let z=0,O=U.length;z<O;z++){let J=U[z],K=y(J,Y),G=_%S,P=G%K.boundary,oe=G+P;_+=P,oe!==0&&S-oe<K.storage&&(_+=S-oe),z===0&&(D=_),_+=K.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((_-D)/Float32Array.BYTES_PER_ELEMENT),B.__offset=D}}let b=_%S;return b>0&&(_+=S-b),E.__size=_,E.__cache={},this}function y(E,T){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(E){let T=E.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:d}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function Fx(){return Kn===null&&(Kn=new Wa(Nx,16,16,Ni,In),Kn.name="DFG_LUT",Kn.minFilter=on,Kn.magFilter=on,Kn.wrapS=fn,Kn.wrapT=fn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var sl=class{constructor(e={}){let{canvas:t=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([vo,Mo,_o]),d=new Set([cn,Pn,Fs,Ki,xo,yo]),E=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,F=!1,B=null,U=null,Y=null,D=null;this._outputColorSpace=Vt;let q=0,z=0,O=null,J=-1,K=null,G=new At,P=new At,oe=null,Z=new Oe(0),ae=0,Q=t.width,Te=t.height,ge=1,Se=null,ke=null,W=new At(0,0,Q,Te),H=new At(0,0,Q,Te),te=!1,I=new Ti,L=new Xa,j=!1,se=!1,ee=new wt,le=new V,he=new At,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function We(){return O===null?ge:1}let X=n;function bt(R,$){return t.getContext(R,$)}let it,ut,Ee,St,Xe,$e,N,w,ne,xe,me,be,Re,ue,fe,Ce,Ge,k,de,ye,we,De,Fe;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),X===null){let $="webgl2";if(X=bt($,R),X===null)throw bt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(R){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),je("WebGLRenderer: "+R.message),R}function et(){it=new Y0(X),it.init(),we=new Ax(X,it),ut=new F0(X,it,e,we),Ee=new wx(X,it),ut.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),U=X.createFramebuffer(),Y=X.createFramebuffer(),D=X.createFramebuffer(),St=new J0(X),Xe=new dx,$e=new Rx(X,it,Ee,Xe,ut,we,St),N=new X0(M),w=new Zf(X),De=new D0(X,w),ne=new q0(X,w,St,De),xe=new K0(X,ne,w,De,St),k=new $0(X,ut,$e),fe=new U0(Xe),me=new ux(M,N,it,ut,De,fe),be=new Lx(M,Xe),Re=new px,ue=new Mx(it),Ge=new L0(M,N,Ee,xe,g,l),Ce=new Tx(M,xe,ut),Fe=new Dx(X,St,ut,Ee),de=new N0(X,it,St),ye=new Z0(X,it,St),St.programs=me.programs,M.capabilities=ut,M.extensions=it,M.properties=Xe,M.renderLists=Re,M.shadowMap=Ce,M.state=Ee,M.info=St}y!==cn&&(A=new j0(y,t.width,t.height,o,s,r));let _e=new Vc(M,X);this.xr=_e,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(R){R===void 0||R===ge||(ge=R,this.setSize(Q,Te,!1))},this.getSize=function(R){return R.set(Q,Te)},this.setSize=function(R,$,ce=!0){if(_e.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,Te=$,t.width=Math.floor(R*ge),t.height=Math.floor($*ge),ce===!0&&(t.style.width=R+"px",t.style.height=$+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(Q*ge,Te*ge).floor()},this.setDrawingBufferSize=function(R,$,ce){Q=R,Te=$,ge=ce,t.width=Math.floor(R*ce),t.height=Math.floor($*ce),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(y===cn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,$,ce,ie){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,$,ce,ie),Ee.viewport(G.copy(W).multiplyScalar(We()).round())},this.getScissor=function(R){return R.copy(H)},this.setScissor=function(R,$,ce,ie){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,$,ce,ie),Ee.scissor(P.copy(H).multiplyScalar(We()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){Ee.setScissorTest(te=R)},this.setOpaqueSort=function(R){Se=R},this.setTransparentSort=function(R){ke=R},this.getClearColor=function(R){return R.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ce=!0){let ie=0;if(R){let re=!1;if(O!==null){let Pe=O.texture.format;re=m.has(Pe)}if(re){let Pe=O.texture.type,ze=d.has(Pe),Ie=Ge.getClearColor(),Be=Ge.getClearAlpha(),Je=Ie.r,tt=Ie.g,pt=Ie.b;ze?(E[0]=Je,E[1]=tt,E[2]=pt,E[3]=Be,X.clearBufferuiv(X.COLOR,0,E)):(T[0]=Je,T[1]=tt,T[2]=pt,T[3]=Be,X.clearBufferiv(X.COLOR,0,T))}else ie|=X.COLOR_BUFFER_BIT}$&&(ie|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ie|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&X.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),A!==null&&A.dispose(),Ge.dispose(),Re.dispose(),ue.dispose(),$e.dispose(),Xe.dispose(),N.dispose(),xe.dispose(),ne.dispose(),De.dispose(),Fe.dispose(),me.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",qc),_e.removeEventListener("sessionend",Zc),Ui.stop()};function ot(R){R.preventDefault(),wc("WebGLRenderer: Context Lost."),F=!0}function qe(){wc("WebGLRenderer: Context Restored."),F=!1;let R=St.autoReset,$=Ce.enabled,ce=Ce.autoUpdate,ie=Ce.needsUpdate,re=Ce.type;et(),St.autoReset=R,Ce.enabled=$,Ce.autoUpdate=ce,Ce.needsUpdate=ie,Ce.type=re}function Ue(R){je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let $=R.target;$.removeEventListener("dispose",lt),Gt($)}function Gt(R){bn(R),Xe.remove(R)}function bn(R){let $=Xe.get(R).programs;$!==void 0&&($.forEach(function(ce){me.releaseProgram(ce)}),(R.isShaderMaterial||R.isNodeMaterial)&&me.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ce,ie,re,Pe){$===null&&($=ve);let ze=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ie=wd(R,$,ce,ie,re);Ee.setMaterial(ie,ze);let Be=ce.index,Je=1;if(ie.wireframe===!0){if(Be=ne.getWireframeAttribute(ce),Be===void 0)return;Je=2}let tt=ce.drawRange,pt=ce.attributes.position,Ye=tt.start*Je,ft=(tt.start+tt.count)*Je;Pe!==null&&(Ye=Math.max(Ye,Pe.start*Je),ft=Math.min(ft,(Pe.start+Pe.count)*Je)),Be!==null?(Ye=Math.max(Ye,0),ft=Math.min(ft,Be.count)):pt!=null&&(Ye=Math.max(Ye,0),ft=Math.min(ft,pt.count));let Bt=ft-Ye;if(Bt<0||Bt===1/0)return;De.setup(re,ie,Ie,ce,Be);let Rt,Tt=de;if(Be!==null&&(Rt=w.get(Be),Tt=ye,Tt.setIndex(Rt)),re.isMesh)ie.wireframe===!0?(Ee.setLineWidth(ie.wireframeLinewidth*We()),Tt.setMode(X.LINES)):Tt.setMode(X.TRIANGLES);else if(re.isLine){let Jt=ie.linewidth;Jt===void 0&&(Jt=1),Ee.setLineWidth(Jt*We()),re.isLineSegments?Tt.setMode(X.LINES):re.isLineLoop?Tt.setMode(X.LINE_LOOP):Tt.setMode(X.LINE_STRIP)}else re.isPoints?Tt.setMode(X.POINTS):re.isSprite&&Tt.setMode(X.TRIANGLES);if(re.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Tt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Jt=re._multiDrawStarts,Ve=re._multiDrawCounts,an=re._multiDrawCount,Mt=Be?w.get(Be).bytesPerElement:1,Hi=Xe.get(ie).currentProgram.getUniforms();for(let $t=0;$t<an;$t++)Hi.setValue(X,"_gl_DrawID",$t),Tt.render(Jt[$t]/Mt,Ve[$t])}else if(re.isInstancedMesh)Tt.renderInstances(Ye,Bt,re.count);else if(ce.isInstancedBufferGeometry){let Jt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ve=Math.min(ce.instanceCount,Jt);Tt.renderInstances(Ye,Bt,Ve)}else Tt.render(Ye,Bt)};function Yc(R,$,ce,ie){B!==null&&R.isNodeMaterial&&B.setObject(ie,R),j===!0&&fe.setState(R,ce,!1),R.transparent===!0&&R.side===Dt&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,Vs(R,$,ie),R.side=Li,R.needsUpdate=!0,Vs(R,$,ie),R.side=Dt):Vs(R,$,ie)}this.compile=function(R,$,ce=null){ce===null&&(ce=R),B!==null&&B.renderStart(R,$,ce),b=ue.get(ce),b.init($),v.push(b),ce.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),R!==ce&&R.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),se=this.localClippingEnabled,j=fe.init(this.clippingPlanes,se),j===!0&&fe.setGlobalState(this.clippingPlanes,$),B!==null&&Ce.render(b.state.shadowsArray,ce,$);let ie=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Pe=re.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ie=Pe[ze];Yc(Ie,ce,$,re),ie.add(Ie)}else Yc(Pe,ce,$,re),ie.add(Pe)}),b=v.pop(),B!==null&&B.renderEnd(),ie},this.compileAsync=function(R,$,ce=null){let ie=this.compile(R,$,ce);return new Promise(re=>{function Pe(){if(ie.forEach(function(ze){let Be=Xe.get(ze).currentProgram;(Be===void 0||Be.isReady())&&ie.delete(ze)}),ie.size===0){re(R);return}setTimeout(Pe,10)}it.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let fl=null;function Sd(R){fl&&fl(R)}function qc(){Ui.stop()}function Zc(){Ui.start()}let Ui=new id;Ui.setAnimationLoop(Sd),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(R){fl=R,_e.setAnimationLoop(R),R===null?Ui.stop():Ui.start()},_e.addEventListener("sessionstart",qc),_e.addEventListener("sessionend",Zc),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(R,$);let ce=_e.enabled===!0&&_e.isPresenting===!0,ie=A!==null&&(O===null||ce)&&A.begin(M,O);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,$,O),b=ue.get(R,v.length),b.init($),b.state.textureUnits=$e.getTextureUnits(),v.push(b),ee.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?L.setFromArrayCamera($):I.setFromProjectionMatrix(ee,yn,$.reversedDepth),se=this.localClippingEnabled,j=fe.init(this.clippingPlanes,se),S=Re.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let ze=M.xr.getDepthSensingMesh();ze!==null&&pl(ze,$,-1/0,M.sortObjects)}pl(R,$,0,M.sortObjects),S.finish(),B!==null&&B.updateLights(b.state.lightsArray),M.sortObjects===!0&&S.sort(Se,ke),Ne=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ne&&Ge.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),j===!0&&fe.beginShadows();let re=b.state.shadowsArray;if(Ce.render(re,R,$),j===!0&&fe.endShadows(),(ie&&A.hasRenderPass())===!1){let ze=S.opaque,Ie=S.transmissive;if(b.setupLights(),$.isArrayCamera){let Be=$.cameras;if(Ie.length>0)for(let Je=0,tt=Be.length;Je<tt;Je++){let pt=Be[Je];$c(ze,Ie,R,pt)}Ne&&Ge.render(R);for(let Je=0,tt=Be.length;Je<tt;Je++){let pt=Be[Je];Jc(S,R,pt,pt.viewport)}}else Ie.length>0&&$c(ze,Ie,R,$),Ne&&Ge.render(R),Jc(S,R,$)}O!==null&&z===0&&($e.updateMultisampleRenderTarget(O),$e.updateRenderTargetMipmap(O)),ie&&A.end(M),R.isScene===!0&&R.onAfterRender(M,R,$),De.resetDefaultState(),J=-1,K=null,v.pop(),v.length>0?(b=v[v.length-1],$e.setTextureUnits(b.state.textureUnits),j===!0&&fe.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,B!==null&&B.renderEnd()};function pl(R,$,ce,ie){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ce=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let ze=$.isArrayCamera?L:I;if(!R.frustumCulled||R.intersectsFrustum(ze)){ie&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);let Ie=xe.update(R),Be=R.material;Be.visible&&S.push(R,Ie,Be,ce,he.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){let ze=$.isArrayCamera?L:I;if(!R.frustumCulled||R.intersectsFrustum(ze)){let Ie=xe.update(R),Be=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),he.copy(Ie.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(Be)){let Je=Ie.groups;for(let tt=0,pt=Je.length;tt<pt;tt++){let Ye=Je[tt],ft=Be[Ye.materialIndex];ft&&ft.visible&&S.push(R,Ie,ft,ce,he.z,Ye,$)}}else Be.visible&&S.push(R,Ie,Be,ce,he.z,null,$)}}}let Pe=R.children;for(let ze=0,Ie=Pe.length;ze<Ie;ze++)pl(Pe[ze],$,ce,ie)}function Jc(R,$,ce,ie){let{opaque:re,transmissive:Pe,transparent:ze}=R;b.setupLightsView(ce),j===!0&&fe.setGlobalState(M.clippingPlanes,ce),ie&&Ee.viewport(G.copy(ie)),re.length>0&&Wr(re,$,ce),Pe.length>0&&Wr(Pe,$,ce),ze.length>0&&Wr(ze,$,ce),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function $c(R,$,ce,ie){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ie.id]===void 0){let Ye=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ie.id]=new pn(1,1,{generateMipmaps:!0,type:Ye?In:cn,minFilter:$i,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[ie.id],ze=ie.viewport||G;Pe.setSize(ze.z*M.transmissionResolutionScale,ze.w*M.transmissionResolutionScale);let Ie=M.getRenderTarget(),Be=M.getActiveCubeFace(),Je=M.getActiveMipmapLevel();M.setRenderTarget(Pe),M.getClearColor(Z),ae=M.getClearAlpha(),ae<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&Ge.render(ce);let tt=M.toneMapping;M.toneMapping=Jn;let pt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),b.setupLightsView(ie),j===!0&&fe.setGlobalState(M.clippingPlanes,ie),Wr(R,ce,ie),$e.updateMultisampleRenderTarget(Pe),$e.updateRenderTargetMipmap(Pe),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ft=0,Bt=$.length;ft<Bt;ft++){let Rt=$[ft],{object:Tt,geometry:Jt,material:Ve,group:an}=Rt;if(Ve.side===Dt&&Tt.layers.test(ie.layers)){let Mt=Ve.side;Ve.side=ln,Ve.needsUpdate=!0,Kc(Tt,ce,ie,Jt,Ve,an),Ve.side=Mt,Ve.needsUpdate=!0,Ye=!0}}Ye===!0&&($e.updateMultisampleRenderTarget(Pe),$e.updateRenderTargetMipmap(Pe))}M.setRenderTarget(Ie,Be,Je),M.setClearColor(Z,ae),pt!==void 0&&(ie.viewport=pt),M.toneMapping=tt}function Wr(R,$,ce){let ie=$.isScene===!0?$.overrideMaterial:null;for(let re=0,Pe=R.length;re<Pe;re++){let ze=R[re],{object:Ie,geometry:Be,group:Je}=ze,tt=ze.material;tt.allowOverride===!0&&ie!==null&&(tt=ie),Ie.layers.test(ce.layers)&&Kc(Ie,$,ce,Be,tt,Je)}}function Kc(R,$,ce,ie,re,Pe){B!==null&&re.isNodeMaterial&&B.setObject(R,re),R.onBeforeRender(M,$,ce,ie,re,Pe),R.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(M,$,ce,ie,R,Pe),re.transparent===!0&&re.side===Dt&&re.forceSinglePass===!1?(re.side=ln,re.needsUpdate=!0,M.renderBufferDirect(ce,$,ie,re,R,Pe),re.side=Li,re.needsUpdate=!0,M.renderBufferDirect(ce,$,ie,re,R,Pe),re.side=Dt):M.renderBufferDirect(ce,$,ie,re,R,Pe),R.onAfterRender(M,$,ce,ie,re,Pe)}function Qc(R){let $=0;for(let ce of R)ce.texture!==null&&$++;return $}function Vs(R,$,ce){$.isScene!==!0&&($=ve);let ie=Xe.get(R),re=b.state.lights,Pe=b.state.shadowsArray,ze=re.state.version,Ie=me.getParameters(R,re.state,Pe,$,ce,b.state.lightProbeGridArray),Be=me.getProgramCacheKey(Ie),Je=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=N.get(R.envMap||ie.environment,tt),ie.envMapRotation=ie.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",lt),Je=new Map,ie.programs=Je,ie.programVariants=new Map);let pt=Je.get(Be);if(pt!==void 0){if(ie.currentProgram===pt&&ie.lightsStateVersion===ze)return eh(R,Ie),pt}else Ie.uniforms=me.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ce,Ie),R.onBeforeCompile(Ie,M),pt=me.acquireProgram(Ie,Be),Je.set(Be,pt),ie.uniforms=Ie.uniforms;let Ye=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),eh(R,Ie),ie.needsLights=Ad(R),ie.lightsStateVersion=ze,ie.needsLights&&(Ye.ambientLightColor.value=re.state.ambient,Ye.sunLights.value=re.state.sun,Ye.sunLightShadows.value=re.state.sunShadow,Ye.directionalLights.value=re.state.directional,Ye.directionalLightShadows.value=re.state.directionalShadow,Ye.spotLights.value=re.state.spot,Ye.spotLightShadows.value=re.state.spotShadow,Ye.rectAreaLights.value=re.state.rectArea,Ye.ltc_1.value=re.state.rectAreaLTC1,Ye.ltc_2.value=re.state.rectAreaLTC2,Ye.pointLights.value=re.state.point,Ye.pointLightShadows.value=re.state.pointShadow,Ye.hemisphereLights.value=re.state.hemi,Ye.sunShadowMatrix.value=re.state.sunShadowMatrix,Ye.sunShadowCascade.value=re.state.sunShadowCascade,Ye.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ye.spotLightMatrix.value=re.state.spotLightMatrix,Ye.spotLightMap.value=re.state.spotLightMap,Ye.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=Qc(b.state.lightProbeGridArray),ie.currentProgram=pt,ie.uniformsList=null,pt}function Td(R,$,ce,ie,re){let Pe=Xe.get(R),ze=Pe.currentProgram.id+","+ie+","+re,Ie=Pe.programVariants.get(ze);return Ie===void 0?(Ie=Vs(R,$,ce),Pe.programVariants.set(ze,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=ie,Pe.toneMapping=re),Ie}function jc(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=Hs.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function eh(R,$){let ce=Xe.get(R);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function wd(R,$,ce,ie,re){$.isScene!==!0&&($=ve),$e.resetTextureUnits();let Pe=$.fog,ze=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Ie=O===null?M.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mt.workingColorSpace,Be=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Je=N.get(ie.envMap||ze,Be),tt=ie.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pt=!!ce.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!ce.morphAttributes.position,ft=!!ce.morphAttributes.normal,Bt=!!ce.morphAttributes.color,Rt=Jn;ie.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Rt=M.toneMapping);let Tt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Jt=Tt!==void 0?Tt.length:0,Ve=Xe.get(ie),an=b.state.lights;if(j===!0&&(se===!0||R!==K)){let Ct=R===K&&ie.id===J;fe.setState(ie,R,Ct)}let Mt=!1,Hi=!1;ie.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==an.state.version||re.isBatchedMesh&&Ve.batching===!1||!re.isBatchedMesh&&Ve.batching===!0||re.isBatchedMesh&&Ve.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ve.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ve.instancing===!1||!re.isInstancedMesh&&Ve.instancing===!0||re.isSkinnedMesh&&Ve.skinning===!1||!re.isSkinnedMesh&&Ve.skinning===!0||re.isInstancedMesh&&Ve.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ve.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ve.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ve.instancingMorph===!1&&re.morphTexture!==null||Ve.envMap!==Je||ie.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==fe.numPlanes||Ve.numIntersection!==fe.numIntersection)||Ve.vertexAlphas!==tt||Ve.vertexTangents!==pt||Ve.morphTargets!==Ye||Ve.morphNormals!==ft||Ve.morphColors!==Bt||Ve.morphTargetsCount!==Jt||Ve.numLightProbeGrids!==Qc(b.state.lightProbeGridArray)?Mt=!0:(Ve.outputColorSpace!==Ie||Ve.toneMapping!==Rt)&&(Hi=!0):(Mt=!0,Ve.__version=ie.version);let $t=Ve.currentProgram;(Mt===!0||Hi===!0)&&($t=Hi===!0?Td(ie,$,re,Ie,Rt):Vs(ie,$,re),B&&ie.isNodeMaterial&&B.onUpdateProgram(ie,$t,Ve));let Xr=!1,mi=!1,Bi=!1,xt=$t.getUniforms(),Yt=Ve.uniforms;if(Ee.useProgram($t.program)&&(Xr=!0,mi=!0,Bi=!0),ie.id!==J&&(J=ie.id,mi=!0),Xr||K!==R){Ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(X,"projectionMatrix",R.projectionMatrix),xt.setValue(X,"viewMatrix",R.matrixWorldInverse);let zt=xt.map.cameraPosition;zt!==void 0&&zt.setValue(X,le.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&xt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&xt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,mi=!0,Bi=!0)}if(Ve.needsLights&&(an.state.sunShadowMap.length>0&&xt.setValue(X,"sunShadowMap",an.state.sunShadowMap,$e),an.state.directionalShadowMap.length>0&&xt.setValue(X,"directionalShadowMap",an.state.directionalShadowMap,$e),an.state.spotShadowMap.length>0&&xt.setValue(X,"spotShadowMap",an.state.spotShadowMap,$e),an.state.pointShadowMap.length>0&&xt.setValue(X,"pointShadowMap",an.state.pointShadowMap,$e)),re.isSkinnedMesh){xt.setOptional(X,re,"bindMatrix"),xt.setOptional(X,re,"bindMatrixInverse");let Ct=re.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),xt.setValue(X,"boneTexture",Ct.boneTexture,$e))}re.isBatchedMesh&&(xt.setOptional(X,re,"batchingTexture"),xt.setValue(X,"batchingTexture",re._matricesTexture,$e),xt.setOptional(X,re,"batchingIdTexture"),xt.setValue(X,"batchingIdTexture",re._indirectTexture,$e),xt.setOptional(X,re,"batchingColorTexture"),re._colorsTexture!==null&&xt.setValue(X,"batchingColorTexture",re._colorsTexture,$e));let Sn=ce.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&k.update(re,ce,$t),(mi||Ve.receiveShadow!==re.receiveShadow)&&(Ve.receiveShadow=re.receiveShadow,xt.setValue(X,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(Yt.envMapIntensity.value=$.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Fx()),mi){if(xt.setValue(X,"toneMappingExposure",M.toneMappingExposure),Ve.needsLights&&Rd(Yt,Bi),Pe&&ie.fog===!0&&be.refreshFogUniforms(Yt,Pe),be.refreshMaterialUniforms(Yt,ie,ge,Te,b.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Ct=_,zt=0;for(let Un of b.state.lightProbeGridArray)Un.texture!==null&&(Ct.textures[zt]=Un.texture,Ct.min[zt]=Un.boundingBox.min,Ct.max[zt]=Un.boundingBox.max,Ct.resolution[zt]=Un.resolution,Ct.intensity[zt]=Un.intensity,zt++);for(let Un in Ct)Ct[Un].length=zt;Yt.probesSH.value=Ct.textures,Yt.probesMin.value=Ct.min,Yt.probesMax.value=Ct.max,Yt.probesResolution.value=Ct.resolution,Yt.probesIntensity.value=Ct.intensity}Hs.upload(X,jc(Ve),Yt,$e)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Hs.upload(X,jc(Ve),Yt,$e),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&xt.setValue(X,"center",re.center),xt.setValue(X,"modelViewMatrix",re.modelViewMatrix),xt.setValue(X,"normalMatrix",re.normalMatrix),xt.setValue(X,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let Ct=ie.uniformsGroups;for(let zt=0,Un=Ct.length;zt<Un;zt++){let nh=Ct[zt];Fe.update(nh,$t),Fe.bind(nh,$t)}}return $t}function Rd(R,$){R.ambientLightColor.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Ad(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,$,ce){let ie=Xe.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Xe.get(R.texture).__webglTexture=$,Xe.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ce,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ce=Xe.get(R);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,ce=0){O=R,q=$,z=ce;let ie=null,re=!1,Pe=!1;if(R){let Ie=Xe.get(R);if(Ie.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(X.FRAMEBUFFER,Ie.__webglFramebuffer),G.copy(R.viewport),P.copy(R.scissor),oe=R.scissorTest,Ee.viewport(G),Ee.scissor(P),Ee.setScissorTest(oe),J=-1;return}else if(Ie.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(Ie.__hasExternalTextures)$e.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let tt=R.depthTexture;if(Ie.__boundDepthTexture!==tt){if(tt!==null&&Xe.has(tt)&&(R.width!==tt.image.width||R.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}let Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);let Je=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ie=Je[$][ce]:ie=Je[$],re=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?ie=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ie=Je[ce]:ie=Je,G.copy(R.viewport),P.copy(R.scissor),oe=R.scissorTest}else G.copy(W).multiplyScalar(ge).round(),P.copy(H).multiplyScalar(ge).round(),oe=te;if(ce!==0&&(ie=U),Ee.bindFramebuffer(X.FRAMEBUFFER,ie)&&Ee.drawBuffers(R,ie),Ee.viewport(G),Ee.scissor(P),Ee.setScissorTest(oe),re){let Ie=Xe.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie.__webglTexture,ce)}else if(Pe){let Ie=$;for(let Be=0;Be<R.textures.length;Be++){let Je=Xe.get(R.textures[Be]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Be,Je.__webglTexture,ce,Ie)}}else if(R!==null&&ce!==0){let Ie=Xe.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ie.__webglTexture,ce)}J=-1};function th(R){let $=Xe.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=ut.textureFormatReadable(R.format),$.__typeReadable=ut.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,ce,ie,re,Pe,ze,Ie=0){if(!(R&&R.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Be=Be[ze]),Array.isArray(Be)&&(Be=Be[0]),Be){let Je=Ee.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Be);try{let tt=R.textures[Ie],pt=tt.format,Ye=tt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ie);let ft=th(tt);if(ft.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ie&&ce>=0&&ce<=R.height-re&&X.readPixels($,ce,ie,re,we.convert(pt),we.convert(Ye),Pe)}finally{Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,$,ce,ie,re,Pe,ze,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Be=Be[ze]),Array.isArray(Be)&&(Be=Be[0]),Be)if($>=0&&$<=R.width-ie&&ce>=0&&ce<=R.height-re){let Je=Ee.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Be);let tt=R.textures[Ie],pt=tt.format,Ye=tt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ie);let ft=th(tt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Bt),X.bufferData(X.PIXEL_PACK_BUFFER,Pe.byteLength,X.STREAM_READ),X.readPixels($,ce,ie,re,we.convert(pt),we.convert(Ye),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Je);let Rt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await wu(X,Rt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Bt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Pe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Bt),X.deleteSync(Rt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ce=0){let ie=Math.pow(2,-ce),re=Math.floor(R.image.width*ie),Pe=Math.floor(R.image.height*ie),ze=$!==null?$.x:0,Ie=$!==null?$.y:0;$e.setTexture2D(R,0),Ee.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ce,0,0,ze,Ie,re,Pe),Ee.unbindTexture()},this.copyTextureToTexture=function(R,$,ce=null,ie=null,re=0,Pe=0){let ze,Ie,Be,Je,tt,pt,Ye,ft,Bt,Rt=R.isCompressedTexture?R.mipmaps[Pe]:R.image;if(ce!==null)ze=ce.max.x-ce.min.x,Ie=ce.max.y-ce.min.y,Be=ce.isBox3?ce.max.z-ce.min.z:1,Je=ce.min.x,tt=ce.min.y,pt=ce.isBox3?ce.min.z:0;else{let xt=Math.pow(2,-re);ze=Math.floor(R.width*xt),Ie=Math.floor(R.height*xt),R.isDataArrayTexture?Be=Rt.depth:R.isData3DTexture?Be=Math.floor(Rt.depth*xt):Be=1,Je=0,tt=0,pt=0}ie!==null?(Ye=ie.x,ft=ie.y,Bt=ie.z):(Ye=0,ft=0,Bt=0);let Tt=we.convert($.format),Jt=we.convert($.type),Ve;$.isData3DTexture?($e.setTexture3D($,0),Ve=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?($e.setTexture2DArray($,0),Ve=X.TEXTURE_2D_ARRAY):($e.setTexture2D($,0),Ve=X.TEXTURE_2D),Ee.activeTexture(X.TEXTURE0),Ee.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),Ee.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ee.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);let an=Ee.getParameter(X.UNPACK_ROW_LENGTH),Mt=Ee.getParameter(X.UNPACK_IMAGE_HEIGHT),Hi=Ee.getParameter(X.UNPACK_SKIP_PIXELS),$t=Ee.getParameter(X.UNPACK_SKIP_ROWS),Xr=Ee.getParameter(X.UNPACK_SKIP_IMAGES);Ee.pixelStorei(X.UNPACK_ROW_LENGTH,Rt.width),Ee.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Rt.height),Ee.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),Ee.pixelStorei(X.UNPACK_SKIP_ROWS,tt),Ee.pixelStorei(X.UNPACK_SKIP_IMAGES,pt);let mi=R.isDataArrayTexture||R.isData3DTexture,Bi=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let xt=Xe.get(R),Yt=Xe.get($),Sn=Xe.get(xt.__renderTarget),Ct=Xe.get(Yt.__renderTarget);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let zt=0;zt<Be;zt++)mi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,re,pt+zt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get($).__webglTexture,Pe,Bt+zt)),X.blitFramebuffer(Je,tt,Je+ze,tt+Ie,Ye,ft,Ye+ze,ft+Ie,X.DEPTH_BUFFER_BIT,X.NEAREST);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||Xe.has(R)){let xt=Xe.get(R),Yt=Xe.get($);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,Y),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,D);for(let Sn=0;Sn<Be;Sn++)mi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xt.__webglTexture,re,pt+Sn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xt.__webglTexture,re),Bi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Yt.__webglTexture,Pe,Bt+Sn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Yt.__webglTexture,Pe),re!==0?X.blitFramebuffer(Je,tt,Je+ze,tt+Ie,Ye,ft,Ye+ze,ft+Ie,X.COLOR_BUFFER_BIT,X.NEAREST):Bi?X.copyTexSubImage3D(Ve,Pe,Ye,ft,Bt+Sn,Je,tt,ze,Ie):X.copyTexSubImage2D(Ve,Pe,Ye,ft,Je,tt,ze,Ie);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Bi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ve,Pe,Ye,ft,Bt,ze,Ie,Be,Tt,Jt,Rt.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(Ve,Pe,Ye,ft,Bt,Rt.width,Rt.height,Be,Tt,Rt.data):X.texSubImage3D(Ve,Pe,Ye,ft,Bt,ze,Ie,Be,Tt,Jt,Rt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Pe,Ye,ft,ze,Ie,Tt,Jt,Rt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Pe,Ye,ft,Rt.width,Rt.height,Tt,Rt.data):X.texSubImage2D(X.TEXTURE_2D,Pe,Ye,ft,ze,Ie,Tt,Jt,Rt);Ee.pixelStorei(X.UNPACK_ROW_LENGTH,an),Ee.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mt),Ee.pixelStorei(X.UNPACK_SKIP_PIXELS,Hi),Ee.pixelStorei(X.UNPACK_SKIP_ROWS,$t),Ee.pixelStorei(X.UNPACK_SKIP_IMAGES,Xr),Pe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&X.generateMipmap(Ve),Ee.unbindTexture()},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){q=0,z=0,O=null,Ee.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var xd=.05,di=i=>(i-420*.5)*xd,fi=i=>(i-2500*.5)*xd;function pi(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new Yi(s);return a.colorSpace=Vt,n&&(a.wrapS=Gn,a.wrapT=Gn),a}function ji(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function md(){return pi(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ji(7);for(let r=0;r<70;r++){let a=s()*e,o=s()*t,l=30+s()*90,c=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+c.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(a,o),i.lineTo(a+(s()-.5)*4,o+l),i.stroke(),o+l>t&&(i.beginPath(),i.moveTo(a,o-t),i.lineTo(a,o+l-t),i.stroke())}for(let r=0;r<26;r++){let a=s()*e,o=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(a,o,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function gd(i,e,t){return pi(128,128,(n,s,r)=>{let a=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);a.addColorStop(0,i),a.addColorStop(.6,e),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,s,r);let o=ji(11);n.lineWidth=1.4;for(let l=0;l<22;l++){let c=o()*s,u=o()*r,p=4+o()*14;n.strokeStyle="rgba(225,255,250,"+(.18+o()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(c,u,p,p*.45,o()*3,0,Math.PI*1.3),n.stroke()}},!1)}function Ux(){return pi(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ji(23);for(let r=0;r<40;r++){let a=s()*e,o=s()*t,l=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+l+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let c=14+s()*40;i.beginPath(),i.moveTo(a,o),i.quadraticCurveTo(a+c/2,o+(s()-.5)*6,a+c,o),i.stroke(),a+c>e&&(i.beginPath(),i.moveTo(a-e,o),i.lineTo(a+c-e,o),i.stroke())}})}function Hx(){return pi(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Bx(i){return pi(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function Ox(){return pi(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=ji(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,a=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,a);for(let o=0;o<6;o++)r+=(n()-.5)*30,a+=8+n()*16,i.lineTo(r,a);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function Gx(){return pi(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=ji(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let a=s()<.15?2:1;i.fillRect(s()*e,s()*t,a,a)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let a=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,a):i.lineTo(r,a)}i.stroke()})}function kx(){return pi(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=ji(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var ol=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=Hx(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,a){let o=new C(e,t);return o.position.set(n,s,r),a.add(o),o}addMist(e,t,n,s,r,a,o,l,c=.2){for(let u=0;u<s;u++){let p=new yt({map:this.foamTex,color:o,transparent:!0,opacity:l,depthWrite:!1,blending:Nt}),h=new C(new qt(1,1),p);h.position.set(e,t,n),this.scene.add(h),this.mist.push({mesh:h,mat:p,base:new V(e+(u-(s-1)/2)*r*.45,t,n),phase:u/s,rise:a,size:r,drift:c})}}buildPoseidonFountain(){let e=new nt,t=76,n=2118;e.scale.setScalar(1.2),e.position.set(di(t),0,fi(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new pe({color:15328212,roughness:.42,metalness:.03}),r=new pe({color:13222576,roughness:.6,metalness:.03}),a=new pe({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),o=new pe({color:4147017,roughness:.95,flatShading:!0}),l=new pe({color:12159548,roughness:.32,metalness:.9}),c=new pe({color:15122261,roughness:.25,metalness:.95}),u=new pe({color:14674404,roughness:.4,metalness:.03}),p=-1.55,h=new C(new Qe(1.9,3.6,.7),a);h.position.set(.05,1.8,p),e.add(h);let f=ji(17);for(let te=0;te<9;te++){let I=new C(new Yn(.28+f()*.22,0),te%2?o:a);I.position.set(-.8+f()*1.7,.3+f()*3.1,p+.3+f()*.12),I.rotation.set(f()*3,f()*3,f()*3),e.add(I)}let g=new C(new Qe(2.05,.22,.85),r);g.position.set(.05,3.62,p),e.add(g);let y=md();y.repeat.set(1,1.6);let m=new yt({map:y,transparent:!0,opacity:.9,depthWrite:!1}),d=new C(new qt(.95,2.75),m);d.position.set(.05,2.05,p+.37),e.add(d);let E=md();E.repeat.set(.6,1.4);for(let te of[-.62,.72]){let I=new C(new qt(.26,2.2),new yt({map:E,transparent:!0,opacity:.72,depthWrite:!1}));I.position.set(te,1.8,p+.38),e.add(I)}this.anim.push(te=>{y.offset.y=te*.85%1,E.offset.y=te*.7%1});let T=gd("#d8fffa","#3fd6d0","#0f7f96"),_=new pe({map:T,emissive:2086607,emissiveMap:T,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),S=new C(new Xn(1,28),_);S.rotation.x=-Math.PI/2,S.scale.set(1,.62,1),S.position.set(.05,.035,p+.95),e.add(S);let b=new C(new gt(.98,.07,6,28),o);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(S.position),e.add(b),this.anim.push(te=>{T.offset.x=Math.sin(te*.6)*.04,T.offset.y=te*.08%1,_.emissiveIntensity=.5+Math.sin(te*2.3)*.12+this.splash*.8}),this.addMist(di(t)+.05,.25,fi(n)+p+.55,4,.55,.55,14679295,.55,.25),this.addMist(di(t)+.05,.2,fi(n)+p+.9,3,.7,.9,12580095,.28,.3);let x=0,v=.55,A=new C(new Ae(.92,.8,.3,24),s);A.position.set(x,.15,v),e.add(A);let M=new C(new gt(.9,.06,8,28),r);M.rotation.x=Math.PI/2,M.position.set(x,.3,v),e.add(M);let F=gd("#e6fffb","#49d8e6","#1689b5"),B=new pe({map:F,emissive:2279648,emissiveMap:F,emissiveIntensity:.6,roughness:.1,metalness:.1}),U=new C(new Xn(.84,24),B);U.rotation.x=-Math.PI/2,U.position.set(x,.305,v),e.add(U),this.anim.push(te=>{F.rotation=te*.25,B.emissiveIntensity=.55+Math.sin(te*3.1)*.12+this.splash*.9}),this.fountainGlow=B;let Y=new C(new Ae(.2,.28,.75,12),s);Y.position.set(x,.66,v),e.add(Y);let D=new C(new Ae(.56,.34,.2,22),s);D.position.set(x,1.1,v),e.add(D);let q=new C(new gt(.55,.045,8,24),r);q.rotation.x=Math.PI/2,q.position.set(x,1.2,v),e.add(q);let z=new C(new Xn(.5,22),B);z.rotation.x=-Math.PI/2,z.position.set(x,1.205,v),e.add(z);let O=new C(new Ae(.2,.24,.22,12),r);O.position.set(x,1.3,v),e.add(O);let J=new yt({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:Nt});for(let te=0;te<4;te++){let I=te/4*Math.PI*2+Math.PI/4,L=x+Math.cos(I)*.5,j=v+Math.sin(I)*.5,se=x+Math.cos(I)*.78,ee=v+Math.sin(I)*.78,le=new ci(new V(L,1.18,j),new V((L+se)/2+Math.cos(I)*.12,1.05,(j+ee)/2+Math.sin(I)*.12),new V(se,.33,ee)),he=new C(new _n(le,10,.028,5,!1),J);e.add(he)}this.anim.push(te=>{J.opacity=.6+Math.sin(te*7)*.12+this.splash*.25});for(let te=0;te<3;te++){let I=Math.PI*.5+(te-1)*.95,L=x+Math.cos(I)*.9,j=v+Math.sin(I)*.9,se=new C(new Le(.1,8,6),l);se.scale.set(1,.85,1.25),se.position.set(L,.4,j),e.add(se);let ee=new C(new _t(.06,.14,6),l);ee.position.set(L+Math.cos(I)*.1,.37,j+Math.sin(I)*.1),ee.rotation.z=-Math.cos(I)*Math.PI/2,ee.rotation.x=Math.sin(I)*Math.PI/2,e.add(ee);let le=new ci(new V(L+Math.cos(I)*.15,.37,j+Math.sin(I)*.15),new V(L+Math.cos(I)*.34,.42,j+Math.sin(I)*.34),new V(L+Math.cos(I)*.42,.02,j+Math.sin(I)*.42));e.add(new C(new _n(le,8,.022,5,!1),J))}let K=new nt;K.position.set(x,1.41,v),K.rotation.y=.35,e.add(K);for(let te of[-1,1]){let I=new C(new Lt(.065,.34,3,8),u);I.position.set(te*.075,.24,te*.02),K.add(I)}let G=new C(new Ae(.13,.2,.42,10),u);G.position.y=.5,K.add(G);let P=new C(new Ae(.16,.13,.36,10),u);P.position.y=.86,K.add(P);let oe=new C(new gt(.15,.045,6,14,Math.PI*1.2),r);oe.position.set(0,.98,0),oe.rotation.set(Math.PI/2.3,0,.6),K.add(oe);let Z=new C(new gt(.135,.02,6,14),c);Z.rotation.x=Math.PI/2,Z.position.y=.7,K.add(Z);let ae=new C(new Lt(.045,.3,3,6),u);ae.position.set(.2,1,.02),ae.rotation.z=-.35,K.add(ae);let Q=new C(new Lt(.045,.28,3,6),u);Q.position.set(-.2,.86,.04),Q.rotation.z=.5,K.add(Q);let Te=new C(new Le(.105,10,8),u);Te.position.y=1.15,K.add(Te);let ge=new C(new _t(.085,.24,8),r);ge.position.set(0,1.02,.06),ge.rotation.x=Math.PI,K.add(ge);let Se=new C(new Le(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);Se.position.y=1.17,K.add(Se);let ke=new C(new Ae(.1,.1,.05,10),c);ke.position.y=1.26,K.add(ke);for(let te=0;te<5;te++){let I=te/5*Math.PI*2,L=new C(new _t(.018,.07,4),c);L.position.set(Math.cos(I)*.09,1.31,Math.sin(I)*.09),K.add(L)}let W=new C(new Ae(.018,.018,1.75,6),l);W.position.set(.28,.95,.05),K.add(W);let H=new C(new Qe(.22,.025,.025),c);H.position.set(.28,1.72,.05),K.add(H);for(let te of[-.1,0,.1]){let I=new C(new Ae(.012,.012,te===0?.26:.2,5),c);I.position.set(.28+te,1.72+(te===0?.13:.1),.05),K.add(I);let L=new C(new _t(.022,.07,5),c);L.position.set(.28+te,1.72+(te===0?.29:.23),.05),K.add(L)}K.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;buildCharonFerry(){let e=new nt;e.position.set(di(118),0,fi(2446)),e.scale.setScalar(1.35),this.scene.add(e),this.styxTex=Ux(),this.styxTex.repeat.set(1.5,1);let t=new pe({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new C(new qt(3.3,1.05),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new yt({color:9071871,transparent:!0,opacity:.35,blending:Nt,depthWrite:!1});for(let U of[-1,1]){let Y=new C(new qt(3.3,.06),s);Y.rotation.x=-Math.PI/2,Y.position.set(0,.03,U*.53),e.add(Y)}this.anim.push(U=>{this.styxTex.offset.x=-(U*.06)%1,t.emissiveIntensity=.7+Math.sin(U*1.7)*.15}),this.addMist(di(74),.12,fi(2464),4,.6,.7,10485728,.22,.35);let r=new nt;e.add(r),this.charonBoat=r;let a=new pe({map:kx(),color:9074016,roughness:.85,metalness:.02}),o=new pe({color:2365971,roughness:.9}),l=new pe({color:3816e3,roughness:.5,metalness:.8}),c=new C(new Le(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);c.scale.set(2.3,.62,.78),c.position.y=.3,r.add(c);let u=new C(new Le(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);u.scale.set(2.2,.5,.66),u.position.y=.33,r.add(u);let p=new C(new gt(.5,.035,6,28),o);p.rotation.x=Math.PI/2,p.scale.set(2.3,.78,1),p.position.y=.3,r.add(p);let h=new C(new gt(.28,.035,6,12,Math.PI*.7),a);h.position.set(1.02,.3,0),h.rotation.z=-Math.PI*.25,r.add(h);let f=new C(new Ae(.03,.04,.35,6),a);f.position.set(-1.08,.42,0),r.add(f);let g=Bx("150,255,170"),y=new C(new qt(.7,.7),new yt({map:g,transparent:!0,depthWrite:!1,blending:Nt}));y.position.set(1.2,.62,0),r.add(y),this.lanternMat=new pe({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let m=new C(new Ae(.055,.07,.13,6),this.lanternMat);m.position.set(1.2,.5,0),r.add(m);let d=new C(new _t(.075,.06,6),l);d.position.set(1.2,.59,0),r.add(d);let E=new C(new Ae(.008,.008,.12,4),l);E.position.set(1.2,.67,0),r.add(E);let T=new pe({color:1841186,roughness:.9}),_=new pe({color:14209728,roughness:.6}),S=new nt;S.position.set(-.78,.3,0),r.add(S);let b=new C(new Ae(.1,.2,.62,8),T);b.position.y=.31,S.add(b);let x=new C(new Le(.13,10,8,0,Math.PI*2,0,Math.PI*.7),T);x.position.y=.7,S.add(x);let v=new C(new Le(.075,8,6),_);v.position.set(.05,.66,0),S.add(v);let A=new yt({color:10354623});for(let U of[-1,1]){let Y=new C(new Le(.016,5,4),A);Y.position.set(.11,.68,U*.03),S.add(Y)}let M=new C(new Ae(.016,.02,1.7,6),a);M.position.set(.12,.55,.16),M.rotation.z=.28,M.rotation.x=-.12,S.add(M);let F=new yt({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:Nt}),B=new yt({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:Nt});for(let U=0;U<4;U++){let Y=new nt,D=-.42+U*.3;Y.position.set(D,.26,U%2?.1:-.1);let q=new C(new _t(.12,.36,8),F);q.position.y=.18,Y.add(q);let z=new C(new Le(.07,8,6),B);z.position.y=.38,Y.add(z),r.add(Y),this.souls.push(Y)}this.anim.push(U=>{let Y=Math.sin(U*.35);r.position.x=Y*.75,r.position.y=.04+Math.sin(U*1.6)*.025,r.rotation.z=Math.cos(U*1.6)*.035,r.rotation.x=Math.sin(U*1.1)*.05,r.rotation.y=Math.cos(U*.35)*.08,y.quaternion.copy(this.camera.quaternion),y.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(U*9)*.25+Math.sin(U*23)*.12;for(let D=0;D<this.souls.length;D++){let q=this.souls[D];q.position.y=.26+Math.sin(U*2.2+D*1.3)*.035,q.rotation.z=Math.sin(U*1.4+D)*.08}S.rotation.z=Math.sin(U*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new pe({color:5919050,roughness:.95,flatShading:!0}),t=new pe({color:14998731,roughness:.45}),n=new pe({color:11039802,roughness:.38,metalness:.85}),s=new pe({color:14726734,roughness:.28,metalness:.95}),r=(a,o,l)=>{let c=new C(new Yn(l,0),o);c.scale.set(1,.55,.8),c.position.y=.25,a.add(c)};{let a=new nt;a.position.set(di(58),0,fi(1110)),a.rotation.y=.9,a.scale.setScalar(1.15),this.scene.add(a),r(a,e,.75);let o=new nt;o.position.y=.45,a.add(o);let l=new C(new Lt(.11,.45,3,8),n);l.rotation.x=Math.PI/2,l.position.set(-.16,.12,-.12),o.add(l);let c=new C(new Lt(.12,.36,3,8),n);c.position.set(.17,.3,.2),c.rotation.x=-.2,o.add(c);let u=new C(new Lt(.1,.34,3,8),n);u.position.set(.17,.25,.42),o.add(u);let p=new C(new Ae(.24,.27,.26,10),t);p.position.y=.62,o.add(p);let h=new C(new Ae(.34,.24,.7,10),n);h.position.set(0,1.08,.02),h.rotation.x=.18,o.add(h);let f=new C(new Le(.3,10,8),n);f.scale.set(1.15,.7,.75),f.position.set(0,1.3,.08),o.add(f);for(let x of[-1,1]){let v=new C(new Lt(.1,.42,3,8),n);v.position.set(x*.4,1.5,.02),v.rotation.z=x*.35,o.add(v);let A=new C(new Lt(.085,.4,3,8),n);A.position.set(x*.36,1.95,.1),A.rotation.x=-.25,o.add(A)}let g=new C(new Le(.17,10,8),n);g.position.set(0,1.62,.12),g.rotation.x=-.35,o.add(g);let y=new C(new _t(.11,.26,7),t);y.position.set(0,1.46,.24),y.rotation.x=Math.PI,o.add(y);let m=new C(new Le(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);m.position.set(0,1.65,.1),o.add(m);let d=new nt;d.position.set(0,2.55,.08),o.add(d),this.atlasGlobe=d;let E=Gx(),T=new C(new Le(.52,20,14),new pe({map:E,emissive:7314687,emissiveMap:E,emissiveIntensity:.9,roughness:.3}));d.add(T);let _=new yt({color:16767352,transparent:!0,opacity:.85,blending:Nt,depthWrite:!1}),S=new C(new gt(.72,.018,6,40),_);S.rotation.x=Math.PI/2.4,d.add(S);let b=new C(new gt(.64,.012,6,40),new yt({color:10475775,transparent:!0,opacity:.7,blending:Nt,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,d.add(b),this.anim.push(x=>{T.rotation.y=x*.35,S.rotation.z=x*.5,b.rotation.z=-x*.4,o.position.y=.45+Math.sin(x*1.1)*.02})}{let a=new nt;a.position.set(di(322),0,fi(2196)),a.scale.setScalar(1.45),a.rotation.y=-1,this.scene.add(a),this.kronos=a;let o=new pe({color:2038306,roughness:.35,metalness:.3}),l=new pe({color:5914404,roughness:.45,metalness:.8});r(a,new pe({color:2893356,roughness:.95,flatShading:!0}),.8);let c=new nt;c.position.y=.45,a.add(c);for(let b of[-1,1]){let x=new C(new Lt(.13,.75,3,8),l);x.position.set(b*.17,.5,0),c.add(x)}let u=new C(new Ae(.28,.42,.9,10),o);u.position.y=.75,c.add(u);let p=new C(new Ae(.36,.27,.75,10),l);p.position.y=1.45,c.add(p);let h=new C(new Le(.34,10,8),l);h.scale.set(1.25,.6,.8),h.position.y=1.75,c.add(h);let f=new C(new Le(.18,10,8),l);f.position.set(0,2.05,.03),c.add(f);let g=new C(new _t(.13,.38,7),o);g.position.set(0,1.84,.14),g.rotation.x=Math.PI,c.add(g);let y=new C(new Ae(.17,.18,.1,8),s);y.position.y=2.22,c.add(y);for(let b=0;b<6;b++){let x=b/6*Math.PI*2,v=new C(new _t(.035,.16,4),s);v.position.set(Math.cos(x)*.16,2.33,Math.sin(x)*.16),c.add(v)}let m=new C(new Lt(.1,.6,3,8),l);m.position.set(.46,1.45,.12),m.rotation.x=-.5,c.add(m);let d=new C(new Lt(.1,.6,3,8),l);d.position.set(-.44,1.4,.1),d.rotation.x=-.35,c.add(d);let E=new C(new Ae(.035,.04,3,6),new pe({color:3811868,roughness:.8}));E.position.set(.5,1.55,.38),E.rotation.z=-.08,c.add(E);let T=new ci(new V(.5,3,.38),new V(-.2,3.35,.38),new V(-.95,2.75,.38)),_=new C(new _n(T,14,.055,5,!1),new pe({color:13225170,roughness:.22,metalness:.95}));_.scale.z=.35,c.add(_);let S=new yt({color:16734778});for(let b of[-1,1]){let x=new C(new Le(.025,5,4),S);x.position.set(b*.06,2.07,.19),c.add(x)}this.anim.push(b=>{c.rotation.z=Math.sin(b*.8)*.025,c.scale.y=1+Math.sin(b*1.3)*.012,E.rotation.x=Math.sin(b*.8)*.03})}{let a=new nt;a.position.set(di(320),0,fi(880)),a.scale.setScalar(1.45),a.rotation.y=-1.1,this.scene.add(a),this.hyperion=a;let o=Ox();this.lavaMat=new pe({map:o,color:11575448,emissive:16734740,emissiveMap:o,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let l=this.lavaMat;r(a,l,.85);let c=new nt;c.position.y=.4,a.add(c);for(let g of[-1,1]){let y=new C(new Ae(.16,.2,.9,7),l);y.position.set(g*.2,.45,0),c.add(y)}let u=new C(new Ae(.42,.3,.95,7),l);u.position.y=1.35,c.add(u);for(let g of[-1,1]){let y=new C(new Ae(.12,.15,.95,6),l);y.position.set(g*.55,1.35,.05),y.rotation.z=g*.55,c.add(y);let m=new C(new Yn(.16,0),l);m.position.set(g*.8,.95,.1),c.add(m)}let p=new C(new Yn(.22,0),l);p.position.y=2.05,c.add(p);let h=new yt({color:16757306});for(let g=0;g<7;g++){let y=-Math.PI*.1+g/6*Math.PI*1.2,m=new C(new _t(.035,.28,4),h);m.position.set(Math.cos(y)*.26,2.1+Math.sin(y)*.26,-.02),m.rotation.z=y-Math.PI/2,c.add(m)}let f=new yt({color:16769162});for(let g of[-1,1]){let y=new C(new Le(.03,5,4),f);y.position.set(g*.07,2.07,.2),c.add(y)}this.anim.push(g=>{c.position.y=.4+Math.sin(g*.7)*.05,c.rotation.x=Math.sin(g*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(g*2.4)*.35})}}spartans=[];buildSpartans(){let e=new pe({color:12158268,roughness:.34,metalness:.9}),t=new pe({color:13212268,roughness:.6}),n=new pe({color:10688027,roughness:.8,side:Dt}),s=new pe({color:12852772,roughness:.9}),r=new pe({color:7031338,roughness:.8}),a=new pe({color:14014943,roughness:.25,metalness:.95}),o=pi(64,64,(c,u,p)=>{c.fillStyle="#b9853c",c.fillRect(0,0,u,p);let h=c.createRadialGradient(u/2,p/2,2,u/2,p/2,u/2);h.addColorStop(0,"#e2b25a"),h.addColorStop(1,"#8a5e24"),c.fillStyle=h,c.beginPath(),c.arc(u/2,p/2,u/2-2,0,Math.PI*2),c.fill(),c.strokeStyle="#7a1418",c.lineWidth=6,c.lineCap="round",c.beginPath(),c.moveTo(u*.5,p*.22),c.lineTo(u*.28,p*.78),c.stroke(),c.beginPath(),c.moveTo(u*.5,p*.22),c.lineTo(u*.72,p*.78),c.stroke()},!1),l=[1700,1758,1816,1872];for(let c of[-1,1])l.forEach((u,p)=>{let h=new nt,f=c<0?66:328;h.position.set(di(f),0,fi(u+(c>0?6:0))),h.rotation.y=c<0?Math.PI/2:-Math.PI/2,h.scale.setScalar(2.1),this.scene.add(h);for(let B of[-1,1]){let U=new C(new Lt(.05,.26,3,6),t);U.position.set(B*.06,.19,0),h.add(U);let Y=new C(new Ae(.052,.045,.2,6),e);Y.position.set(B*.06,.15,.005),h.add(Y)}let g=new C(new Ae(.1,.14,.16,8),n);g.position.y=.4,h.add(g);let y=new C(new Ae(.13,.1,.3,8),e);y.position.y=.62,h.add(y);let m=new C(new qt(.26,.62),n);m.position.set(0,.46,-.12),m.rotation.x=.08,h.add(m);let d=new C(new Le(.075,8,6),t);d.position.y=.84,h.add(d);let E=new C(new Le(.088,10,8,0,Math.PI*2,0,Math.PI*.62),e);E.position.y=.85,h.add(E);let T=new C(new Ae(.086,.08,.1,10,1,!0,-Math.PI*.35,Math.PI*.7),e);T.position.set(0,.8,0),h.add(T);let _=new C(new Qe(.02,.09,.02),e);_.position.set(0,.8,.085),h.add(_);let S=new C(new gt(.1,.028,5,12,Math.PI),s);S.position.set(0,.9,-.01),S.rotation.y=Math.PI/2,h.add(S);let b=new C(new Qe(.04,.05,.2),s);b.position.set(0,1,-.01),h.add(b);let x=new pe({map:o,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0}),v=new C(new Ae(.2,.2,.03,20),x);v.rotation.x=Math.PI/2,v.position.set(c<0?-.1:.1,.55,.16),h.add(v);let A=new nt;A.position.set(c<0?.14:-.14,.55,.02),h.add(A);let M=new C(new Ae(.012,.012,1.25,5),r);M.position.y=.35,A.add(M);let F=new C(new _t(.028,.12,5),a);F.position.y=1.03,A.add(F),A.rotation.z=c<0?-.42:.42,A.rotation.x=-.12,this.spartans.push({fig:h,spear:A,shieldMat:x,side:c,phase:p*.8+(c>0?.4:0)})})}update(e,t){let n=e.time;for(let a of this.anim)a(n,t);for(let a of this.mist){let o=(n*.35+a.phase)%1;a.mesh.position.set(a.base.x+Math.sin(n*.9+a.phase*6)*a.drift,a.base.y+o*a.rise,a.base.z);let l=a.size*(.6+o*.8);a.mesh.scale.set(l,l,1),a.mesh.quaternion.copy(this.camera.quaternion);let c=Math.sin(o*Math.PI);a.mat.opacity=c*(.5+this.splash*.5)}let s=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0,e.bumperFlash[4]||0);s>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=s;for(let a of e.balls)a.dead||Math.abs(a.y-this.fountainPos.y)<90&&a.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6);let r=!1;for(let a of e.balls)a.dead||a.y>1660&&a.y<1930&&a.x>60&&a.x<335&&(r=!0);this.spartanSalute+=((r?1:0)-this.spartanSalute)*Math.min(1,t*6);for(let a of this.spartans){a.fig.position.y=Math.sin(n*1.8+a.phase)*.012,a.fig.scale.y=2.1*(1+Math.sin(n*1.8+a.phase)*.015);let o=this.spartanSalute*.55;a.spear.rotation.x=-.12-o+Math.sin(n*1.8+a.phase)*.02,a.shieldMat.emissiveIntensity=this.spartanSalute*(.6+.3*Math.sin(n*10))}}};var Ot=.05,at=i=>(i-420*.5)*Ot,ht=i=>(i-2500*.5)*Ot,cl=class i{renderer;scene;camera;envRT=null;morphPrimary=new Oe(Ze[0].primary);morphAccent=new Oe(Ze[0].accent);morphAmbient=new Oe(Ze[0].ambient);targetPrimary=new Oe(Ze[0].primary);targetAccent=new Oe(Ze[0].accent);targetAmbient=new Oe(Ze[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Oe(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new sl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=Ir,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Vt,this.renderer.shadowMap.enabled=!1,this.scene=new Es,this.scene.background=new Oe(395020),this.scene.fog=new rr(461074,.0095),this.camera=new en(45,.55,.5,220),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new ol(this.scene,this.camera)}keyLight;v10;ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");n(a,e,t);let o=new Yi(r);return s&&(o.colorSpace=Vt),o.wrapS=Gn,o.wrapT=Gn,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),o}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(a,o,l)=>{let c=a.createImageData(o,l),u=12345,p=()=>(u=u*16807%2147483647,u/2147483647);for(let h=0;h<l;h++){let f=r?Math.sin(h*.35)*r+Math.sin(h*1.7)*r*.5:0;for(let g=0;g<o;g++){let y=(p()-.5)*n*s+f,m=(h*o+g)*4;c.data[m]=Math.max(0,Math.min(255,t[0]+y)),c.data[m+1]=Math.max(0,Math.min(255,t[1]+y)),c.data[m+2]=Math.max(0,Math.min(255,t[2]+y)),c.data[m+3]=255}}a.putImageData(c,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let a=0;a<160;a++){let o=r()*t,l=20+r()*50;e.strokeStyle="rgba("+Math.round(l+30)+","+Math.round(l*.62+12)+","+Math.round(l*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(o,0);for(let c=0;c<=n;c+=16)e.lineTo(o+Math.sin(c*.02+a)*3+Math.sin(c*.007+a*2)*5,c);e.stroke()}for(let a=0;a<4;a++){let o=r()*t,l=r()*n,c=e.createRadialGradient(o,l,1,o,l,14);c.addColorStop(0,"rgba(10,5,2,0.8)"),c.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=c,e.fillRect(o-16,l-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.3,"rgba(255,255,255,0)"),o.addColorStop(.4,"rgba(220,235,255,0.16)"),o.addColorStop(.46,"rgba(255,255,255,0.05)"),o.addColorStop(.52,"rgba(255,250,235,0.20)"),o.addColorStop(.6,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,r,a);let l=s.createLinearGradient(0,0,r,0);l.addColorStop(0,"rgba(180,210,255,0.10)"),l.addColorStop(.12,"rgba(180,210,255,0)"),l.addColorStop(.88,"rgba(180,210,255,0)"),l.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=l,s.fillRect(0,0,r,a)});e.wrapS=fn,e.wrapT=fn;let t=new yt({map:e,transparent:!0,opacity:.85,blending:Nt,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new C(new qt(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let a=r;(a.transparent||a.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new Bs(this.renderer);e.compileEquirectangularShader();let t=new Es;t.background=new Oe(723986);let n=(s,r,a,o,l,c,u,p,h)=>{let f=new Oe(s).multiplyScalar(r),g=new C(new qt(a,o),new yt({color:f,side:Dt}));g.position.set(l,c,u),g.rotation.set(p,h,0),t.add(g)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new Tr(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new Cr(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new Zn(Ze[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new Zn(Ze[0].accent,16,44,1.6),this.rimLightR=new Zn(Ze[0].primary,16,44,1.6),this.summitLight=new Zn(16769696,30,38,1.5),this.summitLight.position.set(at(197),11,ht(75)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*Ot,t=2500*Ot,s=new Sr().load("./playfield.jpg?v=9");s.colorSpace=Vt,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new pe({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),a=new C(new qt(e,t),r);a.rotation.x=-Math.PI/2,this.scene.add(a);let o=this.woodTexture();o.repeat.set(1,6);let l=new pe({color:4862498,map:o,roughness:.48,metalness:.05}),c=new pe({color:14923865,roughness:.24,metalness:.88}),u=new Qe(1.1,2.3,t+2.2),p=new C(u,l);p.position.set(at(22)-.65,.95,0),this.scene.add(p);let h=new C(u,l);h.position.set(at(404)+.65,.95,0),this.scene.add(h);let f=new Qe(.45,.22,t+2.2),g=new C(f,c);g.position.set(at(22)-.55,2.15,0),this.scene.add(g);let y=new C(f,c);y.position.set(at(404)+.55,2.15,0),this.scene.add(y),this.neonStripMat=new pe({color:Ze[0].primary,emissive:new Oe(Ze[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let m=new Qe(.18,.3,t),d=new C(m,this.neonStripMat);d.position.set(at(22)-.04,.82,0),this.scene.add(d);let E=new C(m,this.neonStripMat);E.position.set(at(404)+.04,.82,0),this.scene.add(E);for(let _=0;_<Ze.length;_++){let S=Ze[_],b=new pe({color:S.primary,emissive:new Oe(S.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),S.level>1&&S.level<10){let x=new C(new Qe(338*Ot,.05,.16),b);x.position.set(at(394*.5),.03,ht(S.yBot)),this.scene.add(x);let v=new Ae(.24,.34,1.2,8),A=new C(v,b);A.position.set(at(28),.62,ht(S.yBot)),this.scene.add(A);let M=new C(v,b);M.position.set(at(366),.62,ht(S.yBot)),this.scene.add(M)}}let T=new C(new Qe(e+1.2,.5,4),new pe({color:3811356,map:o,roughness:.45,metalness:.05}));T.position.set(0,.2,ht(2528)),this.scene.add(T)}buildWallsAndRails(){let e=new pe({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new pe({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new pe({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new pe({color:15262418,roughness:.7,metalness:0}),r=new pe({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),a=new Set,o=(c,u)=>{let p=Math.round(c)+","+Math.round(u);if(a.has(p))return;a.add(p);let h=at(c),f=ht(u),g=new C(new Ae(.07,.07,1,10),e);g.position.set(h,.5,f);let y=new C(new gt(.15,.075,8,16),s);y.rotation.x=Math.PI/2,y.position.set(h,.42,f);let m=new C(new Le(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);m.position.set(h,1,f),this.scene.add(g,y,m)};for(let c=0;c<4;c++){let u=c<2?Ze[0].primary:Ze[8].primary;this.slingMats.push(new pe({color:u,emissive:new Oe(u),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let c of Zr){let u=(c.x2-c.x1)*Ot,p=(c.y2-c.y1)*Ot,h=Math.hypot(u,p);if(h<.01)continue;let f=at((c.x1+c.x2)*.5),g=ht((c.y1+c.y2)*.5),y=Math.atan2(p,u),m=e,d=.85,E=.22;c.kind==="guide"?(m=t,d=.72,E=.24):c.kind==="lane"?(m=n,d=.95,E=.24):c.kind==="sling"?(m=c.sling&&c.slingId!==void 0?this.slingMats[c.slingId]:t,d=.82,E=c.sling?.28:.22):c.kind==="outer"&&(m=e,d=1.05,E=.26);let T=c.kind==="outer"?.12:E*.5,_=new C(new Ae(T,T,h,10),m);_.rotation.z=Math.PI/2,_.rotation.y=-y,_.position.set(f,Math.max(d*.55,T+.28),g),this.scene.add(_),c.kind!=="sling"&&h>.35&&(o(c.x1,c.y1),o(c.x2,c.y2))}let l=(c,u)=>{let p=new Ri;p.moveTo(at(c[0][0]),-ht(c[0][1]));for(let g=1;g<c.length;g++)p.lineTo(at(c[g][0]),-ht(c[g][1]));p.closePath();let h=new Ai(p,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});h.rotateX(-Math.PI/2);let f=new C(h,new pe({color:1972520,emissive:new Oe(u),emissiveIntensity:.35,roughness:.3,metalness:.7}));f.position.y=.82,this.scene.add(f)};l([[66,2208],[66,2266],[108,2292]],Ze[0].primary),l([[328,2208],[328,2266],[286,2292]],Ze[0].primary),l([[68,258],[68,310],[108,334]],Ze[8].primary),l([[326,258],[326,310],[286,334]],Ze[8].primary)}buildFlippers(){this.flipperCoreMat=new pe({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new pe({color:11739164,roughness:.72,metalness:0}),n=new pe({color:14212580,roughness:.22,metalness:.95}),s=new pe({color:3816772,roughness:.4,metalness:.8});for(let r of ei){let a=new nt;a.position.set(at(r.px),.45,ht(r.py));let o=r.len*Ot,l=r.rBase*Ot,c=r.rTip*Ot,u=T=>{let _=l+T,S=c+T,b=new Ri;return b.absarc(0,0,_,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(o,-S),b.absarc(o,0,S,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},p=new Ai(u(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});p.rotateX(Math.PI/2);let h=new C(p,t);h.position.y=.31,a.add(h);let f=new Ai(u(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});f.rotateX(Math.PI/2);let g=new C(f,e);g.position.y=.4,a.add(g);let y=new C(new Qe(o*.7,.035,c*.55),new pe({color:14273972,roughness:.45}));y.position.set(o*.46,.455,0),a.add(y);let m=new C(new Ae(l*.4,l*.4,.14,18),n);m.position.set(0,.47,0),a.add(m);let d=new C(new Qe(l*.62,.03,.045),s);d.position.set(0,.545,0),a.add(d);let E=new C(new Ae(l*.56,l*.56,.03,18),n);E.position.set(0,.41,0),a.add(E),a.rotation.y=-r.restAngle,this.scene.add(a),this.flipperGroups.push(a)}}buildBumpers(){let e=new pe({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new pe({color:13226202,roughness:.25,metalness:.9}),n=new pe({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of gi){let r=Ze[s.realm-1],a=new Oe(r.primary),o=new Oe(r.primary).lerp(new Oe(r.accent),.35),l=s.r*Ot,c=new nt;c.position.set(at(s.x),0,ht(s.y));let u=new C(new Ae(l*1.12,l*1.16,.08,28),t);u.position.y=.04,c.add(u);let p=new pe({color:a,emissive:a,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(p);let h=new C(new gt(l*.98,.07,8,30),p);h.rotation.x=Math.PI/2,h.position.y=.11,c.add(h);let f=new C(new Ae(l*.8,l*1.02,.34,28,1,!0),e);f.material.side=Dt,f.position.y=.27,c.add(f);let g=new pe({color:o,emissive:a,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),y=new C(new Ae(l*.84,l*.8,.4,28),g);y.position.y=.62,c.add(y);let m=new C(new Ae(l*.92,l*.92,.05,28),n);m.position.y=.845,c.add(m);let d=new pe({color:new Oe(r.accent).lerp(o,.4),emissive:a,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),E=new C(new Le(l*.8,28,14,0,Math.PI*2,0,Math.PI*.42),d);E.scale.y=.55,E.position.y=.86,c.add(E);let T=new C(new Ae(l*.3,l*.34,.07,20),e);T.position.y=.93,c.add(T);let _=new C(new Le(l*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);_.scale.y=.35,_.position.y=.965,c.add(_),this.scene.add(c),this.bumperMeshes.push({group:c,ringMat:g,capMat:d,baseColor:a})}}buildTargets(){for(let e of xi){let t=Ze[e.realm-1],n=new nt,s=.5;n.position.set(at(e.x),s,ht(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let a=new pe({color:r,emissive:new Oe(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),o=new C(new Qe(e.w*Ot,.92,e.h*Ot),a);if(n.add(o),e.kind==="pegasus"){let l=new pe({color:16777215,emissive:new Oe(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),c=new C(new Qe(.18,.7,1.3),l);c.position.set(0,.65,0),c.rotation.z=.25,n.add(c)}this.scene.add(n),this.targetMeshes.push({group:n,mat:a,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of Jr){let t=Ze[e.realm-1],n=new pe({color:t.primary,emissive:new Oe(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let a=e.y+e.h*.36-r*(e.h*.24),o=new C(new Qe(e.w*Ot*.55,.08,.2),n);o.position.set(at(e.x)-e.w*Ot*.18,.06,ht(a)),o.rotation.y=.5,this.scene.add(o),s.push(o);let l=new C(new Qe(e.w*Ot*.55,.08,.2),n);l.position.set(at(e.x)+e.w*Ot*.18,.06,ht(a)),l.rotation.y=-.5,this.scene.add(l),s.push(l)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Ws){let t=Ze[e.realm-1],n=new pe({color:t.accent,emissive:new Oe(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new C(new Qe((e.x2-e.x1)*Ot,.34,.24),n);s.position.set(at((e.x1+e.x2)*.5),.22,ht(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new pe({color:14279148,roughness:.18,metalness:.92}),t=new pe({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new C(new Ae(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(at(776*.5),.45,ht(2462));let n=new C(new Ae(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new pe({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new pe({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new pe({color:12897494,roughness:.34,metalness:.9}),s=new pe({color:7041669,roughness:.3,metalness:.85});for(let r of yi){let a=r.points3d.map(O=>new V(at(O.x),O.z,ht(O.y))),o=new qn(a,!1,"catmullrom",.35),l=new pe({color:r.color,emissive:new Oe(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(l);let c=r.kind==="express"?72:44,u=o.getPoints(c),p=[],h=[],f=[],g=new V(0,1,0);for(let O=0;O<u.length;O++){let J=u[O],K=o.getTangent(O/c).normalize(),G=new V().crossVectors(K,g).normalize();p.push(J.clone().addScaledVector(G,-.46)),h.push(J.clone().addScaledVector(G,.46)),f.push(J.clone().add(new V(0,-.34,0)))}let y=r.kind==="express"?t:e,m=new C(new _n(new qn(p),c,.06,8,!1),y),d=new C(new _n(new qn(h),c,.06,8,!1),y);this.scene.add(m,d);let E=new Oe(r.color).lerp(new Oe(16757850),.45),T=new pe({color:E,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Dt,depthWrite:!1}),_=[],S=[];for(let O=0;O<u.length;O++){let J=p[O],K=h[O];if(_.push(J.x,J.y-.4,J.z,K.x,K.y-.4,K.z),O<u.length-1){let G=O*2;S.push(G,G+1,G+2,G+1,G+3,G+2)}}let b=new It;b.setAttribute("position",new rt(_,3)),b.setIndex(S),b.computeVertexNormals();let x=new C(b,T);x.renderOrder=5,this.scene.add(x);let v=new C(new _n(new qn(f),c,.035,6,!1),l);this.scene.add(v);let A=r.kind==="express"?6:5;for(let O=2;O<u.length-2;O+=A){let J=u[O],K=o.getTangent(O/c).normalize(),G=Math.atan2(K.z,K.x),P=new C(new Qe(.1,.08,.98),y);if(P.position.set(J.x,J.y-.34,J.z),P.rotation.y=-G,this.scene.add(P),O%(A*2)===0&&J.y>.8){let oe=new C(new Ae(.05,.06,J.y-.3,8),n);oe.position.set(J.x,(J.y-.3)*.5,J.z),this.scene.add(oe);let Z=new C(new Qe(.34,.04,.22),n);Z.position.set(J.x,.02,J.z),this.scene.add(Z)}}let M=new nt;M.position.set(at(r.mouthX),0,ht(r.mouthY));let F=a[0],B=a[1],U=Math.atan2(B.z-F.z,B.x-F.x);M.rotation.y=-U+Math.PI*.5;let Y=new Ae(.12,.16,1.85,8),D=new C(Y,e);D.position.set(-.78,.92,0);let q=new C(Y,e);q.position.set(.78,.92,0);let z=new C(new gt(.78,.12,8,16,Math.PI),l);z.position.set(0,1.75,0),M.add(D,q,z),this.scene.add(M)}}buildZeusGateway(){let e=new pe({color:16052456,roughness:.25,metalness:.18}),t=new pe({color:16766822,roughness:.18,metalness:.92}),n=new pe({color:7533311,emissive:new Oe(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let a=new nt;a.position.set(at(r),0,ht(252));let o=new C(new Qe(.72,.35,.72),t);o.position.y=.18;let l=new C(new Ae(.24,.28,2.2,12),e);l.position.y=1.4;let c=new C(new Qe(.68,.24,.68),t);c.position.y=2.55;let u=new C(new Cs(.32,0),n);u.position.y=3,a.add(o,l,c,u),this.scene.add(a)}let s=new pe({color:16771453,emissive:new Oe(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let a=new C(new Qe(1.15,.08,.22),s);a.position.set(at(197)-.42,.06,ht(r)),a.rotation.y=.48;let o=new C(new Qe(1.15,.08,.22),s);o.position.set(at(197)+.42,.06,ht(r)),o.rotation.y=-.48,this.scene.add(a,o)}}buildGodStatues(){let e=new pe({color:15657180,roughness:.38,metalness:.02}),t=new pe({color:15127472,roughness:.42,metalness:.02}),n=new pe({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new pe({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new pe({color:6177574,roughness:.48,metalness:.8}),a=new pe({color:5214080,roughness:.62,metalness:.45}),o=new pe({color:9274746,roughness:.85,metalness:.02}),l=new pe({color:1709336,roughness:.22,metalness:.15}),c=new pe({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),u=new pe({color:3882308,roughness:.38,metalness:.9}),p=new pe({color:3811868,roughness:.7,metalness:.1}),h=new pe({color:13616822,roughness:.7,metalness:.03}),f=new pe({color:8017196,roughness:.42,metalness:.85}),g=(y,m,d,E)=>new C(new Lt(Math.max(y,m),d,4,10),E);for(let y of $r){let m=Ze[y.level-1],d=new nt,E=y.level===10,T=E?1.55:2.35;d.position.set(at(y.x),T,ht(y.y)),d.rotation.y=y.facing;let _=new pe({color:m.accent,emissive:new Oe(m.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),S=s,b=r,x=r,v=n;y.level===1?(S=l,b=new pe({color:2365986,roughness:.75,metalness:.05}),x=l,v=r):y.level===2?(S=a,b=a,x=a,v=s):y.level===3?(S=s,b=r,x=r,v=s):y.level===4?(S=s,b=n,x=r,v=n):y.level===5?(S=t,b=e,x=n,v=n):y.level===6?(S=e,b=e,x=t,v=c):y.level===7?(S=r,b=s,x=r,v=u):y.level===8?(S=e,b=t,x=t,v=n):y.level===9?(S=e,b=new pe({color:14208998,roughness:.45,metalness:.02}),x=t,v=n):y.level===10&&(S=e,b=e,x=e,v=n);let A=E?1.7:.95,M=new C(new Qe(A*2.1,.22,A*2.1),h);M.position.y=-.62,d.add(M);let F=new C(new Qe(A*1.8,.16,A*1.8),h);F.position.y=-.43,d.add(F);let B=new C(new Ae(A*.78,A*.86,.42,24),y.level===1||y.level===7?f:h);B.position.y=-.14,d.add(B);let U=new C(new gt(A*.84,.045,8,28),v);U.rotation.x=Math.PI/2,U.position.y=-.14,d.add(U);let Y=new C(new gt(A*.8,.05,8,28),_);Y.rotation.x=Math.PI/2,Y.position.y=.08,d.add(Y);let D=new nt;D.scale.setScalar(E?1.38:1.08);for(let I of[-1,1]){let L=g(.15,.13,.55,S);L.position.set(I*.17,.72,I===1?.04:-.02),D.add(L);let j=g(.12,.08,.55,S);j.position.set(I*.18,.3,I===1?.06:-.03),D.add(j);let se=new C(new Qe(.16,.08,.34),S);se.position.set(I*.18,.05,.06),D.add(se);let ee=new C(new gt(.08,.015,6,10),v);ee.rotation.x=Math.PI/2,ee.position.set(I*.18,.12,0),D.add(ee)}let q=new C(new Le(.3,16,12),S);q.scale.set(1.05,.7,.8),q.position.y=1.08,D.add(q);let z=[new Me(.24,0),new Me(.27,.12),new Me(.25,.28),new Me(.31,.46),new Me(.36,.62),new Me(.34,.74),new Me(.22,.82),new Me(.12,.86)],O=new C(new Er(z,20),S);O.scale.z=.72,O.position.y=1.12,D.add(O);for(let I of[-1,1]){let L=new C(new Le(.15,12,10),S);L.scale.set(1.1,.75,.55),L.position.set(I*.15,1.66,.17),D.add(L)}let J=new C(new Le(.16,10,8),S);J.scale.set(.9,1.2,.45),J.position.set(0,1.36,.15),D.add(J);let K=new C(new Ae(.1,.12,.18,10),S);K.position.y=2.02,D.add(K);let G=new C(new Le(.25,18,14),S);G.scale.set(.92,1.12,1),G.position.y=2.28,D.add(G);let P=new C(new Le(.17,12,10),S);P.scale.set(.95,.8,.9),P.position.set(0,2.14,.06),D.add(P);let oe=new C(new _t(.045,.13,6),S);oe.rotation.x=Math.PI/2+.3,oe.position.set(0,2.27,.25),D.add(oe);let Z=new C(new Qe(.3,.05,.08),S);Z.position.set(0,2.36,.2),D.add(Z);let ae=new C(new Le(.265,14,10,0,Math.PI*2,0,Math.PI*.62),x);ae.position.set(0,2.31,-.03),ae.rotation.x=-.25,D.add(ae);for(let I of[-1,1]){let L=new C(new Le(.16,12,10),S);L.position.set(I*.4,1.86,0),D.add(L)}let Q=g(.1,.085,.42,S);Q.position.set(-.47,1.58,.02),Q.rotation.z=.18,D.add(Q);let Te=g(.08,.065,.4,S);Te.position.set(-.56,1.2,.16),Te.rotation.x=-.55,D.add(Te);let ge=new C(new Le(.085,10,8),S);ge.scale.set(.8,1.1,.6),ge.position.set(-.58,.98,.32),D.add(ge);let Se=g(.1,.085,.4,S);Se.position.set(.5,1.72,.05),Se.rotation.z=-.9,D.add(Se);let ke=g(.08,.065,.42,S);ke.position.set(.72,1.98,.16),ke.rotation.z=-.15,D.add(ke);let W=new C(new Le(.085,10,8),S);if(W.position.set(.76,2.22,.2),D.add(W),y.level===6||y.level===8||y.level===9){let I=new C(new Ae(.3,.5,1.75,22,1,!0),b);I.material.side=Dt,I.position.y=.95,D.add(I);let L=new C(new Ae(.37,.31,.62,20,1,!0),b);L.scale.z=.8,L.position.y=1.55,D.add(L);for(let se=0;se<10;se++){let ee=se/10*Math.PI*2,le=new C(new Ae(.025,.04,1.7,6),b);le.position.set(Math.cos(ee)*.41,.95,Math.sin(ee)*.41),le.rotation.z=-Math.cos(ee)*.11,le.rotation.x=Math.sin(ee)*.11,D.add(le)}let j=new C(new gt(.33,.035,6,20),v);j.rotation.x=Math.PI/2,j.scale.z=.82,j.position.y=1.3,D.add(j)}else{let I=new C(new Ae(.32,.46,.62,18,1,!0),b);I.material.side=Dt,I.position.y=.86,D.add(I);for(let se=0;se<8;se++){let ee=se/8*Math.PI*2,le=new C(new Qe(.05,.58,.06),b);le.position.set(Math.cos(ee)*.4,.86,Math.sin(ee)*.4),D.add(le)}let L=new C(new gt(.3,.09,8,18,Math.PI*1.1),b);L.rotation.x=Math.PI/2,L.rotation.z=.6,L.position.set(-.08,1.78,.02),L.scale.z=.8,D.add(L);let j=new C(new gt(.31,.035,6,18),v);j.rotation.x=Math.PI/2,j.position.y=1.16,D.add(j)}let te=(I,L,j,se,ee,le)=>{let he=new C(new Ae(ee,ee,se,10),le);return he.position.set(I,L,j),D.add(he),he};if(y.level===1){let I=new C(new Le(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);I.position.set(0,2.36,-.05),I.scale.set(1,1.15,1.05),D.add(I);let L=new C(new Ae(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);L.material.side=Dt,L.position.set(0,1.05,-.05),D.add(L);let j=new pe({color:16726554,emissive:16722440,emissiveIntensity:3});for(let ee of[-.09,.09]){let le=new C(new Le(.04,8,6),j);le.position.set(ee,2.3,.22),D.add(le)}te(.78,1.55,.22,2.9,.035,r);let se=new C(new Qe(.34,.05,.05),r);se.position.set(.78,2.95,.22),D.add(se);for(let ee of[-.15,.15]){let le=new C(new Ae(.022,.022,.42,6),r);le.position.set(.78+ee,3.16,.22),D.add(le);let he=new C(new _t(.04,.16,6),_);he.position.set(.78+ee,3.44,.22),D.add(he)}}else if(y.level===2){let I=new C(new _t(.2,.5,10),x);I.rotation.x=Math.PI,I.position.set(0,2,.17),D.add(I);let L=new C(new gt(.24,.04,8,18),v);L.rotation.x=Math.PI/2,L.position.y=2.5,D.add(L);for(let se=0;se<5;se++){let ee=-.9+se*.45,le=new C(new _t(.035,.2,5),v);le.position.set(Math.sin(ee)*.24,2.6,Math.cos(ee)*.24),D.add(le)}te(.78,1.6,.22,3.1,.035,v);let j=new C(new Qe(.5,.05,.05),v);j.position.set(.78,3.05,.22),D.add(j);for(let se of[-.22,0,.22]){let ee=new C(new Ae(.02,.02,.36,6),v);ee.position.set(.78+se,3.24,.22),D.add(ee);let le=new C(new _t(.04,.18,6),v);le.position.set(.78+se,3.5,.22),D.add(le)}}else if(y.level===3){let I=new C(new Ae(.38,.3,.7,18),s);I.scale.z=.78,I.position.y=1.55,D.add(I);let L=new C(new Le(.29,16,12),s);L.scale.set(1,1.15,1.05),L.position.y=2.32,D.add(L);let j=new C(new Qe(.06,.26,.06),s);j.position.set(0,2.24,.28),D.add(j);for(let Ne of[-.13,.13]){let We=new C(new Qe(.08,.24,.18),s);We.position.set(Ne,2.2,.18),D.add(We)}let se=new C(new Qe(.08,.12,.5),s);se.position.set(0,2.64,-.02),D.add(se);let ee=new C(new Le(.2,12,8),new pe({color:9313302,roughness:.85}));ee.scale.set(.35,.9,1.9),ee.position.set(0,2.78,-.06),D.add(ee);let le=new C(new Le(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);le.rotation.x=Math.PI/2,le.scale.z=.35,le.position.set(-.66,1.25,.34),D.add(le);let he=new C(new Le(.1,10,8),n);he.position.set(-.66,1.25,.55),D.add(he),te(.8,1.7,.22,3.2,.028,r);let ve=new C(new _t(.07,.36,8),s);ve.position.set(.8,3.45,.22),D.add(ve)}else if(y.level===4){let I=new C(new Ae(.42,.42,.04,20),v);I.position.y=2.5,D.add(I);let L=new C(new Le(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);L.position.y=2.5,D.add(L);for(let se of[-1,1]){let ee=new C(new Le(.16,10,6),e);ee.scale.set(1.6,.25,.6),ee.position.set(se*.36,2.6,-.02),ee.rotation.z=se*-.5,D.add(ee);let le=new C(new Le(.08,8,6),e);le.scale.set(1.6,.25,.6),le.position.set(se*.26,.16,-.08),D.add(le)}te(.78,1.55,.22,2.4,.028,v);let j=new C(new Le(.08,10,8),v);j.position.set(.78,2.78,.22),D.add(j);for(let se of[-1,1]){let ee=new C(new gt(.09,.022,6,12,Math.PI*1.5),v);ee.position.set(.78+se*.05,2.55,.22),ee.rotation.y=se*.6,D.add(ee)}}else if(y.level===5){for(let se=0;se<9;se++){let ee=-.2+se/8*(Math.PI+.4),le=new C(new _t(.035,.34,5),_);le.position.set(Math.cos(ee)*.36,2.34+Math.sin(ee)*.36,-.08),le.rotation.z=ee-Math.PI*.5,D.add(le)}let I=new C(new gt(.25,.03,6,18),n);I.rotation.x=Math.PI/2,I.position.y=2.46,D.add(I);let L=new nt;for(let se of[-1,1]){let ee=new C(new gt(.2,.025,6,12,Math.PI),v);ee.rotation.z=se>0?-Math.PI/2:Math.PI/2,ee.position.x=se*.02,L.add(ee)}let j=new C(new Qe(.42,.03,.03),v);j.position.y=.2,L.add(j);for(let se=-2;se<=2;se++){let ee=new C(new Ae(.005,.005,.36,4),c);ee.position.set(se*.06,.02,0),L.add(ee)}L.position.set(-.6,1.1,.34),D.add(L)}else if(y.level===6){let I=new C(new gt(.18,.035,8,16,Math.PI*1.3),c);I.position.set(0,2.62,.02),I.rotation.z=-Math.PI*.65,D.add(I);let L=new C(new gt(.62,.028,8,20,Math.PI*1.2),v);L.position.set(.72,1.55,.3),L.rotation.z=-Math.PI*.6,D.add(L);let j=new C(new Ae(.006,.006,1.15,4),c);j.position.set(.5,1.55,.3),D.add(j);let se=new C(new Ae(.08,.07,.6,10),r);se.position.set(-.2,1.6,-.28),se.rotation.z=.4,D.add(se)}else if(y.level===7){let I=new C(new _t(.2,.46,10),x);I.rotation.x=Math.PI,I.position.set(0,2.02,.17),D.add(I);let L=new C(new Ae(.22,.27,.16,12),r);L.position.y=2.52,D.add(L),te(.78,2,.22,1.2,.03,new pe({color:5913118,roughness:.7}));let j=new C(new Qe(.5,.22,.22),u);j.position.set(.78,2.64,.22),D.add(j);let se=new C(new Qe(.4,.3,.3),u);se.position.set(-.72,.2,.3),D.add(se);let ee=new C(new Qe(.8,.14,.28),u);ee.position.set(-.72,.42,.3),D.add(ee);let le=new C(new _t(.1,.3,8),u);le.rotation.z=Math.PI/2,le.position.set(-1.22,.42,.3),D.add(le)}else if(y.level===8){let I=new C(new Le(.28,16,12),n);I.scale.set(1,1.05,1.1),I.position.set(0,2.4,-.08),D.add(I);let L=new C(new Le(.2,12,8),new pe({color:2838428,roughness:.8}));L.scale.set(.3,.8,1.8),L.position.set(0,2.72,-.12),D.add(L);let j=new C(new Ae(.5,.5,.06,24),n);j.rotation.x=Math.PI/2,j.position.set(-.66,1.2,.34),D.add(j);let se=new C(new Le(.14,10,8),r);se.scale.z=.5,se.position.set(-.66,1.2,.39),D.add(se);let ee=new nt,le=new C(new Le(.15,12,10),t);le.scale.set(.85,1.3,.85),ee.add(le);let he=new C(new Le(.11,10,8),t);he.position.y=.2,ee.add(he);for(let ve of[-.05,.05]){let Ne=new C(new _t(.03,.08,5),t);Ne.position.set(ve,.31,0),ee.add(Ne);let We=new C(new Le(.03,6,6),_);We.position.set(ve,.21,.09),ee.add(We)}ee.position.set(.74,2.36,.2),D.add(ee)}else if(y.level===9){let I=new C(new Ae(.27,.22,.3,16),n);I.position.y=2.62,D.add(I);let L=new C(new Le(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);L.position.set(0,2.34,-.08),L.scale.set(1.05,1.1,1.1),D.add(L);for(let ee=-4;ee<=4;ee++){let le=ee*.24,he=new C(new Le(.1,8,6),ee%2===0?a:n);he.scale.set(.55,2.6,.18),he.position.set(Math.sin(le)*.62,1.95+Math.cos(le)*.36,-.34),he.rotation.z=-le,D.add(he);let ve=new C(new Le(.045,6,6),new pe({color:1912698,roughness:.3,metalness:.3}));ve.position.set(Math.sin(le)*.84,1.95+Math.cos(le)*.5,-.33),D.add(ve)}let j=te(.78,1.5,.22,2.5,.028,n),se=new C(new Le(.09,8,6),n);se.scale.y=1.4,se.position.set(.78,2.8,.22),D.add(se)}else if(y.level===10){let I=new C(new Qe(1.7,2.6,.22),e);I.position.set(0,1.4,-.62),D.add(I);let L=new C(new Qe(1.86,.18,.3),n);L.position.set(0,2.76,-.62),D.add(L);for(let he of[-1,1]){let ve=new C(new Ae(.09,.11,1.2,10),e);ve.position.set(he*.85,.7,-.1),D.add(ve);let Ne=new C(new Le(.12,10,8),n);Ne.position.set(he*.85,1.36,-.1),D.add(Ne);let We=new C(new Qe(.16,.1,.9),e);We.position.set(he*.85,1.25,-.2),D.add(We)}let j=new C(new _t(.22,.62,12),e);j.rotation.x=Math.PI,j.position.set(0,1.98,.17),D.add(j);for(let he=0;he<3;he++){let ve=new C(new Le(.07,8,6),e);ve.position.set((he-1)*.1,1.78-(he===1?.08:0),.2),D.add(ve)}let se=new C(new gt(.25,.035,6,18),n);se.rotation.x=Math.PI/2,se.position.y=2.48,D.add(se);let ee=new Ri;ee.moveTo(0,.55),ee.lineTo(-.16,.05),ee.lineTo(-.04,.05),ee.lineTo(-.14,-.55),ee.lineTo(.18,.02),ee.lineTo(.05,.02),ee.lineTo(.16,.55),ee.closePath();let le=new C(new Ai(ee,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),_);le.position.set(.8,2.55,.22),le.rotation.z=-.2,D.add(le)}d.add(D),this.scene.add(d),this.godStatueGroups.push({group:d,baseY:T,glowMat:_,level:y.level,fig:D})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new nt,this.zeusCrownGroup.position.set(at(197),1.35,ht(66));let e=new pe({color:16771189,emissive:new Oe(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new C(new gt(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new C(new _t(.22,.95,6),e);a.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(a)}this.scene.add(this.zeusCrownGroup);let n=new wi({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let o=0;o<=10;o++)r.push(new V((s-1)*4+(Math.random()-.5)*2.2,4.5-o*.25,ht(40+o*32)));let a=new Ss(new It().setFromPoints(r),n.clone());this.scene.add(a),this.lightningBolts.push(a)}}buildPegasus(){this.pegasusGroup=new nt;let e=new pe({color:16183782,roughness:.32,metalness:.02}),t=new pe({color:16769658,emissive:new Oe(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new pe({color:16512746,roughness:.45,metalness:0,side:Dt}),s=new C(new Lt(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new C(new Le(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let a=new C(new Ae(.24,.38,1.05,10),e);a.position.set(0,.62,-1.05),a.rotation.x=.52,this.pegasusGroup.add(a);let o=new C(new Le(.26,16,12),e);o.scale.set(.8,.8,1.5),o.position.set(0,1.02,-1.48),o.rotation.x=.32,this.pegasusGroup.add(o);let l=new C(new Le(.16,12,8),e);l.scale.set(.85,.75,1.2),l.position.set(0,.9,-1.82),this.pegasusGroup.add(l);for(let m of[-1,1]){let d=new C(new _t(.06,.24,6),e);d.position.set(m*.12,1.3,-1.36),d.rotation.x=-.2,this.pegasusGroup.add(d);let E=new C(new Le(.035,8,6),new pe({color:2760984,roughness:.2}));E.position.set(m*.19,1.08,-1.55),this.pegasusGroup.add(E)}for(let m=0;m<5;m++){let d=new C(new Le(.12,8,6),m%2?t:e);d.scale.set(.45,1.6,.9),d.position.set(0,.95-m*.1,-.72-m*.12),d.rotation.x=.7,this.pegasusGroup.add(d)}let c=new Ae(.1,.08,.85,8),u=new Ae(.09,.11,.16,8),p=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[m,d,E,T]of p){let _=new C(c,e);_.position.set(m,d,E),_.rotation.x=T;let S=new C(u,t);S.position.y=-.44,_.add(S),this.pegasusGroup.add(_)}this.pegasusTail=new nt,this.pegasusTail.position.set(0,.1,.92);let h=new C(new Le(.22,10,8),e);h.scale.set(.8,.7,3.2),h.rotation.x=Math.PI*.62,h.position.set(0,-.18,.62),this.pegasusTail.add(h),this.pegasusGroup.add(this.pegasusTail);let f=m=>{let d=new nt;d.position.set(m*.36,.36,-.25);for(let _=0;_<4;_++){let S=1.65-_*.14,b=new C(new Le(.5,10,6),n);b.scale.set(S,.07,.36),b.position.set(m*(S*.5),0,_*.28-.25),b.rotation.y=m*(-.12-_*.08),d.add(b)}let E=new C(new Qe(1.75,.13,.16),t);E.position.set(m*.85,.04,-.36),d.add(E);let T=new nt;T.position.set(m*1.62,0,-.2);for(let _=0;_<5;_++){let S=1.85-_*.22,b=new C(new Le(.5,10,6),_===0?t:n);b.scale.set(S,.055,.3),b.position.set(m*(S*.5),0,_*.24-.15),b.rotation.y=m*(-.2-_*.12),T.add(b)}return d.add(T),this.pegasusGroup.add(d),{inner:d,outer:T}},g=f(-1),y=f(1);this.pegasusWingLInner=g.inner,this.pegasusWingLOuter=g.outer,this.pegasusWingRInner=y.inner,this.pegasusWingROuter=y.outer,this.pegasusAuraLight=new Zn(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(at(260),3.4,ht(1350)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new pe({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new pe({color:16769126,emissive:new Oe(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Le(9.5*Ot,40,28),t=new Xn(9.5*Ot*1.15,16);t.rotateX(-Math.PI/2);let n=new yt({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new C(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let a=new C(t,n);a.position.y=.03,a.visible=!1,this.scene.add(a),this.ballShadowPool.push(a)}}placeBeam(e,t,n,s,r,a,o,l,c){let u=r-t,p=a-n,h=o-s,f=Math.max(.2,Math.hypot(u,p,h));e.visible=!0,e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.scale.set(l,f,c),e.quaternion.setFromUnitVectors(new V(0,1,0),new V(u/f,p/f,h/f))}buildGodPowerFX(){let e=(r,a)=>new yt({color:r,transparent:!0,opacity:a,blending:Nt,depthWrite:!1,side:Dt});this.attackBeamMat=e(6221567,.9),this.attackBeam=new C(new Ae(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new C(new Ae(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new C(new Le(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new nt;let t=new yt({color:14221298,transparent:!0,opacity:.95,blending:Nt,depthWrite:!1}),n=new C(new Ae(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new C(new _t(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new yt({color:14089215,transparent:!0,opacity:.95,blending:Nt,depthWrite:!1}),this.attackBolt=new C(new Ae(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new Zn(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new It;t.setAttribute("position",new tn(this.powerPos,3)),t.setAttribute("pcolor",new tn(this.powerCol,3)),t.setAttribute("psize",new tn(this.powerSize,1)),t.setAttribute("palpha",new tn(this.powerAlpha,1));let n=new Mn({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:Nt});this.powerPts=new cr(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(l,c)=>new yt({color:l,transparent:!0,opacity:c,blending:Nt,depthWrite:!1,side:Dt});this.powerJetMat=new yt({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Dt}),this.powerJet=new C(new Ae(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new yt({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:Nt}),this.powerJetCore=new C(new Ae(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let l=0;l<4;l++){let c=s(r[l],.55-l*.06);this.powerFlameMats.push(c)}for(let l=0;l<28;l++){let c=l%4,u=new C(new _t(1,1,9,1,!0),this.powerFlameMats[c]);u.visible=!1,u.renderOrder=21+c,this.scene.add(u),this.powerFlames.push(u)}for(let l=0;l<4;l++){let c=new yt({color:l%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Dt,blending:Nt}),u=new C(new qt(1,.22,24,1),c);u.visible=!1,u.renderOrder=22,this.scene.add(u),this.powerRibbons.push(u),this.powerRibbonMats.push(c)}this.powerShieldMat=s(16765286,.8),this.powerShield=new C(new gt(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let a=48;this.powerBoltPos=new Float32Array(a*3);let o=new It;o.setAttribute("position",new tn(this.powerBoltPos,3)),this.powerBoltGlowMat=new wi({color:5032191,transparent:!0,opacity:.55,blending:Nt,depthWrite:!1}),this.powerBoltGlow=new Ts(o,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new wi({color:15924991,transparent:!0,opacity:1,blending:Nt,depthWrite:!1}),this.powerBoltLine=new Ts(o,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new C(new Ae(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,a,o){let l=r-t,c=a-n,u=o-s;e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.quaternion.setFromUnitVectors(new V(0,1,0),new V(l,c,u).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=at(t.originX),a=ht(t.originY),o=n===10?5:4.4,l=at(t.targetX),c=ht(t.targetY),u=1,p=t.phase==="charge",h=t.progress;!p&&(n===2||n===4||n===6)&&(l=at(t.projX),n===6&&(c=ht(t.projY)));let f=p?.12:Math.min(1,.25+h*3),g=r+(l-r)*f,y=o+(u-o)*f,m=a+(c-a)*f,d=p?.8:Math.max(.2,1-Math.max(0,h-.6)*2),E=g-r,T=m-a,_=Math.max(.001,Math.hypot(E,T)),S=-T/_,b=E/_,x=i.POWER_N,v=0,A=(D,q,z,O,J,K,G,P)=>{v>=x||(this.powerPos[v*3]=D,this.powerPos[v*3+1]=q,this.powerPos[v*3+2]=z,this.powerCol[v*3]=O,this.powerCol[v*3+1]=J,this.powerCol[v*3+2]=K,this.powerSize[v]=G,this.powerAlpha[v]=P,v++)},M=(D,q)=>{let z=Math.sin(D*12.9898+q*78.233)*43758.5453;return z-Math.floor(z)},F=n===1||n===3||n===5||n===7;if(F){let q=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let O=0;O<7;O++){let J=O/7,K=Math.min(1,(O+1.6)/7);for(let G=0;G<4;G++){let P=this.powerFlames[O*4+G],oe=.8+.2*Math.sin(s*23+O*1.7+G)+.08*Math.sin(s*41+O*3.1),Z=Math.sin(s*13+O*2.2+G)*.18*(J+.3),ae=r+(g-r)*J,Q=o+(y-o)*J+Math.sin(s*9+O)*.12,Te=a+(m-a)*J,ge=r+(g-r)*K,Se=o+(y-o)*K,ke=a+(m-a)*K;this.orientAlong(P,ae+S*Z,Q,Te+b*Z,ge+S*Z,Se,ke+b*Z);let W=Math.max(.3,Math.hypot(ge-ae,Se-Q,ke-Te)),H=(.55+K*1.25)*(1-G*.22)*oe;P.scale.set(H,W,H),P.visible=f>.05}}for(let O=0;O<4;O++){this.powerFlameMats[O].opacity=(.5-O*.05)*d;let J=new Oe(this.powerFlameMats[O].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let z=p?30:150;for(let O=0;O<z;O++){let J=.55+M(O,1)*.6,K=(s*J+M(O,2))%1,G=.25+K*1.3,P=(M(O,3)-.5)*2*G,oe=(M(O,4)-.5)*2*G,Z=K*K*(1.2+M(O,5)*2.2),ae=r+(g-r)*K+S*P*.7+oe*.3,Q=a+(m-a)*K+b*P*.7,Te=o+(y-o)*K+Z+(M(O,6)-.5)*.6,ge=1-K,Se=n===7&&M(O,7)>.6;A(ae,Te,Q,1,Se?.95:.45+ge*.5,Se?.6:.08+ge*.25,(Se?.35:.55)+M(O,8)*.5,(.9-K*.6)*d)}if(!p&&h>.2)for(let O=0;O<40;O++){let J=M(O,9)*Math.PI*2,K=(s*2.2+M(O,10))%1*2.6;A(l+Math.cos(J)*K,u+K*.6+M(O,11)*1.2,c+Math.sin(J)*K,1,.55+M(O,12)*.4,.15,.7+M(O,13)*.6,.8*d)}}else if(n===2){f>.05&&(this.placeBeam(this.powerJet,r,o,a,g,y,m,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,o+.05,a,g,y+.05,m,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*d,this.powerJetCoreMat.opacity=.8*d);let D=p?30:170;for(let q=0;q<D;q++){let z=.8+M(q,1)*.7,O=(s*z+M(q,2))%1,J=M(q,3)>.45,K=.3+O*1.1,G=(M(q,4)-.5)*2*K,P=Math.sin(O*Math.PI)*(.4+M(q,5)*1),oe=r+(g-r)*O+S*G,Z=a+(m-a)*O+b*G,ae=o+(y-o)*O+P+(M(q,6)-.5)*.5;J?A(oe,ae,Z,.92,.98,1,.5+M(q,7)*.6,(.85-O*.3)*d):A(oe,ae,Z,.25,.65+M(q,8)*.25,1,.6+M(q,7)*.7,(.8-O*.3)*d)}if(!p)for(let q=0;q<50;q++){let z=M(q,9)*Math.PI*2,O=(s*1.8+M(q,10))%1,J=O*3,K=u+Math.sin(O*Math.PI)*(1.5+M(q,11)*1.5);A(l+Math.cos(z)*J,K,c+Math.sin(z)*J*.8,.85,.95,1,.55+M(q,12)*.6,(1-O)*d)}}else if(n===4){let D=Math.max(.3,Math.hypot(g-r,m-a));for(let q=0;q<this.powerRibbons.length;q++){let z=this.powerRibbons[q];this.orientAlong(z,r,o-.6+q*.4,a,g,y+.2+q*.25,m),z.rotateY(Math.PI/2+q*.8+s*(3+q)),z.scale.set(D,1+q*.3,1);let O=z.geometry.getAttribute("position");for(let J=0;J<O.count;J++){let K=O.getX(J);O.setZ(J,Math.sin(K*9+s*14+q*1.6)*.45)}O.needsUpdate=!0,z.visible=f>.05,this.powerRibbonMats[q].opacity=.5*d}for(let q=0;q<(p?20:90);q++){let z=(s*1.3+M(q,2))%1,O=z*14+q,J=.4+z*1;A(r+(g-r)*z+Math.cos(O)*J*S,o+(y-o)*z+Math.sin(O)*J,a+(m-a)*z+Math.cos(O)*J*b,.9,1,.96,.35+M(q,3)*.3,.6*d)}}else if(n===6){if(!p){this.attackArrow.visible=!0,this.attackArrow.position.set(l,1.7,c),this.attackArrow.scale.setScalar(1.6);let D=l-r,q=c-a;this.attackArrow.rotation.y=Math.atan2(-q,D)+Math.PI,this.placeBeam(this.powerArrowTrail,r,o,a,l,1.7,c,1,1),this.powerArrowTrailMat.opacity=.45*d}for(let D=0;D<(p?16:70);D++){let q=p?M(D,1)*.15:M(D,1),z=.4+.6*Math.abs(Math.sin(s*9+D));A(r+(l-r)*q+(M(D,2)-.5)*.6,o+(1.7-o)*q+(M(D,3)-.5)*.6,a+(c-a)*q+(M(D,4)-.5)*.6,.85,1,.95,.25+M(D,5)*.35,z*.8*d)}}else if(n===8){let D=at(197),q=ht(525);this.powerShield.visible=!0,this.powerShield.position.set(D,.6,q+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let z=p?.5+h*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(z*1.25,z,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*d;for(let O=0;O<80;O++){let J=Math.PI*.025+M(O,1)*Math.PI*.95,K=2.4*z+(M(O,2)-.5)*.5;A(D+Math.cos(J)*K*1.25,.6+Math.sin(J)*K,q+.4+(M(O,3)-.5)*.4,1,.85,.4,.3+M(O,4)*.4,(.5+.5*Math.sin(s*8+O))*d)}}else if(n===9){let D=p?r:l,q=p?a:c,z=p?o:1.8;for(let O=0;O<200;O++){let J=M(O,1),K=J*Math.PI*7+s*(5+M(O,2)*3)+O*.3,G=(.3+J*3)*(p?.5:1),P=M(O,3)>.6,oe=D+Math.cos(K)*G,Z=q+Math.sin(K)*G,ae=z+(J-.3)*3.2+Math.sin(s*6+O)*.15;P?A(oe,ae,Z,1,.82,.35,.35+M(O,4)*.4,.85*d):A(oe,ae,Z,.72,.35,1,.5+M(O,4)*.6,.8*d)}}else if(n===10){let q=Math.sin(s*47)>-.6?1:.35,z=r,O=o+2,J=a,K=p?r+(l-r)*.2:l,G=p?a+(c-a)*.2:c,P=p?o:u,oe=0,Z=[];for(let ae=0;ae<14;ae++){let Q=(ae+1)/14,Te=ae===13?0:1.1,ge=Math.floor(s*24),Se=r+(K-r)*Q+(M(ae,ge)-.5)*2*Te,ke=a+(G-a)*Q+(M(ae+50,ge)-.5)*2*Te,W=Y(o,P,Q)+(ae===13?0:(M(ae+90,ge)-.5)*.8);this.powerBoltPos[oe++]=z,this.powerBoltPos[oe++]=O,this.powerBoltPos[oe++]=J,this.powerBoltPos[oe++]=Se,this.powerBoltPos[oe++]=W,this.powerBoltPos[oe++]=ke,ae>2&&ae<12&&ae%3===0&&Z.push(Se,W,ke,ae),z=Se,O=W,J=ke}for(let ae=0;ae<Z.length&&oe<this.powerBoltPos.length-12;ae+=4){let Q=Z[ae],Te=Z[ae+1],ge=Z[ae+2],Se=Z[ae+3];for(let ke=0;ke<3;ke++){let W=Q+(M(Se+ke,ae)-.3)*2.2,H=Te-.8-M(ke,Se)*.6,te=ge+(M(Se+ke+7,ae)-.5)*2.2;this.powerBoltPos[oe++]=Q,this.powerBoltPos[oe++]=Te,this.powerBoltPos[oe++]=ge,this.powerBoltPos[oe++]=W,this.powerBoltPos[oe++]=H,this.powerBoltPos[oe++]=te,Q=W,Te=H,ge=te}}for(;oe<this.powerBoltPos.length;)this.powerBoltPos[oe]=z,oe++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=q*d,this.powerBoltGlowMat.opacity=.55*q*d;for(let ae=0;ae<60;ae++){let Q=M(ae,1);A(r+(K-r)*Q+(M(ae,2)-.5)*2.4,Y(o,P,Q)+(M(ae,3)-.5)*2,a+(G-a)*Q+(M(ae,4)-.5)*2.4,.75,.92,1,.3+M(ae,5)*.4,q*d*M(ae,6))}}for(let D=v;D<x;D++)this.powerAlpha[D]=0;let B=this.powerPts.geometry;B.getAttribute("position").needsUpdate=!0,B.getAttribute("pcolor").needsUpdate=!0,B.getAttribute("psize").needsUpdate=!0,B.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let U=this.powerPts.material;U.uniforms.uScale.value=700,this.attackLight.position.set(p?r:l,p?o:3,p?a:c),this.attackLight.intensity=(p?40:80)*d,this.attackLight.color.setHex(F?16742954:n===2?4245759:n===9?12611839:14678271);function Y(D,q,z){return D+(q-D)*z}}buildSisyphus(){let e=new pe({color:14471096,roughness:.5,metalness:.02}),t=new pe({color:11116687,roughness:.78,metalness:.02}),n=new pe({color:10129535,roughness:.85}),s=new pe({color:11569733,roughness:.38,metalness:.85}),r=new nt,a=776*.5;r.position.set(at(a),0,ht(2470));let o=new nt;r.add(o);let l=new C(new Ae(.42,.5,.5,10),t);l.position.y=1.25,o.add(l);let c=new C(new Ae(.62,.42,1.15,12),e);c.position.y=2,o.add(c);let u=new C(new Ae(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);u.position.y=2.05,u.rotation.y=.6,o.add(u);let p=new C(new Ae(.5,.66,.8,12,1,!0),t);p.position.y=.95,o.add(p);let h=new C(new gt(.47,.07,6,16),s);h.rotation.x=Math.PI/2,h.position.y=1.45,o.add(h);let f=new C(new Le(.36,14,12),e);f.position.y=2.85,o.add(f);let g=new C(new Le(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);g.position.y=2.9,o.add(g);let y=new C(new _t(.22,.42,8),n);y.position.set(0,2.58,-.22),y.rotation.x=Math.PI,o.add(y);let m=x=>{let v=new nt;v.position.set(x*.66,2.45,0);let A=new C(new Lt(.19,.62,4,8),e);A.position.y=-.42,v.add(A);let M=new C(new Lt(.16,.6,4,8),e);M.position.set(0,-.78,-.38),M.rotation.x=-.9,v.add(M);let F=new C(new Le(.17,8,8),e);return F.position.set(0,-.95,-.72),v.add(F),o.add(v),v};this.sisyphusArmL=m(-1),this.sisyphusArmR=m(1);let d=x=>{let v=new nt;v.position.set(x*.24,1.1,0);let A=new C(new Lt(.2,.8,4,8),e);A.position.y=-.55,v.add(A);let M=new C(new Qe(.3,.14,.5),n);return M.position.set(0,-1.02,-.1),v.add(M),r.add(v),v};this.sisyphusLegL=d(-1),this.sisyphusLegR=d(1);let E=new pe({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),T=new vr(.95,2),_=T.getAttribute("position");for(let x=0;x<_.count;x++){let v=_.getX(x),A=_.getY(x),M=_.getZ(x),F=1+.09*Math.sin(v*7.1+A*3.3)*Math.cos(M*5.7-A*2.1)+.05*Math.sin(M*11+v*4);_.setXYZ(x,v*F,A*F*.92,M*F)}T.computeVertexNormals();let S=new C(T,E);S.position.set(0,1.05,-1.75),r.add(S);let b=new C(new Ae(.8,.95,.18,14),new pe({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=o}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,a=776*.5,o=n*.9,l=.12+n*.25;if(s>0){let p=1-s;o=-Math.sin(p*Math.PI)*2.4,l=.45-p*.15}else r>0&&(o=0,l=.1);this.sisyphusGroup.position.set(at(312),0,ht(2380)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-l,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let c=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=c,this.sisyphusLegR.rotation.x=-c;let u=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(u-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(u-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=gi[Xs],t=new pe({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new pe({color:11565637,roughness:.38,metalness:.85}),s=new pe({color:7168600,roughness:.42,metalness:.9}),r=new pe({color:13616301,roughness:.8}),a=new nt;a.position.set(at(e.x),0,ht(e.y));let o=new C(new Yn(1,1),t);o.scale.set(.75,1.7,.6),o.position.set(0,1.6,-.55),a.add(o);let l=new nt;l.position.set(0,0,.25);let c=new C(new Ae(.3,.24,.95,10),n);c.position.y=1.75,l.add(c);let u=new C(new Ae(.27,.34,.45,10),r);u.position.y=1.15,l.add(u);let p=new C(new Le(.24,12,10),n);p.position.y=2.45,l.add(p);let h=new C(new Le(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new pe({color:2825234,roughness:.8}));h.position.y=2.48,l.add(h);for(let A of[-1,1]){let M=new C(new Lt(.09,.7,3,6),n);M.position.set(A*.62,2.12,-.1),M.rotation.z=A*1.25,l.add(M);let F=new C(new Lt(.11,.8,3,6),n);F.position.set(A*.14,.55,0),l.add(F)}for(let A=0;A<3;A++){let M=new C(new gt(.33,.045,6,14),s);M.rotation.x=Math.PI/2,M.rotation.y=.25*A,M.position.y=1.5+A*.26,l.add(M)}for(let A of[-1,1]){let M=new C(new Ae(.035,.035,.7,6),s);M.position.set(A*.75,2.35,-.35),M.rotation.x=1.1,M.rotation.z=A*.5,l.add(M)}a.add(l),this.scene.add(a),this.prometheusGroup=a;let f=new pe({color:4861462,roughness:.75,metalness:0}),g=new pe({color:9068076,roughness:.7}),y=new pe({color:14206884,roughness:.7}),m=new pe({color:15909424,roughness:.4}),d=new nt,E=new C(new Le(.28,10,8),f);E.scale.set(.8,.7,1.5),d.add(E);let T=new C(new Le(.17,12,10),y);T.position.set(0,.12,.42),d.add(T);let _=new C(new Le(.2,10,8),g);_.scale.set(.8,.7,1),_.position.set(0,-.08,.18),d.add(_);for(let A of[-1,1]){let M=new C(new Le(.035,6,6),new pe({color:15909424,roughness:.3}));M.position.set(A*.1,.16,.52),d.add(M)}let S=new C(new Le(.2,8,6),y);S.scale.set(.9,.15,1.4),S.position.set(0,0,-.62),d.add(S);let b=new C(new _t(.07,.24,6),m);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,d.add(b);let x=new C(new Qe(.3,.04,.4),g);x.position.set(0,.02,-.55),d.add(x);let v=A=>{let M=new nt;M.position.set(A*.18,.08,0);let F=new C(new Le(.36,10,6),f);F.scale.set(1.05,.1,.62),F.position.x=A*.38,M.add(F);for(let B=0;B<5;B++){let U=new C(new Le(.2,8,5),B%2?g:f);U.scale.set(1.9-B*.12,.07,.28),U.position.set(A*(.95+B*.02),-.01,.16-B*.09),U.rotation.y=A*(.1+B*.12),M.add(U)}return d.add(M),M};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(d),this.eagleGroup=d}updatePrometheus(e,t){let n=gi[Xs],s=e.prometheusFlash||0,r=e.prometheusPeck||0,a=e.time,o=(Math.sin(a*1.3)+1)*.5,l=a*1.6,c=2.6-o*1.55-r*.4,u=at(n.x),p=ht(n.y),h=u+Math.cos(l)*c,f=p+Math.sin(l)*c*.8,g=3.4-o*1.3+Math.sin(a*5)*.12+s*.8;this.eagleGroup.position.set(h,g,f),this.eagleGroup.rotation.y=-l+Math.PI;let y=Math.sin(a*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-y,this.eagleWingR.rotation.z=y,this.eagleGroup.rotation.x=o>.7?Math.sin(a*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(a*40)*.05*s:0}buildLabyrinthSink(){let e=new nt;e.position.set(at(Kt.x),0,ht(Kt.y));let t=Kt.r*Ot,n=new C(new Xn(t,28),new yt({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new yt({color:14725184,transparent:!0,opacity:.95,blending:Nt,depthWrite:!1});let s=new C(new gt(t+.06,.07,8,32),new pe({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let a=0;a<=60;a++){let o=a/60,l=o*Math.PI*5,c=t*(1-o*.9);r.push(new V(Math.cos(l)*c,.04,Math.sin(l)*c))}this.labyrinthSpiral=new C(new _n(new qn(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new Cs(.16,0);for(let t=0;t<56;t++){let n=new yt({color:16771200,transparent:!0,opacity:0}),s=new C(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}spawnBurst(e,t,n,s=8,r=3.5){for(let a=0;a<s;a++){let o=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,o.mesh.position.set(at(e),.7+Math.random()*.6,ht(t));let l=Math.random()*Math.PI*2,c=2.2+Math.random()*5.2;o.vx=Math.cos(l)*c,o.vy=r+Math.random()*4.5,o.vz=Math.sin(l)*c,o.maxLife=.35+Math.random()*.32,o.life=o.maxLife;let u=o.mesh.material;u.color.setHex(n),u.opacity=1,o.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=Ze[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=ht(e.camY);this.camera.position.set(e.shakeX*.14,28.2,r+22+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let h=0;h<this.realmGateMats.length;h++){let f=h===e.activeRealm-1;this.realmGateMats[h].emissiveIntensity=f?2.6+Math.sin(e.time*8)*.6:1}for(let h=0;h<e.flippers.length&&h<this.flipperGroups.length;h++)this.flipperGroups[h].rotation.y=-e.flippers[h].angle;for(let h=0;h<this.bumperMeshes.length;h++){let f=this.bumperMeshes[h],g=e.bumperFlash[h]||0,y=1+g*.16;f.group.scale.set(y,1+g*.12,y),f.ringMat.emissiveIntensity=1.25+g*3.8,f.capMat.emissiveIntensity=.8+g*3.2}for(let h=0;h<this.targetMeshes.length;h++){let f=this.targetMeshes[h],g=e.targetDown[h],y=e.targetFlash[h]||0,m=g?-.32:f.baseY;f.group.position.y+=(m-f.group.position.y)*Math.min(1,t*16),f.mat.emissiveIntensity=(f.kind==="pegasus"||f.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+y*3.5}for(let h=0;h<this.slingMats.length;h++)this.slingMats[h].emissiveIntensity=1+(e.slingFlash[h]||0)*4;for(let h of this.boostMeshes)h.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let h=0;h<this.rampMats.length;h++){let f=e.rampFlash[h]||0;this.rampMats[h].emissiveIntensity=1.35+Math.sin(e.time*5.5+h)*.35+f*3.5}for(let h of this.zeusGateMats)h.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let h=0;h<this.godStatueGroups.length;h++){let f=this.godStatueGroups[h],g=e.godFlash[h]||0,y=e.activeRealm===f.level,m=e.godAttack,d=!!m&&m.level===f.level&&m.phase!=="idle",E=d&&m.phase==="charge",T=.5+.5*Math.sin(e.time*22);if(f.group.position.y=f.baseY+Math.sin(e.time*2.4+h)*.14+g*.25+(d?.55+(E?T*.35:.2):0),f.fig){let _=d?.32:0;f.fig.rotation.x+=(_-f.fig.rotation.x)*Math.min(1,t*8),f.fig.scale.setScalar(d?1.12+(E?T*.08:0):1)}f.glowMat.emissiveIntensity=(y?2.1:1.1)+g*3.2+(d?4.5+T*4:0),f.glowMat.emissive.setHex(E?16765514:Ze[f.level-1].primary)}for(let h=0;h<this.checkpointMeshes.length;h++){let f=this.checkpointMeshes[h],g=e.checkpointArmed[h],y=e.checkpointFlash[h]||0;f.bar.visible=g||y>.02,f.mat.opacity=g?.58+Math.sin(e.time*5+h)*.16:y*.9,f.mat.emissiveIntensity=(g?1.5:.4)+y*4}this.plungerRod.position.z=ht(2462+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let l=e.lightningFlash;this.summitLight.intensity=30+l*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,l));for(let h=0;h<this.lightningBolts.length;h++){let f=this.lightningBolts[h].material;f.opacity=l>.05?Math.min(1,l*(.7+.3*Math.sin(e.time*50+h*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(at(c.x),c.z,ht(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let u=Math.sin(c.wingPhase)*(c.active?.72:.46),p=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-u,this.pegasusWingLOuter.rotation.z=-p,this.pegasusWingRInner.rotation.z=u,this.pegasusWingROuter.rotation.z=p,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);for(let h=0;h<this.ballPool.length;h++){let f=this.ballPool[h],g=this.ballShadowPool[h];if(h<e.balls.length){let y=e.balls[h],m=y.z!==void 0&&y.z>.5?y.z:y.pegasusCarry?1.85:9.5*Ot;f.visible=!0,f.material=y.gold||y.pegasusCarry?this.goldBallMat:this.chromeBallMat,f.position.set(at(y.x),m,ht(y.y)),g.visible=!0,g.position.set(at(y.x)+m*.18,.03,ht(y.y)+m*.22)}else f.visible=!1,g.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t);for(let h of this.sparks){if(h.life<=0)continue;if(h.life-=t,h.life<=0){h.mesh.visible=!1;continue}h.vy-=12*t,h.mesh.position.x+=h.vx*t,h.mesh.position.y=Math.max(.1,h.mesh.position.y+h.vy*t),h.mesh.position.z+=h.vz*t,h.mesh.rotation.x+=8*t,h.mesh.rotation.y+=6*t;let f=h.life/h.maxLife;h.mesh.material.opacity=f,h.mesh.scale.setScalar(.5+f*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var jn=Yr(Vr()),zs=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],Fi=zs[0].length,ks=zs.length;function vd({onExit:i}){let e=Zt(null),t=Zt({x:0,y:0,active:!1}),n=Zt({x:0,y:0,active:!1,ox:0,oy:0}),s=Zt({x:0,y:0}),r=Zt(!1),a=Zt(i);a.current=i;let[o,l]=es("unknown"),[c,u]=es(25);Oi(()=>{let m=T=>{if(T.beta==null&&T.gamma==null)return;let _=T.gamma??0,S=T.beta??0;t.current.x=Math.max(-1,Math.min(1,_/22)),t.current.y=Math.max(-1,Math.min(1,(S-45)/22)),t.current.active=!0,l(b=>b==="on"?b:"on")},d=window.DeviceOrientationEvent;return!!d&&typeof d.requestPermission=="function"?l("needs"):d&&window.addEventListener("deviceorientation",m),window.__labOrient=m,()=>window.removeEventListener("deviceorientation",m)},[]);let p=()=>{let m=window.DeviceOrientationEvent;m&&typeof m.requestPermission=="function"?m.requestPermission().then(d=>{if(d==="granted"){let E=window.__labOrient;window.addEventListener("deviceorientation",E),l("on")}else l("denied")}).catch(()=>l("denied")):l("on")};Oi(()=>{let m={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},d=new Set,E=()=>{let S=0,b=0;d.forEach(x=>{let v=m[x];v&&(S+=v[0],b+=v[1])}),s.current={x:Math.max(-1,Math.min(1,S)),y:Math.max(-1,Math.min(1,b))}},T=S=>{m[S.code]&&(d.add(S.code),E(),S.preventDefault())},_=S=>{m[S.code]&&(d.delete(S.code),E())};return window.addEventListener("keydown",T),window.addEventListener("keyup",_),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",_)}},[]),Oi(()=>{let m=e.current;if(!m)return;let d=m.getContext("2d");if(!d)return;let E={c:1,r:1},T={c:Fi-2,r:ks-2};for(let z=0;z<ks;z++)for(let O=0;O<Fi;O++)zs[z][O]==="S"&&(E={c:O,r:z}),zs[z][O]==="E"&&(T={c:O,r:z});let _={x:E.c+.5,y:E.r+.5,vx:0,vy:0},S=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],x=0,v={x:b[0].x,y:b[0].y,stun:0},A=0,M=performance.now(),F=M,B=25,U=(z,O)=>z<0||O<0||z>=Fi||O>=ks||zs[O][z]==="#",Y=()=>{let z=Math.floor(_.x-S),O=Math.floor(_.x+S),J=Math.floor(_.y-S),K=Math.floor(_.y+S);for(let G=J;G<=K;G++)for(let P=z;P<=O;P++){if(!U(P,G))continue;let oe=Math.max(P,Math.min(_.x,P+1)),Z=Math.max(G,Math.min(_.y,G+1)),ae=_.x-oe,Q=_.y-Z,Te=Math.hypot(ae,Q);if(Te<S)if(Te>1e-6){let ge=ae/Te,Se=Q/Te;_.x=oe+ge*S,_.y=Z+Se*S;let ke=_.vx*ge+_.vy*Se;ke<0&&(_.vx-=1.4*ke*ge,_.vy-=1.4*ke*Se)}else{let ge=_.x-P,Se=P+1-_.x,ke=_.y-G,W=G+1-_.y,H=Math.min(ge,Se,ke,W);H===ge?(_.x=P-S,_.vx=-Math.abs(_.vx)*.4):H===Se?(_.x=P+1+S,_.vx=Math.abs(_.vx)*.4):H===ke?(_.y=G-S,_.vy=-Math.abs(_.vy)*.4):(_.y=G+1+S,_.vy=Math.abs(_.vy)*.4)}}},D=z=>{r.current||(r.current=!0,a.current(z))},q=z=>{let O=Math.min(.033,Math.max(.001,(z-M)/1e3));M=z;let J=(z-F)/1e3,K=Math.max(0,25-J);Math.ceil(K)!==B&&(B=Math.ceil(K),u(B)),K<=0&&D(!0);let G=0,P=0;t.current.active&&(G+=t.current.x,P+=t.current.y),n.current.active&&(G+=n.current.x,P+=n.current.y),G+=s.current.x,P+=s.current.y,G=Math.max(-1.4,Math.min(1.4,G)),P=Math.max(-1.4,Math.min(1.4,P));let oe=9.5;_.vx+=G*oe*O,_.vy+=P*oe*O;let Z=Math.exp(-2.2*O);_.vx*=Z,_.vy*=Z;let ae=Math.hypot(_.vx,_.vy);ae>5.5&&(_.vx*=5.5/ae,_.vy*=5.5/ae);let Q=3;for(let le=0;le<Q;le++)_.x+=_.vx*O/Q,_.y+=_.vy*O/Q,Y();v.stun>0&&(v.stun-=O);let Te=b[(x+1)%b.length],ge=Te.x-v.x,Se=Te.y-v.y,ke=Math.hypot(ge,Se);ke<.08?x=(x+1)%b.length:(v.x+=ge/ke*1.15*O,v.y+=Se/ke*1.15*O);let W=Math.hypot(_.x-v.x,_.y-v.y);if(W<.62&&v.stun<=0){let le=W>1e-4?(_.x-v.x)/W:0,he=W>1e-4?(_.y-v.y)/W:-1;_.vx=le*4.2,_.vy=he*4.2,v.stun=.8}Math.hypot(_.x-(T.c+.5),_.y-(T.r+.5))<.42&&D(!0);let H=Math.min(window.devicePixelRatio||1,2),te=m.clientWidth,I=m.clientHeight;(m.width!==Math.floor(te*H)||m.height!==Math.floor(I*H))&&(m.width=Math.floor(te*H),m.height=Math.floor(I*H)),d.setTransform(H,0,0,H,0,0),d.fillStyle="#050407",d.fillRect(0,0,te,I);let L=Math.min((te-24)/Fi,(I-150)/ks),j=(te-L*Fi)/2,se=92+Math.max(0,(I-150-L*ks)/2),ee=J;for(let le=0;le<ks;le++)for(let he=0;he<Fi;he++){let ve=j+he*L,Ne=se+le*L;if(zs[le][he]==="#"){let We=d.createLinearGradient(ve,Ne,ve,Ne+L);We.addColorStop(0,"#4a4036"),We.addColorStop(1,"#241d17"),d.fillStyle=We,d.fillRect(ve,Ne,L+.5,L+.5),d.strokeStyle="rgba(0,0,0,0.55)",d.lineWidth=1,d.strokeRect(ve+.5,Ne+.5,L-1,L-1),d.fillStyle="rgba(255,220,160,0.06)",d.fillRect(ve+2,Ne+2,L-4,L*.18)}else d.fillStyle=(le+he)%2===0?"#1a1512":"#171310",d.fillRect(ve,Ne,L+.5,L+.5)}for(let[le,he]of[[0,2],[Fi-1,4],[0,8],[Fi-1,10],[5,0]]){let ve=j+(le+.5)*L,Ne=se+(he+.5)*L,We=.75+.25*Math.sin(ee*13+le*2+he),X=d.createRadialGradient(ve,Ne,1,ve,Ne,L*2.2*We);X.addColorStop(0,"rgba(255,170,60,0.55)"),X.addColorStop(1,"rgba(255,120,20,0)"),d.fillStyle=X,d.beginPath(),d.arc(ve,Ne,L*2.2*We,0,Math.PI*2),d.fill(),d.fillStyle=`rgba(255,${Math.floor(190+40*We)},90,0.95)`,d.beginPath(),d.ellipse(ve,Ne-2,L*.12,L*.22*We,0,0,Math.PI*2),d.fill()}{let le=j+(T.c+.5)*L,he=se+(T.r+.5)*L,ve=.8+.2*Math.sin(ee*5),Ne=d.createRadialGradient(le,he,1,le,he,L*1.1);Ne.addColorStop(0,`rgba(255,236,150,${.95*ve})`),Ne.addColorStop(.6,"rgba(255,190,60,0.55)"),Ne.addColorStop(1,"rgba(255,170,40,0)"),d.fillStyle=Ne,d.beginPath(),d.arc(le,he,L*1.1,0,Math.PI*2),d.fill(),d.strokeStyle="#ffe27a",d.lineWidth=3,d.beginPath(),d.arc(le,he,L*.38,0,Math.PI*2),d.stroke(),d.save(),d.translate(le,he),d.rotate(ee*1.8),d.strokeStyle="rgba(255,245,200,0.8)",d.lineWidth=2,d.beginPath(),d.arc(0,0,L*.26,0,Math.PI*1.3),d.stroke(),d.restore()}{let le=j+v.x*L,he=se+v.y*L,ve=d.createRadialGradient(le,he,1,le,he,L*.7);ve.addColorStop(0,"rgba(10,0,0,0.95)"),ve.addColorStop(.7,"rgba(60,10,10,0.55)"),ve.addColorStop(1,"rgba(80,0,0,0)"),d.fillStyle=ve,d.beginPath(),d.arc(le,he,L*.7,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(210,180,140,0.75)",d.lineWidth=2.5,d.beginPath(),d.arc(le-L*.2,he-L*.18,L*.16,Math.PI*.9,Math.PI*1.9),d.stroke(),d.beginPath(),d.arc(le+L*.2,he-L*.18,L*.16,Math.PI*1.1,Math.PI*2.1),d.stroke(),d.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",d.beginPath(),d.arc(le-L*.1,he-L*.05,L*.045,0,Math.PI*2),d.fill(),d.beginPath(),d.arc(le+L*.1,he-L*.05,L*.045,0,Math.PI*2),d.fill()}{let le=j+_.x*L,he=se+_.y*L,ve=S*L;d.fillStyle="rgba(0,0,0,0.45)",d.beginPath(),d.ellipse(le+2,he+3,ve,ve*.8,0,0,Math.PI*2),d.fill();let Ne=d.createRadialGradient(le-ve*.35,he-ve*.4,ve*.1,le,he,ve);Ne.addColorStop(0,"#ffffff"),Ne.addColorStop(.35,"#f1d59a"),Ne.addColorStop(.75,"#b8862f"),Ne.addColorStop(1,"#5a3d12"),d.fillStyle=Ne,d.beginPath(),d.arc(le,he,ve,0,Math.PI*2),d.fill()}n.current.active&&(d.strokeStyle="rgba(255,220,140,0.5)",d.lineWidth=2,d.beginPath(),d.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),d.stroke()),A=requestAnimationFrame(q)};return A=requestAnimationFrame(q),()=>cancelAnimationFrame(A)},[]);let h=m=>{m.preventDefault(),m.stopPropagation();try{m.currentTarget.setPointerCapture(m.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:m.clientX,oy:m.clientY}},f=m=>{if(!n.current.active)return;m.stopPropagation();let d=(m.clientX-n.current.ox)/60,E=(m.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,d)),n.current.y=Math.max(-1,Math.min(1,E))},g=m=>{m.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},y={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,jn.jsxs)("div",{onPointerDown:h,onPointerMove:f,onPointerUp:g,onPointerCancel:g,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,jn.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,jn.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,jn.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,jn.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",c,"s"]})]}),(0,jn.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[o!=="on"&&(0,jn.jsx)("button",{style:y,onPointerDown:m=>{m.stopPropagation(),p()},children:o==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,jn.jsx)("button",{style:{...y,opacity:.8},onPointerDown:m=>{m.stopPropagation(),r.current||(r.current=!0,a.current(!0))},children:"Escape"})]})]})}var vt=Yr(Vr()),Wx=yi.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function Xx(i,e){let t=yi[i],n=Wx[i],s=Math.max(0,Math.min(n.total,e));for(let a=1;a<n.cum.length;a++)if(s<=n.cum[a]||a===n.cum.length-1){let o=Math.max(1e-4,n.cum[a]-n.cum[a-1]),l=Math.max(0,Math.min(1,(s-n.cum[a-1])/o)),c=t.points3d[a-1],u=t.points3d[a];return{x:c.x+(u.x-c.x)*l,y:c.y+(u.y-c.y)*l,z:c.z+(u.z-c.z)*l,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var Wc=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.065,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(.13,a),l.gain.exponentialRampToValueAtTime(.001,a+.24),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,r),o.gain.setValueAtTime(.14,r),o.gain.exponentialRampToValueAtTime(.001,r+.36),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=(Math.random()*2-1)*Math.exp(-o/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.06,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(.14,a),l.gain.exponentialRampToValueAtTime(.001,a+.25),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let a=Ze[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?a*2:a*.75,n),s.frequency.exponentialRampToValueAtTime(t?a*.55:a*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let a=t+r*.12,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(s,a),l.gain.setValueAtTime(.14,a),l.gain.exponentialRampToValueAtTime(.001,a+.3),o.connect(l),l.connect(this.ctx.destination),o.start(a),o.stop(a+.32)})}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},bd="wrath_pinball_best_v1";function Xc(){try{let i=window.localStorage.getItem(bd),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function ul(i){try{window.localStorage.setItem(bd,String(Math.floor(i)))}catch{}}function Ed(){return{mode:"attract",time:0,score:0,best:Xc(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:ei.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:gi.map(()=>0),targetDown:xi.map(()=>!1),targetFlash:xi.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:yi.map(()=>0),godFlash:Ze.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2200,projX:197,projY:2200,hitApplied:!1},pegasus:{active:!1,x:240,y:1960,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function dl(i,e,t,n,s,r){let a=s-t,o=r-n,l=a*a+o*o,c=0;return l>1e-6&&(c=Math.max(0,Math.min(1,((i-t)*a+(e-n)*o)/l))),{cx:t+c*a,cy:n+c*o,t:c}}function Yx({hud:i,onStart:e,onSound:t}){let n=Ze[Math.max(0,Math.min(9,i.realm-1))],s="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",r={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,vt.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,vt.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,vt.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:s,flexShrink:0}}),(0,vt.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${n.cssPrimary}44`},children:[(0,vt.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,vt.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,vt.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${n.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,vt.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:s,flexShrink:0}})]}),(0,vt.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,vt.jsxs)("div",{style:{fontFamily:'"Courier New", ui-monospace, monospace',fontSize:11,fontWeight:700,color:"#d9c28a",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?` \xB7 \u2605${i.summits}`:""]}),(0,vt.jsxs)("div",{style:{display:"flex",gap:5,flexShrink:0},children:[(0,vt.jsx)("button",{type:"button",style:r,onClick:e,children:"New"}),(0,vt.jsx)("button",{type:"button",style:r,onClick:t,children:i.sound?"Sound On":"Muted"})]})]}),(0,vt.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${n.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${n.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,vt.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,vt.jsx)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:Math.round(i.score).toLocaleString("en-US")}),(0,vt.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":n.cssPrimary,textShadow:`0 0 7px ${n.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${n.level}/10 ${n.name}`})]}),(0,vt.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,vt.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,vt.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${n.cssPrimary}, ${n.cssAccent})`,boxShadow:`0 0 8px ${n.cssPrimary}`,transition:"width 120ms linear"}})}),(0,vt.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,vt.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,vt.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function qx(){let i=Zt(null),e=Zt(null),t=Zt(null),n=Zt(Ed()),s=Zt(null),r=Zt(!1),a=Zt(new Wc),o=Zt(new Map),l=Zt({L:!1,R:!1}),[c,u]=es(!1),[p,h]=es({score:0,best:Xc(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),f=hn(()=>{let A=n.current,M=l.current.L,F=l.current.R;o.current.forEach(Y=>{Y==="L"&&(M=!0),Y==="R"&&(F=!0)}),A.tilted&&(M=!1,F=!1);let B=!1,U=!1;for(let Y of A.flippers){let D=Y.side==="L"?M:F;D&&!Y.pressed&&(B=!0),!D&&Y.pressed&&(U=!0),Y.pressed=D}B?a.current.flipper(!0):U&&a.current.flipper(!1)},[]),g=hn(()=>{o.current.clear(),l.current.L=!1,l.current.R=!1;let A=n.current;for(let M of A.flippers)M.pressed=!1},[]),y=hn((A,M,F,B=1.8)=>{let U=n.current;U.bannerText=A,U.bannerSub=M,U.bannerColor=F,U.bannerT=B},[]),m=hn((A=!0)=>{let M=n.current,F={id:M.nextBallId++,x:776*.5,y:2436,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};M.balls.push(F),A&&(M.autoLaunchTimer=.42)},[]),d=hn((A=1)=>{let M=n.current,F=!1;for(let B of M.balls)B.shooter&&(B.shooter=!1,B.vy=-(1020+A*240+Math.random()*80),B.vx=-15,F=!0);F&&(M.sisyphusPush=1,M.sisyphusReturn=0,M.plungerPull=0,M.plungerCharging=!1,a.current.launch())},[]),E=hn(()=>{a.current.unlock();let A=Math.max(n.current.best,Xc()),M=Ed();M.mode="playing",M.best=A,M.camY=2225,n.current=M,globalThis.__wrathGame=M,m(!0),y("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",Ze[0].cssPrimary,2)},[m,y]),T=hn(A=>{let M=n.current;if(!M.labyrinthActive)return;M.labyrinthActive=!1,M.labyrinthCooldown=12;let F=M.balls.find(B=>B.id===M.labyrinthBallId)??M.balls.find(B=>!B.dead);A&&(M.score+=15e3*M.mult,M.score>M.best&&(M.best=M.score,ul(M.best)),M.labyrinthShield=3,y("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),a.current.labyrinthTone(!0)),F&&(F.x=Kt.x,F.y=Kt.y-6,F.vx=(Math.random()-.5)*60,F.vy=-980,F.stuckT=0,F.stuckX=F.x,F.stuckY=F.y,F.rampCooldown=Math.max(F.rampCooldown,.6)),s.current?.spawnBurst(Kt.x,Kt.y,16769658,22,4.5),M.lightningFlash=.6,u(!1),r.current=!1},[y]),_=hn(()=>{a.current.enabled=!a.current.enabled,a.current.enabled&&a.current.unlock(),h(A=>({...A,sound:a.current.enabled}))},[]),S=hn(A=>{let M=n.current;if(!(M.mode!=="playing"||M.tilted)){M.tiltCount+=1,M.tiltDecay=3.5,M.shakeX=A*10,M.shakeY=-6,M.shakeT=.16;for(let F of M.balls)!F.shooter&&!F.pegasusCarry&&(F.vx+=A*115,F.vy-=75);M.tiltCount>=3?(M.tilted=!0,g(),y("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):y("NUDGE!",M.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[g,y]),b=hn(A=>{let M=n.current,F=M.pegasus;F.cooldown>0||A.pegasusCarry||(F.cooldown=4.5,F.charge+=1,F.active=!0,F.carryBallId=A.id,F.x=A.x,F.y=A.y,F.z=2.6,A.pegasusCarry=!0,A.pegasusTargetY=Math.max(135,A.y-500),A.vx=0,A.vy=-440,a.current.pegasusSwoop(),s.current?.spawnBurst(A.x,A.y,16771189,18,4.5),F.charge>=2?(F.charge=0,M.mult=Math.min(8,M.mult+1),M.score+=5e4*M.mult,M.score>M.best&&(M.best=M.score,ul(M.best)),y("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${M.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(M.score+=2e4*M.mult,M.score>M.best&&(M.best=M.score,ul(M.best)),y("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[y]),x=hn(A=>{A.preventDefault(),a.current.unlock();let M=n.current;if(M.mode==="attract"||M.mode==="gameover"){E();return}let F=i.current;if(!F)return;try{F.setPointerCapture(A.pointerId)}catch{}let B=F.getBoundingClientRect(),U=(A.clientX-B.left)/Math.max(1,B.width),Y=(A.clientY-B.top)/Math.max(1,B.height);if(M.balls.some(q=>q.shooter)&&d(1),Y<.22){S(U<.5?-1:1);return}let D=U<.5?"L":"R";o.current.set(A.pointerId,D),f()},[E,d,S,f]),v=hn(A=>{o.current.has(A.pointerId)&&(o.current.delete(A.pointerId),f())},[f]);return Oi(()=>{let A=U=>{a.current.unlock();let Y=n.current;U.code==="ShiftLeft"||U.code==="ArrowLeft"||U.code==="KeyZ"?(l.current.L=!0,f()):U.code==="ShiftRight"||U.code==="ArrowRight"||U.code==="Slash"?(l.current.R=!0,f()):U.code==="Space"||U.code==="Enter"?Y.mode!=="playing"?E():d(1):U.code==="KeyX"?S(-1):U.code==="Period"&&S(1)},M=U=>{U.code==="ShiftLeft"||U.code==="ArrowLeft"||U.code==="KeyZ"?(l.current.L=!1,f()):(U.code==="ShiftRight"||U.code==="ArrowRight"||U.code==="Slash")&&(l.current.R=!1,f())},F=U=>{U.touches.length===0&&(o.current.clear(),f())},B=()=>{document.hidden&&g()};return window.addEventListener("keydown",A),window.addEventListener("keyup",M),window.addEventListener("blur",g),window.addEventListener("touchend",F,{passive:!0}),window.addEventListener("touchcancel",g,{passive:!0}),document.addEventListener("visibilitychange",B),()=>{window.removeEventListener("keydown",A),window.removeEventListener("keyup",M),window.removeEventListener("blur",g),window.removeEventListener("touchend",F),window.removeEventListener("touchcancel",g),document.removeEventListener("visibilitychange",B)}},[f,g,E,d,S]),Oi(()=>{let A=e.current,M=t.current,F=i.current;if(!A||!M||!F)return;let B=null;try{B=new cl(A),s.current=B,globalThis.__wrathWebGL=!0}catch(G){console.error("WebGL init failed:",G),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let U=new ResizeObserver(()=>{let G=F.getBoundingClientRect(),P=Math.max(1,Math.floor(G.width)),oe=Math.max(1,Math.floor(G.height));B?.resize(P,oe);let Z=Math.min(window.devicePixelRatio||1,2);M.width=Math.floor(P*Z),M.height=Math.floor(oe*Z)});U.observe(F);let Y=0,D=performance.now(),q=0,z=G=>{let P=n.current;P.score+=G*P.mult,P.score>P.best&&(P.best=P.score,ul(P.best))},O=G=>{let P=n.current;P.time+=G;for(let W=0;W<P.bumperFlash.length;W++)P.bumperFlash[W]=Math.max(0,P.bumperFlash[W]-G*4.5);for(let W=0;W<P.targetFlash.length;W++)P.targetFlash[W]=Math.max(0,P.targetFlash[W]-G*4);for(let W=0;W<P.slingFlash.length;W++)P.slingFlash[W]=Math.max(0,P.slingFlash[W]-G*5);for(let W=0;W<P.checkpointFlash.length;W++)P.checkpointFlash[W]=Math.max(0,P.checkpointFlash[W]-G*3);for(let W=0;W<P.checkpointCooldown.length;W++)P.checkpointCooldown[W]=Math.max(0,P.checkpointCooldown[W]-G);for(let W=0;W<P.rampFlash.length;W++)P.rampFlash[W]=Math.max(0,P.rampFlash[W]-G*2.2);for(let W=0;W<P.godFlash.length;W++)P.godFlash[W]=Math.max(0,P.godFlash[W]-G*2.8);if(P.lightningFlash=Math.max(0,P.lightningFlash-G*1.4),P.realmFlash=Math.max(0,P.realmFlash-G*1.8),P.bannerT>0&&(P.bannerT=Math.max(0,P.bannerT-G)),P.pegasus.cooldown>0&&(P.pegasus.cooldown=Math.max(0,P.pegasus.cooldown-G)),P.shakeT>0&&(P.shakeT=Math.max(0,P.shakeT-G),P.shakeT<=0&&(P.shakeX=0,P.shakeY=0)),P.tiltDecay>0&&(P.tiltDecay-=G,P.tiltDecay<=0&&(P.tiltCount=Math.max(0,P.tiltCount-1))),P.mode==="attract"){let W=(Math.sin(P.time*.28-Math.PI*.5)+1)*.5;P.camY=2160-W*1780,P.activeRealm=qr(P.camY).level,P.pegasus.wingPhase+=G*7.2,P.pegasus.x=197+Math.sin(P.time*.9)*115,P.pegasus.y=P.camY-120+Math.cos(P.time*1.1)*45,P.pegasus.z=3.6+Math.sin(P.time*2.2)*.45,P.pegasus.heading=Math.cos(P.time*.9)*.42;return}if(P.autoLaunchTimer>0&&(P.autoLaunchTimer-=G,P.plungerPull=Math.min(1,(.42-P.autoLaunchTimer)*2.4),P.autoLaunchTimer<=0&&d(1)),P.labyrinthActive){P.labyrinthTime+=G;return}let oe=8,Z=G/oe,ae=570;for(let W=0;W<oe;W++){for(let H=0;H<P.flippers.length;H++){let te=P.flippers[H],I=ei[H];te.prevAngle=te.angle;let L=te.pressed?I.upAngle:I.restAngle,j=te.pressed?25:14,se=L-te.angle,ee=j*Z;Math.abs(se)<=ee?te.angle=L:te.angle+=Math.sign(se)*ee,te.omega=(te.angle-te.prevAngle)/Z}for(let H of P.balls){if(H.dead)continue;if(H.pegasusCarry){H.x+=(197-H.x)*Math.min(1,Z*6),H.y-=520*Z,H.vx=0,H.vy=-520,P.pegasus.x=H.x,P.pegasus.y=H.y-10,P.pegasus.z=3.2,P.pegasus.heading=0,H.y<=H.pegasusTargetY&&(H.pegasusCarry=!1,H.vy=-260,H.vx=(Math.random()-.5)*90,P.pegasus.active=!1,P.pegasus.carryBallId=null,B?.spawnBurst(H.x,H.y,16771189,16,4));continue}if(H.rampId!==null){let I=yi[H.rampId];H.rampDist+=I.speed*Z;let L=Xx(H.rampId,H.rampDist);H.x=L.x,H.y=L.y,H.z=L.z,H.vx=0,H.vy=I.kind==="climb"?-I.speed:I.speed,P.rampFlash[H.rampId]=Math.max(P.rampFlash[H.rampId],.85),W===0&&Math.random()<.4&&B?.spawnBurst(H.x,H.y,I.color,1,2),L.done&&(H.rampId=null,H.rampDist=0,H.z=0,H.vx=I.exitVx,H.vy=I.exitVy,H.rampCooldown=1.2,B?.spawnBurst(H.x,H.y,I.color,10,3));continue}if(H.rampCooldown>0&&(H.rampCooldown=Math.max(0,H.rampCooldown-Z)),H.z=0,H.shooter){H.x=776*.5,H.y=2436,H.vx=0,H.vy=0;continue}H.vy+=ae*Z;let te=Math.hypot(H.vx,H.vy);if(te>1380){let I=1380/te;H.vx*=I,H.vy*=I}if(H.x+=H.vx*Z,H.y+=H.vy*Z,H.rampCooldown<=0){for(let I of yi){let L=H.x-I.mouthX,j=H.y-I.mouthY;if(L*L+j*j<=I.mouthR*I.mouthR&&(I.minVy===0?Math.hypot(H.vx,H.vy)>=90:H.vy<=I.minVy)){H.rampId=I.id,H.rampDist=0,P.rampFlash[I.id]=1,z(I.points),a.current.rampRide(I.kind),B?.spawnBurst(I.mouthX,I.mouthY,I.color,12,3.5),y(I.name,I.subtitle,I.cssColor,2);break}}if(H.rampId!==null)continue}if(P.labyrinthCooldown<=0&&!P.labyrinthActive&&Math.hypot(H.x-Kt.x,H.y-Kt.y)<Kt.r+9.5*.4){P.labyrinthActive=!0,P.labyrinthBallId=H.id,P.labyrinthTime=0,H.vx=0,H.vy=0,H.x=Kt.x,H.y=Kt.y,a.current.labyrinthTone(!1),B?.spawnBurst(Kt.x,Kt.y,13935671,18,3.5),y("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2);continue}for(let I of Jr)Math.abs(H.x-I.x)<I.w*.5+9.5*.5&&Math.abs(H.y-I.y)<I.h*.5&&(H.vy=Math.min(H.vy-1800*Z,I.vy),H.vx+=I.vx*Z*4,W===0&&Math.random()<.35&&B?.spawnBurst(H.x,H.y,Ze[I.realm-1].primary,2,2.2));for(let I=0;I<Ws.length;I++){let L=Ws[I];H.y<L.y-165&&H.vy<-80&&!P.checkpointArmed[I]&&P.checkpointCooldown[I]<=0&&(P.checkpointArmed[I]=!0,P.checkpointFlash[I]=.8),P.checkpointArmed[I]&&H.vy>0&&H.x>=L.x1-9.5&&H.x<=L.x2+9.5&&H.y+9.5>=L.y-6&&H.y-9.5<=L.y+10&&(H.y=L.y-9.5-6,H.vy=-Math.max(460,Math.abs(H.vy)*.85),H.vx+=(Math.random()-.5)*110,P.checkpointArmed[I]=!1,P.checkpointCooldown[I]=4,P.checkpointFlash[I]=1,z(2500),a.current.bumper(420),B?.spawnBurst(H.x,L.y,Ze[L.realm-1].primary,10,3))}for(let I of Zr){let{cx:L,cy:j}=dl(H.x,H.y,I.x1,I.y1,I.x2,I.y2),se=H.x-L,ee=H.y-j,le=Math.hypot(se,ee);if(le<9.5&&le>1e-5){let he=se/le,ve=ee/le;H.x=L+he*9.5,H.y=j+ve*9.5;let Ne=H.vx*he+H.vy*ve;if(Ne<0){let We=I.rest??.55;H.vx-=(1+We)*Ne*he,H.vy-=(1+We)*Ne*ve,I.sling&&I.slingId!==void 0&&Math.abs(Ne)>65&&(H.vx+=he*380,H.vy+=ve*380-110,P.slingFlash[I.slingId]=1,z(1200),a.current.bumper(310),B?.spawnBurst(L,j,Ze[P.activeRealm-1].primary,6,2.5))}}}for(let I=0;I<P.flippers.length;I++){let L=ei[I],j=P.flippers[I],se=L.px+Math.cos(j.angle)*L.len,ee=L.py+Math.sin(j.angle)*L.len,{cx:le,cy:he,t:ve}=dl(H.x,H.y,L.px,L.py,se,ee),Ne=L.rBase+(L.rTip-L.rBase)*ve,We=9.5+Ne,X=H.x-le,bt=H.y-he,it=Math.hypot(X,bt);if(it<We&&it>1e-5){let ut=X/it,Ee=bt/it;H.x=le+ut*(We+.3),H.y=he+Ee*(We+.3);let St=le-L.px,Xe=he-L.py,$e=-j.omega*Xe,N=j.omega*St,w=H.vx-$e,ne=H.vy-N,xe=w*ut+ne*Ee,me=j.pressed&&Math.abs(j.omega)<1.5&&Math.abs(j.angle-L.upAngle)<.06&&Ee<-.2;if(xe<0){let be=Math.abs(j.omega)>2?.85:.42;if(me&&(be=.1),H.vx-=(1+be)*xe*ut,H.vy-=(1+be)*xe*Ee,L.side==="L"&&j.omega<-4||L.side==="R"&&j.omega>4){let Re=230+ve*290;H.vx+=ut*Re*.55,H.vy=Math.min(H.vy-Re*.88,-680-ve*340)}else ve<.25&&Math.hypot(H.vx,H.vy)<95&&!j.pressed&&(H.vx+=(L.side==="L"?1:-1)*55)}if(me){let be=Math.cos(j.angle),Re=Math.sin(j.angle),ue=H.vx*be+H.vy*Re;Math.abs(ue)<260&&(H.vx-=be*ue*.16,H.vy-=Re*ue*.16)}}}for(let I=0;I<gi.length;I++){let L=gi[I],j=H.x-L.x,se=H.y-L.y,ee=Math.hypot(j,se),le=9.5+L.r;if(ee<le&&ee>1e-5){let he=j/ee,ve=se/ee;H.x=L.x+he*(le+.5),H.y=L.y+ve*(le+.5),H.vx=he*L.kick,H.vy=ve*L.kick-(L.kind==="anvil"?210:75),P.bumperFlash[I]=1,P.godFlash[L.realm-1]=1,z(L.points),a.current.bumper(Ze[L.realm-1].noteHz*1.4),B?.spawnBurst(L.x+he*L.r,L.y+ve*L.r,Ze[L.realm-1].primary,8,3.2),I===Xs&&(z(2500),P.prometheusFlash=1,P.prometheusPeck=1,a.current.eagleSquawk(),B?.spawnBurst(L.x,L.y-10,16761418,14,3.6),y("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let I=0;I<xi.length;I++){let L=xi[I];if(L.kind==="drop"&&P.targetDown[I])continue;let j=Math.max(L.w,L.h)*.48,se=Math.min(L.w,L.h)*.5,ee=L.w>L.h,le=ee?Math.cos(L.angle):-Math.sin(L.angle),he=ee?Math.sin(L.angle):Math.cos(L.angle),{cx:ve,cy:Ne}=dl(H.x,H.y,L.x-le*j,L.y-he*j,L.x+le*j,L.y+he*j),We=H.x-ve,X=H.y-Ne,bt=se+9.5;if(We*We+X*X<bt*bt){let it=Math.max(1e-4,Math.hypot(We,X)),ut=We/it,Ee=X/it;if(L.x<90&&ut<.25?(ut=.92,Ee=Ee*.35):L.x>300&&ut>-.25&&(ut=-.92,Ee=Ee*.35),H.x=ve+ut*(bt+.8),H.y=Ne+Ee*(bt+.8),H.vx=ut*420,H.vy=Ee*420,P.targetFlash[I]=1,z(L.points),L.kind==="pegasus")b(H);else if(L.kind==="crown")P.summits+=1,P.mult=Math.min(8,P.mult+1),P.lightningFlash=1,P.realmFlash=1,a.current.zeusThunder(),B?.spawnBurst(L.x,L.y,16771189,24,5.5),y("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*P.mult).toLocaleString()} \xB7 ${P.mult}X`,"#ffe97d",3),P.godFlash[9]=1,H.gold=!0,H.vx=220,H.vy=180;else if(L.kind==="shield")P.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(Ze[7].noteHz),B?.spawnBurst(L.x,L.y,Ze[7].primary,12,3.5),y("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",Ze[7].cssPrimary,1.8);else if(L.kind==="drop"){P.targetDown[I]=!0,a.current.bumper(Ze[L.realm-1].noteHz*1.8),B?.spawnBurst(L.x,L.y,Ze[L.realm-1].primary,10,3);let St=xi.map((Xe,$e)=>({d:Xe,idx:$e})).filter(Xe=>Xe.d.kind==="drop"&&Xe.d.realm===L.realm);St.every(Xe=>P.targetDown[Xe.idx])&&(z(25e3),y(`${Ze[L.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",Ze[L.realm-1].cssPrimary,1.6),St.forEach(Xe=>P.targetDown[Xe.idx]=!1))}}}H.x<22+9.5&&(H.x=22+9.5,H.vx=Math.abs(H.vx)*.6),H.x>404-9.5&&(H.x=404-9.5,H.vx=-Math.abs(H.vx)*.6),H.y<24&&(H.y=24,H.vy=Math.abs(H.vy)*.6),H.y>2535&&(H.dead=!0)}}for(let W of P.balls){let H=!1;for(let te=0;te<P.flippers.length&&!H;te++){let I=P.flippers[te];if(!I.pressed)continue;let L=ei[te],j=L.px+Math.cos(I.angle)*L.len,se=L.py+Math.sin(I.angle)*L.len,{cx:ee,cy:le}=dl(W.x,W.y,L.px,L.py,j,se);(Math.hypot(W.x-ee,W.y-le)<55||Math.hypot(W.x-L.px,W.y-L.py)<55)&&(H=!0)}if(H||W.dead||W.shooter||W.pegasusCarry||W.rampId!==null||P.labyrinthActive){W.stuckT=0,W.stuckX=W.x,W.stuckY=W.y,W.boxT=0,W.boxMinX=W.boxMaxX=W.x,W.boxMinY=W.boxMaxY=W.y;continue}if(Math.hypot(W.x-W.stuckX,W.y-W.stuckY)>32?(W.stuckX=W.x,W.stuckY=W.y,W.stuckT=0):W.stuckT+=G,W.stuckT>=.9){let te=W.x<197?1:-1,I=!1;for(let L of ei)Math.abs(W.y-(L.py-8))<26&&Math.abs(W.x-L.px)<92&&Math.abs(W.x-L.px)>8&&(L.side==="L"?W.x<L.px:W.x>L.px)&&(I=!0);if(I){let L=ei.find(j=>Math.abs(W.y-(j.py-8))<26&&Math.abs(W.x-j.px)<92&&(j.side==="L"?W.x<j.px:W.x>j.px));L&&(W.x=L.side==="L"?L.px+44:L.px-44,W.y=L.py+34),W.vx=te*200,W.vy=220}else W.x=Math.max(22+9.5+10,Math.min(372-9.5-10,W.x+te*14)),W.y=Math.max(55,W.y-8),W.vx=te*280,W.vy=-260;W.stuckT=0,W.stuckX=W.x,W.stuckY=W.y,W.boxT=0,W.boxMinX=W.boxMaxX=W.x,W.boxMinY=W.boxMaxY=W.y,B?.spawnBurst(W.x,W.y,Ze[P.activeRealm-1].primary,6,2.2)}}P.sisyphusPush>0?(P.sisyphusPush=Math.max(0,P.sisyphusPush-G*2.6),P.sisyphusPush===0&&(P.sisyphusReturn=1)):P.sisyphusReturn>0&&(P.sisyphusReturn=Math.max(0,P.sisyphusReturn-G*.55)),P.prometheusFlash=Math.max(0,P.prometheusFlash-G*1.6),P.prometheusPeck=Math.max(0,P.prometheusPeck-G*1.2),P.labyrinthCooldown>0&&(P.labyrinthCooldown=Math.max(0,P.labyrinthCooldown-G)),P.labyrinthShield>0&&(P.labyrinthShield=Math.max(0,P.labyrinthShield-G));let Q=P.godAttack,Te=P.balls.find(W=>!W.dead&&!W.shooter),ge=P.balls.find(W=>!W.dead&&!W.shooter&&!W.pegasusCarry&&W.rampId===null);if(!P.labyrinthActive){if(Q.phase==="idle"){if(Te&&(Q.cooldown-=G,Q.cooldown<=0)){let W=ge??Te,H=qr(W.y).level,te=$r[H-1],I=Ze[H-1];Q.level=H,Q.phase="charge",Q.dur=.75,Q.timer=Q.dur,Q.originX=te.x,Q.originY=te.y,Q.targetX=Math.max(58,Math.min(336,W.x)),Q.targetY=Math.max(I.yTop+45,Math.min(I.yBot-45,W.y)),Q.projX=te.x,Q.projY=Q.targetY,Q.hitApplied=!1,P.godFlash[H-1]=1,a.current.godPower(H,!1),y(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][H-1],`${I.name} CHARGES POWER\u2026`,I.cssPrimary,1.1)}}else if(Q.phase==="charge")Q.timer-=G,P.godFlash[Q.level-1]=1,Q.timer<=0&&(Q.phase="fire",Q.dur=Q.level===8?1.8:1.2,Q.timer=Q.dur,Q.hitApplied=!1,a.current.godPower(Q.level,!0),B?.spawnBurst(Q.originX,Q.originY,Ze[Q.level-1].primary,14,3.5),Q.level===7&&(P.shakeX=8,P.shakeY=6,P.shakeT=.24),Q.level===10&&(P.lightningFlash=.95),y(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][Q.level-1],`${Ze[Q.level-1].name} ATTACKS \u2014 DODGE!`,Ze[Q.level-1].cssAccent,1.4));else if(Q.phase==="fire"){Q.timer-=G;let W=Math.max(0,Math.min(1,1-Q.timer/Q.dur));P.godFlash[Q.level-1]=Math.max(P.godFlash[Q.level-1],.85);let te=P.labyrinthShield>0?void 0:ge;if(Q.level===2||Q.level===4||Q.level===6)Q.projX=390-W*380,Q.projY=Q.targetY,te&&!Q.hitApplied&&Math.abs(te.x-Q.projX)<34&&Math.abs(te.y-Q.projY)<(Q.level===6?32:85)&&(Q.hitApplied=!0,te.vx-=250,te.vy+=Q.level===6?140:40,B?.spawnBurst(te.x,te.y,Ze[Q.level-1].primary,12,2.8));else if(Q.level===5)Q.projX=Q.targetX,Q.projY=Q.targetY,te&&!Q.hitApplied&&W<.55&&Math.abs(te.y-Q.targetY)<34&&(Q.hitApplied=!0,te.vx+=230,te.vy-=90,B?.spawnBurst(te.x,te.y,Ze[4].primary,12,2.8));else if(Q.level===1)te&&te.y>2200&&(te.vy+=240*G);else if(Q.level===3||Q.level===7){let I=30+W*180;if(te&&!Q.hitApplied&&Math.hypot(te.x-Q.targetX,te.y-Q.targetY)<I){Q.hitApplied=!0;let L=te.x<197?1:-1;te.vx+=L*200,te.vy+=Q.level===3?120:-130}}else if(Q.level===8)te&&te.vy<0&&te.x>=136&&te.x<=258&&Math.abs(te.y-525)<16&&(te.y=542,te.vy=Math.abs(te.vy)*.75+140,te.vx+=(te.x<197?-1:1)*140,B?.spawnBurst(te.x,525,Ze[7].primary,8,2.5));else if(Q.level===9){if(te&&Math.hypot(te.x-Q.targetX,te.y-Q.targetY)<130){let I=Math.atan2(te.y-Q.targetY,te.x-Q.targetX)+Math.PI*.5;te.vx+=Math.cos(I)*300*G,te.vy+=Math.sin(I)*220*G}}else Q.level===10&&te&&!Q.hitApplied&&W<.35&&Math.hypot(te.x-Q.targetX,te.y-Q.targetY)<62&&(Q.hitApplied=!0,te.vy=Math.max(te.vy+320,300),te.vx+=(Math.random()-.5)*180,B?.spawnBurst(te.x,te.y,16771189,18,4.2));Q.timer<=0&&(Q.phase="idle",Q.level=0,Q.cooldown=1.55+Math.random()*1)}}let Se=P.balls.filter(W=>!W.dead);Se.length<P.balls.length&&(P.balls=Se,P.balls.length===0&&(a.current.drain(),P.tilted=!1,P.tiltCount=0,P.ballNum<P.maxBalls?(P.ballNum+=1,m(!0),y(`BALL ${P.ballNum} OF ${P.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(P.mode="gameover",y("GAME OVER",`FINAL SCORE ${Math.round(P.score).toLocaleString("en-US")}`,"#ff7b54",6))));let ke=P.camY;if(P.balls.length>0){let W=2500;for(let te of P.balls)te.y<W&&(W=te.y);ke=Math.max(320,Math.min(2235,W-100));let H=qr(W);if(H.level!==P.activeRealm){let te=H.level>P.activeRealm;P.activeRealm=H.level,te&&(P.realmFlash=1,H.level===10?(P.lightningFlash=.9,a.current.zeusThunder()):a.current.realmUp(H.noteHz),H.level>P.highestRealm&&(P.highestRealm=H.level,z(H.level*5e3)),y(`LVL ${H.level} \xB7 ${H.name}`,H.title,H.cssPrimary,1.7))}}if(P.camY+=(ke-P.camY)*Math.min(1,G*6.8),P.pegasus.wingPhase+=G*(P.pegasus.active?15:6.5),!P.pegasus.active){let W=197+Math.sin(P.time*.85)*125,H=Math.max(150,P.camY-210+Math.cos(P.time*1.05)*40);P.pegasus.x+=(W-P.pegasus.x)*Math.min(1,G*3),P.pegasus.y+=(H-P.pegasus.y)*Math.min(1,G*3),P.pegasus.z=3.8+Math.sin(P.time*2.4)*.45,P.pegasus.heading=Math.cos(P.time*.85)*.45}},J=()=>{let G=M.getContext("2d");if(!G)return;let P=M.width,oe=M.height,Z=Math.min(window.devicePixelRatio||1,2);G.clearRect(0,0,P,oe);let ae=n.current,Q=Ze[Math.max(0,Math.min(9,ae.activeRealm-1))],Te=P-16*Z,ge=26*Z,Se=oe-30*Z,ke=Math.max(60,Se-ge);G.save(),G.fillStyle="rgba(8, 10, 18, 0.62)",G.strokeStyle="rgba(218, 180, 92, 0.45)",G.lineWidth=1*Z,G.beginPath(),G.roundRect(Te-8*Z,ge-8*Z,16*Z,ke+16*Z,8*Z),G.fill(),G.stroke();for(let W=0;W<10;W++){let H=1-W/9,te=ge+H*ke,I=ae.activeRealm===W+1;G.fillStyle=I?Ze[W].cssPrimary:"rgba(255,255,255,0.28)",G.beginPath(),G.arc(Te,te,(I?4.2:2.3)*Z,0,Math.PI*2),G.fill()}if(ae.balls.length>0){let W=2500;for(let I of ae.balls)I.y<W&&(W=I.y);let H=Math.max(0,Math.min(1,W/2500)),te=ge+H*ke;G.fillStyle="#ffffff",G.shadowColor=Q.cssPrimary,G.shadowBlur=8*Z,G.beginPath(),G.arc(Te,te,3.6*Z,0,Math.PI*2),G.fill(),G.shadowBlur=0}if(G.restore(),ae.bannerT>0&&ae.bannerText){let W=Math.min(1,ae.bannerT*1.8);G.save(),G.globalAlpha=W;let H=oe*.19;G.fillStyle="rgba(8, 9, 16, 0.78)",G.strokeStyle=ae.bannerColor,G.lineWidth=1.6*Z;let te=Math.min(P-44*Z,300*Z),I=48*Z;G.beginPath(),G.roundRect((P-te)*.5,H-I*.5,te,I,10*Z),G.fill(),G.stroke(),G.textAlign="center",G.textBaseline="middle",G.fillStyle=ae.bannerColor,G.font=`900 ${15*Z}px Georgia, serif`,G.fillText(ae.bannerText,P*.5,H-8*Z),G.fillStyle="#f4ebd0",G.font=`700 ${10.5*Z}px "Helvetica Neue", Arial, sans-serif`,G.fillText(ae.bannerSub,P*.5,H+11*Z),G.restore()}if(ae.mode==="attract"||ae.mode==="gameover"){G.save();let W=oe*.78,H=.78+.22*Math.sin(ae.time*5.2);G.globalAlpha=H,G.fillStyle="rgba(10, 10, 18, 0.82)",G.strokeStyle="#f0c869",G.lineWidth=1.8*Z;let te=Math.min(P-48*Z,286*Z),I=58*Z;G.beginPath(),G.roundRect((P-te)*.5,W-I*.5,te,I,12*Z),G.fill(),G.stroke(),G.textAlign="center",G.textBaseline="middle",G.fillStyle="#ffe89e",G.font=`900 ${15*Z}px Georgia, serif`,G.fillText(ae.mode==="gameover"?"TAP TO CLIMB AGAIN":"TAP TO CLIMB OLYMPUS",P*.5,W-10*Z),G.fillStyle="#cbd6e8",G.font=`600 ${10.5*Z}px "Helvetica Neue", Arial, sans-serif`,G.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",P*.5,W+12*Z),G.restore()}},K=G=>{let P=Math.min(.033,Math.max(.001,(G-D)/1e3));D=G,O(P);let oe=n.current,Z={time:oe.time,activeRealm:oe.activeRealm,camY:oe.camY,balls:oe.balls,flippers:oe.flippers,bumperFlash:oe.bumperFlash,targetDown:oe.targetDown,targetFlash:oe.targetFlash,slingFlash:oe.slingFlash,checkpointArmed:oe.checkpointArmed,checkpointFlash:oe.checkpointFlash,rampFlash:oe.rampFlash,godFlash:oe.godFlash,godAttack:{level:oe.godAttack.level,phase:oe.godAttack.phase,progress:oe.godAttack.dur>0?Math.max(0,Math.min(1,1-oe.godAttack.timer/oe.godAttack.dur)):0,originX:oe.godAttack.originX,originY:oe.godAttack.originY,targetX:oe.godAttack.targetX,targetY:oe.godAttack.targetY,projX:oe.godAttack.projX,projY:oe.godAttack.projY},pegasus:oe.pegasus,plungerPull:oe.plungerPull,sisyphusPush:oe.sisyphusPush,sisyphusReturn:oe.sisyphusReturn,prometheusFlash:oe.prometheusFlash,prometheusPeck:oe.prometheusPeck,labyrinthActive:oe.labyrinthActive,labyrinthCooldown:oe.labyrinthCooldown,labyrinthShield:oe.labyrinthShield,shooterWaiting:oe.balls.some(ae=>ae.shooter),lightningFlash:oe.lightningFlash,realmFlash:oe.realmFlash,shakeX:oe.shakeX,shakeY:oe.shakeY};if(B?.render(Z,P),J(),oe.labyrinthActive!==r.current&&(r.current=oe.labyrinthActive,u(oe.labyrinthActive)),q+=P,q>=.08){q=0;let ae=oe.camY;oe.balls.length>0&&(ae=Math.min(...oe.balls.map(Te=>Te.y)));let Q=Math.round((2500-ae)/2500*100);h({score:oe.score,best:oe.best,ballNum:oe.ballNum,maxBalls:oe.maxBalls,realm:oe.activeRealm,altitude:Q,pegasusCharge:oe.pegasus.charge,pegasusActive:oe.pegasus.active,summits:oe.summits,mult:oe.mult,mode:oe.mode,tilted:oe.tilted,sound:a.current.enabled})}Y=requestAnimationFrame(K)};return Y=requestAnimationFrame(K),()=>{cancelAnimationFrame(Y),U.disconnect(),B?.dispose(),s.current=null}},[d,m,b,y]),(0,vt.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[(0,vt.jsx)(Yx,{hud:p,onStart:E,onSound:_}),(0,vt.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:x,onPointerUp:v,onPointerCancel:v,onLostPointerCapture:v,onContextMenu:A=>A.preventDefault(),children:[(0,vt.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,vt.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}})]}),c&&(0,vt.jsx)(vd,{onExit:T})]})}export{qx as default};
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
